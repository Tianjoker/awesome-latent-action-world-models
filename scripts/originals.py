"""Collect versioned author abstracts and contribution statements for the reader.

Install lxml, then run python3 scripts/originals.py update. The check command
validates the public excerpts offline with the standard library. A PDF or an
unlabelled introduction can be reviewed manually using its catalogue ID.
"""

import argparse
import json
import re
import sys
import time
from http.client import IncompleteRead
from urllib.error import URLError
from urllib.parse import parse_qs, urlencode, urlsplit
from urllib.request import Request, urlopen

from collect import ACTIVE_GROUPS, ROOT, atomic_write, canonical_arxiv, read_json

DATA = ROOT / "data"
OUTPUT = DATA / "originals.json"
AGENT = "Awesome-Latent-Action-World-Models/1.0 (+https://github.com/Tianjoker/awesome-latent-action-world-models)"
NETWORK_ERRORS = (URLError, TimeoutError, IncompleteRead)
INTRO_BLOCKS = ('.//p[not(ancestor::li or ancestor::table or ancestor::figure)]'
                '|.//ul[not(ancestor::li or ancestor::figure)]'
                '|.//ol[not(ancestor::li or ancestor::figure)]')


def download(url):
    request = Request(url, headers={"User-Agent": AGENT})
    with urlopen(request, timeout=25) as response:
        return response.read().decode("utf-8")


def plain(node):
    return " ".join(node.text_content().split())


def contribution_section(page, url):
    """Return the author's explicitly introduced list or paragraph in the introduction."""
    from lxml import html
    doc = html.fromstring(page)
    # TeX annotations repeat the visible formula; list bullets are presentation.
    for node in doc.xpath('//annotation|//*[contains(concat(" ", @class, " "), " ltx_tag_item ")]'):
        node.drop_tree()
    sections = doc.xpath('//section[h1 or h2 or h3]')
    intro = next((s for s in sections if re.search(r'\bintroduction\b',
                  plain(s.xpath('./h1|./h2|./h3')[0]), re.I)), None)
    if intro is None:
        return None
    blocks = intro.xpath(INTRO_BLOCKS)
    for i, block in enumerate(blocks):
        if block.tag != 'p':
            continue
        text = plain(block)
        # Examine the last sentence before the list, as it may share a
        # paragraph with a description of the experiments.
        lead = re.split(r'(?<=[.!?])\s+', text)[-1]
        list_follows = i+1 < len(blocks) and blocks[i+1].tag in ('ul','ol')
        if list_follows and re.search(r'\b(contributions?|takeaways|findings)\b', lead, re.I):
            listing = blocks[i+1]
            items = [plain(item) for item in listing.xpath('./li')]
            if items and all(items):
                return excerpt(items, listing, url, "explicit")
        inline = re.search(r'(?:\b(?:our|the)\s+(?:main\s+|primary\s+|key\s+)?contributions?\b|'
                           r'\b(?:this (?:paper|work)|we)\s+make[s]?\s+\w+\s+contributions\b)', text, re.I)
        if inline and re.search(r'(?:\(1\)|\(i\)|First,|[•∙])', text[inline.end():], re.I):
            return excerpt([text[inline.start():]], block, url, "explicit")
    return None


def excerpt(items, node, url, status):
    location = next((el.get('id') for el in (node, *node.iterancestors()) if el.get('id')), '')
    return {"items": items, "source": url + ('#' + location if location else ''), "status": status}


def official_abstract(page, paper_id):
    """Read the official abstract for the requested arXiv ID from its abstract page."""
    from lxml import html
    doc = html.fromstring(page)
    if doc.xpath('//meta[@name="citation_arxiv_id"]/@content') != [paper_id]:
        raise ValueError("abstract page identifies another paper")
    nodes = doc.xpath('//blockquote[contains(concat(" ",normalize-space(@class)," ")," abstract ")]')
    if not nodes:
        raise ValueError("missing official abstract block")
    return re.sub(r'^Abstract:\s*', '', plain(nodes[0]))


def identity(paper, brief):
    """Use a known manuscript version even if the full-paper review is still pending."""
    aid = paper.get("arxiv")
    if aid:
        v = paper.get("arxiv_version")
        if not v:
            match = re.search(r'v(\d+)\b', (brief or {}).get("source", ""))
            v = int(match[1]) if match else None
        suffix = f"v{v}" if v else ""
        return ("arXiv " + (suffix or aid), f"https://arxiv.org/html/{aid}{suffix}",
                f"https://arxiv.org/abs/{aid}{suffix}")
    if not paper.get("openreview") and urlsplit(paper["source"]).hostname != "openreview.net":
        return ((brief or {}).get("version") or "作者技术报告", paper.get("pdf") or paper["source"], paper["source"])
    forum = paper.get("openreview") or paper["source"]
    return ((brief or {}).get("version") or "OpenReview公开稿",
            forum.replace("/forum?", "/pdf?"), forum)


def update(papers, briefs, records):
    """Enrich missing or revised papers; retain old excerpts under their original version."""
    for paper in papers:
        if paper["group"] not in ACTIVE_GROUPS:
            continue
        key = paper["id"]
        version, full, landing = identity(paper, briefs.get(key))
        old = records.get(key)
        current = old and old['version'] == version
        if current and old['abstract']['text'] and old['contributions']['items']:
            continue
        record = dict(old) if current else {
            "version": version, "source": full,
            "abstract": {"text": "", "source": landing},
            "contributions": {"items": [], "source": full, "status": "unavailable"}
        }
        if not record['abstract']['text'] and (paper.get("arxiv") or urlsplit(landing).hostname == "openreview.net"):
            try:
                if paper.get("arxiv"):
                    text = official_abstract(download(landing), paper["arxiv"])
                else:
                    forum_id = key.removeprefix("or-")
                    notes = json.loads(download("https://api2.openreview.net/notes?" +
                                                urlencode({"id": forum_id})))['notes']
                    note = next((n for n in notes if n.get("id") == forum_id), {})
                    value = note.get("content", {}).get("abstract", {})
                    text = value.get("value", "") if isinstance(value, dict) else value
                if text:
                    record["abstract"] = {"text": text.strip(), "source": landing}
            except NETWORK_ERRORS + (ValueError,) as error:
                print(f"{key}: abstract unavailable ({error})", file=sys.stderr)
        if paper.get("arxiv") and not record['contributions']['items']:
            try:
                found = contribution_section(download(full), full)
                if found:
                    record['contributions'] = found
            except NETWORK_ERRORS as error:
                # Some manuscripts are available only as PDFs; keep a working source.
                record['contributions']['source'] = landing
                print(f"{key}: HTML unavailable ({error})", file=sys.stderr)
        # Keep a verified previous edition until each of its available fields
        # has a replacement from the new edition. Never mix editions.
        if (not old or current or
                ((not old["abstract"]["text"] or record["abstract"]["text"]) and
                 (not old["contributions"]["items"] or record["contributions"]["items"]))):
            records[key] = record
        else:
            print(f"{key}: retained {old['version']}; review {version}.")
        time.sleep(1)


def check(papers, records):
    """Check identity, source domains, missing-state semantics and field types before release."""
    missing = []
    for key, record in records.items():
        if key not in papers:
            raise ValueError(f"{key}: no matching catalogue paper")
        abstract, contributions = record['abstract'], record['contributions']
        if not record.get('version') or not isinstance(abstract['text'], str):
            raise ValueError(f"{key}: malformed version or abstract")
        for source in [record['source'], abstract['source'], contributions['source']]:
            url = urlsplit(source)
            paper = papers[key]
            if (url.scheme == 'https' and not paper.get('arxiv') and not paper.get('openreview')
                    and url.hostname not in ('arxiv.org', 'openreview.net')
                    and any(url._replace(fragment='') == urlsplit(known)._replace(fragment='')
                            for known in [paper['source'], paper.get('pdf')] if known)):
                continue
            if url.scheme != 'https' or url.hostname not in ('arxiv.org', 'openreview.net'):
                raise ValueError(f"{key}: invalid manuscript source {source}")
            if url.hostname == 'arxiv.org':
                expected = paper.get('arxiv')
                actual = canonical_arxiv(url.path)
            else:
                expected = parse_qs(urlsplit(paper.get('openreview') or paper.get('source', '')).query).get('id')
                actual = parse_qs(url.query).get('id')
            if not expected or actual != expected:
                raise ValueError(f"{key}: source identifies another paper")
        items, status = contributions['items'], contributions['status']
        if (not isinstance(items, list) or not all(isinstance(x, str) and x.strip() for x in items)
                or status not in ('explicit','passage','unavailable') or bool(items) != (status != 'unavailable')):
            raise ValueError(f"{key}: malformed contribution passage")
        expected_version, _, _ = identity(papers[key], None)
        revised = papers[key].get("arxiv_version") and record["version"] != expected_version
        if not abstract['text'] or not items or revised:
            missing.append(key)
    missing.extend(key for key in papers if key not in records)
    print(f"Original abstracts {sum(bool(r['abstract']['text']) for r in records.values())}/{len(papers)}; "
          f"author contributions {sum(bool(r['contributions']['items']) for r in records.values())}/{len(papers)}.")
    if missing:
        print("Review original text:", " ".join(missing))


if __name__ == "__main__":
    cli = argparse.ArgumentParser(description=__doc__)
    cli.add_argument("action", choices=("update", "check"))
    args = cli.parse_args()
    papers = read_json(DATA / "papers.json", [])
    document = read_json(OUTPUT, {"schema_version": 1, "papers": {}})
    if document["schema_version"] != 1:
        raise ValueError("unknown original-text schema")
    records = document["papers"]
    catalogue = {p["id"]: p for p in papers}
    if args.action == "update":
        update(papers, read_json(DATA / "briefs.json", {"briefs": {}})["briefs"], records)
    check(catalogue, records)
    if args.action == "update":
        atomic_write(OUTPUT, json.dumps(document, indent=2, ensure_ascii=False) + "\n")

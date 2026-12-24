#!/usr/bin/env python3
"""Fill missing institutions using arXiv's explicit author-affiliation fields.

Run python3 scripts/affiliations.py after updating the catalogue. Existing,
editor-verified entries are retained. A paper with incomplete or unfamiliar
markup remains available for source review.
"""

import argparse
from html.parser import HTMLParser
import json
from pathlib import Path
import re
import sys
import time
from urllib.error import HTTPError, URLError
from urllib.request import Request, urlopen

from collect import ACTIVE_GROUPS, ROOT, atomic_write, read_json


class AuthorBlock(HTMLParser):
    """Extract affiliation spans only from the paper's author block."""

    def __init__(self):
        super().__init__()
        self.div_depth = 0
        self.complete = False
        self.span_depth = 0
        self.field = []
        self.affiliations = []

    def handle_starttag(self, tag, attrs):
        classes = dict(attrs).get("class", "").split()
        if tag == "div" and (self.div_depth or "ltx_authors" in classes):
            self.div_depth += 1
        if tag == "span" and self.div_depth:
            if self.span_depth:
                self.span_depth += 1
            elif "ltx_role_affiliation" in classes:
                self.span_depth = 1
                self.field = []

    def handle_data(self, data):
        if self.span_depth:
            self.field.append(data)

    def handle_endtag(self, tag):
        if tag == "div" and self.div_depth:
            self.div_depth -= 1
            if not self.div_depth:
                self.complete = True
        if tag == "span" and self.span_depth:
            self.span_depth -= 1
            if not self.span_depth:
                value = " ".join("".join(self.field).split())
                value = re.sub(r"^Affiliation:\s*", "", value, flags=re.I).strip(" ,;")
                if value and value not in self.affiliations:
                    self.affiliations.append(value)


def resolve_fields(fields, known):
    """Keep verified names and simple university names, deferring ambiguous blocks."""
    institutions = []
    for field in fields:
        entry = known.get(field.casefold())
        if entry is None:
            if not re.fullmatch(r"[\w'’ -]{3,100}", field):
                return []
            if len(re.findall(r"\bUniversity\b", field, re.I)) != 1:
                return []
            if re.search(r"\b(Department|School of|Faculty of|and .+ University|University and)\b", field, re.I):
                return []
            entry = {"name": field, "type": "大学"}
        if entry not in institutions:
            institutions.append(entry)
    return institutions


def enrich(root, wanted):
    """Read public author metadata for missing entries and preserve verified names."""
    data = root / "data"
    entries = read_json(data / "affiliations.json", {})
    papers = read_json(data / "papers.json", [])
    known = {item["name"].casefold(): item for record in entries.values() for item in record["institutions"]}
    missing = [p for p in papers if p["group"] in ACTIVE_GROUPS and p.get("arxiv") and p["id"] not in entries
               and not any(re.search(r"\banonymous\b", a, re.I) for a in p.get("authors", []))
               and (not wanted or p["id"] in wanted)]
    added = 0
    for index, paper in enumerate(missing):
        if index:
            time.sleep(3.1)
        suffix = f"v{paper['arxiv_version']}" if paper.get("arxiv_version") else ""
        url = f"https://arxiv.org/html/{paper['arxiv']}{suffix}"
        request = Request(url, headers={"User-Agent": "Awesome-Latent-Action-World-Models/1.0"})
        try:
            with urlopen(request, timeout=20) as response:
                parser = AuthorBlock()
                # Author metadata is in the header. Limit reads from long papers.
                parser.feed(response.read(256_000).decode("utf-8", errors="replace"))
        except (HTTPError, URLError, TimeoutError) as error:
            print(f"{paper['id']}: author metadata unavailable ({error})", file=sys.stderr)
            if getattr(error, "code", None) == 429:
                break
            continue
        institutions = resolve_fields(parser.affiliations, known) if parser.complete else []
        if institutions:
            entries[paper["id"]] = {"institutions": institutions, "source": url}
            added += 1
    path = data / "affiliations.json"
    if added or not path.exists():
        atomic_write(path, json.dumps(entries, ensure_ascii=False, sort_keys=True, indent=2) + "\n")
    print(f"Verified affiliations for {len(entries)} papers; added {added}.")


if __name__ == "__main__":
    cli = argparse.ArgumentParser(description=__doc__)
    cli.add_argument("--root", type=Path, default=ROOT)
    cli.add_argument("--ids", nargs="+", help="restrict enrichment to these catalogue IDs")
    args = cli.parse_args()
    enrich(args.root, set(args.ids or []))

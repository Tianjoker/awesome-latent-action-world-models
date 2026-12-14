#!/usr/bin/env python3
"""Discover world-model and spatial research, update the shared catalogue, and render its README.

Run "python3 scripts/collect.py update" from a checkout. "due" prints yes or no
for today's scheduled search in Shanghai. "render" dates manual additions and rebuilds the shared catalogue and README.
To review a candidate, add a verified record to data/papers.json and run update,
or mark its status "dismissed" in data/candidates.json to suppress it.
"""

import argparse
from datetime import datetime, timedelta, timezone
from html import escape
from http.client import IncompleteRead
import json
import os
from pathlib import Path
import re
import socket
import sys
import tempfile
import time
import unicodedata
from urllib.error import HTTPError, URLError
from urllib.parse import urlencode
from urllib.request import Request, urlopen
import xml.etree.ElementTree as ET

ROOT = Path(__file__).resolve().parents[1]
SHANGHAI = timezone(timedelta(hours=8))
ARXIV = "https://export.arxiv.org/api/query"
GRAPH = "https://api.semanticscholar.org/graph/v1/paper/"
SEEDS = ("2402.15391", "2503.18938", "2410.11758")
NS = {"a": "http://www.w3.org/2005/Atom", "o": "http://a9.com/-/spec/opensearch/1.1/",
      "x": "http://arxiv.org/schemas/atom"}
ARXIV_ID = re.compile(r"(?:\d{4}\.\d{4,5}|[a-z-]+(?:\.[a-z]+)?/\d{7})(?:v(\d+))?$", re.I)
DATE_FORMAT = "%Y%m%d%H%M"
PAPER_FIELDS = ("title", "authors", "published", "source", "arxiv", "doi")
GROUPS = {"world": "潜动作世界模型", "representation": "潜动作表示学习", "policy": "潜动作策略与控制", "code": "Code World Models", "spatial": "空间重建与推理"}

# Search both explicit terms and combinations describing a differently named method.
def terms(*phrases):
    return "(" + " OR ".join(f'{field}:"{phrase}"' for phrase in phrases for field in ("ti", "abs")) + ")"


EXPLICIT = terms("latent action", "latent actions", "pseudo-action", "pseudo-actions",
                 "unsupervised action discovery", "action-free video", "actionless video")
METHOD = terms("inverse dynamics", "action token", "action tokens", "latent controls",
               "action representation", "action representations", "action codebook",
               "motion tokens", "motion codes", "inferred actions", "action discovery",
               "visual action tokens", "implicit actions", "transition tokens")
APPLICATION = terms("world model", "world models", "video prediction", "video generation",
                    "visual dynamics", "robot policy", "policy pretraining", "future observations",
                    "action transfer", "imitation learning", "robot manipulation")
CODE_WORLD = terms("code world model", "code world models", "executable world state", "programmable world model", "code-driven generative rendering")
QUERY = f"({EXPLICIT} OR {CODE_WORLD} OR ({METHOD} AND {APPLICATION})) AND (cat:cs.* OR cat:stat.ML OR cat:eess.IV)"

# Pair each task with an observation or modeling context. A generic mention of spatial memory,
# a video or a benchmark on its own should not place a paper in the review queue.
SPATIAL_TASK = terms("spatial reasoning", "spatial understanding", "spatial intelligence",
                     "spatial memory", "spatial question answering", "spatial QA",
                     "3D question answering", "3D visual grounding", "3D scene understanding",
                     "spatial awareness", "spatial perception", "spatial benchmark",
                     "3D vision-language", "3D object tracking", "3D memory", "object memory")
RECONSTRUCTION = terms("3D reconstruction", "4D reconstruction", "geometric reconstruction",
                       "dense reconstruction", "geometry estimation", "scene reconstruction",
                       "geometry foundation", "geometric foundation", "visual odometry", "3D instance segmentation")
SPATIAL_CONTEXT = terms("video", "videos", "multi-view", "multiview", "cross-view",
                        "egocentric", "streaming", "binocular", "RGB-D", "RGB views", "3D detection",
                        "online", "recurrent", "incremental", "long-horizon", "feed-forward", "agentic")
SPATIAL_QUERY = (f"(({SPATIAL_TASK} OR {RECONSTRUCTION}) AND {SPATIAL_CONTEXT}) "
                 "AND (cat:cs.* OR cat:eess.IV)")

# Only auto-publish when the authors describe both learning an action AND using it.
# Other wording and conflicting accounts go into the review queue.
ACTION = r"(?:latent actions?|pseudo[- ]actions?|action tokens?|latent controls?|action representations?)\b"
VISION = r"\b(?:videos?|(?:image|video|consecutive|adjacent|successive) frames?|(?:visual|adjacent|consecutive|successive|point[- ]cloud) observations?)\b"
LEARN = r"\b(?:extract(?:s|ed|ing)?|infer(?:s|red|ring)?|learn(?:s|ed|ing)?|discover(?:s|ed|ing)?|deriv(?:e|es|ed|ing))\b"
GENERATION = [
    rf"(?:world|dynamics|video prediction) model[^.!?]{{0,90}}(?:condition(?:s|ed|ing)? on|takes? as input|driven by)[^.!?]{{0,40}}{ACTION}",
    rf"(?:us(?:e|es|ing)|condition(?:s|ed|ing)? on|given) (?:these |the |our |learned |inferred |discrete |continuous )*{ACTION}[^.!?]{{0,110}}(?:predict|generat|roll out)[^.!?]{{0,50}}(?:frames?|observations?|states?|videos?)",
    rf"(?:predict|generat)[^.!?]{{0,50}}(?:next|future|subsequent)[^.!?]{{0,45}}(?:frames?|observations?|states?|videos?)[^.!?]{{0,65}}(?:condition(?:s|ed|ing)? on|from|given|using)[^.!?]{{0,28}}{ACTION}",
]
POLICY = [
    rf"(?:pretrain|train|teach)[^.!?]{{0,55}}(?:vla|polic(?:y|ies)|vision[- ]language[- ]action model)[^.!?]{{0,65}}(?:predict|imitate)[^.!?]{{0,40}}{ACTION}",
    rf"(?:us(?:e|es|ing)|on) (?:these |the |our |learned |inferred |discrete |continuous )*{ACTION}[^.!?]{{0,50}}(?:pretrain|to train|to supervise)[^.!?]{{0,60}}(?:polic(?:y|ies)|vla|vision[- ]language[- ]action model)",
]
BACKGROUND = re.compile(r"\b(?:prior|previous|existing|earlier|other) (?:work|studies|methods?|approaches?|models?)|\b(?:baselines?|unlike|rather than|instead of|fails? to|do(?:es)? not|cannot|survey|future work)\b")
OWN = re.compile(r"\b(?:this (?:paper|work) (?:introduces|proposes|presents)|we (?:first |then |further |also )?(?:propose|introduce|present|develop|train|pretrain|use|learn|infer|extract|design|build)|our (?:method|approach|model|framework|policy|system))\b")
CITATION_SIGNAL = re.compile(r"latent[- ]actions?|pseudo[- ]actions?|inverse dynamics|action (?:tokens?|representations?|discovery|codebooks?)|latent controls?|action[- ]free|actionless|(?:infer|learn|extract)\w*[^.!?]{0,55}(?:control signals?|actions?)[^.!?]{0,55}(?:frames?|videos?)", re.I)
SOURCE_ERRORS = (URLError, TimeoutError, OSError, ValueError, ET.ParseError)


def temporary_source_failure(error):
    """Identify retryable HTTP or transport errors while reading primary metadata."""
    if isinstance(error, HTTPError):
        return error.code in {408, 429, 500, 502, 503, 504}
    if isinstance(error, URLError):
        error = error.reason
    if isinstance(error, socket.gaierror):
        return error.errno == socket.EAI_AGAIN
    return isinstance(error, (TimeoutError, socket.timeout, ConnectionError, IncompleteRead))


def classify(abstract):
    """Return a supported public annotation, or None when an editor must decide."""
    text = " ".join(abstract.lower().replace("–", "-").split())
    text = text.replace("latent-action", "latent action")
    if not OWN.search(text):
        return None
    sentences = re.split(r"(?<=[.!?])\s+", text)
    for index, sentence in enumerate(sentences):
        if BACKGROUND.search(sentence):
            continue
        # Policy papers sometimes state the visual source and training objective in one claim.
        if (OWN.search(sentence) and "video demonstrations" in sentence and
            re.search(r"via latent actions? jointly optimiz\w* for policy learning and action decoding", sentence)):
            return {"group": "policy", "representation": "other", "model_types": ["策略模型"], "tags": [],
                    "summary": "从视频示范学习潜动作，用策略学习和动作解码共同训练动作表示。"}
        # One sentence must explicitly connect visual evidence, inference and actions.
        if not (re.search(LEARN, sentence) and re.search(ACTION, sentence) and re.search(VISION, sentence)):
            continue
        evidence = re.search(rf"{LEARN}[^.!?;]{{0,85}}{ACTION}[^.!?;]{{0,45}}(?:from|between|across|using|in) [^.!?;]{{0,45}}{VISION}", sentence)
        if not evidence:
            continue
        # A conventional representation of labeled actions is insufficient evidence of latent action learning.
        if ("action representation" in evidence.group() and
            not re.search(r"latent action|without (?:recorded |ground.truth )?actions?|action[- ]free|unlabel(?:l)?ed", text)):
            continue
        preceding = sentences[max(0, index - 2):index]
        if not (OWN.search(sentence) or any(OWN.search(s) and not BACKGROUND.search(s) for s in preceding)):
            continue
        nearby = [s for s in sentences[index:index + 3] if not BACKGROUND.search(s)]
        world = any(re.search(pattern, s) for s in nearby for pattern in GENERATION)
        policy = any(re.search(pattern, s) for s in nearby for pattern in POLICY)
        observation = "观测序列" if "observations" in evidence.group() else "视频观测"
        use = None
        model_type = "潜动作世界模型"
        tags = []
        if world:
            use = "用学到的动作作为条件预测后续观测"
        elif ("world model" in text and
              re.search(r"latent actions? condition [^.!?]{0,45}future predictions?", " ".join(nearby))):
            observation = "点云观测" if "point-cloud observations" in evidence.group() else observation
            model_type = "潜动作状态世界模型"
            world, use = True, "以学到的动作为条件预测未来状态"
        elif ("world model" in " ".join(preceding + [sentence]) and
              re.search(r"through visual prediction pretraining", sentence)):
            world, use = True, "通过视觉预测训练世界模型"
            model_type = "潜动作视频世界模型"
        elif (re.search(r"latent world model [^.!?]{0,40}predicts? [^.!?]{0,40}future [^.!?]{0,30}features", sentence)
              and re.search(r"errors?[^.!?]{0,100}backpropagate[^.!?]{0,75}latent actions?", " ".join(nearby))):
            world, use = True, "让世界模型递推未来特征，并用多步预测误差训练动作表示"
            model_type = "潜动作特征世界模型"
            tags = ["多步预测"]
        elif policy:
            use = "用学到的动作训练策略"
        elif any(re.search(r"(?:latent space|action representations?) (?:supports?|enables?) [^.!?]{0,90}action transfer", s)
                 for s in sentences[index:index + 7] if not BACKGROUND.search(s)):
            use = "用学到的表示迁移动作"
        if not use:
            continue
        representation = "other"
        for name in ("discrete", "continuous"):
            if re.search(rf"\b{name}\s+{ACTION}", evidence.group()):
                representation = name
        kind = {"discrete": "离散", "continuous": "连续", "other": ""}[representation]
        group = "world" if world else ("policy" if policy else "representation")
        if not world:
            model_type = "策略模型" if policy else "动作编码器"
        return {"group": group, "representation": representation, "model_types": [model_type], "tags": tags,
                "summary": f"从{observation}中学习{kind}动作表示，{use}。"}
    return None


class Sources:
    """Space requests per service and fetch their public, read-only endpoints."""

    def __init__(self):
        self.last = {}

    def fetch(self, endpoint, params, service):
        delay = 3.1 if service == "arxiv" else 1.1
        elapsed = time.monotonic() - self.last.get(service, float("-inf"))
        if elapsed < delay:
            time.sleep(delay - elapsed)
        headers = {"User-Agent": "Awesome-Latent-Action-World-Models/1.0 (research catalogue)"}
        if service == "citations" and os.environ.get("S2_API_KEY"):
            headers["x-api-key"] = os.environ["S2_API_KEY"]
        request = Request(endpoint + "?" + urlencode(params), headers=headers)
        self.last[service] = time.monotonic()
        with urlopen(request, timeout=40) as response:
            return response.read()

    def arxiv_pages(self, params):
        start = 0
        while True:
            page = ET.fromstring(self.fetch(ARXIV, {**params, "start": start, "max_results": 100}, "arxiv"))
            total = int(page.findtext("o:totalResults", namespaces=NS) or "")
            entries = page.findall("a:entry", NS)
            if not entries and start < total:
                raise ValueError(f"Incomplete arXiv page at offset {start} of {total}")
            for entry in entries:
                yield atom_paper(entry)
            start += len(entries)
            if start >= total:
                return

    def search(self, since, now):
        # Bounded date slices also support catching up after an extended outage.
        start = since.replace(hour=0, minute=0, second=0, microsecond=0)
        while start <= now:
            stop = min(now, start + timedelta(days=30) - timedelta(minutes=1))
            date_range = f"submittedDate:[{start:{DATE_FORMAT}} TO {stop:{DATE_FORMAT}}]"
            order = {"sortBy": "submittedDate", "sortOrder": "ascending"}
            yield from self.arxiv_pages({**order, "search_query": f"{QUERY} AND {date_range}"})
            for paper in self.arxiv_pages({**order, "search_query": f"{SPATIAL_QUERY} AND {date_range}"}):
                paper["review_topic"] = "spatial"
                yield paper
            start = (stop + timedelta(minutes=1)).replace(second=0, microsecond=0)

    def by_id(self, ids):
        unique = sorted(set(ids))
        for index in range(0, len(unique), 75):
            batch = unique[index:index + 75]
            yield from self.arxiv_pages({"id_list": ",".join(batch)})

    def citation_pages(self, seed, offset):
        """Yield whole citation pages with the next resumable offset."""
        while True:
            raw = self.fetch(f"{GRAPH}ARXIV:{seed}/citations",
                             {"offset": offset, "limit": 100,
                              "fields": "title,abstract,externalIds,publicationDate,authors,url"}, "citations")
            page = json.loads(raw)
            if not isinstance(page, dict) or not isinstance(page.get("data"), list):
                raise ValueError("Citation service returned no results page")
            next_offset = page.get("next")
            if next_offset is not None and (not isinstance(next_offset, int) or next_offset <= offset):
                raise ValueError("Citation page offset did not advance")
            records = []
            for item in page["data"]:
                paper = item.get("citingPaper") or {}
                title = paper.get("title") or ""
                abstract = paper.get("abstract") or ""
                if not title or not CITATION_SIGNAL.search(title + " " + abstract):
                    continue
                ids = paper.get("externalIds") or {}
                aid = canonical_arxiv(ids.get("ArXiv"))
                doi = canonical_doi(ids.get("DOI"))
                records.append({"title": title, "abstract": abstract, "arxiv": aid, "doi": doi,
                       "source": ("https://arxiv.org/abs/" + aid if aid else
                                  "https://doi.org/" + doi if doi else paper.get("url")),
                       "published": paper.get("publicationDate"),
                       "authors": [a["name"] for a in paper.get("authors") or [] if a.get("name")]})
            yield records, next_offset
            if next_offset is None:
                return
            offset = next_offset


def canonical_arxiv(value):
    match = ARXIV_ID.search(value or "")
    return re.sub(r"v\d+$", "", match.group(), flags=re.I).lower() if match else None


def canonical_doi(value):
    return re.sub(r"^(?:https?://(?:dx\.)?doi\.org/|doi:\s*)", "", (value or "").strip(), flags=re.I).lower() or None


def atom_paper(entry):
    """Parse an official Atom entry and keep its first-submission date separate from revision."""
    def field(name):
        return " ".join((entry.findtext(name, namespaces=NS) or "").split())
    url = field("a:id")
    aid = canonical_arxiv(url)
    if not aid:
        raise ValueError(f"arXiv query error: {field('a:summary')[:240]}")
    match = ARXIV_ID.search(url)
    title = field("a:title")
    published = field("a:published")
    if not title or not published:
        raise ValueError(f"Incomplete arXiv entry {aid}")
    return {"title": title, "authors": [" ".join(n.text.split()) for n in entry.findall("a:author/a:name", NS) if n.text],
            "published": published[:10], "source": "https://arxiv.org/abs/" + aid,
            "arxiv": aid, "doi": canonical_doi(field("x:doi")), "abstract": field("a:summary"),
            "arxiv_version": int(match.group(1) or 1), "revised_at": field("a:updated")}


def identity_keys(record):
    arxiv = canonical_arxiv(record.get("arxiv"))
    doi = canonical_doi(record.get("doi"))
    title = unicodedata.normalize("NFKC", record["title"]).casefold()
    normalized = "".join(char for char in title if char.isalnum())
    return [k for k in ("arxiv:" + arxiv if arxiv else None, "doi:" + doi if doi else None,
                        "title:" + normalized if normalized else None) if k]


def identity_index(records):
    return {key: record for record in records for key in identity_keys(record)}


def lookup(index, record):
    for key in identity_keys(record):
        found = index.get(key)
        if found is None:
            continue
        if key.startswith("title:"):
            conflicts = ((canonical_arxiv, "arxiv"), (canonical_doi, "doi"))
            if any(fn(found.get(name)) and fn(record.get(name)) and
                   fn(found[name]) != fn(record[name]) for fn, name in conflicts):
                continue
        return found
    return None


def revise(existing, item):
    """Retain editorial notes and links. Refresh official metadata from the newest revision."""
    if not item.get("arxiv_version") or item["arxiv_version"] < (existing.get("arxiv_version") or 0):
        return
    if existing.get("openreview") and not existing.get("arxiv"):
        existing["source"] = item["source"]
        if existing.get("publication_status") in ("匿名投稿", "公开投稿"):
            existing.pop("publication_status")
    if item.get("published"):
        if not existing.get("published_source") or item["published"] < existing["published"]:
            existing["published"] = item["published"]
            if existing.get("published_source"):
                existing["published_source"] = item["source"]
    for name in ("title", "authors", "arxiv", "doi", "arxiv_version", "revised_at"):
        if item.get(name):
            existing[name] = item[name]
    if existing.get("openreview_date"):
        existing["published"] = min(existing["published"], existing["openreview_date"])


def merge(papers, candidates, entries):
    public = identity_index(papers)
    backlog = identity_index(candidates)
    # An editor may admit a queued article by adding its verified record to papers.json.
    added = [p["id"] for p in papers if lookup(backlog, p)]
    # A review match must reach the backlog before any duplicate can auto-publish.
    for item in sorted(entries, key=lambda entry: not entry.get("review_topic")):
        existing = lookup(public, item)
        pending = lookup(backlog, item)
        if existing:
            revise(existing, item)
            public.update(identity_index([existing]))
            continue
        if pending and pending.get("status") == "dismissed":
            continue
        # Keep spatial candidates under editorial review on subsequent by-ID refreshes too.
        topic = item.get("review_topic") or (pending and pending.get("review_topic"))
        annotation = classify(item.get("abstract", "")) if item.get("arxiv_version") and not topic else None
        if not annotation:
            if pending:
                if item.get("arxiv_version"):
                    pending["title"] = item["title"]
                    pending["source"] = item["source"]
                    pending["arxiv"] = item["arxiv"]
                    pending["doi"] = item.get("doi") or pending.get("doi")
                    backlog.update(identity_index([pending]))
            else:
                pending = {name: item.get(name) for name in ("title", "arxiv", "doi", "source", "published")}
                pending["status"] = "pending"
                candidates.append(pending)
                backlog.update(identity_index([pending]))
            if topic:
                pending["review_topic"] = topic
            continue
        record = {name: item.get(name) for name in PAPER_FIELDS}
        record.update(annotation, id=item["arxiv"],
                      arxiv_version=item["arxiv_version"], revised_at=item["revised_at"],
                      code=None, project=None)
        papers.append(record)
        public.update(identity_index([record]))
        added.append(record["id"])
    candidates[:] = [c for c in candidates if not lookup(public, c)]
    return added


def iso(dt):
    return dt.astimezone(timezone.utc).isoformat(timespec="seconds").replace("+00:00", "Z")


def stamp(text):
    return datetime.fromisoformat(text.replace("Z", "+00:00"))


def read_json(path, default):
    return json.loads(path.read_text(encoding="utf-8")) if path.exists() else default


def atomic_write(path, value):
    """Publish a complete file via rename and preserve it on no-op runs."""
    if path.exists() and path.read_text(encoding="utf-8") == value:
        return
    with tempfile.NamedTemporaryFile("w", encoding="utf-8", dir=path.parent, delete=False) as output:
        tmp = Path(output.name)
        try:
            output.write(value)
            output.flush()
            os.fchmod(output.fileno(), 0o644)
            os.replace(tmp, path)
        finally:
            tmp.unlink(missing_ok=True)


def render_readme(path, papers):
    original = path.read_text(encoding="utf-8")
    start, end = "<!-- papers:start -->", "<!-- papers:end -->"
    if original.count(start) != 1 or original.count(end) != 1 or original.index(start) > original.index(end):
        raise ValueError("README needs one ordered pair of paper-list markers")
    before, remaining = original.split(start)
    _, after = remaining.split(end)
    lines = []
    for key, heading in GROUPS.items():
        group = sorted((p for p in papers if p["group"] == key), key=lambda p: p["published"], reverse=True)
        lines.extend([f"### {heading}（{len(group)}）", ""])
        for p in group:
            title = escape(p["title"]).replace("[", "\\[").replace("]", "\\]")
            links = [f"[{label}](<{p[field]}>)" for field, label in
                     (("code", "Code"), ("project", "Project"), ("openreview", "OpenReview"))
                     if p.get(field) and p[field] != p["source"]]
            if p.get("publication_status"):
                links.append(p["publication_status"])
            extra = " · " + " · ".join(links) if links else ""
            lines.append(f"- {p['published']} · [{title}](<{p['source']}>)" + extra)
        lines.append("")
    return before + start + "\n\n" + "\n".join(lines) + "\n" + end + after


def save_catalogue(root, papers, status, now, candidates):
    """Publish manual and automatic additions as one batch; keep discovery dates independent."""
    data = root / "data"
    current_time = iso(now)
    legacy_ids = set(status.get("latest_added_ids") or [])
    legacy_time = status.get("latest_added_at")
    added = []
    for paper in papers:
        if not paper.get("added_at"):
            if paper["id"] in legacy_ids and legacy_time:
                paper["added_at"] = legacy_time
            else:
                paper["added_at"] = current_time
                added.append(paper["id"])
    latest = max((p["added_at"] for p in papers), key=stamp, default=None)
    status["latest_added_at"] = latest
    status["latest_added_ids"] = [p["id"] for p in papers if p["added_at"] == latest]
    status.setdefault("last_checked_at", None)
    # Validate the marker contract before writing any generated files.
    readme = render_readme(root / "README.md", papers)
    for name, obj in (("papers", papers), ("candidates", candidates)):
        if name == "candidates" and not obj and not (data / "candidates.json").exists():
            continue
        atomic_write(data / f"{name}.json", json.dumps(obj, ensure_ascii=False, indent=2) + "\n")
    atomic_write(root / "README.md", readme)
    atomic_write(data / "status.json", json.dumps(status, ensure_ascii=False, indent=2) + "\n")
    return added


def due(status, now):
    """Run the scheduled search once per Shanghai calendar day after a successful check."""
    if not status.get("last_checked_at"):
        return True
    last = stamp(status["last_checked_at"]).astimezone(SHANGHAI).date()
    return last < now.astimezone(SHANGHAI).date()


def update(root, sources, now):
    data = root / "data"
    papers = json.loads((data / "papers.json").read_text(encoding="utf-8"))
    candidates = read_json(data / "candidates.json", [])
    status = read_json(data / "status.json", {})
    cutoff = stamp(status["last_checked_at"]) - timedelta(days=7) if status.get("last_checked_at") else now - timedelta(days=30)
    # Full paging completes before moving any progress cursor or publishing files.
    try:
        fresh = list(sources.search(cutoff, now))
        seen_ids = {p["arxiv"] for p in fresh}
        ids = {canonical_arxiv(p.get("arxiv")) for p in papers}
        ids.update(canonical_arxiv(p.get("arxiv")) for p in candidates if p["status"] == "pending")
        fresh.extend(sources.by_id(ids - seen_ids - {None}))
    except (OSError, IncompleteRead) as error:
        if isinstance(error, HTTPError) and error.code == 403:
            print(f"arXiv denied this request; catalogue and check time retained: {error}", file=sys.stderr)
            raise SystemExit(77) from error
        if not temporary_source_failure(error):
            raise
        print(f"arXiv update deferred; catalogue and check time retained: {error}", file=sys.stderr)
        raise SystemExit(75) from error
    citations = []
    audit = dict(status.get("citation_sources") or {})
    seeds = sorted(SEEDS, key=lambda seed: audit.get(seed, {}).get("last_attempt_at", ""))
    fetched = {p["arxiv"] for p in fresh}
    for index, seed in enumerate(seeds):
        state = dict(audit.get(seed) or {})
        state["last_attempt_at"] = iso(now)
        try:
            for batch, next_offset in sources.citation_pages(seed, state.get("offset", 0)):
                missing_ids = {p["arxiv"] for p in batch if p.get("arxiv")} - fetched
                verified = list(sources.by_id(missing_ids))
                fresh.extend(verified)
                fetched.update(p["arxiv"] for p in verified)
                citations.extend(batch)
                # Advance only after the entire page and its primary metadata were read.
                state["offset"] = next_offset or 0
            audit[seed] = {"last_success_at": iso(now), "last_attempt_at": iso(now), "state": "ok"}
        except SOURCE_ERRORS as error:
            print(f"Citation sync deferred ({seed}): {error}", file=sys.stderr)
            audit[seed] = {**state, "state": "retry"}
            if getattr(error, "code", None) in {401, 403, 429}:
                for remaining in seeds[index + 1:]:
                    audit[remaining] = {**audit.get(remaining, {}), "state": "retry"}
                break
    merge(papers, candidates, [*fresh, *citations])
    status["last_checked_at"] = iso(now)
    status["citation_sources"] = audit
    added = save_catalogue(root, papers, status, now, candidates)
    print(f"Checked {len(fresh)} arXiv entries, {len(citations)} citing candidates. "
          f"Added {len(added)}; {sum(c['status'] == 'pending' for c in candidates)} pending.")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--root", type=Path, default=ROOT, help="Catalogue checkout")
    parser.add_argument("command", choices=["update", "due", "render"])
    args = parser.parse_args()
    root = args.root.resolve()
    now = datetime.now(timezone.utc)
    if args.command == "update":
        update(root, Sources(), now)
    elif args.command == "due":
        print("yes" if due(read_json(root / "data/status.json", {}), now) else "no")
    else:
        papers = json.loads((root / "data/papers.json").read_text(encoding="utf-8"))
        candidates = read_json(root / "data/candidates.json", [])
        merge(papers, candidates, [])
        status = read_json(root / "data/status.json", {})
        save_catalogue(root, papers, status, now, candidates)


if __name__ == "__main__":
    main()

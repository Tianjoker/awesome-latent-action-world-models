"""Validate published research briefs, or print the daily editorial queue.

Run python3 scripts/briefs.py check before publication. The queue command lists
new additions, revised manuscripts and an initial selection for historical review.
"""

import argparse
import json
import math
import re
from pathlib import Path
from urllib.parse import urlsplit

ROOT = Path(__file__).resolve().parents[1]
from collect import ACTIVE_GROUPS


def check(briefs, papers):
    """Reject missing evidence and inconsistent chart data before Pages deploys."""
    def require(condition, message):
        if not condition:
            raise ValueError(f"{paper_id}: {message}")

    def fields(record, names):
        for name in names.split():
            require(isinstance(record.get(name), str) and record[name].strip(), f"missing {name}")

    def source(record, name="source"):
        fields(record, name)
        link = urlsplit(record[name])
        require(link.scheme == "https" and link.hostname, f"invalid {name}")

    for paper_id, brief in briefs.items():
        require(paper_id in papers, "no matching paper in the catalogue")
        fields(brief, "version question claim takeaway method cluster read_if read_next")
        source(brief, "introduction_source")
        require(urlsplit(brief["introduction_source"]).fragment,
                "link the introduction section or its PDF page")
        introduction = brief.get("introduction")
        require(isinstance(introduction, list) and len(introduction) >= 3, "missing question-led introduction")
        for paragraph in introduction:
            require(isinstance(paragraph, dict), "malformed introduction paragraph")
            fields(paragraph, "question answer")
        study = brief.get("study")
        require(isinstance(study, dict), "missing full-paper study notes")
        fields(study, "problem training protocol interpretation")
        for name in ("hypothesis", "inference", "follow_up"):
            if name in study:
                fields(study, name)
        source(brief)
        source(brief, "method_source")
        require(isinstance(brief.get("related"), list) and len(brief["related"]) >= 2, "two related works required")
        for related in brief["related"]:
            fields(related, "name relation")
            source(related)
        require(isinstance(brief.get("experiments"), list) and brief["experiments"], "missing experiment")
        for experiment in brief["experiments"]:
            fields(experiment, "title locator analysis limitation")
            source(experiment)
            rows = experiment.get("series")
            if experiment.get("kind") == "qualitative":
                require(rows is None, "qualitative evidence cannot contain chart data")
            else:
                fields(experiment, "metric unit")
                require(isinstance(rows, list) and len(rows) >= 2, "chart needs comparable observations")
            for row in rows or []:
                fields(row, "label")
                require(type(row.get("value")) in (int, float) and math.isfinite(row["value"]), "invalid chart value")
            if "figure" in experiment:
                figure = experiment["figure"]
                fields(figure, "caption")
                source(figure, "url")
                source(figure)


def queue(papers, briefs, latest):
    """Show uncovered papers and flag an arXiv version newer than the reviewed one."""
    backlog = {group: [] for group in ACTIVE_GROUPS}
    for paper in sorted(papers.values(), key=lambda p: (p["added_at"], p["published"]), reverse=True):
        if paper["group"] not in ACTIVE_GROUPS:
            continue
        key = paper["id"]
        brief = briefs.get(key)
        if brief:
            version = re.search(r"\bv(\d+)\b", brief["version"], re.I)
            if not version:
                version = re.search(r"\d{4}\.\d{4,5}v(\d+)", brief["source"])
            if paper.get("arxiv_version") and version and int(version[1]) < paper["arxiv_version"]:
                print("复核修订", key, paper["title"], sep="\t")
        elif key in latest:
            print("最近收录", key, paper["title"], sep="\t")
        else:
            backlog[paper["group"]].append(paper)
    for group, pending in backlog.items():
        print(f"{group} 还有 {len(pending)} 篇历史导读待补")
        for paper in pending[:3]:
            print("历史候选", paper["id"], paper["title"], sep="\t")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("action", choices=("check", "queue"))
    action = parser.parse_args().action
    data = ROOT / "data"
    records = {p["id"]: p for p in json.loads((data / "papers.json").read_text())}
    document = json.loads((data / "briefs.json").read_text())
    if document.get("schema_version") != 1 or not isinstance(document.get("briefs"), dict):
        parser.error("unsupported briefs.json format")
    briefs = document["briefs"]
    check(briefs, records)
    print(f"已核导读 {len(briefs)} / 论文 {len(records)}")
    if action == "queue":
        queue(records, briefs, set(json.loads((data / "status.json").read_text())["latest_added_ids"]))

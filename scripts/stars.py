"""Refresh the public repository star counts in data/stars.json with python3 scripts/stars.py."""

import json
import os
import re
import sys
from collections import Counter
from datetime import datetime, timezone
from http.client import HTTPException
from urllib.error import HTTPError
from urllib.parse import urlsplit
from urllib.request import HTTPRedirectHandler, Request, build_opener

from collect import ACTIVE_GROUPS, ROOT, atomic_write, iso, read_json


def github_name(url):
    """Extract a repository from a reviewed GitHub code link, including deep links."""
    parts = urlsplit(url or "")
    if parts.scheme not in {"http", "https"} or parts.netloc.lower() not in {"github.com", "www.github.com"}:
        return None
    path = parts.path.strip("/").split("/")
    if len(path) < 2:
        return None
    owner, repo = path[0], path[1].removesuffix(".git")
    if re.fullmatch(r"[A-Za-z0-9-]+", owner) and re.fullmatch(r"[A-Za-z0-9_.-]+", repo) and repo not in {".", ".."}:
        return f"{owner}/{repo}"
    return None


class RateLimited(Exception):
    """GitHub requested that this run stop sending requests."""


class GitHubRedirect(HTTPRedirectHandler):
    """Keep authenticated quota across GitHub's same-origin redirects for renamed repositories."""

    def redirect_request(self, req, fp, code, msg, headers, newurl):
        redirected = super().redirect_request(req, fp, code, msg, headers, newurl)
        token = req.get_header("Authorization")
        if redirected and token and urlsplit(newurl)[:2] == ("https", "api.github.com"):
            redirected.add_unredirected_header("Authorization", token)
        return redirected


urlopen = build_opener(GitHubRedirect()).open


def fetch_repository(name):
    """Return canonical public repository identity and count, or None for an unavailable repo."""
    request = Request(f"https://api.github.com/repos/{name}", headers={
        "Accept": "application/vnd.github+json",
        "User-Agent": "awesome-latent-action-world-models",
    })
    token = os.environ.get("GH_TOKEN") or os.environ.get("GITHUB_TOKEN")
    if token:
        request.add_unredirected_header("Authorization", f"Bearer {token}")
    try:
        with urlopen(request, timeout=15) as response:
            data = json.load(response)
    except HTTPError as error:
        if error.code in {404, 410, 451}:
            return None
        if error.code == 429 or error.code == 403 and (
            error.headers.get("X-RateLimit-Remaining") == "0" or error.headers.get("Retry-After")
            or b"rate limit" in error.read(4096).lower()
        ):
            raise RateLimited(f"GitHub rate limit (HTTP {error.code})") from error
        raise
    if data.get("private") or data.get("visibility", "public") != "public":
        return None
    canonical = github_name(data.get("html_url"))
    stars = data.get("stargazers_count")
    if not canonical or canonical != data.get("full_name") or type(stars) is not int or stars < 0:
        raise ValueError(f"Incomplete GitHub response for {name}")
    return canonical, stars


def collect_stars(papers, previous, checked_at, fetch=fetch_repository):
    """Refresh active topics, keeping frozen snapshots unless an active paper shares the repo."""
    sources = {}
    frozen = []
    for paper in papers:
        if paper["group"] == "related":
            continue
        name = github_name(paper.get("code"))
        if not name:
            continue
        if paper["group"] in ACTIVE_GROUPS:
            sources.setdefault(name.lower(), (name, set()))[1].add(paper["id"])
        else:
            frozen.append((name, paper["id"]))
    history = {}
    for item in previous.get("repositories", []):
        for name in [item["full_name"], *item.get("aliases", [])]:
            history[name.lower()] = item

    results = {}
    resolved = {}
    stopped = False
    for source, paper_ids in sources.values():
        prior = history.get(source.lower())
        # A second reviewed link may already have resolved to this exact repository.
        confirmed = results.get(source.lower())
        try:
            if confirmed and confirmed["status"] == "ok":
                fetched = (confirmed["full_name"], confirmed["stars"])
            elif stopped:
                raise RateLimited()
            else:
                fetched = fetch(source)
            if fetched is None:
                name, stars, date, status = source, None, None, "unavailable"
            else:
                name, stars = fetched
                date, status = checked_at, "ok"
        except (RateLimited, OSError, HTTPException, ValueError) as error:
            if not stopped:
                print(f"{source}: {error}", file=sys.stderr)
            stopped = stopped or isinstance(error, RateLimited)
            if prior and prior["stars"] is not None:
                name, stars, date, status = prior["full_name"], prior["stars"], prior["checked_at"], "stale"
            else:
                name, stars, date, status = source, None, None, "unavailable"

        key = name.lower()
        item = results.setdefault(key, {
            "full_name": name, "html_url": f"https://github.com/{name}", "stars": stars,
            "checked_at": date, "status": status, "paper_ids": set(), "aliases": set(),
        })
        if status == "ok":
            item.update(full_name=name, html_url=f"https://github.com/{name}", stars=stars, checked_at=date, status=status)
        item["paper_ids"].update(paper_ids)
        if source.lower() != key:
            item["aliases"].add(source)
        resolved[source.lower()] = item
        if prior:
            resolved[prior["full_name"].lower()] = item

    # Resolve frozen links after active requests so old aliases share refreshed counts.
    for source, paper_id in frozen:
        prior = history.get(source.lower())
        key = prior["full_name"].lower() if prior else source.lower()
        item = resolved.get(key) or results.get(key)
        if not item:
            if not prior:
                continue
            item = results[key] = {**prior, "paper_ids": set(), "aliases": set()}
        item["paper_ids"].add(paper_id)
        if source.lower() != item["full_name"].lower():
            item["aliases"].add(source)

    repositories = sorted(results.values(), key=lambda item: item["full_name"].lower())
    for item in repositories:
        item["paper_ids"] = sorted(item["paper_ids"])
        if item["aliases"]:
            item["aliases"] = sorted(item["aliases"], key=str.lower)
        else:
            del item["aliases"]
    return {"checked_at": checked_at, "repositories": repositories}


def main():
    path = ROOT / "data/stars.json"
    papers = read_json(ROOT / "data/papers.json", [])
    result = collect_stars(papers, read_json(path, {}), iso(datetime.now(timezone.utc)))
    atomic_write(path, json.dumps(result, indent=2, ensure_ascii=False) + "\n")
    counts = Counter(item["status"] for item in result["repositories"])
    print(f"GitHub stars: {counts['ok']} verified, {counts['stale']} cached, {counts['unavailable']} unavailable")


if __name__ == "__main__":
    main()

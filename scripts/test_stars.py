import io
import json
import unittest
from contextlib import redirect_stderr
from unittest.mock import Mock, patch
from urllib.error import HTTPError
from urllib.request import Request

from stars import GitHubRedirect, RateLimited, collect_stars, fetch_repository, github_name


def paper(paper_id, path, group="code"):
    return {"id": paper_id, "group": group, "code": f"https://github.com/{path}"}


class TestStars(unittest.TestCase):
    def test_reviewed_links_only_and_rename(self):
        papers = [paper("1", "old/model.git"), paper("2", "New/Model/tree/master"),
                  {"id": "3", "group": "code", "project": "https://github.com/other/repo"}]
        fetch = Mock(return_value=("New/Model", 0))
        rows = collect_stars(papers, {}, "date1", fetch)["repositories"]
        fetch.assert_called_once_with("old/model")
        self.assertEqual(rows, [{"full_name": "New/Model", "html_url": "https://github.com/New/Model",
                                 "stars": 0, "checked_at": "date1", "status": "ok",
                                 "paper_ids": ["1", "2"], "aliases": ["old/model"]}])
        self.assertIsNone(github_name("https://github.com.example.com/bad/name"))
        self.assertIsNone(github_name("https://github.com/owner"))

    def test_frozen_topics_keep_snapshots_and_related_repositories_drop_out(self):
        papers = [paper("1", "old/model"), paper("2", "demo/b"), paper("3", "demo/c"),
                  paper("4", "demo/d"), paper("5", "demo/b")]
        previous = collect_stars(papers, {}, "date1", lambda name: ("new/model" if name == "old/model" else name, 0))
        for entry, group in zip(papers, ("world", "policy", "representation", "related", "related")):
            entry["group"] = group
        fetch = Mock()
        rows = collect_stars(papers, previous, "date2", fetch)["repositories"]
        fetch.assert_not_called()
        self.assertEqual([row["paper_ids"] for row in rows], [["2"], ["3"], ["1"]])
        self.assertEqual(rows[-1]["aliases"], ["old/model"])
        for row in rows:
            self.assertEqual((row["checked_at"], row["stars"]), ("date1", 0))

    def test_shared_repository_refreshes_from_active_links_only(self):
        papers = [paper("1", "old/model"), paper("2", "new/model", "spatial"),
                  paper("3", "new/model", "related"), paper("4", "new/model", "policy")]
        previous = collect_stars(papers[:1], {}, "date1", lambda name: ("new/model", 2))
        papers[0]["group"] = "world"
        fetch = Mock(return_value=("new/model", 9))
        row, = collect_stars(papers, previous, "date2", fetch)["repositories"]
        fetch.assert_called_once_with("new/model")
        self.assertEqual(row["paper_ids"], ["1", "2", "4"])
        self.assertEqual((row["checked_at"], row["stars"]), ("date2", 9))

    def test_rate_limit_preserves_zero_and_stops_requests(self):
        papers = [paper("1", "old/model"), paper("2", "brand/new")]
        old = collect_stars(papers[:1], {}, "date1", lambda name: ("new/model", 0))
        fetch = Mock(side_effect=RateLimited("limit"))
        with redirect_stderr(io.StringIO()):
            result = collect_stars(papers, old, "date2", fetch)
        fetch.assert_called_once()
        self.assertEqual(result["checked_at"], "date2")
        unknown, saved = result["repositories"]
        self.assertEqual((saved["status"], saved["stars"], saved["checked_at"]), ("stale", 0, "date1"))
        self.assertEqual((unknown["status"], unknown["stars"], unknown["checked_at"]), ("unavailable", None, None))

    def test_confirmed_missing_repo_has_no_rank(self):
        papers = [paper("1", "demo/model")]
        old = collect_stars(papers, {}, "date1", lambda name: (name, 8))
        row, = collect_stars(papers, old, "date2", lambda name: None)["repositories"]
        self.assertEqual((row["status"], row["stars"], row["checked_at"]), ("unavailable", None, None))

    def test_api_distinguishes_rate_limit_from_removed_repository(self):
        for status, headers, result in [(404, {}, None), (403, {"X-RateLimit-Remaining": "0"}, RateLimited),
                                        (429, {}, RateLimited), (500, {}, HTTPError)]:
            error = HTTPError("url", status, "failed", headers, io.BytesIO(b""))
            with self.subTest(status=status), patch("stars.urlopen", side_effect=error):
                if result:
                    with self.assertRaises(result):
                        fetch_repository("demo/model")
                else:
                    self.assertIsNone(fetch_repository("demo/model"))

    def test_api_reads_public_stargazers_and_rejects_missing_count(self):
        payload = {"full_name": "demo/model", "html_url": "https://github.com/demo/model", "watchers_count": 27}
        for extra, expected in [({"stargazers_count": 0}, ("demo/model", 0)), ({"private": True}, None),
                                ({}, ValueError)]:
            response = io.BytesIO(json.dumps({**payload, **extra}).encode())
            with self.subTest(extra=extra), patch("stars.urlopen", return_value=response):
                if expected is ValueError:
                    with self.assertRaises(ValueError):
                        fetch_repository("demo/model")
                else:
                    self.assertEqual(fetch_repository("demo/model"), expected)

    def test_rename_redirect_keeps_authentication_on_github_api_only(self):
        original = Request("https://api.github.com/repos/demo/old")
        original.add_unredirected_header("Authorization", "test")
        for dest, token in [("https://api.github.com/repositories/123", "test"),
                            ("https://example.org/repositories/123", None)]:
            redirected = GitHubRedirect().redirect_request(original, None, 301, "Moved", {}, dest)
            self.assertEqual(redirected.get_header("Authorization"), token)


if __name__ == "__main__":
    unittest.main()

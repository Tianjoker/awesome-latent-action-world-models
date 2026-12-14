"""Regression checks for persistent discovery state. Run python3 -B scripts/test_collect.py."""
from contextlib import redirect_stderr
from datetime import datetime, timedelta, timezone
import io
import json
import socket
import subprocess
import sys
from pathlib import Path
from tempfile import TemporaryDirectory
import unittest
from unittest.mock import patch
from urllib.error import HTTPError, URLError

import collect


METHOD = ("We introduce a model that learns discrete latent actions from consecutive frames. "
          "Our dynamics model conditions on these latent actions to predict future observations.")


def article(aid="2410.12345", title="Example", abstract=METHOD):
    return {"title": title, "authors": ["A. Author"], "published": "2024-10-15",
            "source": f"https://arxiv.org/abs/{aid}", "arxiv": aid, "doi": None,
            "abstract": abstract, "arxiv_version": 1, "revised_at": "2024-10-15T12:00:00Z"}


class TestCatalogue(unittest.TestCase):
    def test_spatial_search_uses_same_dates_and_requires_review(self):
        sources = collect.Sources()
        start = collect.stamp("2026-12-09T10:00:00Z")
        end = collect.stamp("2026-12-14T01:15:00Z")
        spatial = article("2612.18693", "LiveSpace", "Online spatial memory for streaming video.")
        with patch.object(sources, "arxiv_pages", side_effect=[[article()], [spatial]]) as pages:
            found = list(sources.search(start, end))
        original, extra = [call.args[0]["search_query"] for call in pages.call_args_list]
        window = " AND submittedDate:[202612090000 TO 202612140115]"
        self.assertEqual(original, collect.QUERY + window)
        self.assertTrue(extra.endswith(window))
        for phrase in ("spatial memory", "spatial reasoning", "spatial question answering",
                       "spatial benchmark", "multi-view", "streaming", "3D reconstruction",
                       "geometry foundation", "visual odometry", "3D vision-language", "object memory"):
            self.assertIn(f'abs:"{phrase}"', extra)
            self.assertIn(f'ti:"{phrase}"', extra)

        papers, queue = [], []
        self.assertEqual(collect.merge(papers, queue, found), ["2410.12345"])
        self.assertEqual(queue[0]["review_topic"], "spatial")
        revision = article("2612.18693", "LiveSpace revised")
        self.assertEqual(collect.merge(papers, queue, [revision]), [])
        self.assertEqual(len(queue), 1)
        self.assertEqual(queue[0]["title"], revision["title"])
        papers.append(dict(revision, id=revision["arxiv"], group="spatial"))
        collect.merge(papers, queue, [revision])
        self.assertEqual(queue, [])
        self.assertEqual(papers[-1]["group"], "spatial")

    def test_spatial_review_precedes_automatic_publication_on_overlap(self):
        automatic = article()
        spatial = dict(automatic, review_topic="spatial")
        for entries in ([automatic, spatial], [spatial, automatic]):
            papers, queue = [], []
            self.assertEqual(collect.merge(papers, queue, entries), [])
            self.assertEqual(papers, [])
            self.assertEqual([item["review_topic"] for item in queue], ["spatial"])

    def test_preprint_preserves_documented_conference_release(self):
        preprint = article()
        paper = dict(preprint, id=preprint["arxiv"], published="2024-09-12",
                     published_source="https://neurips.cc/virtual/2024/poster/example")
        collect.merge([paper], [], [preprint])
        self.assertEqual(paper["published"], "2024-09-12")
        self.assertIn("neurips.cc", paper["published_source"])

    def test_identity_review_and_revision(self):
        papers, queue = [], []
        unverified = article("2410.11222", "For review", "We discuss prior approaches.")
        duplicate = article()
        added = collect.merge(papers, queue, [duplicate, duplicate, unverified])
        self.assertEqual(added, [duplicate["arxiv"]])
        self.assertEqual(len(queue), 1)
        papers[0].update(summary="编辑校订过的中文摘要。", project="https://example.org/")
        update = {**duplicate, "title": "Revision 2", "arxiv_version": 2, "doi": "10.123/example"}
        by_doi = {**update, "title": "Proceedings title", "arxiv": None, "doi": "https://doi.org/10.123/EXAMPLE",
                  "arxiv_version": None}
        self.assertEqual(collect.merge(papers, queue, [update, duplicate, by_doi]), [])
        self.assertEqual(papers[0]["title"], "Revision 2")
        self.assertEqual(papers[0]["summary"], "编辑校订过的中文摘要。")
        self.assertEqual(papers[0]["project"], "https://example.org/")
        queue[0]["status"] = "dismissed"
        collect.merge(papers, queue, [{**unverified, "abstract": METHOD}])
        self.assertEqual(len(papers), 1)
        # An editor can override a previous dismissal by adding the verified paper to the catalogue.
        papers.append({**unverified, "id": unverified["arxiv"]})
        self.assertEqual(collect.merge(papers, queue, []), [unverified["arxiv"]])
        self.assertEqual(queue, [])
        # Identical titles with conflicting persistent IDs remain distinct.
        other = article("2501.00123", "Revision 2")
        self.assertEqual(collect.merge(papers, queue, [other]), [other["arxiv"]])

    def test_keywords_and_prior_work_alone_are_insufficient(self):
        self.assertEqual(collect.classify(METHOD)["group"], "world")
        self.assertEqual(collect.classify(METHOD)["representation"], "discrete")
        base = "We learn discrete latent actions from unlabeled videos. "
        self.assertEqual(collect.classify(base + "We use these latent actions to train policies.")["group"], "policy")
        self.assertEqual(collect.classify(base + "Our latent space supports cross-scene action transfer.")["group"],
                         "representation")
        self.assertIsNone(collect.classify("We introduce a benchmark. Prior work learns latent actions from videos. "
                                           "Their dynamics model conditions on these latent actions."))
        self.assertIsNone(collect.classify("We learn continuous action representations from video clips. "
                                           "Our world model conditions on the action representations."))
        self.assertIsNone(collect.classify("Latent actions and inverse dynamics appear in our literature review."))
        self.assertIsNone(collect.classify("We learn discrete latent actions from videos. We do not use these "
                                           "latent actions to generate future frames."))

    def test_preprint_of_anonymous_submission_keeps_first_public_date(self):
        preprint = article()
        forum = "https://openreview.net/forum?id=example"
        earlier = {**preprint, "id": "or-example", "authors": [], "arxiv": None, "arxiv_version": None,
                   "source": forum, "openreview": forum, "openreview_date": "2024-08-10",
                   "published": "2024-08-10", "publication_status": "匿名投稿"}
        papers = [earlier]
        self.assertEqual(collect.merge(papers, [], [preprint, preprint]), [])
        self.assertEqual(len(papers), 1)
        self.assertEqual(earlier["id"], "or-example")
        self.assertEqual(earlier["published"], "2024-08-10")
        self.assertEqual(earlier["source"], preprint["source"])
        self.assertEqual(earlier["authors"], preprint["authors"])
        self.assertNotIn("publication_status", earlier)
        self.assertEqual(earlier["openreview"], forum)

    def test_render_dates_manual_additions_once(self):
        with TemporaryDirectory() as temp:
            root = Path(temp)
            data = root / "data"
            data.mkdir()
            stamp = "2025-01-01T00:00:00Z"
            checked = "2026-01-01T00:00:00Z"
            papers = []
            collect.merge(papers, [], [article(), article("2501.12345", "Manual entry")])
            (data / "papers.json").write_text(json.dumps(papers))
            (data / "status.json").write_text(json.dumps({
                "last_checked_at": checked, "latest_added_at": stamp, "latest_added_ids": ["2410.12345"]
            }))
            (root / "README.md").write_text("Intro\n<!-- papers:start -->\n<!-- papers:end -->\n")
            command = [sys.executable, "-B", str(Path(collect.__file__).resolve()), "--root", str(root), "render"]
            subprocess.run(command, check=True)
            listed = json.loads((data / "papers.json").read_text())
            self.assertEqual(listed[0]["added_at"], stamp)
            self.assertNotEqual(listed[1]["added_at"], stamp)
            status = json.loads((data / "status.json").read_text())
            self.assertEqual(status["last_checked_at"], checked)
            self.assertEqual(status["latest_added_ids"], ["2501.12345"])
            self.assertEqual(status["latest_added_at"], listed[1]["added_at"])
            before = {p: p.read_bytes() for p in [*data.iterdir(), root / "README.md"]}
            subprocess.run(command, check=True)
            self.assertEqual(before, {p: p.read_bytes() for p in before})
            # A previously unrendered manual addition and the automatic intake form one batch.
            collect.merge(listed, [], [article("2502.01234", "New manual"), article("2502.05678", "New automatic")])
            now = datetime.now(timezone.utc) + timedelta(days=1)
            collect.save_catalogue(root, listed, status, now, [])
            self.assertEqual(status["latest_added_ids"], ["2502.01234", "2502.05678"])
            self.assertEqual(listed[-2]["added_at"], listed[-1]["added_at"])

    def test_schedule_once_per_shanghai_calendar_day(self):
        first = collect.stamp("2026-01-31T01:15:00Z")
        self.assertTrue(collect.due({}, first))
        status = {"last_checked_at": "2026-01-30T23:00:00Z"}
        self.assertFalse(collect.due(status, first))  # Same local day across UTC midnight.
        self.assertFalse(collect.due(status, collect.stamp("2026-01-31T15:59:59Z")))
        self.assertTrue(collect.due(status, collect.stamp("2026-01-31T16:00:00Z")))  # Feb 1 in Shanghai.
        self.assertTrue(collect.due(status, collect.stamp("2026-02-04T01:15:00Z")))

    def test_main_failure_and_partial_citation_resume(self):
        class Sources:
            def __init__(self):
                self.starts = []
                self.broken = None

            def search(self, since, now):
                self.since = since
                if self.broken:
                    raise self.broken
                return [article()]

            def by_id(self, ids):
                return []

            def citation_pages(self, seed, offset):
                self.starts.append((seed, offset))
                if seed == collect.SEEDS[0] and offset == 0:
                    yield [{"title": "Citation without arXiv", "source": "https://doi.org/10.123/ref",
                            "doi": "10.123/ref", "arxiv": None, "published": None}], 100
                    raise HTTPError("https://example.org", 429, "test limit", {}, None)
                yield [], None

        with TemporaryDirectory() as temp:
            root = Path(temp)
            data = root / "data"
            data.mkdir()
            (data / "papers.json").write_text("[]")
            (root / "README.md").write_text("Author intro\n<!-- papers:start -->\n<!-- papers:end -->\nFooter\n")
            now = datetime(2026, 2, 1, tzinfo=timezone.utc)
            sources = Sources()
            collect.update(root, sources, now)
            first = json.loads((data / "status.json").read_text())
            self.assertEqual(first["latest_added_ids"], ["2410.12345"])
            self.assertEqual(first["citation_sources"][collect.SEEDS[0]]["offset"], 100)
            before = {p: p.read_bytes() for p in [*data.iterdir(), root / "README.md"]}
            for sources.broken in (TimeoutError("test outage"), URLError(socket.timeout("timed out")),
                                   HTTPError("arxiv", 503, "unavailable", {}, None)):
                message = io.StringIO()
                with self.assertRaises(SystemExit) as failure, redirect_stderr(message):
                    collect.update(root, sources, now + timedelta(days=3))
                self.assertEqual(failure.exception.code, 75)
                self.assertIn(str(sources.broken), message.getvalue())
            sources.broken = HTTPError("arxiv", 403, "Forbidden", {}, None)
            with self.assertRaises(SystemExit) as denied, redirect_stderr(io.StringIO()):
                collect.update(root, sources, now + timedelta(days=3))
            self.assertEqual(denied.exception.code, 77)
            for sources.broken in (PermissionError("local fault"), ValueError("bad schema"),
                                   HTTPError("arxiv", 400, "bad query", {}, None)):
                with self.assertRaises(type(sources.broken)):
                    collect.update(root, sources, now + timedelta(days=3))
            self.assertEqual(before, {p: p.read_bytes() for p in before})
            unchanged = json.loads((data / "status.json").read_text())
            self.assertTrue(collect.due(unchanged, now + timedelta(days=3)))
            sources.broken = None
            sources.starts.clear()
            collect.update(root, sources, now + timedelta(days=9))
            self.assertEqual(sources.since, now - timedelta(days=7))
            self.assertEqual(sources.starts[0], (collect.SEEDS[1], 0))
            self.assertIn((collect.SEEDS[0], 100), sources.starts)
            second = json.loads((data / "status.json").read_text())
            self.assertFalse(collect.due(second, now + timedelta(days=9, hours=1)))
            self.assertEqual(second["latest_added_at"], first["latest_added_at"])
            self.assertEqual(second["latest_added_ids"], first["latest_added_ids"])
            self.assertEqual(json.loads((data / "papers.json").read_text())[0]["id"], "2410.12345")
            self.assertEqual((root / "README.md").read_bytes(), before[root / "README.md"])


if __name__ == "__main__":
    unittest.main()

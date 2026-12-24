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
from unittest.mock import Mock, patch
from urllib.error import HTTPError, URLError

import collect


METHOD = ("We introduce a model that learns discrete latent actions from consecutive frames. "
          "Our dynamics model conditions on these latent actions to predict future observations.")


def article(aid="2410.12345", title="Example", abstract=METHOD):
    return {"title": title, "authors": ["A. Author"], "published": "2024-10-15",
            "source": f"https://arxiv.org/abs/{aid}", "arxiv": aid, "doi": None,
            "abstract": abstract, "arxiv_version": 1, "revised_at": "2024-10-15T12:00:00Z"}


def admitted(aid, title, group):
    return dict(article(aid, title), id=aid, group=group)


class TestCatalogue(unittest.TestCase):
    def test_active_searches_use_same_dates_and_require_review(self):
        sources = collect.Sources()
        start = collect.stamp("2026-12-09T10:00:00Z")
        end = collect.stamp("2026-12-14T01:15:00Z")
        spatial = article("2612.18693", "LiveSpace", "Online spatial memory for streaming video.")
        with patch.object(sources, "arxiv_pages", side_effect=[[article()], [spatial]]) as pages:
            found = list(sources.search(start, end))
        original, extra = [call.args[0]["search_query"] for call in pages.call_args_list]
        window = " AND submittedDate:[202612090000 TO 202612140115]"
        self.assertEqual(original, collect.QUERY + window)
        self.assertIn('ti:"code world model"', original)
        for phrase in ("latent action", "action discovery", "inverse dynamics"):
            self.assertNotIn(phrase, original)
        self.assertEqual(extra, collect.SPATIAL_QUERY + window)
        for phrase in ("spatial memory", "spatial reasoning", "spatial question answering",
                       "spatial benchmark", "multi-view", "streaming", "3D reconstruction",
                       "geometry foundation", "visual odometry", "3D vision-language", "object memory"):
            self.assertIn(f'abs:"{phrase}"', extra)
            self.assertIn(f'ti:"{phrase}"', extra)

        papers, queue = [], []
        self.assertEqual(collect.merge(papers, queue, found), [])
        self.assertEqual(papers, [])
        self.assertEqual({p["arxiv"]: p["review_topic"] for p in queue},
                         {"2410.12345": "code", "2612.18693": "spatial"})
        self.assertTrue(all(p["status"] == "pending" for p in queue))
        revision = article("2612.18693", "LiveSpace revised")
        self.assertEqual(collect.merge(papers, queue, [revision]), [])
        self.assertEqual(len(queue), 2)
        self.assertIn(revision["title"], [p["title"] for p in queue if p["review_topic"] == "spatial"])
        papers.append(dict(revision, id=revision["arxiv"], group="spatial"))
        collect.merge(papers, queue, [revision])
        self.assertEqual([p["review_topic"] for p in queue], ["code"])
        self.assertEqual(papers[-1]["group"], "spatial")

    def test_spatial_review_precedes_code_review_on_overlap(self):
        code = dict(article(), review_topic="code")
        spatial = dict(code, review_topic="spatial")
        for entries in ([code, spatial], [spatial, code]):
            papers, queue = [], []
            self.assertEqual(collect.merge(papers, queue, entries), [])
            collect.merge(papers, queue, [code])
            self.assertEqual(papers, [])
            self.assertEqual([item["review_topic"] for item in queue], ["spatial"])

    def test_preprint_preserves_documented_conference_release(self):
        preprint = article()
        paper = dict(preprint, id=preprint["arxiv"], group="code", published="2024-09-12",
                     published_source="https://neurips.cc/virtual/2024/poster/example")
        collect.merge([paper], [], [preprint])
        self.assertEqual(paper["published"], "2024-09-12")
        self.assertIn("neurips.cc", paper["published_source"])

    def test_identity_review_and_revision(self):
        papers, queue = [], []
        unverified = article("2410.11222", "For review", "We discuss prior approaches.")
        duplicate = dict(article(), review_topic="code")
        added = collect.merge(papers, queue, [duplicate, duplicate, unverified])
        self.assertEqual(added, [])
        self.assertEqual(len(queue), 2)
        papers.append(admitted(duplicate["arxiv"], duplicate["title"], "code"))
        self.assertEqual(collect.merge(papers, queue, []), [duplicate["arxiv"]])
        self.assertEqual([item["arxiv"] for item in queue], [unverified["arxiv"]])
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
        papers.append(admitted(unverified["arxiv"], unverified["title"], "spatial"))
        self.assertEqual(collect.merge(papers, queue, []), [unverified["arxiv"]])
        self.assertEqual(queue, [])
        # Identical titles with conflicting persistent IDs remain distinct.
        other = article("2501.00123", "Revision 2")
        self.assertEqual(collect.merge(papers, queue, [other]), [])
        self.assertEqual([item["arxiv"] for item in queue], [other["arxiv"]])

    def test_cross_topic_hits_do_not_revise_frozen_papers(self):
        revision = dict(article(title="New version"), arxiv_version=2, review_topic="code")
        for group in ("world", "representation", "policy", "related"):
            with self.subTest(group=group):
                paper = admitted(revision["arxiv"], "Original", group)
                queue = []
                self.assertEqual(collect.merge([paper], queue, [revision]), [])
                self.assertEqual(paper, admitted(revision["arxiv"], "Original", group))
                self.assertEqual(queue, [])

    def test_citations_skip_latent_action_only_hits(self):
        sources = collect.Sources()
        response = {"data": [
            {"citingPaper": {"title": "Latent action discovery", "abstract": METHOD}},
            {"citingPaper": {"title": "Code World Models", "externalIds": {"ArXiv": "2611.10000"}}},
        ]}
        with patch.object(sources, "fetch", return_value=json.dumps(response)):
            (records, offset), = sources.citation_pages(collect.SEEDS[0], 0)
        self.assertIsNone(offset)
        self.assertEqual([item["arxiv"] for item in records], ["2611.10000"])

    def test_preprint_of_anonymous_submission_keeps_first_public_date(self):
        preprint = article()
        forum = "https://openreview.net/forum?id=example"
        earlier = {**preprint, "id": "or-example", "group": "spatial", "authors": [], "arxiv": None, "arxiv_version": None,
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
            papers = [admitted("2410.12345", "Existing", "code"),
                      admitted("2501.12345", "Manual entry", "spatial"),
                      admitted("2501.67890", "Archived", "related")]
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
            # Both reviewed topics form one batch. Reclassifying it exposes the previous batch.
            listed.extend([admitted("2502.01234", "New code", "code"),
                           admitted("2502.05678", "New spatial", "spatial")])
            now = datetime.now(timezone.utc) + timedelta(days=1)
            collect.save_catalogue(root, listed, status, now, [])
            self.assertEqual(status["latest_added_ids"], ["2502.01234", "2502.05678"])
            self.assertEqual(listed[-2]["added_at"], listed[-1]["added_at"])
            for paper in listed[-2:]:
                paper["group"] = "related"
            collect.save_catalogue(root, listed, status, now, [])
            self.assertEqual(status["latest_added_ids"], ["2501.12345"])
            self.assertEqual(status["latest_added_at"], listed[1]["added_at"])

    def test_schedule_once_per_shanghai_calendar_day(self):
        first = collect.stamp("2026-01-31T01:15:00Z")
        self.assertTrue(collect.due({}, first))
        status = {"last_checked_at": "2026-01-30T23:00:00Z"}
        self.assertFalse(collect.due(status, first))  # Same local day across UTC midnight.
        self.assertFalse(collect.due(status, collect.stamp("2026-01-31T15:59:59Z")))
        self.assertTrue(collect.due(status, collect.stamp("2026-01-31T16:00:00Z")))  # Feb 1 in Shanghai.
        self.assertTrue(collect.due(status, collect.stamp("2026-02-04T01:15:00Z")))

    def test_refresh_only_active_papers_and_tagged_pending_candidates(self):
        with TemporaryDirectory() as temp:
            root = Path(temp)
            data = root / "data"
            data.mkdir()
            groups = ("code", "spatial", "world", "representation", "policy", "related")
            papers = [dict(admitted(f"2410.1000{i}", group, group), added_at="2025-01-01T00:00:00Z")
                      for i, group in enumerate(groups)]
            candidates = [dict(article(f"2410.2000{i}", f"Pending {group}"),
                               status="pending", review_topic=group) for i, group in enumerate(groups)]
            candidates.extend([dict(article("2410.30000", "Legacy"), status="pending"),
                               dict(article("2410.30001", "Dismissed"), status="dismissed", review_topic="code")])
            (data / "papers.json").write_text(json.dumps(papers))
            (data / "candidates.json").write_text(json.dumps(candidates))
            (root / "README.md").write_text("<!-- papers:start -->\n<!-- papers:end -->\n")
            sources = Mock(spec=collect.Sources)
            sources.search.return_value = []
            sources.citation_pages.return_value = []
            sources.by_id.return_value = []
            collect.update(root, sources, datetime(2026, 2, 1, tzinfo=timezone.utc))
            sources.by_id.assert_called_once_with({"2410.10000", "2410.10001", "2410.20000", "2410.20001"})

    def test_main_failure_and_partial_citation_resume(self):
        class Sources:
            def __init__(self):
                self.starts = []
                self.broken = None

            def search(self, since, now):
                self.since = since
                if self.broken:
                    raise self.broken
                return [dict(article(), review_topic="code")]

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
            self.assertEqual(first["latest_added_ids"], [])
            pending = json.loads((data / "candidates.json").read_text())
            self.assertEqual({p["title"] for p in pending}, {"Example", "Citation without arXiv"})
            self.assertTrue(all(p["review_topic"] == "code" for p in pending))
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
            self.assertEqual(json.loads((data / "papers.json").read_text()), [])
            self.assertEqual(json.loads((data / "candidates.json").read_text()), pending)
            self.assertEqual((root / "README.md").read_bytes(), before[root / "README.md"])


if __name__ == "__main__":
    unittest.main()

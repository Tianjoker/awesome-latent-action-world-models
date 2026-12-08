"""Check manuscript sources when one catalogue entry has two public identifiers."""

import unittest
from contextlib import redirect_stdout
from io import StringIO

from originals import check


class TestManuscriptSources(unittest.TestCase):
    def test_openreview_entry_with_an_arxiv_edition(self):
        key = "or-forum123"
        forum = "https://openreview.net/forum?id=forum123"
        papers = {key: {"id": key, "openreview": forum, "arxiv": "2612.06391",
                        "arxiv_version": 1}}
        html = "https://arxiv.org/html/2612.06391v1"
        record = {"version": "arXiv v1", "source": html,
                  "abstract": {"text": "Abstract", "source": html},
                  "contributions": {"items": ["Contribution"], "source": html, "status": "explicit"}}
        with redirect_stdout(StringIO()):
            for source in (html, forum):
                record["source"] = source
                check(papers, {key: record})
        for source in ("https://arxiv.org/html/2612.09999v1",
                       "https://openreview.net/pdf?id=forum1234"):
            record["source"] = source
            with self.assertRaisesRegex(ValueError, "identifies another paper"):
                check(papers, {key: record})

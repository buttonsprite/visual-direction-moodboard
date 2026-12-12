import base64
import json
import tempfile
import unittest
from pathlib import Path

from scripts.collection import compile_page


class CollectionTests(unittest.TestCase):
    def setUp(self):
        folder = tempfile.TemporaryDirectory()
        self.addCleanup(folder.cleanup)
        self.root = Path(folder.name) / "images"
        self.root.mkdir()
        self.path = self.root / "collection.json"
        self.image = self.root / "cover.png"
        self.image.write_bytes(base64.b64decode(
            "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII="))
        docs = Path(__file__).resolve().parents[1] / "references/deliverable-templates.md"
        self.doc = json.loads(docs.read_text(encoding="utf-8").split("~~~json")[1].split("~~~")[0])
        self.work = self.doc["items"][0]
        self.work["file"] = self.image.name

    def build(self):
        self.path.write_text(json.dumps(self.doc), encoding="utf-8")
        return compile_page(self.path)

    def test_image_and_caption(self):
        self.work["title"] = "</script><b>文字</b>"
        self.work["also"] = self.image.name
        page = self.build()
        self.assertNotIn(self.work["title"], page)
        self.assertNotIn("__COLLECTION_DATA__", page)
        self.assertEqual(page.count("data:image/png;base64,"), 2)
        self.assertNotIn(str(self.root), page)
        self.assertIn(self.work["reasons"]["安静"], page)

    def test_sources(self):
        for field in ("source", "imageSource", "alsoSource"):
            with self.subTest(field=field):
                original = dict(self.work)
                self.work[field] = "javascript:bad()"
                with self.assertRaises(ValueError):
                    self.build()
                self.work.clear()
                self.work.update(original)

    def test_symlink_and_bad_file(self):
        outside = self.root.parent / "another.png"
        outside.write_bytes(self.image.read_bytes())
        link = self.root / "other.png"
        link.symlink_to(outside)
        for filename in (link.name, "../another.png", self.path.name):
            with self.subTest(filename=filename):
                self.work["file"] = filename
                with self.assertRaises(ValueError):
                    self.build()

    def test_invalid_observations_and_order(self):
        self.work["reasons"]["other"] = "unrelated"
        with self.assertRaises(ValueError):
            self.build()
        del self.work["reasons"]["other"]
        self.doc["words"][0]["order"]["App"] = ["missing"]
        with self.assertRaises(ValueError):
            self.build()

    def test_photograph_can_anchor_an_app_collection(self):
        self.doc["items"].append(dict(self.work, id="film", task="电影"))
        self.doc["words"][0]["inspiration"] = ["film"]
        page = self.build()
        self.assertIn('"inspiration":["film"]', page)
        self.assertIn('"order":{"App":["a1"]}', page)

    def test_bad_inspiration(self):
        for ids in (["missing"], ["a1", "a1"], ["a1"], "a1"):
            with self.subTest(ids=ids):
                self.doc["words"][0]["inspiration"] = ids
                with self.assertRaises(ValueError):
                    self.build()

    def test_legacy_unknown_task(self):
        self.work["task"] = "电影"
        self.doc["words"][0]["order"] = {}
        with self.assertRaises(ValueError):
            self.build()

    def test_duplicate_ids(self):
        self.doc["items"].append(dict(self.work))
        with self.assertRaises(ValueError):
            self.build()


if __name__ == "__main__":
    unittest.main()

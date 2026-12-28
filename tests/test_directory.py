"""Synthetic data only. The original EPG directory is never needed for tests."""
import json
import tempfile
import unittest
from pathlib import Path
from zipfile import ZipFile

from tools.build_private import EXT, HTML_NAME, ROOT, build, load_v10, validate


def fixture():
    digits = "2126" + "0" * 8
    return dict(id=42, name="Atelier Test", sector="Plomberie", address="Demo",
                phone="+" + digits, digits=digits, mobile=True, contactName="Test V2 1",
                message="طلب تدريب", source="https://example.invalid/atelier")


class DirectoryTests(unittest.TestCase):
    def setUp(self):
        td = tempfile.TemporaryDirectory()
        self.addCleanup(td.cleanup)
        self.base = Path(td.name)

    def test_zip_reads_only_html_json(self):
        path = self.base / "original.zip"
        with ZipFile(path, "w") as out:
            out.writestr(HTML_NAME, "const contacts=" + json.dumps([fixture()]) + ";")
            out.writestr("../unexpected", "extra file")
            out.writestr("EPG_Chrome_Extension/contact-saver.js", "do not copy")
        result = build(load_v10(path), self.base / "output")
        self.assertFalse((self.base / "unexpected").exists())
        self.assertEqual((result / EXT / "contact-saver.js").read_bytes(),
                         (ROOT / EXT / "contact-saver.js").read_bytes())
        self.assertIn(fixture()["digits"], (result / EXT / "contacts.js").read_text())
        self.assertIn('"id": 42', (result / "directory.js").read_text())
        for font in (ROOT / "fonts").iterdir():
            self.assertEqual((result / "fonts" / font.name).read_bytes(), font.read_bytes())

    def test_html_preserves_ids(self):
        path = self.base / "test.html"
        path.write_text("const contacts = " + json.dumps([fixture()]) + ";")
        self.assertEqual(load_v10(path), [fixture()])

    def test_reject_invalid_and_duplicate_records(self):
        good = fixture()
        for bad in [[], [good, good], [dict(good, id=-1)], [dict(good, mobile=False)],
                    [dict(good, phone="wrong")], [dict(good, contactName="No alias")],
                    [dict(good, source="javascript:void(0)")], [dict(good, message="")]]:
            with self.subTest(bad=bad), self.assertRaises(ValueError):
                validate(bad)

    def test_refuse_repository_and_existing_folders(self):
        for path in [ROOT, ROOT / "private", self.base]:
            with self.assertRaises(ValueError):
                build([fixture()], path)

    def test_public_extension_empty_and_scoped(self):
        self.assertIn("Object.freeze({})", (ROOT / EXT / "contacts.js").read_text())
        config = json.loads((ROOT / EXT / "manifest.json").read_text())
        self.assertEqual(config["content_scripts"][0]["matches"], ["https://web.whatsapp.com/*"])
        self.assertNotIn("permissions", config)

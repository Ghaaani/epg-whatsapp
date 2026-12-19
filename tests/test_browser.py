"""Local Chromium tests. Remote sites, contacts and sent messages are never used."""
import json
import os
import tempfile
import unittest
from pathlib import Path
from urllib.parse import parse_qs, urlsplit

from playwright.sync_api import sync_playwright

from tools.build_private import EXT, ROOT, build
from test_directory import fixture


class BrowserTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        pw = sync_playwright().start()
        cls.addClassCleanup(pw.stop)
        cls.browser = pw.chromium.launch(executable_path=os.getenv("EPG_TEST_CHROMIUM"))
        cls.addClassCleanup(cls.browser.close)
        td = tempfile.TemporaryDirectory()
        cls.addClassCleanup(td.cleanup)
        cls.private = build([fixture()], Path(td.name) / "private")

    def setUp(self):
        self.context = self.browser.new_context(offline=True)
        self.addCleanup(self.context.close)
        self.page = self.context.new_page()
        self.page.set_default_timeout(3000)
        self.page.add_init_script("""window.open = url => {
            window.openedLink = url; return {opener:null};
        };""")
        self.errors = []
        self.page.on("pageerror", lambda error: self.errors.append(str(error)))
        self.page.goto((ROOT / "index.html").as_uri())

    def tearDown(self):
        self.assertEqual(self.errors, [])

    def test_languages_and_mobile_layout(self):
        p = self.page
        self.assertEqual(p.locator(".card").count(), 12)
        original = p.input_value("#message")
        for lang, direction in [("fr", "ltr"), ("en", "ltr"), ("ar", "rtl")]:
            p.click(f'[data-lang="{lang}"]')
            self.assertEqual(p.get_attribute("html", "dir"), direction)
            self.assertEqual(p.input_value("#message"), original)
            self.assertIn("12", p.inner_text("#pageSubtitle"))
        p.set_viewport_size({"width": 390, "height": 844})
        self.assertTrue(p.evaluate("document.documentElement.scrollWidth <= innerWidth"))

    def test_filters_preview_and_storage(self):
        p = self.page
        p.fill("#search", "Démo 02")
        self.assertEqual(p.locator(".card").count(), 1)
        p.click("[data-action]")
        self.assertIn("Démo 02", p.input_value("#message"))
        self.assertIsNone(p.evaluate("window.openedLink"))
        self.assertFalse(p.is_visible("#waHome"))
        p.fill("#message", "رسالة تجريبية")
        p.fill("#notes", "Sample note")
        p.select_option("#status", "Envoyé (confirmé)")
        p.click("#saveFollowUp")
        self.assertEqual(p.inner_text("#statSent"), "1")
        p.reload()
        p.select_option("#filter", "sent")
        self.assertEqual(p.locator(".card").count(), 1)
        p.click("[data-select]")
        self.assertEqual(p.input_value("#message"), "رسالة تجريبية")
        self.assertEqual(p.input_value("#notes"), "Sample note")
        p.select_option("#filter", "all")
        p.select_option("#sector", "Plomberie")
        self.assertEqual(p.locator(".card").count(), 1)

    def test_follow_up_search_and_reset(self):
        p = self.page
        p.fill("#search", "mecanique")
        self.assertEqual(p.locator(".card").count(), 1)
        self.assertIn("Démo 02", p.input_value("#message"))
        p.select_option("#status", "Réponse négative")
        p.click("#saveFollowUp")
        p.select_option("#filter", "positive")
        self.assertFalse(p.is_visible("#panel"))
        p.select_option("#filter", "negative")
        self.assertTrue(p.is_visible("#panel"))
        p.click("#resetFilters")
        self.assertEqual(p.locator(".card").count(), 12)
        self.assertTrue(p.is_disabled("#resetFilters"))
        self.assertEqual(p.input_value("#status"), "Réponse négative")

    def test_phone_search_cross_script(self):
        p = self.page
        p.goto((self.private / "index.html").as_uri())
        p.fill("#search", "+٢١٢ (۶) ٠٠-٠٠")
        self.assertEqual(p.locator(".card").count(), 1)
        p.fill("#search", "+٢١٢ (۷)")
        self.assertEqual(p.locator(".card").count(), 0)

    def test_backup_restore_and_csv(self):
        p = self.page
        p.fill("#notes", "=1+1")
        p.click("#saveFollowUp")
        with p.expect_download() as csv:
            p.click("#export")
        self.assertIn("'=1+1", csv.value.path().read_text(encoding="utf-8-sig"))
        with p.expect_download() as saved:
            p.click("#backup")
        data = saved.value.path().read_bytes()
        self.assertTrue(json.loads(data)["demo"])
        p.fill("#notes", "changed")
        p.click("#saveFollowUp")
        p.once("dialog", lambda d: d.accept())
        p.set_input_files("#restoreFile", {"name": "demo.json", "mimeType": "application/json",
                                           "buffer": data})
        p.wait_for_function("document.querySelector('#notes').value === '=1+1'")

    def test_mixed_backups_are_rejected(self):
        self.assertTrue(self.page.evaluate("""() => {
            for(const data of [{state:{}}, {demo:true,state:[]},
              {demo:true,state:{1:{state:'bad'}}}, {demo:true,state:{},drafts:{1:42}}]){
              try{validateBackup(data);return false;}catch{}
            }
            return true;
        }"""))

    def test_private_link_requires_confirmation_and_preserves_names(self):
        p = self.page
        p.goto((self.private / "index.html").as_uri())
        p.evaluate("""() => {
          validateBackup({version:9,state:{},drafts:{},directory:{}});
          directory[42]={name:'Existing name'};persist();
        }""")
        p.reload()
        p.click("[data-action]")
        url = urlsplit(p.evaluate("window.openedLink"))
        self.assertEqual(url.netloc, "web.whatsapp.com")
        self.assertEqual(url.path, "/send")
        self.assertEqual(parse_qs(url.query), {"phone": [fixture()["digits"]],
                         "text": [fixture()["message"]], "epg_save_contact": ["1"]})
        self.assertEqual(p.input_value("#status"), "Lien ouvert")
        self.assertEqual(p.inner_text("#statSent"), "0")
        self.assertEqual(p.evaluate("directory[42].name"), "Existing name")

    def test_blocked_window_does_not_mark_as_opened(self):
        p = self.page
        p.goto((self.private / "index.html").as_uri())
        p.evaluate("window.open=()=>null")
        p.click("[data-action]")
        self.assertEqual(p.input_value("#status"), "À contacter")
        self.assertEqual(p.inner_text("#statSaved"), "0")

    def extension_page(self, name, marker="1", stored="Old V2 2"):
        p = self.page
        p.route("https://example.invalid/**", lambda route: route.fulfill(
            content_type="text/html", body="""<div id="main"><header>
            <span dir="auto" id="alias"></span></header></div>
            <aside><h2>Contact info</h2><span id="number"></span>
            <button id="edit" onclick="window.edits++;document.querySelector('form').hidden=false">Edit</button></aside>
            <form hidden><h2>Edit contact</h2><input aria-label="First name" id="first">
            <button type="button" onclick="window.saves++;document.querySelector('#alias').textContent=document.querySelector('#first').value">Save</button></form>
            <button onclick="window.sends++">Send</button>"""))
        p.goto("https://example.invalid/send?phone=" + fixture()["digits"] +
               "&epg_save_contact=" + marker)
        p.evaluate("""([name,phone,stored])=>{
          document.querySelector('#alias').textContent=name;
          document.querySelector('#number').textContent=phone;
          document.querySelector('#first').value=stored;
          window.edits=window.saves=window.sends=0;
        }""", [name, fixture()["phone"], stored])
        for script in ["contacts.js", "contact-saver.js"]:
            p.add_script_tag(path=self.private / EXT / script)

    def test_extension_ignores_unmarked_url(self):
        self.extension_page("Old V2 2", marker="0")
        self.assertEqual(self.page.evaluate("[edits,saves,sends]"), [0, 0, 0])

    def test_extension_preserves_non_v2_contact(self):
        self.extension_page("Existing name")
        self.page.wait_for_function("document.body.innerText.includes('conservé')")
        self.assertEqual(self.page.evaluate("[edits,saves,sends]"), [0, 0, 0])

    def test_extension_checks_editor_name(self):
        self.extension_page("Old V2 2", stored="Protected name")
        self.page.wait_for_function("document.body.innerText.includes('conservé')")
        self.assertEqual(self.page.evaluate("[edits,saves,sends]"), [1, 0, 0])

    def test_extension_updates_v2_only(self):
        self.extension_page("Old V2 2")
        self.page.wait_for_function("window.saves===1")
        self.assertEqual(self.page.inner_text("#alias"), fixture()["contactName"])
        self.assertEqual(self.page.evaluate("[edits,saves,sends]"), [1, 1, 0])

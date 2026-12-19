# Development and verification

The browser application has no build step. Run the tests with Python 3.10 or newer, Node.js and Playwright. The private directory builder uses only the Python standard library.

From the project root, in an activated virtual environment, run the following commands.

```sh
python -m pip install -r requirements-dev.txt
python -m playwright install chromium
node --check app.js
node --check directory.js
node --check EPG_Chrome_Extension/contact-saver.js
python -m unittest discover -s tests -v
```

If you use an existing Chromium executable, set `EPG_TEST_CHROMIUM` to its absolute path. Browser tests use offline contexts, intercept all generated chat windows and render synthetic contact forms. They do not need a WhatsApp login.

## What to preserve

- Keep the official school name in French and verify both RTL and LTR layouts.
- Do not reuse IDs or rename existing contacts without an eligible V2 marker. Keep sending manual.
- Add a regression test for each change to backup compatibility, directory validation or contact saving.
- Keep the public lookup empty and the demo non-dialable. Use fabricated fixtures. Do not paste output from a private build into an issue.

## Before release

1. Run the complete tests and inspect `git status --short` and `git diff --cached`.
2. Verify the public copy in a fresh browser profile. Check all languages, filtered counts, draft persistence, exports and restore.
3. Use a fresh clone to confirm the launcher and relative paths. Check that no contact archive, private URL, generated directory, session or credential appears in Git history.
4. Update the [change log](CHANGELOG.md) and note any tests requiring manual verification.

The [GitHub workflow](.github/workflows/tests.yml) runs the syntax checks and synthetic tests on pushes to main, pull requests and manual runs.

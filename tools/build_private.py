"""Build a self-contained private copy from a trusted V10 export, using only Python."""
from __future__ import annotations

import argparse
import json
import re
import shutil
import tempfile
from pathlib import Path
from urllib.parse import urlsplit
from zipfile import BadZipFile, ZipFile

ROOT = Path(__file__).resolve().parents[1]
HTML_NAME = "EPG_WhatsApp_Stages_Fes_V10_Metiers.html"
LIMIT = 12 * 1024 * 1024
EXT = "EPG_Chrome_Extension"


def load_v10(path: Path) -> list[dict]:
    """Read the JSON array only. Do not run code or unpack the supplied archive."""
    if path.suffix.lower() == ".zip":
        with ZipFile(path) as archive:
            matches = [item for item in archive.infolist()
                       if item.filename.split("/")[-1] == HTML_NAME]
            if len(matches) != 1 or matches[0].file_size > LIMIT:
                raise ValueError("Expected a single V10 dashboard in the ZIP.")
            raw = archive.read(matches[0])
    else:
        if path.stat().st_size > LIMIT:
            raise ValueError("Input too large.")
        raw = path.read_bytes()
    text = raw.decode("utf-8-sig")
    marker = re.search(r"(?m)^\s*const\s+contacts\s*=\s*(?=\[)", text)
    if not marker:
        raise ValueError("Missing V10 contacts array.")
    records, _ = json.JSONDecoder().raw_decode(text, marker.end())
    return records


def validate(records: list[dict]) -> None:
    if not isinstance(records, list) or not records:
        raise ValueError("The directory must contain at least one record.")
    seen = {"id": set(), "digits": set(), "contactName": set()}
    for i, c in enumerate(records, 1):
        if not isinstance(c, dict) or type(c.get("id")) is not int or not 0 < c["id"] < 2**53:
            raise ValueError(f"Record {i}: invalid ID.")
        for key in ("sector", "name", "phone", "digits", "message", "contactName"):
            if not isinstance(c.get(key), str) or not c[key].strip():
                raise ValueError(f"Record {i}: missing {key}.")
        for key in ("source", "address", "activity"):
            if not isinstance(c.get(key, ""), str):
                raise ValueError(f"Record {i}: invalid {key}.")
        if not re.fullmatch(r"212[567][0-9]{8}", c["digits"]):
            raise ValueError(f"Record {i}: invalid phone number.")
        if re.sub(r"\D", "", c["phone"]) != c["digits"]:
            raise ValueError(f"Record {i}: displayed and routed phone numbers differ.")
        if c.get("mobile") is not (c["digits"][3] in "67"):
            raise ValueError(f"Record {i}: incorrect phone type.")
        if not re.search(r"\bV2\b", c["contactName"], re.I):
            raise ValueError(f"Record {i}: expected a V2 alias.")
        if c.get("source"):
            url = urlsplit(c["source"])
            if url.scheme != "https" or not url.hostname or url.username or url.password:
                raise ValueError(f"Record {i}: invalid source URL.")
        for key, values in seen.items():
            if c[key] in values:
                raise ValueError(f"Record {i}: duplicate {key}.")
            values.add(c[key])


def build(records: list[dict], destination: Path) -> Path:
    validate(records)
    destination = destination.expanduser().resolve()
    if destination == ROOT or ROOT in destination.parents:
        raise ValueError("Choose a private destination outside this repository.")
    if destination.exists():
        raise ValueError("Choose a new folder. Existing folders are never overwritten.")
    destination.parent.mkdir(parents=True, exist_ok=True)
    phones = re.search(r"للتواصل:\s*[\u200e\u202a\u2066]*([0-9 /]+)", records[0]["message"])
    fields = ("id", "sector", "name", "activity", "address", "phone", "digits",
              "mobile", "message", "source", "contactName")
    directory = {
        "demo": False,
        "schoolPhones": phones[1].strip() if phones else "",
        "contacts": [{k: c.get(k, "") for k in fields} for c in records],
    }
    names = {c["digits"]: c["contactName"] for c in records}
    with tempfile.TemporaryDirectory(dir=destination.parent) as td:
        out = Path(td) / "private"
        (out / EXT).mkdir(parents=True)
        for filename in ("index.html", "styles.css", "app.js", "OUVRIR_EPG_V10.cmd",
                         f"{EXT}/contact-saver.js", f"{EXT}/manifest.json"):
            shutil.copyfile(ROOT / filename, out / filename)
        shutil.copytree(ROOT / "fonts", out / "fonts")
        (out / "directory.js").write_text(
            "const EPG_DIRECTORY = " + json.dumps(directory) + ";\n", encoding="utf-8")
        (out / EXT / "contacts.js").write_text(
            "const EPG_CONTACT_NAMES = Object.freeze(" + json.dumps(names) + ");\n",
            encoding="utf-8")
        (out / ".gitignore").write_text("*\n", encoding="utf-8")
        (out / "PRIVATE.txt").write_text(
            "Données privées EPG. Ne pas publier ou partager ce dossier.\n", encoding="utf-8")
        out.rename(destination)
    return destination


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("source", type=Path, help="Original V10 ZIP or HTML file")
    parser.add_argument("destination", type=Path, help="New private folder outside the repository")
    args = parser.parse_args()
    try:
        rows = load_v10(args.source)
        build(rows, args.destination)
    except (OSError, BadZipFile, ValueError, RuntimeError) as exc:
        parser.error(str(exc))
    print(f"Private copy ready. {len(rows)} records. Open index.html in the new folder.")


if __name__ == "__main__":
    main()

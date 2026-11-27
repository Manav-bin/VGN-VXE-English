"""Unpack the two pinned release inputs without running either executable."""
import argparse
import hashlib
import os
from pathlib import Path
import shutil
import subprocess
import tempfile
from zipfile import ZipFile

ROOT = Path(__file__).resolve().parents[1] / "build"
VENDOR = "c1a92b30690292a9be719e57c8e84d2476c20660346a70b4c2fa07b76d09bd91"
ELECTRON = "af69b8a4326432a8bf655eb23f808dcff02bcb2555cac9667e72e943f53542e4"


def check(path, expected):
    with path.open("rb") as file:
        actual = hashlib.file_digest(file, "sha256").hexdigest()
    if actual != expected:
        raise SystemExit(f"Unexpected SHA-256 for {path}: {actual}")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("installer", type=Path)
    parser.add_argument("electron_zip", type=Path)
    args = parser.parse_args()
    check(args.installer, VENDOR)
    check(args.electron_zip, ELECTRON)
    unpacker = os.environ.get("SEVENZIP") or shutil.which("7zz") or shutil.which("7z")
    if not unpacker:
        raise SystemExit("Install 7-Zip with the NSIS handler, or set SEVENZIP.")
    ROOT.mkdir(exist_ok=True)
    targets = ("source", "upstream", "VGN_VHUB_installer.exe")
    if any((ROOT / target).exists() for target in targets):
        raise SystemExit("Inputs already staged. Use a fresh checkout to extract another copy.")
    with tempfile.TemporaryDirectory(dir=ROOT) as tmp:
        stage = Path(tmp)
        original = stage / targets[2]
        shutil.copyfile(args.installer, original)
        inner = stage / "app-64.7z"
        with inner.open("wb") as output:
            subprocess.run([unpacker, "x", "-so", str(original), "$PLUGINSDIR/app-64.7z"],
                           stdout=output, check=True)
        subprocess.run([unpacker, "x", str(inner), "-o" + str(stage / "source"), "-y"], check=True)
        with ZipFile(args.electron_zip) as z:
            z.extractall(stage / "upstream/runtime")
        for needed in ("source/resources/app.asar", "source/VGN VHUB.exe", "upstream/runtime/electron.exe"):
            if not (stage / needed).is_file():
                raise SystemExit(f"Missing input after extraction: {needed}")
        for target in targets:
            (stage / target).rename(ROOT / target)
    print(f"Verified and unpacked inputs under {ROOT}.")


if __name__ == "__main__":
    main()

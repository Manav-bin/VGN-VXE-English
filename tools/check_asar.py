from pathlib import Path
import hashlib
import json
import struct

work = Path(__file__).resolve().parents[1] / "build"
root = work / "build-payload/resources"
blob = (root / "app.asar").read_bytes()
kind, header_length, inner_size, json_length = struct.unpack_from("<4I", blob)
assert kind == 4 and inner_size == header_length - 4
header = json.loads(blob[16:16 + json_length])
start = 8 + header_length
counts = {"packed": 0, "unpacked": 0}
def visit(children, prefix=""):
    for key, entry in children.items():
        name = prefix + key
        if "files" in entry:
            visit(entry["files"], name + "/")
            continue
        assert "link" not in entry
        if entry.get("unpacked"):
            data = (root / "app.asar.unpacked" / name).read_bytes()
            counts["unpacked"] += 1
        else:
            offset = start + int(entry["offset"])
            data = blob[offset:offset + entry["size"]]
            counts["packed"] += 1
        assert len(data) == entry["size"], name
        if "integrity" in entry:
            integrity = entry["integrity"]
            digest = lambda b: hashlib.sha256(b).hexdigest()
            block = integrity["blockSize"]
            blocks = [digest(data[i:i+block]) for i in range(0, len(data), block)] or [digest(b"")]
            assert digest(data) == integrity["hash"] and blocks == integrity["blocks"], name
        if name.startswith("dist/renderer/"):
            p = work / "renderer-qa" / name.removeprefix("dist/renderer/")
        elif name.startswith(("dist/main/", "dist/preload/")) or name in ("package.json", "node_modules/electron-updater/out/main.js"):
            p = work / "qa-changed" / name
        else:
            continue
        p.parent.mkdir(parents=True, exist_ok=True)
        p.write_bytes(data)
visit(header["files"])
print(counts)

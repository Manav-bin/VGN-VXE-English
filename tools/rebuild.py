"""Repackage the hash-matched international VGN VHUB 4.0.10 Windows release."""

from pathlib import Path
import hashlib
import json
import shutil
import struct


WORK = Path(__file__).resolve().parents[1] / "build"
SOURCE = WORK / "source"
UPSTREAM = WORK / "upstream" / "runtime"
PAYLOAD = WORK / "build-payload"
ASAR_NAME = "resources/app.asar"
RENDERER = "dist/renderer/assets/index-seCjVZ2a.js"
TRAY = "dist/renderer/assets/trayMenu-BV6f_b38.js"
UPDATER = "node_modules/electron-updater/"


def sha(data):
    return hashlib.sha256(data).hexdigest()


def replace_once(text, old, new):
    if text.count(old) != 1:
        raise ValueError(f"Unexpected source near {old[:85]!r}")
    return text.replace(old, new)


def replace_until(text, first, following, new=""):
    if text.count(first) != 1:
        raise ValueError(f"Unexpected source near {first[:85]!r}")
    begin = text.index(first)
    end = text.index(following, begin + len(first))
    return text[:begin] + new + text[end:]


def localize_and_remove_ads(text):
    text = replace_once(text, '"s":"current Versio:"', '"s":"Current version"')
    text = replace_once(text, '"VGN" + toDisplayString$1(_ctx.$t("officialWebsite"))',
                        '"VGN " + toDisplayString$1(_ctx.$t("officialWebsite"))')
    text = replace_once(text, 'Searching for device, please connect your device. For wireless devices, press a key to wake it from sleep mode...',
                        'Connect your device. If it is wireless, press a key or mouse button to wake it.')
    text = replace_until(text, "function detectBrowserLanguage() {", "const i18n =",
                        'function preferredLanguage() {\n  return getCache("lang") || "en";\n}\n')
    text = replace_once(text, "locale: detectBrowserLanguage()", "locale: preferredLanguage()")
    text = replace_until(text, '      if (getCache("lang")) {\n        curLang.value',
                         '      if (getCache("ACCESS_TOKEN"))', '      curLang.value = preferredLanguage();\n')

    text = replace_until(text, "function getBanner(data = {}) {", "async function lightModeStart")
    text = replace_until(text, "    function handleCancel() {\n      if (isHome.value)",
                         '    ipcRenderer.on("updateStart"')
    text = replace_until(text, "        unref(isHome) && unref(isShowAdvertising)",
                         "        unref(isLoginShow) ?")
    text = replace_until(text, "    function handleJump(url) {\n      ipcRenderer.invoke(\"openExternalLink\", bannerLink.value);",
                         "    function handleMenu(val)")
    text = replace_until(text, "    onMounted(() => {\n      getBanner({ pid:",
                         "    return (_ctx, _cache) => {")
    # Both the remote QQ promotion and the banner image were automatically shown on device pages.
    text = replace_until(text, '        unref(deviceInfo).groupsImage ? (openBlock(),',
                         "      ]);\n    };")
    text = replace_once(text, ', banners = ref(void 0);', ';')
    text = replace_once(text, '    let bannerImg = ref(""), bannerLink = ref("");\n', '')
    text = replace_until(text, "    isShowAdvertising: false,", "    isSyncCustomEqIdx:")
    text = replace_once(text, ", isShowAdvertising, advertisingSpace, isShowInsideAdvertising", "")
    text = replace_once(text, ", advertisingSpace, isShowInsideAdvertising", "")

    # A stock application update would replace this localized build. Keep device firmware separate.
    text = replace_until(text, "function version$1() {", "function firmware(data) {")
    text = replace_until(text, "      version$1().then((res) => {\n        let status",
                         '      ipcRenderer.on("show-setting"', '      removeCache("updataInfo");\n')
    text = replace_until(text, "      version$1().then((res) => {\n        lastVersion.value",
                         "    });\n    onUnmounted", "")
    for token in ("/api/adv/images", 'getBanner(', 'bannerLink', 'advertisingSpace',
                  'isShowAdvertising', '"advert-"', '/api/vhub/version', 'version$1()'):
        if token in text:
            raise ValueError(f"Unexpected surviving advertising or application-update code: {token}")
    return text


def transform(name, data):
    if name == RENDERER:
        return localize_and_remove_ads(data.decode()).encode()
    if name == TRAY:
        text = replace_until(data.decode(), "    onMounted(async () => {", "    return (_ctx, _cache) => {",
                             '    onMounted(() => { isChina.value = localStorage.getItem("lang") === "zhCN"; });\n')
        return text.encode()
    if name == "dist/renderer/index.html":
        return replace_once(data.decode(), "<html>", '<html lang="en">').encode()
    if name == "dist/main/index.js":
        return b'''"use strict";
const { app } = require("electron");
const fs = require("node:fs");
const path = require("node:path");
const profile = path.join(app.getPath("appData"), "VGN VHUB English");
fs.mkdirSync(profile, { recursive: true });
app.setPath("userData", profile);
app.setPath("sessionData", profile);
app.commandLine.appendSwitch("lang", "en-US");
require("./bytecode-loader.cjs");
require("./index.jsc");
'''
    if name == UPDATER + "out/main.js":
        return b'''"use strict";
const { EventEmitter } = require("node:events");
class LocalUpdateStatus extends EventEmitter {
  async checkForUpdates() {
    this.emit("update-not-available", { version: require("electron").app.getVersion() });
    return null;
  }
  async downloadUpdate() { return []; }
  quitAndInstall() {}
}
module.exports = { autoUpdater: new LocalUpdateStatus() };
'''
    if name == "package.json":
        package = json.loads(data)
        package["name"] = "vgn-vhub-english"
        package["productName"] = "VGN VHUB English"
        package["description"] = "Independent English build of VGN VHUB"
        return (json.dumps(package, ensure_ascii=False, indent=2) + "\n").encode()
    return data


def update_integrity(entry, data):
    original = entry.get("integrity")
    if original and original["algorithm"] != "SHA256":
        raise ValueError("Unexpected ASAR integrity algorithm")
    block = original["blockSize"] if original else 4 * 1024 * 1024
    hashes = [sha(data[i:i + block]) for i in range(0, len(data), block)] or [sha(b"")]
    entry["integrity"] = dict(algorithm="SHA256", hash=sha(data), blockSize=block, blocks=hashes)


def rebuild_asar():
    archive = (SOURCE / ASAR_NAME).read_bytes()
    outer, header_bytes, _, json_size = struct.unpack_from("<4I", archive)
    assert outer == 4
    tree = json.loads(archive[16:16 + json_size])
    start = 8 + header_bytes
    payload = bytearray()
    changed = []
    removed = []

    def visit(children, prefix=""):
        for key, obj in list(children.items()):
            if key in ("", ".", "..") or "/" in key or "\\" in key:
                raise ValueError(f"Unexpected ASAR path component {key}")
            name = prefix + key
            if "files" in obj:
                visit(obj["files"], name + "/")
                if not obj["files"]:
                    del children[key]
                continue
            if name.startswith(UPDATER) and name not in {
                    UPDATER + "out/main.js", UPDATER + "package.json", UPDATER + "LICENSE"}:
                removed.append(name)
                del children[key]
                continue
            if obj.get("unpacked") or "link" in obj:
                continue
            beg = start + int(obj["offset"])
            data = archive[beg:beg + obj["size"]]
            if len(data) != obj["size"] or "integrity" in obj and sha(data) != obj["integrity"]["hash"]:
                raise ValueError(f"Invalid source content: {name}")
            out = transform(name, data)
            if out != data:
                changed.append(name)
                update_integrity(obj, out)
            obj.update(offset=str(len(payload)), size=len(out))
            payload.extend(out)

    visit(tree["files"])
    header = json.dumps(tree, ensure_ascii=False, separators=(",", ":")).encode("utf-8")
    padded = (len(header) + 3) & ~3
    data_offset = 16 + padded
    packed = struct.pack("<4I", 4, data_offset - 8, data_offset - 12, len(header))
    target = PAYLOAD / ASAR_NAME
    with target.open("wb") as f:
        f.write(packed)
        f.write(header)
        f.write(b"\0" * (padded - len(header)))
        f.write(payload)
    return {"changedAsarEntries": changed, "removedUpdaterEntries": len(removed),
            "asarSha256": sha(target.read_bytes()), "asarHeaderSha256": sha(header)}


def stage():
    with (WORK / "VGN_VHUB_installer.exe").open("rb") as original:
        assert hashlib.file_digest(original, "sha256").hexdigest() == (
            "c1a92b30690292a9be719e57c8e84d2476c20660346a70b4c2fa07b76d09bd91")
    excluded = {ASAR_NAME, "resources/app-update.yml", "resources/elevate.exe"}
    PAYLOAD.mkdir(exist_ok=True)
    for path in sorted(SOURCE.rglob("*")):
        if not path.is_file():
            continue
        relative = path.relative_to(SOURCE).as_posix()
        if relative in excluded:
            continue
        stock_name = {"VGN VHUB.exe": "electron.exe", "LICENSE.electron.txt": "LICENSE"}.get(relative, relative)
        source = UPSTREAM / stock_name
        if not source.is_file():
            source = path
        dest = PAYLOAD / relative
        dest.parent.mkdir(parents=True, exist_ok=True)
        shutil.copyfile(source, dest)
    summary = rebuild_asar()
    (WORK / "build-record.json").write_text(json.dumps(summary, indent=2) + "\n")
    print(json.dumps(summary, indent=2))


if __name__ == "__main__":
    stage()

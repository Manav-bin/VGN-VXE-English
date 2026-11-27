from pathlib import Path
import argparse
import base64
import hashlib
import html
import json
import os
import subprocess

work = Path(__file__).resolve().parents[1] / "build"
out = work / "release"
out.mkdir(parents=True, exist_ok=True)
assets = work.parent / "offline" / "assets"
parser = argparse.ArgumentParser(description="Build the offline keyboard settings page.")
parser.add_argument("--html-only", action="store_true", help="Skip the Windows installer.")
args = parser.parse_args()
modes = enumerate(json.loads((assets / "effects.json").read_text()), start=1)

def select(label, attribute, choices, width=1):
    options = "".join(f'<option value="{key}">{html.escape(str(value))}</option>' for key, value in choices)
    return f'<label>{label}<select aria-label="{label}" data-offset="{attribute}" data-width="{width}">{options}</select></label>'

def csp_hash(text):
    return "'sha256-" + base64.b64encode(hashlib.sha256(text.encode()).digest()).decode() + "'"

art = (assets / "VXE75V2BLACK.webp").read_bytes()
photo = "data:image/webp;base64," + base64.b64encode(art).decode()
css = """
* { box-sizing:border-box } [hidden] { display:none!important }
:root { color-scheme:light; font-family:Inter,"Segoe UI",system-ui,sans-serif; color:#202c30; background:#f2f3ef }
body { margin:0 } main { width:min(920px,calc(100% - 32px)); margin:26px auto 36px }
header { display:flex; align-items:center; justify-content:space-between; gap:18px; padding:24px 30px; color:white; background:#202f34; border-radius:15px }
h1 { font-size:clamp(26px,4vw,42px); margin:0; line-height:1.12; letter-spacing:-.035em }
header p { margin:7px 0 0; color:#d4e6e3; font-size:16px } header img { width:28%; max-width:186px; object-fit:contain; max-height:92px }
section, fieldset { margin:0; padding:0; border:0; min-width:0 } .strip,.card,.actions { background:white; border:1px solid #d8deda; border-radius:12px }
.strip,.actions { padding:16px 20px; margin:12px 0 0; display:flex; align-items:center; gap:16px; flex-wrap:wrap }
.strip p,.actions p { flex:1 1 240px; margin:0; font-size:14px; line-height:1.45 } .strip strong { display:block; margin-bottom:3px }
.grid { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:12px; margin-top:12px }
.card { padding:19px 20px 21px } h2 { font-size:20px; font-weight:650; margin:0 0 12px }
label { display:flex; gap:12px; justify-content:space-between; align-items:center; padding:7px 0; font-size:14px; font-weight:500 }
label select { width:52%; min-width:0 } select,input[type=color] { border:1px solid #b9c7c3; border-radius:6px; color:#202c30; background:#fff; padding:6px }
select { font:inherit } input[type=color] { width:58px; height:30px; padding:2px } button { border-radius:7px; border:1px solid #24564c; background:#246053; color:white; font:600 14px/1.2 inherit; font-family:inherit; font-size:14px; font-weight:600; padding:10px 14px; cursor:pointer }
button.secondary { color:#24564c; background:white } button:disabled,fieldset:disabled select,fieldset:disabled input { opacity:.52; cursor:default }
:focus-visible { outline:3px solid #b76b2b; outline-offset:3px } #status { color:#30463f }
@media(max-width:650px){ .grid{grid-template-columns:1fr} header{padding:18px} main{margin:16px auto} }
"""
controls = [
    select("Backlight", 28, [(0,"On"), (1,"Off")]),
    select("Effect", 1, modes),
    select("Brightness", 2, [(i, f"Level {i}") for i in range(5)]),
    select("Animation speed", 3, [(4-i,f"Level {i+1}") for i in range(5)]),
    select("Direction", 4, [(0,"Left to right"),(1,"Right to left")]),
    '<label>Effect color<input aria-label="Effect color" type="color" value="#ffffff" data-offset="6"></label>',
]
keyboard = [
    select("Polling rate", 22, [(0,"1,000 Hz"),(1,"500 Hz"),(2,"250 Hz"),(3,"125 Hz")]),
    select("Sleep after", 13, [(65535,"Never"),(60,"1 minute"),(180,"3 minutes"),(300,"5 minutes"),(600,"10 minutes"),(1800,"30 minutes")], 2),
    select("Operating system", 27, [(0,"Windows"),(1,"macOS")]),
    select("Windows key lock", 21, [(0,"Off"),(1,"On")]),
    select("Key rollover", 20, [(0,"6-key"),(1,"N-key")]),
    select("Swap WASD and arrows", 19, [(0,"Off"),(1,"On")]),
]
js = (work.parent / "offline" / "keyboard.js").read_text()
csp = f"default-src 'none'; connect-src 'none'; script-src {csp_hash(js)}; style-src {csp_hash(css)}; img-src data:; form-action 'none'; base-uri 'none'; object-src 'none'"
doc = f'''<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="{csp}">
<meta name="viewport" content="width=device-width,initial-scale=1"><title>VXE75 V2 · Keyboard settings</title><style>{css}</style></head>
<body><main><header><div><h1>VGN VXE75 V2</h1><p>Offline keyboard settings</p></div><img src="{photo}" alt=""></header>
<section class="strip" aria-label="Connection"><p><strong id="connection">Disconnected</strong>Use a USB cable or the keyboard’s 2.4 GHz receiver.</p>
<button id="connect">Connect keyboard</button><button id="reload" class="secondary" disabled>Read again</button></section>
<fieldset id="controls" disabled aria-label="Keyboard settings"><div class="grid">
<section class="card"><h2>Lighting</h2>{''.join(controls)}</section>
<section class="card"><h2>Keyboard</h2>{''.join(keyboard)}</section></div></fieldset>
<section class="actions" aria-label="Save settings"><p id="status" role="status" aria-live="polite">Connect the keyboard to read its settings.</p>
<button id="apply" disabled>Apply changes</button></section></main><script>{js}</script></body></html>'''
page = out / "VXE75-V2-Offline-English.html"
page.write_text(doc, encoding="utf-8")
if args.html_only:
    print(page)
    raise SystemExit(0)
setup = out / "VXE75-V2-Offline-English-Setup.exe"
script = r'''Unicode True
Target amd64-unicode
RequestExecutionLevel user
ManifestDPIAware true
SetCompressor zlib
!include "MUI2.nsh"
!define PRODUCT_REG "Software\Microsoft\Windows\CurrentVersion\Uninstall\VXE75V2OfflineEnglish"
Name "VXE75 V2 Offline Settings"
InstallDir "$LOCALAPPDATA\Programs\VXE75 V2 Offline Settings"
VIProductVersion "1.0.0.0"
VIAddVersionKey /LANG=1033 "ProductName" "VXE75 V2 Offline Settings"
VIAddVersionKey /LANG=1033 "FileDescription" "Offline English keyboard settings"
VIAddVersionKey /LANG=1033 "FileVersion" "1.0"
VIAddVersionKey /LANG=1033 "LegalCopyright" "VGN hardware and artwork belong to their respective owners."
!define MUI_WELCOMEPAGE_TITLE "VXE75 V2 Offline Settings"
!define MUI_WELCOMEPAGE_TEXT "Install an English local keyboard settings page and a Start menu shortcut. The page uses the USB device chooser in desktop Microsoft Edge or Google Chrome."
!insertmacro MUI_PAGE_WELCOME
!insertmacro MUI_PAGE_INSTFILES
!insertmacro MUI_PAGE_FINISH
!insertmacro MUI_UNPAGE_CONFIRM
!insertmacro MUI_UNPAGE_INSTFILES
!insertmacro MUI_LANGUAGE "English"
'''
script += f'OutFile "{setup}"\n'
script += r'''Section "Install"
  SetShellVarContext current
  SetRegView 64
  SetOutPath "$INSTDIR"
'''
script += f'  File /oname=Keyboard.html "{page}"\n'
script += r'''  WriteUninstaller "$INSTDIR\Uninstall.exe"
  CreateDirectory "$SMPROGRAMS"
  ReadRegStr $0 HKLM "Software\Microsoft\Windows\CurrentVersion\App Paths\msedge.exe" ""
  IfFileExists "$0" shortcut
  ReadRegStr $0 HKCU "Software\Microsoft\Windows\CurrentVersion\App Paths\msedge.exe" ""
  IfFileExists "$0" shortcut
  ReadRegStr $0 HKLM "Software\Microsoft\Windows\CurrentVersion\App Paths\chrome.exe" ""
  IfFileExists "$0" shortcut
  ReadRegStr $0 HKCU "Software\Microsoft\Windows\CurrentVersion\App Paths\chrome.exe" ""
  IfFileExists "$0" shortcut
  CreateShortCut "$SMPROGRAMS\VXE75 V2 Offline Settings.lnk" "$INSTDIR\Keyboard.html"
  Goto registered
shortcut:
  CreateShortCut "$SMPROGRAMS\VXE75 V2 Offline Settings.lnk" "$0" '$\"$INSTDIR\Keyboard.html$\"'
registered:
  IfFileExists "$SMPROGRAMS\VXE75 V2 Offline Settings.lnk" +2
  WriteINIStr "$SMPROGRAMS\VXE75 V2 Offline Settings.url" "InternetShortcut" "URL" "file:///$INSTDIR\Keyboard.html"
  WriteRegStr HKCU "${PRODUCT_REG}" "DisplayName" "VXE75 V2 Offline Settings"
  WriteRegStr HKCU "${PRODUCT_REG}" "DisplayVersion" "1.0"
  WriteRegStr HKCU "${PRODUCT_REG}" "UninstallString" '$\"$INSTDIR\Uninstall.exe$\"'
  WriteRegStr HKCU "${PRODUCT_REG}" "QuietUninstallString" '$\"$INSTDIR\Uninstall.exe$\" /S'
  WriteRegDWORD HKCU "${PRODUCT_REG}" "NoModify" 1
  WriteRegDWORD HKCU "${PRODUCT_REG}" "NoRepair" 1
SectionEnd
Section "Uninstall"
  SetRegView 64
  SetShellVarContext current
  Delete "$SMPROGRAMS\VXE75 V2 Offline Settings.lnk"
  Delete "$SMPROGRAMS\VXE75 V2 Offline Settings.url"
  Delete "$INSTDIR\Keyboard.html"
  DeleteRegKey HKCU "${PRODUCT_REG}"
  Delete "$INSTDIR\Uninstall.exe"
  RMDir "$INSTDIR"
SectionEnd
'''
src = work / "offline-setup.nsi"
src.write_text(script)
env = os.environ.copy()
subprocess.run([env.get("MAKENSIS", "makensis"), "-V2", src], env=env, check=True)
print(page.name, page.stat().st_size, setup.name, setup.stat().st_size)

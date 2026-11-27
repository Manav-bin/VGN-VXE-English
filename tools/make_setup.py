from pathlib import Path
import os
import subprocess

work = Path(__file__).resolve().parents[1] / "build"
app = work / "build-payload"
release = work / "release"
release.mkdir(exist_ok=True)
target = release / "VGN-VHUB-4.0.10-English-x64.exe"
files = sorted(p.relative_to(app) for p in app.rglob("*") if p.is_file())
directories = sorted({p.parent for p in files} | {a for p in files for a in p.parents},
                     key=lambda p: (-len(p.parts), str(p)))
windows_path = lambda p: str(p).replace("/", "\\")

script = r'''Unicode True
Target amd64-unicode
RequestExecutionLevel user
ManifestDPIAware true
SetCompressor zlib
!include "MUI2.nsh"
!include "LogicLib.nsh"
Name "VGN VHUB English 4.0.10"
Caption "VGN VHUB English Setup"
InstallDir "$LOCALAPPDATA\Programs\VGN VHUB English"
ShowInstDetails show
ShowUninstDetails show
VIProductVersion "4.0.10.0"
VIAddVersionKey /LANG=1033 "ProductName" "VGN VHUB English"
VIAddVersionKey /LANG=1033 "FileDescription" "Independent English installer for VGN VHUB"
VIAddVersionKey /LANG=1033 "FileVersion" "4.0.10"
VIAddVersionKey /LANG=1033 "ProductVersion" "4.0.10"
VIAddVersionKey /LANG=1033 "LegalCopyright" "Upstream software and trademarks belong to their respective owners."
!define PRODUCT_REG "Software\Microsoft\Windows\CurrentVersion\Uninstall\VGN-VHUB-English-4"
!define MUI_WELCOMEPAGE_TITLE "Install VGN VHUB English"
!define MUI_WELCOMEPAGE_TEXT "This independent build installs VGN VHUB 4.0.10 for your Windows account. It starts in English and removes VGN banner advertising and application self-updates.$\r$\n$\r$\nFirmware downloads and optional cloud features can still connect to their providers."
!insertmacro MUI_PAGE_WELCOME
!insertmacro MUI_PAGE_INSTFILES
!insertmacro MUI_PAGE_FINISH
!insertmacro MUI_UNPAGE_CONFIRM
!insertmacro MUI_UNPAGE_INSTFILES
!insertmacro MUI_LANGUAGE "English"
'''

script += f'OutFile "{target}"\n'
script += r'''
Section "VGN VHUB English"
  SetShellVarContext current
  SetRegView 64
  CreateDirectory "$INSTDIR"
  InitPluginsDir
  StrCpy $1 ""
  GetTempFileName $0 "$INSTDIR"
  Delete "$0"
  CreateDirectory "$0"
  ClearErrors
  SetOutPath "$0"
'''
script += f'  File /r "{app}/*"\n'
script += r'''
  IfErrors installFailed
  SetOutPath "$INSTDIR"
  IfFileExists "$INSTDIR\app\*.*" 0 activate
  IfFileExists "$INSTDIR\Uninstall.exe" 0 directoryInUse
  GetTempFileName $1 "$INSTDIR"
  Delete "$1"
  Rename "$INSTDIR\app" "$1"
  IfErrors directoryInUse
activate:
  ClearErrors
  Rename "$0" "$INSTDIR\app"
  IfErrors rollBack
  WriteUninstaller "$INSTDIR\Uninstall.exe"
  SetOutPath "$INSTDIR\app"
  CreateShortCut "$SMPROGRAMS\VGN VHUB English.lnk" "$INSTDIR\app\VGN VHUB.exe" "" "$INSTDIR\app\resources\icons\icon.ico"
  WriteRegStr HKCU "${PRODUCT_REG}" "DisplayName" "VGN VHUB English"
  WriteRegStr HKCU "${PRODUCT_REG}" "DisplayVersion" "4.0.10"
  WriteRegStr HKCU "${PRODUCT_REG}" "Publisher" "Independent build"
  WriteRegStr HKCU "${PRODUCT_REG}" "DisplayIcon" "$INSTDIR\app\resources\icons\icon.ico"
  WriteRegStr HKCU "${PRODUCT_REG}" "InstallLocation" "$INSTDIR"
  WriteRegStr HKCU "${PRODUCT_REG}" "UninstallString" '$\"$INSTDIR\Uninstall.exe$\"'
  WriteRegStr HKCU "${PRODUCT_REG}" "QuietUninstallString" '$\"$INSTDIR\Uninstall.exe$\" /S'
  WriteRegDWORD HKCU "${PRODUCT_REG}" "NoModify" 1
  WriteRegDWORD HKCU "${PRODUCT_REG}" "NoRepair" 1
  StrCmp $1 "" done
'''
# The old app directory can contain user-created files. Delete only files from this release.
for f in files:
    script += f'  Delete "$1\\{windows_path(f)}"\n'
for d in directories:
    if d.parts:
        script += f'  RMDir "$1\\{windows_path(d)}"\n'
script += r'''
  RMDir "$1"
  Goto done
directoryInUse:
  SetOutPath "$INSTDIR"
  RMDir /r "$0"
  MessageBox MB_OK|MB_ICONSTOP "Close VGN VHUB English and run Setup again. If a different program occupies the installation folder, move that program to its own folder." /SD IDOK
  SetErrorLevel 2
  Abort
rollBack:
  StrCmp $1 "" installFailed
  Rename "$1" "$INSTDIR\app"
installFailed:
  SetOutPath "$INSTDIR"
  RMDir /r "$0"
  MessageBox MB_OK|MB_ICONSTOP "Setup could not finish copying the application files." /SD IDOK
  SetErrorLevel 1
  Abort
done:
SectionEnd
Section "Uninstall"
  SetShellVarContext current
  SetRegView 64
  Delete "$SMPROGRAMS\VGN VHUB English.lnk"
'''
for f in files:
    script += f'  Delete "$INSTDIR\\app\\{windows_path(f)}"\n'
for d in directories:
    if d.parts:
        script += f'  RMDir "$INSTDIR\\app\\{windows_path(d)}"\n'
script += r'''
  RMDir "$INSTDIR\app"
  DeleteRegKey HKCU "${PRODUCT_REG}"
  Delete "$INSTDIR\Uninstall.exe"
  RMDir "$INSTDIR"
SectionEnd
'''
src = work / "English-setup.nsi"
src.write_text(script, encoding="utf-8")
env = os.environ.copy()
with (work / "setup-build.log").open("w") as log:
    subprocess.run([env.get("MAKENSIS", "makensis"), "-V3", src], env=env,
                   stdout=log, stderr=subprocess.STDOUT, check=True)
print(target, target.stat().st_size)

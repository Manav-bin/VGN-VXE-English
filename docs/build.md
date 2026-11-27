# Build and verification

## Run the standalone edition

The repository contains a finished single-file [HTML download](../offline/VXE75-V2-Offline-English.html). Save the raw file and open it locally in desktop Chrome or Edge. For a more convenient download use the offline ZIP in [Releases](https://github.com/Manav-bin/VGN-VXE-English/releases/tag/v4.0.10-english.1). GitHub's source viewer displays HTML as source text.

## Rebuild the offline page

Run the following commands from the repository root on Linux with Python 3.11 or later. The standalone build reads the checked-in protocol implementation, keyboard artwork and English effect names. It requires no vendor installer and no network.

```sh
python3 tools/make_keyboard.py --html-only
cmp offline/VXE75-V2-Offline-English.html build/release/VXE75-V2-Offline-English.html
```

With NSIS 3 and its Modern UI include files installed, run the following to also produce the offline Windows installer. The default executable name is `makensis`. `MAKENSIS` can point to another executable and `NSISDIR` can point to a custom NSIS data directory.

```sh
python3 tools/make_keyboard.py
```

## Rebuild the full desktop app

Use a fresh checkout with Python 3.11+, 7-Zip with the NSIS handler, NSIS 3 and enough free space for the unpacked runtime and staging tree. The test checkout used about 1.5 GiB after building. Download the international 4.0.10 vendor archive, extract `VGN_VHUB_installer.exe` from it, and get Electron's `electron-v37.10.3-win32-x64.zip`. [VGN 4.0.10 distribution](https://drive.google.com/file/d/1nashAzs6LGLSzA_Mq4YXyPqWug7_ShC9/view) · [Upstream Electron ZIP](https://github.com/electron/electron/releases/download/v37.10.3/electron-v37.10.3-win32-x64.zip)

```sh
python3 tools/prepare_inputs.py /path/to/VGN_VHUB_installer.exe /path/to/electron-v37.10.3-win32-x64.zip
python3 tools/rebuild.py
python3 tools/check_asar.py
python3 tools/make_setup.py
```

1. `prepare_inputs.py` rejects mismatched SHA-256 inputs before extracting bytes and does not execute the installer. It stages `build/source` and `build/upstream/runtime`. If the NSIS-capable extractor is outside your path, set `SEVENZIP` to its executable.
2. `rebuild.py` verifies the source archive content, applies anchored transformations for the pinned version, substitutes the matching runtime files and writes `build/build-payload` and `build/build-record.json`. Vendor hardware files remain in the staged payload.
3. `check_asar.py` checks packed and unpacked sizes plus available whole-file and block hashes. It extracts renderer files to `build/renderer-qa` for testing. Run Python with its ordinary settings so assertions are enabled.
4. `make_setup.py` generates an English NSIS script, packages the staged payload, and writes `build/release/VGN-VHUB-4.0.10-English-x64.exe`. Generated NSIS sources and a build log remain under `build/`.

Expected packed/unpacked counts are 2,680 and 450. The reference ASAR SHA-256 is `cd2743901fae622c00abc98ab6f54ff1e3c4e2adc7933cabab38cbdb6ad4e00a`. A clean checkout reproduced that hash and the exact offline HTML. NSIS builds can differ at the byte level across builds. Use the release checksums when verifying the published executables. [Reference input and output hashes](../analysis/SHA256SUMS.txt) · [Release artifact hashes](../evidence/release-SHA256SUMS.txt)

## Run the test suite

Install Node.js with npm and desktop Chromium. The tests default to `/usr/bin/chromium`. Set `CHROMIUM` to an alternative executable if needed. Dependency installation requires access to the npm registry. The tests provide their test pages locally via Playwright route handlers.

```sh
npm ci --ignore-scripts
npm test
npm run test:renderer
```

`npm test` works with a fresh checkout and exercises the exact HTML checked into `offline/`. It covers the cable, receiver, wrong-model and wrong-interface rejection, failed write recovery and unknown value preservation. `test:renderer` requires the full app archive extraction above. It simulates a Chinese OS locale and records home, Settings and tray text, native calls, errors and external requests. New results go to `build/`. The original records remain in [evidence](../evidence/).

## Verify a downloaded installer on Windows

In PowerShell, open the folder containing the download and run:

```powershell
Get-FileHash .\VGN-VHUB-4.0.10-English-x64.exe -Algorithm SHA256
```

The published full installer hash is `b78e9b3a9b1a9513e8b46c0d9f17e9e932d619390f6019456179bba74e43aecd`. It identifies the release file. The recorded ClamAV detection remains unresolved. [Full installer scan](../evidence/av-full-final.log)

## Regenerate the diagrams

The figures use Graphviz. Run this from the repository root after editing a DOT source.

```sh
for name in build runtime settings; do
  dot -Tsvg "docs/diagrams/$name.dot" -o "docs/diagrams/$name.svg"
done
```

After running npm ci, use the following command to render the illustrated three-page PDF.

    node tools/print_architecture.cjs

# Architecture

[Download the three-page architecture diagram and walkthrough](architecture.pdf)

## Build inputs and outputs

![Verified input, independent Electron reference and two output branches](diagrams/build.svg)

The signed installer wraps a 7-Zip payload. The payload contains an Electron runtime, `resources/app.asar`, loose hardware modules and installer resources. The full rebuild retains the vendor device implementation and changes six packed application files. The offline implementation uses the settings protocol recovered from one model’s renderer path. Its installation package copies one self-contained HTML file.

## Desktop and offline runtime boundaries

![Full V-HUB and offline settings runtime paths, device access and optional cloud calls](diagrams/runtime.svg)

| Boundary | Full desktop build | Offline edition |
|---|---|---|
| User interface | Vue renderer bundles, 1,732 English messages and an English tray | Embedded English form, controls and keyboard photo |
| Local state | Dedicated Electron user-data and session-data paths. The English default applies to a new profile | In-memory device handle, settings baseline and edited values. The page uses no account, cookies or local storage |
| Privileged operations | The preload bridge exposes device and IPC operations. The bootstrap loads the vendor’s V8 bytecode. The distribution retains native HID/USB and lighting modules | Browser grants access to a user-selected HID interface. The script checks IDs, product name and report descriptors before opening it |
| Remote operations | Optional cloud presets, account and firmware functions can contact vendor infrastructure. The startup and device-page ad requests and app self-update were removed | Content Security Policy uses `connect-src 'none'`. Script and style are hash-pinned, and the image is a data URL |
| Installation | Per-user English NSIS installer and separate profile; installs the desktop payload | Optional per-user installer adds the standalone HTML, shortcut and uninstaller |

The recovered preload and renderer show the interfaces above. The internal execution paths of the native modules and cached main process remain partly opaque. Renderer-only tests used mocked IPC. They cannot establish every native or online behavior. [Original preload](../recovered/dist/preload/index.js) · [Recovered manifest](../recovered/package.json) · [Renderer test](../tests/renderer-test.cjs)

## A keyboard settings transaction

![Connect, validate, read, edit, write and readback flow with mismatch and interruption outcomes](diagrams/settings.svg)

| Protocol field | Value or purpose |
|---|---|
| Vendor | `0x320F` (12815) |
| Wired / receiver product IDs | `0x5055` (20565) / `0x5088` (20616). Related models share these IDs |
| Interface check | VXE75 V2 product name and an input/output report pair with report ID 4 |
| Read | Command 5 requests 24 bytes at offset 0, then 24 at offset 24 |
| Write | Command 6 sends the corresponding updated page at each offset |
| Confirmation | A fresh command-5 read compares the edited offsets with the requested values |

The browser transmits **report ID 4 separately** from its data. The seven-byte request header contains two zero bytes, the command, the page length, the offset and two zero bytes. A write appends the 24-byte page. Replies are matched by report ID, command, length and page offset. If the receiver is asleep or a reply is missing, the read times out.

| Offset in the 48-byte settings record | Setting |
|---|---|
| 1, 2, 3, 4 | Lighting effect, brightness, speed and direction |
| 5, 6–8 | Single-color mode flag and R/G/B values |
| 13–14 | Sleep interval in seconds, little-endian |
| 19–22 | WASD/arrow swap, key rollover, Windows-key lock and polling rate |
| 27–28 | Windows/macOS mode and backlight on/off |

When you click **Apply changes**, the utility calculates which fields changed against the displayed baseline, then rereads the device. It overlays those edits onto the new 48-byte record, preserving unknown values and unrelated changes. The device accepts two separate writes. A disconnect between them can leave the first page applied. The utility clears its baseline after an interrupted write and prompts for a fresh read. The device’s reported values are displayed if verification disagrees. [Device implementation](../offline/keyboard.js) · [Simulated device tests](../tests/keyboard-test.cjs)

## Custom key mapping

The full V-HUB uses a separate key-matrix path. The recovered `WsServe` implementation selects a VXE75 V2 matrix and handles normal and Fn-layer key data. The offline utility implements the two settings pages above. It does not issue the key-matrix, macro or firmware commands. [Recovered keyboard implementation](../recovered/dist/renderer/assets/home--kuJv9GT.js)

The SVG figures render directly on GitHub and scale for print. Their editable Graphviz sources sit beside them. [Diagram sources](diagrams/)

# VGN VXE75 V2 English software

**Want to remap keys or use macros?** Install the [Windows desktop app](#windows-desktop-app). **Want to change lighting, polling rate or sleep settings?** Open the [offline browser version](#offline-browser-version).

## Windows desktop app

The full V-HUB installer is unsigned. ClamAV flagged it as `Win.Packed.Mikey-9859688-0`. The official Electron launcher produced the same alert, and the finding remains unresolved. [Scan details](docs/analysis.md)

1. **Open the installer.** Download `VGN-VHUB-4.0.10-English-x64.exe`, double-click it in Downloads, and follow the setup screens. The GitHub download is one file. [Download the Windows desktop app](https://media.githubusercontent.com/media/Manav-bin/VGN-VXE-English/38e41dc84acf913d5cf8d4bbebed658d085be2c4/downloads/VGN-VHUB-4.0.10-English-x64.exe)
2. **Open the installed app.** In the Windows Start menu, search for **VGN VHUB English**. If the shortcut is missing, paste `%LOCALAPPDATA%\Programs\VGN VHUB English\app\VGN VHUB.exe` into File Explorer’s address bar and press Enter.
3. **Map a key.** Connect the VXE75 V2 by USB in wired mode. In the app, select the keyboard and open **Remap Settings**. Click the physical key on the diagram, then choose its replacement. For example, select **Caps Lock** and assign **Esc**.

## Offline browser version

1. **Download and extract the ZIP.** In Downloads, right-click `VXE75-V2-Offline-English.zip` and choose **Extract All**. [Download the offline browser version](https://github.com/Manav-bin/VGN-VXE-English/raw/38e41dc84acf913d5cf8d4bbebed658d085be2c4/downloads/VXE75-V2-Offline-English.zip)
2. **Open the HTML file.** In the extracted folder, right-click `VXE75-V2-Offline-English.html` and choose **Open with → Microsoft Edge** or **Google Chrome**. Reopen this same file whenever you want to change settings.
3. **Connect and apply.** Use a USB cable in wired mode, or plug in the 2.4 GHz receiver and wake the keyboard. Click **Connect keyboard**, select the VXE75 V2 in the browser’s device list, and click **Connect**. Change a setting and click **Apply changes**. The page reads the values back from the keyboard.

<details>
<summary>Already downloaded VXE75-V2-Offline-English-Setup.exe?</summary>

That optional Windows installer adds a Start menu shortcut for the **browser version**. After setup, open **Start → VXE75 V2 Offline Settings**. It opens the same offline page. [Offline shortcut installer](https://github.com/Manav-bin/VGN-VXE-English/raw/38e41dc84acf913d5cf8d4bbebed658d085be2c4/downloads/VXE75-V2-Offline-English-Setup.exe)

</details>

![Offline keyboard settings in the simulated Chrome session](docs/offline-preview.png)

## Downloads and verification

The browser page blocks outbound connections. ClamAV found zero detections in the HTML and its optional installer. Six simulated-device tests passed. The full desktop app retains optional account, cloud and firmware services. Its installer passed under Wine, but its native window failed to open there. A physical VXE75 V2 has yet to be tested with either edition. [Test results and scan logs](evidence/)

[All release downloads](https://github.com/Manav-bin/VGN-VXE-English/releases/tag/v4.0.10-english.1) · [SHA-256 checksums](https://github.com/Manav-bin/VGN-VXE-English/raw/38e41dc84acf913d5cf8d4bbebed658d085be2c4/downloads/SHA256SUMS.txt) · [Recovered code and analysis ZIP](https://github.com/Manav-bin/VGN-VXE-English/raw/38e41dc84acf913d5cf8d4bbebed658d085be2c4/downloads/VGN-analysis-and-source.zip)

## Architecture

![Build paths from the signed VGN installer to the full English V-HUB and independent offline utility](docs/diagrams/build.svg)

[Architecture PDF](docs/architecture.pdf) · [Detailed architecture and hardware transaction](docs/architecture.md) · [Reverse-engineering walkthrough](docs/analysis.md) · [Build and test from a clean checkout](docs/build.md)

## Source and evidence

| Path | Contents |
|---|---|
| [offline](offline/) | Standalone release HTML, readable WebHID implementation, keyboard artwork and lighting-effect names |
| [recovered](recovered/) | The vendor’s shipped renderer bundles, preload, bootstrap and application manifest |
| [analysis](analysis/) | Source diff, English message catalog, original review and input hashes |
| [tools](tools/) | Verified input extraction, localization and ad removal, ASAR validation and installer packaging |
| [tests](tests/) | Chromium renderer tests and simulated keyboard transactions |
| [evidence](evidence/) | Scanner output, signature record, section hashes and test results |
| [docs/diagrams](docs/diagrams/) | Architecture figures in SVG with editable Graphviz sources |

VGN’s names, hardware, artwork and vendor software belong to their respective owners. The recovered bundles preserve the vendor’s shipped form. Original source for the precompiled main process and native modules was unavailable. [Official VGN software](https://vgnlab.com/pages/vgn-hub) · [Electron reference release](https://github.com/electron/electron/releases/tag/v37.10.3)

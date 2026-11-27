# VGN VXE75 V2 English software

This project contains two independent Windows options for the VGN VXE75 V2. Use the **offline keyboard settings** for lighting and basic settings. The **full V-HUB 4.0.10 English rebuild** retains the vendor’s custom key mapping, macros and firmware tools.

| | Offline keyboard settings | Full English V-HUB |
|---|---|---|
| Start | Extract the offline ZIP and open the HTML in desktop Edge or Chrome, or install the offline setup | Install the full Windows x64 executable |
| Hardware access | WebHID over USB cable or the 2.4 GHz receiver | Vendor application, WebHID and native hardware modules |
| Custom key mapping and macros | Outside this edition’s feature set | Included in the vendor UI |
| Network | Self-contained page with outbound connections blocked | Optional account, cloud and firmware services remain |
| Verification | Six simulated-device scenarios passed. ClamAV found zero detections in the HTML and its setup | Installation and English renderer checks passed. Native startup failed under Wine. ClamAV flagged the launcher |
| Hardware validation | Physical VXE75 V2 testing remains open | Physical VXE75 V2 testing remains open |

**Full installer detection.** ClamAV reported `Win.Packed.Mikey-9859688-0` for the full installer. The official Electron 37.10.3 launcher produced the same result. All executable launcher sections matched upstream. This comparison leaves the detection unresolved. Both installers are independent unsigned builds. [Detailed findings](docs/analysis.md) · [Scan logs](evidence/)

## Downloads and first use

**[Open the software release](https://github.com/Manav-bin/VGN-VXE-English/releases/tag/v4.0.10-english.1)**. The download links below point to verified files in this repository. Git LFS stores the full installer as one executable.

| Asset | Contents |
|---|---|
| [`VXE75-V2-Offline-English.zip`](https://github.com/Manav-bin/VGN-VXE-English/raw/38e41dc84acf913d5cf8d4bbebed658d085be2c4/downloads/VXE75-V2-Offline-English.zip) | Standalone local HTML, ready to extract and open |
| [`VXE75-V2-Offline-English-Setup.exe`](https://github.com/Manav-bin/VGN-VXE-English/raw/38e41dc84acf913d5cf8d4bbebed658d085be2c4/downloads/VXE75-V2-Offline-English-Setup.exe) | The same page and a Start menu shortcut |
| [`VGN-VHUB-4.0.10-English-x64.exe`](https://media.githubusercontent.com/media/Manav-bin/VGN-VXE-English/38e41dc84acf913d5cf8d4bbebed658d085be2c4/downloads/VGN-VHUB-4.0.10-English-x64.exe) | Single-file full desktop installer with **Remap Settings** |
| [`VGN-analysis-and-source.zip`](https://github.com/Manav-bin/VGN-VXE-English/raw/38e41dc84acf913d5cf8d4bbebed658d085be2c4/downloads/VGN-analysis-and-source.zip) | Original analysis snapshot, recovered JavaScript, patches, checksums and QA evidence |
| [`SHA256SUMS.txt`](https://github.com/Manav-bin/VGN-VXE-English/raw/38e41dc84acf913d5cf8d4bbebed658d085be2c4/downloads/SHA256SUMS.txt) | SHA-256 digests for the software downloads |

For offline settings, connect the keyboard by USB cable in wired mode or wake it on its 2.4 GHz receiver. Open the extracted HTML in desktop Edge or Chrome. Select **Connect keyboard**, make a change and choose **Apply changes**. It reads the device again to verify the edited values. A fresh read is available with **Read again**.

For custom mapping, install the full English app, connect the keyboard over USB, select the VXE75 V2 and open **Remap Settings**. Select the physical key on the diagram and choose or drag its replacement. For example, select **Caps Lock** and assign **Esc**. These steps follow the recovered interface. Testing a saved mapping on a physical keyboard remains open.

![Offline keyboard settings in the simulated Chrome session](docs/offline-preview.png)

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

# How the installer was analyzed and rebuilt

## 1. Identify the exact input

The supplied SHA-256 was `c1a92b30690292a9be719e57c8e84d2476c20660346a70b4c2fa07b76d09bd91`. The installer inside VGN’s international 4.0.10 distribution matched it byte for byte at 147,203,096 bytes. The Authenticode signature named Fuzhou Geek Yanxuan Technology Co., Ltd. The signature and timestamp verified against their trust chains with revocation lists. That establishes the identity of the analyzed release. It does not establish how every component behaves. [VGN software page](https://vgnlab.com/pages/vgn-hub) · [4.0.10 distribution](https://drive.google.com/file/d/1nashAzs6LGLSzA_Mq4YXyPqWug7_ShC9/view) · [Signature verification](../evidence/signature-check.txt)

## 2. Recover the parts that can be inspected

7-Zip extracted the NSIS member `$PLUGINSDIR/app-64.7z`. Opening that archive exposed the Windows application layout. Reading the Electron ASAR header yielded the file tree, byte ranges and integrity metadata. Nineteen renderer JavaScript bundles, the preload, the bootstrap, the HTML and the application manifest were recovered directly. The main process included 266,416 bytes of V8 cached bytecode in `dist/main/index.jsc`. Dependencies also included native modules. The full build retained those components for compatibility. Their original source was unavailable. [Recovered tree](../recovered/) · [Source snapshot](../analysis/READ-ME.txt)

## 3. Trace the ads and update paths

In `index-seCjVZ2a.js`, `getBanner` issued `POST /api/adv/images`. The cloud HTTP interceptor selected `dcloud.vgnclub.com` and attached an authorization header when a cached access token existed. The home screen invoked the API on startup. The connected-device page passed VID and PID. Those fields identify a device family; the recovered call site did not establish transmission of a unique keyboard serial number.

The patch removed both requests, banner rendering, remembered ad IDs, click-throughs and a remotely loaded QQ promotion. It also removed automatic application-version checks, the updater feed and elevation helper. A local EventEmitter implements the update-status interface expected by the main process. This prevents a stock application update from replacing the modified files. Device firmware, optional user accounts and cloud presets remain distinct functional paths. [Original request and renderer](../recovered/dist/renderer/assets/index-seCjVZ2a.js) · [Six-file diff](../analysis/desktop.patch) · [Transformation](../tools/rebuild.py)

## 4. Localize and rebuild

The vendor already shipped an English catalog. The rebuild defaults a fresh profile to English, gives the tray the same default, requests Chromium `en-US`, declares `lang="en"` in the HTML and corrects several visible strings. It uses a separate profile to avoid inheriting a previous Chinese-language preference. The archived catalog has 1,732 entries with no Han characters. Prompts in opaque native code or hardware-only screens may still use another language.

The rebuild substitutes matching runtime files from the verified Electron 37.10.3 x64 release, retains the vendor-only hardware files, recalculates ASAR offsets and integrity blocks and packages a per-user English installer. The resulting ASAR contained 2,680 packed and 450 unpacked files. Its SHA-256 is `cd2743901fae622c00abc98ab6f54ff1e3c4e2adc7933cabab38cbdb6ad4e00a`. [English catalog](../analysis/english-catalog.json) · [ASAR build record](../evidence/build-record.json) · [Integrity check](../tools/check_asar.py)

## 5. Build the independent offline edition

The keyboard renderer exposed the VXE75 V2’s settings format through `WsServe.getFunctionalInformation` and `setFunctionalInformation`. The offline page implements that small protocol in readable JavaScript using browser WebHID. It embeds the image and local UI, requests a device on a button click, validates the model and uses explicit writes with readback. Its installer copies the same HTML. The full Electron runtime, native modules and optional online features are absent from this edition. [Protocol details](architecture.md) · [Implementation](../offline/keyboard.js)

## 6. Investigate the scanner detection

ClamAV 1.4.6 used 3,628,228 signatures. Scanning the original installer, loose files and expanded application found the same alert on the installer and launcher. An independently downloaded Electron 37.10.3 Windows x64 launcher produced the same signature. The upstream ZIP SHA-256 agreed with the GitHub release digest and published checksums. Thirteen of fourteen launcher PE sections matched byte for byte, including every executable section. The differing section was `.rsrc`. This comparison excludes PE headers and signature data.

| Item | Recorded result |
|---|---|
| Original VGN installer and launcher | `Win.Packed.Mikey-9859688-0` |
| Upstream Electron launcher | Same detection |
| Final English full installer | Same detection |
| Offline HTML and its installer | Zero detections |

A false positive is plausible. The shared detection cannot clear the full build of malware, and static analysis cannot prove the absence of all tracking in opaque code. [Section hashes](../evidence/launcher-pe-sections.csv) · [Original scan](../evidence/av-original.log) · [Upstream scan](../evidence/av-stock.log) · [Full build scan](../evidence/av-full-final.log) · [Offline scan](../evidence/av-keyboard-final.log)

## 7. Verify what the tests can observe

| Test | Result | Scope |
|---|---|---|
| Full installer under network-isolated Wine | All 492 installed application files matched by hash | Installer and staged payload |
| Full app launch under Wine | Native window failed, Win32 error 1400 | Successful native Windows launch remains unverified |
| Chromium renderer with mocked Electron IPC and Chinese OS locale | English home, Settings and tray. Zero outbound requests observed on those screens | Native backend, physical device screens and optional online flows were outside this test |
| Offline page in Chromium, simulated wired keyboard and receiver | Read, edit and write/readback passed. Six scenarios, zero outbound requests | Includes wrong model, wrong interface, interrupted write and unknown value preservation |
| Physical VXE75 V2, Windows key remapping and firmware | No physical test available | No claim about on-device persistence, actual remapping or flashing |

[Installation check](../evidence/full-install-check.txt) · [Wine native launch](../evidence/wine-full-launch.log) · [Renderer results](../evidence/renderer-test.json) · [Offline results](../evidence/keyboard-test.json)

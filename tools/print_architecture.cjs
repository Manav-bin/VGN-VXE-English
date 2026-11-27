const { chromium } = require('playwright-core');
const fs = require('node:fs/promises');
const path = require('node:path');

const docs = path.join(__dirname, '../docs');
const pages = [
  {
    figure: 'build',
    title: 'From the signed installer to two English editions',
    lead: 'VGN VXE75 V2  ·  V-HUB 4.0.10  ·  Build architecture',
    body: 'The input is the 147,203,096-byte installer whose SHA-256 matched the supplied copy. The signed vendor package contains a 7-Zip payload and an Electron archive. The full build keeps the hardware stack and localizes the vendor interface. The offline utility uses the recovered keyboard settings protocol and embeds all of its assets.',
    foot: 'Reproduced from a clean checkout: identical standalone HTML and identical rebuilt ASAR. The unsigned NSIS executable can vary between builds.'
  },
  {
    figure: 'runtime',
    title: 'What can access the keyboard or the network',
    lead: 'VGN VXE75 V2  ·  V-HUB 4.0.10  ·  Runtime architecture',
    body: 'The full application retains remapping, macros, native device support and optional vendor services. The preload bridge and cached main process participate in desktop operations. The advertising requests and application updater were removed. The offline page requests one HID device and blocks outbound connections through its content security policy.',
    foot: 'ClamAV found zero detections in the offline HTML and its installer. The full installer and the upstream Electron launcher both triggered Win.Packed.Mikey-9859688-0. The full detection remains unresolved.'
  },
  {
    figure: 'settings',
    title: 'How a settings change reaches the VXE75 V2',
    lead: 'VGN VXE75 V2  ·  Offline edition  ·  Hardware transaction',
    body: 'The wired and receiver USB IDs are shared with other keyboards. The page also checks the product name and HID descriptors. It uses report 4 and two 24-byte settings pages. Command 5 reads a page and command 6 writes one. Reading both pages before a write preserves unrelated settings.',
    foot: 'Six simulated-device tests passed. The two writes are separate operations. An interrupted write can leave the first page applied. Actual keyboard behavior and persistence after reconnect remain unverified.'
  }
];

async function main() {
  const sections = [];
  for (const item of pages) {
    const raw = await fs.readFile(path.join(docs, 'diagrams', item.figure + '.svg'), 'utf8');
    const svg = raw.slice(raw.indexOf('<svg'));
    sections.push('<section><header><p>' + item.lead + '</p><h1>' + item.title + '</h1></header>' +
      '<p>' + item.body + '</p><figure>' + svg + '</figure><footer>' + item.foot + '</footer></section>');
  }
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM || '/usr/bin/chromium' });
  try {
    const page = await browser.newPage();
    await page.setContent('<!doctype html><html lang="en"><meta charset="utf-8"><title>VGN VXE75 V2 architecture</title><style>' +
      '@page{size:A4 landscape;margin:10mm 14mm}*{box-sizing:border-box}body{margin:0;color:#19343a;font:10.5pt/1.4 Arial,sans-serif}' +
      'section{height:185mm;display:flex;flex-direction:column;page-break-after:always}section:last-child{page-break-after:auto}' +
      'header p{color:#47635e;font-size:9pt;margin:0}h1{font-size:22pt;line-height:1.1;margin:1.5mm 0}' +
      'p{margin:2mm 0;max-width:255mm}figure{width:100%;flex:1;min-height:0;margin:2mm 0;text-align:center}' +
      'svg{width:100%;height:100%}footer{font-size:9pt;border-top:1px solid #b8c7c2;padding-top:2mm}</style>' +
      sections.join('') + '</html>');
    await page.pdf({ path: path.join(docs,'architecture.pdf'), preferCSSPageSize: true, printBackground: true });
  } finally {
    await browser.close();
  }
}
main().catch(error => { console.error(error); process.exitCode = 1; });

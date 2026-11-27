'use strict';

const vendor = 12815;
const cable = 20565;
const receiver = 20616;
const report = 4;
const pageSize = 24;
const byId = id => document.getElementById(id);
const pause = ms => new Promise(resolve => setTimeout(resolve, ms));
const controls = [...document.querySelectorAll('[data-offset]')];
let selected = null;
let baseline = null;
let busy = false;
let cancelExchange = null;

function message(value) {
  byId('status').textContent = value;
}
function modelMatches(device) {
  const name = device.productName.trim().replace(/^(?:(?:RDR|Telink)\s+)+/i, '');
  return device.vendorId === vendor && [cable, receiver].includes(device.productId) &&
    /^(?:VGN\s+)?VXE75\s+V2(?:\s+2\.4G(?:\s+Dongle)?)?$/i.test(name);
}
function hasControlReport(collections) {
  return collections.some(c =>
    (c.inputReports.some(r => r.reportId === report) && c.outputReports.some(r => r.reportId === report)) ||
    hasControlReport(c.children || []));
}
function changed() {
  const edits = new Map();
  if (!baseline) return edits;
  for (const field of controls) {
    const offset = Number(field.dataset.offset);
    if (!field.value || field.value.startsWith('unknown')) continue;
    let values;
    if (field.type === 'color') {
      values = field.value.slice(1).match(/../g).map(hex => parseInt(hex, 16));
    } else if (field.dataset.width === '2') {
      const seconds = Number(field.value);
      values = [seconds & 255, seconds >> 8];
    } else {
      values = [Number(field.value)];
    }
    if (values.some((v, i) => v !== baseline[offset + i])) {
      values.forEach((v, i) => edits.set(offset + i, v));
    }
  }
  // V-HUB switches to single-color mode when the user selects an RGB color.
  if ([6, 7, 8].some(n => edits.has(n))) edits.set(5, 0);
  return edits;
}
function enable() {
  byId('connect').disabled = busy || !navigator.hid;
  byId('reload').disabled = busy || !selected;
  byId('controls').disabled = busy || !baseline;
  byId('apply').disabled = busy || changed().size === 0;
}
function display(bytes) {
  baseline = bytes;
  for (const field of controls) {
    const n = Number(field.dataset.offset);
    if (field.type === 'color') {
      field.value = '#' + [...bytes.slice(n, n + 3)].map(x => x.toString(16).padStart(2, '0')).join('');
    } else {
      field.querySelector('[data-unknown]')?.remove();
      const v = field.dataset.width === '2' ? bytes[n] | (bytes[n + 1] << 8) : bytes[n];
      if (![...field.options].some(opt => opt.value === String(v))) {
        const option = new Option('Current device value (' + v + ')', 'unknown' + v);
        option.dataset.unknown = '';
        field.add(option);
        field.value = option.value;
      } else {
        field.value = String(v);
      }
    }
  }
  enable();
}
function readPage(device, offset) {
  return new Promise((resolve, reject) => {
    let done = false;
    function finish(error, value) {
      if (done) return;
      done = true;
      clearTimeout(timer);
      device.removeEventListener('inputreport', input);
      if (cancelExchange === cancel) cancelExchange = null;
      if (error) reject(error); else resolve(value);
    }
    function cancel() { finish(new Error('Keyboard disconnected.')); }
    function input(event) {
      if (event.reportId !== report || event.data.byteLength < 7 + pageSize) return;
      const bytes = new Uint8Array(event.data.buffer, event.data.byteOffset, event.data.byteLength);
      if (bytes[2] === 5 && bytes[3] === pageSize && bytes[4] === offset && bytes[5] === 0) {
        finish(null, bytes.slice(7, 7 + pageSize));
      }
    }
    const timer = setTimeout(() => finish(new Error('No matching settings reply. Wake the keyboard and click Read again.')), 2000);
    cancelExchange = cancel;
    device.addEventListener('inputreport', input);
    device.sendReport(report, Uint8Array.of(0, 0, 5, pageSize, offset, 0, 0))
      .catch(error => finish(error));
  });
}
async function readSettings(device) {
  const bytes = new Uint8Array(pageSize * 2);
  bytes.set(await readPage(device, 0));
  await pause(55);
  if (selected !== device) throw new Error('Keyboard disconnected.');
  bytes.set(await readPage(device, pageSize), pageSize);
  return bytes;
}
async function connect() {
  const chosen = await navigator.hid.requestDevice({ filters: [
    { vendorId: vendor, productId: cable }, { vendorId: vendor, productId: receiver }
  ] });
  if (!chosen.length) return;
  const device = chosen.find(d => modelMatches(d) && hasControlReport(d.collections));
  if (!device) throw new Error('Select the VXE75 V2 keyboard or its 2.4 GHz receiver. Other models share these USB IDs.');
  if (!device.opened) await device.open();
  if (selected && selected !== device && selected.opened) await selected.close();
  selected = device;
  baseline = null;
  byId('connection').textContent = device.productId === cable ? 'USB cable' : '2.4 GHz receiver';
  message('Reading keyboard settings…');
  display(await readSettings(device));
  message('Settings read from the keyboard.');
}
async function reload() {
  display(await readSettings(selected));
  message('Settings read from the keyboard.');
}
async function apply() {
  const edits = changed();
  if (!edits.size) return;
  const device = selected;
  const bytes = await readSettings(device);
  for (const [offset, value] of edits) bytes[offset] = value;
  let writeStarted = false;
  try {
    for (const offset of [0, pageSize]) {
      if (selected !== device) throw new Error('Keyboard disconnected.');
      const packet = new Uint8Array(7 + pageSize);
      packet.set([0, 0, 6, pageSize, offset, 0, 0]);
      packet.set(bytes.slice(offset, offset + pageSize), 7);
      writeStarted = true;
      await device.sendReport(report, packet);
      await pause(80);
    }
    const actual = await readSettings(device);
    display(actual);
    if ([...edits].some(([offset, value]) => actual[offset] !== value)) {
      message('The keyboard returned different values. Its reported settings are shown.');
      return;
    }
    message('Changes saved and verified on the keyboard.');
  } catch (error) {
    baseline = null;
    throw new Error((writeStarted ? 'A write was interrupted. Read the settings again before editing. ' : '') + error.message);
  }
}
async function run(action) {
  if (busy) return;
  busy = true;
  enable();
  try { await action(); }
  catch (error) {
    if (error.name !== 'NotFoundError') message(error.message || String(error));
  } finally { busy = false; enable(); }
}
byId('connect').addEventListener('click', () => run(connect));
byId('reload').addEventListener('click', () => run(reload));
byId('apply').addEventListener('click', () => run(apply));
byId('controls').addEventListener('input', enable);
if (navigator.hid) {
  navigator.hid.addEventListener('disconnect', ({ device }) => {
    if (device !== selected) return;
    selected = baseline = null;
    if (cancelExchange) cancelExchange();
    byId('connection').textContent = 'Disconnected';
    message('Keyboard disconnected.');
    enable();
  });
} else {
  message('Open this file in desktop Microsoft Edge or Google Chrome to use USB device access.');
}
enable();

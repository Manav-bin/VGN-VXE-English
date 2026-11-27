const { chromium } = require('playwright-core');
const assert = require('node:assert/strict');
const path = require('node:path');
const fs = require('node:fs/promises');

(async () => {
  await fs.mkdir(path.join(__dirname, '../build'), { recursive: true });
  const browser = await chromium.launch({ executablePath:process.env.CHROMIUM || '/usr/bin/chromium',
    args:['--disable-background-networking', '--no-first-run'] });
  const results = [];
  const file = 'https://vxe75-test.invalid/Keyboard.html';
  const documentBytes = await fs.readFile(path.join(__dirname,'../offline/VXE75-V2-Offline-English.html'));
  const serveDocument = async page => page.route('**/*', async route => {
    if (route.request().url() === file) await route.fulfill({ contentType:'text/html; charset=utf-8',body:documentBytes });
    else await route.abort();
  });
  try {
    for (const type of ['cable','receiver','different-model','missing-interface','write-failure','unknown-value']) {
      const context = await browser.newContext({ locale:'zh-CN' });
      const page = await context.newPage(), contacts = [], errors = [];
      await serveDocument(page);
      page.on('request', req => { if (req.url()!==file && /^https?:|^wss?:/i.test(req.url())) contacts.push(req.url()); });
      page.on('pageerror', e => errors.push(String(e)));
      await page.addInitScript(type => {
        const snapshot = Array.from({length:48}, (_,i) => (i*13+3)%256);
        for (const [i,x] of [[1,6],[2,2],[3,1],[4,0],[5,1],[13,60],[14,0],[19,0],[20,1],[21,0],[22,1],[27,0],[28,0]]) snapshot[i]=x;
        if (type === 'unknown-value') snapshot[22]=91;
        const bytes = Uint8Array.from(snapshot), log=[];
        const dev = new EventTarget();
        Object.assign(dev, {vendorId:12815, productId:type==='receiver'?20616:20565,
          productName:type==='different-model'?'VGN N75 PRO':type==='receiver'?'Telink VGN VXE75 V2 2.4G Dongle':'VGN VXE75 V2',
          opened:false, collections:[{inputReports:[{reportId:4}],outputReports:[{reportId:type==='missing-interface'?2:4}],children:[]}],
          async open(){ this.opened=true; }, async close(){ this.opened=false; },
          async sendReport(id,data) {
            if (!this.opened) throw Error('closed');
            if(id!==4 || ![5,6].includes(data[2]) || data[3]!==24 || ![0,24].includes(data[4])) throw Error('bad command');
            log.push(Array.from(data));
            if(data[2]===6) {
              if (type==='write-failure' && data[4]===24) throw Error('Mock link lost');
              if (data.length!==31) throw Error('bad write size');
              bytes.set(data.slice(7),data[4]);return;
            }
            if (data.length!==7) throw Error('bad read size');
            const buffer = new Uint8Array(40), payload = buffer.subarray(3,34);
            payload.set(data);payload.set(bytes.slice(data[4],data[4]+24),7);
            const response = new Event('inputreport');
            Object.assign(response,{reportId:4,data:new DataView(buffer.buffer,3,31)});
            setTimeout(()=>this.dispatchEvent(response),2);
          }
        });
        const hid=new EventTarget();
        hid.requestDevice=async ({filters}) => {
          if(filters.length!==2 || !filters.every(f=>f.vendorId===12815)) throw Error('bad filter');
          return [dev];
        };
        Object.defineProperty(navigator,'hid',{value:hid,configurable:true});
        window.usbFixture = {snapshot:()=>[...bytes], original:snapshot, log,
          changeUnrelated:()=>{bytes[42]=237;}, disconnect:()=>{const e=new Event('disconnect');Object.assign(e,{device:dev});hid.dispatchEvent(e);} };
      }, type);
      await page.goto(file);
      assert(await page.evaluate(()=>window.isSecureContext));
      assert.equal(await page.getAttribute('html','lang'),'en');
      await page.getByRole('button',{name:'Connect keyboard'}).click();
      if(['different-model','missing-interface'].includes(type)) {
        await page.getByText('Other models share these USB IDs.',{exact:false}).waitFor();
        assert.equal(await page.getByLabel('Polling rate').isDisabled(),true);
        assert.equal(await page.evaluate(()=>usbFixture.log.length),0);
      } else {
        await page.getByText('Settings read from the keyboard.').waitFor();
        assert.equal(await page.locator('#apply').isDisabled(),true);
        assert((await page.evaluate(()=>usbFixture.log)).every(x=>x[2]===5));
        await page.getByLabel('Windows key lock').selectOption('1');
        if (type === 'cable') {
          await page.getByLabel('Effect',{exact:true}).selectOption('8');
          await page.getByLabel('Effect color').fill('#123456');
          await page.getByLabel('Polling rate').selectOption('0');
          await page.getByLabel('Sleep after').selectOption('1800');
          await page.getByLabel('Operating system').selectOption('1');
        }
        await page.evaluate(()=>usbFixture.changeUnrelated());
        await page.getByRole('button',{name:'Apply changes'}).click();
        if (type==='write-failure') {
          await page.getByText('A write was interrupted.',{exact:false}).waitFor();
          assert(await page.getByLabel('Polling rate').isDisabled());
          await page.getByRole('button',{name:'Read again'}).click();
          await page.getByText('Settings read from the keyboard.').waitFor();
        } else {
          await page.getByText('Changes saved and verified on the keyboard.').waitFor();
          const fixture=await page.evaluate(()=>({actual:usbFixture.snapshot(),original:usbFixture.original,log:usbFixture.log}));
          const expected=fixture.original.slice();expected[21]=1;expected[42]=237;
          if (type === 'cable') {
            for (const [i,v] of [[1,8],[5,0],[6,18],[7,52],[8,86],[13,8],[14,7],[22,0],[27,1]]) expected[i]=v;
          }
          assert.deepEqual(fixture.actual,expected);
          assert.deepEqual(fixture.log.filter(d=>d[2]===6).map(d=>d[4]),[0,24]);
          if (type==='unknown-value') assert.equal(await page.getByLabel('Polling rate').inputValue(),'unknown91');
        }
        await page.evaluate(()=>usbFixture.disconnect());
        assert(await page.getByLabel('Polling rate').isDisabled());
      }
      assert.deepEqual(errors,[]);assert.deepEqual(contacts,[]);
      results.push({scenario:type,passed:true,externalRequests:contacts.length});
      await context.close();
    }
    const page = await browser.newPage();
    await serveDocument(page);
    await page.goto(file);
    const native = await page.evaluate(()=>({secure:window.isSecureContext,webHID:'hid' in navigator}));
    await page.screenshot({path:path.join(__dirname,'../build/keyboard-preview.png')});
    console.log(JSON.stringify({native,results},null,2));
    assert(native.secure && native.webHID);
    await fs.writeFile(path.join(__dirname,'../build/keyboard-test.json'),JSON.stringify({native,results},null,2));
  } finally { await browser.close(); }
})().catch(e=>{ console.error(e);process.exitCode=1; });

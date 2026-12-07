// Square 1080x1080 picture-message (MMS) images: the hero art on top, prices + deadline below.
// Run make-images.js first (uses its eoy26-N-art.jpg). Usage: node marketing/end-of-year-2026/src/make-mms.js
// Output: public/img/email/eoy26-{1,2,3}-mms.jpg (picture texts) and eoy26-{1,2,3}-flyer.jpg (all-in-one email image)
const { chromium } = require('playwright');
const path = require('path');
const IMG = path.resolve(__dirname, '../../../public/img/email');
const PRICES = [['Studio', 80], ['1 Bed', 90], ['2 Bed', 120], ['4 Bed', 150]];
const themes = [
  { strip: '#3c4838', stripText: '#faf8f4', stripTag: '#e2b24f', bg: '#262f24', card: '#3c4838', label: '#c9dbc1', price: '#faf8f4', btn: '#e2b24f', btnText: '#262f24', note: '#c9dbc1', tag: 'END-OF-YEAR PRICING · ENDS DEC 31' },
  { strip: '#3c4838', stripText: '#faf8f4', stripTag: '#e2b24f', bg: '#f1ece3', card: '#ffffff', label: '#66705f', price: '#3c4838', btn: '#3c4838', btnText: '#faf8f4', note: '#66705f', tag: 'MOVE-OUT PRICING · ENDS DEC 31' },
  { strip: '#262f24', stripText: '#faf8f4', stripTag: '#e2b24f', bg: '#4c5c47', card: '#faf8f4', label: '#66705f', price: '#3c4838', btn: '#e2b24f', btnText: '#262f24', note: '#eef2ea', tagC: '#e2b24f', tag: 'HOLIDAY PRICING · ENDS DEC 31' },
];
const page = (t, n, btn) => `<html><head><link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@600;700;800&display=block" rel="stylesheet">
<style>*{box-sizing:border-box}body{margin:0;width:1080px;height:1080px;background:${t.bg};font-family:Montserrat,Inter,sans-serif;overflow:hidden}
.hero{width:1080px;height:540px;display:block}.p{padding:34px 50px 0}
.tag{font-size:26px;font-weight:800;letter-spacing:6px;color:${t.tagC || t.label};text-align:center;margin-bottom:22px}
.g{display:flex;gap:18px}.c{flex:1;background:${t.card};border-radius:22px;padding:24px 0 22px;text-align:center}
.l{font-size:26px;font-weight:700;color:${t.label};text-transform:uppercase;letter-spacing:2px}.v{font-size:68px;font-weight:800;color:${t.price};line-height:1.1}
.b{margin:28px auto 0;width:max-content;background:${t.btn};color:${t.btnText};font-weight:800;font-size:34px;padding:22px 48px;border-radius:999px}
.n{text-align:center;color:${t.note};font-weight:600;font-size:25px;margin-top:16px}
.s{position:absolute;left:0;bottom:0;width:1080px;height:112px;background:${t.strip};display:flex;flex-direction:column;justify-content:center;align-items:center;gap:6px}
.s1{color:${t.stripTag};font-weight:800;font-size:22px;letter-spacing:5px}.s2{color:${t.stripText};font-weight:600;font-size:25px}</style></head><body>
<img class="hero" src="file://${IMG}/eoy26-${n}-art.jpg"><div class="p"><div class="tag">${t.tag}</div>
<div class="g">${PRICES.map(([k, v]) => `<div class="c"><div class="l">${k}</div><div class="v">$${v}</div></div>`).join('')}</div>
<div class="b">${btn}</div><div class="n">apluscleaningsolution.com &nbsp;·&nbsp; info@apluscleaningsolution.com</div></div>
<div class="s"><div class="s1">PROUD PARTNERS OF TERRAZUL</div><div class="s2">Professional cleaning services, available exclusively at Terrazul</div></div></body></html>`;
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1080, height: 1080 } });
  for (const [i, t] of themes.entries()) {
    // -mms: for picture texts (button points to the link in the message)
    // -flyer: all-in-one email image (insert in any email, then link the whole image to the booking page)
    for (const [suffix, btn] of [['mms', 'Book Now: tap the link below &darr;'], ['flyer', 'Book Now &rarr;']]) {
      await p.goto(`file://${IMG}/`);
      await p.setContent(page(t, i + 1, btn));
      await p.evaluate(() => document.fonts.ready);
      await p.waitForTimeout(400);
      await p.screenshot({ path: `${IMG}/eoy26-${i + 1}-${suffix}.jpg`, type: 'jpeg', quality: 85 });
    }
  }
  await b.close();
  console.log('done');
})();

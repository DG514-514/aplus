// Renders the three hero images for the End-of-Year 2026 blast.
// Usage: node marketing/end-of-year-2026/src/make-images.js
// Output: public/img/email/eoy26-{1,2,3}.jpg (1200x750 email banner, shown at 600px wide = retina-sharp)
//         public/img/email/eoy26-{1,2,3}-art.jpg (1200x600 art only, used by make-mms.js)
const { chromium } = require('playwright');
const path = require('path');
const OUT = path.resolve(__dirname, '../../../public/img/email');

const C = { forest: '#3c4838', deep: '#262f24', sage: '#809678', mint: '#c9dbc1', sand: '#f1ece3', cream: '#faf8f4', gold: '#e2b24f', rose: '#e8a598', ink: '#2c3529' };
let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const sparkle = (x, y, r, fill) => `<path d="M${x} ${y - r} Q${x} ${y} ${x + r} ${y} Q${x} ${y} ${x} ${y + r} Q${x} ${y} ${x - r} ${y} Q${x} ${y} ${x} ${y - r}Z" fill="${fill}"/>`;
const font = `font-family="Montserrat, Inter, sans-serif"`;

// ---------- 1. FRESH START 2027 (night + confetti + spray bottle) ----------
function img1() {
  let confetti = '';
  const cols = [C.gold, C.mint, C.rose, C.cream, C.sage];
  for (let i = 0; i < 70; i++) {
    const x = rnd() * 1200, y = rnd() * 600, c = cols[i % 5], rot = rnd() * 180;
    if (x > 60 && x < 640 && y > 150 && y < 470) continue; // keep headline area clear
    confetti += i % 3 ? `<rect x="${x}" y="${y}" width="${8 + rnd() * 10}" height="${4 + rnd() * 4}" rx="2" fill="${c}" opacity=".9" transform="rotate(${rot} ${x} ${y})"/>`
                      : `<circle cx="${x}" cy="${y}" r="${3 + rnd() * 4}" fill="${c}" opacity=".85"/>`;
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="600">
  <defs><radialGradient id="g" cx="72%" cy="50%" r="70%"><stop offset="0" stop-color="#5a6b53"/><stop offset="1" stop-color="${C.deep}"/></radialGradient>
  <linearGradient id="b" x1="0" x2="1"><stop offset="0" stop-color="#f4f8f1"/><stop offset="1" stop-color="${C.mint}"/></linearGradient></defs>
  <rect width="1200" height="600" fill="url(#g)"/>
  <text x="1150" y="560" text-anchor="end" ${font} font-weight="800" font-size="300" fill="#ffffff" opacity=".05">2027</text>
  ${confetti}
  <text x="80" y="200" ${font} font-weight="700" font-size="26" letter-spacing="8" fill="${C.gold}">END-OF-YEAR SPECIAL</text>
  <text x="76" y="300" ${font} font-weight="800" font-size="96" fill="${C.cream}">Fresh Start</text>
  <text x="80" y="380" ${font} font-weight="800" font-size="64" fill="${C.mint}">for 2027.</text>
  <rect x="80" y="420" width="120" height="6" rx="3" fill="${C.gold}"/>
  <!-- spray bottle -->
  <g transform="translate(830 120)">
    <ellipse cx="90" cy="400" rx="140" ry="18" fill="#000" opacity=".25"/>
    <path d="M40 150 Q40 120 70 115 L130 115 Q160 120 160 150 L170 380 Q170 400 150 400 L50 400 Q30 400 30 380Z" fill="url(#b)"/>
    <rect x="45" y="220" width="110" height="110" rx="14" fill="${C.forest}"/>
    <text x="100" y="292" text-anchor="middle" ${font} font-weight="800" font-size="56" fill="${C.cream}">A+</text>
    <rect x="70" y="80" width="60" height="38" rx="6" fill="${C.forest}"/>
    <path d="M60 30 L160 30 Q175 30 175 45 L175 60 Q175 80 150 80 L60 80Z" fill="${C.sage}"/>
    <rect x="-10" y="38" width="72" height="20" rx="6" fill="${C.sage}"/>
    <path d="M150 80 L140 150 L125 150 L132 80Z" fill="${C.forest}"/>
    <g opacity=".9">${[[-40, 30, 6], [-70, 10, 4], [-75, 55, 5], [-105, 30, 3], [-110, 70, 3], [-100, -5, 3]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${C.mint}"/>`).join('')}</g>
  </g>
  ${sparkle(800, 150, 34, C.gold)}${sparkle(1080, 210, 22, C.cream)}${sparkle(760, 420, 18, C.mint)}${sparkle(1110, 430, 28, C.gold)}
</svg>`;
}

// ---------- 2. SEMESTER'S DONE (clean dorm room + deposit badge) ----------
function img2() {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="600">
  <rect width="1200" height="600" fill="${C.sand}"/>
  <rect x="600" y="0" width="600" height="470" fill="#e8e1d4"/>
  <rect x="0" y="470" width="1200" height="130" fill="#d9cdb8"/>
  ${[...Array(12)].map((_, i) => `<line x1="${i * 110}" y1="470" x2="${i * 110 - 60}" y2="600" stroke="#cbbda5" stroke-width="3"/>`).join('')}
  <!-- window with snow -->
  <rect x="860" y="60" width="240" height="200" rx="10" fill="${C.forest}"/>
  <rect x="874" y="74" width="212" height="172" rx="4" fill="#cfe0ea"/>
  <path d="M874 210 Q930 190 980 205 Q1040 220 1086 200 L1086 246 L874 246Z" fill="#fff"/>
  <line x1="980" y1="74" x2="980" y2="246" stroke="${C.forest}" stroke-width="8"/>
  ${[[900, 100], [950, 140], [1020, 110], [1060, 150], [930, 180], [1040, 185]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4" fill="#fff"/>`).join('')}
  <!-- bed -->
  <rect x="640" y="330" width="420" height="120" rx="14" fill="${C.forest}"/>
  <rect x="650" y="300" width="400" height="60" rx="16" fill="${C.cream}"/>
  <rect x="660" y="282" width="110" height="46" rx="18" fill="#fff"/>
  <path d="M790 300 L1050 300 Q1060 300 1060 312 L1060 368 L790 368Z" fill="${C.sage}"/>
  <rect x="650" y="450" width="18" height="30" fill="${C.deep}"/><rect x="1032" y="450" width="18" height="30" fill="${C.deep}"/>
  <!-- boxes -->
  <rect x="1080" y="380" width="100" height="90" fill="#c99b62"/><rect x="1080" y="380" width="100" height="16" fill="#b8874f"/>
  <rect x="1095" y="315" width="76" height="65" fill="#d6aa72"/><line x1="1133" y1="315" x2="1133" y2="380" stroke="#b8874f" stroke-width="4"/>
  <!-- sparkles -->
  ${sparkle(700, 240, 22, C.gold)}${sparkle(820, 260, 14, C.sage)}${sparkle(1000, 290, 16, C.gold)}
  <!-- headline -->
  <text x="70" y="140" ${font} font-weight="700" font-size="24" letter-spacing="7" fill="${C.sage}">SEMESTER’S DONE</text>
  <text x="66" y="225" ${font} font-weight="800" font-size="74" fill="${C.forest}">Leave the</text>
  <text x="66" y="305" ${font} font-weight="800" font-size="74" fill="${C.forest}">mess to us.</text>
  <!-- badge -->
  <g transform="translate(160 430)">
    <circle r="88" fill="${C.forest}"/><circle r="76" fill="none" stroke="${C.gold}" stroke-width="3" stroke-dasharray="6 6"/>
    <path d="M-30 -18 L-8 6 L32 -36" fill="none" stroke="${C.gold}" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>
    <text y="38" text-anchor="middle" ${font} font-weight="800" font-size="17" fill="${C.cream}">DEPOSIT</text>
    <text y="58" text-anchor="middle" ${font} font-weight="800" font-size="17" fill="${C.cream}">READY</text>
  </g>
  <text x="290" y="425" ${font} font-weight="800" font-size="40" fill="${C.ink}">from $80</text>
  <text x="290" y="465" ${font} font-weight="600" font-size="22" fill="#66705f">Studios to 4-bedrooms</text>
</svg>`;
}

// ---------- 3. THE GIFT OF CLEAN (holiday gift box + snow) ----------
function img3() {
  let snow = '';
  for (let i = 0; i < 90; i++) { const x = rnd() * 1200, y = rnd() * 600; snow += `<circle cx="${x}" cy="${y}" r="${1.5 + rnd() * 4}" fill="#fff" opacity="${0.35 + rnd() * 0.5}"/>`; }
  const flake = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".8">${[0, 60, 120].map(a => `<g transform="rotate(${a})"><line y1="-30" y2="30"/><line x1="-9" y1="-21" y2="-12"/><line x1="9" y1="-21" y2="-12"/><line x1="-9" y1="21" y2="12"/><line x1="9" y1="21" y2="12"/></g>`).join('')}</g>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="600">
  <defs><linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7f9677"/><stop offset="1" stop-color="#4c5c47"/></linearGradient></defs>
  <rect width="1200" height="600" fill="url(#s)"/>
  ${snow}${flake(560, 90, 1)}${flake(1120, 80, .7)}${flake(640, 520, .6)}${flake(90, 540, .8)}
  <path d="M0 560 Q300 520 600 555 T1200 540 L1200 600 L0 600Z" fill="#fff" opacity=".9"/>
  <!-- gift box -->
  <g transform="translate(760 150)">
    <ellipse cx="170" cy="395" rx="200" ry="20" fill="#000" opacity=".2"/>
    <rect x="10" y="150" width="320" height="240" rx="10" fill="${C.cream}"/>
    <rect x="0" y="110" width="340" height="62" rx="10" fill="#fff"/>
    <rect x="145" y="110" width="50" height="280" fill="${C.forest}"/>
    <rect x="10" y="230" width="320" height="40" fill="${C.forest}" opacity=".0"/>
    <path d="M170 110 C120 40 50 50 70 95 C85 125 140 115 170 110Z" fill="${C.gold}"/>
    <path d="M170 110 C220 40 290 50 270 95 C255 125 200 115 170 110Z" fill="${C.gold}"/>
    <circle cx="170" cy="108" r="18" fill="#c8932f"/>
    <!-- tag -->
    <g transform="translate(250 190) rotate(10)">
      <line x1="-60" y1="-70" x2="0" y2="0" stroke="${C.ink}" stroke-width="2"/>
      <path d="M0 -20 L90 -20 Q100 -20 100 -10 L100 60 Q100 70 90 70 L0 70 L-22 25Z" fill="${C.gold}"/>
      <circle cx="-4" cy="25" r="5" fill="${C.cream}"/>
      <text x="48" y="40" text-anchor="middle" ${font} font-weight="800" font-size="36" fill="${C.forest}">A+</text>
    </g>
  </g>
  ${sparkle(720, 170, 24, C.gold)}${sparkle(1150, 300, 18, C.gold)}
  <text x="80" y="190" ${font} font-weight="700" font-size="24" letter-spacing="7" fill="${C.gold}">HOLIDAY SAVINGS</text>
  <text x="76" y="280" ${font} font-weight="800" font-size="82" fill="#fff">Give the Gift</text>
  <text x="76" y="365" ${font} font-weight="800" font-size="82" fill="#fff">of Clean.</text>
  <text x="80" y="430" ${font} font-weight="600" font-size="28" fill="${C.cream}">Come home to a spotless place.</text>
</svg>`;
}

// Bottom strip on the email banners: partner line + contact email.
const strip = `<div style="height:150px;background:${C.deep};display:flex;flex-direction:column;justify-content:center;align-items:center;gap:6px;font-family:Montserrat,Inter,sans-serif">
  <div style="color:${C.gold};font-weight:800;font-size:22px;letter-spacing:6px">PROUD PARTNERS OF TERRAZUL</div>
  <div style="color:${C.cream};font-weight:600;font-size:28px">Professional cleaning services, available exclusively at Terrazul</div>
  <div style="color:${C.mint};font-weight:700;font-size:28px">info@apluscleaningsolution.com</div></div>`;

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1200, height: 750 } });
  for (const [i, svg] of [img1(), img2(), img3()].entries()) {
    await page.setContent(`<html><head><link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@600;700;800&display=block" rel="stylesheet"><style>body{margin:0}svg{display:block}</style></head><body>${svg}${strip}</body></html>`);
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(300);
    // art only (used by the square text-message images) and the email banner with the strip
    await page.screenshot({ path: `${OUT}/eoy26-${i + 1}-art.jpg`, type: 'jpeg', quality: 88, clip: { x: 0, y: 0, width: 1200, height: 600 } });
    await page.screenshot({ path: `${OUT}/eoy26-${i + 1}.jpg`, type: 'jpeg', quality: 88 });
  }
  await browser.close();
  console.log('done');
})();

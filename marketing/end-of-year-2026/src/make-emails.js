// Builds the three email-ready HTML files (table layout, inline styles, 600px) for the End-of-Year 2026 blast.
// Usage: node marketing/end-of-year-2026/src/make-emails.js
const fs = require('fs'), path = require('path');
const SITE = 'https://apluscleaningsolution.com';
const OUT = path.resolve(__dirname, '..');
const PRICES = [['Studio', 80], ['1 Bedroom', 90], ['2 Bedroom', 120], ['4 Bedroom', 150]];
const F = "Montserrat, 'Segoe UI', Arial, sans-serif", B = "'Nunito Sans', 'Segoe UI', Arial, sans-serif";

const variants = [
  { n: 1, slug: 'fresh-start', subject: 'Fresh start for 2027 ✨ End-of-year cleans from $80',
    preheader: 'Ring in the new year in a spotless place. Studios $80 · up to 4 bedrooms $150.',
    bg: '#262f24', accent: '#e2b24f', head: 'Start 2027 spotless.',
    alt: 'Fresh Start for 2027 — A+ Cleaning Solutions end-of-year special',
    body: 'The year is almost done, so let’s close it out right. Our team will do a full reset of your place: dusting, kitchens, bathrooms sanitized, floors vacuumed and mopped, trash out and beds made. You come back to a home that’s ready for the new year.',
    priceTitle: 'End-of-year pricing', cta: 'Claim my fresh start',
    close: 'Spots fill up fast before New Year’s. Book now and lock in these prices.' },
  { n: 2, slug: 'semester-done', subject: 'Finals are over. Leave the mess to us 📦',
    preheader: 'Deposit-ready end-of-term cleans. Studios $80 · 1BR $90 · 2BR $120 · 4BR $150.',
    bg: '#f1ece3', accent: '#3c4838', head: 'Pack up. We’ll clean up.',
    alt: 'Semester’s done — leave the mess to us. Deposit-ready cleans from $80',
    body: 'You made it through finals. Don’t spend your break scrubbing. Before you head home, we’ll leave your room or apartment move-out ready so you get it back the way you found it (and get your deposit back too).',
    priceTitle: 'End-of-semester pricing', cta: 'Book my clean',
    close: 'Tell us your move-out date and we’ll schedule around it, even if you’ve already left.' },
  { n: 3, slug: 'gift-of-clean', subject: '🎁 Give the gift of clean this holiday season',
    preheader: 'A spotless place to come home to, from $80. Treat yourself or someone you love.',
    bg: '#4c5c47', accent: '#e2b24f', head: 'The easiest gift on your list.',
    alt: 'Give the Gift of Clean — A+ Cleaning Solutions holiday savings',
    body: 'Come home after the holidays to fresh sheets on a made bed, a shining bathroom and floors you’d actually walk on barefoot. Book one for yourself, or send one to a student, roommate or family member. It’s a gift they’ll really use.',
    priceTitle: 'Holiday pricing', cta: 'Give the gift of clean',
    close: 'Booking for someone else? Just add their name and address in the notes and we’ll handle the rest.' },
];

const priceRows = (accent) => PRICES.map(([k, v], i) => `
          <td class="pc" width="25%" align="center" valign="top" style="padding:0 5px;">
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#faf8f4;border:1px solid #e3e0d8;border-radius:12px;">
              <tr><td align="center" style="padding:18px 6px 4px;font-family:${F};font-size:12px;font-weight:700;letter-spacing:1px;text-transform:uppercase;color:#66705f;">${k}</td></tr>
              <tr><td align="center" style="padding:0 6px 18px;font-family:${F};font-size:32px;font-weight:800;color:#3c4838;">$${v}</td></tr>
            </table>
          </td>`).join('');

const email = (v) => {
  const url = `${SITE}/?utm_source=email&utm_medium=blast&utm_campaign=eoy2026&utm_content=${v.slug}#contact`;
  const darkBtnText = v.n === 2 ? '#faf8f4' : '#262f24';
  return `<!DOCTYPE html>
<html lang="en" xmlns="http://www.w3.org/1999/xhtml">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="x-apple-disable-message-reformatting">
<title>${v.subject}</title>
<link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@700;800&family=Nunito+Sans:wght@400;700&display=swap" rel="stylesheet">
<style>
  @media (max-width:620px){ .wrap{width:100%!important} .px{padding-left:22px!important;padding-right:22px!important} .h1{font-size:28px!important}
    .pc{display:inline-block!important;width:50%!important;box-sizing:border-box;padding-bottom:10px!important} }
</style>
</head>
<body style="margin:0;padding:0;background:${v.bg};">
<!-- Subject: ${v.subject} -->
<div style="display:none;max-height:0;overflow:hidden;opacity:0;">${v.preheader}&#847;&zwnj;&nbsp;&#847;&zwnj;&nbsp;&#847;&zwnj;&nbsp;</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${v.bg};">
<tr><td align="center" style="padding:28px 12px;">
  <table role="presentation" class="wrap" width="600" cellpadding="0" cellspacing="0" style="width:600px;background:#ffffff;border-radius:16px;overflow:hidden;">
    <tr><td align="center" style="padding:22px 0;background:#3c4838;">
      <img src="${SITE}/img/logo-white.png" width="150" alt="A+ Cleaning Solutions" style="display:block;border:0;width:150px;height:auto;">
    </td></tr>
    <tr><td><a href="${url}"><img src="${SITE}/img/email/eoy26-${v.n}.jpg" width="600" alt="${v.alt}. Proud partners of Terrazul: professional cleaning services, available exclusively at Terrazul. info@apluscleaningsolution.com" style="display:block;border:0;width:100%;max-width:600px;height:auto;"></a></td></tr>
    <tr><td class="px" style="padding:36px 44px 8px;">
      <h1 class="h1" style="margin:0 0 14px;font-family:${F};font-size:32px;line-height:1.2;font-weight:800;color:#3c4838;">${v.head}</h1>
      <p style="margin:0;font-family:${B};font-size:16px;line-height:1.65;color:#2c3529;">${v.body}</p>
    </td></tr>
    <tr><td class="px" style="padding:26px 39px 6px;">
      <p style="margin:0 5px 14px;font-family:${F};font-size:13px;font-weight:800;letter-spacing:2px;text-transform:uppercase;color:#809678;">${v.priceTitle} &middot; flat rate</p>
      <table role="presentation" class="price" width="100%" cellpadding="0" cellspacing="0"><tr>${priceRows(v.accent)}
      </tr></table>
    </td></tr>
    <tr><td align="center" class="px" style="padding:26px 44px 8px;">
      <table role="presentation" cellpadding="0" cellspacing="0"><tr><td align="center" style="border-radius:999px;background:${v.n === 2 ? '#3c4838' : '#e2b24f'};">
        <a href="${url}" style="display:inline-block;padding:16px 38px;font-family:${F};font-size:16px;font-weight:800;letter-spacing:.5px;color:${darkBtnText};text-decoration:none;border-radius:999px;">${v.cta} &rarr;</a>
      </td></tr></table>
      <p style="margin:16px 0 0;font-family:${B};font-size:14px;line-height:1.5;color:#66705f;">${v.close}<br><strong style="color:#3c4838;">Offer ends December 31, 2026.</strong></p>
    </td></tr>
    <tr><td class="px" style="padding:28px 44px 34px;">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f1ece3;border-radius:12px;"><tr><td style="padding:18px 22px;font-family:${B};font-size:14px;line-height:1.6;color:#2c3529;">
        <strong style="font-family:${F};color:#3c4838;">Every clean includes:</strong><br>
        ✓ Dusting all surfaces &nbsp;✓ Kitchen counters, sink &amp; appliance exteriors &nbsp;✓ Bathrooms cleaned &amp; sanitized &nbsp;✓ Floors vacuumed &amp; mopped &nbsp;✓ Trash out &nbsp;✓ Beds made
      </td></tr></table>
    </td></tr>
    <tr><td align="center" style="padding:24px 30px;background:#3c4838;font-family:${B};font-size:12px;line-height:1.7;color:#c9dbc1;">
      <strong style="color:#faf8f4;">A+ Cleaning Solutions</strong> &middot; Clean dorms. No hassle.<br>
      <a href="${SITE}" style="color:#faf8f4;">apluscleaningsolution.com</a> &middot; <a href="mailto:info@apluscleaningsolution.com" style="color:#faf8f4;">info@apluscleaningsolution.com</a><br>
      [BUSINESS MAILING ADDRESS]<br>
      Pricing per flat-rate standard clean. Valid for cleans booked by Dec 31, 2026. Subject to availability.<br>
      You’re receiving this because you opted in to A+ updates. <a href="{{unsubscribe_url}}" style="color:#faf8f4;">Unsubscribe</a>
    </td></tr>
  </table>
</td></tr>
</table>
</body>
</html>
`;
};

for (const v of variants) fs.writeFileSync(path.join(OUT, `email-${v.n}-${v.slug}.html`), email(v));
console.log('done');

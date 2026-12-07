# A+ End-of-Year 2026 Blast: Email + Text Kit

Three campaign variations. Each one has its own hero image, email and text message.

| # | Theme | Best audience | Email file | Email image (1200×750) | Text image (1080×1080) | All-in-one email image |
|---|-------|---------------|-----------|-----------|-----------|-----------|
| 1 | **Fresh Start for 2027** (New Year, confetti) | Everyone / general list | `email-1-fresh-start.html` | `public/img/email/eoy26-1.jpg` | `public/img/email/eoy26-1-mms.jpg` | `public/img/email/eoy26-1-flyer.jpg` |
| 2 | **Semester's Done: Leave the Mess to Us** (move-out, deposit) | Students moving out over break | `email-2-semester-done.html` | `public/img/email/eoy26-2.jpg` | `public/img/email/eoy26-2-mms.jpg` | `public/img/email/eoy26-2-flyer.jpg` |
| 3 | **Give the Gift of Clean** (holiday gift) | Parents, families, gift-givers | `email-3-gift-of-clean.html` | `public/img/email/eoy26-3.jpg` | `public/img/email/eoy26-3-mms.jpg` | `public/img/email/eoy26-3-flyer.jpg` |

**Pricing on every piece (flat rate):** Studio **$80** · 1 Bedroom **$90** · 2 Bedroom **$120** · 4 Bedroom **$150**
**Offer deadline:** December 31, 2026

## Quickest way to send an email: insert one image

If you'd rather not use the HTML email files, each variation has an **all-in-one email image** with the art, prices, a **Book Now** button, website, email and the Terrazul partner line:
`public/img/email/eoy26-1-flyer.jpg` · `eoy26-2-flyer.jpg` · `eoy26-3-flyer.jpg`

⚠️ **An image pasted into an email is NOT clickable by itself**, and the "Book Now" button in it is just part of the picture. Add a link to the image after you insert it. Then a tap anywhere on the image (button included) opens the booking form:

**Link:** `https://apluscleaningsolution.com/#contact`

- **Gmail:** Insert photo → *Inline* → click and drag across the image to highlight it → press `Ctrl+K` (Mac: `Cmd+K`) → paste the link → OK.
- **Outlook:** Insert → Pictures → right-click the image → *Link* → paste the link → OK.
- **Mailchimp / Constant Contact / Brevo / Klaviyo:** Image block → upload the image → *Link* / *Add link* → paste the link.

**Then add a text link under the image** (for example *"👉 Book now: apluscleaningsolution.com"*, linked the same way). Many email apps hide images until the reader allows them, and the text link still works when they do.

**Send a test to yourself first** and tap the image on your phone to make sure it opens the booking form.

## Subject lines & preview text

| # | Subject | Alt subject (for A/B testing) | Preheader |
|---|---------|------------------------|-----------|
| 1 | Fresh start for 2027 ✨ End-of-year cleans from $80 | Your place, spotless for New Year's | Ring in the new year in a spotless place. Studios $80 · up to 4 bedrooms $150. |
| 2 | Finals are over. Leave the mess to us 📦 | Get your deposit back. We'll clean, you go home. | Deposit-ready end-of-term cleans. Studios $80 · 1BR $90 · 2BR $120 · 4BR $150. |
| 3 | 🎁 Give the gift of clean this holiday season | The gift they'll actually use (from $80) | A spotless place to come home to, from $80. Treat yourself or someone you love. |

## Text message blasts

**Where's the "Book Now" button?** A regular text (SMS or picture message) **can't have a real button**. The tappable link is the button. In every text below it sits on its own line, labelled `👉 BOOK NOW:` or `BOOK NOW:`, and the button in each image says *"Book Now: tap the link below ↓"* to point people to it. The link starts with `https://`, so iPhone and Android make it tappable. Tapping the picture only opens it full-screen.

> **Want a real tappable button?** That needs **RCS business messaging** (supported on Android and on iPhones with iOS 18 or later). It adds buttons like "Book Now" and "Call Us" under the message. It needs a verified business sender through a texting platform that supports RCS (for example Twilio, Sinch or Infobip), which usually takes a few weeks to get approved. Your platform's "suggested action" or "button" field would use: label `Book Now` → `https://apluscleaningsolution.com/#contact`. People who can't receive RCS automatically get the regular text.

### Picture messages (MMS): recommended
Attach the square image (1080×1080, ~80 KB) and send the text with it. The image already shows every price, so the text stays short.

**1 · Fresh Start** · attach `public/img/email/eoy26-1-mms.jpg`
```
A+ Cleaning Solutions: Start 2027 spotless! ✨ End-of-year cleans from $80 (studio) to $150 (4-bedroom). Offer ends Dec 31.

👉 BOOK NOW: https://apluscleaningsolution.com/#contact

Reply STOP to opt out
```

**2 · Semester's Done** · attach `public/img/email/eoy26-2-mms.jpg`
```
A+ Cleaning Solutions: Finals are done, so leave the mess to us 📦 Deposit-ready move-out cleans from $80. We'll schedule around your move-out date.

👉 BOOK NOW: https://apluscleaningsolution.com/#contact

Reply STOP to opt out
```

**3 · Gift of Clean** · attach `public/img/email/eoy26-3-mms.jpg`
```
A+ Cleaning Solutions: Give the gift of clean 🎁 A spotless place to come home to, from $80. Booking for someone else? Add their name in the notes. Ends Dec 31.

👉 BOOK NOW: https://apluscleaningsolution.com/#contact

Reply STOP to opt out
```

**Last chance (send around Dec 29)** · attach `public/img/email/eoy26-1-mms.jpg`
```
A+ Cleaning Solutions: Last chance! End-of-year prices (from $80) end Dec 31. Grab a spot before they're gone.

👉 BOOK NOW: https://apluscleaningsolution.com/#contact

Reply STOP to opt out
```

### Text-only fallback (SMS, one 160-character message each, no image)
Use these if your texting platform doesn't do picture messages, or to keep costs down (a picture message usually costs about 3× as much as a plain text). They have no emoji so each one fits in a single message.

**1 · Fresh Start** (152 chars)
```
A+ Cleaning: Start 2027 spotless! Studio $80, 1BD $90, 2BD $120, 4BD $150. Ends 12/31.
BOOK NOW: https://apluscleaningsolution.com
Reply STOP to opt out
```

**2 · Semester's Done** (154 chars)
```
A+ Cleaning: Finals done? Leave the mess to us. Studio $80, 1BD $90, 2BD $120, 4BD $150.
BOOK NOW: https://apluscleaningsolution.com
Reply STOP to opt out
```

**3 · Gift of Clean** (155 chars)
```
A+ Cleaning: Give the gift of clean! Studio $80, 1BD $90, 2BD $120, 4BD $150. Ends 12/31.
BOOK NOW: https://apluscleaningsolution.com
Reply STOP to opt out
```

**Last chance** (142 chars)
```
A+ Cleaning: Last chance! Studio $80, 1BD $90, 2BD $120, 4BD $150 end 12/31.
BOOK NOW: https://apluscleaningsolution.com
Reply STOP to opt out
```

## Before sending (checklist)

1. **Deploy first** (emails only; picture messages attach the image file directly). The emails load the logo and hero images from `https://apluscleaningsolution.com/img/...`. They show up once this branch is merged and live on Render. (Or upload the three JPGs to your email platform and swap the `src` URLs.)
2. **Fill in the footer:** replace `[BUSINESS MAILING ADDRESS]`, and swap `{{unsubscribe_url}}` for your platform's merge tag (Mailchimp `*|UNSUB|*`, Klaviyo `{% unsubscribe_link %}`, Brevo `{{ unsubscribe }}`).
3. **Compliance (CASL / CAN-SPAM / TCPA):** send only to contacts who opted in. Keep the sender ID, mailing address and unsubscribe link. Keep "Reply STOP to opt out" on every text.
4. **No 3-bedroom price** was given. Add one to the price grid (`PRICES` in `src/make-emails.js`) and the texts if you offer it.
5. **Tracking:** every button links to `/#contact` (the booking form) with UTM tags `utm_campaign=eoy2026&utm_content=<variation>`, so you can see which version brings in the most bookings.

## Suggested send plan
- **Dec 8:** Email 2 + SMS 2 to students (move-out timing)
- **Dec 15:** Email 3 to parents/families (gift angle)
- **Dec 22:** Email 1 + SMS 1 to the full list
- **Dec 29:** "Last chance" SMS

## Editing / regenerating
```bash
node marketing/end-of-year-2026/src/make-images.js   # hero images -> public/img/email/
node marketing/end-of-year-2026/src/make-emails.js   # email HTML files
node marketing/end-of-year-2026/src/make-mms.js      # square text images + all-in-one email images
```
`previews/` has desktop and mobile screenshots of each email.

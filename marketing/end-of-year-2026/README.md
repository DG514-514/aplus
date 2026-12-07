# A+ End-of-Year 2026 Blast: Email + Text Kit

Three campaign variations. Each one has its own hero image, email and text message.

| # | Theme | Best audience | Email file | Email image (1200×600) | Text image (1080×1080) |
|---|-------|---------------|-----------|-----------|-----------|
| 1 | **Fresh Start for 2027** (New Year, confetti) | Everyone / general list | `email-1-fresh-start.html` | `public/img/email/eoy26-1.jpg` | `public/img/email/eoy26-1-mms.jpg` |
| 2 | **Semester's Done: Leave the Mess to Us** (move-out, deposit) | Students moving out over break | `email-2-semester-done.html` | `public/img/email/eoy26-2.jpg` | `public/img/email/eoy26-2-mms.jpg` |
| 3 | **Give the Gift of Clean** (holiday gift) | Parents, families, gift-givers | `email-3-gift-of-clean.html` | `public/img/email/eoy26-3.jpg` | `public/img/email/eoy26-3-mms.jpg` |

**Pricing on every piece (flat rate):** Studio **$80** · 1 Bedroom **$90** · 2 Bedroom **$120** · 4 Bedroom **$150**
**Offer deadline:** December 31, 2026

## Subject lines & preview text

| # | Subject | Alt subject (for A/B testing) | Preheader |
|---|---------|------------------------|-----------|
| 1 | Fresh start for 2027 ✨ End-of-year cleans from $80 | Your place, spotless for New Year's | Ring in the new year in a spotless place. Studios $80 · up to 4 bedrooms $150. |
| 2 | Finals are over. Leave the mess to us 📦 | Get your deposit back. We'll clean, you go home. | Deposit-ready end-of-term cleans. Studios $80 · 1BR $90 · 2BR $120 · 4BR $150. |
| 3 | 🎁 Give the gift of clean this holiday season | The gift they'll actually use (from $80) | A spotless place to come home to, from $80. Treat yourself or someone you love. |

## Text message blasts

**Links are tappable:** every link starts with `https://`, so iPhone and Android turn it into a tappable link. The **picture itself isn't a link** in a text, so tapping the image only opens it full-screen. The link has to be in the message text, and it is in every version below.

### Picture messages (MMS): recommended
Attach the square image (1080×1080, ~80 KB) and send the text with it. The image already shows every price, so the text stays short.

**1 · Fresh Start** · attach `public/img/email/eoy26-1-mms.jpg`
```
A+ Cleaning Solutions: Start 2027 spotless! ✨ Our end-of-year cleans start at $80 (studio) up to $150 (4-bedroom). Book by Dec 31: https://apluscleaningsolution.com/#contact
Reply STOP to opt out
```

**2 · Semester's Done** · attach `public/img/email/eoy26-2-mms.jpg`
```
A+ Cleaning Solutions: Finals are done, so leave the mess to us 📦 Deposit-ready move-out cleans from $80. We'll schedule around your move-out date. Book: https://apluscleaningsolution.com/#contact
Reply STOP to opt out
```

**3 · Gift of Clean** · attach `public/img/email/eoy26-3-mms.jpg`
```
A+ Cleaning Solutions: Give the gift of clean 🎁 A spotless place to come home to, from $80. Booking for someone else? Add their name in the notes. Ends Dec 31: https://apluscleaningsolution.com/#contact
Reply STOP to opt out
```

**Last chance (send around Dec 29)** · attach `public/img/email/eoy26-1-mms.jpg`
```
A+ Cleaning Solutions: Last chance! End-of-year prices (from $80) end Dec 31. Grab a spot before they're gone: https://apluscleaningsolution.com/#contact
Reply STOP to opt out
```

### Text-only fallback (SMS, one 160-character message each, no image)
Use these if your texting platform doesn't do picture messages, or to keep costs down (a picture message usually costs about 3× as much as a plain text).

**1 · Fresh Start** (145 chars)
```
A+ Cleaning: Start 2027 spotless! Studio $80, 1BD $90, 2BD $120, 4BD $150. Book by 12/31: https://apluscleaningsolution.com Reply STOP to opt out
```

**2 · Semester's Done** (150 chars)
```
A+ Cleaning: Finals done? Leave the mess to us. Studio $80, 1BD $90, 2BD $120, 4BD $150. Book: https://apluscleaningsolution.com Reply STOP to opt out
```

**3 · Gift of Clean** (145 chars)
```
A+ Cleaning: Give the gift of clean! Studio $80, 1BD $90, 2BD $120, 4BD $150. Ends 12/31: https://apluscleaningsolution.com Reply STOP to opt out
```

**Last chance** (149 chars)
```
A+ Cleaning: Last chance! Cleans from $80 end 12/31. Studio $80, 1BD $90, 2BD $120, 4BD $150. https://apluscleaningsolution.com Reply STOP to opt out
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
node marketing/end-of-year-2026/src/make-mms.js      # square text-message images
```
`previews/` has desktop and mobile screenshots of each email.

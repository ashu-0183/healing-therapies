# Healing Therapies — PRD

## Original problem statement
Build the Healing Therapies website (healingtherapy.in) for GitHub Pages (mobile and desktop responsive). Attach `Healing Therapies Logo.png` with this prompt.

PROJECT: Healing Therapies website (NLP healing, Reiki healing, and emotional wellness landing page — healingtherapy.in)

1. BUSINESS DETAILS (real info only; keep missing items as placeholders)
- Business name + tagline: Healing Therapies — "Transform Your Mind. Restore Your Balance. Rediscover Yourself."
- Owner / practitioner: Namrata (Trainer, Therapist, Transformational Coach; 18 years' experience; certified Reiki Master & NLP Practitioner; former Training Manager in multinational financial institutions; Panel Psychologist with NDTV, 50+ TV programmes; trained 2,000+ financial advisors/managers; social impact initiatives reaching 1,500+ young girls; registration no.: [PLACEHOLDER]; awards: [PLACEHOLDER])
- Address: [PLACEHOLDER — online & in-person consultations offered]
- Phone: [PLACEHOLDER]   WhatsApp: [PLACEHOLDER]   Email: [PLACEHOLDER]
- Opening hours: [PLACEHOLDER]
- Logo + brand colours: Attached `Healing Therapies Logo.png` (from /Logo); primary #172924, accent #264A42, paired with warm ivory/beige #EAE7DF / #FAF6F0

2. PAGES & SECTIONS (in order)
- Home/Hero (headline, subline, trust strip, BOOK YOUR SESSION / CONNECT ON WHATSAPP)
- Challenges: "Discover a Better Relationship With Yourself" checklist of 7
- About: "Meet Namrata – Your Guide Towards Personal Growth", credentials, social impact, quote
- Services: NLP Healing (BOOK AN NLP SESSION), Reiki Healing (EXPERIENCE A REIKI SESSION), Emotional Wellness & Personal Development, Relationship & Communication Healing
- Process: "How Does It Work?" (Steps 1–4)
- Trust & Credentials: "Why Choose Healing Therapies?", Reiki & NLP certificate slots ([PLACEHOLDER])
- Stories & Resources: Success Stories ([PLACEHOLDER]), Blogs & Resources (from /Blogs)
- Team / Profile: Namrata's professional image + bio
- Contact / Booking: form (Name, Contact, Session Type, Mode, Notes) + map ([PLACEHOLDER])
- Floating WhatsApp/Call button: "Hello Healing Therapies, I would like to book a session with Namrata."
3. English only. 4. Enquiries open WhatsApp with details filled in. 5. Editorial warm beige/ivory with forest green & ring teal.
6. Extras: Google search setup, online booking, blog. 7. Static site for GitHub Pages, custom domain healingtherapy.in, phone + desktop.
(Full copy came from the attached "Website Requirements.docx".)

## Choices (user skipped questions → defaults)
- WhatsApp number: placeholder (links open WhatsApp without a fixed recipient until set)
- Stock mood photos as stand-ins; Namrata portrait + certificates stay as labelled slots
- Blogs: 3 "Coming soon" cards with placeholder titles
- Extras: Google search setup + preferred date/time in booking form
- English only

## Architecture
- Frontend-only React (CRA/craco) + Tailwind + framer-motion + Lenis + react-fast-marquee + shadcn Select + sonner. No backend used.
- All copy/config in `frontend/src/content/site.js` (CONTACT placeholders, image paths, sections).
- WhatsApp links built in `src/lib/whatsapp.js`; smooth scroll in `src/lib/scroll.js`.
- Sections in `src/components/site/*`.
- GitHub Pages: `public/CNAME` (healingtherapy.in), `.nojekyll`, `robots.txt`, `sitemap.xml`, `favicon.svg`; workflow `/.github/workflows/deploy-pages.yml` builds `frontend` and deploys `frontend/build`.
- Images stored locally in `frontend/public/images/` (Unsplash/Pexels stand-ins). Logo PNG served from its public Emergent asset URL.

## User personas
- Adults seeking emotional balance, confidence, stress relief (online or in-person)
- Namrata (owner) — edits content/placeholders

## Implemented (2026-12-28)
- Intro curtain (ring draws + H), masked line-by-line hero reveal, 3D tilt + parallax arched hero photo, rotating 18-years badge
- Slow editorial marquee; interactive 7-item challenge check-in (selected items flow into WhatsApp booking message)
- About bento (journey list, 18 / 2,000+ / 50+ / 1,500+ stats, parallax quote)
- 4 sticky-stacking therapy cards (auto-fit to viewport height), CTAs pre-select session type in form
- Process timeline with scroll-drawn line; Why Choose (7 points) + 2 certificate slots
- Success Stories placeholder, 3 blog "Coming soon" cards
- Practitioner profile with spotlight portrait slot + facts (registration/awards placeholders)
- Begin Your Journey CTA band; booking form → WhatsApp (validation, mode, date, time, notes, toast)
- Contact details & map placeholders; floating WhatsApp (call button appears once phone set); footer
- SEO: title, description, canonical, OG/Twitter, JSON-LD, robots, sitemap
- Verified: desktop 1440 + mobile 390 screenshots; booking flow produced correct prefilled WhatsApp URL; production build passes

## Update (2026-12-28) — colour theme matched to logo
- Palette sampled from the re-uploaded logo: forest #17302E (background), ring teal #1F4E4A, ivory #F2EFEA, sage #CFD8D5; derived stone #E4E4DE, ink #34504C, muted #4A6461
- Applied across Tailwind tokens, shadcn CSS vars, all section accents, intro, favicon, theme-color; gold accent removed
- Floating WhatsApp button now brand forest with teal ring (was WhatsApp green)
- Logo URL switched to the new upload's public link

## Update (2026-12-28) — dark-mode lock
- Added `<meta name="color-scheme" content="only light">` + `color-scheme: only light` on html/:root/form controls so Chrome/Edge/Opera auto-dark no longer repaints the site (verified with forced-dark Chromium at 390 and 1440)
- Known limit: Samsung Internet's own "dark mode for websites" can still repaint pages; only the visitor can turn it off

## Update (2026-12-29) — feedback round 1.1 (zip: changes xlsx, testimonials, blogs, images, certificates)
- Contact: phone +91 97739 86181 (also used as WhatsApp — ASSUMED), address Purvanchal Royal Park, Sector 137, Noida, hours 9 AM–7:30 PM; email removed; shown in footer only (booking left column now just intro + form)
- In-person emphasised first everywhere (trust strip, hero labels, booking default, Why Us, profile, meta/JSON-LD)
- Hero eyebrow larger on mobile; all mono labels raised to ≥12px
- About: 3 Namrata photos in auto/drag slider (AboutSlider.jsx); Profile portrait = namrata-1; registration no. removed; Author [PLACEHOLDER — book title] added
- Certificates (Reiki 2016, NLP 2017 — NLP rotated upright) shown with lightbox
- New Gallery section (06): 8-tile aligned bento + lightbox of all 20 photos (HEIC converted)
- Success Stories: 5 testimonials slider (minor typo fixes: "OMG! After", "called")
- Blogs: 3 articles parsed from docx → src/content/blogs.json, routed pages /blog/:slug (TOC, progress bar, drop cap, table, disclaimer, CTA, keep reading). "Website: healingtherapies.in" lines dropped
- Privacy Policy & Terms pages drafted (src/content/legal.js) — fees, cancellation, jurisdiction are [PLACEHOLDER]; needs legal review
- Disclaimer added to footer on every page; Journey image replaced (sunlit path)
- Routing: react-router BrowserRouter; GitHub Pages deep links via scripts/static-routes.js (workflow step) + 404.html; sitemap updated
- Bug fixed: lightbox invisible layer stuck after image change (removed exit animation)
- Note: Reiki blog says "more than 15 years" vs site "18 years" — left as written, flagged to user

## Update (2026-12-30) — "Missing in website" doc
- Profile: Author “Life – A date with Myself”; Award: Nari Shakti Samman by the UP Government
- Terms: 05 Fees & payment (advance payment, non-refundable) and 06 Cancellation & rescheduling (24h reschedule once, no-shows forfeit, late arrivals end on time, practitioner cancellations → new slot or credit/refund); booking + late-arrival lines aligned
- Only remaining placeholder: court city/district in Terms "Governing law"

## Backlog
- P0: Real WhatsApp/phone/email/address/hours; Namrata portrait; certificate images
- P1: Real blog articles (from /Blogs) with article pages; success stories (with consent); Google Maps embed
- P2: Hindi version; email alerts; online payments; OG share image in 1200x630

## Next tasks
- Swap placeholders in `src/content/site.js` once the owner shares details/files

# Notes for Antigravity: taking this site to a higher design level

Read `AGENTS.md`, `PRODUCT.md` and `DESIGN.md` first. This file says what to improve next and how to work. The site is already clean and simple; the goal is polish, trust and real content, not more decoration.

## How to work
1. Start by running the site (`python3 -m http.server 8000`) and viewing it at 390px, 768px and 1440px wide. Write down what you see before changing anything.
2. For each task below, propose a short plan first, then make small changes.
3. After every change, look at the rendered page at all three widths. Check for horizontal scrolling, text overlap and console errors.
4. Keep commits small, with plain messages.
5. Ask me before: adding a library, adding a new color or font, publishing, creating accounts, or adding anything that sends data or takes payment.

## Hard rules
- Palette and fonts stay as in `DESIGN.md`: cocoa, cream, one gold accent; Fraunces and Instrument Sans.
- Never invent reviews, customer names, prices, hours, years in business or photos. Use clearly marked placeholders instead.
- Business details live only in the `SALON` object at the top of `script.js`.
- Keep it simple. The site is deliberately one short path (see DESIGN.md). Do not re-add galleries, dialogs, arrows or extra sections without asking.

## Design upgrades, in priority order

### 1. Real content (biggest jump in quality)
- Replace stock photos with the salon's own. Give them one consistent crop (square for cards, 4:5 for the featured style) and one consistent color treatment (warm, slightly lifted shadows).
- Add a before and after pair for 2 or 3 styles once real photos exist.
- Add a short "About the braiders" section with one real photo and two or three real sentences supplied by the owner. Ask for them.
- Add a real reviews strip only when real reviews are supplied, with permission and first names only.

### 2. Hierarchy and rhythm
- Define a spacing scale as CSS variables (for example 4, 8, 16, 24, 40, 64, 96px) and use it everywhere instead of one-off values.
- Define radius and border tokens the same way.
- Use a fluid type scale (`clamp()`) with a consistent ratio. Keep line length near 60 to 70 characters.
- Make the booking button and the headline the two strongest things on the page. Everything else is quieter.

### 3. Booking that actually works
- Show steps with a visible progress indicator and keep the ticket summary visible on phones (a sticky bottom bar with price and a "Request" button).
- Add a clear confirmation state: what happens next, when the salon replies, how to change the time.
- Present two real options to the owner for true online booking, with costs: a booking service (Square Appointments, Setmore or similar) or a simple form service. Do not build payments or storage without approval.
- Add a deposit and cancellation policy block with the real policy.

### 4. Trust and answers
- Add a short FAQ: how long it takes, how to prepare hair, hair included or not, kids policy, how to take braids down, how to care for them.
- Add a clear price table (starting price, time, how long it lasts) that matches the catalog.
- Add the salon address with a map link and a "text us" button on phones.

### 5. Motion and feel (subtle only)
- Gentle reveal on scroll for sections and a soft reveal of each booking step. Use transform and opacity only.
- Everything must switch off under `prefers-reduced-motion`.
- Add pressed, busy and done states to every button and the booking submit.

### 6. Performance
- Convert photos to WebP or AVIF with `srcset` and `sizes`; keep each under about 150 KB.
- Self-host the two fonts (woff2, subset, `font-display: swap`) so the page doesn't depend on Google Fonts.
- Lazy-load below-the-fold images and give every image width and height to avoid layout shift.
- Target Lighthouse 95 or higher on mobile for Performance, Accessibility, Best Practices and SEO.

### 7. Search and sharing
- Add `LocalBusiness` structured data (JSON-LD) using the real details from `SALON`.
- Add a page title, description, Open Graph and Twitter tags with a real preview image, a favicon and an app icon.
- Add `robots.txt` and `sitemap.xml` once the domain is known.
- Link to the Google Business Profile and the Instagram and TikTok pages once real handles exist.

### 8. Accessibility checks to run each time
- Keyboard: every control reachable, visible focus, radio rows and chips work with keyboard.
- Contrast above 4.5:1 for text, 3:1 for large text and controls.
- Touch targets 44px or larger.
- Form labels, error messages tied to fields, and screen-reader names on icon buttons.
- Heading order, landmarks, and meaningful `alt` text for every photo.

## Definition of better
A first-time visitor on a phone can, within 10 seconds, see what the salon does, pick a style, know the time and starting price, and start a booking, and everything they see is real and honest.

## Launch checklist (when the owner is ready)
- Real details and photos in place; placeholders removed.
- Booking path chosen and tested end to end.
- Lighthouse and accessibility checks pass.
- Host (Cloudflare Pages or Netlify) and domain set up by the owner. Do not publish on their behalf.

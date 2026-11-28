# African Nubian Queens Hair Braiding: website

Static one-page site for a hair braiding salon in Raleigh, NC. No build step, no framework, no dependencies.

## Context files
For what to improve next and how to work, read `ANTIGRAVITY.md`.

Read `PRODUCT.md` (who and why) and `DESIGN.md` (colors, type, layout, components) before changing anything.

## Files
- `index.html`: page structure (header, hero, style catalog, kids, booking, visit, footer, style detail dialog)
- `styles.css`: all styling. Design tokens are CSS variables at the top of the file
- `script.js`: all behavior. The `SALON` object at the top holds every business detail (phone, email, social handles, address, hours, services with prices, photos and photo credits)
- `photos/`: one photo per style, referenced from `SALON.services`

## Design rules (keep these)
- Palette: dark cocoa `#1A110C`, raised `#241812`, cream text `#F6ECDD`, muted `#C2B2A0`, one gold accent `#EBAA3A`. Do not add new accent colors.
- Type: Fraunces (headlines, italic gold accent word) and Instrument Sans (reading text). Two fonts only.
- Layout: simple and spacious, clear hierarchy. One featured style ("Most booked", the first service) with a large photo, then smaller equal cards. Thin gold rule above each section label.
- Every section ends with a small braid arrow link to the next section.
- Accessibility: keep visible focus rings, 44px+ touch targets, text contrast above 4.5:1, and respect `prefers-reduced-motion`.
- Voice: plain, warm, no hype.

## Content that is still placeholder (replace before launch)
- Phone, email, Instagram and TikTok handles, address, hours, and all prices in `SALON`
- Photos in `photos/` are free stock images (credits are in `SALON.services[].credit` and shown in the footer). Replace with the salon's own photos and update or remove the credit.

## Booking
The booking form does not send anything. It builds a text message the customer copies and sends to the salon. Day and time slots are computed from `SALON.hours` and each style's longest sitting time. If real online booking is wanted later, connect a booking service rather than building one.

## Run locally
Open `index.html` in a browser, or run `python3 -m http.server 8000` in this folder.

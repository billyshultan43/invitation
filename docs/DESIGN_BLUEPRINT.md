# DESIGN & ARCHITECTURE BLUEPRINT
## Premium Digital Wedding Invitation Platform

### 1. Core Concept & Interaction Flow (Derived from Reference Study)
- **Viewport Strategy:**
  - Mobile (`< 1024px`): Full-width `100dvh` vertical storytelling canvas.
  - Desktop (`>= 1024px`): Asymmetric Split-Stage (`60%` sticky left couple showcase + `40%` centered `440px` interactive invitation container).
- **Gate / Opening Lock:**
  - Vertical scroll is locked (`overflow: hidden`) on initial load.
  - Clicking `"Buka Undangan"` triggers:
    1. Ambient audio playback (`HTMLAudioElement` with fade-in volume).
    2. Gate curtain upward reveal (`duration: 1.1s`, `ease: power4.inOut`).
    3. Unlocking Lenis smooth scroll and triggering Hero staggered typography.
- **Section Transition Language:**
  - **Sheet Over-Scroll:** Subsequent content cards rise over the receding previous section with `rounded-t-[28px]` and subtle elevation shadow.
  - **Inner-Frame Parallax:** Portrait images inside Editorial Arch masks translate on Y-axis (`-8%` to `+8%`) relative to scroll progress.
  - **Staggered Reveal:** Headlines, dates, couple names, and story cards animate sequentially (`stagger: 0.12s`, `y: 28px -> 0`, `opacity: 0 -> 1`).

### 2. Original Visual Direction: "Luxury Editorial"
- **Color Tokens:**
  - `--bg-primary`: `#FAF7F2` (Warm Ivory)
  - `--bg-secondary`: `#EFE6D8` (Champagne Silk)
  - `--bg-accent-dark`: `#4A1525` (Deep Burgundy)
  - `--bg-cinematic`: `#161618` (Dark Charcoal)
  - `--text-primary`: `#161618`
  - `--text-secondary`: `#5C544D`
  - `--text-inverse`: `#FAF7F2`
  - `--accent-gold`: `#C5A059`
  - `--border-hairline`: `rgba(197, 160, 89, 0.35)`
- **Typography Tokens:**
  - `--font-display`: `'Cormorant Garamond', Georgia, serif`
  - `--font-script`: `'Pinyon Script', cursive`
  - `--font-sans`: `'Plus Jakarta Sans', system-ui, sans-serif`
- **Original Ornamental System (Zero Clipart):**
  - Custom inline SVG architectural arches (`border-radius: 999px 999px 16px 16px`).
  - `1px` double hairline borders with four-point geometric star nodes.
  - Subtle paper-grain overlay (`opacity: 0.03`).

### 3. Complete 13-Section Invitation Architecture
1. **Opening Cover:** Couple photo, monogram, personalized guest name (`?to=`), `"Buka Undangan"` CTA.
2. **Hero:** Full-bleed portrait with zoom-out entrance, couple names, wedding date, scroll cue.
3. **Wedding Introduction:** Couple monogram, sacred verse / editorial quote, welcoming message.
4. **Couple Profile:** Bride & Groom profiles in Editorial Arch frames with parents' names & Instagram handle.
5. **Wedding Story:** Vertical chronological chapter cards with scroll-triggered progress reveals.
6. **Countdown:** Live ticking `Days : Hours : Minutes : Seconds` with glass/champagne cards + Add to Calendar (`.ics`).
7. **Wedding Event:** Akad Nikah & Resepsi schedule cards with date, time, and dress code.
8. **Location:** Venue details, embedded interactive map preview, and direct Google Maps navigation CTA.
9. **Gallery:** Asymmetric editorial masonry grid (`2:1` split + panoramic row) with lightbox modal.
10. **RSVP:** Attendance confirmation form (Hadir / Tidak Hadir, jumlah tamu) linked to `rsvps` table.
11. **Wishes:** Real-time guest prayers & messages feed with submission form linked to `wishes` table.
12. **Wedding Gift:** Bank transfer & e-wallet cards with one-click account number copy & confirmation feedback.
13. **Closing:** Full-bleed closing portrait, gratitude note, calligraphic signature, and platform footer.

### 4. Multi-Theme Engine Contract
Every theme (`luxury-editorial`, `royal-luxury`, `modern-minimalist`, `romantic-floral`, `dark-cinematic`) implements a unified `ThemeConfig` interface controlling:
- Color palette CSS variables
- Font pairing classes
- Frame geometry (`arch` | `editorial-rect` | `oval` | `sharp-frame`)
- Divider ornament variant (`star-hairline` | `royal-crest` | `minimal-line` | `botanical-line` | `cinematic-glow`)
- Motion preset intensity (`editorial-smooth` | `regal-slow` | `crisp-snap`)
Switching themes updates presentation tokens without mutating any couple data in PostgreSQL.

### 5. Database Schema Overview (10 Tables)
1. `users` — Admin & couple owner accounts synced with `auth.users`.
2. `themes` — Theme presets and default JSON design tokens.
3. `invitations` — Core invitation metadata, `slug` (unique), `theme_id`, `custom_styles`, `is_published`, `audio_url`.
4. `invitation_sections` — Per-invitation section ordering, visibility toggles, and custom copy overrides.
5. `invitation_media` — Categorized photo assets (`cover`, `hero`, `bride`, `groom`, `gallery`, `closing`).
6. `events` — Ceremonies (`Akad Nikah`, `Resepsi`, etc.), timestamps, venue name, address, `maps_url`.
7. `guests` — Invited guest directory, unique `guest_code`, category (`VIP`, `Keluarga`, `Teman`), WA status.
8. `rsvps` — Attendance responses, guest count, and timestamps.
9. `wishes` — Public guest messages, moderation flag, and timestamps.
10. `gift_accounts` — Bank/e-wallet accounts, account numbers, holder names, and QRIS image URL.
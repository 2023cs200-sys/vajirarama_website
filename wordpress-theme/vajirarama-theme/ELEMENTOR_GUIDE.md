**Elementor Section Build Guide — Vajirarama Theme

Overview
- This guide shows how to recreate the theme's major sections in Elementor using the theme's PHP template-parts and shortcodes.
- Wherever possible use the Shortcode widget and paste the provided shortcode (e.g., `[vajira_hero]`) to insert a prepared PHP template-part. For visual parity, follow the step-by-step Elementor instructions below to rebuild and customize the section.

Notes before you begin
- Images are in `assets/images/` and are already used by the template-parts.
- If custom fonts are required, place WOFF/WOFF2 files into `assets/fonts/` and enqueue them via `functions.php` or use Elementor's Custom Fonts (Elementor > Custom Fonts > Add New).
- The theme provides the following shortcodes: `[vajira_hero]`, `[vajira_events]`, `[vajira_gallery]`, `[vajira_services]`, `[vajira_monks]`, `[vajira_news]`, `[vajira_contact]`.

How to use a theme shortcoded section in Elementor
1. In the page editor (Elementor), add a new Section.
2. Insert the "Shortcode" widget.
3. Paste the shortcode, e.g. `[vajira_hero]` and Update — the template-part will render inside Elementor.
4. For more granular visual editing, use the manual rebuild instructions below.

Section: Hero (`template-parts/section-hero.php`)
- Shortcode: `[vajira_hero]`
- Manual Elementor steps:
  - Add a full-width Section, single column.
  - Layout > Height: Min Height 700px (or 60vh), Vertical Align: Middle.
  - Style > Background Overlay: set a dark radial/linear overlay with opacity ~0.45 and background image: `assets/images/hero-temple.jpg` (cover, center).
  - Add an Image widget (center) for the emblem: select `assets/images/emblem.png`, size ~120px.
  - Add Heading widget: use font family from Figma (or assign via Elementor > Site Settings), size: 48–64px, weight 600; highlight the italic span by adding a secondary Heading or using inline HTML with `<span>` styled by custom CSS.
  - Add Text Editor for the subheading (max width 700px).
  - Add Button widget group: Primary (gold/yellow bg) and Secondary (transparent border). Use rounded corners and subtle shadow.
  - Advanced > CSS Classes: add `vajira-hero` for custom tweaks in theme CSS.

Section: Timeline / Celebrating 125 Years (`template-parts/section-event.php` or History page)
- Shortcode: `[vajira_events]` (main events list)
- Manual Elementor steps:
  - Use a two-column section: left column for timeline list, right column for highlight/feature card.
  - Recreate vertical timeline with Icon List widgets or a stacked Inner Section; use a circular gold icon and small connecting vertical border (use column border or a background SVG).
  - For the highlight card, use an Image with frame (Box Shadow) and a Text Editor with statistics.
  - Add `vajira-events` shortcode for the event list if you prefer automatic content.

Section: Sanctuary / Legacy (maroon band)
- Use full-width Section with maroon background (`#5a0f0f` or the HEX in your assets) and an inner container.
- Left: framed image (legacy.jpg). Right: text with small stats; use Number widgets or Heading + small labels.

Section: Monks (`template-parts/section-monks.php`)
- Shortcode: `[vajira_monks]`
- Manual Elementor steps:
  - 3-column grid Inner Section.
  - For each monk: Image widget (rounded rectangle), Heading (name), Text Editor (short bio).
  - Use Box Shadow and a soft gradient overlay at the bottom of images to match the Figma style.

Section: Services / Cards (`template-parts/section-services.php`)
- Shortcode: `[vajira_services]`
- Manual Elementor steps:
  - Create a 3x3 grid of Icon Box widgets.
  - Use gold circular icons, light rounded card background, and small shadow.

Section: Countdown / Events filter panel (maroon band with accordions)
- Recreate as full-width maroon section.
- Use Button or Toggle widgets for the countdown quick selectors.
- Use Accordion or Toggle for events list items; use the `[vajira_events]` shortcode to populate content automatically.

Section: Gallery (grid + hero carousel) (`template-parts/section-gallery.php`)
- Shortcode: `[vajira_gallery]`
- Manual Elementor steps:
  - Use the Gallery or Image Carousel widget for the hero carousel. Use 1: aspect ratio and add a subtle shadow.
  - Add a grid of small thumbnails above the carousel as an Inner Section (4 columns).
  - For lightbox functionality, enable the carousel lightbox or use Jetpack/Elementor Pro gallery lightbox.

Section: Moments / Cards (Timeline Cards)
- Use a 4-column row of small card widgets; each card includes a date and short description. Use border-radius and a soft drop-shadow.

Section: Plan Your Pilgrimage (Map + Details)
- Use the Google Maps or Elementor Map widget on the right; left column: Contact Info/List widget.
- Style map container with rounded corners and shadow.

Section: Support CTA (maroon band with gold button)
- Full-width maroon background; centered text; a primary gold CTA button (rounded, elevated).

Section: Testimonials / Reflections and From the Temple
- Use Testimonial widgets or simple card grid. Use a light background and soft shadow.

Footer
- The theme footer is in `footer.php`. In Elementor, recreate footer sections using Footer Templates (Elementor Pro) or paste footer content into a `Footer` template and style.

Custom CSS / Small tweaks
- To target elements inserted by shortcodes, use the `vajira-` prefixed classes and add rules in `assets/css/main.css`.
- Example CSS snippet (add to `assets/css/main.css`):

.vajira-hero h1 { font-family: 'YourFontName', Georgia, serif; }
.vajira-hero .button { box-shadow: 0 10px 25px rgba(0,0,0,0.15); }

Running the Tailwind build (developer/CLI)
- From the theme root run:

```bash
cd wordpress-theme/vajirarama-theme
npm install
npm run build:css
```

- If `npx tailwindcss` fails due to npm cache permissions, fix by running locally or adjusting ownership of `~/.npm`:

```bash
sudo chown -R $(id -u):$(id -g) ~/.npm
```

or run the build in CI where the environment is clean.

Packaging and verification
- After visual changes and compiled CSS updates, create the production zip from the `wordpress-theme` folder:

```bash
cd wordpress-theme
zip -r ../vajirarama-theme-prod.zip vajirarama-theme -x "*/node_modules/*" "*/src/*" "*/package.json" "*/package-lock.json" "*/tailwind.config.js" "*/postcss.config.js" "*/.git/*"
```

Final notes
- Shortcodes are the fastest way to place sections into Elementor pages — they render server-side and are editable via theme PHP. For full in-Elementor editing (drag/drop styling), rebuild each section as Elementor widgets following the manual steps above and save as a Reusable Section or Template.
- Tell me if you want me to automatically generate Elementor JSON exports for key sections (requires Elementor installed locally and is best done in a running WP environment). I can instead provide exact widget-by-widget steps as above for each section.

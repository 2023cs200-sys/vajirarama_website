Vajirarama Theme — Installation & Build

1) Build Tailwind CSS locally and copy output to `assets/css/main.css`.

Quick local build using Tailwind CLI (requires Node.js):

```bash
# inside the theme folder
npm init -y
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init

# create `src/input.css` with the Tailwind directives:
# @tailwind base;
# @tailwind components;
# @tailwind utilities;

npx tailwindcss -i ./src/input.css -o ./assets/css/main.css --minify
```

2) Install the theme on your WordPress site
- Zip the `vajirarama-theme` folder and upload via Appearance → Themes → Add New → Upload Theme, or copy the folder to `wp-content/themes/` on your server.
- Activate the theme.

3) Use Elementor
- The theme provides shortcodes to insert sections in Elementor or classic editor:
  - `[vajira_hero]`
  - `[vajira_events]`
  - `[vajira_gallery]`

4) Next steps (recommended)
- Replace static content with dynamic content: register custom post types (Events, Gallery), or use ACF/Elementor dynamic tags.
- Add translations, accessibility, and SEO tags.

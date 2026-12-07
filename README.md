# Abdul Raffay Naveed: Portfolio

A single-page portfolio for graphic design, website design and video editing.
Plain HTML, CSS and JS with no build step.

## Adding your work
Everything is listed in `content.js`.

- **Graphic design:** one entry per brand. Put the image in `assets/graphics/` as `.webp`, put a smaller copy (about 720px wide) with the same name in `assets/graphics/thumbs/`, then add the file name (without `.webp`) to that brand's `pieces` list.
- **Website design:** put a full-page export in `assets/websites/` and add an entry. Use `device: "mobile"` for phone designs so they show in a phone frame.
- **Video:** put `.mp4` files (and an optional poster image) in `assets/videos/` and fill in `src`. Slots with an empty `src` show a placeholder.

The hero tile and the service thumbnails pick up your images automatically.

## Preview locally
```
node .claude/serve.js
```
Then open http://localhost:5500

## Publish
Upload the folder as-is to Netlify (drag and drop), Vercel, GitHub Pages or any static host.

## After editing content.js
Run `node build.js`. It copies your work into `index.html` as plain HTML so Google and AI assistants
(ChatGPT, Perplexity, Claude) can read it. Visitors still see the interactive version.

## Before going live
- Replace the relative URLs in the `og:` / `twitter:` tags in `index.html` with full ones (`https://yourdomain/assets/og.jpg`),
  add `<link rel="canonical" href="https://yourdomain/">`, and add a sitemap line to `robots.txt`.
- The FAQ answers also live in a `FAQPage` script in the `<head>`. If you change the FAQ text, change it there too.
- The video section stays hidden until at least one video in `content.js` has a `src`.

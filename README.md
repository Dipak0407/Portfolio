# Dynamic Software Developer Portfolio

A responsive, production-style static portfolio built with separate HTML, CSS and JavaScript files. It keeps the dark technical visual language of the supplied Stitch designs while combining the pages into one complete website.

## Included features

- Responsive desktop, tablet and mobile layout
- Dark and light themes with saved preference
- Sticky navigation and active section tracking
- Scroll fade-up reveal effects with `IntersectionObserver`
- Animated role text and number counters
- Project filters and detailed project modal
- Contact form validation with email-client fallback
- Local SVG project artwork and profile illustrations
- Downloadable résumé placeholder PDF
- Accessibility features, reduced-motion support and semantic HTML
- SEO and Open Graph metadata

## Project structure

```text
index.html
assets/
  css/style.css
  js/main.js
  images/*.svg
  docs/Dipak-Panchbhai-Resume.pdf
```

## Run locally

You can open `index.html` directly. For the most reliable browser behavior, start a local server from this folder:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000`.

## Important customizations

Search and replace these values before publishing:

- `your.email@example.com`
- `https://github.com/`
- `https://www.linkedin.com/`
- Name, location, experience dates and project wording
- Replace `assets/docs/Dipak-Panchbhai-Resume.pdf` with the final résumé

## Publish for a live link

This static project can be deployed to GitHub Pages, Netlify, Vercel, Cloudflare Pages or any normal web server. No build command is required; publish the root folder.

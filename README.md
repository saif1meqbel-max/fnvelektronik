# fnvelektronik.com

The FNV Elektronik website. It's a static site built with [Eleventy](https://www.11ty.dev/)
and deployed to GitHub Pages by the workflow in `.github/workflows/deploy.yml`.

## Working on it

```bash
npm install
npm start        # local preview at http://localhost:8080 with live reload
npm run build    # writes the finished site to _site/
```

## How it's put together

- `src/pages/*.html` holds the body of each page (everything between the nav and the footer).
  The front matter at the top sets the page title in each language and a few options.
- `src/_includes/partials/nav.njk` and `footer.njk` are the shared nav and footer. Change them once
  and every page picks it up.
- `src/_includes/layouts/base.njk` is the page shell (`<head>`, scripts, language links).
- `src/assets/` holds CSS, JS, images and PDFs. They're copied to the site as they are.
  Bump `cssVersion` / `jsVersion` in `src/_data/site.js` after changing `site.css` or `site.js`.

### Languages

Each page is built three times: Turkish at `/`, English at `/en/` and Russian at `/ru/`.
In the source, text is still written side by side like this:

```html
<span data-lang="tr">Hakkımızda</span><span data-lang="en">About Us</span><span data-lang="ru">О нас</span>
```

At build time, the `langStrip` transform in `eleventy.config.js` removes the elements that don't
match each page's language, so `/en/` pages only contain English, and so on. Markup that
`site.js` creates in the browser still carries all three languages and is handled by the CSS
language rules.

### Page options (front matter)

| Key | What it does |
| --- | --- |
| `title.tr` / `title.en` / `title.ru` | Browser tab title per language |
| `navSolid: true` | Nav starts with the solid (light) background |
| `bodyBase` | Extra class on `<body>` (used by the London page) |
| `footer` | Footer variant: `home`, `istanbul`, `london` or `mea`. Leave it out for the standard one |
| `extraScripts` | Extra script files to load after `site.js` |

## Scripts

`scripts/generate-cookie-policy.py` and `scripts/generate-privacy-policy.py` regenerate the
legal pages into `src/pages/`. `scripts/build-home-sections.py` is older and no longer matches the
current homepage markup.

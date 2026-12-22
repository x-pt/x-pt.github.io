# X-PT Website

[![GitHub Pages](https://github.com/x-pt/x-pt.github.io/actions/workflows/pages.yml/badge.svg)](https://github.com/x-pt/x-pt.github.io/actions/workflows/pages.yml)

Source for the [X-PT](https://x-pt.github.io) landing page: a static, dependency-free site for the X Project Template collection.

## Quick Start

No build step is required. Serve the repository root with any static file server:

```bash
python3 -m http.server 8000
```

Then open <http://localhost:8000>.

## Structure

| Path                          | Purpose                                    |
| ----------------------------- | ------------------------------------------ |
| `index.html`                  | Landing page                               |
| `styles.css`                  | Responsive light/dark styles               |
| `script.js`                   | Theme toggle and command copy interactions |
| `favicon.svg`                 | Site icon and brand mark                   |
| `404.html`                    | Custom Not Found page                      |
| `robots.txt` / `sitemap.xml`  | Search engine metadata                     |
| `.github/workflows/pages.yml` | GitHub Pages deployment                    |

## Deployment

Pushes to `main` deploy the static site through GitHub Pages. The `.nojekyll` file serves the site files verbatim.

## Related Projects

- [x-pt/template](https://github.com/x-pt/template) — Cookiecutter templates for Python, Go, Rust, TypeScript, C++, and CUDA.
- [x-pt](https://github.com/x-pt) — Organization profile.

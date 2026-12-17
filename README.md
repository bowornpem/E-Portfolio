# Boworn Pemboon

[View the portfolio](https://bowornpem.github.io/E-Portfolio/)

Learning design, corporate training and education projects in Thailand. This portfolio includes project case studies, a searchable course catalog, articles, videos, workshop photos and certificates.

## Local preview

Run this command at the repository root with Python 3 installed.

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open [the local preview](http://127.0.0.1:8000/). No dependency installation or build step is needed.

## Editing

| File | Contents |
| --- | --- |
| `index.html` | Page sections, project cards, work experience, workshop captions and contact details |
| `portfolio.css` | Typography, layout and responsive styles |
| `portfolio.js` | Project case studies, gallery, navigation, search and filters |
| `catalog.js` | Course titles, descriptions, dates, topics and links |
| `images/`, `article-covers/`, `courses/` | Photos and cover images |
| `certificates/`, `Boworn_Pemboon_Resume.pdf` | Downloadable PDFs |

Keep paths relative to the project root. Match each project card’s `data-project` number to its entry in the `cases` array, starting at zero. Keep the same image paths in the home slideshow and workshop gallery so the captions stay paired with the right photos.

## Deployment

GitHub Pages serves the root of the `main` branch. Changes pushed to that branch update the public site. The font licenses are in `fonts/`.

## Visitors

The footer estimates visitors from 17 December 2026 onward. Each browser profile adds one visit to a shared [CountAPI](https://countapi.mileshilliard.com/) counter on its first successful visit. The last known total is saved locally so repeat visits only read the current count. A new browser or cleared site storage can count again. Browsers that block storage only read the total.

Only the published site makes the request. It uses a fixed public counter key, omits cookies and referrer information, and sends no visitor ID. The total is public and can be changed by others. Use it as an estimate. If the service is unavailable, the footer uses the last known count or hides the counter when none is available.

If the repository is renamed again, update the link above, the production path in `showVisitors` and the fallback course link in `index.html`. Keep the counter key and browser storage key unchanged to preserve the total and avoid counting returning browsers again.

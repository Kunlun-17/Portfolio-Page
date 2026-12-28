# David Profeta — Portfolio

My personal portfolio: client sites, concept builds, two web apps and graphic design work, all in one page.

**Live:** [kunlun-17.github.io/Portfolio-Page](https://kunlun-17.github.io/Portfolio-Page/)

![Hero section on desktop](docs/screenshots/desktop-hero.jpg)

## What's on the page

- **Selected Works** – client websites and unpublished concepts. Each card is the real page running in a sandboxed iframe, not a screenshot, and opens in a viewer that switches between desktop, tablet and mobile sizes.
- **App Development** – a team task tracker and an installment/budget calendar. These are demo copies running on sample data; the production tracker uses Firebase.
- **Graphic Design** – logo and brand work, packaging with an interactive dieline, flyers and invitations.
- **Two ways to browse** – a normal scrolling page, or a slide mode you step through with the keyboard, mouse wheel or swipes.

| Selected Works | App Development | Mobile |
| --- | --- | --- |
| ![Selected Works](docs/screenshots/desktop-selected-works.jpg) | ![App Development](docs/screenshots/desktop-app-development.jpg) | ![Mobile hero](docs/screenshots/mobile-hero.jpg) |

## Built with

Plain HTML, CSS and JavaScript. No framework and no build step. I wanted the page to load fast and stay easy to host anywhere.

Some of the browser APIs doing the work:

- **WebGL** for the animated hero background
- **IntersectionObserver** and **ResizeObserver** for scroll reveals, lazy previews and scaling the iframes
- **Fetch** to load the project list and each project's HTML on demand
- **`srcdoc` iframes** with `sandbox="allow-scripts"` so every demo runs isolated from the main page

The contact form posts to [FormSubmit](https://formsubmit.co/) and falls back to a `mailto:` link if that request fails.

Animations respect `prefers-reduced-motion`, and the cards, viewer and slide mode all work from the keyboard.

## Project structure

```
├── index.html               page markup
├── assets/
│   ├── css/main.css
│   ├── js/
│   │   ├── main.js          everything interactive: modes, viewer, previews, contact form
│   │   └── clients-marquee.js
│   ├── images/
│   │   ├── clients/         logos for the "Trusted by" strip
│   │   ├── design/          graphic design pieces, grouped by client
│   │   ├── profile/
│   │   └── projects/        images used inside the project sites
│   └── docs/                résumé (PDF)
├── data/
│   ├── projects.json        cards in Selected Works
│   └── apps.json            cards and feature lists in App Development
├── projects/                one HTML file per site in Selected Works
├── apps/                    the two app demos
└── docs/screenshots/        images for this README
```

## Running it locally

The page loads its project list with `fetch`, so it has to be served over HTTP. Opening `index.html` straight from the file system shows an empty Selected Works section.

```bash
git clone https://github.com/Kunlun-17/Portfolio-Page.git
cd Portfolio-Page
python3 -m http.server 8000
```

Then open <http://localhost:8000>. `npx serve` works just as well.

## Adding a project

1. Put the site in `projects/` as a single HTML file. Reference images as `../assets/images/projects/<name>/...` so the file also works when opened on its own.
2. Add an entry to `data/projects.json`:

```json
{
  "id": "my-project",
  "title": "Project Name — Short Description",
  "tag": "Business Website",
  "desc": "One or two sentences about what was built.",
  "tech": "HTML5, CSS3, JavaScript",
  "file": "projects/my-project.html"
}
```

The card, filter button, thumbnail and viewer entry are generated from that.

## Deployment

GitHub Pages serves the `main` branch as-is. There's nothing to build.

## Contact

Df.dafreta@gmail.com

## Copyright

© 2026 David Profeta. All rights reserved.

The code and design in this repository are shared so people can see how I work, not for reuse. Client names, logos and photography belong to their respective owners.

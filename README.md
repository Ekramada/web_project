# Lumen Studio — Creative Agency Website

A dark, editorial one-page site for an independent creative studio, built with vanilla HTML, CSS and JavaScript. No frameworks, no build step, no image dependencies.

## Files

```
01-lumen-studio/
├── index.html   → page structure and inline SVG artwork
├── style.css    → full visual system and responsive layout
├── script.js    → all interactions
└── README.md    → this file
```

## How to run

Double-click `index.html` to open it in any modern browser. Everything works from the local file system.

## Features

- **Animated hero** — pointer-parallax orb with orbiting rings, rotating badge and floating service tags
- **Scroll reveals** — sections fade and rise into view via `IntersectionObserver`
- **Animated counters** — studio stats count up when they enter the viewport
- **Filterable portfolio** — filter six projects by Brand / Digital / Motion
- **Case-study dialog** — tap any project to open a detail modal with results, description and tags
- **Testimonial carousel** — previous/next controls, auto-advance every 7 seconds, pauses on hover and respects reduced motion
- **Validated contact form** — inline error messages, accessible labels and a demo success state
- **Live Barcelona clock** in the studio section
- **Fully responsive** — desktop, tablet and mobile layouts with a slide-down menu
- **Accessible** — skip link, semantic landmarks, focus styles, ARIA attributes and reduced-motion support

## Customising

- **Colours and fonts** live at the top of `style.css` in `:root` custom properties.
- **Projects** are in two places: the six cards in `index.html` and the `projects` object in `script.js`.
- **Testimonials** are the three `.quote-slide` elements in `index.html`.
- The contact form is a front-end demo only — connect it to Formspree, Netlify Forms or your own endpoint inside the submit handler in `script.js`.

## Browser support

Chrome, Edge, Firefox and Safari (current versions). Uses `<dialog>`, CSS custom properties, grid, `IntersectionObserver` and `Intl.DateTimeFormat`.

> Fonts load from Google Fonts when online; the site falls back gracefully to Georgia / system fonts offline.

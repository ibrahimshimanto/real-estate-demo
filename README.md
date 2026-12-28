# Real estate demo

A demo website for a property developer: a homepage and an All projects page.
Plain HTML, CSS and JavaScript with GSAP and Lenis. No build step.

## Run it

    python3 -m http.server 8767

Then open http://127.0.0.1:8767

## Good to know

- `projects.js` holds the homes. Entries marked `demo:1` are made up.
- `responsive.css` holds the tablet and phone styles.
- When a CSS or JS file changes, raise the `?v=` number in `index.html` and `results.html`.
- Picture sources and licences: `img/credits.txt`.

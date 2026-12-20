# Kettle Lane · Café landing page

[GitHub Pages](https://abhijit-nanda27.github.io/kettle-lane/) · [Source](https://github.com/abhijit-nanda27/kettle-lane)

Workora Web Development project by Abhijit Nanda. The page uses the Workora starter kit and includes the original automated checks.

![Kettle Lane café homepage with its opening status, a green kettle and a cup of chai](preview.jpg)

## Design decisions

The hero changes from a stack to a two-column layout at 56rem. The navigation opens from a button below 48rem. A separate hours module compares minutes, treats the exact closing minute as closed and skips Tuesdays when looking for the next opening. Times follow the viewer’s local clock.

## Run and verify

Use Node.js 20 or newer. No npm dependencies are needed.

1. Run `node serve.mjs` from the repository root.
2. Open [the local site](http://localhost:8080).
3. Run `node check.mjs` to reproduce the 24 passing kit checks.

## Browser test plan

At 360, 768, 1024 and 1440 pixels, check that the page has no horizontal scroll and that each image loads. Press Tab to reveal the skip link. Follow it to the main content and check each navigation target.

At phone width open Menu and press Escape. Focus should return to the button. Try `?now=2026-12-07T20:45` for the closing warning and `?now=2026-12-08T10:00` for the Tuesday closure.

## Next improvement

Add a simple calculator to compare monthly plans against the cost of individual cups.

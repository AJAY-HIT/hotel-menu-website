# Hotel Malligai · Hotel Menu Website

A mobile-friendly dining menu for a fictional South Indian hotel. Browse 15 dishes in five sections, search by ingredient, filter vegetarian options and print an itemized tray with prices in Indian rupees. The menu uses an original inline SVG illustration and system fonts.

## Try it

Open **index.html** directly or start a local server for consistent browser storage.

```sh
python -m http.server 8181 --bind 127.0.0.1
```

Open [the local menu](http://127.0.0.1:8181). Search for masala dosa, add two and then add a filter coffee. The subtotal should be ₹355. Change categories or reload the page to check that your tray is preserved. Use **Print summary** to print or save a PDF through the browser.

The website is a front-end demo. It does not contact a kitchen, place orders or process payments. The subtotal excludes any additional charges. Sample dish descriptions are not complete ingredient or allergen declarations.

## Implementation

- **menu.js** holds trusted menu data, filters, quantity validation and totals. Each item has a stable ID and an integer price in rupees.
- **app.js** renders the current selection. Only item IDs and quantities are stored in localStorage. Invalid stored items are ignored. If storage is unavailable, the current page still works.
- **style.css** provides a two-column desktop layout, a single-column mobile view and a print stylesheet. Quantities range from zero to 20 per item.

Use Node.js 22+ and run `node --test` for the menu logic. GitHub Actions also runs the Playwright smoke check in Chromium. To reproduce it locally, run the server above, install `npm install --no-save playwright@1.56.1`, then run `npx playwright install chromium` and `node smoke.mjs`.

## Community and license

[How to contribute](CONTRIBUTING.md) · [Report a security concern](SECURITY.md) · [MIT license](LICENSE)

# LENOX Properties

Responsive website foundation for LENOX Properties in Kwale, Delta State.

## Run locally

Use Node.js 20.19+ or 22.12+.

```sh
npm install
npm run dev
```

Open the local address printed by Vite. Run `npm run build` for a production build and `npm run preview` to preview it.

## Project structure

- `src/components` contains navigation, buttons, property cards, image fallbacks and the footer.
- `src/pages` contains the homepage and property listing routes.
- `src/data` contains typed local property data, categories and image paths.
- `src/assets/hero.ts` configures the hero video and poster.
- `src/hooks` and `src/utils` contain section navigation and contact helpers.
- `src/styles` contains the brand system and responsive styles.
- `public/assets` contains the supplied video and property photographs.
- `logo.png` is the supplied LENOX Properties logo.

The listings, addresses and prices are fictional demonstration data. Photos are illustrative. Update `src/data/properties.ts` with approved details and individual photos before publishing real listings. The listing pages support combined search and filters, with details shown in a dialog.

Listing routes are `/properties`, `/properties/lands-for-sale`, `/properties/houses-for-sale` and `/properties/houses-for-rent`. Filter state is reflected in the URL. Run `npm test` with Node.js 24 to check the filtering logic. Production hosting should serve `index.html` for these client-side routes.

The hero uses the supplied video with muted inline playback, a pause control and a poster. Change the paths in `src/assets/hero.ts` to use a new video and poster. Reduced-motion preferences are respected. If video playback is unavailable, the poster or branded background remains visible.

Gotham is the primary font when installed locally. Manrope, loaded from Google Fonts, provides a geometric fallback and Google Sans-inspired supporting typography. No Gotham files are bundled.

To enable licensed Gotham web fonts, place your licensed WOFF2 files in `public/fonts` and add their URLs to the corresponding `@font-face` rules in `src/styles/site.css`. For example, extend the 400-weight source with `url('/fonts/Gotham-Book.woff2') format('woff2')`. Repeat for the weights you have licensed. Only add files covered by your webfont licence.

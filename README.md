# HighLevel trial page

A finished page in React and TypeScript. Everything it needs is in `src/bdr-page`. It uses no libraries besides React.

Run it: `npm install`, then `npm run dev`.

## Copying this page into another project

1. Copy the whole `src/bdr-page` folder, byte for byte, including `assets`. `manifest.json` lists all 27 files with their sizes and SHA-256 fingerprints, so the copy can be checked.
2. Show the default export of `src/bdr-page/TrialPage.tsx` at `/bdr`, with no layout, header, footer, container or padding around it.
3. Set the title and description from `index.html`.

Compare the result with `reference/desktop.png` (1440 wide) and `reference/phone.png` (390 wide). They show the page with animations finished, opened with `?utm_rep=Pablo` at the end of the address.

## What may change

- `links.ts`: the plan selection link and the rep photos.

`?utm_rep=Name` (or `?rep=Name`) in the address puts that first name on the page. Without it, the page says "your rep". `rep.ts` does this.

Leave the rest as it is, including the words. Styles live in `styles`, which `campaign.css` loads in order, and apply to this page only; Tailwind classes may have no effect here. `behavior.ts` runs the animations.

## Still missing

- The plan selection link.
- Rep photos. A yellow note shows in place of the large one.

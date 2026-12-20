# WasteWise — SDG Local Impact Project

**Course:** Web Technology (BIT60124)  
**Topic:** Waste collection schedules and services  
**Area:** Maitidevi, Ward 34, Kathmandu  
**SDG:** 11 — Sustainable Cities and Communities

## Project overview
WasteWise is a one-page directory concept that helps residents explore waste collection schedules and service information in their neighbourhood.

## Features
- Semantic HTML5 structure
- Responsive CSS using Flexbox and Grid
- JSON data loaded with `fetch()`
- Search by service name, locality, category and collection day
- Category filter and fee sorting
- Dynamic summary calculated with `map()`, `filter()` and `reduce()`
- Favourites saved in `localStorage`
- Report/update form with JavaScript validation
- User-added records saved in `localStorage`
- Event delegation on the directory container
- Dark mode preference saved in `localStorage`
- Empty and data-loading error messages

## Files
- `index.html` — page structure
- `style.css` — layout, responsive design and theme
- `script.js` — data loading and interactions
- `data.json` — 15 field-record templates
- `sources.md` — fieldwork source log
- `NETWORK.md` — live website network analysis
- `AI_LOG.md` — AI assistance record
- `DATA_COLLECTION_GUIDE.md` — fieldwork checklist

## Important fieldwork requirement
The 15 entries currently in `data.json` are **blank templates, not real records**. They are included to show the required JSON structure and website behaviour. Before submission, replace all 15 with information you personally collect and verify in Maitidevi. Complete `sources.md` with the source and date for each record. Do not claim template entries are genuine.

## Run the website
The page uses `fetch("data.json")`. Test it through a local web server such as VS Code Live Server, or publish it with GitHub Pages. Opening `index.html` directly as a file may prevent `fetch()` from working.

## Publish
Upload all files to the root of a GitHub repository. In **Settings → Pages**, choose **Deploy from a branch**, branch `main`, folder `/(root)`, then save.

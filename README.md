# Travel journal

Log your trips with photos, notes and a map of the places you visited.

## Run it

Open `index.html` in a browser, or browse to `http://localhost/travel-journal/`
with XAMPP's Apache running. Nothing to install or build.
It needs an internet connection to load the fonts and the map library
(ECharts 4.9.0 and its world map, from the jsDelivr CDN).

## Features

- Trips with a name, dates, notes and photos (pick a cover, swipe through the rest)
- Places from a list of about 140 cities, typed coordinates (`-33.92, 18.42`), or a pin dropped on the map
- Full-width world map with every place pinned, each trip's route drawn between its stops, and zoom buttons (the mouse wheel scrolls the page, not the map)
- Trip cards with the cover photo, or an illustrated landscape when a trip has no photos
- Search, sort, delete with undo, and totals for trips, places, days and photos
- Backup and restore: download the whole journal as a `.json` file and load it back later or in another browser
- Light, dark or automatic colour theme, remembered between visits
- Warns before closing the trip editor with unsaved changes
- Responsive layout; the trip view goes full screen on phones

## Storage

Run locally, trips and photos are saved in the browser's `localStorage`.
Photos are shrunk to about 900 px so they fit. Clearing site data erases the
journal, so use **Download backup** at the bottom of the page now and then.

**Restore from backup** adds the trips in the file to the journal. A trip that
is already there (same id) is replaced by the backup's copy; nothing else is
deleted. Backup files are checked on import, and fields that are invalid are dropped.

When published as a Claude artifact, the page uses the artifact's database and
asset storage instead, so trips follow the signed-in person between devices.

## Files

```
travel-journal/
├── index.html      page markup; links the stylesheet and scripts
├── css/
│   └── style.css   all styles: theme colours, layout, cards, map, dialogs, footer, toast
└── js/
    ├── theme.js    applies the saved colour theme before the page draws (loaded in <head>)
    └── app.js      app logic: rendering, map, trip editor, photos, backup, storage
```

`index.html` loads ECharts and its world map from the CDN before `js/app.js`,
so keep that script order.

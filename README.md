# Travel journal

Log your trips with photos, notes and a map of the places you visited.

## Run it

Open `index.html` in a browser. Nothing to install or build.
It needs an internet connection the first time to load the fonts and the map
library (ECharts 4.9.0 and its world map, from public CDNs).

## Features

- Trips with a name, dates, notes and photos (pick a cover, swipe through the rest)
- Places from a list of about 140 cities, typed coordinates (`-33.92, 18.42`), or a pin dropped on the map
- World map with every place pinned and each trip's route drawn between its stops
- Search, sort, delete with undo, and totals for trips, places, days and photos
- Responsive layout; the trip view goes full screen on phones

## Storage

Run locally, trips and photos are saved in the browser's `localStorage`.
Photos are shrunk to about 900 px so they fit. Clearing site data erases the journal.

When published as a Claude artifact, the page uses the artifact's database and
asset storage instead, so trips follow the signed-in person between devices.

## Files

```
travel-journal/
├── index.html      page markup; links the stylesheet and scripts
├── css/
│   └── style.css   all styles: theme colours, layout, cards, map, dialogs, toast
└── js/
    └── app.js      app logic: rendering, map, trip editor, photos, storage
```

`index.html` loads ECharts and its world map from CDNs before `js/app.js`,
so keep that script order.

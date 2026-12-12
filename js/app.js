{
const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
const safeSrc = u => typeof u === 'string' && /^(https:\/\/|\/_blob\/|data:image\/(jpeg|png|webp);base64,)/.test(u) ? u : '';
const parseDay = s => { const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s || ''); return m ? new Date(+m[1], m[2] - 1, +m[3]) : null; };
const fmtDay = d => d.toLocaleDateString(undefined, {day: 'numeric', month: 'short', year: 'numeric'});
const dateRange = t => { const a = parseDay(t.start), b = parseDay(t.end); if (!a) return 'No dates yet'; if (!b || +a === +b) return fmtDay(a); return fmtDay(a) + ' – ' + fmtDay(b); };
const dayCount = t => { const a = parseDay(t.start), b = parseDay(t.end) || a; return a ? Math.max(1, Math.round((b - a) / 864e5) + 1) : 0; };
const plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;
const monthYear = s => { const d = parseDay(s); return d ? d.toLocaleDateString(undefined, {month: 'short', year: 'numeric'}) : ''; };

/* ---------- Icons ---------- */
const ICONS = {
  pin: '<path d="M12 21s-7-6.1-7-11.5A7 7 0 0 1 19 9.5C19 14.9 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
  cal: '<rect x="3.5" y="5" width="17" height="15" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
  camera: '<path d="M4 8.5h3.2L9 6h6l1.8 2.5H20V19H4z"/><circle cx="12" cy="13.5" r="3.3"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  minus: '<path d="M5 12h14"/>',
  search: '<circle cx="11" cy="11" r="6.5"/><path d="m20 20-4.2-4.2"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M4.6 4.6 6 6M18 18l1.4 1.4M2.5 12h2M19.5 12h2M4.6 19.4 6 18M18 6l1.4-1.4"/>',
  moon: '<path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z"/>',
  auto: '<circle cx="12" cy="12" r="8.5"/><path d="M12 3.5a8.5 8.5 0 0 1 0 17z" fill="currentColor"/>',
  x: '<path d="M6 6l12 12M18 6 6 18"/>',
  download: '<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>',
  upload: '<path d="M12 16V5M7 10l5-5 5 5M5 20h14"/>',
  left: '<path d="m15 6-6 6 6 6"/>',
  right: '<path d="m9 6 6 6-6 6"/>',
  globe: '<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.5 2.6 3.6 5.4 3.6 8.5s-1.1 5.9-3.6 8.5c-2.5-2.6-3.6-5.4-3.6-8.5s1.1-5.9 3.6-8.5z"/>',
  edit: '<path d="M4 20h4L19 9a2.8 2.8 0 0 0-4-4L4 16z"/>',
  trash: '<path d="M4 7h16M9.5 7V4.5h5V7M6 7l1 13h10l1-13"/>',
  clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>'
};
const ic = n => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${ICONS[n] || ''}</svg>`;
const hydrateIcons = root => root.querySelectorAll('i[data-ic]').forEach(el => { el.outerHTML = ic(el.dataset.ic); });
hydrateIcons(document);

/* ---------- Illustrated covers for trips without photos ---------- */
/* sky top, sky bottom, sun, far hills, middle hills, near hills */
const SCENES = [
  ['#ff9f7a', '#ffe0c2', '#fff6e6', '#eaa286', '#c8695a', '#7c3a44'],
  ['#6fc2e6', '#d6f1f8', '#fffbe0', '#8cc4ad', '#4f9a83', '#24604f'],
  ['#2f3b6e', '#d0768f', '#ffd6a3', '#6a5285', '#433863', '#211c3c'],
  ['#86cde6', '#ecf8fc', '#ffffff', '#a8cfdd', '#5f9fb8', '#2b6984'],
  ['#f3b85e', '#fde7bb', '#fff8e6', '#dda05a', '#b1713a', '#6e4224'],
  ['#ff8566', '#ffd1ae', '#fff2e2', '#f29a86', '#13707c', '#0b4553']
];
let artN = 0;
function coverArt(t) {
  let h = 0; for (const c of t.id || t.title || '') h = (h * 31 + c.charCodeAt(0)) >>> 0;
  const [s0, s1, sun, f1, f2, f3] = SCENES[h % SCENES.length];
  const v = k => (h >> k) % 30, g = 'sky' + (++artN);
  return `<svg viewBox="0 0 400 250" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${s0}"/><stop offset="1" stop-color="${s1}"/></linearGradient></defs>`
    + `<rect width="400" height="250" fill="url(#${g})"/>`
    + `<circle cx="${90 + (h % 220)}" cy="${78 + v(3)}" r="${30 + v(5) / 3}" fill="${sun}" opacity=".95"/>`
    + `<path d="M0 ${150 + v(2)} C70 ${112 + v(4)} 120 ${118 + v(6)} 180 ${146 + v(8)} S300 ${104 + v(10)} 400 ${136 + v(12)} V250 H0Z" fill="${f1}"/>`
    + `<path d="M0 ${192 + v(7)} C80 ${158 + v(9)} 150 ${170 + v(11)} 220 ${190 + v(13)} S340 ${156 + v(15)} 400 ${180 + v(1)} V250 H0Z" fill="${f2}"/>`
    + `<path d="M0 ${228 + v(4) / 2} C100 ${204 + v(6)} 180 ${212 + v(8)} 260 ${230} S370 ${210 + v(10)} 400 ${222} V250 H0Z" fill="${f3}"/></svg>`;
}

/* City lookup: name|country|lat|lng */
const CITIES = `Cape Town|South Africa|-33.92|18.42;Johannesburg|South Africa|-26.2|28.05;Durban|South Africa|-29.86|31.03;Pretoria|South Africa|-25.75|28.19;Port Elizabeth|South Africa|-33.96|25.6;Stellenbosch|South Africa|-33.93|18.86;Knysna|South Africa|-34.04|23.05;Mossel Bay|South Africa|-34.18|22.15;Plettenberg Bay|South Africa|-34.05|23.37;Hermanus|South Africa|-34.42|19.24;Kruger National Park|South Africa|-24|31.49;Windhoek|Namibia|-22.56|17.08;Swakopmund|Namibia|-22.68|14.53;Gaborone|Botswana|-24.65|25.91;Maun|Botswana|-19.98|23.42;Victoria Falls|Zimbabwe|-17.93|25.84;Maputo|Mozambique|-25.97|32.57;Nairobi|Kenya|-1.29|36.82;Zanzibar|Tanzania|-6.16|39.2;Kigali|Rwanda|-1.95|30.06;Addis Ababa|Ethiopia|9.03|38.74;Lagos|Nigeria|6.52|3.38;Accra|Ghana|5.6|-0.19;Dakar|Senegal|14.72|-17.47;Marrakesh|Morocco|31.63|-8;Cairo|Egypt|30.04|31.24;Mauritius|Mauritius|-20.35|57.55;London|United Kingdom|51.51|-0.13;Edinburgh|United Kingdom|55.95|-3.19;Dublin|Ireland|53.35|-6.26;Paris|France|48.86|2.35;Nice|France|43.7|7.27;Lyon|France|45.76|4.84;Amsterdam|Netherlands|52.37|4.9;Brussels|Belgium|50.85|4.35;Berlin|Germany|52.52|13.4;Munich|Germany|48.14|11.58;Zurich|Switzerland|47.38|8.54;Vienna|Austria|48.21|16.37;Prague|Czechia|50.08|14.44;Budapest|Hungary|47.5|19.04;Krakow|Poland|50.06|19.94;Copenhagen|Denmark|55.68|12.57;Stockholm|Sweden|59.33|18.07;Oslo|Norway|59.91|10.75;Helsinki|Finland|60.17|24.94;Reykjavik|Iceland|64.15|-21.94;Madrid|Spain|40.42|-3.7;Barcelona|Spain|41.39|2.17;Seville|Spain|37.39|-5.98;Lisbon|Portugal|38.72|-9.14;Porto|Portugal|41.15|-8.61;Rome|Italy|41.9|12.5;Florence|Italy|43.77|11.26;Venice|Italy|45.44|12.32;Milan|Italy|45.46|9.19;Naples|Italy|40.85|14.27;Athens|Greece|37.98|23.73;Santorini|Greece|36.39|25.46;Istanbul|Türkiye|41.01|28.98;Dubrovnik|Croatia|42.65|18.09;Dubai|United Arab Emirates|25.2|55.27;Abu Dhabi|United Arab Emirates|24.45|54.38;Doha|Qatar|25.29|51.53;Tel Aviv|Israel|32.09|34.78;Amman|Jordan|31.95|35.93;Mumbai|India|19.08|72.88;Delhi|India|28.61|77.21;Goa|India|15.5|73.83;Jaipur|India|26.91|75.79;Kathmandu|Nepal|27.72|85.32;Colombo|Sri Lanka|6.93|79.86;Malé|Maldives|4.18|73.51;Bangkok|Thailand|13.76|100.5;Chiang Mai|Thailand|18.79|98.98;Phuket|Thailand|7.88|98.39;Hanoi|Vietnam|21.03|105.85;Ho Chi Minh City|Vietnam|10.82|106.63;Siem Reap|Cambodia|13.36|103.86;Singapore|Singapore|1.35|103.82;Kuala Lumpur|Malaysia|3.14|101.69;Bali|Indonesia|-8.41|115.19;Manila|Philippines|14.6|120.98;Hong Kong|China|22.32|114.17;Shanghai|China|31.23|121.47;Beijing|China|39.9|116.41;Seoul|South Korea|37.57|126.98;Tokyo|Japan|35.68|139.69;Kyoto|Japan|35.01|135.77;Osaka|Japan|34.69|135.5;Sydney|Australia|-33.87|151.21;Melbourne|Australia|-37.81|144.96;Brisbane|Australia|-27.47|153.03;Perth|Australia|-31.95|115.86;Cairns|Australia|-16.92|145.77;Auckland|New Zealand|-36.85|174.76;Queenstown|New Zealand|-45.03|168.66;New York|United States|40.71|-74.01;Los Angeles|United States|34.05|-118.24;San Francisco|United States|37.77|-122.42;Chicago|United States|41.88|-87.63;Miami|United States|25.76|-80.19;Las Vegas|United States|36.17|-115.14;New Orleans|United States|29.95|-90.07;Honolulu|United States|21.31|-157.86;Seattle|United States|47.61|-122.33;Toronto|Canada|43.65|-79.38;Vancouver|Canada|49.28|-123.12;Montreal|Canada|45.5|-73.57;Mexico City|Mexico|19.43|-99.13;Cancún|Mexico|21.16|-86.85;Havana|Cuba|23.11|-82.37;Lima|Peru|-12.05|-77.04;Cusco|Peru|-13.53|-71.97;Bogotá|Colombia|4.71|-74.07;Cartagena|Colombia|10.39|-75.48;Rio de Janeiro|Brazil|-22.91|-43.17;São Paulo|Brazil|-23.55|-46.63;Buenos Aires|Argentina|-34.6|-58.38;Santiago|Chile|-33.45|-70.67`
  .split(';').map(r => { const [n, c, la, lo] = r.split('|'); return {n, c, lat: +la, lng: +lo}; });
$('#cities').innerHTML = CITIES.map(c => `<option value="${esc(c.n + ', ' + c.c)}">`).join('');
const findCity = s => { const k = s.trim().toLowerCase(); return CITIES.find(c => (c.n + ', ' + c.c).toLowerCase() === k) || CITIES.find(c => c.n.toLowerCase() === k.split(',')[0].trim()); };

/* Shown only while the journal is empty; never saved. */
const SAMPLES = [
  {id: 's1', title: 'Garden Route road trip', start: '2026-04-03', end: '2026-04-10', notes: 'Drove from Mossel Bay to Plett with the windows down.\nOysters in Knysna, whales off the coast, and far too many padstal pies.', places: [{name: 'Mossel Bay', lat: -34.18, lng: 22.15}, {name: 'Knysna', lat: -34.04, lng: 23.05}, {name: 'Plettenberg Bay', lat: -34.05, lng: 23.37}], photos: []},
  {id: 's2', title: 'Lisbon and Porto by train', start: '2025-10-12', end: '2025-10-19', notes: 'Pastéis de nata every morning. Tram 28 was packed, the walk up to the castle was worth it.', places: [{name: 'Lisbon', lat: 38.72, lng: -9.14}, {name: 'Porto', lat: 41.15, lng: -8.61}], photos: []},
  {id: 's3', title: 'Kyoto in autumn', start: '2025-11-20', end: '2025-11-26', notes: 'Maple leaves at Eikando, a dawn walk through Fushimi Inari before the crowds.', places: [{name: 'Osaka', lat: 34.69, lng: 135.5}, {name: 'Kyoto', lat: 35.01, lng: 135.77}], photos: []}
];

let trips = [], ready = false, store = null, assets = null, showingSamples = false;
const list = () => showingSamples ? SAMPLES : trips;
const byId = id => list().find(t => t.id === id);

/* ---------- Rendering ---------- */
function render() {
  const all = list();
  const real = showingSamples ? [] : trips;
  const nPlaces = new Set(real.flatMap(t => (t.places || []).map(p => p.name.toLowerCase()))).size;
  $('#sTrips').textContent = real.length;
  $('#sPlaces').textContent = nPlaces;
  $('#sDays').textContent = real.reduce((n, t) => n + dayCount(t), 0);
  $('#sPhotos').textContent = real.reduce((n, t) => n + (t.photos || []).length, 0);
  const first = real.map(t => t.start).filter(Boolean).sort()[0];
  $('#sum').textContent = !ready ? 'Opening your journal…'
    : showingSamples ? 'Add your first trip and it will be pinned here, with its route drawn between stops.'
    : `${plural(real.length, 'trip')} to ${plural(nPlaces, 'place')}${first ? ' since ' + monthYear(first) : ''}.`;
  $('#count').textContent = all.length ? all.length : '';

  const q = $('#q').value.trim().toLowerCase();
  let shown = all.filter(t => !q || [t.title, t.notes, ...(t.places || []).map(p => p.name)].join(' ').toLowerCase().includes(q));
  const s = $('#sort').value;
  const byTitle = (a, b) => a.title.localeCompare(b.title);
  const byDate = (a, b) => (a.start || '').localeCompare(b.start || '');
  shown.sort(s === 'az' ? byTitle : s === 'old' ? (a, b) => byDate(a, b) || byTitle(a, b) : (a, b) => byDate(b, a) || byTitle(a, b));

  $('#grid').innerHTML = shown.length ? shown.map(t => {
    const ph = (t.photos || [])[t.cover || 0] || (t.photos || [])[0];
    const src = ph && safeSrc(ph.url);
    const cov = src ? `<img src="${esc(src)}" alt="" loading="lazy">` : coverArt(t);
    const ps = t.places || [], nph = (t.photos || []).length, days = dayCount(t);
    const route = ps.length ? `<p class="route">${ic('pin')}<span>${ps.map(p => esc(p.name)).join(' → ')}</span></p>` : '';
    const foot = [days ? `<span>${ic('clock')}${plural(days, 'day')}</span>` : `<span>${ic('cal')}No dates yet</span>`, nph ? `<span>${ic('camera')}${plural(nph, 'photo')}</span>` : ''].join('');
    return `<article class="card"><div class="cimg">${cov}${t.start ? `<span class="badge">${esc(monthYear(t.start))}</span>` : ''}${showingSamples ? '<span class="tag">Sample</span>' : ''}</div>`
      + `<div class="cbody"><h3><button class="open" data-open="${esc(t.id)}">${esc(t.title)}</button></h3>${route}${t.notes ? `<p class="ex">${esc(t.notes)}</p>` : ''}<div class="cfoot">${foot}</div></div></article>`;
  }).join('') : q
    ? `<div class="empty">${ic('search')}<b>No trips match “${esc(q)}”</b><button type="button" id="clearQ">Clear search</button></div>`
    : `<div class="empty">${ic('pin')}<b>No trips yet</b><span>Add your first trip to start your map.</span></div>`;
  drawMap();
}

function setStatus(msg, warn) { const el = $('#status'); el.textContent = msg; el.classList.toggle('warn', !!warn); }

/* ---------- Map ---------- */
let chart = null, pick = null;
const col = id => getComputedStyle($(id)).color;
function mapTheme() { return {land: col('#pLand'), line: col('#pLine'), hi: col('#pHi'), ink: col('#pInk'), card: col('#pCard')}; }
const hasMap = () => window.echarts && echarts.getMap && echarts.getMap('world');

function mapOption(ts, focus) {
  const c = mapTheme();
  const pts = [], lines = [];
  ts.forEach(t => {
    const ps = (t.places || []).filter(p => isFinite(p.lat) && isFinite(p.lng));
    ps.forEach(p => pts.push({name: p.name, value: [p.lng, p.lat], tripId: t.id, trip: t.title}));
    for (let i = 1; i < ps.length; i++) lines.push({coords: [[ps[i - 1].lng, ps[i - 1].lat], [ps[i].lng, ps[i].lat]]});
  });
  const geo = {map: 'world', roam: true, scaleLimit: {min: 1, max: 40}, label: {show: false}, itemStyle: {areaColor: c.land, borderColor: c.line, borderWidth: .6}, emphasis: {label: {show: false}, itemStyle: {areaColor: c.hi}}};
  if (focus) { geo.center = focus.center; geo.zoom = focus.zoom; } else { geo.zoom = 1.2; geo.center = [15, 18]; }
  return {
    tooltip: {trigger: 'item', backgroundColor: c.card, borderColor: c.line, borderWidth: 1, padding: [8, 12], textStyle: {color: c.ink, fontFamily: 'Plus Jakarta Sans, system-ui, sans-serif'}, extraCssText: 'border-radius:12px;box-shadow:0 10px 30px rgba(0,0,0,.15)', formatter: p => /catter$/.test(p.seriesType) ?`<b>${esc(p.data.name)}</b><br><span style="opacity:.7">${esc(p.data.trip)}</span>` : ''},
    geo,
    series: [
      {type: 'lines', coordinateSystem: 'geo', silent: true, data: lines, lineStyle: {color: '#ff5a3c', width: 2, type: 'dashed', opacity: .85, curveness: .2}},
      {type: 'effectScatter', coordinateSystem: 'geo', data: pts, symbolSize: 11, rippleEffect: {scale: 2.6, brushType: 'stroke'}, showEffectOn: 'emphasis', itemStyle: {color: '#ff5a3c', borderColor: '#fff', borderWidth: 2.5, shadowBlur: 6, shadowColor: 'rgba(0,0,0,.25)'}, emphasis: {label: {show: true, formatter: p => p.data.name, position: 'top', color: c.ink, fontWeight: 700, fontFamily: 'Plus Jakarta Sans, system-ui, sans-serif'}}}
    ]
  };
}

function drawMap(focus) {
  if (!hasMap()) { $('#mapNote').textContent = 'The map could not load. Your trips are still listed below.'; return; }
  $('#mapNote').classList.add('hide');
  if (!chart) {
    chart = echarts.init($('#map'));
    chart.on('click', p => { if (/catter$/.test(p.seriesType) && p.data) openView(p.data.tripId); });
    let wasWide = panelBeside();
    const mapRO = new ResizeObserver(() => { chart.resize(); if (panelBeside() !== wasWide) { wasWide = panelBeside(); chart._drawn = false; drawMap(); } });
    mapRO.observe($('#map'));
  }
  const opt = mapOption(list(), focus);
  /* Mouse wheel scrolls the page, not the map (zoom with the buttons); touch can pinch and drag. */
  opt.geo.roam = matchMedia('(pointer: coarse)').matches ? true : 'move';
  /* Keep the map clear of the summary panel when it floats over the left side */
  Object.assign(opt.geo, panelBeside() ? {left: 440, right: 24, top: 24, bottom: 24} : {left: 12, right: 12, top: 16, bottom: 56});
  if (!focus) { opt.geo.zoom = 1; opt.geo.center = [12, 22]; }
  if (!focus && chart._drawn) { delete opt.geo.center; delete opt.geo.zoom; }
  chart.setOption(opt);
  chart._drawn = true;
}
const panelBeside = () => innerWidth > 860;
function zoomBy(k) {
  if (!chart) return;
  const z = chart.getOption().geo[0].zoom || 1.2;
  chart.setOption({geo: {zoom: Math.min(40, Math.max(1, z * k))}});
}
$('#zIn').addEventListener('click', () => zoomBy(1.6));
$('#zOut').addEventListener('click', () => zoomBy(1 / 1.6));
$('#zFit').addEventListener('click', () => { if (chart) { chart._drawn = false; drawMap(); } });
function focusPlace(p) {
  if (!chart) return;
  drawMap({center: [p.lng, p.lat], zoom: 6});
  $('#top').scrollIntoView({behavior: 'smooth', block: 'start'});
}

/* ---------- View dialog ---------- */
let viewing = null, delArmed = false;
function openView(id) {
  const t = byId(id); if (!t) return;
  viewing = t; delArmed = false;
  $('#vTitle').textContent = t.title;
  const days = dayCount(t), nph = (t.photos || []).length;
  $('#vMeta').innerHTML = `<span>${ic('cal')}${esc(dateRange(t))}</span>${days ? `<span>${ic('clock')}${plural(days, 'day')}</span>` : ''}<span>${ic('pin')}${plural((t.places || []).length, 'place')}</span>${nph ? `<span>${ic('camera')}${plural(nph, 'photo')}</span>` : ''}`;
  const photos = (t.photos || []).map(p => safeSrc(p.url)).filter(Boolean);
  $('#vGal').innerHTML = photos.length
    ? `<div class="gal" id="gal" tabindex="0" aria-label="Photos">${photos.map((u, i) => `<img src="${esc(u)}" alt="Photo ${i + 1} of ${photos.length}">`).join('')}</div>${photos.length > 1 ? `<div class="galnav"><button class="icon" data-g="-1" aria-label="Previous photo">${ic('left')}</button><button class="icon" data-g="1" aria-label="Next photo">${ic('right')}</button></div>` : ''}`
    : `<div class="vart">${coverArt(t)}</div>`;
  $('#vPlaces').innerHTML = (t.places || []).length ? t.places.map((p, i) => `<button class="chip go" data-place="${i}">${ic('pin')}${esc(p.name)}</button>`).join('') : '<span class="hint">No places added.</span>';
  $('#vNotes').textContent = t.notes || '';
  $('#vNotesWrap').classList.toggle('hide', !t.notes);
  $('#vEdit').classList.toggle('hide', showingSamples);
  $('#vDel').classList.toggle('hide', showingSamples);
  $('#vDel').classList.remove('armed');
  $('#vDel span').textContent = 'Delete';
  $('#view').showModal();
}
function galStep(d) { const g = $('#gal'); if (g) g.scrollBy({left: d * g.clientWidth, behavior: 'smooth'}); }
$('#vGal').addEventListener('click', e => { const b = e.target.closest('[data-g]'); if (b) galStep(+b.dataset.g); });
$('#vGal').addEventListener('keydown', e => { if (e.key === 'ArrowRight') galStep(1); if (e.key === 'ArrowLeft') galStep(-1); });
$('#vPlaces').addEventListener('click', e => { const b = e.target.closest('[data-place]'); if (!b) return; const p = viewing.places[+b.dataset.place]; $('#view').close(); focusPlace(p); });
$('#vEdit').addEventListener('click', () => { const t = viewing; $('#view').close(); openEditor(t); });
$('#vDel').addEventListener('click', async () => {
  if (!delArmed) { delArmed = true; $('#vDel').classList.add('armed'); $('#vDel span').textContent = 'Tap again to delete'; return; }
  const t = viewing; $('#view').close();
  try { await store.remove(t.id); toast(`Deleted “${t.title}”`, () => store.save(t)); }
  catch (e) { setStatus('Could not delete that trip. ' + (e && e.message || ''), true); }
});

/* ---------- Editor ---------- */
let draft = null, busy = 0;
function openEditor(t) {
  draft = t ? JSON.parse(JSON.stringify(t)) : {id: uid(), title: '', start: '', end: '', notes: '', places: [], photos: [], cover: 0, created: Date.now()};
  $('#eTitle').textContent = t ? 'Edit trip' : 'New trip';
  $('#fTitle').value = draft.title; $('#fStart').value = draft.start; $('#fEnd').value = draft.end; $('#fNotes').value = draft.notes;
  $('#fPlace').value = ''; $('#eErr').textContent = '';
  $('#fEnd').min = draft.start || '';
  $('#photoHint').textContent = assets ? '' : 'Photos are shrunk to keep your journal small.';
  edPlaces(); edPhotos();
  edSnapshot = edState();
  $('#ed').showModal();
  if (hasMap()) {
    if (!pick) {
      pick = echarts.init($('#pick'));
      pick.getZr().on('click', e => {
        const ll = pick.convertFromPixel('geo', [e.offsetX, e.offsetY]);
        if (!ll || !isFinite(ll[0])) return;
        const name = $('#fPlace').value.trim() || 'Pin ' + (draft.places.length + 1);
        addPlace({name, lat: +ll[1].toFixed(4), lng: +ll[0].toFixed(4)});
      });
    }
    pick.resize(); drawPick(true);
  } else { $('#pick').classList.add('hide'); $('#pickHint').textContent = 'Type a city from the list, or coordinates like -33.92, 18.42.'; }
}
/* Unsaved-changes guard: compare the form against how it looked when opened */
let edSnapshot = '', edSaved = false;
const edState = () => JSON.stringify([draft.places, draft.photos, draft.cover, $('#fTitle').value, $('#fStart').value, $('#fEnd').value, $('#fNotes').value]);
const okToCloseEditor = () => edSaved || edState() === edSnapshot || confirm('Discard your changes to this trip?');
$('#ed').addEventListener('cancel', e => { if (!okToCloseEditor()) e.preventDefault(); });
$('#ed').addEventListener('close', () => { edSaved = false; });
$('#fStart').addEventListener('input', () => {
  $('#fEnd').min = $('#fStart').value;
  if ($('#fStart').value && (!$('#fEnd').value || $('#fEnd').value < $('#fStart').value)) $('#fEnd').value = $('#fStart').value;
});

function drawPick(fit) {
  if (!pick) return;
  const ps = draft.places;
  let focus;
  if (fit && ps.length) { const p = ps[ps.length - 1]; focus = {center: [p.lng, p.lat], zoom: 4}; }
  const o = mapOption([draft], focus || (fit ? {center: [15, 18], zoom: 1.2} : null));
  if (!fit) { delete o.geo.center; delete o.geo.zoom; }
  o.series[1].silent = true;
  pick.setOption(o);
}
function edPlaces() {
  $('#fPlaces').innerHTML = draft.places.map((p, i) => `<span class="chip">${ic('pin')}${esc(p.name)}<button type="button" data-rm="${i}" aria-label="Remove ${esc(p.name)}">${ic('x')}</button></span>`).join('') || '<span class="hint">None yet. Add a city or tap the map.</span>';
}
function addPlace(p) { draft.places.push(p); $('#fPlace').value = ''; $('#eErr').textContent = ''; edPlaces(); drawPick(false); }
$('#fPlaces').addEventListener('click', e => { const b = e.target.closest('[data-rm]'); if (!b) return; draft.places.splice(+b.dataset.rm, 1); edPlaces(); drawPick(false); });
function tryAdd() {
  const v = $('#fPlace').value.trim(); if (!v) return;
  const m = /^(-?\d+(?:\.\d+)?)\s*,\s*(-?\d+(?:\.\d+)?)$/.exec(v);
  if (m && Math.abs(+m[1]) <= 90 && Math.abs(+m[2]) <= 180) return addPlace({name: v, lat: +m[1], lng: +m[2]});
  const c = findCity(v);
  if (c) { addPlace({name: c.n, lat: c.lat, lng: c.lng}); drawPick(true); return; }
  $('#eErr').textContent = `“${v}” isn't in the city list — tap the map where it is and it'll be pinned with that name.`;
}
$('#fAdd').addEventListener('click', tryAdd);
$('#fPlace').addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); tryAdd(); } });
$('#fPlace').addEventListener('change', () => { if (findCity($('#fPlace').value)) tryAdd(); });

function edPhotos() {
  $('#fPhotos').innerHTML = draft.photos.map((p, i) => { const u = safeSrc(p.url); return u ? `<div class="th${i === (draft.cover || 0) ? ' cov' : ''}"><img src="${esc(u)}" alt="Photo ${i + 1}"><div><button type="button" data-cov="${i}">${i === (draft.cover || 0) ? 'Cover' : 'Set cover'}</button><button type="button" data-del="${i}" aria-label="Remove photo ${i + 1}">Remove</button></div></div>` : ''; }).join('');
}
$('#fPhotos').addEventListener('click', e => {
  const c = e.target.closest('[data-cov]'), d = e.target.closest('[data-del]');
  if (c) draft.cover = +c.dataset.cov;
  if (d) { const i = +d.dataset.del; draft.photos.splice(i, 1); if ((draft.cover || 0) >= draft.photos.length) draft.cover = 0; }
  edPhotos();
});
function shrink(file, max, q) {
  return new Promise((res, rej) => {
    const img = new Image(), url = URL.createObjectURL(file);
    img.onload = () => {
      const k = Math.min(1, max / Math.max(img.width, img.height));
      const cv = document.createElement('canvas'); cv.width = Math.round(img.width * k); cv.height = Math.round(img.height * k);
      cv.getContext('2d').drawImage(img, 0, 0, cv.width, cv.height); URL.revokeObjectURL(url);
      cv.toBlob(b => b ? res(b) : rej(new Error('Could not read that image')), 'image/jpeg', q);
    };
    img.onerror = () => { URL.revokeObjectURL(url); rej(new Error('Could not read that image')); };
    img.src = url;
  });
}
const toData = b => new Promise(r => { const f = new FileReader(); f.onload = () => r(f.result); f.readAsDataURL(b); });
function setBusy(d) { busy += d; $('#eSave').disabled = busy > 0; $('#eSave').textContent = busy > 0 ? 'Adding photos…' : 'Save trip'; }
$('#fFile').addEventListener('change', async e => {
  const files = [...e.target.files]; e.target.value = '';
  for (const f of files) {
    setBusy(1);
    try {
      if (assets) {
        const r = await assets.upload(await shrink(f, 1800, .86));
        draft.photos.push({id: r.id, url: r.url || '/_blob/' + r.id});
      } else {
        const u = await toData(await shrink(f, 900, .7));
        if (JSON.stringify(draft).length + u.length > 230000) { $('#eErr').textContent = 'That trip is full — remove a photo to add more.'; setBusy(-1); break; }
        draft.photos.push({url: u});
      }
      edPhotos();
    } catch (err) { $('#eErr').textContent = (err && err.message) || 'A photo could not be added.'; }
    setBusy(-1);
  }
});
$('#eForm').addEventListener('submit', async e => {
  e.preventDefault();
  draft.title = $('#fTitle').value.trim(); draft.start = $('#fStart').value; draft.end = $('#fEnd').value; draft.notes = $('#fNotes').value.trim();
  if (!draft.title) { $('#eErr').textContent = 'Give the trip a name.'; $('#fTitle').focus(); return; }
  if (draft.start && draft.end && draft.end < draft.start) { $('#eErr').textContent = 'The end date is before the start date.'; return; }
  draft.updated = Date.now();
  $('#eSave').disabled = true;
  try { await store.save(draft); edSaved = true; $('#ed').close(); toast(`Saved “${draft.title}”`); }
  catch (err) { $('#eErr').textContent = err && err.code === 'quota_exceeded' ? 'Storage is full. Delete a trip or some photos and try again.' : 'Could not save. ' + ((err && err.message) || ''); }
  $('#eSave').disabled = false;
});

/* ---------- Shared UI ---------- */
document.addEventListener('click', e => {
  const o = e.target.closest('[data-open]'); if (o) openView(o.dataset.open);
  const c = e.target.closest('[data-close]');
  if (c) { const d = c.closest('dialog'); if (d.id !== 'ed' || okToCloseEditor()) d.close(); }
  if (e.target.closest('#clearQ')) { $('#q').value = ''; render(); $('#q').focus(); }
});

/* ---------- Theme ---------- */
const THEME_ICON = {auto: 'auto', light: 'sun', dark: 'moon'};
function showTheme() {
  const t = document.documentElement.dataset.theme || 'auto';
  const label = 'Colour theme: ' + (t === 'auto' ? 'matches your device' : t) + '. Click to change.';
  $('#themeBtn').innerHTML = ic(THEME_ICON[t]);
  $('#themeBtn').setAttribute('aria-label', label);
  $('#themeBtn').title = label;
}
$('#year').textContent = new Date().getFullYear();
$('#themeBtn').addEventListener('click', () => {
  const order = ['auto', 'light', 'dark'];
  const next = order[(order.indexOf(document.documentElement.dataset.theme || 'auto') + 1) % 3];
  if (next === 'auto') delete document.documentElement.dataset.theme; else document.documentElement.dataset.theme = next;
  try { if (next === 'auto') localStorage.removeItem('travel-journal-theme'); else localStorage.setItem('travel-journal-theme', next); } catch (e) {}
  showTheme();
});
showTheme();

/* ---------- Backup and restore ---------- */
$('#exportBtn').addEventListener('click', () => {
  if (showingSamples || !trips.length) { toast('Nothing to back up yet — add a trip first.'); return; }
  const data = {app: 'travel-journal', version: 1, exported: new Date().toISOString(), trips};
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([JSON.stringify(data, null, 1)], {type: 'application/json'}));
  a.download = `travel-journal-${new Date().toISOString().slice(0, 10)}.json`;
  document.body.append(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  toast(`Backup downloaded (${trips.length} trip${trips.length === 1 ? '' : 's'})`);
});

const isDay = s => typeof s === 'string' && !!parseDay(s);
function cleanTrip(t) {
  if (!t || typeof t !== 'object' || typeof t.title !== 'string' || !t.title.trim()) return null;
  return {
    id: typeof t.id === 'string' && t.id ? t.id.slice(0, 64) : uid(),
    title: t.title.trim().slice(0, 80),
    start: isDay(t.start) ? t.start : '',
    end: isDay(t.end) ? t.end : '',
    notes: typeof t.notes === 'string' ? t.notes : '',
    places: (Array.isArray(t.places) ? t.places : [])
      .filter(p => p && typeof p.name === 'string' && isFinite(p.lat) && isFinite(p.lng))
      .map(p => ({name: p.name.slice(0, 120), lat: +p.lat, lng: +p.lng})),
    photos: (Array.isArray(t.photos) ? t.photos : []).filter(p => p && safeSrc(p.url)).map(p => p.id ? {id: String(p.id), url: p.url} : {url: p.url}),
    cover: Number.isInteger(t.cover) ? t.cover : 0,
    created: +t.created || Date.now(),
    updated: Date.now()
  };
}
$('#importFile').addEventListener('change', async e => {
  const f = e.target.files[0]; e.target.value = '';
  if (!f) return;
  if (!ready) { toast('Your journal is still loading — try again in a moment.'); return; }
  let incoming;
  try {
    const data = JSON.parse(await f.text());
    incoming = (Array.isArray(data) ? data : data && data.trips || []).map(cleanTrip).filter(Boolean);
  } catch (err) { toast('That file is not a travel journal backup.'); return; }
  if (!incoming.length) { toast('No trips found in that file.'); return; }
  const existing = new Set(trips.map(t => t.id));
  const replacing = incoming.filter(t => existing.has(t.id)).length;
  const msg = `Restore ${incoming.length} trip${incoming.length === 1 ? '' : 's'} from this backup?` + (replacing ? `\n\n${replacing} of them already exist here and will be replaced with the backup's version.` : '');
  if (!confirm(msg)) return;
  try { await store.saveMany(incoming); toast(`Restored ${incoming.length} trip${incoming.length === 1 ? '' : 's'}`); }
  catch (err) { setStatus('Could not restore the backup. ' + ((err && err.message) || ''), true); }
});
$('#newBtn').addEventListener('click', () => openEditor(null));
$('#q').addEventListener('input', render);
$('#sort').addEventListener('change', render);
let tTimer, tUndo;
function toast(msg, undo) {
  $('#tMsg').textContent = msg; tUndo = undo; $('#tBtn').classList.toggle('hide', !undo);
  $('#toast').classList.remove('hide'); clearTimeout(tTimer); tTimer = setTimeout(() => $('#toast').classList.add('hide'), 7000);
}
$('#tBtn').addEventListener('click', async () => { $('#toast').classList.add('hide'); if (tUndo) { try { await tUndo(); } catch (e) { setStatus('Could not undo.', true); } } });
const reTheme = () => { if (chart) { chart._drawn = false; drawMap(); } if (pick && $('#ed').open) drawPick(false); };
new MutationObserver(reTheme).observe(document.documentElement, {attributes: true, attributeFilter: ['data-theme']});
matchMedia('(prefers-color-scheme: dark)').addEventListener('change', reTheme);

/* ---------- Storage ---------- */
function apply(list, note) {
  trips = list.filter(t => t && t.title);
  showingSamples = trips.length === 0;
  ready = true; $('#newBtn').disabled = false;
  setStatus(showingSamples ? 'These sample trips show how it looks — they disappear once you add your own.' : note || '');
  render();
}
function useLocal(note) {
  const K = 'travel-journal-v1';
  const read = () => { try { return JSON.parse(localStorage.getItem(K)) || []; } catch (e) { return []; } };
  const write = l => { try { localStorage.setItem(K, JSON.stringify(l)); } catch (e) { throw {message: 'This browser would not save it (storage may be full).'}; } };
  store = {
    save: async t => store.saveMany([t]),
    saveMany: async ts => { const ids = new Set(ts.map(t => t.id)); const l = read().filter(x => !ids.has(x.id)).concat(ts); write(l); apply(l, note); },
    remove: async id => { const l = read().filter(x => x.id !== id); write(l); apply(l, note); }
  };
  $('#saveNote').textContent = 'Your trips are saved in this browser only. Download a backup now and then so you never lose them.';
  apply(read(), note);
}
render();
(async () => {
  const slow = setTimeout(() => { if (!ready) setStatus("Can't reach your saved trips yet — still trying.", true); }, 10000);
  let db = null, user = null, id = null;
  try { if (window.claude && claude.use) { [db, user] = await Promise.all([claude.use('db'), claude.use('user')]); id = user && await user.id(); } } catch (e) {}
  if (window.claude && claude.use) claude.use('assets').then(a => { assets = a; }).catch(() => {});
  if (!db || !id) { clearTimeout(slow); useLocal(''); return; }
  const coll = db.collection('data/users/' + id);
  store = {
    save: t => coll.doc(t.id).set(t),
    saveMany: async ts => { for (const t of ts) await coll.doc(t.id).set(t); },
    remove: tid => coll.doc(tid).delete()
  };
  $('#saveNote').textContent = 'Your trips are saved to your account and follow you between devices.';
  coll.onSnapshot(s => {
    if (s.empty && s.metadata.fromCache) return;
    clearTimeout(slow);
    apply(s.docs.map(d => ({...d.data(), id: d.id})));
  }, err => { clearTimeout(slow); setStatus('Your saved trips could not be loaded right now.', true); if (!ready) { trips = []; showingSamples = true; render(); } });
})();
}

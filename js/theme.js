/* Applies the saved colour theme before the page paints, so there is no flash.
   Values: "light", "dark", or nothing (follow the device setting). */
try {
  const t = localStorage.getItem('travel-journal-theme');
  if (t === 'light' || t === 'dark') document.documentElement.dataset.theme = t;
} catch (e) { /* storage blocked: follow the device setting */ }

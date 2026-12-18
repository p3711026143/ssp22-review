/* SSP 2.2 screen 2.1: slightly smaller flip cards. The white space above and below each dot is trimmed; the dot keeps its size. */
(() => {
  const pic = document.currentScript && document.currentScript.dataset.picture;
  if (!pic) return;
  const g = `.rcards:has(img[src*="${pic}"])`, st = document.createElement('style');
  st.textContent = `${g} .rcard.haspic{min-height:140px}${g} .rcard .rpic{aspect-ratio:5/2}${g} .rcard.haspic .rfront{gap:6px;padding-bottom:0}${g} .rcard .rfront b{padding:0 8px}${g} .rcard.open .rback{min-height:140px}`;
  document.head.appendChild(st);
})();

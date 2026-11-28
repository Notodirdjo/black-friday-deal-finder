// Bargain Beacon: the deal finder app. Hash routes, search and filters, all
// client-side over the deals in data.js — no network request after load.
//
//   #/                              the grid, filters read from the hash query
//   #/?q=airpods&cat=Audio&off=40   a filtered grid (shareable, screenshottable)
//   #/deal/<id>                     one deal, with the cross-store compare box
//
// window.__shotReady is false while a page renders and true once it is on
// screen, so a screenshot script knows when to capture.

import { categories, deals, stores } from './data.js';
import { percentOff, saved, verdictRank } from './format.js';
import { dealPage, list, missing } from './views.js';

const results = document.getElementById('results');
const toolbar = document.getElementById('toolbar');
const searchInput = document.getElementById('search');
const categorySelect = document.getElementById('category');
const storeSelect = document.getElementById('store');
const discountSelect = document.getElementById('discount');
const sortSelect = document.getElementById('sort');

function fillSelect(select, values, allLabel) {
  for (const v of values) {
    const option = document.createElement('option');
    option.value = v;
    option.textContent = v;
    select.appendChild(option);
  }
  void allLabel;
}
fillSelect(categorySelect, categories);
fillSelect(storeSelect, stores);

// The filter state lives in the hash, so a filtered view is a link.
function readState() {
  const raw = location.hash.replace(/^#\/\??/, '');
  const params = new URLSearchParams(raw);
  return {
    q: params.get('q') ?? '',
    cat: params.get('cat') ?? '',
    store: params.get('store') ?? '',
    off: Number(params.get('off') ?? 0) || 0,
    sort: params.get('sort') ?? 'best',
  };
}

function writeState(state, replace) {
  const params = new URLSearchParams();
  if (state.q) params.set('q', state.q);
  if (state.cat) params.set('cat', state.cat);
  if (state.store) params.set('store', state.store);
  if (state.off) params.set('off', String(state.off));
  if (state.sort !== 'best') params.set('sort', state.sort);
  const query = params.toString();
  const next = '#/' + (query ? `?${query}` : '');
  if (next === location.hash) return;
  if (replace) history.replaceState(null, '', next);
  else location.hash = next;
}

function applyFilters(state) {
  const q = state.q.trim().toLowerCase();
  let shown = deals.filter((d) => {
    if (state.cat && d.category !== state.cat) return false;
    if (state.store && d.store !== state.store) return false;
    if (percentOff(d) < state.off) return false;
    if (q && !`${d.title} ${d.store} ${d.category}`.toLowerCase().includes(q)) return false;
    return true;
  });
  const by = {
    best: (a, b) => verdictRank(a) - verdictRank(b) || percentOff(b) - percentOff(a),
    discount: (a, b) => percentOff(b) - percentOff(a),
    'price-low': (a, b) => a.price - b.price,
    'price-high': (a, b) => b.price - a.price,
    saving: (a, b) => saved(b) - saved(a),
  }[state.sort] ?? ((a, b) => verdictRank(a) - verdictRank(b));
  shown = [...shown].sort(by);
  return shown;
}

function render() {
  window.__shotReady = false;
  const match = location.hash.match(/^#\/deal\/([^/?]+)/);
  if (match) {
    const found = deals.find((d) => d.id === decodeURIComponent(match[1]));
    document.body.classList.add('detail');
    document.title = `${found ? found.title : 'Not found'} | Bargain Beacon`;
    results.innerHTML = found ? dealPage(found) : missing();
  } else {
    const state = readState();
    document.body.classList.remove('detail');
    document.title = 'Bargain Beacon — Black Friday 2026 deals, checked';
    searchInput.value = state.q;
    categorySelect.value = state.cat;
    storeSelect.value = state.store;
    discountSelect.value = String(state.off);
    sortSelect.value = state.sort;
    results.innerHTML = list(applyFilters(state), deals.length);
  }
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

searchInput.addEventListener('input', () => {
  const state = readState();
  state.q = searchInput.value;
  writeState(state, true);
  render();
});

for (const [select, key] of [
  [categorySelect, 'cat'],
  [storeSelect, 'store'],
  [discountSelect, 'off'],
  [sortSelect, 'sort'],
]) {
  select.addEventListener('change', () => {
    const state = readState();
    state[key] = key === 'off' ? Number(select.value) : select.value;
    writeState(state, false);
    render();
  });
}

toolbar.addEventListener('submit', (event) => event.preventDefault());
window.addEventListener('hashchange', render);
render();

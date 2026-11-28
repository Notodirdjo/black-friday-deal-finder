// HTML for the deal finder pages, built from the deal data. Every value that
// came from data is escaped before it goes into the page.
//
//   list(deals, state)   the grid, with the count line and the sort order
//   dealPage(deal, all)  one deal, with the cross-store compare box
//   card(deal)           one deal card in the grid
//   missing()            the not-found page

import { CHECKED_LABEL, deals as allDeals } from './data.js';
import { checkedAt, escape, percentOff, saved, usd, verdictOf } from './format.js';

function verdictBadge(d) {
  const v = verdictOf(d);
  return `<span class="verdict verdict-${v.tone}" title="${escape(v.blurb)}">${escape(v.label)}</span>`;
}

function storeLink(d) {
  return `<a class="store-link" href="${escape(d.url)}" target="_blank" rel="noopener">View at ${escape(d.store)} &rarr;</a>`;
}

export function card(d) {
  const pct = percentOff(d);
  const code = d.code
    ? `<p class="code">Use code <strong>${escape(d.code)}</strong> at checkout</p>`
    : '';
  return `<article class="card">
  <div class="card-top"><span class="store">${escape(d.store)}</span><span class="category">${escape(d.category)}</span></div>
  <h2><a href="#/deal/${encodeURIComponent(d.id)}">${escape(d.title)}</a></h2>
  <p class="price"><strong>${usd(d.price)}</strong> <s>${usd(d.was)}</s> <span class="off">${pct}% off</span></p>
  <p class="save">You save ${usd(saved(d))}</p>
  <p class="verdict-row">${verdictBadge(d)} <span class="why">${escape(d.why)}</span></p>
  ${code}
  <p class="meta">Checked ${checkedAt(d.checked)} &middot; ${escape(d.source)}</p>
  ${storeLink(d)}
</article>`;
}

function countLine(shown, total) {
  if (shown === total) return `${total} deals, checked ${CHECKED_LABEL}`;
  return `${shown} of ${total} deals match`;
}

export function list(shown, total) {
  const cards = shown.map(card).join('\n');
  return `<p class="count" id="count">${countLine(shown.length, total)}</p>
<section class="grid" aria-live="polite">
${cards || '<p class="empty">No deal matches those filters. Clear the search or widen a filter.</p>'}
</section>
<p class="note">Every price was read from the deal page named on its card on ${CHECKED_LABEL}.
Prices move fast on Black Friday weekend — confirm the price at the store before you pay.
Bargain Beacon is not affiliated with any store.</p>`;
}

export function dealPage(d) {
  const pct = percentOff(d);
  const v = verdictOf(d);
  const others = d.group
    ? allDeals.filter((x) => x.group === d.group && x.id !== d.id)
    : [];
  const compare = others.length
    ? `<section class="compare"><h2>Same product, other stores</h2>
<ul>${others
      .map(
        (o) =>
          `<li><a href="#/deal/${encodeURIComponent(o.id)}">${escape(o.title)}</a> — ${escape(o.store)}: <strong>${usd(o.price)}</strong> (usually ${usd(o.was)})</li>`,
      )
      .join('\n')}</ul>
<p>${others.some((o) => o.price < d.price)
      ? 'One of the other stores is cheaper — check it before you buy.'
      : 'This is the cheapest listing of this product in this finder.'}</p></section>`
    : '';
  const code = d.code
    ? `<dt>Checkout code</dt><dd><strong>${escape(d.code)}</strong> — enter it at ${escape(d.store)} checkout</dd>`
    : '';
  return `<p class="back"><a href="#/">&larr; All deals</a></p>
<article class="detail">
<h1>${escape(d.title)}</h1>
<p class="verdict-row">${verdictBadge(d)} <span class="why">${escape(v.blurb)} ${escape(d.why)}</span></p>
<p class="price big"><strong>${usd(d.price)}</strong> <s>${usd(d.was)}</s> <span class="off">${pct}% off</span></p>
<p class="save">You save ${usd(saved(d))} off the usual price.</p>
<dl>
  <dt>Store</dt><dd>${escape(d.store)}</dd>
  <dt>Category</dt><dd>${escape(d.category)}</dd>
  <dt>Checked</dt><dd>${checkedAt(d.checked)}</dd>
  <dt>Price read in</dt><dd>${escape(d.source)}</dd>
  ${code}
</dl>
<p>${storeLink(d)}</p>
</article>
${compare}`;
}

export function missing() {
  return `<h1>Deal not found</h1>
<p>There is no deal at this address. <a href="#/">See all deals</a>.</p>`;
}

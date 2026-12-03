import { tours } from '../data/tours.mjs';
import { money } from '../lib/format.mjs';
import { page } from '../templates/layout.mjs';

/** Single tour page. It currently shows the first tour as a stand-in. */
export const tourPage = () =>
  page(
    'tours.html',
    'Tour',
    `
<div class="wrap prose"><h2>${tours[0].title}</h2><img class="wide" src="${tours[0].image}" alt="">
<p>From <b>${money(tours[0].price)}</b> · ${tours[0].duration}</p></div>`,
  );

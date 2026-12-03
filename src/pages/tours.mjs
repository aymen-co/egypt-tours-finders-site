import { tours, moreTours } from '../data/tours.mjs';
import { page } from '../templates/layout.mjs';
import { searchBox } from '../components/search-box.mjs';
import { tourCard } from '../components/tour-card.mjs';

export const toursPage = () =>
  page(
    'tours.html',
    'Tours',
    `
<div class="wrap listing">
  <aside class="filters">
    ${searchBox}
    <h4>Filter Price</h4><input type="range" min="0" max="644" value="644"><p>$0,00 – $644,00</p>
    <h4>Categories</h4>
    <label><input type="checkbox"> Day Tours</label><label><input type="checkbox"> Nile Cruise</label><label><input type="checkbox"> Tour Packages</label><label><input type="checkbox"> Transfer</label>
  </aside>
  <div class="results"><div class="bar"><b>20 tours found</b>
    <select id="sort"><option value="new">New tour</option><option value="lh">Price Low to High</option><option value="hl">Price High to Low</option><option value="az">Name a - z</option><option value="za">Name z - a</option></select></div>
    <div class="grid two" id="list">${[...tours, ...moreTours].map(tourCard).join('')}</div>
  </div>
</div>`,
  );

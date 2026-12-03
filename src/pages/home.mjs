import { site } from '../config/site.mjs';
import { destinations } from '../data/destinations.mjs';
import { tours } from '../data/tours.mjs';
import { layout } from '../templates/layout.mjs';
import { searchBox } from '../components/search-box.mjs';
import { testimonialList } from '../components/testimonials.mjs';
import { tourCard } from '../components/tour-card.mjs';

export const homePage = () =>
  layout(
    'Egypt Tours Finders | Explore Egypt With Experts',
    'index.html',
    `
<section class="hero" style="background-image:url('${site.hero}')">
  <div class="hero-inner">
    <h2 class="script">Welcome to Egypt with</h2>
    <h1>Egypt Tours Finders</h1>
    <p>Discover the Best Egypt Tours &amp; Hidden Wonders – Breathing Life Into Your Journey with Unbeatable Deals!</p>
    <a class="btn outline" href="tours.html">Explore All Tours</a>
  </div>
  <div class="tabs"><a class="on">Tours</a><a>Activity</a><a>Car Transfer</a></div>
  ${searchBox}
</section>
<section class="section"><h2 class="title">Our Categories</h2></section>
<section class="section"><h2 class="title">Top destinations</h2>
  <div class="dest">${destinations.map((d) => `<a class="dest-item" href="tours.html"><img src="${d.image}" alt="${d.name}"><h4>${d.name}</h4><span>${d.tours}</span></a>`).join('')}</div>
</section>
<section class="section grey"><div class="wrap"><h2 class="title blue">Recommended for you</h2>
  <div class="grid">${tours.map(tourCard).join('')}</div>
  <div class="pager"><a class="on">1</a><a href="tours.html">2</a><a href="tours.html">3</a><a href="tours.html">›</a></div>
</div></section>
<section class="section"><div class="wrap"><h2 class="title left">Stories, tips, and guides</h2>
  <div class="promo"><img src="${site.promo}" alt=""><div><h2>Discover exclusive Egypt tours, ancient wonders await your journey.</h2><p>Get travel deals, insider tips, and more for your Egyptian adventure.</p><a class="btn outline" href="tours.html">Explore All Tours</a></div></div>
</div></section>
<section class="section grey"><div class="wrap"><h2 class="title">What our clients say</h2>
  <div class="quotes">${testimonialList()}</div>
</div></section>`,
  );

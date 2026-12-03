import { money } from '../lib/format.mjs';

/** One tour card used on the home page and in the tours listing. */
export const tourCard = (tour) => `
<article class="card">
  <a class="thumb" href="tour.html" style="${tour.image ? `background-image:url('${tour.image}')` : ''}"><span class="heart">♡</span></a>
  <div class="card-body">
    <span class="avatar"></span>
    <h3><a href="tour.html">${tour.title}</a></h3>
    <div class="rate"><span class="star">★</span> <b>0</b> <small>(No Review)</small></div>
    <div class="card-foot"><span>From <b>${money(tour.price)}</b></span><span class="dur">◷ ${tour.duration}</span></div>
  </div>
</article>`;

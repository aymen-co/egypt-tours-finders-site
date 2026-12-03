import { page } from '../templates/layout.mjs';
import { testimonialList } from '../components/testimonials.mjs';

export const aboutPage = () =>
  page(
    'about.html',
    'About',
    `
<div class="wrap prose"><h2>About Egypt Tours Finders</h2>
<p>At Egypt Tours Finders, we specialize in creating unforgettable travel experiences across the timeless land of Egypt. Whether you're seeking the mysteries of the pyramids, a cruise along the Nile, or relaxing by the Red Sea, our expert team is here to guide you every step of the way. With personalized service, trusted local knowledge, and carefully curated tours, we make your Egyptian adventure seamless, safe, and unforgettable.</p>
<h3>Our mission</h3><p>To provide unforgettable, safe, and personalized travel experiences that connect visitors with Egypt’s history, culture, and natural wonders.</p>
<h3>Our vision</h3><p>To be a leading travel company that showcases the true beauty and heritage of Egypt to the world.</p></div>
<section class="section grey"><div class="wrap"><h2 class="title">What our clients say</h2>
<div class="quotes">${testimonialList()}</div></div></section>`,
  );

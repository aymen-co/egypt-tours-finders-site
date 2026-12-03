import { mkdir, writeFile, cp, rm } from 'node:fs/promises';
import { site, nav, destinations, tours, moreTours, testimonials } from './data.mjs';

const money = (n) => `$${n.toFixed(2).replace('.', ',')}`;

const layout = (title, active, body) => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<link rel="icon" href="${site.logo}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;700&family=Dancing+Script:wght@600&family=Playfair+Display:wght@700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="styles.css">
</head>
<body>
<div class="topbar"><div class="wrap">
  <div><a href="tel:${site.phone}">☎ ${site.phone}</a><span class="sep"></span><a href="mailto:${site.email}">✉ ${site.email}</a></div>
  <div class="social"><a href="#">f</a><a href="#">t</a><a href="#">in</a><a href="#">yt</a></div>
</div></div>
<header class="header ${active === 'index.html' ? 'overlay' : ''}">
  <a class="logo" href="index.html"><img src="${site.logo}" alt="${site.name}"></a>
  <nav>${nav.map(([l, h]) => `<a href="${h}" class="${h === active ? 'active' : ''}">${l}</a>`).join('')}</nav>
  <div class="tools"><span class="cur">USD ▾</span><span class="circle">🛒</span><span class="circle">👤</span></div>
</header>
${body}
<footer class="footer"><div class="wrap">
  <img src="${site.logo}" alt="${site.name}" height="60">
  <p>${site.email} · ${site.phone}</p>
  <p class="copy">${site.name}</p>
</div></footer>
<a class="wa" href="https://wa.me/20${site.phone.replace(/^0/, '')}">Contact us</a>
<script src="main.js"></script>
</body>
</html>`;

const card = (t) => `
<article class="card">
  <a class="thumb" href="tour.html" style="${t.img ? `background-image:url('${t.img}')` : ''}"><span class="heart">♡</span></a>
  <div class="card-body">
    <span class="avatar"></span>
    <h3><a href="tour.html">${t.title}</a></h3>
    <div class="rate"><span class="star">★</span> <b>0</b> <small>(No Review)</small></div>
    <div class="card-foot"><span>From <b>${money(t.price)}</b></span><span class="dur">◷ ${t.duration}</span></div>
  </div>
</article>`;

const searchBox = `
<form class="search" onsubmit="return false">
  <div class="field"><label>Location</label><select><option value="">Where are you going?</option><option>Aswan</option><option>Hurghada</option><option>Luxor</option></select></div>
  <div class="field"><label>Date</label><input type="date"></div>
  <div class="field"><label>Check out</label><input type="date"></div>
  <button class="btn brown">Search</button>
</form>`;

const index = layout('Egypt Tours Finders | Explore Egypt With Experts', 'index.html', `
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
  <div class="dest">${destinations.map(([n, c, i]) => `<a class="dest-item" href="tours.html"><img src="${i}" alt="${n}"><h4>${n}</h4><span>${c}</span></a>`).join('')}</div>
</section>
<section class="section grey"><div class="wrap"><h2 class="title blue">Recommended for you</h2>
  <div class="grid">${tours.map(card).join('')}</div>
  <div class="pager"><a class="on">1</a><a href="tours.html">2</a><a href="tours.html">3</a><a href="tours.html">›</a></div>
</div></section>
<section class="section"><div class="wrap"><h2 class="title left">Stories, tips, and guides</h2>
  <div class="promo"><img src="${site.promo}" alt=""><div><h2>Discover exclusive Egypt tours, ancient wonders await your journey.</h2><p>Get travel deals, insider tips, and more for your Egyptian adventure.</p><a class="btn outline" href="tours.html">Explore All Tours</a></div></div>
</div></section>
<section class="section grey"><div class="wrap"><h2 class="title">What our clients say</h2>
  <div class="quotes">${testimonials.map(([q]) => `<blockquote>“${q}”<footer><b>Darlene Robertson</b><br>Customers in U.S.A</footer></blockquote>`).join('')}</div>
</div></section>`);

const page = (name, title, inner) => layout(`${title} - ${site.name}`, name, `
<section class="pagehead"><div class="wrap"><h1>${title}</h1><p><a href="index.html">Home</a> / ${title}</p></div></section>${inner}`);

const toursPage = page('tours.html', 'Tours', `
<div class="wrap listing">
  <aside class="filters">
    ${searchBox}
    <h4>Filter Price</h4><input type="range" min="0" max="644" value="644"><p>$0,00 – $644,00</p>
    <h4>Categories</h4>
    <label><input type="checkbox"> Day Tours</label><label><input type="checkbox"> Nile Cruise</label><label><input type="checkbox"> Tour Packages</label><label><input type="checkbox"> Transfer</label>
  </aside>
  <div class="results"><div class="bar"><b>20 tours found</b>
    <select id="sort"><option value="new">New tour</option><option value="lh">Price Low to High</option><option value="hl">Price High to Low</option><option value="az">Name a - z</option><option value="za">Name z - a</option></select></div>
    <div class="grid two" id="list">${[...tours, ...moreTours].map(card).join('')}</div>
  </div>
</div>`);

const about = page('about.html', 'About', `
<div class="wrap prose"><h2>About Egypt Tours Finders</h2>
<p>At Egypt Tours Finders, we specialize in creating unforgettable travel experiences across the timeless land of Egypt. Whether you're seeking the mysteries of the pyramids, a cruise along the Nile, or relaxing by the Red Sea, our expert team is here to guide you every step of the way. With personalized service, trusted local knowledge, and carefully curated tours, we make your Egyptian adventure seamless, safe, and unforgettable.</p>
<h3>Our mission</h3><p>To provide unforgettable, safe, and personalized travel experiences that connect visitors with Egypt’s history, culture, and natural wonders.</p>
<h3>Our vision</h3><p>To be a leading travel company that showcases the true beauty and heritage of Egypt to the world.</p></div>
<section class="section grey"><div class="wrap"><h2 class="title">What our clients say</h2>
<div class="quotes">${testimonials.map(([q]) => `<blockquote>“${q}”<footer><b>Darlene Robertson</b><br>Customers in U.S.A</footer></blockquote>`).join('')}</div></div></section>`);

const contact = page('contact.html', 'Contact', `
<div class="wrap prose"><h2>Contact information</h2>
<p>We’d love to hear from you and help you start your journey through Egypt with Us</p>
<ul class="contact"><li>✉ ${site.email}</li><li>☎ +201010545015</li><li>☎ +201223649501</li><li>⌖ Egypt</li></ul></div>`);

const tour = page('tours.html', 'Tour', `
<div class="wrap prose"><h2>${tours[0].title}</h2><img class="wide" src="${tours[0].img}" alt="">
<p>From <b>${money(tours[0].price)}</b> · ${tours[0].duration}</p></div>`);

await rm('dist', { recursive: true, force: true });
await mkdir('dist', { recursive: true });
await cp('styles.css', 'dist/styles.css');
await cp('main.js', 'dist/main.js');
for (const [f, h] of [['index.html', index], ['tours.html', toursPage], ['about.html', about], ['contact.html', contact], ['tour.html', tour]])
  await writeFile(`dist/${f}`, h);
console.log('built dist/');

import { site, nav } from '../config/site.mjs';

const navLink =
  (active) =>
  ({ label, href }) =>
    `<a href="${href}" class="${href === active ? 'active' : ''}">${label}</a>`;

/** Full HTML document: head, top bar, header, page body, footer. */
export const layout = (title, active, body) => `<!doctype html>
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
  <nav>${nav.map(navLink(active)).join('')}</nav>
  <div class="tools"><span class="cur">USD ▾</span><span class="circle">🛒</span><span class="circle">👤</span></div>
</header>
${body}
<footer class="footer"><div class="wrap">
  <img src="${site.logo}" alt="${site.name}" height="60">
  <p>${site.email} · ${site.phone}</p>
  <p class="copy">${site.name}</p>
</div></footer>
<a class="wa" href="https://wa.me/20${site.phone.replace(/^0/, '')}">Contact us</a>
<script src="main.js" defer></script>
</body>
</html>`;

/** Inner pages share a page header with breadcrumb, then their own content. */
export const page = (name, title, inner) =>
  layout(
    `${title} - ${site.name}`,
    name,
    `
<section class="pagehead"><div class="wrap"><h1>${title}</h1><p><a href="index.html">Home</a> / ${title}</p></div></section>${inner}`,
  );

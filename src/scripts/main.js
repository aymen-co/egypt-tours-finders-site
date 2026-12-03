// Client script. The pages ship with empty containers; this file fills them from /api.

const money = (amount) => `$${Number(amount).toFixed(2).replace('.', ',')}`;

const escapeHtml = (value) =>
  String(value).replace(
    /[&<>"']/g,
    (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c],
  );

const api = async (path, options) => {
  const res = await fetch(`/api${path}`, options);
  const body = await res.json().catch(() => ({}));
  if (!res.ok) throw Object.assign(new Error(body.message || 'Request failed'), { body });
  return body;
};

const tourCard = (tour) => `
<article class="card">
  <a class="thumb" href="tour.html?id=${tour.id}" style="${tour.image ? `background-image:url('${escapeHtml(tour.image)}')` : ''}"><span class="heart">♡</span></a>
  <div class="card-body">
    <span class="avatar"></span>
    <h3><a href="tour.html?id=${tour.id}">${escapeHtml(tour.title)}</a></h3>
    <div class="rate"><span class="star">★</span> <b>0</b> <small>(No Review)</small></div>
    <div class="card-foot"><span>From <b>${money(tour.price)}</b></span><span class="dur">◷ ${escapeHtml(tour.duration)}</span></div>
  </div>
</article>`;

const destinationCard = (d) =>
  `<a class="dest-item" href="tours.html"><img src="${escapeHtml(d.image)}" alt="${escapeHtml(d.name)}"><h4>${escapeHtml(d.name)}</h4><span>${d.tourCount} Tour</span></a>`;

const quote = (t) =>
  `<blockquote>“${escapeHtml(t.quote)}”<footer><b>${escapeHtml(t.author)}</b><br>${escapeHtml(t.role)}</footer></blockquote>`;

const showError = (el, message) => {
  el.innerHTML = `<p class="load-error">${escapeHtml(message)}</p>`;
};

/** Fill a container from an API call, or show a short error if it fails. */
const fill = async (selector, load, render) => {
  const els = document.querySelectorAll(selector);
  if (!els.length) return;
  try {
    const html = render(await load());
    els.forEach((el) => (el.innerHTML = html));
  } catch {
    els.forEach((el) => showError(el, 'Could not load this section. Please try again later.'));
  }
};

const loadTourList = async (sort) => {
  const list = document.getElementById('list');
  try {
    const { count, tours } = await api(`/tours?sort=${encodeURIComponent(sort)}`);
    list.innerHTML = tours.map(tourCard).join('');
    document.getElementById('count').textContent = `${count} tours found`;
  } catch {
    showError(list, 'Could not load the tours. Please try again later.');
  }
};

const loadTourDetail = async (el) => {
  try {
    const id = new URLSearchParams(location.search).get('id');
    const tour = id
      ? await api(`/tours/${encodeURIComponent(id)}`)
      : (await api('/tours')).tours[0];
    document.title = `${tour.title} - Egypt Tours Finders`;
    el.innerHTML = `<h2>${escapeHtml(tour.title)}</h2>${tour.image ? `<img class="wide" src="${escapeHtml(tour.image)}" alt="">` : ''}
<p>From <b>${money(tour.price)}</b>${tour.duration ? ` · ${escapeHtml(tour.duration)}` : ''}</p>
<p><a class="btn brown" href="contact.html?tour=${tour.id}">Send an inquiry</a></p>`;
  } catch {
    showError(el, 'This tour could not be found.');
  }
};

const setupInquiryForm = async (form) => {
  const status = form.querySelector('.form-status');
  const select = form.elements.tourId;
  try {
    const { tours } = await api('/tours');
    select.insertAdjacentHTML(
      'beforeend',
      tours.map((t) => `<option value="${t.id}">${escapeHtml(t.title)}</option>`).join(''),
    );
    const preset = new URLSearchParams(location.search).get('tour');
    if (preset) select.value = preset;
  } catch {
    // The form still works without the tour list.
  }

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(form));
    for (const key of Object.keys(data)) if (data[key] === '') delete data[key];
    status.className = 'form-status';
    status.textContent = 'Sending...';
    try {
      await api('/inquiries', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(data),
      });
      form.reset();
      status.classList.add('ok');
      status.textContent = 'Thanks, your inquiry was sent.';
    } catch (error) {
      const details = error.body && error.body.details;
      status.classList.add('bad');
      status.textContent = details ? Object.values(details).join(' ') : error.message;
    }
  });
};

fill(
  '[data-tours="featured"]',
  () => api('/tours?featured=true'),
  ({ tours }) => tours.map(tourCard).join(''),
);
fill(
  '[data-destinations]',
  () => api('/destinations'),
  ({ destinations }) => destinations.map(destinationCard).join(''),
);
fill(
  '[data-testimonials]',
  () => api('/testimonials'),
  ({ testimonials }) => testimonials.map(quote).join(''),
);

const sort = document.getElementById('sort');
if (sort) {
  loadTourList(sort.value);
  sort.addEventListener('change', () => loadTourList(sort.value));
}

const detail = document.getElementById('tour-detail');
if (detail) loadTourDetail(detail);

const form = document.getElementById('inquiry-form');
if (form) setupInquiryForm(form);

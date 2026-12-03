const sort = document.getElementById('sort');
if (sort) {
  const list = document.getElementById('list');
  const orig = [...list.children];
  const price = (el) =>
    parseFloat(el.querySelector('.card-foot b').textContent.replace('$', '').replace(',', '.'));
  const name = (el) => el.querySelector('h3').textContent.trim().toLowerCase();
  sort.addEventListener('change', () => {
    let items = [...orig];
    if (sort.value === 'lh') items.sort((a, b) => price(a) - price(b));
    if (sort.value === 'hl') items.sort((a, b) => price(b) - price(a));
    if (sort.value === 'az') items.sort((a, b) => name(a).localeCompare(name(b)));
    if (sort.value === 'za') items.sort((a, b) => name(b).localeCompare(name(a)));
    items.forEach((i) => list.appendChild(i));
  });
}

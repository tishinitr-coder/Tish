// Small interaction: click timeline item to highlight and scroll
document.addEventListener('DOMContentLoaded', () => {
  const items = Array.from(document.querySelectorAll('.tl-item'));
  items.forEach(item => {
    item.addEventListener('click', () => {
      items.forEach(i => i.classList.remove('active'));
      item.classList.add('active');
      item.scrollIntoView({behavior: 'smooth', block: 'center'});
    });
  });

  // If URL contains ?year=1900s, highlight that item
  const params = new URLSearchParams(location.search);
  const year = params.get('year');
  if (year) {
    const match = items.find(i => i.dataset.year === year);
    if (match) {
      match.classList.add('active');
      setTimeout(()=> match.scrollIntoView({behavior:'smooth', block:'center'}), 200);
    }
  }
});

/* Top 100: jezik se uzima iz <html lang="..."> */
const T = document.documentElement.lang === 'en' ? {
  decades: d => d + 's', shown: 'Showing', play: 'Play', yt: 'Search on YouTube', comment: 'Comment',
  openYt: 'Video blocked? Watch directly on YouTube ↗', none: 'No results.', locale: 'en'
} : {
  decades: d => d + '-ih', shown: 'Prikazano', play: 'Pusti', yt: 'Traži na YouTube-u', comment: 'Komentar',
  openYt: 'Video ne kreće? Otvori direktno na YouTube-u ↗', none: 'Nema rezultata.', locale: 'sr'
};
const $ = id => document.getElementById(id);
const listEl = $('list'), searchEl = $('search'), decadeEl = $('decade'), sortEl = $('sort'),
      countEl = $('count'), modal = $('modal'), player = $('player'), modalTitle = $('modal-title');
const decadeOf = y => Math.floor(y / 10) * 10;
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

/* Dodaje dugme za direktno otvaranje na YouTube-u unutar modal prozora */
const ytDirectLink = document.createElement('a');
ytDirectLink.target = '_blank';
ytDirectLink.rel = 'noopener';
ytDirectLink.style.cssText = 'display:inline-block;margin-top:12px;color:var(--accent);font-size:14px;text-decoration:none;font-weight:500;';
ytDirectLink.textContent = T.openYt;
player.parentElement.insertAdjacentElement('afterend', ytDirectLink);

[...new Set(SONGS.map(s => decadeOf(s.year)))].sort()
  .forEach(d => decadeEl.insertAdjacentHTML('beforeend', `<option value="${d}">${T.decades(d)}</option>`));

function render() {
  const q = searchEl.value.trim().toLowerCase(), dec = decadeEl.value, sort = sortEl.value;
  const res = SONGS.filter(s =>
    (!q || s.artist.toLowerCase().includes(q) || s.title.toLowerCase().includes(q)) &&
    (!dec || decadeOf(s.year) === +dec));
  res.sort((a, b) =>
    sort === 'year-asc' ? a.year - b.year :
    sort === 'year-desc' ? b.year - a.year :
    sort === 'artist' ? a.artist.localeCompare(b.artist, T.locale) : a.position - b.position);
  countEl.textContent = `${T.shown}: ${res.length} / ${SONGS.length}`;
  listEl.innerHTML = res.length ? res.map(card).join('') : `<p class="empty">${T.none}</p>`;
}

function card(s) {
  const yt = 'https://www.youtube.com/results?search_query=' + encodeURIComponent(s.artist + ' ' + s.title);
  const thumb = s.youtubeId
    ? `<button class="thumb" data-id="${s.youtubeId}" data-title="${esc(s.artist + ' – ' + s.title)}"
         style="background-image:url('https://i.ytimg.com/vi/${s.youtubeId}/mqdefault.jpg')" aria-label="${T.play}: ${esc(s.title)}">
         <span class="pos">${s.position}</span><span class="play">▶</span></button>`
    : `<a class="thumb none" href="${yt}" target="_blank" rel="noopener"><span class="pos">${s.position}</span>${T.yt}</a>`;
  return `<article class="song">${thumb}<div class="info">
      <h3>${esc(s.title)}</h3><span class="artist">${esc(s.artist)}</span><span class="year">${s.year}</span>
      <div class="links">${s.wiki ? `<a href="${s.wiki}" target="_blank" rel="noopener">Wikipedia</a>` : ''}
      ${s.comment ? `<a href="${s.comment}" target="_blank" rel="noopener">${T.comment}</a>` : ''}</div></div></article>`;
}

listEl.addEventListener('click', e => {
  const b = e.target.closest('.thumb[data-id]');
  if (!b) return;
  modalTitle.textContent = b.dataset.title;
  player.src = `https://youtube.com{b.dataset.id}?autoplay=1`;
  ytDirectLink.href = `https://youtube.com{b.dataset.id}`;
  modal.hidden = false;
});
const closeModal = () => { modal.hidden = true; player.src = ''; };
$('close').addEventListener('click', closeModal);
modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });
[searchEl, decadeEl, sortEl].forEach(el => el.addEventListener('input', render));
render();

{
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  if ($('article')) { const go = () => { const m = document.documentElement.scrollHeight - innerHeight; $('#bar').style.width = m > 0 ? scrollY / m * 100 + '%' : 0; }; addEventListener('scroll', go, { passive: true }); go(); }
  if ($('#q')) {
    let f = '';
    const run = () => { const q = $('#q').value.trim().toLowerCase(); let n = 0; $$('#list>a').forEach(c => { const ok = (!f || (c.dataset.k || c.dataset.c).split(',').includes(f)) && (!q || c.dataset.t.includes(q)); c.hidden = !ok; n += ok; }); $('#none').hidden = n > 0; };
    $$('.tools button').forEach(b => b.onclick = () => { f = b.dataset.f; $$('.tools button').forEach(x => x.setAttribute('aria-pressed', x === b)); run(); });
    $('#q').oninput = run;
  }
  $$('.sortable th').forEach((th, i) => { if (!i) return; const b = document.createElement('button'); b.textContent = th.textContent; th.replaceChildren(b); b.onclick = () => { const up = th.getAttribute('aria-sort') !== 'ascending', body = $('.sortable tbody'); $$('.sortable th').forEach(x => x.removeAttribute('aria-sort')); th.setAttribute('aria-sort', up ? 'ascending' : 'descending'); [...body.rows].sort((a, b) => (a.cells[i].dataset.n - b.cells[i].dataset.n) * (up ? 1 : -1)).forEach(r => body.append(r)); }; });
  // Scenes play once when they come into view, and again on request.
  if ($('.stage')) {
    document.documentElement.classList.add('js');
    const play = s => { s.classList.remove('done'); s.classList.add('play'); clearTimeout(s.timer); s.timer = setTimeout(() => s.classList.add('done'), 6200); };
    const seen = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { seen.unobserve(e.target); play(e.target); } }), { threshold: .45 });
    $$('.stage').forEach(s => { seen.observe(s); s.querySelector('.replay').onclick = () => { const v = s.querySelector('svg'); s.classList.remove('play'); v.replaceWith(v.cloneNode(true)); void s.offsetWidth; play(s); }; });
  }
  if ($('#copy')) $('#copy').onclick = async e => { const b = e.currentTarget; try { await navigator.clipboard.writeText($('#aiText').textContent); b.textContent = 'Copied'; } catch { getSelection().selectAllChildren($('#aiText')); b.textContent = 'Selected, now press copy'; } setTimeout(() => b.textContent = 'Copy text', 2200); };
}

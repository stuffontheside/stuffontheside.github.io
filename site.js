{
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  if ($('article')) { const go = () => { const m = document.documentElement.scrollHeight - innerHeight; $('#bar').style.width = m > 0 ? scrollY / m * 100 + '%' : 0; }; addEventListener('scroll', go, { passive: true }); go(); }
  if ($('#q')) {
    let f = '';
    const run = () => { const q = $('#q').value.trim().toLowerCase(); let n = 0; $$('#list .card').forEach(c => { const ok = (!f || c.dataset.c.split(',').includes(f)) && (!q || c.dataset.t.includes(q)); c.hidden = !ok; n += ok; }); $('#none').hidden = n > 0; };
    $$('.tools button').forEach(b => b.onclick = () => { f = b.dataset.f; $$('.tools button').forEach(x => x.setAttribute('aria-pressed', x === b)); run(); });
    $('#q').oninput = run;
  }
  if ($('#copy')) $('#copy').onclick = async e => { const b = e.currentTarget; try { await navigator.clipboard.writeText($('#aiText').textContent); b.textContent = 'Copied'; } catch { getSelection().selectAllChildren($('#aiText')); b.textContent = 'Selected, now press copy'; } setTimeout(() => b.textContent = 'Copy text', 2200); };
}

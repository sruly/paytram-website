// Tabs built from GitBook {% tabs %} blocks.
document.querySelectorAll('.tabset').forEach(set => {
  const panes = [...set.querySelectorAll(':scope > .tabpane')];
  if (!panes.length) return;
  const bar = document.createElement('div');
  bar.className = 'tabbar';
  panes.forEach((p, i) => {
    const b = document.createElement('button');
    b.textContent = p.dataset.title;
    b.onclick = () => {
      bar.querySelectorAll('button').forEach((x, j) => x.classList.toggle('on', i === j));
      panes.forEach((x, j) => x.classList.toggle('on', i === j));
    };
    bar.appendChild(b);
  });
  set.prepend(bar);
  set.classList.add('ready');
  bar.firstChild.click();
});

// Click an image to enlarge it.
document.querySelectorAll('.prose img').forEach(img => img.addEventListener('click', () => {
  const box = document.createElement('div');
  box.className = 'lightbox';
  box.innerHTML = `<img src="${img.src}" alt="">`;
  box.onclick = () => box.remove();
  document.body.appendChild(box);
}));

// "On this page" highlight.
const tocLinks = [...document.querySelectorAll('.toc a[href^="#"]')];
if (tocLinks.length) {
  const heads = tocLinks.map(a => document.getElementById(a.getAttribute('href').slice(1)));
  const onScroll = () => {
    let cur = 0;
    heads.forEach((h, i) => { if (h && h.getBoundingClientRect().top < 170) cur = i; });
    tocLinks.forEach((a, i) => a.classList.toggle('on', i === cur));
  };
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

// Search.
const q = document.getElementById('q'), out = document.getElementById('results');
const idx = window.GUIDE_INDEX || [];
const escH = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
let sel = -1;
function search(term) {
  const words = term.toLowerCase().split(/\s+/).filter(Boolean);
  if (!words.length) { out.hidden = true; return; }
  const hits = idx.map(p => {
    const t = p.t.toLowerCase(), h = p.h.toLowerCase(), x = p.x.toLowerCase(), s = p.s.toLowerCase();
    let score = 0;
    for (const w of words) {
      if (t.includes(w)) score += 10;
      else if (s.includes(w) || h.includes(w)) score += 4;
      else if (x.includes(w)) score += 1;
      else return null;
    }
    const at = x.indexOf(words[0]);
    const snip = at > -1 ? (at > 40 ? '…' : '') + p.x.slice(Math.max(0, at - 40), at + 90) + '…' : p.s;
    return { p, score, snip };
  }).filter(Boolean).sort((a, b) => b.score - a.score).slice(0, 8);
  const re = new RegExp('(' + words.map(w => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|') + ')', 'gi');
  out.innerHTML = hits.length
    ? hits.map(({ p, snip }) => `<a href="${p.u}"><b>${escH(p.t).replace(re, '<mark>$1</mark>')}</b><small>${escH(p.g)} · ${escH(snip).replace(re, '<mark>$1</mark>')}</small></a>`).join('')
    : `<div class="none">No pages match "${escH(term)}".</div>`;
  out.hidden = false; sel = -1;
}
q.addEventListener('input', () => search(q.value));
q.addEventListener('keydown', e => {
  const items = [...out.querySelectorAll('a')];
  if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
    e.preventDefault();
    sel = (sel + (e.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length;
    items.forEach((a, i) => a.classList.toggle('sel', i === sel));
  } else if (e.key === 'Enter' && items.length) {
    location.href = items[Math.max(sel, 0)].href;
  } else if (e.key === 'Escape') { out.hidden = true; q.blur(); }
});
document.addEventListener('keydown', e => {
  if (e.key === '/' && document.activeElement !== q) { e.preventDefault(); q.focus(); }
});
document.addEventListener('click', e => { if (!e.target.closest('.search')) out.hidden = true; });

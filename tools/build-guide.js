// Builds the Paytram guide mockup from the GitBook markdown export.
// Usage: node tools/build-guide.js
// Input:  content/gitbook/pages/*.md
// Output: mockup/guide/*.html, mockup/guide/img/*, mockup/guide/search.json

const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const { execFileSync } = require('child_process');
const { marked } = require('marked');

const ROOT = path.resolve(__dirname, '..');
const SRC = path.join(ROOT, 'content/gitbook/pages');
const OUT = path.join(ROOT, 'mockup/guide');
const IMG = path.join(OUT, 'img');
const GB = 'https://fast-track-digital.gitbook.io/paytram-documentation/';

// Navigation: task groups, page order, plain titles and one-line summaries.
const NAV = [
  { group: 'Start here', items: [
    ['read-this-first.md', 'read-this-first', 'Read this first', 'How Paytram works and what to set up before you build.'],
    ['download-links__download-links-all-gateways.md', 'install', 'Install Paytram', 'Install links for every gateway package.'],
    ['licensing__licensing.md', 'licensing', 'Licensing', 'How Paytram Plus licenses are assigned.'],
  ]},
  { group: 'Connect your gateway', items: [
    ['initial-setup__accept-blue.md', 'accept-blue', 'Connect Accept Blue', 'Credentials and setup for Accept Blue.'],
    ['initial-setup__authorize.net.md', 'authorize-net', 'Connect Authorize.net', 'Credentials and setup for Authorize.net.'],
    ['initial-setup__cardknox.md', 'cardknox', 'Connect Cardknox / Sola', 'Credentials and setup for Cardknox.'],
    ['initial-setup__nmi.md', 'nmi', 'Connect NMI', 'Credentials and setup for NMI.'],
    ['initial-setup__stripe.md', 'stripe', 'Connect Stripe', 'Credentials and setup for Stripe.'],
    ['initial-setup__usaepay.md', 'usaepay', 'Connect USAePay', 'Credentials and setup for USAePay.'],
    ['initial-setup__permissions-all-gateways.md', 'permissions', 'Give users access', 'Permission sets every gateway needs.'],
  ]},
  { group: 'Take payments', items: [
    ['making-charges__making-a-credit-card-charge.md', 'charge-a-card', 'Charge a card', 'Build a Screen Flow that charges a card.'],
    ['making-charges__making-a-credit-card-charge__making-a-credit-card-authorization.md', 'authorize-a-card', 'Authorize a card', 'Hold funds now and capture later.'],
    ['making-charges__making-a-credit-card-charge__capturing-an-existing-authorization.md', 'capture-an-authorization', 'Capture an authorization', 'Collect funds from an earlier authorization.'],
    ['making-charges__making-an-ach-charge.md', 'charge-ach', 'Charge a bank account (ACH)', 'Pull a payment from a checking or savings account.'],
  ]},
  { group: 'Saved cards and recurring', items: [
    ['saving-and-charging-saved-payment-methods__saving-cards-in-salesforce.md', 'save-a-card', 'Save a card', 'Tokenize a card and store it on a record.'],
    ['saving-and-charging-saved-payment-methods__charging-previously-saved-cards.md', 'charge-a-saved-card', 'Charge a saved card', 'Charge a stored token without re-entering the card.'],
    ['recurring-payments__setting-up-recurring-payments.md', 'recurring-payments', 'Set up recurring payments', 'Charge on a schedule with Flow.'],
  ]},
  { group: 'Voids and refunds', items: [
    ['voids-and-refunds__voids.md', 'void-a-payment', 'Void a payment', 'Cancel a charge before it settles.'],
    ['voids-and-refunds__refunds.md', 'refund-a-payment', 'Refund a payment', 'Return all or part of a settled charge.'],
  ]},
  { group: 'Payment forms', items: [
    ['payment-links-and-forms__payment-forms.md', 'payment-forms', 'Build a payment form', 'Collect payments from people outside Salesforce.'],
  ]},
  { group: 'Paytram Free', items: [
    ['paytram-free__paytram-free-installation.md', 'free-install', 'Install Paytram Free', 'Install the free package from AppExchange.'],
    ['paytram-free__paytram-free-configuration.md', 'free-configure', 'Configure Paytram Free', 'Connect Authorize.net to the free package.'],
    ['paytram-free__paytram-free-usage.md', 'free-usage', 'Use Paytram Free', 'Charge a card with the free package.'],
  ]},
];

const pages = NAV.flatMap(g => g.items.map(([src, slug, title, summary]) => ({ src, slug, title, summary, group: g.group })));
const bySrcUrl = {};
for (const p of pages) bySrcUrl[GB + p.src.replace(/__/g, '/')] = p.slug + '.html';

fs.mkdirSync(IMG, { recursive: true });

const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const decode = s => s.replace(/&amp;/g, '&');
const slugify = s => s.toLowerCase().replace(/<[^>]+>/g, '').replace(/&[^;]+;/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

// Many source images are old Google Docs paste links that now 404.
// GitBook still serves them through its signed image cache, so read those
// cache URLs from the live GitBook pages.
const proxy = {};
for (const p of pages) {
  const live = GB + p.src.replace(/__/g, '/').replace(/\.md$/, '');
  let html = '';
  try { html = execFileSync('curl', ['-sL', '-A', 'Mozilla/5.0', live], { maxBuffer: 1 << 26 }).toString(); } catch { continue; }
  html = html.replace(/&amp;/g, '&');
  for (const m of html.matchAll(/https:\/\/fast-track-digital\.gitbook\.io\/paytram-documentation\/~gitbook\/image\?url=([^&"\s]+)[^"\s,]*/g)) {
    const orig = decodeURIComponent(m[1]);
    const w = +((m[0].match(/width=(\d+)/) || [0, 0])[1]);
    if (!proxy[orig] || w > proxy[orig].w) proxy[orig] = { w, u: m[0] };
  }
}
console.log('gitbook image cache urls:', Object.keys(proxy).length);

const missing = [];
// Retaken screenshots: drop <file>.png into content/shots and rebuild.
const SHOTS = path.join(__dirname, '../content/shots');
fs.mkdirSync(SHOTS, { recursive: true });
let CUR = null;
const shotFor = {}, shotCount = {}, shots = [];
const clean = t => t.replace(/<[^>]+>|!\[[^\]]*\]\([^)]*\)|\{%[^%]*%\}|https?:\S+|&#x20;/g, ' ').replace(/[*\\]/g, '').replace(/[ \t]+/g, ' ');
function needShot(real) {
  if (!shotFor[real]) {
    const n = shotCount[CUR.slug] = (shotCount[CUR.slug] || 0) + 1;
    const file = `${CUR.slug}-${String(n).padStart(2, '0')}.png`;
    const at = CUR.md.indexOf(real.replace(/&/g, '&amp;')) > -1 ? CUR.md.indexOf(real.replace(/&/g, '&amp;')) : CUR.md.indexOf(real);
    const lines = s => s.split('\n').map(clean).map(x => x.trim()).filter(x => x && !/^\|?[-| ]+\|?$/.test(x));
    const before = lines(CUR.md.slice(CUR.md.indexOf('\n', Math.max(0, at - 700)), CUR.md.lastIndexOf('\n', at))).slice(-2);
    const after = lines(CUR.md.slice(CUR.md.indexOf('\n', at), CUR.md.indexOf('\n', at) + 400)).slice(0, 1);
    shotFor[real] = { file, page: CUR.title, slug: CUR.slug, before, after };
    shots.push(shotFor[real]);
  }
  const { file } = shotFor[real];
  if (fs.existsSync(path.join(SHOTS, file))) { fs.copyFileSync(path.join(SHOTS, file), path.join(IMG, file)); return 'img/' + file; }
  missing.push(real);
  const svg = '_need-' + file.replace('.png', '.svg');
  fs.writeFileSync(path.join(IMG, svg), `<svg xmlns="http://www.w3.org/2000/svg" width="760" height="200" viewBox="0 0 760 200"><rect width="760" height="200" fill="#F7F5F1"/><rect x="1" y="1" width="758" height="198" fill="none" stroke="#E4E1DC" stroke-width="2" stroke-dasharray="8 6"/><text x="380" y="96" text-anchor="middle" font-family="Inter,Arial,sans-serif" font-size="17" font-weight="600" fill="#424862">Screenshot needed</text><text x="380" y="124" text-anchor="middle" font-family="Inter,Arial,sans-serif" font-size="14" fill="#6B7189">Save as content/shots/${file}</text></svg>`);
  return 'img/' + svg;
}
// Screenshots recovered from the original Google Docs (content/gdocs).
const RECOVERED = JSON.parse(fs.readFileSync(path.join(__dirname, '../content/gdocs/recovered.json'), 'utf8'));
function localImage(url) {
  const real = decode(url);
  const ext = (real.match(/\.(png|jpe?g|gif|webp|svg)/i) || ['.png'])[0].toLowerCase();
  const name = crypto.createHash('sha1').update(real.replace(/[?&](key|token)=[^&]*/g, '')).digest('hex').slice(0, 12) + ext;
  const file = path.join(IMG, name);
  if (!fs.existsSync(file) && RECOVERED[real]) fs.copyFileSync(path.join(__dirname, '../content/gdocs', RECOVERED[real]), file);
  if (!fs.existsSync(file)) {
    const tries = [real, proxy[real] && proxy[real].u].filter(Boolean);
    let ok = false;
    for (const t of tries) {
      try { execFileSync('curl', ['-sfL', '-A', 'Mozilla/5.0', '-o', file, t], { timeout: 60000 }); ok = true; break; } catch {}
    }
    if (!ok) { try { fs.unlinkSync(file); } catch {} return needShot(real); }
  }
  return 'img/' + name;
}

function convert(md) {
  md = md.replace(/^> For the complete documentation index[^\n]*\n/, '');
  md = md.replace(/^\s*# [^\n]*\n/, '');
  // Known broken link in the source page.
  md = md.replace('https://login.salesforce.com/packagihttps://', 'https://');
  // Internal links.
  md = md.replace(/https:\/\/fast-track-digital\.gitbook\.io\/paytram-documentation\/[^)\s"]+\.md/g, u => bySrcUrl[u] || u);
  // GitBook blocks.
  md = md.replace(/\{% hint style="(\w+)" %\}/g, '\n<div class="callout callout-$1">\n\n')
         .replace(/\{% endhint %\}/g, '\n\n</div>\n')
         .replace(/\{% tabs %\}/g, '\n<div class="tabset">\n\n')
         .replace(/\{% endtabs %\}/g, '\n\n</div>\n')
         .replace(/\{% tab title="([^"]*)" %\}/g, '\n<div class="tabpane" data-title="$1">\n\n')
         .replace(/\{% endtab %\}/g, '\n\n</div>\n');
  // Images.
  // One pass, so images are handled in page order.
  md = md.replace(/!\[([^\]]*)\]\(([^)\s]+)\)|src="([^"]+)"/g, (_, alt, u, v) =>
    u !== undefined ? `![${alt}](${localImage(u)})` : /^https?:/.test(decode(v)) ? `src="${localImage(v)}"` : `src="${v}"`);

  let html = marked.parse(md);
  // Heading ids for the "On this page" list.
  const toc = [];
  const seen = {};
  html = html.replace(/<h([23])>(.*?)<\/h\1>/g, (_, lvl, inner) => {
    const text = inner.replace(/<[^>]+>/g, '').replace(/&#x20;/g, '').trim();
    if (!text) return '';
    let id = slugify(text) || 'section';
    if (seen[id]) id += '-' + (++seen[id]); else seen[id] = 1;
    toc.push({ lvl: +lvl, id, text });
    return `<h${lvl} id="${id}">${inner}</h${lvl}>`;
  });
  html = html.replace(/<table>/g, '<div class="table-wrap"><table>').replace(/<\/table>/g, '</table></div>');
  html = html.replace(/<figcaption><\/figcaption>/g, '');
  html = html.replace(/<img /g, '<img loading="lazy" ');
  return { html, toc };
}

const HEADER = `
<header class="nav">
  <div class="wrap wide">
    <a class="logo" href="../index.html"><img src="../img/logo.png" alt="Paytram"></a>
    <ul>
      <li><a href="../index.html#features">Features</a></li>
      <li><a href="../index.html#solutions">Solutions</a></li>
      <li><a href="../index.html#pricing">Pricing</a></li>
      <li><a href="../demo.html">Demo</a></li>
      <li><a href="index.html" class="active">Guide</a></li>
      <li><a href="../partners.html">Partners</a></li>
    </ul>
    <div class="cta">
      <a class="btn btn-ghost btn-sm" href="https://cal.com/sruly/15">Book a demo</a>
      <a class="btn btn-primary btn-sm" href="https://ftdigital.my.site.com/paytram/s/">Get Paytram Plus</a>
    </div>
  </div>
</header>
<div class="guidebar">
  <div class="wrap wide">
    <a class="gtitle" href="index.html"><span class="gmark">P</span>Paytram guide</a>
    <div class="search">
      <svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg>
      <input id="q" type="search" placeholder="What do you need help with?" autocomplete="off">
      <kbd>/</kbd>
      <div id="results" class="results" hidden></div>
    </div>
  </div>
</div>`;

function sidebar(active) {
  return `<nav class="side" aria-label="Guide">
    <a class="side-home${active ? '' : ' on'}" href="index.html">Guide home</a>
    ${NAV.map(g => `<div class="side-group"><p>${g.group}</p><ul>${g.items.map(([, slug, title]) =>
      `<li><a href="${slug}.html"${slug === active ? ' class="on" aria-current="page"' : ''}>${title}</a></li>`).join('')}</ul></div>`).join('')}
    <div class="side-foot">
      <a href="#">Read all as Markdown</a>
      <a href="#">Suggest an edit</a>
    </div>
  </nav>`;
}

function shell(title, body) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)} | Paytram guide</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Inter+Tight:wght@600;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="guide.css">
</head>
<body>
${HEADER}
${body}
<div class="mock-note">Guide mockup v1</div>
<script src="search.js"></script>
<script src="guide.js"></script>
</body>
</html>`;
}

const index = [];
pages.forEach((p, i) => {
  const md = fs.readFileSync(path.join(SRC, p.src), 'utf8');
  CUR = { slug: p.slug, title: p.title, md };
  const { html, toc } = convert(md);
  const prev = pages[i - 1], next = pages[i + 1];
  const plain = html.replace(/<[^>]+>/g, ' ').replace(/&[^;]+;/g, ' ').replace(/\s+/g, ' ').trim();
  index.push({ t: p.title, g: p.group, u: p.slug + '.html', s: p.summary, h: toc.map(x => x.text).join(' · '), x: plain.slice(0, 4000) });

  const body = `
<div class="layout">
  ${sidebar(p.slug)}
  <main class="article">
    <p class="crumb"><a href="index.html">Guide</a> <span>/</span> ${p.group}</p>
    <h1>${esc(p.title)}</h1>
    <p class="summary">${esc(p.summary)}</p>
    <div class="prose">${html}</div>
    <div class="helpful">
      <span>Did this page help?</span>
      <button>Yes</button><button>No</button>
      <a href="#">Contact support</a>
    </div>
    <div class="pager">
      ${prev ? `<a class="prev" href="${prev.slug}.html"><small>Previous</small>${esc(prev.title)}</a>` : '<span></span>'}
      ${next ? `<a class="next" href="${next.slug}.html"><small>Next</small>${esc(next.title)}</a>` : '<span></span>'}
    </div>
  </main>
  <aside class="toc">
    ${toc.length ? `<p>On this page</p><ul>${toc.map(t => `<li class="l${t.lvl}"><a href="#${t.id}">${t.text}</a></li>`).join('')}</ul>` : ''}
    <div class="toc-card">
      <b>Want us to set it up?</b>
      <span>QuickStart: we connect your gateway and build your first Flows.</span>
      <a href="https://cal.com/sruly/15">Book a QuickStart →</a>
    </div>
  </aside>
</div>`;
  fs.writeFileSync(path.join(OUT, p.slug + '.html'), shell(p.title, body));
  console.log('page', p.slug, toc.length, 'headings');
});

// Guide home.
const home = `
<div class="layout home">
  ${sidebar(null)}
  <main class="article">
    <div class="partner-note">Need help building your payment Flows? <a href="https://cal.com/sruly/15">Book a QuickStart</a> or <a href="../partners.html">work with an implementation partner</a>.</div>
    <h1>Paytram guide</h1>
    <p class="summary">Set up your gateway, build payment Flows, and handle saved cards, recurring billing and refunds. Search above or pick a topic.</p>
    <div class="start">
      <a href="read-this-first.html"><b>1</b><span><strong>Read this first</strong>How Paytram fits into Salesforce.</span></a>
      <a href="install.html"><b>2</b><span><strong>Install Paytram</strong>Pick the package for your gateway.</span></a>
      <a href="accept-blue.html"><b>3</b><span><strong>Connect your gateway</strong>Add credentials once.</span></a>
      <a href="charge-a-card.html"><b>4</b><span><strong>Charge a card</strong>Build your first payment Flow.</span></a>
    </div>
    <div class="topic-grid">
      ${NAV.map(g => `<section class="topic"><h2>${g.group}</h2><ul>${g.items.map(([, slug, title, summary]) =>
        `<li><a href="${slug}.html">${title}</a><span>${summary}</span></li>`).join('')}</ul></section>`).join('')}
    </div>
  </main>
</div>`;
fs.writeFileSync(path.join(OUT, 'index.html'), shell('Guide', home));
fs.writeFileSync(path.join(OUT, 'search.js'), 'window.GUIDE_INDEX=' + JSON.stringify(index) + ';');
fs.writeFileSync(path.join(IMG, '_missing.svg'), `<svg xmlns="http://www.w3.org/2000/svg" width="760" height="200" viewBox="0 0 760 200"><rect width="760" height="200" fill="#F7F5F1"/><rect x="1" y="1" width="758" height="198" fill="none" stroke="#E4E1DC" stroke-width="2" stroke-dasharray="8 6"/><text x="380" y="96" text-anchor="middle" font-family="Inter,Arial,sans-serif" font-size="17" font-weight="600" fill="#424862">Screenshot needed</text><text x="380" y="124" text-anchor="middle" font-family="Inter,Arial,sans-serif" font-size="14" fill="#6B7189">The original image link in GitBook no longer works.</text></svg>`);
const report = pages.map(p => ({ page: p.title, n: (fs.readFileSync(path.join(OUT, p.slug + '.html'), 'utf8').match(/_need-[^"]+\.svg/g) || []).length })).filter(r => r.n);
console.log('missing screenshots by page:'); report.forEach(r => console.log('  ' + r.n + '  ' + r.page));
console.log('done:', pages.length, 'pages,', fs.readdirSync(IMG).length - 1, 'images,', missing.length, 'missing');

// Shot list for retaking the missing screenshots.
const todo = shots.filter(x => !fs.existsSync(path.join(SHOTS, x.file)));
let list = `# Screenshots to retake\n\n${todo.length} of ${shots.length} still needed. Take each one in a Salesforce org with Paytram and Accept Blue set up. Save it in this folder under the file name shown, then run \`node tools/build-guide.js\`.\n`;
let pg = '';
for (const x of todo) {
  if (x.page !== pg) { pg = x.page; list += `\n## ${pg}\n\nPage: mockup/guide/${x.slug}.html\n`; }
  list += `\n**${x.file}**\n\n- Comes after: ${x.before.join(' / ') || '(start of page)'}\n- Followed by: ${x.after.join(' ') || '(end of page)'}\n`;
}
fs.writeFileSync(path.join(SHOTS, 'SHOT-LIST.md'), list);
console.log('shot list:', todo.length, 'needed');

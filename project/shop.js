
/* Cast & Reel shared script: menu bar, footer, product cards, cart, checkout.
   Needs products.js loaded first. */

const $ = (s, r = document) => r.querySelector(s);

const $$ = (s, r = document) => [...r.querySelectorAll(s)];

const esc = s => String(s).replace(/[&<>"']/g, c => ({
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;'
}[c]));

const money = n => CURRENCY + ' ' + n.toFixed(2);

const FREE_SHIPPING_FROM = 150, SHIPPING = 10;


/* ---------- Storage (cart and signed-in name live in this browser) ---------- */
const store = {
  get(k, d) { try { const v = JSON.parse(localStorage.getItem(k)); return v ?? d; } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} },
  del(k) { try { localStorage.removeItem(k); } catch (e) {} }
};

const Cart = {
  items: () => store.get('cr_cart', []),
  save(l) { store.set('cr_cart', l); badge(); },
  add(id, size, name) {
    const l = this.items(), i = l.find(x => x.id === id && x.size === size && (x.name || '') === (name || ''));
    i ? i.qty = Math.min(99, i.qty + 1) : l.push({ id, size, name, qty: 1 });
    this.save(l);
  },

  change(id, size, d, name) {
    const l = this.items(), i = l.find(x => x.id === id && x.size === size && (x.name || '') === (name || ''));
    if (i) i.qty = Math.min(99, i.qty + d);
    this.save(l.filter(x => x.qty > 0));
  },

  remove(id, size, name) { this.save(this.items().filter(x => !(x.id === id && x.size === size && (x.name || '') === (name || '')))); },
  clear() { this.save([]); },
  count() { return this.items().reduce((n, x) => n + x.qty, 0); }
};

function badge() { $$('.badge').forEach(b => { b.textContent = Cart.count(); b.hidden = !Cart.count(); }); }

/* ---------- Pictures: real photo if present, drawn illustration if not ---------- */
const hue = s => [...s].reduce((h, c) => (h * 31 + c.charCodeAt(0)) % 360, 7);
function art(kind, seed) {
  const color = `hsl(${hue(seed)} 70% 48%)`;
  let shape;

  if (kind === 'rod') {
    shape = `<path d="M12 108 35 82 108 12" stroke="#6c4828" stroke-width="5"/><path d="M12 108 25 95" stroke="#d8b18a" stroke-width="9"/><circle cx="42" cy="76" r="9" fill="#f3f7f5" stroke="#0e2530"/><path d="M42 85v11"/>`;
  } else {
    const variant = [...seed].reduce((n, c) => n + c.charCodeAt(0), 0) % 5;

    if (variant === 0) shape = `<path d="M14 60Q35 34 82 49L105 35 101 60 109 79 83 67Q36 88 14 60Z" fill="${color}"/><circle cx="33" cy="54" r="4" fill="#fff"/><path d="M54 49l-6-12m21 14 3-13"/>`;
    else if (variant === 1) shape = `<path d="M23 61Q26 31 56 38L79 44 91 34 89 58 102 72 79 67 56 79Q29 83 23 61Z" fill="${color}"/><circle cx="39" cy="53" r="4" fill="#fff"/><path d="M30 42 20 28m18 12 0-17"/>`;
    else if (variant === 2) shape = `<path d="M54 18 72 52 61 100 43 67Z" fill="${color}"/><path d="M43 67 24 81m37 19 18 10"/><circle cx="56" cy="52" r="4" fill="#fff"/>`;
    else if (variant === 3) shape = `<path d="M17 61Q34 36 76 49L101 42 96 61 103 76 76 68Q36 86 17 61Z" fill="${color}"/><path d="M29 49q10 10 0 20m14-24q10 15 0 29"/><circle cx="34" cy="55" r="3" fill="#fff"/>`;
    else shape = `<ellipse cx="57" cy="60" rx="34" ry="15" transform="rotate(-24 57 60)" fill="${color}"/><path d="M80 45 98 29 94 51 109 61 86 67"/><circle cx="40" cy="59" r="4" fill="#fff"/><path d="M42 76 31 91m23-20 3 20"/>`;
  }
  return `<svg viewBox="0 0 120 120" role="img" aria-label="Illustrated ${kind === 'rod' ? 'fishing rod' : 'fishing bait'} product" fill="none" stroke="#0e2530" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">${shape}</svg>`;
}

const pic = (src, kind, seed, alt) =>
  `<div class="pic"><img src="${src || `images/products/${seed}.jpg`}" alt="${esc(alt)}" loading="lazy" data-kind="${kind}" data-seed="${esc(seed)}"></div>`;

document.addEventListener('error', e => {
  const im = e.target;
  if (!(im instanceof HTMLImageElement) || !im.dataset.kind) return;
  const box = document.createElement('div');
  box.innerHTML = art(im.dataset.kind, im.dataset.seed);
  const svg = box.firstElementChild;
  svg.setAttribute('role', 'img'); svg.setAttribute('aria-label', im.alt);
  im.replaceWith(svg);
}, true);

/* ---------- Menu bar and footer ---------- */
function header() {
  const page = document.body.dataset.page, user = store.get('cr_user', null);
  const link = (href, key, label) => `<a href="${href}"${page === key ? ' aria-current="page"' : ''}>${label}</a>`;

  $('#site-header').outerHTML = `<header class="site-header"><div class="bar">
    <a class="brand" href="main.html">Cast & Reel</a>
    <button class="menu-btn" type="button" aria-expanded="false" aria-controls="nav">Menu</button>
    <nav id="nav" aria-label="Main">${link('main.html', 'home', 'Home')}${link('rods.html', 'rods', 'Fishing rods')}${link('baits.html', 'baits', 'Fishing bait')}</nav>
    <div class="actions">
      ${user ? `<span class="hi">Hi, ${esc(user)}</span><button type="button" class="linkbtn" id="signout">Sign out</button>` : '<a href="login.html">Sign in</a>'}
      <a href="cart.html"${page === 'cart' ? ' aria-current="page"' : ''}>Cart <span class="badge" hidden>0</span></a>
    </div></div></header>`;
}

function footer() {
  $('#site-footer').outerHTML = `<footer class="site-footer"><div class="in"><b>Cast & Reel</b>
    <a class="back-to-top" href="#top" onclick="window.scrollTo({top:0,behavior:'smooth'}); return false;">Back to top ↑</a>
    <small>Demo store with sample products. No real payments are taken.</small></div></footer>`;
}

/* ---------- Product cards ---------- */
const card = p => {
  const initialImg = p.images ? p.images[0] : (p.image || `images/products/${p.id}.jpg`);
  // Use p.colors if available, otherwise fall back to p.sizes
  const options = p.colors || p.sizes || [];
  const optionLabel = p.colors ? 'Color' : 'Size';

  return `<article class="prod" data-id="${p.id}">
  ${pic(initialImg, p.cat, p.id, p.name)}
  <div class="info">
    <p class="bn">${esc(p.brand)}</p>
    <h3>${esc(p.name)}</h3>
    <p class="rating">${p.rating === null ? 'No reviews yet' : `★ ${p.rating.toFixed(1)} / 5 (${p.reviews} ${p.reviews === 1 ? 'review' : 'reviews'})`}</p>
    <div class="sizes" role="group" aria-label="${optionLabel}"><span>${optionLabel}</span>${options.map((s, i) => `<button type="button" class="chip" aria-pressed="${i === 0}">${esc(s)}</button>`).join('')}</div>
    <div class="buy"><span class="price">${money(p.price)}</span><button type="button" class="add" aria-label="Add ${esc(p.name)} to cart" title="Add to cart">🛒 Add to cart</button></div>
  </div></article>`;
};

function grids() {
  $$('[data-grid]').forEach(el => {
    const list = PRODUCTS.filter(p => p.cat === el.dataset.grid);
    const isHome = document.body.dataset.page === 'home';
    const limit = Number(el.dataset.previewCount || list.length);
    el.dataset.expanded = 'false';
    el.innerHTML = (isHome ? list.slice(0, limit) : list).map(card).join('');
    const more = $(`[data-show-more="${el.dataset.grid}"]`);
    if (more) more.hidden = !isHome || list.length <= limit;
    if (more) more.textContent = 'Show more';
  });
}

function toggleMore(category) {
  const grid = $(`[data-grid="${category}"]`);
  if (!grid) return;
  const list = PRODUCTS.filter(p => p.cat === category);
  const limit = Number(grid.dataset.previewCount || list.length);
  const expanded = grid.dataset.expanded !== 'true';
  grid.dataset.expanded = String(expanded);
  grid.innerHTML = (expanded ? list : list.slice(0, limit)).map(card).join('');
  const button = $(`[data-show-more="${category}"]`);
  if (button) button.textContent = expanded ? 'Show less' : 'Show more';
}

/* ---------- Cart page ---------- */
function totals() {
  const rows = Cart.items().map(i => ({ ...i, p: PRODUCTS.find(p => p.id === i.id) })).filter(r => r.p);
  const sub = rows.reduce((s, r) => s + r.p.price * r.qty, 0), ship = !rows.length || sub >= FREE_SHIPPING_FROM ? 0 : SHIPPING;
  return { rows, sub, ship, total: sub + ship };
}

function renderCart() {
  const root = $('#cart');
  if (!root) return;
  const { rows, sub, ship, total } = totals();
  if (!rows.length) {
    root.innerHTML = '<div class="empty"><h2>Your cart is empty</h2><p>Add a rod or some bait and it will show up here.</p><a class="btn btn-primary" href="main.html">Back to main page</a></div>';
    return;
  }
  root.innerHTML = `<div class="lines">${rows.map(r => {
    const d = `data-id="${r.id}" data-size="${esc(r.size)}" data-name="${esc(r.name || '')}"`;
    return `<div class="line">${pic(r.p.image || `images/products/${r.id}.jpg`, r.p.cat, r.id, r.name || r.p.name)}
      <div><p class="bn">${esc(r.p.brand)}</p><h3>${esc(r.name || r.p.name)}</h3><p class="muted">Color/Option ${esc(r.size)}</p>
        <div class="qty"><button type="button" ${d} data-act="dec" aria-label="Fewer">−</button><span aria-label="Quantity">${r.qty}</span><button type="button" ${d} data-act="inc" aria-label="More">+</button></div></div>
      <div class="end"><b>${money(r.p.price * r.qty)}</b><small>${money(r.p.price)} each</small><button type="button" class="linkbtn danger" ${d} data-act="rm">Remove</button></div></div>`;
  }).join('')}</div>
  <aside class="summary"><h2>Order summary</h2>
    <dl><dt>Items</dt><dd>${Cart.count()}</dd><dt>Subtotal</dt><dd>${money(sub)}</dd><dt>Shipping</dt><dd>${ship ? money(ship) : 'Free'}</dd><dt class="tot">Total</dt><dd class="tot">${money(total)}</dd></dl>
    ${ship ? `<p class="muted">Free shipping from ${money(FREE_SHIPPING_FROM)}.</p>` : ''}
    <button type="button" id="checkout" class="btn btn-primary full">Checkout</button>
    <a class="btn btn-line full" href="main.html">Continue shopping</a></aside>`;
}

function placeOrder() {
  const { total } = totals(), no = 'CR-' + Math.random().toString(36).slice(2, 8).toUpperCase();
  Cart.clear();
  $('#cart').innerHTML = `<div class="empty"><h2>Order placed</h2><p>Thanks, ${esc(store.get('cr_user', ''))}. Your order number is <b>${no}</b> and the total is ${money(total)}.</p>
    <p class="muted">This is a demo store, so no payment was taken.</p><a class="btn btn-primary" href="main.html">Back to main page</a></div>`;
}

/* ---------- Toast notification ---------- */
let toastTimer;
function toast(msg) {
  let el = $('#toast');
  if (!el) { el = document.createElement('div'); el.id = 'toast'; el.setAttribute('role', 'status'); document.body.append(el); }
  el.textContent = msg; el.classList.add('show');
  clearTimeout(toastTimer); toastTimer = setTimeout(() => el.classList.remove('show'), 2200);
}

/* ---------- Clicks ---------- */
document.addEventListener('click', e => {
  const t = e.target.closest('button');
  if (!t) return;
  if (t.dataset.showMore) {
    toggleMore(t.dataset.showMore);
  } else if (t.classList.contains('chip')) {
    const chips = $$('.chip', t.parentNode);
    chips.forEach(c => c.setAttribute('aria-pressed', String(c === t)));

    const index = chips.indexOf(t);
    const cardEl = t.closest('.prod');
    const product = PRODUCTS.find(p => p.id === cardEl.dataset.id);

    if (product) {
      // Change Image only for products with a colors array
      if (product.colors && product.images && product.images[index] !== undefined) {
        $('.pic img', cardEl).src = product.images[index];
      }
      // Update the displayed product name for the selected color
      if (product.names && product.names[index] !== undefined) {
        $('h3', cardEl).textContent = product.names[index];
      }
    }

    const add = $('.add', cardEl);
    if (add) add.setAttribute('aria-label', `Add ${$('h3', cardEl).textContent} (${t.textContent}) to cart`);
  } else if (t.classList.contains('add')) {
    const c = t.closest('.prod'), size = $('.chip[aria-pressed="true"]', c).textContent;
    Cart.add(c.dataset.id, size, $('h3', c).textContent);
    toast(`Added to cart: ${$('h3', c).textContent} (${size})`);
  } else if (t.classList.contains('menu-btn')) {
    t.setAttribute('aria-expanded', String($('#nav').classList.toggle('open')));
  } else if (t.id === 'signout') {
    store.del('cr_user'); location.href = 'login.html';
  } else if (t.dataset.act) {
    const { act, id, size, name } = t.dataset;
    act === 'rm' ? Cart.remove(id, size, name) : Cart.change(id, size, act === 'inc' ? 1 : -1, name);
    renderCart();
  } else if (t.id === 'checkout') {
    if (!store.get('cr_user', null)) { location.href = 'login.html?next=cart.html'; return; }
    placeOrder();
  }
});

header(); footer(); grids(); renderCart(); badge();

// STRIDE — sneaker store demo. One page app (hash routes); bag & wishlist saved in the browser.
// Photos: Unsplash (free license). Product names describe the photo (not official model names).
const IMG = (id, w = 900) => `https://images.unsplash.com/photo-${id}?w=${w}&q=80&auto=format&fit=crop`;
const SIZES = [38, 39, 40, 41, 42, 43, 44, 45];
const COL = { White: '#f4f2ee', Black: '#161616', Orange: '#ef7d4f', Teal: '#1d5c63', Navy: '#1f2a44', Red: '#b3262e', Sage: '#b9c9a6', Green: '#2f8f4e', Sand: '#d9c3a3', Grey: '#9fa3a8', Burgundy: '#6c1f2d', Multi: 'conic-gradient(#ef7d4f,#2f8f4e,#1f2a44,#ef7d4f)' };
const ORIG = 'STRIDE Originals';
const P = [
  ['p1', 'Nike', 'Air Runner Sunset', 'Lifestyle', 5900, 0, ['White', 'Orange'], ['1600185365483-26d7a4cc7519', '1600185365926-3a2ce3cdb9eb', '1600185365778-7875a359b924'], ['new', 'best'], [38, 39, 40, 41, 42]],
  ['p2', ORIG, 'Court Essential White', 'Lifestyle', 2450, 0, ['White'], ['1587563871167-1ee9c731aefb'], ['best'], [39, 40, 41, 42, 43, 44]],
  ['p3', 'Nike', 'Runner 95 Teal', 'Running', 6400, 0, ['Teal', 'White'], ['1550399865-ec7d23b18e8e'], ['new'], [41, 42, 43, 44]],
  ['p4', 'Nike', 'Contrast Runner', 'Running', 5200, 0, ['Black', 'White'], ['1662411198835-c5a151d2af9e'], [], [40, 41, 42, 43, 44, 45]],
  ['p5', 'Nike', 'Hoop Navy Infrared', 'Basketball', 6900, 0, ['Navy', 'Red'], ['1710643301117-4d738aeb1e69', '1710553455491-482fa1751dc4'], ['new'], [42, 43, 44, 45]],
  ['p6', ORIG, 'All Black Leather Low', 'Lifestyle', 2900, 0, ['Black'], ['1632497775901-50ba4637399f', '1632497775897-815042a13216'], ['best'], [40, 41, 42, 43, 44, 45]],
  ['p7', 'Nike', 'Low Sage Green', 'Lifestyle', 5400, 0, ['Sage', 'White'], ['1695831440805-1b623520e70e'], ['new'], [38, 39, 40, 41]],
  ['p8', 'Nike', 'Low Green Toe', 'Lifestyle', 5100, 6000, ['White', 'Green'], ['1699198489130-2e02f3726612'], ['sale'], [40, 41, 42]],
  ['p9', 'Puma', 'Court Low White', 'Lifestyle', 3200, 3800, ['White'], ['1608231387042-66d1773070a5'], ['sale'], [38, 39, 40, 41, 42]],
  ['p10', 'Jordan', 'High Gym Red', 'Basketball', 8900, 0, ['White', 'Red'], ['1656944227421-416b1d2186c9', '1656944227480-98180d2a5155'], ['new', 'best'], [42, 43, 44]],
  ['p11', ORIG, 'Court Sand', 'Lifestyle', 2700, 0, ['Sand', 'White'], ['1603808033192-082d6919d3e1'], [], [38, 39, 40, 41]],
  ['p12', ORIG, 'Cloud Low White', 'Lifestyle', 2600, 0, ['White'], ['1625860191460-10a66c7384fb'], ['new'], [39, 40, 41, 42, 43]],
  ['p13', ORIG, 'Colorblock Trail', 'Running', 3400, 0, ['Multi'], ['1560769629-975ec94e6a86'], [], [40, 41, 42, 43]],
  ['p14', 'Vans', 'Old Skool Burgundy', 'Skate', 2800, 0, ['Burgundy', 'White'], ['1525966222134-fcfa99b8ae77'], ['best'], [38, 39, 40, 41, 42]],
  ['p15', 'Nike', 'Low Grey Monochrome', 'Lifestyle', 5300, 5900, ['Grey'], ['1656164603279-b989e21168ba', '1656164753657-8ff832063a71'], ['sale'], [41, 42, 43, 44]],
].map(([id, brand, name, cat, price, old, colors, imgs, tags, inStock]) => ({ id, brand, name, cat, price, old, colors, imgs, tags, inStock }));
const CATS = ['Lifestyle', 'Running', 'Basketball', 'Skate'];
const BRANDS = ['Nike', 'Jordan', 'Adidas', 'New Balance', 'Puma', 'ASICS', 'Converse', 'Vans', 'Reebok', 'On Running', 'Hoka', 'Salomon', 'Skechers', 'Under Armour', ORIG];
const GOVS = ['Cairo', 'Giza', 'Alexandria', 'Qalyubia', 'Dakahlia', 'Sharqia', 'Gharbia', 'Monufia', 'Beheira', 'Damietta', 'Port Said', 'Ismailia', 'Suez', 'Faiyum', 'Beni Suef', 'Minya', 'Assiut', 'Sohag', 'Qena', 'Luxor', 'Aswan', 'Red Sea', 'Matrouh', 'North Sinai', 'South Sinai', 'Kafr El Sheikh', 'New Valley'];
const FREE = 3000, SHIP = 75;

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const egp = (n) => 'EGP ' + n.toLocaleString('en-US');
const load = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };
let bag = load('bag', []).filter((l) => P.some((p) => p.id === l.id)), wish = load('wish', []);
const byId = (id) => P.find((p) => p.id === id);
const ICON = {
  heart: '<svg viewBox="0 0 24 24"><path d="M12 20s-7-4.4-9-9.2C1.6 7.3 4 4 7.4 4c2 0 3.6 1.2 4.6 2.7C13 5.2 14.6 4 16.6 4 20 4 22.4 7.3 21 10.8 19 15.6 12 20 12 20z"/></svg>',
  truck: '<svg viewBox="0 0 24 24"><path d="M3 6h11v10H3zM14 10h4l3 3v3h-7"/><circle cx="7" cy="18" r="1.6"/><circle cx="17" cy="18" r="1.6"/></svg>',
  cash: '<svg viewBox="0 0 24 24"><rect x="3" y="6" width="18" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/></svg>',
  swap: '<svg viewBox="0 0 24 24"><path d="M4 8h13l-3-3M20 16H7l3 3"/></svg>',
  shield: '<svg viewBox="0 0 24 24"><path d="M12 3l7 3v5c0 5-3.5 8-7 10-3.5-2-7-5-7-10V6z"/><path d="m9 12 2 2 4-4"/></svg>',
  check: '<svg viewBox="0 0 24 24"><path d="m5 12 5 5L20 7"/></svg>',
  filter: '<svg viewBox="0 0 24 24"><path d="M4 6h16M7 12h10M10 18h4"/></svg>',
};
function toast(html) { const t = $('#toast'); t.innerHTML = html; t.classList.add('on'); clearTimeout(toast.h); toast.h = setTimeout(() => t.classList.remove('on'), 2600); }
function syncBag() { $('#bagCount').textContent = bag.reduce((a, l) => a + l.q, 0); save('bag', bag); }
const priceHtml = (p) => `${egp(p.price)}${p.old ? `<span class="old">${egp(p.old)}</span><span class="save">-${Math.round((1 - p.price / p.old) * 100)}%</span>` : ''}`;

function card(p) {
  const badge = p.tags.includes('sale') ? '<span class="badge s">SALE</span>' : p.tags.includes('new') ? '<span class="badge">NEW</span>' : p.tags.includes('best') ? '<span class="badge">BEST SELLER</span>' : '';
  return `<div class="card"><a href="#/p/${p.id}" aria-label="${p.name}"><div class="ph">${badge}<img loading="lazy" src="${IMG(p.imgs[0], 640)}" alt="${p.brand} ${p.name}">${p.imgs[1] ? `<img class="alt" loading="lazy" src="${IMG(p.imgs[1], 640)}" alt="">` : ''}</div></a>
    <button class="heart ${wish.includes(p.id) ? 'on' : ''}" data-wish="${p.id}" aria-label="Save">${ICON.heart}</button>
    <a href="#/p/${p.id}" class="meta"><span class="nm">${p.name}</span><span class="br">${p.brand} · ${p.cat}</span><span class="price">${priceHtml(p)}</span>
    <span class="swatch">${p.colors.map((c) => `<i style="background:${COL[c]}" title="${c}"></i>`).join('')}</span></a></div>`;
}

const pages = {
  home() {
    const cats = [['New Arrivals', 'tag=new', '1699198489130-2e02f3726612'], ['Lifestyle', 'cat=Lifestyle', '1695831440805-1b623520e70e'], ['Running', 'cat=Running', '1550399865-ec7d23b18e8e'], ['Basketball', 'cat=Basketball', '1710643301117-4d738aeb1e69']];
    return `<section class="hero"><img src="${IMG('1656164603279-b989e21168ba', 2000)}" alt="Grey low sneakers">
      <div class="txt"><p class="eyebrow">New season · 2026</p><h1>STEP INTO<br>YOUR OWN.</h1><p>Discover the sneakers shaping modern street culture.</p>
      <div class="ctas"><a class="btn light" href="#/shop">Shop the collection</a><a class="btn ghost" href="#/shop?tag=new">New arrivals</a></div></div></section>
    <div class="wrap page">
      <section class="sec"><div class="head"><h2>Shop by category</h2><a class="more" href="#/shop">Shop all</a></div>
        <div class="cats">${cats.map(([t, q, i]) => `<a class="cat" href="#/shop?${q}"><img loading="lazy" src="${IMG(i, 800)}" alt="${t}"><span>${t}</span></a>`).join('')}</div></section>
      <section class="sec" style="padding-top:0"><div class="head"><h2>Latest drops</h2><a class="more" href="#/shop?tag=new">View all</a></div>
        <div class="rail">${P.filter((p) => p.tags.includes('new')).map(card).join('')}</div></section>
      <section class="campaign"><img loading="lazy" src="${IMG('1695073621086-aa692bc32a3d', 1800)}" alt="White sneakers campaign">
        <div class="c"><p class="eyebrow">The White Edit</p><h2>Clean pairs.<br>Every day.</h2><p style="opacity:.9;margin-bottom:24px">The essentials that go with everything — from court classics to everyday lows.</p><a class="btn light" href="#/shop?color=White">Shop white sneakers</a></div></section>
      <section class="sec"><div class="head"><h2>Best sellers</h2><a class="more" href="#/shop?tag=best">View all</a></div>
        <div class="grid">${P.filter((p) => p.tags.includes('best')).slice(0, 4).map(card).join('')}</div></section>
      <section class="sec" id="brands" style="padding-top:0"><div class="head"><h2>Brands</h2></div>
        <div class="brands">${BRANDS.map((b) => `<a href="#/shop?brand=${encodeURIComponent(b)}">${b}</a>`).join('')}</div></section>
      <section class="trust" style="margin-bottom:40px">
        <div>${ICON.cash}<b>Cash on delivery</b><span>Pay when your pair arrives.</span></div>
        <div>${ICON.truck}<b>Delivery in 2–4 days</b><span>All over Egypt. Free over ${egp(FREE)}.</span></div>
        <div>${ICON.swap}<b>14-day exchange</b><span>Wrong size? Swap it for free.</span></div>
        <div>${ICON.shield}<b>100% original</b><span>Checked before shipping.</span></div></section>
    </div>`;
  },

  shop(q) {
    const f = { cat: q.get('cat') || '', brand: q.get('brand') || '', size: q.get('size') || '', color: q.get('color') || '', tag: q.get('tag') || '', max: +(q.get('max') || 9000), sort: q.get('sort') || 'feat', s: q.get('s') || '' };
    let list = P.filter((p) => (!f.cat || p.cat === f.cat) && (!f.brand || p.brand === f.brand) && (!f.size || p.inStock.includes(+f.size)) && (!f.color || p.colors.includes(f.color))
      && (!f.tag || (f.tag === 'wish' ? wish.includes(p.id) : p.tags.includes(f.tag))) && p.price <= f.max
      && (!f.s || `${p.brand} ${p.name} ${p.cat} ${p.colors.join(' ')}`.toLowerCase().includes(f.s.toLowerCase())));
    const sorts = { feat: () => 0, new: (a, b) => b.tags.includes('new') - a.tags.includes('new'), low: (a, b) => a.price - b.price, high: (a, b) => b.price - a.price, best: (a, b) => b.tags.includes('best') - a.tags.includes('best') };
    list = list.slice().sort(sorts[f.sort] || sorts.feat);
    const title = f.s ? `“${f.s}”` : f.tag === 'wish' ? 'Wishlist' : f.tag === 'new' ? 'New arrivals' : f.tag === 'sale' ? 'Sale' : f.tag === 'best' ? 'Best sellers' : f.brand || f.cat || (f.color ? `${f.color} sneakers` : 'All sneakers');
    const active = ['brand', 'size', 'color'].filter((k) => f[k]).length + (f.max < 9000 ? 1 : 0);
    const chip = (key, val, label) => `<button class="chip ${f[key] === val ? 'on' : ''}" data-set="${key}|${val}">${label}</button>`;
    return `<div class="wrap page"><div class="shop-top"><h1>${title}</h1></div>
      <div class="chips">${chip('cat', '', 'All')}${CATS.map((c) => chip('cat', c, c)).join('')}${chip('tag', 'new', 'New')}${chip('tag', 'sale', 'Sale')}</div>
      <div class="toolbar"><span>${list.length} ${list.length === 1 ? 'product' : 'products'}</span>
        <div class="tb-r"><button class="fbtn" id="openF">${ICON.filter} Filter${active ? ` (${active})` : ''}</button>
        <select class="sel" id="sort" aria-label="Sort by"><option value="feat">Featured</option><option value="new">Newest</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option><option value="best">Best selling</option></select></div></div>
      <div class="grid">${list.map(card).join('') || `<div class="empty" style="grid-column:1/-1"><h3>No sneakers here</h3><p style="color:var(--mute);margin:8px 0 20px">Try another filter.</p><a class="btn" href="#/shop">Clear filters</a></div>`}</div>
      <div style="height:60px"></div></div>
      <div class="drawer-bg" id="fbg"></div>
      <aside class="drawer" id="fdr" aria-label="Filters"><div class="dh">Filter<button class="ib" id="closeF" aria-label="Close"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg></button></div>
        <div class="db"><h4>Brand</h4><div class="chips">${chip('brand', '', 'All')}${[...new Set(P.map((p) => p.brand))].map((b) => chip('brand', b, b)).join('')}</div>
          <h4>Size (EU)</h4><div class="sizes">${SIZES.map((s) => `<button class="sz ${+f.size === s ? 'on' : ''}" data-set="size|${+f.size === s ? '' : s}">${s}</button>`).join('')}</div>
          <h4>Color</h4><div class="chips">${chip('color', '', 'All')}${Object.keys(COL).filter((c) => P.some((p) => p.colors.includes(c))).map((c) => chip('color', c, c)).join('')}</div>
          <h4>Max price · ${egp(f.max)}</h4><input class="range" type="range" min="2000" max="9000" step="250" value="${f.max}" id="max"></div>
        <div class="df"><a class="btn ghost" style="flex:1" href="#/shop">Clear all</a><button class="btn" style="flex:1" id="applyF">Show ${list.length}</button></div></aside>`;
  },

  product(id) {
    const p = byId(id); if (!p) return pages.home();
    const rel = P.filter((x) => x.id !== p.id && x.cat === p.cat).slice(0, 4);
    const low = p.inStock.length <= 3;
    return `<div class="wrap page"><div class="crumbs"><a href="#/">Home</a> / <a href="#/shop?cat=${p.cat}">${p.cat}</a> / ${p.name}</div>
      <div class="pd"><div class="gal">${p.imgs.map((im) => `<div class="g"><img src="${IMG(im, 1400)}" alt="${p.brand} ${p.name}"></div>`).join('')}</div>
      <div class="info"><div class="br">${p.brand}</div><h1>${p.name}</h1><div class="price">${priceHtml(p)}</div>
        <div class="lbl"><span>Color · <span id="cn">${p.colors.join(' / ')}</span></span></div>
        <div class="colors">${p.colors.map((c, i) => `<button class="${i ? '' : 'on'}" data-color="${c}" style="background:${COL[c]}" aria-label="${c}"></button>`).join('')}</div>
        <div class="lbl"><span>Select size (EU)</span><a href="#" data-acc="sgd">Size guide</a></div>
        <div class="sizes">${SIZES.map((s) => `<button class="sz" data-psize="${s}" ${p.inStock.includes(s) ? '' : 'disabled'}>${s}</button>`).join('')}</div>
        <p class="note ${low ? 'low' : ''}">${low ? 'Only a few sizes left' : 'In stock · ready to ship'}</p>
        <div class="buy"><button class="btn" id="add">Add to bag</button><button class="ib ${wish.includes(p.id) ? 'on' : ''}" data-wish="${p.id}" aria-label="Save">${ICON.heart}</button></div>
        <div class="perks"><div>${ICON.cash} Cash on delivery</div><div>${ICON.truck} Delivery in 2–4 days · free over ${egp(FREE)}</div><div>${ICON.swap} Free size exchange within 14 days</div></div>
        <div style="margin-top:22px"><details open><summary>Description</summary><p>A clean, versatile silhouette with a cushioned sole for all-day comfort. Leather and textile upper, rubber outsole. 100% original — checked before it ships.</p></details>
        <details id="sgd"><summary>Size guide</summary><table class="sg"><tr><th>EU</th>${SIZES.map((s) => `<td>${s}</td>`).join('')}</tr><tr><th>CM</th>${SIZES.map((s) => `<td>${(s * 0.667 - 1.5).toFixed(1)}</td>`).join('')}</tr></table></details>
        <details><summary>Delivery &amp; returns</summary><p>Delivery in 2–4 days all over Egypt, paid in cash on arrival. Shipping ${egp(SHIP)}, free over ${egp(FREE)}. Free size exchange within 14 days.</p></details></div>
      </div></div>
      ${rel.length ? `<section class="sec"><div class="head"><h2>You may also like</h2></div><div class="rail">${rel.map(card).join('')}</div></section>` : '<div style="height:60px"></div>'}</div>`;
  },

  cart() {
    if (!bag.length) return `<div class="wrap page empty"><h1 class="page-t" style="padding-top:0">Your bag is empty</h1><p style="color:var(--mute);margin-bottom:24px">Find your next pair.</p><a class="btn" href="#/shop">Shop sneakers</a></div>`;
    const sub = bag.reduce((a, l) => a + byId(l.id).price * l.q, 0), ship = sub >= FREE ? 0 : SHIP;
    return `<div class="wrap page"><h1 class="page-t">Bag</h1><div class="two"><div>${bag.map((l, i) => { const p = byId(l.id); return `<div class="line">
        <a class="ph" href="#/p/${p.id}"><img src="${IMG(p.imgs[0], 300)}" alt=""></a>
        <div><b>${p.name}</b><br><small>${p.brand} · ${l.color} · EU ${l.size}</small><br>
        <div class="qty"><button data-cq="${i}|-1" aria-label="Less">−</button><span>${l.q}</span><button data-cq="${i}|1" aria-label="More">+</button></div></div>
        <div style="text-align:right"><b>${egp(p.price * l.q)}</b><br><button class="rm" data-rm="${i}">Remove</button></div></div>`; }).join('')}</div>
      <div class="sum">${sub < FREE ? `<div class="free">Add ${egp(FREE - sub)} more for free delivery<div class="bar"><i style="width:${Math.min(100, (sub / FREE) * 100)}%"></i></div></div>` : '<div class="free">✓ You get free delivery</div>'}
        <div class="r"><span>Subtotal</span><b>${egp(sub)}</b></div><div class="r"><span>Delivery</span><b>${ship ? egp(ship) : 'Free'}</b></div>
        <div class="r t"><span>Total</span><span>${egp(sub + ship)}</span></div><a class="btn block" href="#/checkout" style="margin-top:16px">Checkout</a>
        <p style="font-size:13px;color:var(--mute);text-align:center;margin-top:12px">Cash on delivery · Free 14-day exchange</p></div></div></div>`;
  },

  checkout() {
    if (!bag.length) { location.hash = '#/cart'; return ''; }
    const sub = bag.reduce((a, l) => a + byId(l.id).price * l.q, 0), ship = sub >= FREE ? 0 : SHIP;
    return `<div class="wrap page"><h1 class="page-t">Checkout</h1><div class="two"><form class="form" id="co" novalidate>
      <label>Full name<input class="inp" name="name" autocomplete="name"><span class="err"></span></label>
      <label>Mobile number<input class="inp" name="phone" inputmode="tel" autocomplete="tel" placeholder="01XXXXXXXXX"><span class="err"></span></label>
      <label>Governorate<select class="inp sel" name="gov"><option value="">Choose governorate</option>${GOVS.map((g) => `<option>${g}</option>`).join('')}</select><span class="err"></span></label>
      <label>City / area<input class="inp" name="city"><span class="err"></span></label>
      <label class="full">Address<input class="inp" name="address" autocomplete="street-address" placeholder="Street, building, floor, apartment"><span class="err"></span></label>
      <label class="full">Order notes (optional)<input class="inp" name="notes" placeholder="e.g. call before delivery"></label>
      <div class="full pay"><label class="on"><input type="radio" name="pay" checked> <span>Cash on delivery<small>Pay when your order arrives</small></span></label></div>
      <button class="btn block full">Place order · ${egp(sub + ship)}</button></form>
      <div class="sum">${bag.map((l) => { const p = byId(l.id); return `<div class="r" style="align-items:center;gap:12px"><span style="display:flex;gap:12px;align-items:center"><span style="width:56px;height:56px;border-radius:10px;overflow:hidden;flex:none;background:var(--tile)"><img src="${IMG(p.imgs[0], 160)}" alt="" style="width:100%;height:100%;object-fit:cover"></span><span><b style="font-size:14px">${p.name}</b><br><small style="color:var(--mute)">EU ${l.size} · ×${l.q}</small></span></span><b>${egp(p.price * l.q)}</b></div>`; }).join('')}
        <div class="r" style="border-top:1px solid var(--gray);padding-top:12px;margin-top:12px"><span>Delivery</span><b>${ship ? egp(ship) : 'Free'}</b></div><div class="r t"><span>Total</span><span>${egp(sub + ship)}</span></div></div></div></div>`;
  },

  done(no) {
    return `<div class="wrap page okp"><div class="ck">${ICON.check}</div><h1 class="page-t" style="padding:0 0 10px">Order confirmed</h1>
      <p>Thank you! Order <b>#${no}</b> is being packed. We’ll call you to confirm the delivery time.</p>
      <p style="color:var(--mute);margin:8px 0 28px">Payment: cash on delivery.</p><a class="btn" href="#/shop">Continue shopping</a></div>`;
  },
};

let pSize = null, pColor = null;
function route() {
  const [path, qs] = location.hash.replace(/^#/, '').split('?');
  const q = new URLSearchParams(qs || '');
  const [r, a] = (path || '/').split('/').filter(Boolean);
  const html = !r ? pages.home() : r === 'shop' ? pages.shop(q) : r === 'p' ? pages.product(a) : r === 'cart' ? pages.cart() : r === 'checkout' ? pages.checkout() : r === 'done' ? pages.done(a) : pages.home();
  $('#app').innerHTML = html;
  $('#links').classList.remove('open');
  if (location.hash.includes('#brands')) $('#brands')?.scrollIntoView({ behavior: 'smooth' }); else window.scrollTo(0, 0);
  if (r === 'shop') $('#sort').value = q.get('sort') || 'feat';
  pSize = null; pColor = null;
  syncBag();
}
window.addEventListener('hashchange', route);
function setQ(k, v) { const [, qs] = location.hash.slice(1).split('?'); const q = new URLSearchParams(qs || ''); v ? q.set(k, v) : q.delete(k); location.hash = '#/shop' + (q.toString() ? '?' + q : ''); }
const drawer = (on) => { $('#fdr')?.classList.toggle('open', on); $('#fbg')?.classList.toggle('open', on); };

function addToBag(p, size, color) {
  const l = bag.find((x) => x.id === p.id && x.size === size && x.color === color);
  l ? l.q++ : bag.push({ id: p.id, size, color, q: 1 });
  syncBag(); toast(`${ICON.check} Added to bag <a href="#/cart">View bag</a>`);
}

document.addEventListener('click', (e) => {
  const t = e.target.closest('button,a,.g,#fbg');
  if (!t) return;
  if (t.id === 'menuBtn') { $('#links').classList.toggle('open'); return; }
  if (t.id === 'searchBtn') { $('#searchOv').hidden = false; $('#q').focus(); return; }
  if (t.id === 'searchClose') { $('#searchOv').hidden = true; return; }
  if (t.id === 'openF') return drawer(true);
  if (t.id === 'closeF' || t.id === 'applyF' || t.id === 'fbg') return drawer(false);
  if (t.dataset.set !== undefined) { const [k, v] = t.dataset.set.split('|'); const keep = $('#fdr')?.classList.contains('open'); setQ(k, v); if (keep) requestAnimationFrame(() => drawer(true)); return; }
  if (t.dataset.wish) {
    e.preventDefault(); const id = t.dataset.wish; wish = wish.includes(id) ? wish.filter((x) => x !== id) : [...wish, id]; save('wish', wish);
    $$(`[data-wish="${id}"]`).forEach((b) => b.classList.toggle('on', wish.includes(id)));
    toast(wish.includes(id) ? `${ICON.heart} Saved <a href="#/shop?tag=wish">Wishlist</a>` : 'Removed from wishlist'); return;
  }
  if (t.classList.contains('g') && innerWidth > 900) { t.classList.toggle('zoom'); return; }
  if (t.dataset.color) { pColor = t.dataset.color; $$('[data-color]').forEach((b) => b.classList.toggle('on', b === t)); $('#cn').textContent = pColor; }
  if (t.dataset.psize) { pSize = +t.dataset.psize; $$('[data-psize]').forEach((b) => b.classList.toggle('on', b === t)); $('#add').textContent = `Add to bag · EU ${pSize}`; }
  if (t.dataset.acc) { e.preventDefault(); const d = $('#' + t.dataset.acc); d.open = true; d.scrollIntoView({ behavior: 'smooth', block: 'center' }); }
  if (t.id === 'add') {
    const p = byId(location.hash.split('/')[2]);
    if (!pSize) { toast('Please select your size'); $('.info .sizes').animate([{ transform: 'translateX(0)' }, { transform: 'translateX(-6px)' }, { transform: 'translateX(6px)' }, { transform: 'translateX(0)' }], { duration: 300 }); return; }
    addToBag(p, pSize, pColor || p.colors[0]);
  }
  if (t.dataset.cq) { const [i, d] = t.dataset.cq.split('|').map(Number); bag[i].q += d; if (bag[i].q < 1) bag.splice(i, 1); syncBag(); route(); }
  if (t.dataset.rm) { bag.splice(+t.dataset.rm, 1); syncBag(); route(); }
});
document.addEventListener('change', (e) => {
  if (e.target.id === 'sort') setQ('sort', e.target.value === 'feat' ? '' : e.target.value);
  if (e.target.id === 'max') { setQ('max', e.target.value === '9000' ? '' : e.target.value); requestAnimationFrame(() => drawer(true)); }
});

document.addEventListener('submit', (e) => {
  e.preventDefault();
  if (e.target.id === 'nl') { toast(`${ICON.check} You’re on the list`); e.target.reset(); return; }
  if (e.target.id !== 'co') return;
  const f = e.target; let ok = true;
  const rules = { name: (v) => v.length >= 3 || 'Enter your full name', phone: (v) => /^01[0125]\d{8}$/.test(v.replace(/\s/g, '')) || 'Enter a valid Egyptian mobile (01XXXXXXXXX)', gov: (v) => !!v || 'Choose your governorate', city: (v) => !!v || 'Enter your city / area', address: (v) => v.length >= 8 || 'Enter the full address' };
  Object.entries(rules).forEach(([k, fn]) => { const el = f[k], r = fn(el.value.trim()); const msg = r === true ? '' : r; el.classList.toggle('bad', !!msg); el.parentElement.querySelector('.err').textContent = msg; if (msg) ok = false; });
  if (!ok) { f.querySelector('.bad').focus(); return; }
  const n = load('orderNo', 1040) + 1; save('orderNo', n);
  bag = []; syncBag(); location.hash = '#/done/' + n;
});

const qIn = $('#q');
qIn.addEventListener('input', () => {
  const v = qIn.value.trim().toLowerCase();
  const hits = v ? P.filter((p) => `${p.brand} ${p.name} ${p.cat} ${p.colors.join(' ')}`.toLowerCase().includes(v)).slice(0, 6) : [];
  $('#sugg').innerHTML = hits.map((p) => `<a href="#/p/${p.id}"><img src="${IMG(p.imgs[0], 160)}" alt=""><span><b>${p.name}</b><small>${p.brand} · ${egp(p.price)}</small></span></a>`).join('') || (v ? '<p style="color:var(--mute)">No results</p>' : '');
});
qIn.addEventListener('keydown', (e) => { if (e.key === 'Enter') { $('#searchOv').hidden = true; location.hash = '#/shop?s=' + encodeURIComponent(qIn.value.trim()); } if (e.key === 'Escape') $('#searchOv').hidden = true; });
window.addEventListener('hashchange', () => { $('#searchOv').hidden = true; qIn.value = ''; $('#sugg').innerHTML = ''; });

route();

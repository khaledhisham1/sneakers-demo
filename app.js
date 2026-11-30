// Sneaker store demo: one-page app (hash routes), demo data, cart & orders saved in the browser (localStorage).
// Ready to swap the PRODUCTS list and the save/load functions for a real backend (e.g. Supabase) later.
const IMG = (id, w = 900) => `https://images.unsplash.com/photo-${id}?w=${w}&q=80&auto=format&fit=crop`;
const SIZES = [38, 39, 40, 41, 42, 43, 44, 45];
const C = { Red: '#b8262b', White: '#f3f1ec', Black: '#151515', Tan: '#b88a5a', Orange: '#e3743a', Volt: '#c8f03c', Grey: '#9a9a9a', Burgundy: '#6e1f2e', Pink: '#e8a7b6', Blue: '#3a6db5', Cream: '#efe2c9' };

// name = what the photo shows (generic, not an official model name); brand = logo visible in the photo
const PRODUCTS = [
  ['p1', 'Nike', 'Knit Runner', 'Running', 'Men', 4200, 0, ['Red', 'Black'], '1542291026-7eec264c27ff', ['new', 'best'], [40, 41, 42, 43, 44]],
  ['p2', 'Nike', 'Wheat Low Classic', 'Lifestyle', 'Men', 5600, 0, ['Tan'], '1549298916-b41d501d3772', ['best'], [41, 42, 43, 44, 45]],
  ['p3', 'Nike', 'Air Classic Orange', 'Retro', 'Women', 4900, 5900, ['White', 'Orange'], '1600185365483-26d7a4cc7519', ['sale'], [38, 39, 40, 41]],
  ['p4', 'Nike', 'Volt Trainer', 'Training', 'Men', 3800, 0, ['Volt'], '1606107557195-0e29a4b5b4aa', ['new'], [40, 41, 42, 43]],
  ['p5', 'Puma', 'Court Low White', 'Casual', 'Women', 2900, 0, ['White'], '1608231387042-66d1773070a5', ['best'], [37, 38, 39, 40, 41]],
  ['p6', 'Nike', 'Triple White Low', 'Lifestyle', 'Men', 5200, 0, ['White'], '1600269452121-4f2416e55c28', ['best', 'new'], [40, 41, 42, 43, 44, 45]],
  ['p7', 'Nike', 'Everyday Grey Runner', 'Walking', 'Men', 3600, 4400, ['Grey', 'White'], '1460353581641-37baddab0fa2', ['sale'], [41, 42, 43]],
  ['p8', 'Other', 'Black Everyday Runner', 'Running', 'Men', 6100, 0, ['Black'], '1491553895911-0055eca6402d', ['new'], [42, 43, 44, 45]],
  ['p9', 'Vans', 'Old Skool Burgundy', 'Streetwear', 'Women', 2700, 0, ['Burgundy'], '1525966222134-fcfa99b8ae77', ['best'], [37, 38, 39, 40]],
  ['p10', 'Nike', 'Retro Orange Air', 'Retro', 'Men', 5400, 0, ['Orange', 'Blue'], '1514989940723-e8e51635b782', [], [41, 42, 43, 44]],
  ['p11', 'Nike', 'Triple Black Low', 'Streetwear', 'Men', 5200, 0, ['Black'], '1543508282-6319a3e2621f', ['best'], [40, 41, 42, 43, 44]],
  ['p12', 'Nike', 'High Top White Pair', 'High Tops', 'Women', 5800, 0, ['White'], '1512374382149-233c42b6a83b', ['new'], [38, 39, 40, 41]],
  ['p13', 'Other', 'Grey Knit Lifestyle', 'Casual', 'Men', 3300, 3900, ['Grey'], '1562183241-b937e95585b6', ['sale'], [41, 42, 43]],
  ['p14', 'Jordan', 'High Top Red Black', 'Limited Editions', 'Men', 8900, 0, ['White', 'Black', 'Red'], '1597045566677-8cf032ed6634', ['new', 'best'], [42, 43, 44]],
  ['p15', 'New Balance', 'Retro Pink Runner', 'Retro', 'Women', 4600, 0, ['Pink', 'Grey'], '1551107696-a4b0c5a0d9a2', ['new'], [37, 38, 39, 40]],
  ['p16', 'Nike', 'Pastel High Top', 'High Tops', 'Women', 6300, 7200, ['Cream', 'Orange'], '1584735175315-9d5df23860e6', ['sale'], [38, 39, 40]],
  ['p17', 'Nike', 'Black Basketball Low', 'Basketball', 'Men', 5700, 0, ['Black', 'White'], '1605348532760-6753d2c43329', [], [41, 42, 43, 44, 45]],
].map(([id, brand, name, cat, gender, price, old, colors, img, tags, inStock]) => ({ id, brand, name, cat, gender, price, old, colors, img, tags, inStock }));
const BRANDS = ['Nike', 'Adidas', 'Jordan', 'Puma', 'New Balance', 'ASICS', 'Converse', 'Vans', 'Reebok', 'Under Armour', 'Skechers', 'On Running', 'Hoka', 'Salomon', 'More'];
const GOVS = ['Cairo', 'Giza', 'Alexandria', 'Qalyubia', 'Dakahlia', 'Sharqia', 'Gharbia', 'Monufia', 'Beheira', 'Damietta', 'Port Said', 'Ismailia', 'Suez', 'Faiyum', 'Beni Suef', 'Minya', 'Assiut', 'Sohag', 'Qena', 'Luxor', 'Aswan', 'Red Sea', 'Other'];

const $ = (s, el = document) => el.querySelector(s);
const egp = (n) => 'EGP ' + n.toLocaleString('en-US');
const load = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };
let cart = load('cart', []), wish = load('wish', []), orders = load('orders', []);
const byId = (id) => PRODUCTS.find((p) => p.id === id);
function toast(m) { const t = $('#toast'); t.textContent = m; t.classList.add('on'); clearTimeout(toast.h); toast.h = setTimeout(() => t.classList.remove('on'), 2200); }
function syncBag() { $('#bagCount').textContent = cart.reduce((a, l) => a + l.q, 0); save('cart', cart); }

function card(p) {
  const tag = p.tags.includes('sale') ? '<span class="tag s">SALE</span>' : p.tags.includes('new') ? '<span class="tag">NEW</span>' : '';
  return `<div class="card"><a href="#/p/${p.id}"><div class="ph"><img loading="lazy" src="${IMG(p.img, 600)}" alt="${p.brand} ${p.name}">${tag}</div></a>
    <button class="heart" data-wish="${p.id}" aria-label="Wishlist">${wish.includes(p.id) ? '♥' : '♡'}</button>
    <button class="btn qa" data-quick="${p.id}">Quick Add</button>
    <div class="meta"><div class="brand">${p.brand}</div><a href="#/p/${p.id}" class="name">${p.name}</a>
    <div class="price">${egp(p.price)}${p.old ? `<span class="old">${egp(p.old)}</span>` : ''}</div>
    <div class="dots">${p.colors.map((c) => `<i style="background:${C[c]}" title="${c}"></i>`).join('')}</div></div></div>`;
}

// ===== pages
const pages = {
  home() {
    const cats = [['New Arrivals', 'tag=new', '1606107557195-0e29a4b5b4aa'], ['Iconic Sneakers', 'cat=Lifestyle', '1600269452121-4f2416e55c28'], ['Running', 'cat=Running', '1542291026-7eec264c27ff'], ['Everyday Essentials', 'cat=Casual', '1608231387042-66d1773070a5']];
    return `<section class="hero"><img src="${IMG('1549298916-b41d501d3772', 1800)}" alt="Sneaker on fabric">
      <div class="txt"><h1>STEP INTO<br>YOUR OWN.</h1><p>Discover the sneakers shaping modern street culture.</p><a class="btn light" href="#/shop">Shop the collection</a></div></section>
    <section class="sec"><div class="cats">${cats.map(([t, q, i]) => `<a class="cat" href="#/shop?${q}"><img loading="lazy" src="${IMG(i, 700)}" alt="${t}"><span>${t}</span></a>`).join('')}</div></section>
    <section class="sec" style="padding-top:0"><div class="row-head"><h2>Latest Drops</h2><a class="u" href="#/shop?tag=new">View all</a></div>
      <div class="grid">${PRODUCTS.filter((p) => p.tags.includes('new')).slice(0, 8).map(card).join('')}</div></section>
    <section class="campaign"><img loading="lazy" src="${IMG('1597045566677-8cf032ed6634', 1400)}" alt="High top campaign">
      <div class="c"><p class="brand">The Icons Edit</p><h2>Built for the streets.<br>Made to be seen.</h2><p style="margin:16px 0 26px">High tops, retro runners and limited pairs — curated every week.</p><a class="btn" href="#/shop?cat=High%20Tops">Shop high tops</a></div></section>
    <section class="sec" id="brands"><h2>Shop by Brand</h2><div class="brands">${BRANDS.map((b) => `<a href="#/shop?brand=${encodeURIComponent(b)}">${b}</a>`).join('')}</div></section>`;
  },

  shop(q) {
    const f = { brand: q.get('brand') || '', cat: q.get('cat') || '', gender: q.get('gender') || '', tag: q.get('tag') || '', size: q.get('size') || '', max: +(q.get('max') || 10000), stock: q.get('stock') === '1', sort: q.get('sort') || 'new', s: q.get('s') || '' };
    let list = PRODUCTS.filter((p) => (!f.brand || p.brand === f.brand) && (!f.cat || p.cat === f.cat) && (!f.gender || p.gender === f.gender) && (!f.tag || p.tags.includes(f.tag))
      && (!f.size || p.inStock.includes(+f.size)) && p.price <= f.max && (!f.s || (p.brand + ' ' + p.name + ' ' + p.cat).toLowerCase().includes(f.s.toLowerCase())));
    const sorts = { new: (a, b) => b.tags.includes('new') - a.tags.includes('new'), low: (a, b) => a.price - b.price, high: (a, b) => b.price - a.price, best: (a, b) => b.tags.includes('best') - a.tags.includes('best') };
    list = list.sort(sorts[f.sort] || sorts.new);
    const opt = (key, vals) => `<label><input type="radio" name="${key}" value="" ${!f[key] ? 'checked' : ''}> All</label>` + vals.map((v) => `<label><input type="radio" name="${key}" value="${v}" ${f[key] === v ? 'checked' : ''}> ${v}</label>`).join('');
    const brandsIn = [...new Set(PRODUCTS.map((p) => p.brand))], catsIn = [...new Set(PRODUCTS.map((p) => p.cat))];
    return `<section class="sec shop page"><aside class="filters" id="filters">
        <h4>Gender</h4>${opt('gender', ['Men', 'Women'])}
        <h4>Brand</h4>${opt('brand', brandsIn)}
        <h4>Category</h4>${opt('cat', catsIn)}
        <h4>Size (EU)</h4><div class="sizes">${SIZES.map((s) => `<button class="sz ${+f.size === s ? 'on' : ''}" data-size="${s}">${s}</button>`).join('')}</div>
        <h4>Max price: ${egp(f.max)}</h4><input class="range" type="range" min="2000" max="10000" step="500" value="${f.max}" id="max">
        <h4>Show</h4>${opt('tag', ['new', 'best', 'sale']).replace('> new', '> New arrivals').replace('> best', '> Best sellers').replace('> sale', '> On sale')}
      </aside>
      <div><div class="bar"><span>${list.length} products${f.s ? ` for “${f.s}”` : ''}</span>
        <select id="sort" aria-label="Sort"><option value="new">Newest</option><option value="low">Price: Low to High</option><option value="high">Price: High to Low</option><option value="best">Best Selling</option></select></div>
        <div class="grid">${list.map(card).join('') || '<p>No sneakers match these filters.</p>'}</div></div></section>`;
  },

  product(id) {
    const p = byId(id); if (!p) return '<section class="sec"><h2>Not found</h2></section>';
    const crops = ['', '&crop=left', '&crop=right', '&crop=top'];
    const rel = PRODUCTS.filter((x) => x.id !== p.id && (x.cat === p.cat || x.brand === p.brand)).slice(0, 4);
    return `<section class="sec page"><div class="pd">
      <div class="gal"><div class="thumbs">${crops.map((c, i) => `<img src="${IMG(p.img, 200)}${c}" data-big="${IMG(p.img, 1200)}${c}" class="${i ? '' : 'on'}" alt="View ${i + 1}">`).join('')}</div>
        <div class="main-img" id="mainImg"><img src="${IMG(p.img, 1200)}" alt="${p.brand} ${p.name}"></div></div>
      <div><div class="brand">${p.brand} · ${p.cat}</div><h1>${p.name}</h1>
        <div class="price">${egp(p.price)}${p.old ? `<span class="old">${egp(p.old)}</span>` : ''}</div>
        <h4 style="margin-top:20px;font-size:12px;letter-spacing:.1em">COLOR: <span id="colName">${p.colors[0]}</span></h4>
        <div class="colors">${p.colors.map((c, i) => `<button style="background:${C[c]}" data-color="${c}" class="${i ? '' : 'on'}" aria-label="${c}"></button>`).join('')}</div>
        <h4 style="margin-top:18px;font-size:12px;letter-spacing:.1em">SIZE (EU) <a class="u" href="#" id="sgBtn" style="margin-left:8px">Size guide</a></h4>
        <div class="sizes" style="margin-top:8px">${SIZES.map((s) => `<button class="sz ${p.inStock.includes(s) ? '' : 'out'}" data-psize="${s}" ${p.inStock.includes(s) ? '' : 'disabled'}>${s}</button>`).join('')}</div>
        <p class="stock ${p.inStock.length < 4 ? 'low' : ''}" style="margin-top:10px">${p.inStock.length < 4 ? 'Only a few sizes left' : 'In stock'} · Delivery in 2–4 days</p>
        <table class="sg" id="sg" hidden><tr><th>EU</th>${SIZES.map((s) => `<td>${s}</td>`).join('')}</tr><tr><th>CM</th>${SIZES.map((s) => `<td>${(s * 0.667 - 1.5).toFixed(1)}</td>`).join('')}</tr></table>
        <div class="acts"><div class="qty"><button data-q="-1" aria-label="Less">−</button><span id="qn">1</span><button data-q="1" aria-label="More">+</button></div>
          <button class="btn" id="add" style="flex:1">Add to bag</button><button class="btn line" data-wish="${p.id}">${wish.includes(p.id) ? '♥' : '♡'}</button></div>
        <div class="info"><b>Description</b><p>Clean lines, cushioned comfort and a silhouette that works from morning to night. 100% original, checked before shipping.</p>
          <b>Shipping &amp; returns</b><p>Cash on delivery all over Egypt. Free delivery over EGP 3,000. Free exchange within 14 days.</p></div></div></div>
      ${rel.length ? `<h2 style="margin-top:64px">You may also like</h2><div class="grid">${rel.map(card).join('')}</div>` : ''}</section>`;
  },

  cart() {
    if (!cart.length) return `<section class="sec page done"><h2>Your bag is empty</h2><a class="btn" href="#/shop">Shop sneakers</a></section>`;
    const sub = cart.reduce((a, l) => a + byId(l.id).price * l.q, 0), ship = sub >= 3000 ? 0 : 75;
    return `<section class="sec page"><h2>Your Bag</h2><div class="two"><div>${cart.map((l, i) => { const p = byId(l.id); return `<div class="line"><img src="${IMG(p.img, 300)}" alt="">
      <div><div class="brand">${p.brand}</div><b>${p.name}</b><div style="font-size:13px;color:#666">Size ${l.size} · ${l.color}</div>
      <div class="qty" style="margin-top:8px"><button data-cq="${i}|-1">−</button><span>${l.q}</span><button data-cq="${i}|1">+</button></div></div>
      <div style="text-align:right"><b>${egp(p.price * l.q)}</b><br><button class="u" style="border:0;background:none" data-rm="${i}">Remove</button></div></div>`; }).join('')}</div>
      <div class="box"><div class="r"><span>Subtotal</span><b>${egp(sub)}</b></div><div class="r"><span>Delivery</span><b>${ship ? egp(ship) : 'Free'}</b></div>
      <div class="r t"><span>Total</span><span>${egp(sub + ship)}</span></div><a class="btn" style="width:100%;text-align:center;margin-top:14px" href="#/checkout">Checkout</a></div></div></section>`;
  },

  checkout() {
    if (!cart.length) { location.hash = '#/cart'; return ''; }
    const sub = cart.reduce((a, l) => a + byId(l.id).price * l.q, 0), ship = sub >= 3000 ? 0 : 75;
    return `<section class="sec page"><h2>Checkout</h2><div class="two"><form class="form" id="co" novalidate>
      <label>Full name<input class="inp" name="name" required minlength="3"><span class="err"></span></label>
      <label>Phone<input class="inp" name="phone" required inputmode="tel" placeholder="01XXXXXXXXX"><span class="err"></span></label>
      <label>Governorate<select name="gov" required><option value="">Choose…</option>${GOVS.map((g) => `<option>${g}</option>`).join('')}</select><span class="err"></span></label>
      <label>City / Area<input class="inp" name="city" required><span class="err"></span></label>
      <label class="full">Full address<input class="inp" name="address" required minlength="8" placeholder="Street, building, floor, apartment"><span class="err"></span></label>
      <label class="full">Order notes (optional)<input class="inp" name="notes"></label>
      <div class="full pay"><span style="font-size:12px;font-weight:600;letter-spacing:.06em">PAYMENT</span>
        <label><input type="radio" name="pay" value="Cash on delivery" checked> Cash on delivery</label>
        <label style="opacity:.5"><input type="radio" disabled> Card / InstaPay — coming soon</label></div>
      <button class="btn full">Place order · ${egp(sub + ship)}</button></form>
      <div class="box">${cart.map((l) => { const p = byId(l.id); return `<div class="r"><span>${p.name} ×${l.q} <small>(${l.size})</small></span><b>${egp(p.price * l.q)}</b></div>`; }).join('')}
      <div class="r"><span>Delivery</span><b>${ship ? egp(ship) : 'Free'}</b></div><div class="r t"><span>Total</span><span>${egp(sub + ship)}</span></div></div></div></section>`;
  },

  done(no) {
    return `<section class="sec page done"><div class="ok">✓</div><h2>Thank you!</h2><p>Your order <b>#${no}</b> is confirmed. We’ll call you to confirm delivery time.</p>
      <p style="margin:6px 0 24px;color:#666">Payment: cash on delivery.</p><a class="btn" href="#/shop">Continue shopping</a> <a class="btn line" href="#/admin">See it in the store dashboard</a></section>`;
  },

  admin() {
    const total = orders.reduce((a, o) => a + o.total, 0);
    const sizesLow = PRODUCTS.filter((p) => p.inStock.length < 4);
    const st = ['New', 'Confirmed', 'Shipped', 'Delivered', 'Cancelled'];
    return `<section class="sec page"><h2>Store Dashboard</h2>
      <div class="stats"><div class="stat">Orders<b>${orders.length}</b></div><div class="stat">Sales<b>${egp(total)}</b></div>
        <div class="stat">Products<b>${PRODUCTS.length}</b></div><div class="stat">Low stock<b>${sizesLow.length}</b></div></div>
      <h3 style="margin-bottom:12px">Orders</h3>
      ${orders.length ? `<table class="orders"><tr><th>#</th><th>Customer</th><th>Items</th><th>Total</th><th>Status</th></tr>${orders.slice().reverse().map((o) => `<tr>
        <td>${o.no}</td><td><b>${o.name}</b><br><small>${o.phone} · ${o.gov}, ${o.city}</small></td>
        <td>${o.items.map((l) => `${byId(l.id).name} (${l.size}) ×${l.q}`).join('<br>')}</td><td>${egp(o.total)}</td>
        <td><select data-status="${o.no}">${st.map((s) => `<option ${o.status === s ? 'selected' : ''}>${s}</option>`).join('')}</select></td></tr>`).join('')}</table>`
        : '<p class="box">No orders yet — place a test order from the store and it will appear here instantly.</p>'}
      <h3 style="margin:28px 0 12px">Low stock (few sizes left)</h3>
      <div class="grid">${sizesLow.map((p) => `<div class="box"><b>${p.name}</b><br><small>Sizes left: ${p.inStock.join(', ')}</small></div>`).join('')}</div></section>`;
  },
};

// ===== router
function route() {
  const [path, qs] = location.hash.replace(/^#/, '').split('?');
  const q = new URLSearchParams(qs || '');
  const parts = (path || '/').split('/').filter(Boolean);
  let html;
  if (!parts.length) html = pages.home();
  else if (parts[0] === 'shop') html = pages.shop(q);
  else if (parts[0] === 'p') html = pages.product(parts[1]);
  else if (parts[0] === 'cart') html = pages.cart();
  else if (parts[0] === 'checkout') html = pages.checkout();
  else if (parts[0] === 'done') html = pages.done(parts[1]);
  else if (parts[0] === 'admin') html = pages.admin();
  else html = pages.home();
  $('#app').innerHTML = html;
  if (location.hash.includes('#brands')) $('#brands')?.scrollIntoView(); else window.scrollTo(0, 0);
  if (parts[0] === 'shop') { const s = $('#sort'); s.value = q.get('sort') || 'new'; }
  syncBag();
}
window.addEventListener('hashchange', route);

// shop: change a filter = new URL
function setQ(k, v) { const [path, qs] = location.hash.slice(1).split('?'); const q = new URLSearchParams(qs || ''); v ? q.set(k, v) : q.delete(k); location.hash = '#/shop?' + q.toString(); }
let pSize = null, pColor = null, pQty = 1;
function addToBag(id, size, color, qn = 1) {
  const l = cart.find((x) => x.id === id && x.size === size && x.color === color);
  l ? (l.q += qn) : cart.push({ id, size, color, q: qn });
  syncBag(); toast('Added to bag ✓');
}

document.addEventListener('change', (e) => {
  const t = e.target;
  if (t.closest('#filters') && t.type === 'radio') setQ(t.name, t.value);
  if (t.id === 'max') setQ('max', t.value);
  if (t.id === 'sort') setQ('sort', t.value);
  if (t.dataset.status) { const o = orders.find((x) => x.no === t.dataset.status); o.status = t.value; save('orders', orders); toast('Status updated'); }
});
document.addEventListener('click', (e) => {
  const t = e.target.closest('button,a,img');
  if (!t) return;
  if (t.dataset.size) { setQ('size', new URLSearchParams(location.hash.split('?')[1]).get('size') === t.dataset.size ? '' : t.dataset.size); }
  if (t.dataset.wish) { const id = t.dataset.wish; wish = wish.includes(id) ? wish.filter((x) => x !== id) : [...wish, id]; save('wish', wish); t.textContent = wish.includes(id) ? '♥' : '♡'; toast(wish.includes(id) ? 'Saved to wishlist' : 'Removed from wishlist'); }
  if (t.dataset.quick) { const p = byId(t.dataset.quick); addToBag(p.id, p.inStock[Math.floor(p.inStock.length / 2)], p.colors[0]); }
  if (t.dataset.big) { $('#mainImg img').src = t.dataset.big; document.querySelectorAll('.thumbs img').forEach((i) => i.classList.toggle('on', i === t)); }
  if (t.closest('#mainImg')) $('#mainImg').classList.toggle('zoom');
  if (t.dataset.color) { pColor = t.dataset.color; $('#colName').textContent = pColor; document.querySelectorAll('[data-color]').forEach((b) => b.classList.toggle('on', b === t)); }
  if (t.dataset.psize) { pSize = +t.dataset.psize; document.querySelectorAll('[data-psize]').forEach((b) => b.classList.toggle('on', b === t)); }
  if (t.dataset.q) { pQty = Math.max(1, pQty + +t.dataset.q); $('#qn').textContent = pQty; }
  if (t.id === 'sgBtn') { e.preventDefault(); $('#sg').hidden = !$('#sg').hidden; }
  if (t.id === 'add') {
    const p = byId(location.hash.split('/')[2]);
    if (!pSize) { toast('Please choose your size'); return; }
    addToBag(p.id, pSize, pColor || p.colors[0], pQty);
  }
  if (t.dataset.cq) { const [i, d] = t.dataset.cq.split('|').map(Number); cart[i].q += d; if (cart[i].q < 1) cart.splice(i, 1); syncBag(); route(); }
  if (t.dataset.rm) { cart.splice(+t.dataset.rm, 1); syncBag(); route(); }
});
window.addEventListener('hashchange', () => { pSize = null; pColor = null; pQty = 1; });

// checkout validation + place order
document.addEventListener('submit', (e) => {
  if (e.target.id !== 'co') return;
  e.preventDefault();
  const f = e.target; let ok = true;
  f.querySelectorAll('[required]').forEach((el) => {
    let msg = '';
    if (!el.value.trim()) msg = 'Required';
    else if (el.name === 'phone' && !/^01[0125]\d{8}$/.test(el.value.replace(/\s/g, ''))) msg = 'Enter a valid Egyptian mobile (01XXXXXXXXX)';
    else if (el.minLength > 0 && el.value.trim().length < el.minLength) msg = 'Too short';
    el.parentElement.querySelector('.err').textContent = msg; if (msg) ok = false;
  });
  if (!ok) { toast('Please check the highlighted fields'); return; }
  const d = Object.fromEntries(new FormData(f));
  const sub = cart.reduce((a, l) => a + byId(l.id).price * l.q, 0);
  const no = String(1000 + orders.length + 1);
  orders.push({ no, ...d, items: cart, total: sub + (sub >= 3000 ? 0 : 75), status: 'New', at: new Date().toISOString() });
  save('orders', orders); cart = []; syncBag();
  location.hash = '#/done/' + no;
});

// search with suggestions
const qIn = $('#q'), sugg = $('#sugg');
qIn.addEventListener('input', () => {
  const v = qIn.value.trim().toLowerCase();
  const hits = v ? PRODUCTS.filter((p) => (p.brand + ' ' + p.name + ' ' + p.cat).toLowerCase().includes(v)).slice(0, 5) : [];
  sugg.innerHTML = hits.map((p) => `<a href="#/p/${p.id}"><img src="${IMG(p.img, 100)}" alt="">${p.brand} — ${p.name}</a>`).join('');
  sugg.style.display = hits.length ? 'block' : 'none';
});
qIn.addEventListener('keydown', (e) => { if (e.key === 'Enter') { sugg.style.display = 'none'; location.hash = '#/shop?s=' + encodeURIComponent(qIn.value.trim()); } });
document.addEventListener('click', (e) => { if (!e.target.closest('.search')) sugg.style.display = 'none'; });

route();

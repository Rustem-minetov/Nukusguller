const products = [
  { id: 'garden', name: 'Букет с розами', category: 'Сборные', stems: 'Розы и сезонные цветы', price: 390000, image: 'garden.jpg', description: 'Сборный букет в светлой упаковке. Состав на фото приведён для примера.' },
  { id: 'rose', name: 'Розовые розы', category: 'Розы', stems: 'Розы, розовая упаковка', price: 520000, image: 'rose.jpg', description: 'Розовые розы в упаковке с декоративными цветами.' },
  { id: 'tulip', name: 'Белые тюльпаны', category: 'Тюльпаны', stems: 'Тюльпаны, розовая упаковка', price: 285000, image: 'tulip.jpg', description: 'Белые тюльпаны в розовой упаковке.' },
  { id: 'peony', name: 'Светлые пионы', category: 'Пионы', stems: 'Пионы', price: 680000, image: 'peony.jpg', description: 'Нежные светлые пионы. Наличие зависит от сезона.' },
  { id: 'scarlet', name: 'Красные розы', category: 'Розы', stems: 'Розы, красный оттенок', price: 790000, image: 'scarlet.jpg', description: 'Букет из насыщенных красных роз.' },
  { id: 'sunflower', name: 'Букет с подсолнухами', category: 'Сборные', stems: 'Подсолнухи и зелень', price: 340000, image: 'sunflower.jpg', description: 'Тёплый летний букет с подсолнухами.' },
  { id: 'pink-tulip', name: 'Розовые тюльпаны', category: 'Тюльпаны', stems: 'Тюльпаны, светлая упаковка', price: 310000, image: 'pink-tulip.jpg', description: 'Розовые тюльпаны в светлой упаковке.' },
  { id: 'box', name: 'Розы в коробке', category: 'В коробке', stems: 'Розы, декоративная коробка', price: 920000, image: 'box.jpg', description: 'Розы в подарочной коробке.' },
  { id: 'gypsophila', name: 'Облако гипсофилы', category: 'Гипсофилы', stems: 'Гипсофила, матовая упаковка', price: 360000, image: 'gypsophila.jpg', description: 'Воздушный объёмный букет из нежной гипсофилы.' },
  { id: 'hydrangea', name: 'Голубая гортензия', category: 'Гортензии', stems: 'Гортензия, светлая упаковка', price: 490000, image: 'hydrangea.jpg', description: 'Пышная пастельно-голубая гортензия в матовой упаковке.' },
  { id: 'chrysanthemum', name: 'Белые хризантемы', category: 'Хризантемы', stems: 'Хризантемы, эвкалипт, крафт', price: 320000, image: 'chrysanthemum.jpg', description: 'Стойкие белые и кремовые хризантемы с эвкалиптом.' },
  { id: 'chamomile', name: 'Садовые ромашки', category: 'Ромашки', stems: 'Ромашки, атласная лента', price: 260000, image: 'chamomile.jpg', description: 'Лёгкий и душевный букет из свежих садовых ромашек.' },
  { id: 'lily', name: 'Белые лилии', category: 'Лилии', stems: 'Восточные лилии, эвкалипт', price: 560000, image: 'lily.jpg', description: 'Элегантный букет из белых и нежно-розовых лилий.' },
  { id: 'basket', name: 'Цветочная корзина', category: 'Корзины', stems: 'Розы, пионы, эвкалипт', price: 1150000, image: 'basket.jpg', description: 'Большая подарочная корзина с розами, пионами и зеленью.' }
];

const sizes = [
  { key: 'S', label: 'Стандарт', hint: 'как на фото', mult: 1 },
  { key: 'M', label: 'Пышный', hint: '+30% цветов', mult: 1.3 },
  { key: 'L', label: 'Премиум', hint: '+60% цветов', mult: 1.6 }
];

const monoFlowers = [
  { id: 'scarlet-rose', name: 'Красные розы', stemPrice: 35000, image: 'scarlet.jpg' },
  { id: 'pink-rose', name: 'Розовые розы', stemPrice: 35000, image: 'rose.jpg' },
  { id: 'white-tulip', name: 'Белые тюльпаны', stemPrice: 22000, image: 'tulip.jpg' },
  { id: 'pink-tulip', name: 'Розовые тюльпаны', stemPrice: 22000, image: 'pink-tulip.jpg' },
  { id: 'peony', name: 'Светлые пионы', stemPrice: 65000, image: 'peony.jpg' },
  { id: 'hydrangea', name: 'Гортензия', stemPrice: 95000, image: 'hydrangea.jpg' },
  { id: 'lily', name: 'Лилия', stemPrice: 55000, image: 'lily.jpg' },
  { id: 'chrysanthemum', name: 'Хризантема', stemPrice: 28000, image: 'chrysanthemum.jpg' },
  { id: 'gypsophila', name: 'Гипсофила', stemPrice: 32000, image: 'gypsophila.jpg' },
  { id: 'chamomile', name: 'Ромашка', stemPrice: 18000, image: 'chamomile.jpg' },
  { id: 'sunflower', name: 'Подсолнухи', stemPrice: 30000, image: 'sunflower.jpg' }
];

const monoWraps = [
  { id: 'ribbon', name: 'Лента', hint: 'без упаковки', price: 0 },
  { id: 'kraft', name: 'Крафт-бумага', hint: '+20 000 сум', price: 20000 },
  { id: 'film', name: 'Матовая плёнка', hint: '+30 000 сум', price: 30000 },
  { id: 'box', name: 'Шляпная коробка', hint: '+75 000 сум', price: 75000 }
];

const builderPresets = [
  { label: '15 красных роз', stems: { 'scarlet-rose': 15 } },
  { label: 'Нежный микс · 15', stems: { 'pink-rose': 7, 'white-tulip': 8 } },
  { label: 'Облачный · 9', stems: { hydrangea: 2, gypsophila: 4, 'pink-rose': 3 } },
  { label: 'Летний · 13', stems: { chamomile: 10, sunflower: 3 } },
  { label: 'Яркий микс · 15', stems: { 'scarlet-rose': 5, 'pink-rose': 5, 'pink-tulip': 5 } },
  { label: 'Очистить', stems: {} }
];

const addons = [
  { id: 'card', name: 'Фирменная открытка', price: 0 },
  { id: 'care', name: 'Подкормка для стойкости цветов', price: 0 },
  { id: 'ribbon', name: 'Атласная лента и упаковка', price: 25000 },
  { id: 'choco', name: 'Набор конфет к букету', price: 95000 }
];

const branches = [
  { id: 'FJ66+62H', title: 'Филиал 1', address: "G'arezsizlik, Нукус, Республика Каракалпакстан, Узбекистан", code: 'FJ66+62H', lat: 42.4606, lng: 59.6101, map: 'https://www.google.com/maps/search/?api=1&query=FJ66%2B62H%2C%20Nukus%2C%20Uzbekistan' },
  { id: 'FJ64+W4', title: 'Филиал 2', address: 'Нукус, Узбекистан', code: 'FJ64+W4', lat: 42.4623, lng: 59.6053, map: 'https://www.google.com/maps/search/?api=1&query=FJ64%2BW4%2C%20Nukus%2C%20Uzbekistan' }
];

const nukusSpots = [
  { name: "Центр · G'arezsizlik", lat: 42.4619, lng: 59.6166 },
  { name: '22-й микрорайон', lat: 42.4515, lng: 59.6225 },
  { name: '23-й микрорайон', lat: 42.4470, lng: 59.6310 },
  { name: 'ТЦ Mega Nukus', lat: 42.4585, lng: 59.6075 },
  { name: 'Гоне кала', lat: 42.4730, lng: 59.6020 },
  { name: 'Аэропорт / Вокзал', lat: 42.4875, lng: 59.6230 }
];

const categories = ['Все', 'Розы', 'Тюльпаны', 'Пионы', 'Гортензии', 'Хризантемы', 'Лилии', 'Гипсофилы', 'Ромашки', 'Сборные', 'В коробке', 'Корзины'];
const budgets = [
  { key: 'all', label: 'Любая цена' },
  { key: '300', label: 'До 300 тыс.' },
  { key: '500', label: 'До 500 тыс.' },
  { key: '800', label: 'До 800 тыс.' },
  { key: 'premium', label: 'От 800 тыс.' }
];
const timeSlots = ['10:00–13:00', '13:00–16:00', '16:00–19:00', '19:00–22:00', 'Точное время'];
const cardPresets = ['С днём рождения!', 'Люблю тебя', 'С праздником!', 'Для улыбки'];
const NUKUS_CENTER = { lat: 42.4619, lng: 59.6166 };

const main = document.getElementById('main');
const sheet = document.getElementById('sheet');
const backdrop = document.getElementById('sheet-backdrop');
const subsheet = document.getElementById('subsheet');
const subbackdrop = document.getElementById('subsheet-backdrop');
const tg = window.Telegram?.WebApp;
const keyboardLaunch = new URLSearchParams(location.search).get('launch') === 'keyboard' && !!tg && tg.platform !== 'unknown';

const svg = name => `<svg aria-hidden="true"><use href="#i-${name}"/></svg>`;
const esc = v => String(v ?? '').replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
const money = value => new Intl.NumberFormat('ru-RU').format(value) + ' сум';
const sizeInfo = key => sizes.find(s => s.key === key) || sizes[0];
const itemPrice = (product, sizeKey = 'S') => Math.round((product.price * sizeInfo(sizeKey).mult) / 5000) * 5000;
const makeCartKey = (id, sizeKey = 'S') => `${id}__${sizeKey}`;
const makeCustomKey = (stemsMap, wrapId) => {
  const spec = monoFlowers
    .map(f => ({ id: f.id, qty: Math.max(0, Math.min(101, Number(stemsMap[f.id]) || 0)) }))
    .filter(x => x.qty > 0)
    .map(x => `${x.id}:${x.qty}`)
    .join(',');
  return `custom__${spec}__${wrapId}`;
};
const parseCartKey = key => {
  const parts = String(key).split('__');
  if (parts[0] === 'custom' && parts.length >= 3) {
    const composition = parts[1].split(',').map(pair => {
      const [id, rawQty] = pair.split(':');
      const qty = Math.max(0, Math.min(101, Number(rawQty) || 0));
      return monoFlowers.some(f => f.id === id) && qty > 0 ? { id, qty } : null;
    }).filter(Boolean);
    return { isCustom: true, composition, wrapId: monoWraps.some(w => w.id === parts[2]) ? parts[2] : 'ribbon' };
  }
  if (parts[0] === 'mono' && parts.length >= 4) {
    const stems = Math.max(3, Math.min(101, Number(parts[2]) || 15));
    const composition = monoFlowers.some(f => f.id === parts[1]) ? [{ id: parts[1], qty: stems }] : [];
    return { isCustom: true, composition, wrapId: monoWraps.some(w => w.id === parts[3]) ? parts[3] : 'ribbon' };
  }
  return { isCustom: false, id: parts[0], size: sizes.some(s => s.key === parts[1]) ? parts[1] : 'S' };
};
const customBouquetInfo = (composition, wrapId) => {
  const valid = (composition || []).map(c => {
    const flower = monoFlowers.find(f => f.id === c.id);
    return flower && c.qty > 0 ? { ...flower, qty: c.qty } : null;
  }).filter(Boolean);
  const wrap = monoWraps.find(w => w.id === wrapId) || monoWraps[0];
  const totalStems = valid.reduce((s, f) => s + f.qty, 0);
  const stemsCost = valid.reduce((s, f) => s + f.stemPrice * f.qty, 0);
  const totalPrice = stemsCost + (totalStems > 0 ? wrap.price : 0);
  const dominant = valid.slice().sort((a, b) => b.qty - a.qty)[0] || monoFlowers[0];
  const title = valid.length === 1
    ? `Монобукет: ${valid[0].name}`
    : valid.length > 1
      ? `Сборный букет (${totalStems} шт.)`
      : 'Выбери цветы';
  const compositionText = valid.map(f => `${f.name} × ${f.qty}`).join(', ');
  const metaLabel = valid.length === 1
    ? `${totalStems} шт. · ${wrap.name}`
    : `${compositionText} · ${wrap.name}`;
  return { valid, wrap, totalStems, totalPrice, dominant, title, compositionText, metaLabel };
};

let cart = {}, selectedAddons = [], favorites = [], addresses = [], activeAddressId = null, orders = [], profile = { name: '', phone: '' };
let category = 'Все', budget = 'all', search = '', sort = 'default', tab = 'catalog', locationsTab = 'my';
let selectedProduct = null, selectedSize = 'S', qty = 1;
let modal = null, submodal = null, toastTimer;
let checkoutDraft = null, lastSubmittedOrder = null, builderDraft = { stems: { 'scarlet-rose': 7, 'pink-rose': 4 }, wrapId: 'film' };
let pickerDraft = null, mapInstance = null, mapTileLayer = null, leafletPromise = null, geocodeTimer = null, geocodeAbort = null;

function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch { return fallback; }
}
function writeStorage(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch {}
}

function hydrateState() {
  const rawCart = readStorage('ng_cart', {});
  if (rawCart && typeof rawCart === 'object' && !Array.isArray(rawCart)) {
    Object.entries(rawCart).forEach(([k, v]) => {
      const n = Number(v) || 0;
      if (n <= 0) return;
      const parsed = parseCartKey(k);
      if (parsed.isCustom) {
        const info = customBouquetInfo(parsed.composition, parsed.wrapId);
        if (info.totalStems >= 3) {
          const stemsMap = Object.fromEntries(info.valid.map(f => [f.id, f.qty]));
          cart[makeCustomKey(stemsMap, parsed.wrapId)] = Math.min(20, n);
        }
      } else if (products.some(p => p.id === parsed.id)) {
        cart[makeCartKey(parsed.id, parsed.size)] = Math.min(20, n);
      }
    });
  }
  const rawAddons = readStorage('ng_addons', []);
  if (Array.isArray(rawAddons)) selectedAddons = rawAddons.filter(id => addons.some(a => a.id === id));
  const rawFav = readStorage('ng_favorites', []);
  if (Array.isArray(rawFav)) favorites = rawFav.filter(id => products.some(p => p.id === id));
  const rawAddr = readStorage('ng_addresses', []);
  if (Array.isArray(rawAddr)) addresses = rawAddr.filter(a => a && typeof a === 'object' && a.id);
  activeAddressId = readStorage('ng_active_address', null);
  if (!addresses.some(a => a.id === activeAddressId)) activeAddressId = addresses[0]?.id || null;
  const rawOrders = readStorage('ng_orders', []);
  if (Array.isArray(rawOrders)) orders = rawOrders.slice(0, 20).map(order => ({
    ...order,
    modeLabel: order.modeLabel === 'Оформлена' ? 'Не отправлена' : order.modeLabel
  }));
  const rawProfile = readStorage('ng_profile', {});
  if (rawProfile && typeof rawProfile === 'object') {
    profile = { name: String(rawProfile.name || ''), phone: String(rawProfile.phone || '') };
  }
  const tgUser = tg?.initDataUnsafe?.user;
  if (!profile.name && tgUser) {
    profile.name = [tgUser.first_name, tgUser.last_name].filter(Boolean).join(' ').trim();
  }
}
hydrateState();

function saveState() {
  writeStorage('ng_cart', cart);
  writeStorage('ng_addons', selectedAddons);
  writeStorage('ng_favorites', favorites);
  writeStorage('ng_addresses', addresses);
  writeStorage('ng_active_address', activeAddressId);
  writeStorage('ng_orders', orders.slice(0, 20));
  writeStorage('ng_profile', profile);
  syncClosingConfirmation();
}

function haptic(type = 'selection') {
  try {
    const hf = tg?.HapticFeedback;
    if (!hf) return;
    if (type === 'selection') hf.selectionChanged?.();
    else if (type === 'light' || type === 'medium') hf.impactOccurred?.(type);
    else hf.notificationOccurred?.(type);
  } catch {}
}

function syncClosingConfirmation() {
  try {
    if (count() > 0 || modal === 'checkout' || submodal) tg?.enableClosingConfirmation?.();
    else tg?.disableClosingConfirmation?.();
  } catch {}
}

function themePreference() {
  try { return localStorage.getItem('ng_theme'); } catch { return null; }
}
function applyTheme(value, manual = false) {
  const theme = value === 'dark' ? 'dark' : 'light';
  document.documentElement.dataset.theme = theme;
  document.getElementById('theme-icon').setAttribute('href', theme === 'dark' ? '#i-sun' : '#i-moon');
  document.querySelector('.theme-button').setAttribute('aria-label', theme === 'dark' ? 'Включить светлую тему' : 'Включить тёмную тему');
  document.querySelector('meta[name="theme-color"]').content = theme === 'dark' ? '#171717' : '#ffffff';
  if (manual) { try { localStorage.setItem('ng_theme', theme); } catch {} }
  try { tg?.setHeaderColor?.(theme === 'dark' ? '#171717' : '#ffffff'); tg?.setBackgroundColor?.(theme === 'dark' ? '#171717' : '#ffffff'); } catch {}
  updateMapTiles(theme);
}
applyTheme(themePreference() || (tg?.colorScheme === 'dark' || matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'));

function notify(message, tone = 'selection') {
  const el = document.getElementById('toast');
  el.textContent = message;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2600);
  haptic(tone);
}

function formatUzPhone(raw) {
  let digits = String(raw || '').replace(/\D/g, '');
  if (!digits || (digits.length < 3 && '998'.startsWith(digits))) return '';
  if (digits === '998') return '+998';
  if (digits.startsWith('8') && digits.length >= 9) digits = '998' + digits.slice(1);
  else if (!digits.startsWith('998')) digits = '998' + digits;
  digits = digits.slice(0, 12);
  const p1 = digits.slice(3, 5), p2 = digits.slice(5, 8), p3 = digits.slice(8, 10), p4 = digits.slice(10, 12);
  let out = '+998';
  if (p1) out += ` (${p1}`;
  if (p2) out += `) ${p2}`;
  if (p3) out += `-${p3}`;
  if (p4) out += `-${p4}`;
  return out;
}
function isValidUzPhone(str) {
  return /^998\d{9}$/.test(String(str || '').replace(/\D/g, ''));
}

function getActiveAddress() {
  return addresses.find(a => a.id === activeAddressId) || null;
}
function formatAddressShort(addr) {
  if (!addr) return '';
  const extra = [addr.entrance && `подъезд ${addr.entrance}`, addr.floor && `эт. ${addr.floor}`, addr.apartment && `кв. ${addr.apartment}`].filter(Boolean).join(', ');
  return extra ? `${addr.address} (${extra})` : addr.address;
}

function cartEntries() {
  return Object.entries(cart).map(([key, quantity]) => {
    if (quantity <= 0) return null;
    const parsed = parseCartKey(key);
    if (parsed.isCustom) {
      const info = customBouquetInfo(parsed.composition, parsed.wrapId);
      if (info.totalStems < 1) return null;
      return {
        key,
        isCustom: true,
        id: key,
        name: info.title,
        metaLabel: info.metaLabel,
        image: info.dominant.image,
        unitPrice: info.totalPrice,
        qty: quantity,
        customData: {
          composition: info.valid.map(f => ({ id: f.id, name: f.name, qty: f.qty })),
          stems: info.totalStems,
          wrapId: info.wrap.id,
          wrapName: info.wrap.name,
          compositionText: info.compositionText
        }
      };
    }
    const product = products.find(p => p.id === parsed.id);
    if (!product) return null;
    const sizeMeta = sizeInfo(parsed.size);
    return {
      key,
      isCustom: false,
      id: product.id,
      name: product.name,
      metaLabel: sizeMeta.label,
      size: parsed.size,
      image: product.image,
      unitPrice: itemPrice(product, parsed.size),
      qty: quantity
    };
  }).filter(Boolean);
}
function count() { return Object.values(cart).reduce((sum, value) => sum + (Number(value) || 0), 0); }
function productQty(id) {
  return Object.entries(cart).reduce((sum, [k, v]) => {
    const p = parseCartKey(k);
    return sum + (!p.isCustom && p.id === id ? (Number(v) || 0) : 0);
  }, 0);
}
function addonsTotal() {
  return selectedAddons.reduce((sum, id) => sum + (addons.find(a => a.id === id)?.price || 0), 0);
}
function subtotal() {
  return cartEntries().reduce((sum, entry) => sum + entry.unitPrice * entry.qty, 0) + (count() ? addonsTotal() : 0);
}

function updateHeaderAndNav() {
  document.querySelectorAll('.nav-item').forEach(b => b.classList.toggle('active', b.dataset.tab === tab));
  const badge = document.getElementById('nav-count');
  const value = count();
  badge.hidden = !value;
  badge.textContent = value > 9 ? '9+' : value;
  const active = getActiveAddress();
  document.getElementById('header-address-label').textContent = active ? `${active.label}: ${active.address}` : 'Указать адрес в Нукусе';
}

function card(p) {
  const saved = favorites.includes(p.id);
  const inCart = productQty(p.id);
  return `<article class="product-card" data-open="${p.id}" role="button" tabindex="0" aria-label="Открыть ${esc(p.name)}, ${money(p.price)}">
    <div class="product-image">
      <img src="./assets/${esc(p.image)}" alt="${esc(p.name)}" loading="lazy">
      <button class="favorite-button ${saved ? 'selected' : ''}" data-favorite="${p.id}" aria-label="${saved ? 'Удалить из избранного' : 'Добавить в избранное'}">${svg('heart')}</button>
      <button class="quick-add ${inCart ? 'in-cart' : ''}" data-add="${p.id}" aria-label="Добавить ${esc(p.name)} в корзину">${inCart ? inCart : svg('plus')}</button>
    </div>
    <div class="product-info">
      <p class="product-title">${esc(p.name)}</p>
      <p class="product-description">${esc(p.stems)}</p>
      <div class="product-price">${money(p.price)}</div>
    </div>
  </article>`;
}

function filtered() {
  const q = search.toLowerCase().trim();
  const list = products.filter(p => {
    const priceOkay = budget === 'all' || (budget === 'premium' ? p.price >= 800000 : p.price <= Number(budget) * 1000);
    return priceOkay && (category === 'Все' || category === p.category) && `${p.name} ${p.stems} ${p.category}`.toLowerCase().includes(q);
  });
  if (sort === 'asc') list.sort((a, b) => a.price - b.price);
  if (sort === 'desc') list.sort((a, b) => b.price - a.price);
  return list;
}

function productGrid() {
  const list = filtered();
  return list.length ? list.map(card).join('') : `<div class="no-results">По этим условиям букетов нет.<br><button class="secondary" data-action="reset-filters" style="margin-top:14px">Сбросить фильтры</button></div>`;
}
function resultsLabel() {
  const n = filtered().length;
  return `${n} ${n === 1 ? 'букет' : n >= 2 && n <= 4 ? 'букета' : 'букетов'}${sort === 'asc' ? ' · сначала дешевле' : sort === 'desc' ? ' · сначала дороже' : ''}`;
}

function catalogPage() {
  return `<h1 class="sr-only">Каталог букетов Nukus Guller</h1>
    <div class="demo-notice"><strong>Демо для магазина</strong><span>Фото, состав и цены пока примерные. Их заменим на данные магазина перед запуском.</span></div>
    <div class="search-row">
      <label class="search-box">${svg('search')}<input id="catalog-search" type="search" placeholder="Поиск по цветам и букетам" aria-label="Поиск букетов" autocomplete="off"></label>
      <button class="sort-button ${sort !== 'default' ? 'sorted' : ''}" data-action="sort" aria-label="Сортировать по цене" title="Сортировать по цене">${svg('sliders')}</button>
    </div>
    <button type="button" class="builder-banner" data-action="open-builder">
      <span class="builder-banner-icon">${svg('spark')}</span>
      <span class="builder-banner-text">
        <strong>Собрать свой букет</strong>
        <span>Комбинируй разные цветы, выбирай количество и упаковку</span>
      </span>
      ${svg('chevron')}
    </button>
    <div class="category-scroller" role="group" aria-label="Категории">${categories.map(c => `<button class="chip ${category === c ? 'active' : ''}" data-category="${c}">${c}</button>`).join('')}</div>
    <div class="budget-scroller" role="group" aria-label="Фильтр по цене">${budgets.map(b => `<button class="chip ${budget === b.key ? 'active' : ''}" data-budget="${b.key}">${b.label}</button>`).join('')}</div>
    <div class="results-line"><span id="results-label">${resultsLabel()}</span><span>Цены для примера</span></div>
    <div class="products-grid" id="product-grid">${productGrid()}</div>`;
}

function favoritesPage() {
  const list = products.filter(p => favorites.includes(p.id));
  return `<div class="page-head"><h1>Избранное</h1><p>Букеты, которые ты сохранил.</p></div>
    ${list.length ? `<div class="products-grid">${list.map(card).join('')}</div>`
      : `<div class="empty-state"><div class="empty-symbol">${svg('heart')}</div><h2>Здесь пока пусто</h2><p>Нажми на сердечко у понравившегося букета.</p><button class="primary" data-tab="catalog">Перейти в каталог</button></div>`}`;
}

function savedAddressCardHtml(addr, inPicker = false) {
  const isSelected = addr.id === activeAddressId;
  const details = [addr.entrance && `подъезд ${addr.entrance}`, addr.floor && `этаж ${addr.floor}`, addr.apartment && `кв. ${addr.apartment}`].filter(Boolean).join(' · ');
  return `<article class="saved-address-card ${isSelected ? 'selected' : ''}" data-select-address="${esc(addr.id)}">
    <div class="saved-address-head">
      <div class="saved-address-title">${svg('pin')} <span>${esc(addr.label || 'Адрес')}</span></div>
      ${isSelected ? `<span class="badge">${svg('check')} Основной</span>` : ''}
    </div>
    <p class="saved-address-body">${esc(addr.address)}</p>
    ${details || addr.comment ? `<p class="saved-address-sub">${esc([details, addr.comment].filter(Boolean).join(' · '))}</p>` : ''}
    <div class="saved-address-actions">
      ${!isSelected ? `<button type="button" class="icon-pill-btn" data-use-address="${esc(addr.id)}">${svg('check')} ${inPicker ? 'Выбрать' : 'Сделать основным'}</button>` : (inPicker ? `<button type="button" class="icon-pill-btn" data-use-address="${esc(addr.id)}">${svg('check')} Использовать</button>` : '')}
      <button type="button" class="icon-pill-btn" data-edit-address="${esc(addr.id)}">${svg('edit')} Изменить</button>
      <button type="button" class="icon-pill-btn danger" data-delete-address="${esc(addr.id)}" aria-label="Удалить адрес">${svg('trash')}</button>
    </div>
  </article>`;
}

function locationsPage() {
  return `<div class="page-head"><h1>Адреса</h1><p>Сохранённые точки доставки и примеры филиалов магазина.</p></div>
    <div class="segmented" role="tablist">
      <button class="${locationsTab === 'my' ? 'active' : ''}" data-loc-tab="my">Мои адреса (${addresses.length})</button>
      <button class="${locationsTab === 'shops' ? 'active' : ''}" data-loc-tab="shops">Филиалы (${branches.length})</button>
    </div>
    ${locationsTab === 'my'
      ? `<div class="location-list">
          ${addresses.length
            ? addresses.map(a => savedAddressCardHtml(a, false)).join('')
            : `<div class="empty-state" style="padding:36px 12px"><div class="empty-symbol">${svg('map')}</div><h2>Нет сохранённых адресов</h2><p>Укажи адрес на карте или введи вручную, чтобы не заполнять при каждом заказе.</p></div>`}
          <button class="primary full-width" data-action="new-address">${svg('plus')} Добавить адрес</button>
        </div>`
      : `<div class="location-list">
          ${branches.map((b, i) => `<article class="location-card">
            <h2>${esc(b.title)}</h2>
            <p>${esc(b.address)}<br><strong>Код места: ${esc(b.code)}</strong></p>
            <div class="location-actions">
              <a href="${b.map}" target="_blank" rel="noopener noreferrer">${svg('pin')} На карте</a>
              <button data-copy-address="${i}">${svg('copy')} Копировать</button>
            </div>
          </article>`).join('')}
        </div>
        <div class="info-card">Адреса филиалов приведены для демонстрации. Перед запуском их нужно подтвердить у магазина.</div>`}`;
}

function ordersPage() {
  return `<div class="page-head"><h1>Мои заявки</h1><p>История на этом устройстве. Заявки из браузера нужно самостоятельно отправить магазину.</p></div>
    ${orders.length
      ? `<div class="orders-list">${orders.map(o => `<article class="order-card">
          <div class="order-head">
            <span class="order-id">Заявка #${esc(o.shortId)}</span>
            <span class="badge">${esc(o.modeLabel)}</span>
          </div>
          <div class="order-date">${esc(o.createdAt)}</div>
          <div class="order-items-text">${o.items.map(i => `${esc(i.name)} (${esc(i.custom ? (i.compositionText ? `${i.compositionText}, ${i.wrap}` : `${i.stems} шт., ${i.wrap}`) : sizeInfo(i.size).label)}) × ${i.qty}`).join(', ')}${o.addons?.length ? ` + ${o.addons.map(a => esc(a.name)).join(', ')}` : ''}</div>
          <div class="order-meta">${o.fulfillment === 'pickup' ? `Самовывоз · ${esc(o.branchTitle)}` : `Доставка · ${esc(o.addressDisplay)}`}<br>Оплата: ${esc(o.paymentLabel)} · ${esc(o.whenDisplay)}</div>
          <div class="order-footer">
            <strong>${money(o.total)}</strong>
            <div class="location-actions">
              <button type="button" data-copy-order="${esc(o.shortId)}">${svg('copy')} Текст</button>
              <button type="button" data-repeat-order="${esc(o.shortId)}">${svg('bag')} Повторить</button>
            </div>
          </div>
        </article>`).join('')}</div>`
      : `<div class="empty-state"><div class="empty-symbol">${svg('receipt')}</div><h2>Заявок пока нет</h2><p>После оформления букета заявка сохранится здесь, чтобы её можно было повторить в один клик.</p><button class="primary" data-tab="catalog">Перейти в каталог</button></div>`}`;
}

function cartPage() {
  const entries = cartEntries();
  if (!entries.length) {
    return `<div class="page-head"><h1>Корзина</h1><p>Добавь букет из каталога или собери свой.</p></div>
      <div class="empty-state">
        <div class="empty-symbol">${svg('bag')}</div>
        <h2>Корзина пуста</h2>
        <p>Выбери готовый букет в каталоге или собери свой из любых цветов.</p>
        <div style="display:grid;gap:9px;max-width:260px;margin:0 auto">
          <button class="primary" data-tab="catalog">Открыть каталог</button>
          <button class="secondary" data-action="open-builder">${svg('spark')} Собрать свой букет</button>
        </div>
      </div>`;
  }
  return `<div class="page-head"><h1>Корзина</h1><p>Проверь букеты и добавь приятные мелочи.</p></div>
    <div class="cart-items">${entries.map(({ key, name, metaLabel, image, unitPrice, qty: q }) => `<div class="cart-item">
      <img src="./assets/${esc(image)}" alt="">
      <div class="cart-item-content">
        <div>
          <h3>${esc(name)}</h3>
          <div class="cart-item-meta">${esc(metaLabel)} · ${money(unitPrice)} / шт.</div>
        </div>
        <div class="cart-item-footer">
          <div class="qty-control">
            <button data-cart-decrement="${esc(key)}" aria-label="Уменьшить количество">${svg('minus')}</button>
            <span>${q}</span>
            <button data-cart-increment="${esc(key)}" aria-label="Увеличить количество">${svg('plus')}</button>
          </div>
          <strong class="price">${money(unitPrice * q)}</strong>
        </div>
      </div>
    </div>`).join('')}</div>
    <div class="cart-addons-box">
      <div class="section-mini-title"><span>Дополнить заказ</span><span style="color:var(--muted);font-weight:500;font-size:12px">По желанию</span></div>
      <div class="addon-list">${addons.map(a => {
        const active = selectedAddons.includes(a.id);
        return `<button type="button" class="addon-row ${active ? 'active' : ''}" data-toggle-addon="${a.id}">
          <span class="addon-row-left"><span class="addon-check">${active ? svg('check') : ''}</span><span>${esc(a.name)}</span></span>
          <span class="addon-price">${a.price ? `+${money(a.price)}` : 'Бесплатно'}</span>
        </button>`;
      }).join('')}</div>
    </div>
    <div class="cart-summary">
      <div class="summary-line"><span>Букеты · ${count()} шт.</span><span>${money(subtotal() - addonsTotal())}</span></div>
      ${addonsTotal() ? `<div class="summary-line"><span>Дополнения</span><span>${money(addonsTotal())}</span></div>` : ''}
      <div class="summary-line"><span>Доставка</span><span>Уточняется</span></div>
      <div class="summary-line"><span>Итого ориентировочно</span><span>${money(subtotal())}</span></div>
    </div>
    <button class="primary cart-cta" data-action="checkout">Оформить заявку</button>
    <p class="sample-note">Магазин подтвердит наличие цветов, стоимость доставки и итоговую сумму перед оплатой.</p>`;
}

function render() {
  main.innerHTML = tab === 'catalog' ? catalogPage()
    : tab === 'favorites' ? favoritesPage()
    : tab === 'locations' ? locationsPage()
    : tab === 'orders' ? ordersPage()
    : cartPage();
  if (tab === 'catalog') {
    const inp = document.getElementById('catalog-search');
    if (inp) inp.value = search;
  }
  updateHeaderAndNav();
}

function go(next) {
  if (!['catalog', 'favorites', 'locations', 'orders', 'cart'].includes(next)) return;
  closeAllSheets();
  tab = next;
  render();
  window.scrollTo({ top: 0, behavior: 'instant' });
}

function syncBackButton() {
  try {
    if (modal || submodal) tg?.BackButton?.show?.();
    else tg?.BackButton?.hide?.();
  } catch {}
}

function showSheet(html, type) {
  sheet.innerHTML = `<div class="sheet-handle"></div>${html}`;
  const sheetLabels = { checkout: 'Оформление заявки', success: 'Заявка оформлена', builder: 'Собрать монобукет', product: 'Детали букета' };
  sheet.setAttribute('aria-label', sheetLabels[type] || 'Детали');
  sheet.hidden = false;
  backdrop.hidden = false;
  document.body.style.overflow = 'hidden';
  modal = type;
  sheet.scrollTop = 0;
  syncBackButton();
  syncClosingConfirmation();
}

function closeSheet() {
  if (!modal) return;
  sheet.hidden = true;
  backdrop.hidden = true;
  modal = null;
  if (!submodal) document.body.style.overflow = '';
  syncBackButton();
  syncClosingConfirmation();
}

function showSubsheet(html, type) {
  subsheet.innerHTML = `<div class="sheet-handle"></div>${html}`;
  subsheet.hidden = false;
  subbackdrop.hidden = false;
  document.body.style.overflow = 'hidden';
  submodal = type;
  subsheet.scrollTop = 0;
  syncBackButton();
  syncClosingConfirmation();
}

function closeSubsheet() {
  if (!submodal) return;
  destroyMap();
  subsheet.hidden = true;
  subbackdrop.hidden = true;
  submodal = null;
  if (!modal) document.body.style.overflow = '';
  syncBackButton();
  syncClosingConfirmation();
}

function closeTopSheet() {
  if (submodal) closeSubsheet();
  else if (modal) closeSheet();
}

function closeAllSheets() {
  closeSubsheet();
  closeSheet();
}

/* Product Detail Sheet */
function openProduct(id) {
  const p = products.find(x => x.id === id);
  if (!p) return;
  selectedProduct = p;
  selectedSize = 'S';
  qty = 1;
  renderProductSheet();
}

function renderProductSheet() {
  const p = selectedProduct;
  if (!p) return;
  const saved = favorites.includes(p.id);
  const price = itemPrice(p, selectedSize);
  showSheet(`<div class="sheet-top">
      <span>О букете</span>
      <div class="sheet-top-actions">
        <button class="icon-btn ${saved ? 'selected' : ''}" data-action="detail-fav" aria-label="${saved ? 'Удалить из избранного' : 'В избранное'}">${svg('heart')}</button>
        <button class="icon-btn" data-action="close" aria-label="Закрыть">${svg('close')}</button>
      </div>
    </div>
    <img class="detail-image" src="./assets/${esc(p.image)}" alt="${esc(p.name)}">
    <div class="detail-body">
      <div class="detail-eyebrow">${esc(p.category)} · ${esc(p.stems)}</div>
      <h2>${esc(p.name)}</h2>
      <p>${esc(p.description)}</p>
      <div class="size-picker">
        <span class="field-label">Размер букета</span>
        <div class="size-grid">${sizes.map(s => `<button type="button" class="size-btn ${selectedSize === s.key ? 'active' : ''}" data-detail-size="${s.key}">
          <strong>${s.label}</strong>
          <span>${s.hint}</span>
        </button>`).join('')}</div>
      </div>
      <div class="detail-price"><span id="detail-price-val">${money(price * qty)}</span> <small id="detail-unit-note">${qty > 1 ? `${money(price)} × ${qty}` : 'за букет'}</small></div>
      <div class="detail-actions">
        <div class="qty-control">
          <button data-detail-qty="-1" aria-label="Меньше">${svg('minus')}</button>
          <span id="detail-quantity">${qty}</span>
          <button data-detail-qty="1" aria-label="Больше">${svg('plus')}</button>
        </div>
        <button class="primary" data-action="detail-add">В корзину</button>
      </div>
      <p class="checkout-note">Фото и цена примерные. Точный состав и наличие подтвердит флорист.</p>
    </div>`, 'product');
}

function addToCart(id, sizeKey = 'S', value = 1) {
  const key = makeCartKey(id, sizeKey);
  cart[key] = Math.min(20, (Number(cart[key]) || 0) + value);
  saveState();
  render();
  notify('Добавлено в корзину', 'light');
}

function changeCart(key, delta) {
  cart[key] = (Number(cart[key]) || 0) + delta;
  if (cart[key] <= 0) delete cart[key];
  else cart[key] = Math.min(20, cart[key]);
  saveState();
  render();
  haptic('selection');
}

function toggleFavorite(id) {
  favorites = favorites.includes(id) ? favorites.filter(x => x !== id) : [...favorites, id];
  saveState();
  render();
  if (modal === 'product' && selectedProduct?.id === id) renderProductSheet();
  notify(favorites.includes(id) ? 'Сохранено в избранное' : 'Удалено из избранного');
}

function toggleAddon(id) {
  selectedAddons = selectedAddons.includes(id) ? selectedAddons.filter(x => x !== id) : [...selectedAddons, id];
  saveState();
  render();
  haptic('selection');
}

/* Custom Bouquet Builder */
function builderComposition() {
  return monoFlowers.map(f => ({ id: f.id, qty: Math.max(0, Number(builderDraft.stems[f.id]) || 0) })).filter(x => x.qty > 0);
}

function openBuilder() {
  renderBuilderSheet();
}

function renderBuilderSheet() {
  const info = customBouquetInfo(builderComposition(), builderDraft.wrapId);
  const canAdd = info.totalStems >= 3;

  showSheet(`<div class="sheet-top">
      <span>Собрать свой букет</span>
      <button class="icon-btn" data-action="close" aria-label="Закрыть">${svg('close')}</button>
    </div>
    <div class="builder-content">
      <div class="builder-preview">
        <img id="builder-preview-img" src="./assets/${esc(info.dominant.image)}" alt="${esc(info.dominant.name)}">
        <div class="builder-preview-info">
          <strong id="builder-preview-title">${esc(info.title)}</strong>
          <span id="builder-preview-meta">${info.totalStems ? esc(info.metaLabel) : 'Отметь от 3 цветов ниже или выбери готовый микс'}</span>
          <div class="builder-preview-price" id="builder-preview-price">${money(info.totalPrice)}</div>
        </div>
      </div>

      <div class="builder-presets" aria-label="Быстрые сочетания">
        ${builderPresets.map((p, idx) => `<button type="button" class="chip" data-builder-preset="${idx}">${esc(p.label)}</button>`).join('')}
      </div>

      <div class="builder-block">
        <div class="section-mini-title">
          <span>1. Состав букета</span>
          <span id="builder-total-stems" style="color:var(--muted);font-weight:600;font-size:12px">${info.totalStems} / 101 шт.</span>
        </div>
        <div class="flower-mix-list">
          ${monoFlowers.map(f => {
            const q = Number(builderDraft.stems[f.id]) || 0;
            return `<div class="flower-mix-row ${q > 0 ? 'active' : ''}" data-flower-row="${esc(f.id)}">
              <div class="flower-mix-left">
                <img src="./assets/${esc(f.image)}" alt="">
                <div class="flower-mix-meta">
                  <strong>${esc(f.name)}</strong>
                  <span>${money(f.stemPrice)} / шт.</span>
                </div>
              </div>
              <div class="flower-mix-controls">
                <div class="qty-control">
                  <button type="button" data-mix-delta="-1" data-flower-id="${esc(f.id)}" aria-label="Уменьшить ${esc(f.name)}">${svg('minus')}</button>
                  <span data-flower-qty="${esc(f.id)}">${q}</span>
                  <button type="button" data-mix-delta="1" data-flower-id="${esc(f.id)}" aria-label="Увеличить ${esc(f.name)}">${svg('plus')}</button>
                </div>
                <button type="button" class="quick-plus-btn" data-mix-delta="5" data-flower-id="${esc(f.id)}" aria-label="Добавить 5 ${esc(f.name)}">+5</button>
              </div>
            </div>`;
          }).join('')}
        </div>
      </div>

      <div class="builder-block">
        <span class="field-label">2. Оформление</span>
        <div class="wrap-grid">
          ${monoWraps.map(w => `<button type="button" class="wrap-option ${w.id === info.wrap.id ? 'active' : ''}" data-builder-wrap="${esc(w.id)}">
            <strong>${esc(w.name)}</strong>
            <span>${esc(w.hint)}</span>
          </button>`).join('')}
        </div>
      </div>

      <button type="button" class="primary full-width" id="builder-submit-btn" data-action="builder-add" ${canAdd ? '' : 'disabled'}>${canAdd ? `В корзину · ${money(info.totalPrice)}` : 'Добавь минимум 3 цветка'}</button>
      <p class="checkout-note">Можно взять один вид цветов (монобукет) или смешать несколько. Цены ориентировочные.</p>
    </div>`, 'builder');
}

function updateBuilderLive() {
  const info = customBouquetInfo(builderComposition(), builderDraft.wrapId);
  const canAdd = info.totalStems >= 3;
  const imgEl = document.getElementById('builder-preview-img');
  const titleEl = document.getElementById('builder-preview-title');
  const metaEl = document.getElementById('builder-preview-meta');
  const priceEl = document.getElementById('builder-preview-price');
  const totalEl = document.getElementById('builder-total-stems');
  const btnEl = document.getElementById('builder-submit-btn');
  if (imgEl) imgEl.src = `./assets/${info.dominant.image}`;
  if (titleEl) titleEl.textContent = info.title;
  if (metaEl) metaEl.textContent = info.totalStems ? info.metaLabel : 'Отметь от 3 цветов ниже или выбери готовый микс';
  if (priceEl) priceEl.textContent = money(info.totalPrice);
  if (totalEl) totalEl.textContent = `${info.totalStems} / 101 шт.`;
  if (btnEl) {
    btnEl.disabled = !canAdd;
    btnEl.textContent = canAdd ? `В корзину · ${money(info.totalPrice)}` : 'Добавь минимум 3 цветка';
  }
  monoFlowers.forEach(f => {
    const q = Number(builderDraft.stems[f.id]) || 0;
    const qtyEl = document.querySelector(`[data-flower-qty="${f.id}"]`);
    const rowEl = document.querySelector(`[data-flower-row="${f.id}"]`);
    if (qtyEl) qtyEl.textContent = q;
    if (rowEl) rowEl.classList.toggle('active', q > 0);
  });
}

/* Address Picker & Map */
function ensureLeaflet() {
  if (window.L) return Promise.resolve(window.L);
  if (leafletPromise) return leafletPromise;
  leafletPromise = new Promise((resolve, reject) => {
    const css = document.createElement('link');
    css.rel = 'stylesheet';
    css.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
    document.head.appendChild(css);
    const script = document.createElement('script');
    script.src = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';
    script.async = true;
    script.onload = () => window.L ? resolve(window.L) : reject(new Error('Leaflet unavailable'));
    script.onerror = () => reject(new Error('Leaflet load error'));
    document.head.appendChild(script);
  });
  return leafletPromise;
}

function tileUrlForTheme(theme) {
  return theme === 'dark'
    ? 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png'
    : 'https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png';
}

function updateMapTiles(theme) {
  if (!mapInstance || !window.L) return;
  if (mapTileLayer) mapInstance.removeLayer(mapTileLayer);
  mapTileLayer = window.L.tileLayer(tileUrlForTheme(theme), { maxZoom: 19, attribution: '&copy; CARTO' }).addTo(mapInstance);
}

function destroyMap() {
  clearTimeout(geocodeTimer);
  if (geocodeAbort) { geocodeAbort.abort(); geocodeAbort = null; }
  if (mapInstance) {
    try { mapInstance.remove(); } catch {}
    mapInstance = null;
    mapTileLayer = null;
  }
}

function openAddressPicker(mode = null, editId = null) {
  if (editId) {
    const found = addresses.find(a => a.id === editId);
    pickerDraft = found ? { ...found } : null;
    mode = 'form';
  }
  if (!mode) mode = addresses.length ? 'list' : 'form';
  if (mode === 'form' && !pickerDraft) {
    pickerDraft = {
      id: 'addr_' + Date.now(),
      label: addresses.length ? 'Другое' : 'Дом',
      address: '',
      entrance: '',
      floor: '',
      apartment: '',
      comment: '',
      lat: NUKUS_CENTER.lat,
      lng: NUKUS_CENTER.lng,
      manualEdited: false
    };
  }
  renderAddressPicker(mode);
}

function renderAddressPicker(mode) {
  destroyMap();
  if (mode === 'list') {
    showSubsheet(`<div class="sheet-top">
        <span>Мои адреса доставки</span>
        <button class="icon-btn" data-action="close-sub" aria-label="Закрыть">${svg('close')}</button>
      </div>
      <div class="picker-content">
        <div class="location-list" style="padding:0 0 12px">
          ${addresses.map(a => savedAddressCardHtml(a, true)).join('')}
        </div>
        <button class="primary full-width" data-action="picker-new">${svg('plus')} Добавить новый адрес</button>
      </div>`, 'address-list');
    return;
  }

  const d = pickerDraft;
  const labelChoices = ['Дом', 'Работа', 'Подарок', 'Другое'];
  showSubsheet(`<div class="sheet-top">
      <span>${addresses.some(a => a.id === d.id) ? 'Редактировать адрес' : 'Новый адрес в Нукусе'}</span>
      <div class="sheet-top-actions">
        ${addresses.length ? `<button class="field-link-btn" data-action="picker-list">Мои адреса</button>` : ''}
        <button class="icon-btn" data-action="close-sub" aria-label="Закрыть">${svg('close')}</button>
      </div>
    </div>
    <form id="address-form" class="picker-content">
      <div class="map-box" id="map-box">
        <div class="map-canvas" id="map-canvas"></div>
        <div class="map-status-pill" id="map-status">Двигай карту для выбора точки</div>
        <div class="map-center-pin" id="map-pin">
          <div class="map-pin-head">${svg('pin')}</div>
          <div class="map-pin-shadow"></div>
        </div>
        <button type="button" class="map-locate-btn" data-action="geolocate">${svg('locate')} Где я</button>
      </div>
      <div class="district-chips" aria-label="Районы Нукуса">
        ${nukusSpots.map((s, idx) => `<button type="button" class="chip" data-spot="${idx}">${esc(s.name)}</button>`).join('')}
      </div>
      <div class="slot-scroller" aria-label="Метка адреса">
        ${labelChoices.map(lbl => `<button type="button" class="chip ${d.label === lbl ? 'active' : ''}" data-addr-label="${lbl}">${lbl}</button>`).join('')}
      </div>
      <label class="field">
        <span>Улица, дом, ориентир *</span>
        <input id="picker-address-input" name="address" required maxlength="200" value="${esc(d.address)}" placeholder="Например, ул. Гаразсизлик, 45, возле...">
      </label>
      <div class="details-row">
        <label class="field"><span>Подъезд</span><input name="entrance" maxlength="12" value="${esc(d.entrance)}" placeholder="2"></label>
        <label class="field"><span>Этаж</span><input name="floor" maxlength="12" value="${esc(d.floor)}" placeholder="4"></label>
        <label class="field"><span>Кв / офис</span><input name="apartment" maxlength="16" value="${esc(d.apartment)}" placeholder="18"></label>
      </div>
      <label class="field">
        <span>Комментарий курьеру</span>
        <input name="comment" maxlength="160" value="${esc(d.comment)}" placeholder="Домофон, код, куда позвонить">
      </label>
      <button type="submit" class="primary full-width">Сохранить и выбрать</button>
    </form>`, 'address-form');

  initPickerMap();
}

async function initPickerMap() {
  const container = document.getElementById('map-canvas');
  const statusEl = document.getElementById('map-status');
  const pinEl = document.getElementById('map-pin');
  if (!container || !pickerDraft) return;
  try {
    const L = await ensureLeaflet();
    if (!document.getElementById('map-canvas')) return;
    mapInstance = L.map(container, { zoomControl: true, attributionControl: true }).setView([pickerDraft.lat, pickerDraft.lng], 14);
    updateMapTiles(document.documentElement.dataset.theme);
    mapInstance.on('movestart', () => pinEl?.classList.add('dragging'));
    mapInstance.on('moveend', () => {
      pinEl?.classList.remove('dragging');
      if (!mapInstance || !pickerDraft) return;
      const c = mapInstance.getCenter();
      pickerDraft.lat = Number(c.lat.toFixed(6));
      pickerDraft.lng = Number(c.lng.toFixed(6));
      if (statusEl) statusEl.textContent = `Точка: ${pickerDraft.lat.toFixed(4)}, ${pickerDraft.lng.toFixed(4)}`;
      scheduleReverseGeocode(pickerDraft.lat, pickerDraft.lng);
    });
  } catch {
    const box = document.getElementById('map-box');
    if (box) {
      box.innerHTML = `<div class="map-fallback">${svg('map')}<span>Карта сейчас недоступна (проверь интернет). Выбери район ниже или впиши адрес вручную.</span></div>`;
    }
  }
}

function scheduleReverseGeocode(lat, lng) {
  clearTimeout(geocodeTimer);
  if (geocodeAbort) geocodeAbort.abort();
  geocodeTimer = setTimeout(async () => {
    const statusEl = document.getElementById('map-status');
    const addrInput = document.getElementById('picker-address-input');
    if (!addrInput) return;
    geocodeAbort = new AbortController();
    const timeoutId = setTimeout(() => geocodeAbort?.abort(), 4500);
    try {
      const res = await fetch(`https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${lat}&lon=${lng}&accept-language=ru`, { signal: geocodeAbort.signal });
      clearTimeout(timeoutId);
      if (!res.ok) return;
      const data = await res.json();
      const a = data.address || {};
      const parts = [a.road || a.pedestrian || a.neighbourhood || a.suburb, a.house_number].filter(Boolean);
      const formatted = parts.join(', ') || (data.display_name ? data.display_name.split(',').slice(0, 2).join(', ').trim() : '');
      if (formatted) {
        if (statusEl) statusEl.textContent = formatted;
        if (!pickerDraft.manualEdited) {
          pickerDraft.address = formatted;
          addrInput.value = formatted;
        }
      }
    } catch {}
  }, 650);
}

function locateMeOnMap() {
  const statusEl = document.getElementById('map-status');
  const setCoords = (lat, lng) => {
    if (!pickerDraft) return;
    pickerDraft.lat = Number(lat.toFixed(6));
    pickerDraft.lng = Number(lng.toFixed(6));
    pickerDraft.manualEdited = false;
    if (mapInstance) mapInstance.setView([pickerDraft.lat, pickerDraft.lng], 16, { animate: true });
    if (statusEl) statusEl.textContent = `Найдено: ${pickerDraft.lat.toFixed(4)}, ${pickerDraft.lng.toFixed(4)}`;
    scheduleReverseGeocode(pickerDraft.lat, pickerDraft.lng);
    notify('Координаты определены', 'light');
  };

  if (tg?.LocationManager?.isInited && tg.LocationManager.isLocationAvailable) {
    try {
      tg.LocationManager.getLocation(loc => {
        if (loc && typeof loc.latitude === 'number') setCoords(loc.latitude, loc.longitude);
        else fallbackBrowserGeo();
      });
      return;
    } catch {}
  }
  fallbackBrowserGeo();

  function fallbackBrowserGeo() {
    if (!navigator.geolocation) { notify('Геолокация не поддерживается', 'warning'); return; }
    if (statusEl) statusEl.textContent = 'Определяем местоположение...';
    navigator.geolocation.getCurrentPosition(
      pos => setCoords(pos.coords.latitude, pos.coords.longitude),
      () => {
        if (statusEl) statusEl.textContent = 'Доступ к геолокации закрыт';
        notify('Разреши доступ к геопозиции или выбери точку на карте', 'warning');
      },
      { enableHighAccuracy: true, timeout: 7000 }
    );
  }
}

function saveAddressForm(form) {
  const fd = new FormData(form);
  const address = String(fd.get('address') || '').trim();
  if (!address) {
    notify('Укажи улицу, дом или ориентир', 'error');
    form.querySelector('[name="address"]')?.focus();
    return;
  }
  const saved = {
    id: pickerDraft.id,
    label: pickerDraft.label || 'Дом',
    address,
    entrance: String(fd.get('entrance') || '').trim(),
    floor: String(fd.get('floor') || '').trim(),
    apartment: String(fd.get('apartment') || '').trim(),
    comment: String(fd.get('comment') || '').trim(),
    lat: pickerDraft.lat,
    lng: pickerDraft.lng
  };
  const idx = addresses.findIndex(a => a.id === saved.id);
  if (idx >= 0) addresses[idx] = saved;
  else addresses.unshift(saved);
  activeAddressId = saved.id;
  saveState();
  if (checkoutDraft) {
    checkoutDraft.address = saved.address;
    checkoutDraft.entrance = saved.entrance;
    checkoutDraft.floor = saved.floor;
    checkoutDraft.apartment = saved.apartment;
    checkoutDraft.courierComment = saved.comment;
    checkoutDraft.lat = saved.lat;
    checkoutDraft.lng = saved.lng;
  }
  closeSubsheet();
  render();
  if (modal === 'checkout') renderCheckoutSheet();
  notify('Адрес сохранён', 'success');
}

/* Checkout Flow */
function initCheckoutDraft() {
  const active = getActiveAddress();
  const today = new Date().toISOString().slice(0, 10);
  checkoutDraft = {
    fulfillment: 'delivery',
    branchId: branches[0].id,
    address: active?.address || '',
    entrance: active?.entrance || '',
    floor: active?.floor || '',
    apartment: active?.apartment || '',
    courierComment: active?.comment || '',
    lat: active?.lat || null,
    lng: active?.lng || null,
    askRecipientAddress: false,
    whenDay: 'asap',
    customDate: today,
    timeSlot: timeSlots[0],
    exactTime: '14:00',
    forOther: false,
    recipient: '',
    recipientPhone: '',
    anonymous: false,
    name: profile.name || '',
    phone: profile.phone || '',
    payment: 'card',
    note: '',
    comment: ''
  };
}

function openCheckout() {
  if (!count()) return;
  initCheckoutDraft();
  renderCheckoutSheet();
}

function renderCheckoutSheet() {
  const d = checkoutDraft;
  const active = getActiveAddress();
  const canRequestContact = !!tg?.requestContact && tg.isVersionAtLeast?.('6.9');
  showSheet(`<div class="sheet-top">
      <span>Оформление заявки</span>
      <button class="icon-btn" data-action="close" aria-label="Закрыть">${svg('close')}</button>
    </div>
    <form id="order-form" class="checkout-content" novalidate>
      <p class="checkout-lede">Заполни детали — менеджер проверит наличие цветов и свяжется для подтверждения.</p>

      <div class="checkout-section">
        <div class="checkout-section-head"><strong>1. Способ получения</strong></div>
        <div class="choice-row">
          <button type="button" data-delivery="delivery" class="${d.fulfillment === 'delivery' ? 'active' : ''}">${svg('pin')} Доставка</button>
          <button type="button" data-delivery="pickup" class="${d.fulfillment === 'pickup' ? 'active' : ''}">${svg('bag')} Самовывоз</button>
        </div>

        ${d.fulfillment === 'delivery' ? `<div style="margin-top:12px">
          <button type="button" class="address-preview-card" data-action="checkout-pick-address">
            ${svg('map')}
            <span class="address-preview-text">
              <strong>${d.address ? esc(d.address) : 'Выбрать на карте или из сохранённых'}</strong>
              <span>${active && d.address === active.address ? `${esc(active.label)} · Нажми, чтобы изменить точку` : 'Карта Нукуса, геолокация и сохранённые адреса'}</span>
            </span>
            ${svg('chevron')}
          </button>
          <label class="checkbox-line" style="margin:0 0 10px">
            <input type="checkbox" name="askRecipientAddress" ${d.askRecipientAddress ? 'checked' : ''}>
            <span>Уточнить адрес у получателя по телефону</span>
          </label>
          <div id="manual-address-fields" ${d.askRecipientAddress ? 'hidden' : ''}>
            <label class="field">
              <span>Улица, дом, ориентир *</span>
              <input name="address" maxlength="200" value="${esc(d.address)}" placeholder="Улица, дом или известный ориентир">
              <div class="field-hint" data-err="address" hidden></div>
            </label>
            <div class="details-row">
              <label class="field"><span>Подъезд</span><input name="entrance" maxlength="12" value="${esc(d.entrance)}" placeholder="2"></label>
              <label class="field"><span>Этаж</span><input name="floor" maxlength="12" value="${esc(d.floor)}" placeholder="4"></label>
              <label class="field"><span>Кв/офис</span><input name="apartment" maxlength="16" value="${esc(d.apartment)}" placeholder="18"></label>
            </div>
            <label class="field">
              <span>Комментарий курьеру</span>
              <input name="courierComment" maxlength="160" value="${esc(d.courierComment)}" placeholder="Код домофона, ориентир у подъезда">
            </label>
          </div>
        </div>` : `<div style="margin-top:12px">
          <label class="field">
            <span>Филиал для самовывоза</span>
            <select name="branch">
              ${branches.map(b => `<option value="${esc(b.id)}" ${d.branchId === b.id ? 'selected' : ''}>${esc(b.title)} · ${esc(b.address)}</option>`).join('')}
            </select>
          </label>
        </div>`}
      </div>

      <div class="checkout-section">
        <div class="checkout-section-head"><strong>2. Когда нужен букет</strong>${svg('clock')}</div>
        <div class="slot-scroller">
          ${[
            { k: 'asap', l: 'Как можно скорее' },
            { k: 'today', l: 'Сегодня' },
            { k: 'tomorrow', l: 'Завтра' },
            { k: 'date', l: 'Другая дата' }
          ].map(x => `<button type="button" class="chip ${d.whenDay === x.k ? 'active' : ''}" data-when-day="${x.k}">${x.l}</button>`).join('')}
        </div>
        ${d.whenDay === 'date' ? `<label class="field"><span>Выбери дату</span><input type="date" name="customDate" min="${new Date().toISOString().slice(0, 10)}" value="${esc(d.customDate)}"></label>` : ''}
        ${d.whenDay !== 'asap' ? `<div>
          <span class="field-label">Удобное время</span>
          <div class="slot-scroller">${timeSlots.map(s => `<button type="button" class="chip ${d.timeSlot === s ? 'active' : ''}" data-time-slot="${esc(s)}">${esc(s)}</button>`).join('')}</div>
          ${d.timeSlot === 'Точное время' ? `<label class="field"><span>Укажи время</span><input type="time" name="exactTime" value="${esc(d.exactTime)}"></label>` : ''}
        </div>` : ''}
      </div>

      <div class="checkout-section">
        <div class="checkout-section-head"><strong>3. Получатель</strong>${svg('gift')}</div>
        <div class="choice-row">
          <button type="button" data-recipient-mode="self" class="${!d.forOther ? 'active' : ''}">Заказываю себе</button>
          <button type="button" data-recipient-mode="other" class="${d.forOther ? 'active' : ''}">Другому человеку</button>
        </div>
        ${d.forOther ? `<div style="margin-top:12px">
          <label class="field">
            <span>Имя получателя *</span>
            <input name="recipient" maxlength="80" value="${esc(d.recipient)}" placeholder="Кому вручить букет">
            <div class="field-hint" data-err="recipient" hidden></div>
          </label>
          <label class="field">
            <span>Телефон получателя *</span>
            <input name="recipientPhone" type="tel" inputmode="tel" maxlength="20" value="${esc(d.recipientPhone)}" placeholder="+998 (90) 123-45-67">
            <div class="field-hint" data-err="recipientPhone" hidden></div>
          </label>
          <label class="checkbox-line">
            <input type="checkbox" name="anonymous" ${d.anonymous ? 'checked' : ''}>
            <span>Не указывать моё имя получателю (анонимно)</span>
          </label>
        </div>` : ''}
      </div>

      <div class="checkout-section">
        <div class="checkout-section-head"><strong>4. Твои контакты</strong></div>
        <label class="field">
          <span>Твоё имя *</span>
          <input name="name" maxlength="80" autocomplete="name" value="${esc(d.name)}" placeholder="Как к тебе обращаться">
          <div class="field-hint" data-err="name" hidden></div>
        </label>
        <label class="field">
          <div class="field-head">
            <span class="field-label">Твой телефон *</span>
            ${canRequestContact ? `<button type="button" class="field-link-btn" data-action="tg-contact">Взять из Telegram</button>` : ''}
          </div>
          <input name="phone" type="tel" inputmode="tel" maxlength="20" autocomplete="tel" value="${esc(d.phone)}" placeholder="+998 (90) 123-45-67">
          <div class="field-hint" data-err="phone" hidden></div>
        </label>
      </div>

      <div class="checkout-section">
        <div class="checkout-section-head"><strong>5. Предпочтительный способ оплаты</strong></div>
        <div class="payment-grid">
          <button type="button" class="payment-card ${d.payment === 'card' ? 'active' : ''}" data-payment="card">
            ${svg('card')}
            <strong>Картой / Click / Payme</strong>
            <span>Перевод или оплата после подтверждения</span>
          </button>
          <button type="button" class="payment-card ${d.payment === 'cash' ? 'active' : ''}" data-payment="cash">
            ${svg('cash')}
            <strong>Наличными</strong>
            <span>Курьеру или в магазине при получении</span>
          </button>
        </div>
        <p class="checkout-note">Сейчас оплата на сайте не принимается. Менеджер уточнит сумму и способ оплаты после подтверждения заявки.</p>
      </div>

      <div class="checkout-section">
        <div class="checkout-section-head"><strong>6. Открытка и пожелания</strong></div>
        <div class="gift-presets">${cardPresets.map(text => `<button type="button" class="preset-chip" data-preset="${esc(text)}">${esc(text)}</button>`).join('')}</div>
        <label class="field">
          <span>Текст для открытки</span>
          <textarea name="note" maxlength="300" placeholder="Напиши пожелание, мы перенесём его на открытку">${esc(d.note)}</textarea>
        </label>
        <label class="field">
          <span>Комментарий флористу</span>
          <input name="comment" maxlength="200" value="${esc(d.comment)}" placeholder="Оттенок упаковки, детали заказа">
        </label>
      </div>

      <div class="cart-summary" style="margin:0 0 12px">
        <div class="summary-line"><span>Букеты и дополнения · ${count()} шт.</span><span>${money(subtotal())}</span></div>
        <div class="summary-line"><span>${d.fulfillment === 'pickup' ? 'Самовывоз' : 'Доставка'}</span><span>${d.fulfillment === 'pickup' ? 'Бесплатно' : 'Уточняется'}</span></div>
        <div class="summary-line"><span>Итого ориентировочно</span><span>${money(subtotal())}</span></div>
      </div>

      <button class="primary full-width" type="submit">${keyboardLaunch ? 'Отправить заявку боту' : 'Сохранить и скопировать заявку'}</button>
      <p class="checkout-note">${keyboardLaunch ? 'После отправки бот получит заявку и ответит в чате.' : 'Заявка не отправляется автоматически. Скопируй текст и передай его магазину.'}</p>
    </form>`, 'checkout');
}

function syncDraftFromForm(form) {
  if (!form || !checkoutDraft) return;
  const fd = new FormData(form);
  if (checkoutDraft.fulfillment === 'delivery') {
    checkoutDraft.askRecipientAddress = fd.has('askRecipientAddress');
    if (form.elements.address) checkoutDraft.address = String(fd.get('address') || '');
    if (form.elements.entrance) checkoutDraft.entrance = String(fd.get('entrance') || '');
    if (form.elements.floor) checkoutDraft.floor = String(fd.get('floor') || '');
    if (form.elements.apartment) checkoutDraft.apartment = String(fd.get('apartment') || '');
    if (form.elements.courierComment) checkoutDraft.courierComment = String(fd.get('courierComment') || '');
  } else if (form.elements.branch) {
    checkoutDraft.branchId = String(fd.get('branch') || branches[0].id);
  }
  if (form.elements.customDate) checkoutDraft.customDate = String(fd.get('customDate') || '');
  if (form.elements.exactTime) checkoutDraft.exactTime = String(fd.get('exactTime') || '');
  if (checkoutDraft.forOther) {
    checkoutDraft.recipient = String(fd.get('recipient') || '');
    checkoutDraft.recipientPhone = String(fd.get('recipientPhone') || '');
    checkoutDraft.anonymous = fd.has('anonymous');
  }
  checkoutDraft.name = String(fd.get('name') || '');
  checkoutDraft.phone = String(fd.get('phone') || '');
  checkoutDraft.note = String(fd.get('note') || '');
  checkoutDraft.comment = String(fd.get('comment') || '');
}

function setFieldError(form, name, msg) {
  const input = form.elements[name];
  const hint = form.querySelector(`[data-err="${name}"]`);
  if (input) input.classList.toggle('is-error', !!msg);
  if (hint) {
    hint.textContent = msg || '';
    hint.hidden = !msg;
  }
}

function formatWhenDisplay(d) {
  if (d.whenDay === 'asap') return 'Как можно скорее';
  const dayLabel = d.whenDay === 'today' ? 'Сегодня' : d.whenDay === 'tomorrow' ? 'Завтра' : (d.customDate || 'Выбранная дата');
  const timeLabel = d.timeSlot === 'Точное время' ? `к ${d.exactTime || '14:00'}` : d.timeSlot;
  return `${dayLabel}, ${timeLabel}`;
}

async function submitOrder(form) {
  syncDraftFromForm(form);
  const d = checkoutDraft;
  ['address', 'recipient', 'recipientPhone', 'name', 'phone'].forEach(n => setFieldError(form, n, ''));

  let firstInvalid = null;
  const markInvalid = (name, msg) => {
    setFieldError(form, name, msg);
    if (!firstInvalid) firstInvalid = form.elements[name];
  };

  if (d.fulfillment === 'delivery' && !d.askRecipientAddress && !d.address.trim()) {
    markInvalid('address', 'Укажи адрес доставки или отметь уточнение у получателя');
  }
  if (d.forOther) {
    if (!d.recipient.trim()) markInvalid('recipient', 'Укажи имя получателя');
    if (!isValidUzPhone(d.recipientPhone)) markInvalid('recipientPhone', 'Введи номер в формате +998 (XX) XXX-XX-XX');
  }
  if (!d.name.trim()) markInvalid('name', 'Укажи своё имя');
  if (!isValidUzPhone(d.phone)) markInvalid('phone', 'Введи свой номер в формате +998 (XX) XXX-XX-XX');

  if (firstInvalid) {
    firstInvalid.scrollIntoView({ behavior: 'smooth', block: 'center' });
    firstInvalid.focus();
    notify('Проверь выделенные поля', 'error');
    return;
  }

  profile = { name: d.name.trim(), phone: formatUzPhone(d.phone) };
  const entries = cartEntries();
  const chosenAddons = addons.filter(a => selectedAddons.includes(a.id));
  const branch = branches.find(b => b.id === d.branchId) || branches[0];
  const shortId = String(Date.now()).slice(-5);
  const whenDisplay = formatWhenDisplay(d);
  const paymentLabel = d.payment === 'cash' ? 'Наличными' : 'Картой / Click / Payme';
  const addressDisplay = d.fulfillment === 'pickup'
    ? `${branch.title} (${branch.address})`
    : d.askRecipientAddress
      ? 'Уточнить у получателя по телефону'
      : [
          d.address.trim(),
          d.entrance.trim() && `подъезд ${d.entrance.trim()}`,
          d.floor.trim() && `этаж ${d.floor.trim()}`,
          d.apartment.trim() && `кв. ${d.apartment.trim()}`
        ].filter(Boolean).join(', ');

  const mapPoint = d.fulfillment === 'delivery' && !d.askRecipientAddress && d.lat && d.lng
    ? `https://www.google.com/maps?q=${d.lat},${d.lng}`
    : undefined;

  const order = {
    type: 'nukus_guller_order',
    orderId: `NG-${shortId}`,
    items: entries.map(e => e.isCustom
      ? {
          id: e.id,
          name: e.name,
          custom: true,
          composition: e.customData.composition,
          compositionText: e.customData.compositionText,
          stems: e.customData.stems,
          wrap: e.customData.wrapName,
          wrapId: e.customData.wrapId,
          qty: e.qty,
          unitPrice: e.unitPrice
        }
      : { id: e.id, name: e.name, size: e.size, qty: e.qty, unitPrice: e.unitPrice }),
    addons: chosenAddons.map(a => ({ id: a.id, name: a.name, price: a.price })),
    total: subtotal(),
    fulfillment: d.fulfillment,
    branch: d.fulfillment === 'pickup' ? branch.id : undefined,
    address: d.fulfillment === 'delivery' && !d.askRecipientAddress ? addressDisplay : undefined,
    courierComment: d.fulfillment === 'delivery' ? d.courierComment.trim() : '',
    askRecipientAddress: d.fulfillment === 'delivery' ? d.askRecipientAddress : false,
    coordinates: mapPoint ? { lat: d.lat, lng: d.lng } : undefined,
    when: whenDisplay,
    payment: d.payment,
    name: profile.name,
    phone: profile.phone,
    recipient: d.forOther ? d.recipient.trim() : '',
    recipientPhone: d.forOther ? formatUzPhone(d.recipientPhone) : '',
    anonymous: d.forOther ? d.anonymous : false,
    note: d.note.trim(),
    comment: d.comment.trim(),
    sample_catalog: true
  };

  const textLines = [
    `NUKUS GULLER · ЗАЯВКА #NG-${shortId}`,
    '',
    ...entries.map(e => `• ${e.name} (${e.metaLabel}) × ${e.qty} — ${money(e.unitPrice * e.qty)}`),
    ...(chosenAddons.length ? ['', 'Дополнительно:', ...chosenAddons.map(a => `• ${a.name}${a.price ? ` — ${money(a.price)}` : ' — бесплатно'}`)] : []),
    '',
    `Ориентировочно: ${money(order.total)}`,
    `Получение: ${d.fulfillment === 'pickup' ? `Самовывоз · ${branch.title} (${branch.code})` : `Доставка · ${addressDisplay}`}`,
    ...(mapPoint ? [`Точка на карте: ${mapPoint}`] : []),
    ...(order.courierComment ? [`Курьеру: ${order.courierComment}`] : []),
    `Когда: ${whenDisplay}`,
    `Оплата: ${paymentLabel}`,
    `Заказчик: ${order.name}, ${order.phone}`,
    ...(order.recipient ? [`Получатель: ${order.recipient}, ${order.recipientPhone}`] : []),
    ...(order.anonymous ? ['Анонимно: не называть имя заказчика'] : []),
    ...(order.note ? [`Открытка: ${order.note}`] : []),
    ...(order.comment ? [`Комментарий: ${order.comment}`] : []),
    '',
    'Цена, наличие и доставка подтверждаются менеджером.'
  ];
  const orderText = textLines.join('\n');

  const historyEntry = {
    shortId,
    createdAt: new Date().toLocaleString('ru-RU', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' }),
    modeLabel: keyboardLaunch ? 'Передана боту' : 'Не отправлена',
    items: order.items,
    addons: order.addons,
    total: order.total,
    fulfillment: order.fulfillment,
    branchTitle: branch.title,
    addressDisplay,
    paymentLabel,
    whenDisplay,
    rawCart: { ...cart },
    rawAddons: [...selectedAddons],
    text: orderText
  };

  orders.unshift(historyEntry);
  orders = orders.slice(0, 20);
  lastSubmittedOrder = historyEntry;
  saveState();

  if (keyboardLaunch && tg?.sendData) {
    const previousCart = cart;
    const previousAddons = selectedAddons;
    try {
      cart = {};
      selectedAddons = [];
      saveState();
      tg.sendData(JSON.stringify(order));
      return;
    } catch (err) {
      console.warn('Telegram sendData failed', err);
      cart = previousCart;
      selectedAddons = previousAddons;
      historyEntry.modeLabel = 'Не отправлена';
      saveState();
    }
  }

  let copied = false;
  try {
    await navigator.clipboard.writeText(orderText);
    copied = true;
  } catch {}

  cart = {};
  selectedAddons = [];
  saveState();
  render();
  showOrderSuccess(historyEntry, copied);
}

function showOrderSuccess(entry, copied) {
  haptic('success');
  showSheet(`<div class="sheet-top">
      <span>Заявка #NG-${esc(entry.shortId)}</span>
      <button class="icon-btn" data-action="close" aria-label="Закрыть">${svg('close')}</button>
    </div>
    <div class="success-box">
      <div class="success-icon">${svg('check')}</div>
      <h2>Заявка сохранена</h2>
      <p>${copied ? 'Текст заявки скопирован в буфер обмена — просто вставь его в чат с магазином. Также заказ сохранён во вкладке «Заказы».' : 'Заявка сохранена во вкладке «Заказы». Скопируй текст ниже и отправь менеджеру.'}</p>
      <div class="success-actions">
        <button type="button" class="primary full-width" data-action="copy-last-order">${svg('copy')} ${copied ? 'Скопировать ещё раз' : 'Скопировать заявку'}</button>
        <button type="button" class="secondary full-width" data-action="go-orders">${svg('receipt')} Перейти к заказам</button>
      </div>
    </div>`, 'success');
}

/* Events */
document.addEventListener('click', async event => {
  const target = event.target.closest('[data-action],[data-tab],[data-category],[data-budget],[data-open],[data-add],[data-favorite],[data-cart-increment],[data-cart-decrement],[data-detail-qty],[data-detail-size],[data-toggle-addon],[data-mix-delta],[data-builder-preset],[data-builder-wrap],[data-delivery],[data-when-day],[data-time-slot],[data-recipient-mode],[data-payment],[data-preset],[data-copy-address],[data-loc-tab],[data-use-address],[data-edit-address],[data-delete-address],[data-spot],[data-addr-label],[data-copy-order],[data-repeat-order]');
  if (!target) return;

  const { action } = target.dataset;
  if (action === 'theme') { applyTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark', true); haptic('selection'); return; }
  if (action === 'close') { closeSheet(); return; }
  if (action === 'close-sub') { closeSubsheet(); return; }
  if (action === 'open-addresses') { openAddressPicker(); return; }
  if (action === 'new-address') { pickerDraft = null; openAddressPicker('form'); return; }
  if (action === 'picker-new') { pickerDraft = null; renderAddressPicker('form'); return; }
  if (action === 'picker-list') { renderAddressPicker('list'); return; }
  if (action === 'geolocate') { locateMeOnMap(); return; }
  if (action === 'checkout-pick-address') {
    syncDraftFromForm(document.getElementById('order-form'));
    openAddressPicker();
    return;
  }
  if (action === 'sort') {
    sort = sort === 'default' ? 'asc' : sort === 'asc' ? 'desc' : 'default';
    render();
    notify(sort === 'default' ? 'Обычный порядок' : sort === 'asc' ? 'Сначала дешевле' : 'Сначала дороже');
    return;
  }
  if (action === 'reset-filters') { search = ''; category = 'Все'; budget = 'all'; sort = 'default'; render(); return; }
  if (action === 'checkout') { openCheckout(); return; }
  if (action === 'open-builder') { openBuilder(); return; }
  if (action === 'builder-add') {
    const comp = builderComposition();
    const info = customBouquetInfo(comp, builderDraft.wrapId);
    if (info.totalStems < 3) { notify('Добавь минимум 3 цветка', 'warning'); return; }
    const key = makeCustomKey(builderDraft.stems, builderDraft.wrapId);
    cart[key] = Math.min(20, (Number(cart[key]) || 0) + 1);
    saveState();
    closeSheet();
    render();
    notify('Собранный букет добавлен в корзину', 'light');
    return;
  }
  if (action === 'detail-fav' && selectedProduct) { toggleFavorite(selectedProduct.id); return; }
  if (action === 'detail-add' && selectedProduct) { addToCart(selectedProduct.id, selectedSize, qty); closeSheet(); return; }
  if (action === 'tg-contact') {
    try {
      tg.requestContact((ok, res) => {
        const phone = res?.responseUnsafe?.contact?.phone_number || res?.contact?.phone_number;
        if (ok && phone) {
          checkoutDraft.phone = formatUzPhone(phone);
          const inp = document.querySelector('#order-form [name="phone"]');
          if (inp) inp.value = checkoutDraft.phone;
          notify('Номер подставлен', 'success');
        }
      });
    } catch { notify('Введи номер вручную'); }
    return;
  }
  if (action === 'copy-last-order' && lastSubmittedOrder) {
    try { await navigator.clipboard.writeText(lastSubmittedOrder.text); notify('Текст заявки скопирован', 'success'); }
    catch { notify('Не удалось скопировать', 'error'); }
    return;
  }
  if (action === 'go-orders') { closeSheet(); go('orders'); return; }

  if (target.dataset.tab) { go(target.dataset.tab); return; }
  if (target.dataset.locTab) { locationsTab = target.dataset.locTab; render(); return; }
  if (target.dataset.category) { category = target.dataset.category; render(); haptic('selection'); return; }
  if (target.dataset.budget) { budget = target.dataset.budget; render(); haptic('selection'); return; }
  if (target.dataset.favorite) { toggleFavorite(target.dataset.favorite); return; }
  if (target.dataset.add) { addToCart(target.dataset.add, 'S', 1); return; }
  if (target.dataset.cartIncrement) { changeCart(target.dataset.cartIncrement, 1); return; }
  if (target.dataset.cartDecrement) { changeCart(target.dataset.cartDecrement, -1); return; }
  if (target.dataset.toggleAddon) { toggleAddon(target.dataset.toggleAddon); return; }
  if (target.dataset.builderWrap) { builderDraft.wrapId = target.dataset.builderWrap; renderBuilderSheet(); haptic('selection'); return; }
  if (target.dataset.builderPreset !== undefined) {
    const preset = builderPresets[Number(target.dataset.builderPreset)];
    if (preset) {
      builderDraft.stems = { ...preset.stems };
      updateBuilderLive();
      haptic('selection');
    }
    return;
  }
  if (target.dataset.mixDelta && target.dataset.flowerId) {
    const fid = target.dataset.flowerId;
    const delta = Number(target.dataset.mixDelta);
    const cur = Number(builderDraft.stems[fid]) || 0;
    const totalOthers = Object.entries(builderDraft.stems).reduce((s, [k, v]) => s + (k === fid ? 0 : (Number(v) || 0)), 0);
    const next = Math.max(0, Math.min(101 - totalOthers, cur + delta));
    if (delta > 0 && next === cur) { notify('Максимум 101 цветок в одном букете'); return; }
    if (next <= 0) delete builderDraft.stems[fid];
    else builderDraft.stems[fid] = next;
    updateBuilderLive();
    haptic('selection');
    return;
  }

  if (target.dataset.detailQty && selectedProduct) {
    qty = Math.max(1, Math.min(20, qty + Number(target.dataset.detailQty)));
    const price = itemPrice(selectedProduct, selectedSize);
    document.getElementById('detail-quantity').textContent = qty;
    document.getElementById('detail-price-val').textContent = money(price * qty);
    document.getElementById('detail-unit-note').textContent = qty > 1 ? `${money(price)} × ${qty}` : 'за букет';
    haptic('selection');
    return;
  }
  if (target.dataset.detailSize && selectedProduct) {
    selectedSize = target.dataset.detailSize;
    renderProductSheet();
    haptic('selection');
    return;
  }

  if (target.dataset.delivery && checkoutDraft) {
    syncDraftFromForm(document.getElementById('order-form'));
    checkoutDraft.fulfillment = target.dataset.delivery;
    renderCheckoutSheet();
    haptic('selection');
    return;
  }
  if (target.dataset.whenDay && checkoutDraft) {
    syncDraftFromForm(document.getElementById('order-form'));
    checkoutDraft.whenDay = target.dataset.whenDay;
    renderCheckoutSheet();
    haptic('selection');
    return;
  }
  if (target.dataset.timeSlot && checkoutDraft) {
    syncDraftFromForm(document.getElementById('order-form'));
    checkoutDraft.timeSlot = target.dataset.timeSlot;
    renderCheckoutSheet();
    haptic('selection');
    return;
  }
  if (target.dataset.recipientMode && checkoutDraft) {
    syncDraftFromForm(document.getElementById('order-form'));
    checkoutDraft.forOther = target.dataset.recipientMode === 'other';
    renderCheckoutSheet();
    haptic('selection');
    return;
  }
  if (target.dataset.payment && checkoutDraft) {
    syncDraftFromForm(document.getElementById('order-form'));
    checkoutDraft.payment = target.dataset.payment;
    renderCheckoutSheet();
    haptic('selection');
    return;
  }
  if (target.dataset.preset && checkoutDraft) {
    const noteEl = document.querySelector('#order-form [name="note"]');
    if (noteEl) {
      noteEl.value = target.dataset.preset;
      checkoutDraft.note = target.dataset.preset;
      haptic('selection');
    }
    return;
  }

  if (target.dataset.useAddress) {
    const chosen = addresses.find(a => a.id === target.dataset.useAddress);
    if (!chosen) return;
    activeAddressId = chosen.id;
    saveState();
    if (checkoutDraft) {
      checkoutDraft.address = chosen.address;
      checkoutDraft.entrance = chosen.entrance || '';
      checkoutDraft.floor = chosen.floor || '';
      checkoutDraft.apartment = chosen.apartment || '';
      checkoutDraft.courierComment = chosen.comment || '';
      checkoutDraft.lat = chosen.lat || null;
      checkoutDraft.lng = chosen.lng || null;
      checkoutDraft.askRecipientAddress = false;
    }
    if (submodal) closeSubsheet();
    render();
    if (modal === 'checkout') renderCheckoutSheet();
    notify('Адрес выбран', 'success');
    return;
  }
  if (target.dataset.editAddress) {
    openAddressPicker('form', target.dataset.editAddress);
    return;
  }
  if (target.dataset.deleteAddress) {
    const id = target.dataset.deleteAddress;
    addresses = addresses.filter(a => a.id !== id);
    if (activeAddressId === id) activeAddressId = addresses[0]?.id || null;
    saveState();
    if (submodal === 'address-list') renderAddressPicker(addresses.length ? 'list' : 'form');
    render();
    notify('Адрес удалён');
    return;
  }
  if (target.dataset.spot && pickerDraft) {
    const spot = nukusSpots[Number(target.dataset.spot)];
    if (!spot) return;
    pickerDraft.lat = spot.lat;
    pickerDraft.lng = spot.lng;
    if (!pickerDraft.manualEdited || !pickerDraft.address) {
      pickerDraft.address = spot.name;
      const inp = document.getElementById('picker-address-input');
      if (inp) inp.value = spot.name;
    }
    if (mapInstance) mapInstance.setView([spot.lat, spot.lng], 15, { animate: true });
    const statusEl = document.getElementById('map-status');
    if (statusEl) statusEl.textContent = spot.name;
    haptic('selection');
    return;
  }
  if (target.dataset.addrLabel && pickerDraft) {
    pickerDraft.label = target.dataset.addrLabel;
    document.querySelectorAll('[data-addr-label]').forEach(btn => btn.classList.toggle('active', btn.dataset.addrLabel === pickerDraft.label));
    haptic('selection');
    return;
  }

  if (target.dataset.copyAddress) {
    const loc = branches[Number(target.dataset.copyAddress)];
    try { await navigator.clipboard.writeText(`${loc.address} · ${loc.code}`); notify('Адрес скопирован', 'success'); }
    catch { notify(`Код места: ${loc.code}`); }
    return;
  }
  if (target.dataset.copyOrder) {
    const ord = orders.find(o => o.shortId === target.dataset.copyOrder);
    if (!ord) return;
    try { await navigator.clipboard.writeText(ord.text); notify('Заявка скопирована', 'success'); }
    catch { notify('Не удалось скопировать', 'error'); }
    return;
  }
  if (target.dataset.repeatOrder) {
    const ord = orders.find(o => o.shortId === target.dataset.repeatOrder);
    if (!ord) return;
    cart = { ...(ord.rawCart || {}) };
    selectedAddons = [...(ord.rawAddons || [])];
    saveState();
    go('cart');
    notify('Состав заказа добавлен в корзину', 'success');
    return;
  }
  if (target.dataset.open) openProduct(target.dataset.open);
});

document.addEventListener('input', event => {
  const el = event.target;
  if (el.id === 'catalog-search') {
    search = el.value;
    document.getElementById('product-grid').innerHTML = productGrid();
    document.getElementById('results-label').textContent = resultsLabel();
    return;
  }
  if (el.id === 'picker-address-input' && pickerDraft) {
    pickerDraft.address = el.value;
    pickerDraft.manualEdited = !!el.value.trim();
    return;
  }
  if ((el.name === 'phone' || el.name === 'recipientPhone') && el.closest('#order-form')) {
    const formatted = formatUzPhone(el.value);
    el.value = formatted;
    setFieldError(el.form, el.name, '');
    return;
  }
  if (el.closest('#order-form') && el.name) {
    setFieldError(el.form, el.name, '');
  }
});

document.addEventListener('change', event => {
  const el = event.target;
  if (el.name === 'askRecipientAddress' && el.closest('#order-form') && checkoutDraft) {
    checkoutDraft.askRecipientAddress = el.checked;
    const box = document.getElementById('manual-address-fields');
    if (box) box.hidden = el.checked;
  }
});

document.addEventListener('submit', event => {
  if (event.target.id === 'order-form') { event.preventDefault(); submitOrder(event.target); }
  else if (event.target.id === 'address-form') { event.preventDefault(); saveAddressForm(event.target); }
});

document.addEventListener('keydown', event => {
  if (event.key === 'Escape') closeTopSheet();
  if ((event.key === 'Enter' || event.key === ' ') && event.target.matches('[data-open]')) {
    event.preventDefault();
    openProduct(event.target.dataset.open);
  }
});

backdrop.addEventListener('click', closeSheet);
subbackdrop.addEventListener('click', closeSubsheet);

if (tg) {
  try {
    tg.ready();
    tg.expand();
    tg.BackButton?.onClick?.(closeTopSheet);
    tg.onEvent?.('themeChanged', () => { if (!themePreference()) applyTheme(tg.colorScheme); });
  } catch {}
}

render();
syncClosingConfirmation();

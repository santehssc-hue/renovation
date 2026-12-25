(function () {
  'use strict';

  // ---------- Иконки ----------
  const ICONS = {
    summary: '<path d="M6 3h12a1 1 0 0 1 1 1v17l-3-2-2 2-2-2-2 2-2-2-3 2V4a1 1 0 0 1 1-1z"/><path d="M9 8h6M9 12h6M9 16h4"/>',
    items: '<path d="M8.5 6H21M8.5 12H21M8.5 18H21"/><circle cx="3.8" cy="6" r="1.3" fill="currentColor" stroke="none"/><circle cx="3.8" cy="12" r="1.3" fill="currentColor" stroke="none"/><circle cx="3.8" cy="18" r="1.3" fill="currentColor" stroke="none"/>',
    tariffs: '<path d="M4 7h6M14 7h6M4 12h11M19 12h1M4 17h2M10 17h10"/><circle cx="12" cy="7" r="2.2"/><circle cx="17" cy="12" r="2.2"/><circle cx="8" cy="17" r="2.2"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    share: '<circle cx="18" cy="5" r="2.6"/><circle cx="6" cy="12" r="2.6"/><circle cx="18" cy="19" r="2.6"/><path d="M8.3 10.8l7.4-4.4M8.3 13.2l7.4 4.4"/>',
    back: '<path d="M15 5l-7 7 7 7"/>',
    trash: '<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1l1-13M9 7V4h6v3"/>',
    copy: '<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V6a2 2 0 0 1 2-2h9"/>',
    chevron: '<path d="M9 6l6 6-6 6"/>',
    close: '<path d="M6 6l12 12M18 6L6 18"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6"/><circle cx="12" cy="7.6" r=".9" fill="currentColor" stroke="none"/>',
    calc: '<rect x="5" y="3" width="14" height="18" rx="2.5"/><path d="M8.5 7.5h7M8.5 12h.01M12 12h.01M15.5 12h.01M8.5 16h.01M12 16h.01M15.5 16h.01"/>',
    reset: '<path d="M4 4v6h6"/><path d="M5.5 15a8 8 0 1 0 1.7-8.3L4 10"/>',
    refresh: '<path d="M20 11a8 8 0 0 0-14.7-4M4 4v4h4"/><path d="M4 13a8 8 0 0 0 14.7 4M20 20v-4h-4"/>',
    workshop: '<rect x="5" y="4" width="14" height="17" rx="2.5"/><path d="M9 4.5h6v3H9zM8.5 11.5h7M8.5 15h7M8.5 18.5h4"/>',
    spec: '<path d="M7 3h7l4 4v14H7z"/><path d="M14 3v4h4M10 12h6M10 16h6"/>',
    orders: '<rect x="5" y="4" width="14" height="17" rx="2.5"/><path d="M9 3.5h6v3H9zM8.5 11h7M8.5 14.5h7M8.5 18h4"/>',
    link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1.4 1.4"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1.4-1.4"/>',
    calendar: '<rect x="4" y="5" width="16" height="15" rx="2.5"/><path d="M4 10h16M8 3v4M16 3v4"/><path d="M8 14h.01M12 14h.01M16 14h.01M8 17.5h.01M12 17.5h.01"/>',
    economy: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
    settings: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.9.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.9 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.9l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.9.3h.1a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.9-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.9v.1a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
    send: '<path d="M22 2L11 13M22 2l-7 20-4-9-9-4z"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4.5 20c1.2-3.5 4-5.2 7.5-5.2s6.3 1.7 7.5 5.2"/>'
  };
  const icon = (name, cls) => '<svg class="' + (cls || '') + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (ICONS[name] || '') + '</svg>';
  const brandSvg = () => '<svg viewBox="0 0 32 32" fill="none" aria-hidden="true"><rect x="5.5" y="4" width="21" height="24" rx="3.5" stroke="#fff" stroke-width="2"/><path d="M9 10h14M9 14.5h14M9 19h14" stroke="#fff" stroke-width="1.8" stroke-linecap="round" opacity=".9"/><path d="M22 21v6.2" stroke="#F3B58B" stroke-width="2" stroke-linecap="round"/><circle cx="22" cy="28" r="1.7" fill="#F3B58B"/></svg>';
  const emptyArt = () => '<svg viewBox="0 0 140 140" fill="none" aria-hidden="true"><circle cx="70" cy="70" r="58" fill="#f3ede4"/><rect x="34" y="28" width="72" height="78" rx="10" fill="#fff" stroke="#d8cec0" stroke-width="3"/><rect x="42" y="36" width="56" height="48" rx="5" fill="#2c6659"/><path d="M42 46h56M42 56h56M42 66h56M42 76h56" stroke="#f4e6d6" stroke-width="3" opacity=".85"/><rect x="42" y="90" width="60" height="5" rx="2.5" fill="#e9e1d6"/><path d="M103 72v30" stroke="#d97845" stroke-width="3.5" stroke-linecap="round"/><circle cx="103" cy="105" r="4.2" fill="#d97845"/></svg>';

  // ---------- Форматирование ----------
  const rubFmt = new Intl.NumberFormat('ru-RU', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const numFmt = new Intl.NumberFormat('ru-RU', { maximumFractionDigits: 3 });
  function fmtMoney(v) {
    const n = Number.isFinite(v) ? v : 0;
    return rubFmt.format(Math.abs(n) < 0.005 ? 0 : n) + ' Br';
  }
  function fmtNum(v) { return numFmt.format(Number.isFinite(v) ? v : 0); }
  function esc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function plural(n, forms) {
    const a = Math.abs(n) % 100, b = a % 10;
    if (a > 10 && a < 20) return forms[2];
    if (b > 1 && b < 5) return forms[1];
    if (b === 1) return forms[0];
    return forms[2];
  }
  function clone(obj) { return JSON.parse(JSON.stringify(obj)); }
  function newId() { return Date.now().toString(16).slice(-4) + Math.random().toString(16).slice(2, 8); }
  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.prototype.slice.call((root || document).querySelectorAll(sel));

  // ---------- Пользователи и база устройства ----------
  // Доступ к калькулятору: Андрей (Android), Павел (iPhone), Татьяна (iPhone).
  // Дизайнеры в данных: Андрей, Павел, Татьяна, «Дизайнер 1» и «Дизайнер 2» (см. WS_DESIGNERS).
  // Роли: owner — полный доступ, master — профиль расчёта Татьяны.
  // Раздел «Экономика» — отдельная программа (только Андрей и Павел), здесь его нет.
  const USERS = [
    { id: 'andrey', name: 'Андрей', role: 'owner', profile: 'andrei', pin: '1111', roleLabel: 'владелец · профиль Андрей' },
    { id: 'pavel', name: 'Павел', role: 'owner', profile: 'andrei', pin: '2222', roleLabel: 'полный доступ · профиль Андрей' },
    { id: 'tatiana', name: 'Татьяна', role: 'master', profile: 'tatiana', pin: '3333', roleLabel: 'профиль Татьяна' }
  ];
  const USER_BY_ID = {};
  USERS.forEach(u => { USER_BY_ID[u.id] = u; });
  const DB_KEY = 'renovation_calc_v1';
  const LEGACY_TATIANA_KEY = 'curtaincalc_tatiana_v1';
  const PROFILE_TITLES = { andrei: 'Андрей', tatiana: 'Татьяна' };

  function currentUser() { return db && db.session ? USER_BY_ID[db.session] : null; }
  function engFor(item) {
    const p = (item && item.profile) || (state && state.profile) || (currentUser() && currentUser().profile) || 'andrei';
    return PROFILE_ENGINES[p] || PROFILE_ENGINES.andrei;
  }
  const fixBugs = () => !!(state && state.settings && state.settings.fixExcelBugs);
  function cats() { return engFor().CATEGORIES; }
  function catsFor(profile) { return (PROFILE_ENGINES[profile] || PROFILE_ENGINES.andrei).CATEGORIES; }
  function categoryOrder() { return Object.keys(cats()); }
  function calcFor(item) { const e = engFor(item); return e.calcItem(item, state.tariffs, fixBugs()); }
  function sumFor() { const e = engFor(); return e.computeSummary(state.items, state.tariffs, state.discounts, fixBugs()); }
  function itemDisplayName(item) { return engFor(item).itemDisplayName(item); }
  function isOwner() { const u = currentUser(); return !!(u && u.role === 'owner'); }

  const MAX_ORDER_CAT = 15; // до 15 одинаковых (одной категории) изделий в одном заказе
  function pad2(n) { return (n < 10 ? '0' : '') + n; }
  function todayIso() { const d = new Date(); return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate()); }

  function defaultUserState(profile) {
    const e = PROFILE_ENGINES[profile] || PROFILE_ENGINES.andrei;
    return { profile: profile, items: [], orders: [], discounts: {}, tariffs: clone(e.DEFAULT_TARIFFS), settings: { fixExcelBugs: false }, updatedAt: Date.now() };
  }
  // Заказ хранится в общем списке устройства (db.orders): его видят Андрей и Павел,
  // Татьяна — только заказы, где она дизайнер (или свои создания без назначенного дизайнера).
  function newOrderRecord(profile, createdBy, source) {
    return {
      id: newId(), profile: profile,
      createdBy: createdBy || (currentUser() ? currentUser().id : null),
      source: source || 'manual',
      createdAt: Date.now(), updatedAt: Date.now(),
      visit: { takenAt: 0, doneAt: 0 },
      syncState: 'pending',
      order: defaultOrder(), items: []
    };
  }
  // Размеры/ткань из расчёта подставляем в пустые поля «Заполни», чтобы заказ не зависел от расчета.
  function wsPrefillFromInputs(cat, ws, inputs) {
    if (!ws || !inputs) return ws;
    const str = (v) => (v == null ? '' : String(v).trim());
    if (cat === 'role' || cat === 'uni2' || cat === 'uni2dn') {
      if (!str(ws.width) && str(inputs.width)) ws.width = str(inputs.width);
      if (!str(ws.height) && str(inputs.height)) ws.height = str(inputs.height);
      if (!str(ws.qty) && str(inputs.qty)) ws.qty = str(inputs.qty);
    } else if (cat === 'masks') {
      if (!str(ws.product) && str(inputs.product)) ws.product = maskProductFromCalc(str(inputs.product));
      if (!str(ws.color) && str(inputs.color)) ws.color = str(inputs.color);
    } else if (cat === 'blinds') {
      if (!str(ws.lamella) && str(inputs.lamella)) ws.lamella = str(inputs.lamella);
    }
    return ws;
  }
  // Ширина/высота/количество из полей «Заполни» Роль/Uni2/Uni2 ДН синхронизируются в параметры изделия.
  // Высота синхронизируется всегда: пустая высота в «Заполни» означает «до 180 см».
  function syncInputsFromWs(cat, ws, inputs) {
    if (cat === 'role' || cat === 'uni2' || cat === 'uni2dn') {
      ['width', 'qty'].forEach(k => {
        if (ws && String(ws[k] == null ? '' : ws[k]).trim() !== '') inputs[k] = ws[k];
      });
      if (ws && ws.height != null) inputs.height = String(ws.height);
    }
    return inputs;
  }
  // Обратная синхронизация: параметры изделия (редактор) → поля «Заполни» для Роль/Uni2/Uni2 ДН.
  function syncWsFromInputs(cat, ws, inputs) {
    if (!ws || !inputs) return ws;
    if (cat === 'role' || cat === 'uni2' || cat === 'uni2dn') {
      ['width', 'qty'].forEach(k => {
        if (String(inputs[k] == null ? '' : inputs[k]).trim() !== '') ws[k] = String(inputs[k]);
      });
      ws.height = String(inputs.height == null ? '' : inputs.height);
    }
    return ws;
  }
  function normalizeOrderItem(raw, profile) {
    const e = PROFILE_ENGINES[profile] || PROFILE_ENGINES.andrei;
    if (!raw || !raw.cat || !e.CATEGORIES[raw.cat]) return null;
    const def = e.CATEGORIES[raw.cat];
    const supported = wsCategorySupported(raw.cat);
    const ws = supported ? wsNormalize(raw.cat, raw.ws) : {};
    const inputs = Object.assign({}, def.defaults, clone(raw.inputs || {}));
    if (supported) wsPrefillFromInputs(raw.cat, ws, inputs);
    const rp = raw.order && typeof raw.order === 'object' ? raw.order : {};
    const per = {
      amount: rp.amount != null ? String(rp.amount) : '',
      comment: rp.comment != null ? String(rp.comment) : '',
      naveska: !!rp.naveska
    };
    const rec = raw.economy && typeof raw.economy === 'object' ? raw.economy : {};
    const economy = {
      readyAt: Number(rec.readyAt) || 0,
      readyBy: rec.readyBy != null ? String(rec.readyBy) : '',
      sentAt: Number(rec.sentAt) || 0
    };
    return {
      id: raw.id || newId(), cat: raw.cat, profile: profile,
      createdAt: raw.createdAt || Date.now(), updatedAt: raw.updatedAt || raw.createdAt || Date.now(),
      ws: ws, inputs: inputs, order: per, economy: economy
    };
  }
  function normalizeOrderRecord(raw, profile, createdBy) {
    const base = newOrderRecord(profile, createdBy, raw && raw.source);
    if (!raw || typeof raw !== 'object') return base;
    base.id = raw.id || base.id;
    base.createdBy = raw.createdBy || createdBy || base.createdBy;
    base.source = raw.source || 'manual';
    base.createdAt = raw.createdAt || base.createdAt;
    base.updatedAt = raw.updatedAt || base.createdAt;
    base.visit = {
      takenAt: (raw.visit && Number(raw.visit.takenAt)) || 0,
      doneAt: (raw.visit && Number(raw.visit.doneAt)) || 0
    };
    base.syncState = raw.syncState || 'pending';
    base.deleted = !!raw.deleted;
    base.deletedAt = Number(raw.deletedAt) || 0;
    base.order = normalizeOrder(raw.order || {});
    const rawItems = Array.isArray(raw.items) ? raw.items : [];
    rawItems.forEach(it => {
      if (!raw.order && it && it.order && typeof it.order === 'object') {
        base.order = normalizeOrder(Object.assign({}, base.order, it.order));
      }
      const ni = normalizeOrderItem(it, profile);
      if (ni) base.items.push(ni);
    });
    return base;
  }
  function legacyOrderDataPresent(it) {
    if (!it || typeof it !== 'object') return false;
    const o = normalizeOrder(it.order || {});
    const orderFilled = ['customer', 'designer', 'status', 'date', 'installDate', 'address', 'comment', 'amount', 'prepay', 'rate']
      .some(k => String(o[k] || '').trim() !== '') || !!o.naveska;
    const wsFilled = wsCategorySupported(it.cat) ? wsFilledCount(it.cat, it.ws) > 0 : false;
    return orderFilled || wsFilled;
  }
  function normalizeUserState(raw, profile) {
    const base = defaultUserState(profile);
    const e = PROFILE_ENGINES[profile] || PROFILE_ENGINES.andrei;
    if (!raw || typeof raw !== 'object') return base;
    if (raw.settings && typeof raw.settings === 'object') base.settings.fixExcelBugs = !!raw.settings.fixExcelBugs;
    const hasStoredOrders = Array.isArray(raw.orders);
    if (hasStoredOrders) {
      raw.orders.forEach(o => { base.orders.push(normalizeOrderRecord(o, profile)); });
    }
    if (Array.isArray(raw.items)) {
      const legacyGroups = {};
      raw.items.forEach(it => {
        if (!it || !it.cat || !e.CATEGORIES[it.cat]) return;
        const def = e.CATEGORIES[it.cat];
        const calc = {
          id: it.id || newId(), profile: profile, cat: it.cat,
          inputs: Object.assign({}, def.defaults, it.inputs || {}),
          createdAt: it.createdAt || Date.now(), updatedAt: it.updatedAt || it.createdAt || Date.now(),
          orderId: it.orderId || null, orderItemId: it.orderItemId || null
        };
        base.items.push(calc);
        // Старые данные: «Заполни» и поля заказа лежали в расчётном изделии — переносим их в заказ.
        if (!hasStoredOrders && legacyOrderDataPresent(it)) {
          const o = normalizeOrder(it.order || {});
          const key = [o.address.trim(), o.installDate, o.customer.trim()].join('\u0001');
          if (!legacyGroups[key]) {
            const ord = newOrderRecord(profile);
            ['customer', 'designer', 'status', 'date', 'installDate', 'address', 'prepay', 'rate'].forEach(k => { ord.order[k] = o[k]; });
            ord.createdAt = calc.createdAt; ord.updatedAt = calc.updatedAt;
            legacyGroups[key] = ord;
            base.orders.push(ord);
          }
          const ord = legacyGroups[key];
          const supported = wsCategorySupported(it.cat);
          const ws = supported ? wsNormalize(it.cat, it.ws) : {};
          const inputs = Object.assign({}, def.defaults, clone(it.inputs || {}));
          if (supported) wsPrefillFromInputs(it.cat, ws, inputs);
          const oi = {
            id: newId(), cat: it.cat, profile: profile, createdAt: calc.createdAt, updatedAt: calc.updatedAt,
            ws: ws, inputs: inputs,
            order: { amount: o.amount != null ? String(o.amount) : '', comment: o.comment != null ? String(o.comment) : '', naveska: !!o.naveska }
          };
          ord.items.push(oi);
          ord.updatedAt = Math.max(ord.updatedAt, oi.updatedAt);
          calc.orderId = ord.id; calc.orderItemId = oi.id;
        }
      });
    }
    if (raw.discounts && typeof raw.discounts === 'object') base.discounts = Object.assign({}, raw.discounts);
    if (raw.tariffs && typeof raw.tariffs === 'object') {
      for (const group of Object.keys(base.tariffs)) {
        if (raw.tariffs[group] && typeof raw.tariffs[group] === 'object') {
          for (const key of Object.keys(base.tariffs[group])) {
            if (raw.tariffs[group][key] != null) base.tariffs[group][key] = raw.tariffs[group][key];
          }
        }
      }
    }
    return base;
  }
  function findOrder(orderId) {
    if (!db || !Array.isArray(db.orders)) return null;
    return db.orders.find(o => o.id === orderId && !o.deleted) || null;
  }
  function orderCatCount(order, cat) {
    return (order && order.items ? order.items : []).filter(i => i.cat === cat).length;
  }
  function linkedOrderItem(calcItem) {
    if (!state || !calcItem || !calcItem.orderId || !calcItem.orderItemId) return null;
    const order = findOrder(calcItem.orderId);
    if (!order) return null;
    const oi = order.items.find(x => x.id === calcItem.orderItemId);
    return oi ? { order: order, item: oi } : null;
  }
  // Представление изделия заказа в виде, который понимают расчёт и buildItemSpec.
  function orderItemView(order, item) {
    const profile = item.profile || order.profile || state.profile || 'andrei';
    const e = PROFILE_ENGINES[profile] || PROFILE_ENGINES.andrei;
    const def = e.CATEGORIES[item.cat] || { defaults: {} };
    const inputs = Object.assign({}, def.defaults, clone(item.inputs || {}));
    const supported = wsCategorySupported(item.cat);
    const ws = supported ? wsNormalize(item.cat, item.ws) : {};
    if (supported) syncInputsFromWs(item.cat, ws, inputs);
    const ord = normalizeOrder(order.order);
    const per = item.order || {};
    if (per.amount != null) ord.amount = String(per.amount);
    if (per.comment != null) ord.comment = String(per.comment);
    ord.naveska = !!per.naveska;
    return { id: item.id, profile: profile, cat: item.cat, inputs: inputs, ws: ws, order: ord };
  }
  function buildOrderItemSpec(order, item) { return buildItemSpec(orderItemView(order, item)); }
  let db = null;
  let state = null;

  // ---------- Экономика: данные (расходы, ручные доходы, % сотрудников) ----------
  // Ставки сотрудников по умолчанию — как в книге «ЗП» (Оплата % = 10, Топливо % = 5).
  const ECON_STAFF_KEYS = ['andrei', 'designer1', 'pavel', 'tatiana', 'designer2'];
  const ECON_STAFF_LABELS = { andrei: 'Андрей', designer1: 'Дизайнер 1', pavel: 'Павел', tatiana: 'Татьяна', designer2: 'Дизайнер 2' };
  // Старые ключи ставок в сохранённых данных/синхронизации: читаем их как «Дизайнер 1» / «Дизайнер 2».
  const ECON_STAFF_LEGACY_KEYS = { designer1: 'olga', designer2: 'yana' };
  // Категории и наименования расходов — как в листах «Расходы» / «Расходы детализация» книги «Экономика Renovation.xlsx».
  const ECON_EXP_CATS = {
    'Безналичные': ['ЗП директор', 'ЗП дизайнер', 'Бухгалтер', '1С', 'Шоурум', 'ЖКХ', 'Хоз. нужды'],
    'Наличные': ['Цех', 'Шоурум смены', 'Свет', 'ЖКХ', 'Доп. затраты', 'Хоз. нужды'],
    'Чек': [],
    'Instagram': ['СММ', 'Сьемки'],
    'Реклама': ['Продвижение', 'Реклама TikTok', 'Реклама instagram', 'Реклама контекст'],
    'Маркетинг': ['Маркетинг'],
    'Доп. расходы': ['Развитие', 'Косяки', 'Хоз. нужды'],
    'Транспортные': ['Такси', 'Курьер Минск', 'Москва доставка', 'Татьяна выезды', 'Андрей выезды', 'Андрей топливо']
  };
  const ECON_EXP_CAT_ORDER = ['Безналичные', 'Наличные', 'Чек', 'Instagram', 'Реклама', 'Маркетинг', 'Доп. расходы', 'Транспортные'];
  const ECON_CHECK_TYPES = ['Нал', 'Безнал', 'Карта'];
  // Группы отчёта «Прибыль» (8 категорий, как в формуле D листа «Прибыль» = SUM(H:O)).
  const ECON_PROFIT_CATS = [
    { key: 'postoyannye', label: 'Постоянные безнал', cat: 'Безналичные' },
    { key: 'taxes', label: 'Налоги', cat: '' },
    { key: 'nalichnye', label: 'Наличные расходы на производство', cat: 'Наличные' },
    { key: 'instagram', label: 'На Instagram', cat: 'Instagram' },
    { key: 'reklama', label: 'Реклама', cat: 'Реклама' },
    { key: 'marketing', label: 'Маркетинг', cat: 'Маркетинг' },
    { key: 'dop', label: 'Доп. расходы', cat: 'Доп. расходы' },
    { key: 'transport', label: 'Транспортные расходы', cat: 'Транспортные' }
  ];
  const ECON_ADS = ['Продвижение', 'Реклама TikTok', 'Реклама instagram', 'Реклама контекст'];
  const ECON_PRODUCTS = ['Штора', 'Римская штора', 'Жалюзи', 'Плиссе', 'Uni2', 'Москитка', 'Карнизы', 'Кафе', 'Japan', 'Роль'];
  const ECON_MONTHS_SHORT = ['Янв', 'Фев', 'Мар', 'Апр', 'Май', 'Июн', 'Июл', 'Авг', 'Сен', 'Окт', 'Ноя', 'Дек'];

  function emptyEconStaff() {
    const rates = {};
    ECON_STAFF_KEYS.forEach(k => { rates[k] = { pay: 10, fuel: 5 }; });
    return { rates: rates, updatedAt: 0, syncState: 'synced' };
  }
  function normalizeExpense(raw) {
    if (!raw || typeof raw !== 'object') return null;
    const dateStr = String(raw.date || '').trim();
    const check = String(raw.check || '').trim();
    const category = String(raw.category || '').trim();
    let name = String(raw.name || '').trim();
    if (/^Допю\s+затраты$/i.test(name)) name = 'Доп. затраты';
    return {
      id: String(raw.id || newId()),
      date: /^\d{4}-\d{2}-\d{2}$/.test(dateStr) ? dateStr : '',
      check: ECON_CHECK_TYPES.indexOf(check) >= 0 ? check : '',
      category: category, name: name,
      amount: Math.max(0, Number(raw.amount) || 0),
      comment: String(raw.comment || ''),
      createdAt: Number(raw.createdAt) || Number(raw.updatedAt) || Date.now(),
      updatedAt: Number(raw.updatedAt) || Number(raw.createdAt) || Date.now(),
      syncState: raw.syncState === 'synced' ? 'synced' : 'pending',
      deleted: !!raw.deleted,
      deletedAt: Number(raw.deletedAt) || 0
    };
  }
  function normalizeIncome(raw) {
    if (!raw || typeof raw !== 'object') return null;
    const dateStr = String(raw.date || '').trim();
    return {
      id: String(raw.id || newId()),
      designer: String(raw.designer || '').trim(),
      address: String(raw.address || '').trim(),
      date: /^\d{4}-\d{2}-\d{2}$/.test(dateStr) ? dateStr : '',
      product: String(raw.product || '').trim(),
      amount: Math.max(0, Number(raw.amount) || 0),
      cost: Math.max(0, Number(raw.cost) || 0),
      status: normalizeOrderStatus(raw.status) || 'Договор',
      comment: String(raw.comment || ''),
      createdAt: Number(raw.createdAt) || Number(raw.updatedAt) || Date.now(),
      updatedAt: Number(raw.updatedAt) || Number(raw.createdAt) || Date.now(),
      syncState: raw.syncState === 'synced' ? 'synced' : 'pending',
      deleted: !!raw.deleted,
      deletedAt: Number(raw.deletedAt) || 0
    };
  }
  function normalizeEconStaff(raw) {
    const base = emptyEconStaff();
    if (!raw || typeof raw !== 'object') return base;
    if (raw.rates && typeof raw.rates === 'object') {
      ECON_STAFF_KEYS.forEach(k => {
        const legacyKey = ECON_STAFF_LEGACY_KEYS[k];
        const r = raw.rates[k] != null ? raw.rates[k] : (legacyKey ? raw.rates[legacyKey] : null);
        if (r && typeof r === 'object') {
          if (r.pay != null && Number.isFinite(Number(r.pay))) base.rates[k].pay = Math.max(0, Number(r.pay));
          if (r.fuel != null && Number.isFinite(Number(r.fuel))) base.rates[k].fuel = Math.max(0, Number(r.fuel));
        }
      });
    }
    base.updatedAt = Number(raw.updatedAt) || 0;
    base.syncState = raw.syncState === 'pending' ? 'pending' : 'synced';
    return base;
  }

  function emptyDb() {
    const d = {
      version: 2, session: null, users: {}, orders: [],
      expenses: [], incomes: [], econStaff: emptyEconStaff(),
      sync: { url: '', token: '', lastSyncAt: 0 }
    };
    USERS.forEach(u => { d.users[u.id] = defaultUserState(u.profile); });
    return d;
  }
  function readRawValue(key) {
    let raw = null;
    try {
      const n = window.AndroidBridge;
      if (n && typeof n.loadData === 'function') {
        const d = n.loadData();
        if (d && d.length > 2) raw = d;
      }
    } catch (e) {}
    if (!raw) { try { raw = localStorage.getItem(key); } catch (e) {} }
    return raw;
  }
  function loadDb() {
    let parsed = null;
    const raw = readRawValue(DB_KEY);
    if (raw) { try { parsed = JSON.parse(raw); } catch (e) { parsed = null; } }
    const d = emptyDb();
    if (parsed && typeof parsed === 'object' && parsed.users && typeof parsed.users === 'object') {
      USERS.forEach(u => { d.users[u.id] = normalizeUserState(parsed.users[u.id], u.profile); });
      d.session = parsed.session && USER_BY_ID[parsed.session] ? parsed.session : null;
      if (parsed.sync && typeof parsed.sync === 'object') {
        d.sync.url = String(parsed.sync.url || '');
        d.sync.token = String(parsed.sync.token || '');
        d.sync.lastSyncAt = Number(parsed.sync.lastSyncAt) || 0;
      }
    } else {
      // Перенос данных прежней версии приложения для Татьяны (если они есть на устройстве)
      try {
        const legacyRaw = localStorage.getItem(LEGACY_TATIANA_KEY);
        if (legacyRaw) d.users.tatiana = normalizeUserState(JSON.parse(legacyRaw), 'tatiana');
      } catch (e) {}
    }
    if (parsed && typeof parsed === 'object') {
      if (Array.isArray(parsed.expenses)) d.expenses = parsed.expenses.map(normalizeExpense).filter(Boolean);
      if (Array.isArray(parsed.incomes)) d.incomes = parsed.incomes.map(normalizeIncome).filter(Boolean);
      if (parsed.econStaff) d.econStaff = normalizeEconStaff(parsed.econStaff);
    }
    // Заказы раньше лежали в каждом пользователе отдельно. Теперь это общий список устройства:
    // Андрей и Павел видят все заказы, Татьяна — только свои (фильтр в visibleOrders).
    const seen = {};
    const addOrder = (rawOrder, profile, createdBy) => {
      if (!rawOrder || typeof rawOrder !== 'object') return;
      const prof = profile || rawOrder.profile || (createdBy === 'tatiana' ? 'tatiana' : 'andrei');
      const rec = normalizeOrderRecord(rawOrder, prof, createdBy);
      if (seen[rec.id]) return;
      seen[rec.id] = true;
      d.orders.push(rec);
    };
    if (Array.isArray(parsed && parsed.orders)) {
      parsed.orders.forEach(o => addOrder(o, o && o.profile, o && o.createdBy));
    }
    USERS.forEach(u => {
      const st = d.users[u.id];
      const legacyOrders = Array.isArray(st.orders) ? st.orders : [];
      legacyOrders.forEach(o => addOrder(o, u.profile, u.id));
      st.orders = [];
    });
    return d;
  }
  function saveDb() {
    if (db) db.updatedAt = Date.now();
    const raw = JSON.stringify(db);
    try { localStorage.setItem(DB_KEY, raw); } catch (e) {}
    try {
      const n = window.AndroidBridge;
      if (n && typeof n.saveData === 'function') n.saveData(raw);
    } catch (e) {}
  }
  function saveState() {
    if (state) state.updatedAt = Date.now();
    saveDb();
    scheduleSync();
  }
  // Общий список заказов устройства (включая удалённые «надгробия» для синхронизации).
  function allOrders() { return db && Array.isArray(db.orders) ? db.orders : []; }
  function liveOrders() { return allOrders().filter(o => !o.deleted); }
  // Андрей и Павел видят все заказы всех дизайнеров. Татьяна — только свои:
  // заказы, где она дизайнер, и заказы, которые она сама создала (она «закидывает» их для всех).
  function canSeeOrder(order) {
    const u = currentUser();
    if (!u || !order || order.deleted) return false;
    if (u.role === 'owner') return true;
    if (order.createdBy === u.id) return true;
    const d = String((order.order && order.order.designer) || '').trim();
    return d === u.name;
  }
  function visibleOrders() { return liveOrders().filter(canSeeOrder); }
  function touchOrder(order, now) {
    if (!order) return;
    order.updatedAt = now || Date.now();
    order.syncState = 'pending';
  }
  function profileForDesigner(designer) {
    return String(designer || '').trim() === 'Татьяна' ? 'tatiana' : 'andrei';
  }

  // ---------- Даты ----------
  function parseIsoDate(s) {
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(s == null ? '' : s).trim());
    if (!m) return null;
    const y = +m[1], mo = +m[2], d = +m[3];
    if (mo < 1 || mo > 12 || d < 1 || d > 31) return null;
    return { y: y, m: mo, d: d, iso: m[0] };
  }
  // Дата заказа для календаря: дата монтажа, а если её нет — дата заказа.
  function orderCalendarIso(order) {
    if (!order) return '';
    const f = normalizeOrder(order.order);
    const a = parseIsoDate(f.installDate);
    if (a) return a.iso;
    const b = parseIsoDate(f.date);
    return b ? b.iso : '';
  }
  function formatTs(ts) {
    if (!ts) return '—';
    const d = new Date(Number(ts));
    if (isNaN(d.getTime())) return '—';
    return pad2(d.getDate()) + '.' + pad2(d.getMonth() + 1) + '.' + d.getFullYear() + ' ' + pad2(d.getHours()) + ':' + pad2(d.getMinutes());
  }
  function formatIsoRu(iso) {
    const p = parseIsoDate(iso);
    return p ? (pad2(p.d) + '.' + pad2(p.m) + '.' + p.y) : String(iso || '—');
  }

  // ---------- Ссылка на заказ (данные внутри ссылки/кода, офлайн) ----------
  const LINK_PREFIX = 'REN1:';
  function b64urlEncode(str) {
    return btoa(unescape(encodeURIComponent(str))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }
  function b64urlDecode(str) {
    let s = String(str || '').replace(/-/g, '+').replace(/_/g, '/');
    while (s.length % 4) s += '=';
    const bin = atob(s);
    let enc = '';
    for (let i = 0; i < bin.length; i++) enc += '%' + ('00' + bin.charCodeAt(i).toString(16)).slice(-2);
    return decodeURIComponent(enc);
  }
  function orderToLinkPayload(order) {
    return {
      v: 1,
      id: order.id,
      profile: order.profile || 'andrei',
      createdBy: order.createdBy || null,
      source: order.source || 'link',
      createdAt: order.createdAt || Date.now(),
      updatedAt: order.updatedAt || Date.now(),
      visit: order.visit || { takenAt: 0, doneAt: 0 },
      order: normalizeOrder(order.order),
      items: (order.items || []).map(it => ({
        id: it.id, cat: it.cat, profile: it.profile,
        createdAt: it.createdAt, updatedAt: it.updatedAt,
        ws: it.ws || {}, inputs: it.inputs || {}, order: it.order || {},
        economy: it.economy || {}
      }))
    };
  }
  // Ссылка: в браузере/PWA — адрес страницы с #order=КОД; в APK — renovation://order?d=КОД.
  // Код REN1:… одинаков везде и понимает любая версия приложения.
  function buildOrderLink(order) {
    if (!order) return null;
    const code = LINK_PREFIX + b64urlEncode(JSON.stringify(orderToLinkPayload(order)));
    let link;
    if (window.AndroidBridge && !/^https?:$/.test(location.protocol)) {
      link = 'renovation://order?d=' + encodeURIComponent(code);
    } else {
      link = location.href.split('#')[0] + '#order=' + code;
    }
    return { link: link, code: code };
  }
  function extractLinkCode(text) {
    let s = String(text == null ? '' : text).trim();
    if (!s) return '';
    // Ссылка может быть внутри текста сообщения — ищем параметр order/d или префикс REN1:
    let m = s.match(/(?:[#?&](?:order|d)=)([A-Za-z0-9_\-%.:]+)/i);
    if (m) {
      try { s = decodeURIComponent(m[1]); } catch (e) { s = m[1]; }
    } else {
      m = s.match(/REN1:[A-Za-z0-9_\-]+/);
      if (m) s = m[0];
    }
    s = s.replace(/\s+/g, '');
    if (s.indexOf(LINK_PREFIX) === 0) s = s.slice(LINK_PREFIX.length);
    return s;
  }
  function decodeOrderLink(text) {
    const code = extractLinkCode(text);
    if (!code || code.length < 8) return null;
    try {
      const data = JSON.parse(b64urlDecode(code));
      if (!data || typeof data !== 'object' || !data.id || !data.order || typeof data.order !== 'object') return null;
      return data;
    } catch (e) { return null; }
  }
  function importOrderPayload(data, opts) {
    opts = opts || {};
    if (!data || typeof data !== 'object' || !data.id) return { status: 'invalid' };
    const rec = normalizeOrderRecord(data, data.profile || 'andrei', data.createdBy || null);
    rec.deleted = false; rec.deletedAt = 0;
    rec.source = opts.source || data.source || 'link';
    rec.syncState = 'pending';
    const existing = allOrders().find(o => o.id === rec.id);
    if (existing) {
      if (rec.updatedAt > existing.updatedAt) {
        const idx = db.orders.indexOf(existing);
        // Сохраняем профиль/создателя, если в ссылке они не указаны
        rec.profile = data.profile || existing.profile || rec.profile;
        rec.createdBy = data.createdBy || existing.createdBy || rec.createdBy;
        rec.items.forEach(it => { it.profile = it.profile || rec.profile; });
        if (idx >= 0) db.orders[idx] = rec; else db.orders.push(rec);
        saveState();
        renderAll();
        return { status: 'updated', order: rec };
      }
      return { status: 'exists', order: existing };
    }
    db.orders.push(rec);
    saveState();
    renderAll();
    return { status: 'added', order: rec };
  }
  function importOrderLinkText(text, opts) {
    opts = opts || {};
    const raw = String(text == null ? '' : text).trim();
    if (!raw) return { status: 'empty' };
    const data = decodeOrderLink(raw);
    if (!data) return { status: 'invalid' };
    const res = importOrderPayload(data, opts);
    if (opts.announce !== false) {
      if (res.status === 'added') toast('Заказ добавлен в «Заказы»: ' + orderTitleText(res.order));
      else if (res.status === 'updated') toast('Заказ обновлён из ссылки: ' + orderTitleText(res.order));
      else if (res.status === 'exists') toast('Этот заказ уже есть в «Заказах»');
      else toast('Не удалось распознать ссылку или код заказа');
    }
    return res;
  }
  // ---------- Форма «Ссылка» (как AppSheet «Ссылка Form») ----------
  const LINK_PRODUCTS = ['Штора', 'Римская штора', 'Uni2', 'Плиссе', 'Жалюзи', 'Uni2 ДН', 'Такси', 'Карнизы', 'Маскитка'];
  function genHexId8() {
    let s = '';
    try {
      const buf = new Uint8Array(4);
      (window.crypto || window.msCrypto).getRandomValues(buf);
      for (let i = 0; i < 4; i++) s += ('0' + buf[i].toString(16)).slice(-2);
    } catch (e) {
      s = Math.floor(Math.random() * 0x100000000).toString(16);
      while (s.length < 8) s = '0' + s;
    }
    return s.slice(0, 8);
  }
  function freshLinkForm() {
    return { id: genHexId8(), comment: '', product: '' };
  }
  function canonicalDesigner(raw) {
    const s = String(raw == null ? '' : raw).trim();
    if (!s) return '';
    const low = s.toLowerCase().replace(/ё/g, 'е').replace(/\s+/g, ' ');
    if (low === 'андрей' || low === 'andrey') return 'Андрей';
    if (low === 'павел' || low === 'pavel') return 'Павел';
    if (low === 'татьяна' || low === 'tatiana') return 'Татьяна';
    if (low === 'ольга' || low === 'olga' || low === 'дизайнер 1' || low === 'дизайнер1') return 'Дизайнер 1';
    if (low === 'яна' || low === 'yana' || low === 'дизайнер 2' || low === 'дизайнер2') return 'Дизайнер 2';
    const known = WS_DESIGNERS.find(d => d.toLowerCase() === low);
    return known || s;
  }
  function normalizeLeadPhone(raw) {
    let d = String(raw == null ? '' : raw).replace(/\D/g, '');
    if (!d) return '';
    if (d.indexOf('375') === 0) d = '80' + d.slice(3);
    else if (d.indexOf('80') !== 0) {
      if (d.length === 9 && d.indexOf('29') === 0) d = '80' + d;
      else if (d.indexOf('029') === 0) d = '80' + d.slice(1);
    }
    return d;
  }
  function parseLeadDateTime(raw) {
    const s = String(raw == null ? '' : raw).trim();
    let iso = '';
    const dm = /(\d{1,2})[.\/-](\d{1,2})[.\/-](\d{2,4})/.exec(s);
    if (dm) {
      let y = parseInt(dm[3], 10);
      if (y < 100) y += 2000;
      const d = parseInt(dm[1], 10), m = parseInt(dm[2], 10);
      if (d >= 1 && d <= 31 && m >= 1 && m <= 12) iso = y + '-' + pad2(m) + '-' + pad2(d);
    }
    let timeStart = '', timeEnd = '';
    const tm = /(\d{1,2})[:.](\d{2})/.exec(s.replace(/^\s*\d{1,2}[.\/-]\d{1,2}[.\/-]\d{2,4}/, ''));
    if (tm) {
      const hh = parseInt(tm[1], 10), mm = parseInt(tm[2], 10);
      if (hh >= 0 && hh <= 23 && mm >= 0 && mm <= 59) {
        timeStart = pad2(hh) + ':' + pad2(mm);
        const total = (hh * 60 + mm + 120) % (24 * 60);
        timeEnd = pad2(Math.floor(total / 60)) + ':' + pad2(total % 60);
      }
    }
    return { iso: iso, timeStart: timeStart, timeEnd: timeEnd };
  }
  // Комментарий лида из amoCRM: «Адрес: … / Дата и время замера: … / Имя клиента: … /
  // Тел. клиента: … / Замерщик: … / Комментарий для замерщика: … / Анкета замерщика: …».
  // Адрес может занимать несколько строк. Простой текст без меток считается адресом.
  function parseLeadComment(text) {
    const raw = String(text == null ? '' : text).replace(/\r\n?/g, '\n').trim();
    const out = { address: '', datetime: '', customer: '', phone: '', measurer: '', measurerComment: '', survey: '', structured: false };
    if (!raw) return out;
    const labels = [
      ['address', /^(?:адрес(?:\s+объекта|\s+замера)?)\s*:/i],
      ['datetime', /^(?:дата\s+и\s+время\s+замера|дата\s+замера|дата\s+и\s+время|дата)\s*:/i],
      ['customer', /^(?:имя\s+клиента|клиент|фио|имя)\s*:/i],
      ['phone', /^(?:тел\.?\s*клиента|телефон|тел\.?|контактный\s+телефон)\s*:/i],
      ['measurer', /^(?:замерщик|дизайнер)\s*:/i],
      ['measurerComment', /^(?:комментарий\s+для\s+замерщика|комментарий\s+замерщика|комментарий)\s*:/i],
      ['survey', /^(?:анкета\s+замерщика|анкета|ссылка\s+на\s+анкету)\s*:/i]
    ];
    let cur = null;
    raw.split('\n').forEach(line => {
      const s = line.trim();
      let matchedKey = null, rest = '';
      for (const pair of labels) {
        const m = pair[1].exec(s);
        if (m) { matchedKey = pair[0]; rest = s.slice(m[0].length).trim(); break; }
      }
      if (matchedKey) {
        out.structured = true;
        cur = matchedKey;
        out[cur] = rest;
      } else if (cur) {
        if (s) out[cur] = out[cur] ? out[cur] + '\n' + s : s;
      } else if (s) {
        out.address = out.address ? out.address + '\n' + s : s;
      }
    });
    if (!out.structured) out.address = raw;
    return out;
  }
  function createOrderFromLinkForm() {
    const f = linkForm || (linkForm = freshLinkForm());
    const leadId = String(f.id || '').trim().toLowerCase();
    if (!leadId) { toast('Укажите ID (8 hex-символов)'); return null; }
    if (!/^[0-9a-f]{8}$/.test(leadId)) { toast('ID должен состоять из 8 hex-символов (0–9, a–f)'); return null; }
    const comment = String(f.comment || '').trim();
    if (!comment) { toast('Заполните поле «Комментарий»'); return null; }
    const p = parseLeadComment(comment);
    const dt = parseLeadDateTime(p.datetime);
    const product = String(f.product || '').trim();
    const user = currentUser();
    const designer = canonicalDesigner(p.measurer) || (user ? user.name : '');
    const fields = {
      address: String(p.address || '').trim() || ('Заявка ' + leadId),
      customer: String(p.customer || '').trim(),
      phone: normalizeLeadPhone(p.phone),
      designer: designer,
      status: '',
      date: dt.iso || todayIso(),
      installDate: '',
      timeStart: dt.timeStart,
      timeEnd: dt.timeEnd,
      prepay: '',
      rate: '',
      comment: String(p.measurerComment || (p.structured ? '' : comment)).trim(),
      link: String(p.survey || '').trim(),
      product: product,
      leadId: leadId
    };
    const prof = profileForDesigner(fields.designer);
    const existing = liveOrders().find(o => String(normalizeOrder(o.order).leadId || '').trim().toLowerCase() === leadId);
    let o;
    if (existing) {
      o = existing;
      existing.order = normalizeOrder(Object.assign({}, existing.order, fields));
      if (existing.createdBy == null) existing.createdBy = user ? user.id : null;
      touchOrder(existing, Date.now());
    } else {
      o = addNewOrder({ profile: prof, fields: fields, source: 'link' });
    }
    linkResultId = o.id;
    linkForm = freshLinkForm();
    saveState();
    renderAll();
    toast(existing ? 'Заказ с ID ' + leadId + ' обновлён — ссылка и код готовы' : 'Заказ создан — ссылка и код готовы для amoCRM');
    return o;
  }
  function cancelLinkForm() {
    linkForm = freshLinkForm();
    linkResultId = null;
    renderAll();
  }
  function shareOrderLink(order) {
    if (!order) return;
    const l = buildOrderLink(order);
    if (!l) return;
    shareAnyText('Заказ «' + orderTitleText(order) + '» — Renovation\n' + l.link + '\n\nКод заказа (если ссылка не открывается):\n' + l.code, 'Заказ — Renovation');
  }

  // ---------- Экономика (только Андрей и Павел) ----------
  function economyItems(order) {
    return (order && order.items ? order.items : []).filter(it => it.economy && Number(it.economy.readyAt) > 0);
  }
  function economyStats() {
    const st = { readyCount: 0, readySum: 0, sentCount: 0, sentSum: 0, allCount: 0, allSum: 0 };
    liveOrders().forEach(o => {
      economyItems(o).forEach(it => {
        const sum = N((it.order || {}).amount);
        st.allCount++; st.allSum += sum;
        if (Number(it.economy.sentAt) > 0) { st.sentCount++; st.sentSum += sum; }
        else { st.readyCount++; st.readySum += sum; }
      });
    });
    return st;
  }
  function buildEconomyText() {
    const st = economyStats();
    const lines = ['Экономика — Renovation', 'Выгрузка: ' + formatTs(Date.now()), ''];
    lines.push('Готовы к передаче: ' + st.readyCount + ' на сумму ' + fmtMoney(st.readySum));
    lines.push('Передано: ' + st.sentCount + ' на сумму ' + fmtMoney(st.sentSum));
    lines.push('Всего в экономике: ' + st.allCount + ' на сумму ' + fmtMoney(st.allSum));
    const orders = liveOrders().filter(o => economyItems(o).length).sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0));
    orders.forEach(o => {
      const f = normalizeOrder(o.order);
      const its = economyItems(o);
      lines.push('');
      lines.push('Заказ: ' + (String(f.address || '').trim() || 'без адреса') +
        (f.customer ? ' · клиент: ' + f.customer : '') +
        (f.designer ? ' · дизайнер: ' + f.designer : '') +
        (f.status ? ' · статус: ' + f.status : ''));
      const when = orderCalendarIso(o);
      if (when) lines.push('Дата: ' + formatIsoRu(when));
      its.forEach((it, idx) => {
        const per = it.order || {};
        const view = orderItemView(o, it);
        const amount = String(per.amount == null ? '' : per.amount).trim();
        lines.push('  ' + (idx + 1) + '. ' + itemDisplayName(view) + ' — ' + (amount !== '' ? fmtMoney(N(amount)) : 'сумма не указана') +
          ' · «Заполни»: ' + formatTs(it.economy.readyAt) +
          (it.economy.sentAt ? ' · передано: ' + formatTs(it.economy.sentAt) : ' · ждёт передачи') +
          (String(per.comment || '').trim() ? ' · комментарий: ' + String(per.comment).trim() : ''));
      });
    });
    return lines.join('\n');
  }

  // ---------- Синхронизация (Google-таблица + Apps Script Web App) ----------
  function pendingSyncCount() {
    let n = allOrders().filter(o => o.syncState !== 'synced').length;
    n += (db.expenses || []).filter(r => r.syncState !== 'synced').length;
    n += (db.incomes || []).filter(r => r.syncState !== 'synced').length;
    if (db.econStaff && db.econStaff.syncState !== 'synced') n++;
    return n;
  }
  function syncStatusText() {
    if (!db || !db.sync || !String(db.sync.url || '').trim()) {
      return 'Синхронизация не настроена — заказы передаются ссылкой или кодом.';
    }
    if (syncBusy) return 'Синхронизация…';
    if (syncStatus) return syncStatus;
    let s = db.sync.lastSyncAt ? 'Последняя синхронизация: ' + formatTs(db.sync.lastSyncAt) + '.' : 'Ещё не синхронизировано.';
    const p = pendingSyncCount();
    s += p ? ' Ждут отправки: ' + p + '.' : ' Все изменения отправлены.';
    return s;
  }
  function scheduleSync(delay) {
    if (!db || !db.sync || !String(db.sync.url || '').trim()) return;
    clearTimeout(syncTimer);
    syncTimer = setTimeout(() => {
      syncTimer = null;
      if (db && db.sync && String(db.sync.url || '').trim()) syncNow({ silent: true });
    }, delay || 1500);
  }
  function mergeRemoteOrders(remoteList, sentSnapshot) {
    let changed = false;
    const snapshot = sentSnapshot || {};
    (remoteList || []).forEach(raw => {
      if (!raw || typeof raw !== 'object' || !raw.id) return;
      const incoming = normalizeOrderRecord(raw, raw.profile || 'andrei', raw.createdBy || null);
      const local = allOrders().find(o => o.id === incoming.id);
      const sentAt = snapshot[incoming.id];
      if (!local) {
        incoming.syncState = 'synced';
        db.orders.push(incoming);
        changed = true;
        return;
      }
      const sentThis = sentAt !== undefined && local.syncState !== 'synced';
      const changedAfterSend = sentThis && local.updatedAt > sentAt;
      if (changedAfterSend) return; // локальная правка новее отправленной — не затираем
      if (incoming.updatedAt > local.updatedAt) {
        incoming.syncState = 'synced';
        const idx = db.orders.indexOf(local);
        if (idx >= 0) db.orders[idx] = incoming; else db.orders.push(incoming);
        changed = true;
      } else if (local.syncState !== 'synced' && sentThis && incoming.updatedAt >= sentAt) {
        local.syncState = 'synced';
        changed = true;
      } else if (local.syncState !== 'synced' && !sentThis) {
        // Локальный заказ не входил в отправленный пакет (появился во время запроса) — оставляем в очереди
      }
    });
    return changed;
  }
  // Слияние записей экономики (расходы, ручные доходы): то же правило last-write-wins по updatedAt.
  function mergeRemoteCollection(listName, remoteList, sentSnapshot, normalize) {
    let changed = false;
    const arr = Array.isArray(db[listName]) ? db[listName] : [];
    if (!Array.isArray(db[listName])) db[listName] = arr;
    const snapshot = sentSnapshot || {};
    (remoteList || []).forEach(raw => {
      const incoming = normalize(raw);
      if (!incoming) return;
      const local = arr.find(x => x.id === incoming.id);
      const sentAt = snapshot[incoming.id];
      if (!local) {
        incoming.syncState = 'synced';
        arr.push(incoming);
        changed = true;
        return;
      }
      const sentThis = sentAt !== undefined && local.syncState !== 'synced';
      const changedAfterSend = sentThis && local.updatedAt > sentAt;
      if (changedAfterSend) return;
      if (incoming.updatedAt > local.updatedAt) {
        incoming.syncState = 'synced';
        const idx = arr.indexOf(local);
        if (idx >= 0) arr[idx] = incoming; else arr.push(incoming);
        changed = true;
      } else if (local.syncState !== 'synced' && sentThis && incoming.updatedAt >= sentAt) {
        local.syncState = 'synced';
        changed = true;
      }
    });
    return changed;
  }
  function mergeRemoteStaff(remoteStaff, sentUpdatedAt) {
    const st = db.econStaff;
    if (!st || !remoteStaff || typeof remoteStaff !== 'object') return false;
    const rU = Number(remoteStaff.updatedAt) || 0;
    if (rU <= 0) return false;
    const changedLocally = st.syncState !== 'synced' && sentUpdatedAt !== undefined && st.updatedAt > sentUpdatedAt;
    if (!changedLocally && rU > st.updatedAt) {
      db.econStaff = normalizeEconStaff({ rates: remoteStaff.rates, updatedAt: rU, syncState: 'synced' });
      return true;
    }
    if (!changedLocally && st.syncState !== 'synced' && sentUpdatedAt !== undefined && st.updatedAt <= sentUpdatedAt && rU >= sentUpdatedAt) {
      st.syncState = 'synced';
      return true;
    }
    return false;
  }
  function syncNow(opts) {
    opts = opts || {};
    if (!db) return;
    const url = String(db.sync.url || '').trim();
    const token = String(db.sync.token || '').trim();
    if (!url) { if (!opts.silent) toast('Укажите адрес синхронизации'); return; }
    if (syncBusy) return;
    syncBusy = true;
    syncStatus = '';
    const updateUi = () => {
      const el = $('#syncStatus');
      if (el) el.textContent = syncStatusText();
    };
    updateUi();
    const snapshot = {};
    const outgoing = allOrders().map(o => {
      snapshot[o.id] = o.updatedAt;
      return clone(o);
    });
    const snapshotExp = {};
    const outgoingExp = (db.expenses || []).map(r => { snapshotExp[r.id] = r.updatedAt; return clone(r); });
    const snapshotInc = {};
    const outgoingInc = (db.incomes || []).map(r => { snapshotInc[r.id] = r.updatedAt; return clone(r); });
    const snapshotStaff = db.econStaff && db.econStaff.syncState !== 'synced' ? db.econStaff.updatedAt : undefined;
    const outgoingStaff = db.econStaff && Number(db.econStaff.updatedAt) > 0
      ? { id: 'staff', updatedAt: db.econStaff.updatedAt, rates: clone(db.econStaff.rates) } : null;
    let finished = false;
    const finish = (ok, resp, statusCode) => {
      if (finished) return;
      finished = true;
      syncBusy = false;
      if (ok && resp && resp.ok) {
        mergeRemoteOrders(resp.orders || [], snapshot);
        mergeRemoteCollection('expenses', resp.expenses || [], snapshotExp, normalizeExpense);
        mergeRemoteCollection('incomes', resp.incomes || [], snapshotInc, normalizeIncome);
        mergeRemoteStaff(resp.staff || null, snapshotStaff);
        db.sync.lastSyncAt = Number(resp.serverTime) || Date.now();
        syncStatus = 'Синхронизировано: ' + formatTs(db.sync.lastSyncAt) + (pendingSyncCount() ? ' · ждут отправки: ' + pendingSyncCount() : '');
        saveDb();
        renderAll();
        if (!opts.silent) toast('Синхронизация завершена');
      } else {
        const err = resp && resp.error ? resp.error : (statusCode ? 'код ' + statusCode : 'нет связи');
        syncStatus = 'Не удалось синхронизировать (' + err + '). Изменения останутся в очереди и отправятся при связи.';
        if (state && tab === 'link') renderAll();
        if (!opts.silent) toast('Синхронизация не выполнена: ' + err);
      }
    };
    try {
      const xhr = new XMLHttpRequest();
      xhr.open('POST', url, true);
      xhr.setRequestHeader('Content-Type', 'text/plain;charset=utf-8');
      xhr.timeout = 25000;
      xhr.onreadystatechange = function () {
        if (xhr.readyState !== 4) return;
        let resp = null;
        try { resp = JSON.parse(xhr.responseText || 'null'); } catch (e) { resp = null; }
        const statusOk = xhr.status >= 200 && xhr.status < 300;
        if (statusOk && resp && resp.ok) finish(true, resp, xhr.status);
        else finish(false, resp, xhr.status);
      };
      xhr.onerror = function () { finish(false, null, 0); };
      xhr.ontimeout = function () { finish(false, null, 0); };
      xhr.send(JSON.stringify({ token: token, orders: outgoing, expenses: outgoingExp, incomes: outgoingInc, staff: outgoingStaff, clientTime: Date.now() }));
    } catch (e) {
      finish(false, { error: String(e && e.message || e) }, 0);
    }
  }

  // ---------- UI-состояние ----------
  let tab = 'summary';
  let working = null; // редактируемое изделие (расчета или заказа)
  let wsWorking = null; // { orderRecord, item, ws, order } в форме «Заполни»
  let specWorking = null; // { orderRecord, item, view, order, spec } в окне «Спецификация»
  let orderWorking = null; // открытый заказ
  let pickWorking = null; // { calcId, kind: 'ws' | 'spec' } выбор заказа для изделия из расчета
  let sheetOrderId = null; // не null — шторка категорий открыта для добавления изделия в заказ
  let loginUser = null;
  let confirmCallback = null;
  let toastTimer = null;
  // «Ссылка», «Календарь», «Экономика», синхронизация
  let linkForm = freshLinkForm();
  let linkResultId = null;
  let linkImportText = '';
  let pendingLinkData = null;
  let calCursor = null; // { y, m } — месяц календаря (m: 1..12)
  let calSelected = null; // выбранный день 'YYYY-MM-DD'
  let economyFilter = 'ready';
  let econTab = 'dashboard'; // 'dashboard' | 'YYYY-MM' — выбранный месяц «Экономики» (2026–2030; вне периода — пустой)
  let econNavYear = 2026; // последний выбранный год в списке «Год» над месячными страницами
  let econNavMonth = 6; // последний выбранный месяц (1..12) для списка «Месяц»
  let econSection = 'dashboard'; // раздел: dashboard | incomes | expenses | profit | staff | statuses | stats | employees
  let econEmpMonth = 'all'; // месяц в разделе «Экономика сотрудники»: 'all' | 'YYYY-MM'
  let econEditExpenseId = null; // редактируемая запись расхода (ручной ввод)
  let econEditIncomeId = null; // редактируемая запись ручного дохода
  let econExpFormCat = ''; // выбранная категория в форме расхода (для списка наименований)
  let econChartPeriod = 'all'; // период графиков на дашборде: 'all' (июнь 2026 — декабрь 2027) | 'YYYY-MM'
  let syncBusy = false;
  let syncStatus = '';
  let syncTimer = null;

  function toast(msg) {
    const el = $('#toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2400);
  }

  // ---------- Вход / выход ----------
  function renderLogin() {
    $('#loginLogo').innerHTML = brandSvg();
    $('#loginUsers').innerHTML = USERS.map(u =>
      '<button class="login-user" data-login-user="' + u.id + '">' +
        '<span><span class="login-user-name">' + esc(u.name) + '</span><span class="login-user-role" style="display:block">' + esc(u.roleLabel) + '</span></span>' +
        icon('chevron') +
      '</button>'
    ).join('');
    loginUser = null;
    $('#loginPinWrap').hidden = true;
    $('#loginUsers').hidden = false;
    $('#loginPinInput').value = '';
    $('#loginError').textContent = '';
  }
  function showLogin() {
    renderLogin();
    updateLoginLinkNote();
    $('#loginScreen').classList.add('open');
    $('#loginScreen').setAttribute('aria-hidden', 'false');
    $('#app').style.visibility = 'hidden';
  }
  function hideLogin() {
    $('#loginScreen').classList.remove('open');
    $('#loginScreen').setAttribute('aria-hidden', 'true');
    $('#app').style.visibility = 'visible';
  }
  function chooseLoginUser(id) {
    const u = USER_BY_ID[id];
    if (!u) return;
    loginUser = u;
    $('#loginUsers').hidden = true;
    $('#loginPinWrap').hidden = false;
    $('#loginPinTitle').textContent = 'PIN для ' + u.name + ' (' + u.roleLabel + ')';
    $('#loginPinInput').value = '';
    $('#loginError').textContent = '';
    try { $('#loginPinInput').focus(); } catch (e) {}
  }
  function submitPin() {
    if (!loginUser) return;
    const val = String($('#loginPinInput').value || '').trim();
    if (val !== loginUser.pin) {
      $('#loginError').textContent = 'Неверный PIN. Попробуйте ещё раз.';
      $('#loginPinInput').value = '';
      return;
    }
    db.session = loginUser.id;
    state = db.users[loginUser.id];
    saveDb();
    hideLogin();
    tab = 'summary';
    renderAll();
    afterLogin();
  }
  function logout() {
    db.session = null;
    state = null;
    saveDb();
    tab = 'summary';
    linkResultId = null;
    linkForm = freshLinkForm();
    econTab = 'dashboard';
    econNavYear = 2026;
    econNavMonth = 6;
    economyFilter = 'ready';
    econSection = 'dashboard';
    econEmpMonth = 'all';
    econEditExpenseId = null;
    econEditIncomeId = null;
    econExpFormCat = '';
    closeAllOverlays();
    showLogin();
  }
  function closeAllOverlays() {
    closeConfirm();
    closePickSheet();
    closeSpecView();
    closeWsEditor();
    closeEditor();
    closeSheet();
    closeOrderView();
    closeTariffs();
  }

  // Входящая ссылка/код заказа: из адресной строки (#order=…), renovation://… или окна входа.
  function updateLoginLinkNote() {
    const el = $('#loginLinkNote');
    if (!el) return;
    if (!pendingLinkData) { el.hidden = true; el.textContent = ''; return; }
    const f = normalizeOrder(pendingLinkData.order || {});
    el.hidden = false;
    el.textContent = 'Входящая ссылка на заказ: ' + (String(f.address || '').trim() || 'без адреса') +
      (pendingLinkData.items && pendingLinkData.items.length ? ' · изделий: ' + pendingLinkData.items.length : '') +
      '. Войдите — заказ добавится в «Заказы».';
  }
  function handleIncomingLink(text, opts) {
    opts = opts || {};
    const data = decodeOrderLink(text);
    if (!data) {
      if (!opts.silent) toast('Ссылка или код заказа не распознаны');
      return { status: 'invalid' };
    }
    if (!state) {
      pendingLinkData = data;
      updateLoginLinkNote();
      if (!opts.silent) toast('Войдите — заказ из ссылки добавится в «Заказы»');
      return { status: 'pending' };
    }
    const res = importOrderPayload(data, { source: 'link' });
    if (res.status === 'added') toast('Заказ добавлен в «Заказы»: ' + orderTitleText(res.order));
    else if (res.status === 'updated') toast('Заказ обновлён из ссылки: ' + orderTitleText(res.order));
    else if (res.status === 'exists') toast('Этот заказ уже есть в «Заказах»');
    else toast('Не удалось добавить заказ из ссылки');
    if (res.order && (res.status === 'added' || res.status === 'updated' || res.status === 'exists')) {
      if (tab !== 'orders') switchTab('orders'); else renderAll();
    }
    return res;
  }
  function readLocationOrderLink() {
    const href = String(location.href || '');
    if (!/[#?&](?:order|d)=/i.test(href)) return '';
    return href;
  }
  // Убирает ссылку на заказ из адресной строки (и #order=, и ?order=/?d=), чтобы не импортировать её повторно.
  function clearOrderLinkFromUrl() {
    try {
      if (history && history.replaceState) {
        let search = String(location.search || '');
        if (/[?&](?:order|d)=/i.test(search)) {
          const rest = search.replace(/^\?/, '').split('&').filter(p => !/^(?:order|d)=/i.test(p));
          search = rest.length ? '?' + rest.join('&') : '';
        }
        history.replaceState(null, '', location.pathname + search);
      } else {
        location.hash = '';
      }
    } catch (e) {}
  }
  function afterLogin() {
    if (!state) return;
    applyRoleVisibility();
    // Входящая ссылка, отложенная до входа
    if (pendingLinkData) {
      const data = pendingLinkData;
      pendingLinkData = null;
      const res = importOrderPayload(data, { source: 'link' });
      if (res.status === 'added') { tab = 'orders'; toast('Заказ из ссылки добавлен в «Заказы»'); }
      else if (res.status === 'updated') { tab = 'orders'; toast('Заказ из ссылки обновлён'); }
      else if (res.status === 'exists') toast('Заказ из ссылки уже есть в «Заказах»');
    }
    // Ссылка в адресной строке (PWA/браузер)
    const locLink = readLocationOrderLink();
    if (locLink) {
      const data = decodeOrderLink(locLink);
      if (data) {
        if (data.id) {
          const res = importOrderPayload(data, { source: 'link' });
          if (res.status === 'added' || res.status === 'updated') {
            tab = 'orders';
            toast(res.status === 'added' ? 'Заказ из ссылки добавлен в «Заказы»' : 'Заказ из ссылки обновлён');
          }
        }
      }
      clearOrderLinkFromUrl();
    }
    renderChrome();
    renderTab();
    if (db && db.sync && String(db.sync.url || '').trim()) scheduleSync(600);
  }
  function applyRoleVisibility() {
    const owner = isOwner();
    const navEco = $('#navEconomy');
    if (navEco) navEco.hidden = !owner;
    if (!owner && tab === 'economy') tab = 'summary';
    if (!state) return;
  }

  // ---------- Подтверждение ----------
  function showConfirm(opts) {
    $('#confirmTitle').textContent = opts.title || '';
    $('#confirmText').textContent = opts.text || '';
    $('#confirmOk').textContent = opts.okLabel || 'Удалить';
    $('#confirmOk').className = 'btn ' + (opts.okClass || 'danger');
    confirmCallback = opts.onOk || null;
    $('#confirmBackdrop').classList.add('open');
  }
  function closeConfirm() {
    const el = $('#confirmBackdrop');
    if (el) el.classList.remove('open');
    confirmCallback = null;
  }

  // ---------- Шапка ----------
  function renderHeader() {
    if (!state) return;
    const sum = sumFor();
    const u = currentUser();
    const sub = $('#headerSub'), hero = $('#headerHero'), shareBtn = $('#btnShare');
    const pTitle = PROFILE_TITLES[state.profile] || 'Андрей';
    $('#btnUser').innerHTML = icon('user') + '<span>' + esc(u ? u.name : '') + '</span>';
    shareBtn.setAttribute('aria-label', 'Поделиться расчетом');
    if (tab === 'summary') {
      sub.textContent = (u ? u.name : '') + ' · профиль ' + pTitle + ' · расчет';
      shareBtn.classList.toggle('off', state.items.length === 0);
      if (!state.items.length) {
        hero.innerHTML = '<div class="hero-sub">Добавьте изделия — приложение посчитает стоимость по формулам профиля «' + esc(pTitle) + '».</div>';
      } else {
        const count = state.items.length;
        let chips = '<span class="hero-chip">' + count + ' ' + plural(count, ['изделие', 'изделия', 'изделий']) + '</span>';
        if (sum.totalDiscountAmount > 0.004) {
          chips += '<span class="hero-chip accent">скидка ' + fmtMoney(sum.totalDiscountAmount) + '</span><span class="hero-chip">без скидки ' + fmtMoney(sum.totalRaw) + '</span>';
        }
        hero.innerHTML = '<div class="hero-label">Итого по расчету</div>' +
          '<div class="hero-total">' + fmtMoney(sum.totalDisc) + '</div>' +
          '<div class="hero-meta">' + chips + '</div>';
      }
    } else if (tab === 'items') {
      sub.textContent = (u ? u.name : '') + ' · калькулятор · расчет';
      shareBtn.classList.toggle('off', state.items.length === 0);
      if (state.items.length) {
        hero.innerHTML = '<div class="hero-sub">Изделий в расчете: <b>' + state.items.length + '</b> · сумма: <b>' + fmtMoney(sum.totalDisc) + '</b><br>«Заполни» и спецификации сохраняются в заказах и не зависят от расчета.</div>';
      } else {
        hero.innerHTML = '<div class="hero-sub">Список расчётных изделий появится здесь после добавления. «Заполни» и спецификации хранятся в разделе «Заказы».</div>';
      }
    } else if (tab === 'orders') {
      const orders = visibleOrders();
      const itemsCount = orders.reduce((n, o) => n + (o.items ? o.items.length : 0), 0);
      sub.textContent = (u ? u.name : '') + ' · заказы';
      shareBtn.classList.add('off');
      if (orders.length) {
        hero.innerHTML = '<div class="hero-sub">Заказов: <b>' + orders.length + '</b> · изделий в заказах: <b>' + itemsCount + '</b><br>Один заказ — один адрес. «Заполни» и спецификации хранятся в заказах и не зависят от расчета.</div>';
      } else {
        hero.innerHTML = '<div class="hero-sub">Заказы не зависят от расчета: один заказ — один адрес, внутри — разные изделия (до 15 одинаковых с разными размерами и тканями) со своими «Заполни» и спецификацией.</div>';
      }
    } else if (tab === 'link') {
      sub.textContent = (u ? u.name : '') + ' · ссылка на заказ';
      shareBtn.classList.add('off');
      hero.innerHTML = '<div class="hero-sub">Заказ можно передать ссылкой или кодом: все данные внутри, интернет и сервер не нужны. Получатель открывает ссылку или вставляет код в раздел «Ссылка» → «Импорт» — заказ появляется в «Заказах».</div>';
    } else if (tab === 'calendar') {
      const cur = calCurrent();
      const monthCount = liveOrders().filter(canSeeOrder).filter(o => {
        const p = parseIsoDate(orderCalendarIso(o));
        return p && p.y === cur.y && p.m === cur.m;
      }).length;
      sub.textContent = (u ? u.name : '') + ' · календарь монтажей';
      shareBtn.classList.add('off');
      hero.innerHTML = '<div class="hero-sub">' + esc(CAL_MONTHS[cur.m - 1]) + ' ' + cur.y + ': заказов <b>' + monthCount + '</b>. День заказа в календаре — дата монтажа, а если она не указана — дата заказа.</div>';
    } else if (tab === 'economy') {
      const st = economyStats();
      sub.textContent = (u ? u.name : '') + ' · экономика';
      shareBtn.classList.add('off');
      hero.innerHTML = '<div class="hero-sub">Готовы к передаче: <b>' + st.readyCount + '</b> на сумму <b>' + fmtMoney(st.readySum) + '</b><br>Передано: <b>' + st.sentCount + '</b> на сумму <b>' + fmtMoney(st.sentSum) + '</b>. Сюда попадают изделия, по которым сохранено «Заполни».</div>';
    } else {
      sub.textContent = (u ? u.name : '') + ' · профиль ' + pTitle + ' · расчет';
      shareBtn.classList.toggle('off', !state.items.length);
      if (!state.items.length) {
        hero.innerHTML = '<div class="hero-sub">Добавьте изделия — приложение посчитает стоимость по формулам профиля «' + esc(pTitle) + '».</div>';
      } else {
        const count = state.items.length;
        let chips = '<span class="hero-chip">' + count + ' ' + plural(count, ['изделие', 'изделия', 'изделий']) + '</span>';
        if (sum.totalDiscountAmount > 0.004) {
          chips += '<span class="hero-chip accent">скидка ' + fmtMoney(sum.totalDiscountAmount) + '</span><span class="hero-chip">без скидки ' + fmtMoney(sum.totalRaw) + '</span>';
        }
        hero.innerHTML = '<div class="hero-label">Итого по расчету</div>' +
          '<div class="hero-total">' + fmtMoney(sum.totalDisc) + '</div>' +
          '<div class="hero-meta">' + chips + '</div>';
      }
    }
  }

  // ---------- Расчет ----------
  function summaryCounts() {
    const counts = {};
    state.items.forEach(it => { counts[it.cat] = (counts[it.cat] || 0) + 1; });
    return counts;
  }
  function renderSummaryTab() {
    const sum = sumFor();
    const u = currentUser();
    if (!state.items.length) {
      return '<div class="tab-page"><div class="empty">' +
        '<div class="empty-art">' + emptyArt() + '</div>' +
        '<div class="empty-title">Расчет пока пуст</div>' +
        '<div class="empty-text">Добавьте изделие — стоимость посчитается автоматически по формулам профиля «' + esc(PROFILE_TITLES[state.profile] || 'Андрей') + '». Расчет — это только расчёт: его можно очистить, а заказы, «Заполни» и спецификации сохранятся в разделе «Заказы».</div>' +
        '<button class="btn accent block" data-action="add">' + icon('plus') + ' Добавить изделие</button>' +
        '<button class="btn outline block" data-action="open-tariffs" style="margin-top:10px">' + icon('tariffs') + ' Тарифы профиля «' + esc(PROFILE_TITLES[state.profile] || 'Андрей') + '»</button>' +
        '</div></div>';
    }
    const counts = summaryCounts();
    const defs = cats();
    const rowsHtml = sum.rows.map(r => {
      if (r.derived) {
        return '<div class="sum-row derived">' +
          '<div class="sum-main"><div class="sum-title-wrap"><span class="sum-title">' + esc(r.title) + '</span></div>' +
          '<span class="sum-final" data-final="' + r.id + '">' + fmtMoney(r.discounted) + '</span></div></div>';
      }
      let countTxt = '';
      const c = counts[r.cat || r.id];
      if (c) countTxt = c + ' ' + plural(c, ['изделие', 'изделия', 'изделий']);
      else if (r.id === 'romanAcc' && counts.roman) countTxt = counts.roman + ' ' + plural(counts.roman, ['изделие', 'изделия', 'изделий']);
      else if (r.id === 'curtainAcc' && counts.curtains) countTxt = counts.curtains + ' ' + plural(counts.curtains, ['изделие', 'изделия', 'изделий']);
      const discVal = r.discount == null ? '' : r.discount;
      const isTotal = r.kind === 'total';
      return '<div class="sum-row' + (isTotal ? ' total' : '') + '" data-row="' + r.id + '">' +
        '<div class="sum-main"><div class="sum-title-wrap"><span class="sum-title">' + esc(r.title) + '</span><span class="sum-count">' + countTxt + '</span></div>' +
        '<span class="sum-value" data-subtotal="' + r.id + '">' + fmtMoney(r.subtotal) + '</span></div>' +
        '<div class="sum-row-note" data-row-note="' + r.id + '">' + esc(r.note || '') + '</div>' +
        '<div class="sum-disc">' +
          '<label class="disc-label">Скидка <span class="disc-wrap"><input class="disc-input" type="text" inputmode="decimal" autocomplete="off" data-disc="' + r.id + '" value="' + esc(discVal) + '" placeholder="0" aria-label="Скидка на категорию ' + esc(r.title) + ', %"><span class="disc-suffix">%</span></span></label>' +
          '<span class="sum-final' + (r.discounted <= 0.004 ? ' zero' : '') + '" data-final="' + r.id + '">' + fmtMoney(r.discounted) + '</span>' +
        '</div>' +
      '</div>';
    }).join('');
    return '<div class="tab-page">' +
      '<div class="section-card">' +
        '<div class="card-head"><div><div class="card-title">Расчет по категориям</div><div class="card-sub">Скидку можно указать для каждой категории</div></div></div>' +
        '<div class="sum-list" id="sumList">' + rowsHtml + '</div>' +
      '</div>' +
      '<div class="summary-total-note" id="summaryTotalNote">' + summaryNoteHtml(sum) + '</div>' +
      '<div class="summary-actions">' +
        '<button class="btn primary wide" data-action="share">' + icon('share') + ' Поделиться расчетом</button>' +
        '<button class="btn outline" data-action="add">' + icon('plus') + ' Добавить изделие</button>' +
        '<button class="btn outline" data-action="open-tariffs">' + icon('tariffs') + ' Тарифы профиля «' + esc(PROFILE_TITLES[state.profile] || 'Андрей') + '»</button>' +
        '<button class="btn text-danger" data-action="clear">' + icon('trash') + ' Очистить расчет</button>' +
      '</div>' +
    '</div>';
  }
  function summaryNoteHtml(sum) {
    const parts = [];
    if (sum.totalDiscountAmount > 0.004) {
      parts.push('<span>Сумма без скидки: ' + fmtMoney(sum.totalRaw) + '</span><b>Скидка: −' + fmtMoney(sum.totalDiscountAmount) + '</b>');
    } else {
      parts.push('<span>Скидка не применена</span>');
    }
    if (state.profile === 'tatiana' && !fixBugs() && sum.rows.some(r => r.kind !== 'derived' && r.kind !== 'total' && r.discount && N(r.discount) > 0)) {
      parts.push('<span>Скидки категорий не входят в общий итог — так в формуле таблицы (B4+B7+B8+B10+B9)</span>');
    }
    parts.push('<span>Позиций: ' + state.items.length + '</span>');
    return parts.join('');
  }
  function updateSummaryNumbers() {
    const sum = sumFor();
    sum.rows.forEach(r => {
      const el = document.querySelector('[data-final="' + r.id + '"]');
      if (el) {
        el.textContent = fmtMoney(r.discounted);
        if (!r.derived && el.classList.contains('sum-final')) el.classList.toggle('zero', r.discounted <= 0.004);
      }
      const subEl = document.querySelector('[data-subtotal="' + r.id + '"]');
      if (subEl) subEl.textContent = fmtMoney(r.subtotal);
    });
    const totalRow = sum.rows.find(r => r.id === 'total');
    const totalRowNote = document.querySelector('[data-row-note="total"]');
    if (totalRowNote) totalRowNote.textContent = totalRow ? (totalRow.note || '') : '';
    const note = $('#summaryTotalNote');
    if (note) note.innerHTML = summaryNoteHtml(sum);
    renderHeader();
  }

  // ---------- Калькулятор (изделия расчета) ----------
  // «Свободная форма»: сумма договора (или цена × количество) и себестоимость для «Экономики».
  function freeInputsAmount(inputs) {
    const v = inputs || {};
    if (String(v.amount == null ? '' : v.amount).trim() !== '' && N(v.amount) > 0) return N(v.amount);
    return N(v.price) * N(v.qty);
  }
  function freeOrderAmountText(inputs) {
    const a = freeInputsAmount(inputs);
    return a > 0 ? String(Math.round(a * 100) / 100) : '';
  }
  function orderItemCost(view) {
    if (view && view.cat === 'free') return Math.max(0, N((view.inputs || {}).cost));
    return calcFor(view).total;
  }
  function orderItemContractAmount(item, view) {
    const per = (item && item.order) || {};
    const raw = String(per.amount == null ? '' : per.amount).trim();
    if (raw !== '') return N(raw);
    if (item && item.cat === 'free') return freeInputsAmount((view && view.inputs) || item.inputs);
    return 0;
  }
  function itemMetaText(item, res) {
    const v = item.inputs || {};
    const parts = [];
    if (item.cat === 'free') {
      if (String(v.kind || '').trim()) parts.push(String(v.kind).trim());
      parts.push('Кол-во: ' + N(v.qty) + (String(v.unit || '').trim() ? ' ' + String(v.unit).trim() : ''));
      const amt = freeInputsAmount(v);
      if (amt > 0) parts.push('сумма договора: ' + fmtMoney(amt));
      if (String(v.room || '').trim()) parts.push(String(v.room).trim());
    } else if (item.cat === 'masks') {
      parts.push(String(v.color || ''));
      parts.push('Кол-во: ' + N(v.qty));
    } else {
      if (item.cat === 'curtains' && v.fold) parts.push('Складки: ' + v.fold);
      parts.push('Кол-во: ' + N(v.qty));
      if (v.rate != null && v.rate !== '') parts.push('Курс: ' + N(v.rate));
    }
    if (res && res.acc > 0) parts.push('аксессуары: ' + fmtMoney(res.acc));
    const link = linkedOrderItem(item);
    if (link) parts.push('в заказе: ' + (String(link.order.order.address || '').trim() || 'адрес не указан'));
    return parts.filter(Boolean).join(' · ');
  }
  function renderItemsTab() {
    if (!state.items.length) {
      return '<div class="tab-page">' +
        '<div class="empty">' +
          '<div class="empty-art">' + emptyArt() + '</div>' +
          '<div class="empty-title">Изделий в расчете пока нет</div>' +
          '<div class="empty-text">Нажмите «Добавить изделие», выберите категорию и заполните параметры. Расчёт появится сразу. «Заполни» и «Спецификация» на карточке сохраняют данные в заказе — они не зависят от расчета.</div>' +
          '<button class="btn accent block" data-action="add">' + icon('plus') + ' Добавить изделие</button>' +
        '</div></div>';
    }
    const defs = cats();
    const groups = new Map();
    state.items.forEach(it => {
      if (!groups.has(it.cat)) groups.set(it.cat, []);
      groups.get(it.cat).push(it);
    });
    let html = '<div class="tab-page">' +
      '<div class="page-head"><div><div class="page-title">Калькулятор</div><div class="page-sub">Нажмите на карточку, чтобы изменить параметры. «Заполни» и «Спецификация» сохраняются в заказе (раздел «Заказы») и не зависят от расчета.</div></div></div>';
    groups.forEach((items, cat) => {
      const def = defs[cat];
      if (!def) return;
      let groupSum = 0;
      const cards = items.map(it => {
        const res = calcFor(it);
        groupSum += res.total;
        return '<div class="item-card calc-item" data-id="' + it.id + '">' +
          '<div class="item-glyph" style="background:' + def.color + '">' + esc(def.glyph) + '</div>' +
          '<div class="item-info">' +
            '<div class="item-head">' +
              '<div class="item-name">' + esc(itemDisplayName(it)) + '</div>' +
              '<div class="item-total">' + fmtMoney(res.total) + '</div>' +
            '</div>' +
            '<div class="item-meta">' + esc(itemMetaText(it, res)) + '</div>' +
            '<div class="item-buttons">' +
              '<button class="mini-label" data-action="ws-edit" data-id="' + it.id + '" title="Открыть «Заполни» (данные сохраняются в заказе)">' + icon('workshop') + ' Заполни</button>' +
              '<button class="mini-label" data-action="spec-view" data-id="' + it.id + '" title="Открыть спецификацию изделия (сохраняется в заказе)">' + icon('spec') + ' Спецификация</button>' +
              '<span class="item-buttons-spacer"></span>' +
              '<button class="mini-btn" data-action="dup" data-id="' + it.id + '" aria-label="Дублировать" title="Дублировать">' + icon('copy') + '</button>' +
              '<button class="mini-btn danger" data-action="del" data-id="' + it.id + '" aria-label="Удалить" title="Удалить">' + icon('trash') + '</button>' +
            '</div>' +
          '</div>' +
        '</div>';
      }).join('');
      html += '<div class="group-block">' +
        '<div class="group-head"><span class="group-glyph" style="background:' + def.color + '">' + esc(def.glyph) + '</span>' +
        '<span class="group-title">' + esc(def.title) + ' <span class="muted" style="font-weight:600">· ' + items.length + '</span></span>' +
        '<span class="group-total">' + fmtMoney(groupSum) + '</span></div>' + cards + '</div>';
    });
    html += '</div>';
    return html;
  }
  function orderFilledCount(raw) {
    const o = normalizeOrder(raw);
    return ['customer', 'designer', 'status', 'date', 'address', 'installDate', 'comment', 'amount', 'prepay', 'rate'].filter(k => String(o[k] || '').trim() !== '').length + (o.naveska ? 1 : 0);
  }

  // ---------- Заказы: постоянное хранение изделий, «Заполни» и спецификаций ----------
  // Один заказ — один адрес. Внутри может быть несколько разных категорий изделий и до
  // MAX_ORDER_CAT одинаковых (одной категории) с разными размерами и тканями.
  // Расчет (state.items) — только расчёт: её очистка и удаление изделий заказы не затрагивают.
  function orderTitleText(order) {
    const a = order && order.order ? String(order.order.address || '').trim() : '';
    return a || 'Заказ без адреса';
  }
  function orderSharedFilled(f) {
    return ['customer', 'designer', 'status', 'date', 'installDate', 'address', 'prepay', 'rate'].filter(k => String(f[k] || '').trim() !== '').length;
  }
  function orderAmountInfo(order) {
    let filled = false, sum = 0;
    (order.items || []).forEach(it => {
      const a = (it.order || {}).amount;
      if (a != null && String(a).trim() !== '') { filled = true; sum += N(a); }
    });
    return { filled: filled, sum: sum };
  }
  function addNewOrder(opts) {
    opts = opts || {};
    const f = opts.fields && typeof opts.fields === 'object' ? opts.fields : {};
    const prof = opts.profile || (f.designer ? profileForDesigner(f.designer) : state.profile);
    const o = newOrderRecord(prof, currentUser() ? currentUser().id : null, opts.source || 'manual');
    o.order.date = opts.date || todayIso();
    if (opts.fields && typeof opts.fields === 'object') Object.assign(o.order, opts.fields);
    o.order = normalizeOrder(o.order);
    db.orders.push(o);
    return o;
  }
  function orderItemMetaText(order, item) {
    const view = orderItemView(order, item);
    const parts = [];
    const base = itemMetaText(view, calcFor(view));
    if (base) parts.push(base);
    if (wsCategorySupported(item.cat)) {
      const sum = wsSummaryLine(item.cat, view.ws, view);
      if (sum) parts.push(sum);
      const wsN = wsFilledCount(item.cat, view.ws);
      parts.push(wsN > 0 ? '«Заполни»: полей ' + wsN : '«Заполни» не заполнено');
    }
    const per = item.order || {};
    if (item.cat !== 'free' && String(per.amount == null ? '' : per.amount).trim() !== '') parts.push('сумма: ' + fmtMoney(N(per.amount)));
    if (String(per.comment == null ? '' : per.comment).trim() !== '') parts.push('комментарий: ' + String(per.comment).trim());
    if (per.naveska) parts.push('навеска');
    const ec = item.economy || {};
    if (ec.readyAt) parts.push(ec.sentAt ? 'экономика: передано' : 'экономика: ждёт передачи');
    return parts.join(' · ');
  }
  function orderCardHtml(o, extraMeta) {
    const f = normalizeOrder(o.order);
    const items = o.items || [];
    const count = items.length;
    const amt = orderAmountInfo(o);
    const prof = o.profile || state.profile;
    const defs = (PROFILE_ENGINES[prof] || PROFILE_ENGINES.andrei).CATEGORIES;
    const catCounts = {};
    items.forEach(it => { catCounts[it.cat] = (catCounts[it.cat] || 0) + 1; });
    const catText = Object.keys(catCounts).map(c => (defs[c] ? defs[c].title : c) + ' — ' + catCounts[c]).join(', ');
    const addr = String(f.address || '').trim();
    const wsTotal = items.reduce((n, it) => n + (wsCategorySupported(it.cat) ? wsFilledCount(it.cat, it.ws) : 0), 0);
    const dateTxt = f.installDate ? 'монтаж ' + wsFmtDate(f.installDate) : (f.date ? 'дата ' + wsFmtDate(f.date) : 'даты не указаны');
    return '<button type="button" class="order-card" data-order-id="' + o.id + '">' +
      '<div class="order-card-top">' +
        '<div class="order-address">' + esc(addr || 'Адрес не указан') + '</div>' +
        '<span class="order-status ' + (isOrderStatusDogovor(f.status) ? 'is-dogovor' : 'is-ne-zakl') + '">' + esc(orderStatusDisplay(f.status)) + '</span>' +
      '</div>' +
      '<div class="order-meta">' +
        (f.customer ? 'Клиент: ' + esc(f.customer) + ' · ' : '') +
        (f.designer ? 'дизайнер: ' + esc(f.designer) + ' · ' : '') +
        'изделий: ' + count +
        (wsTotal > 0 ? ' · полей «Заполни»: ' + wsTotal : '') +
      '</div>' +
      (catText ? '<div class="order-meta">' + esc(catText) + '</div>' : '') +
      (extraMeta ? '<div class="order-meta">' + extraMeta + '</div>' : '') +
      '<div class="order-foot"><span>' + esc(dateTxt) + (amt.filled ? ' · сумма изделий: ' + fmtMoney(amt.sum) : '') + '</span>' +
        '<span class="order-foot-open">Открыть ' + icon('chevron') + '</span></div>' +
    '</button>';
  }
  function renderOrdersTab() {
    const orders = visibleOrders().slice().sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0));
    if (!orders.length) {
      return '<div class="tab-page"><div class="empty">' +
        '<div class="empty-art">' + emptyArt() + '</div>' +
        '<div class="empty-title">Заказов пока нет</div>' +
        '<div class="empty-text">Заказ — это один адрес. Внутри может быть несколько разных изделий и до ' + MAX_ORDER_CAT + ' одинаковых с разными размерами и тканями. «Заполни» и спецификации каждого изделия хранятся в заказе и не зависят от расчета.</div>' +
        '<button class="btn accent block" data-action="new-order">' + icon('plus') + ' Создать заказ</button>' +
      '</div></div>';
    }
    let html = '<div class="tab-page">' +
      '<div class="page-head"><div><div class="page-title">Заказы</div><div class="page-sub">Один заказ — один адрес. Изделия, «Заполни» и спецификации не зависят от расчета.</div></div></div>' +
      '<button class="btn primary block new-order-btn" data-action="new-order">' + icon('plus') + ' Новый заказ</button>' +
      '<div class="orders-list">';
    orders.forEach(o => { html += orderCardHtml(o); });
    html += '</div></div>';
    return html;
  }

  // Поля общих данных заказа в экране заказа (не путать с data-order в форме «Заполни»)
  function orderFieldHtml(key, label, value, opts) {
    opts = opts || {};
    return '<label class="field' + (opts.full ? ' full' : '') + '"><span class="field-label">' + esc(label) + '</span>' +
      '<div class="input-wrap"><input class="order-input" type="' + (opts.type || 'text') + '"' + (opts.inputmode ? ' inputmode="' + opts.inputmode + '"' : '') + ' autocomplete="off" data-ofield="' + key + '" value="' + esc(value == null ? '' : value) + '"' + (opts.placeholder ? ' placeholder="' + esc(opts.placeholder) + '"' : '') + '></div></label>';
  }
  function orderStatusSelectOptions(value) {
    const cur = orderStatusDisplay(value);
    return WS_STATUSES.map(s => '<option value="' + esc(s) + '"' + (cur === s ? ' selected' : '') + '>' + esc(s) + '</option>').join('');
  }
  function orderFieldStatusHtml(value) {
    return '<label class="field"><span class="field-label">Статус</span><div class="select-wrap"><select class="select-input" data-ofield="status">' + orderStatusSelectOptions(value) + '</select></div></label>';
  }
  function orderFieldDesignerHtml(value) {
    const opts = ['<option value="">Не выбран</option>'].concat(WS_DESIGNERS.map(s => '<option value="' + esc(s) + '"' + (value === s ? ' selected' : '') + '>' + esc(s) + '</option>')).join('');
    return '<label class="field"><span class="field-label">Дизайнер</span><div class="select-wrap"><select class="select-input" data-ofield="designer">' + opts + '</select></div></label>';
  }
  function renderOrderView() {
    if (!orderWorking) return;
    const order = orderWorking;
    order.order = normalizeOrder(order.order);
    const f = order.order;
    const prof = order.profile || state.profile;
    const defs = (PROFILE_ENGINES[prof] || PROFILE_ENGINES.andrei).CATEGORIES;
    const items = order.items || [];
    const amt = orderAmountInfo(order);
    $('#orderTitle').textContent = 'Заказ · ' + (String(f.address || '').trim() || 'без адреса');
    let html = '<div class="section-card">' +
      '<div class="card-head"><div><div class="card-title">Заказ</div><div class="card-sub">Общие поля для всех изделий этого заказа: адрес, клиент, даты, статус, дизайнер, предоплата, курс. Сумма изделия, комментарий монтажнику и навеска заполняются у каждого изделия в «Заполни».</div></div>' +
      '<span class="count-chip" title="Заполнено общих полей заказа">' + orderSharedFilled(f) + '/8</span></div>' +
      '<div class="order-grid">' +
        orderFieldHtml('customer', 'Клиент / ID клиента', f.customer, { placeholder: 'Фамилия или код клиента' }) +
        orderFieldDesignerHtml(f.designer) +
        orderFieldStatusHtml(f.status) +
        orderFieldHtml('date', 'Дата', f.date, { type: 'date' }) +
        orderFieldHtml('installDate', 'Дата монтажа', f.installDate, { type: 'date' }) +
        orderFieldHtml('prepay', 'Предоплата', f.prepay, { inputmode: 'decimal', placeholder: '0' }) +
        orderFieldHtml('address', 'Адрес', f.address, { full: true, placeholder: 'Город, улица, дом, квартира' }) +
        orderFieldHtml('rate', 'Курс', f.rate, { inputmode: 'decimal', placeholder: '3' }) +
      '</div>' +
    '</div>' +
    '<div class="order-items-head"><div class="order-items-title">Изделия в заказе · ' + items.length + '</div>' +
      (amt.filled ? '<div class="order-items-sum">' + fmtMoney(amt.sum) + '</div>' : '') + '</div>';
    if (!items.length) {
      html += '<div class="order-empty">В заказе пока нет изделий.<br>Нажмите «Добавить изделие в заказ» — можно добавить разные категории и до ' + MAX_ORDER_CAT + ' одинаковых изделий с разными размерами и тканями.</div>';
    } else {
      html += items.map((it, idx) => {
        const view = orderItemView(order, it);
        const def = defs[it.cat] || { glyph: '?', color: '#6b7772', title: it.cat };
        const per = it.order || {};
        const amountTxt = String(per.amount == null ? '' : per.amount).trim() !== '' ? fmtMoney(N(per.amount)) : '—';
        return '<div class="item-card order-item-card" data-order-item="' + it.id + '">' +
          '<div class="item-glyph" style="background:' + def.color + '">' + esc(def.glyph) + '</div>' +
          '<div class="item-info">' +
            '<div class="item-name">' + (idx + 1) + '. ' + esc(itemDisplayName(view)) + '</div>' +
            '<div class="item-meta">' + esc(orderItemMetaText(order, it)) + '</div>' +
            '<div class="item-buttons">' +
              '<button class="mini-label" data-oaction="ws" data-id="' + it.id + '" title="Открыть «Заполни»">' + icon('workshop') + ' Заполни</button>' +
              '<button class="mini-label" data-oaction="spec" data-id="' + it.id + '" title="Открыть спецификацию изделия">' + icon('spec') + ' Спецификация</button>' +
            '</div>' +
          '</div>' +
          '<div class="item-right">' +
            '<div class="item-total">' + amountTxt + '</div>' +
            '<div class="item-actions">' +
              '<button class="mini-btn" data-oaction="dup" data-id="' + it.id + '" aria-label="Ещё такое же изделие" title="Ещё такое же изделие (до ' + MAX_ORDER_CAT + ' одинаковых)">' + icon('copy') + '</button>' +
              '<button class="mini-btn danger" data-oaction="del" data-id="' + it.id + '" aria-label="Удалить изделие из заказа" title="Удалить из заказа">' + icon('trash') + '</button>' +
            '</div>' +
          '</div>' +
        '</div>';
      }).join('');
    }
    $('#orderBody').innerHTML = html;
    $('#orderAddItem').innerHTML = icon('plus') + ' Добавить изделие в заказ';
  }
  function openOrderView(orderId) {
    const order = findOrder(orderId);
    if (!order) return;
    orderWorking = order;
    renderOrderView();
    $('#orderBody').scrollTop = 0;
    $('#orderView').classList.add('open');
    $('#orderView').setAttribute('aria-hidden', 'false');
    updateFabVisibility();
  }
  function closeOrderView() {
    const el = $('#orderView');
    if (el) { el.classList.remove('open'); el.setAttribute('aria-hidden', 'true'); }
    orderWorking = null;
    updateFabVisibility();
    if (state) renderAll();
  }
  function createOrder() {
    const o = addNewOrder();
    saveState();
    renderAll();
    openOrderView(o.id);
    toast('Заказ создан — укажите адрес и добавьте изделия');
    return o;
  }
  function removeOrderItem(orderId, itemId) {
    const order = findOrder(orderId);
    if (!order) return false;
    order.items = (order.items || []).filter(it => it.id !== itemId);
    touchOrder(order, Date.now());
    state.items.forEach(ci => {
      if (ci.orderId === orderId && ci.orderItemId === itemId) { ci.orderId = null; ci.orderItemId = null; }
    });
    saveState();
    return true;
  }
  function deleteOrder(orderId) {
    const order = findOrder(orderId);
    if (!order) return;
    const n = order.items ? order.items.length : 0;
    showConfirm({
      title: 'Удалить заказ?',
      text: 'Заказ «' + orderTitleText(order) + '» и все его изделия (' + n + ' шт.) с данными «Заполни» и спецификациями будут удалены. Расчет останется без изменений.',
      okLabel: 'Удалить',
      onOk: () => {
        const now = Date.now();
        order.deleted = true;
        order.deletedAt = now;
        touchOrder(order, now);
        state.items.forEach(ci => { if (ci.orderId === orderId) { ci.orderId = null; ci.orderItemId = null; } });
        saveState();
        if (orderWorking && orderWorking.id === orderId) closeOrderView();
        else renderAll();
        toast('Заказ удалён');
      }
    });
  }
  function duplicateOrderItem(orderId, itemId) {
    const order = findOrder(orderId);
    const src = order ? order.items.find(it => it.id === itemId) : null;
    if (!order || !src) return;
    if (orderCatCount(order, src.cat) >= MAX_ORDER_CAT) {
      toast('В заказе уже ' + MAX_ORDER_CAT + ' изделий категории «' + elsTitle(src.cat) + '» — больше добавлять нельзя');
      return;
    }
    const now = Date.now();
    const uid = currentUser() ? currentUser().id : '';
    const copyOrder = { amount: '', comment: (src.order || {}).comment || '', naveska: !!(src.order || {}).naveska };
    if (src.cat === 'free') copyOrder.amount = String((src.order || {}).amount != null ? (src.order || {}).amount : freeOrderAmountText(src.inputs));
    const copy = normalizeOrderItem({
      id: newId(), cat: src.cat, profile: src.profile || order.profile || state.profile,
      createdAt: now, updatedAt: now,
      ws: clone(src.ws || {}), inputs: clone(src.inputs || {}),
      order: copyOrder,
      economy: src.cat === 'free' ? { readyAt: now, readyBy: uid, sentAt: 0 } : undefined
    }, order.profile || state.profile);
    order.items.push(copy);
    touchOrder(order, now);
    saveState();
    renderOrderView();
    renderAll();
    toast('Добавлено ещё одно такое же изделие — измените размеры, ткань или «Заполни»');
  }
  function confirmDeleteOrderItem(orderId, itemId) {
    const order = findOrder(orderId);
    const it = order ? order.items.find(x => x.id === itemId) : null;
    if (!order || !it) return;
    const view = orderItemView(order, it);
    showConfirm({
      title: 'Удалить изделие из заказа?',
      text: 'Изделие «' + itemDisplayName(view) + '» будет удалено из заказа вместе с его «Заполни» и спецификацией. Расчет не изменится.',
      okLabel: 'Удалить',
      onOk: () => {
        removeOrderItem(orderId, itemId);
        if (orderWorking && orderWorking.id === orderId) renderOrderView();
        renderAll();
        toast('Изделие удалено из заказа');
      }
    });
  }
  // Сохранение расчётного изделия из расчета в заказ: снимок параметров изделия,
  // «Заполни» остаётся в заказе и не зависит от расчета.
  function addCalcItemToOrder(order, calc) {
    if (orderCatCount(order, calc.cat) >= MAX_ORDER_CAT) {
      toast('В заказе уже ' + MAX_ORDER_CAT + ' изделий категории «' + elsTitle(calc.cat) + '» — выберите другой заказ или создайте новый');
      return null;
    }
    const now = Date.now();
    const uid = currentUser() ? currentUser().id : '';
    const oi = normalizeOrderItem({
      id: newId(), cat: calc.cat, profile: order.profile || state.profile,
      createdAt: now, updatedAt: now, ws: {}, inputs: clone(calc.inputs || {}),
      order: { amount: calc.cat === 'free' ? freeOrderAmountText(calc.inputs) : '', comment: '', naveska: false },
      economy: calc.cat === 'free' ? { readyAt: now, readyBy: uid, sentAt: 0 } : undefined
    }, order.profile || state.profile);
    order.items.push(oi);
    touchOrder(order, now);
    calc.orderId = order.id;
    calc.orderItemId = oi.id;
    calc.updatedAt = now;
    saveState();
    return oi;
  }
  function renderPickSheet() {
    if (!pickWorking) return;
    const calc = state.items.find(it => it.id === pickWorking.calcId);
    if (!calc) return;
    const what = pickWorking.kind === 'spec' ? 'спецификацию' : '«Заполни»';
    $('#pickSub').textContent = 'Куда сохранить ' + what + ' изделия «' + itemDisplayName(calc) + '»? Данные останутся в заказе, даже если очистить расчет.';
    const orders = visibleOrders().slice().sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0));
    let html = '<button type="button" class="cat-row pick-row" data-pick="new">' +
      '<span class="cat-glyph" style="background:#d97845">' + icon('plus') + '</span>' +
      '<span class="cat-info"><span class="cat-name">Новый заказ</span><span class="cat-desc">Создать заказ и сохранить изделие в него</span></span>' +
      '<span class="cat-chevron">' + icon('chevron') + '</span></button>';
    orders.forEach(o => {
      const f = normalizeOrder(o.order);
      const lim = orderCatCount(o, calc.cat) >= MAX_ORDER_CAT;
      html += '<button type="button" class="cat-row pick-row" data-pick-order="' + o.id + '">' +
        '<span class="cat-glyph" style="background:#1f4a42">З</span>' +
        '<span class="cat-info"><span class="cat-name">' + esc(String(f.address || '').trim() || 'Заказ без адреса') + '</span>' +
        '<span class="cat-desc">' + (f.customer ? 'клиент: ' + esc(f.customer) + ' · ' : '') + 'изделий: ' + orderItemsCount(o) + ' · ' + esc(orderStatusDisplay(f.status)) + (lim ? ' · лимит ' + MAX_ORDER_CAT + ' для этой категории' : '') + '</span></span>' +
        '<span class="cat-chevron">' + icon('chevron') + '</span></button>';
    });
    $('#pickList').innerHTML = html;
  }
  function openPickSheet(calcId, kind) {
    pickWorking = { calcId: calcId, kind: kind };
    renderPickSheet();
    $('#pickBackdrop').classList.add('open');
    $('#pickSheet').classList.add('open');
  }
  function closePickSheet() {
    const b = $('#pickBackdrop'), s = $('#pickSheet');
    if (b) b.classList.remove('open');
    if (s) s.classList.remove('open');
    pickWorking = null;
  }
  function pickAddAndOpen(order) {
    if (!pickWorking) return;
    const calc = state.items.find(it => it.id === pickWorking.calcId);
    const kind = pickWorking.kind;
    if (!calc) { closePickSheet(); return; }
    const oi = addCalcItemToOrder(order, calc);
    if (!oi) return; // лимит — шторка выбора остаётся открытой
    closePickSheet();
    renderAll();
    if (kind === 'spec') openSpecForOrderItem(order.id, oi.id);
    else openWsForOrderItem(order.id, oi.id);
  }
  function openCalcWsOrSpec(calcId, kind) {
    const calc = state.items.find(it => it.id === calcId);
    if (!calc) return;
    const link = linkedOrderItem(calc);
    if (link) {
      if (kind === 'spec') openSpecForOrderItem(link.order.id, link.item.id);
      else openWsForOrderItem(link.order.id, link.item.id);
      return;
    }
    openPickSheet(calcId, kind);
  }
  function orderItemsCount(order) { return order && order.items ? order.items.length : 0; }

  // ---------- «Ссылка»: форма AppSheet «Ссылка Form» + заказ внутри ссылки/кода ----------
  function linkFormHtml() {
    const f = linkForm || (linkForm = freshLinkForm());
    const products = LINK_PRODUCTS.map(p =>
      '<button type="button" class="as-product' + (f.product === p ? ' active' : '') + '" data-link-product="' + esc(p) + '" aria-pressed="' + (f.product === p ? 'true' : 'false') + '">' + esc(p) + '</button>'
    ).join('');
    return '<div class="as-wrap">' +
      '<div class="as-form" id="linkFormCard">' +
        '<div class="as-topbar">' +
          '<span class="as-app-icon" aria-hidden="true"><i></i><i></i><i></i><i></i></span>' +
          '<span class="as-topbar-title">Ссылка Form</span>' +
          '<span class="as-topbar-sync" aria-hidden="true">' + icon('refresh') + '</span>' +
        '</div>' +
        '<div class="as-body">' +
          '<label class="as-field"><span class="as-label">ID<span class="as-req">*</span></span>' +
            '<input class="as-input" type="text" data-link-field="id" value="' + esc(f.id || '') + '" maxlength="8" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="edc54b2f" aria-label="ID"></label>' +
          '<label class="as-field"><span class="as-label">Комментарий<span class="as-req">*</span></span>' +
            '<textarea class="as-textarea" data-link-field="comment" rows="2" placeholder="Адрес: …" aria-label="Комментарий">' + esc(f.comment || '') + '</textarea></label>' +
          '<div class="as-field"><span class="as-label">Изделие</span><div class="as-products" role="group" aria-label="Изделие">' + products + '</div></div>' +
        '</div>' +
        '<div class="as-footer">' +
          '<button type="button" class="as-btn as-cancel" data-link-action="cancel">Cancel</button>' +
          '<button type="button" class="as-btn as-save" data-link-action="save">Save</button>' +
        '</div>' +
      '</div>' +
      '<div class="link-hint as-hint">' + icon('info') + '<div>Как в AppSheet: заполните ID, вставьте комментарий лида из amoCRM и выберите изделие. Нажмите <b>Save</b> — заказ появится в «Заказах», а внизу будет готова ссылка и код для переноса в amoCRM.</div></div>' +
    '</div>';
  }
  function renderLinkTab() {
    const resultOrder = linkResultId ? findOrder(linkResultId) : null;
    const l = resultOrder ? buildOrderLink(resultOrder) : null;
    let html = '<div class="tab-page">' +
      '<div class="page-head"><div><div class="page-title">Ссылка</div><div class="page-sub">Форма «Ссылка Form» как в AppSheet: ID, комментарий лида и изделие. После Save заказ создаётся в «Заказах», а ссылка и код переносятся в amoCRM.</div></div></div>';
    if (l && resultOrder) {
      const f = normalizeOrder(resultOrder.order);
      html += '<div class="section-card link-result" id="linkResult">' +
        '<div class="card-head"><div><div class="card-title">Ссылка на заказ готова</div>' +
        '<div class="card-sub">' + esc(String(f.address || '').trim() || 'Адрес не указан') +
          (f.customer ? ' · клиент: ' + esc(f.customer) : '') +
          (f.designer ? ' · дизайнер: ' + esc(f.designer) : '') +
          (f.product ? ' · изделие: ' + esc(f.product) : '') +
          (f.leadId ? ' · ID: ' + esc(f.leadId) : '') + '</div></div>' +
          '<span class="count-chip">' + (resultOrder.items ? resultOrder.items.length : 0) + ' изд.</span></div>' +
        '<div class="link-label">Ссылка для amoCRM</div>' +
        '<input class="link-url" id="linkResultUrl" type="text" readonly value="' + esc(l.link) + '" aria-label="Ссылка на заказ">' +
        '<div class="link-label">Код заказа (если ссылка не открывается — вставьте его в поле импорта на другом телефоне)</div>' +
        '<textarea class="link-code" id="linkResultCode" rows="3" readonly aria-label="Код заказа">' + esc(l.code) + '</textarea>' +
        '<div class="link-actions">' +
          '<button type="button" class="btn primary" data-link-action="copy-link">' + icon('copy') + ' Ссылка</button>' +
          '<button type="button" class="btn accent" data-link-action="share-link">' + icon('share') + ' Поделиться</button>' +
          '<button type="button" class="btn outline" data-link-action="copy-code">Код</button>' +
          '<button type="button" class="btn outline" data-link-action="open-order">Открыть заказ</button>' +
        '</div>' +
        '<button type="button" class="btn ghost block" data-link-action="new-link">Создать ещё заказ по ссылке</button>' +
      '</div>';
    }
    html += linkFormHtml() +
    '<div class="section-card">' +
      '<div class="card-title">Импорт заказа по ссылке или коду</div>' +
      '<div class="card-sub">Вставьте ссылку (renovation://… или …#order=…) либо код REN1:… — заказ добавится в «Заказы». Если такой заказ уже есть, он обновится только при более новой версии.</div>' +
      '<textarea class="text-area link-import" id="linkImportInput" rows="3" placeholder="Вставьте ссылку или код заказа…" data-link-import aria-label="Ссылка или код заказа">' + esc(linkImportText) + '</textarea>' +
      '<button type="button" class="btn accent block" data-link-action="import">' + icon('download') + ' Добавить заказ из ссылки</button>' +
    '</div>' +
    '<div class="section-card sync-card">' +
      '<div class="card-title">Синхронизация между устройствами</div>' +
      '<div class="card-sub">Необязательно. Чтобы заказы сами появлялись на всех телефонах, укажите адрес веб-приложения Google Apps Script (файл Code.gs в папке sync) и общий токен. Офлайн изменения хранятся локально и отправятся при связи.</div>' +
      '<label class="sync-field"><span class="field-label">Адрес синхронизации (Web App URL)</span>' +
        '<input class="order-input" type="text" autocomplete="off" data-sync-field="url" value="' + esc((db.sync && db.sync.url) || '') + '" placeholder="https://script.google.com/macros/s/…/exec"></label>' +
      '<label class="sync-field"><span class="field-label">Токен</span>' +
        '<input class="order-input" type="text" autocomplete="off" data-sync-field="token" value="' + esc((db.sync && db.sync.token) || '') + '" placeholder="как в Code.gs"></label>' +
      '<div class="link-actions">' +
        '<button type="button" class="btn primary" data-link-action="sync-save">' + icon('send') + ' Сохранить и синхронизировать</button>' +
        '<button type="button" class="btn outline" data-link-action="sync-now">Синхронизировать сейчас</button>' +
      '</div>' +
      '<div class="sync-status" id="syncStatus">' + esc(syncStatusText()) + '</div>' +
    '</div>' +
    '<div class="link-hint">' + icon('info') + '<div>Ссылка и код содержат данные заказа в зашифрованном от просмотра виде (base64) без пароля — передавайте их только своим. Интернет для импорта не нужен.</div></div>' +
    '</div>';
    return html;
  }

  // ---------- «Календарь»: монтажи по датам ----------
  const CAL_MONTHS = ['Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь', 'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь'];
  const CAL_WEEKDAYS = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'];
  function calCurrent() {
    if (calCursor && calCursor.y && calCursor.m >= 1 && calCursor.m <= 12) return calCursor;
    const d = new Date();
    return { y: d.getFullYear(), m: d.getMonth() + 1 };
  }
  function calShift(delta) {
    const cur = calCurrent();
    let idx = cur.y * 12 + (cur.m - 1) + delta;
    const y = Math.floor(idx / 12), m = (idx % 12) + 1;
    calCursor = { y: y, m: m };
    calSelected = null;
    renderAll();
  }
  function calNormalizeSelection(cur) {
    const p = parseIsoDate(calSelected);
    if (p && p.y === cur.y && p.m === cur.m) return calSelected;
    const t = parseIsoDate(todayIso());
    if (t && t.y === cur.y && t.m === cur.m) { calSelected = t.iso; return calSelected; }
    calSelected = cur.y + '-' + pad2(cur.m) + '-01';
    return calSelected;
  }
  function renderCalendarTab() {
    const cur = calCurrent();
    const sel = calNormalizeSelection(cur);
    const today = todayIso();
    const all = visibleOrders();
    const byDay = {};
    all.forEach(o => {
      const iso = orderCalendarIso(o);
      if (!iso) return;
      if (!byDay[iso]) byDay[iso] = [];
      byDay[iso].push(o);
    });
    const firstDow = (new Date(cur.y, cur.m - 1, 1).getDay() + 6) % 7; // Пн = 0
    const daysInMonth = new Date(cur.y, cur.m, 0).getDate();
    const cells = Math.ceil((firstDow + daysInMonth) / 7) * 7;
    let grid = '';
    for (let i = 0; i < cells; i++) {
      const day = i - firstDow + 1;
      if (day < 1 || day > daysInMonth) { grid += '<span class="cal-cell blank" aria-hidden="true"></span>'; continue; }
      const iso = cur.y + '-' + pad2(cur.m) + '-' + pad2(day);
      const list = byDay[iso] || [];
      const dots = list.slice(0, 3).map(o => {
        const f = normalizeOrder(o.order);
        const cls = isOrderStatusDogovor(f.status) ? ' ok' : ' off';
        return '<span class="cal-dot' + cls + '"></span>';
      }).join('') + (list.length > 3 ? '<span class="cal-more">+' + (list.length - 3) + '</span>' : '');
      grid += '<button type="button" class="cal-cell' + (iso === today ? ' today' : '') + (iso === sel ? ' selected' : '') + (list.length ? ' has' : '') + '" data-cal-day="' + iso + '" aria-label="' + esc(day + ' ' + CAL_MONTHS[cur.m - 1] + ', заказов: ' + list.length) + '">' +
        '<span class="cal-daynum">' + day + '</span><span class="cal-dots">' + dots + '</span></button>';
    }
    const selOrders = (byDay[sel] || []).slice().sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0));
    let listHtml = '';
    if (selOrders.length) {
      listHtml = '<div class="orders-list">' + selOrders.map(o => orderCardHtml(o)).join('') + '</div>';
    } else {
      listHtml = '<div class="order-empty">На этот день заказов нет. Выберите другой день или измените дату монтажа в заказе.</div>';
    }
    const monthOrders = all.filter(o => { const p = parseIsoDate(orderCalendarIso(o)); return p && p.y === cur.y && p.m === cur.m; });
    return '<div class="tab-page">' +
      '<div class="page-head"><div><div class="page-title">Календарь</div><div class="page-sub">Монтажи по дате монтажа (если не указана — по дате заказа). Заказов в месяце: ' + monthOrders.length + '.</div></div></div>' +
      '<div class="cal-card">' +
        '<div class="cal-head">' +
          '<button type="button" class="icon-btn ghost cal-nav" data-cal-nav="prev" aria-label="Предыдущий месяц">' + icon('back') + '</button>' +
          '<div class="cal-title" id="calTitle">' + esc(CAL_MONTHS[cur.m - 1] + ' ' + cur.y) + '</div>' +
          '<button type="button" class="icon-btn ghost cal-nav cal-next" data-cal-nav="next" aria-label="Следующий месяц">' + icon('chevron') + '</button>' +
        '</div>' +
        '<div class="cal-weekdays">' + CAL_WEEKDAYS.map(d => '<span>' + d + '</span>').join('') + '</div>' +
        '<div class="cal-grid" id="calGrid">' + grid + '</div>' +
        '<div class="cal-foot"><button type="button" class="mini-link" data-cal-nav="today">Сегодня</button>' +
          '<span class="cal-legend"><span class="cal-dot ok"></span> договор <span class="cal-dot off"></span> не заключен</span></div>' +
      '</div>' +
      '<div class="cal-day-head"><div class="order-items-title">Заказы на ' + esc(formatIsoRu(sel)) + '</div>' +
        '<button type="button" class="btn small outline" data-action="new-order">' + icon('plus') + ' Новый заказ</button></div>' +
      listHtml +
    '</div>';
  }

  // ---------- «Экономика»: июнь 2026 — декабрь 2027 (только Андрей и Павел) ----------
  const ECON_PERIOD_START = '2026-06';
  const ECON_PERIOD_END = '2027-12';
  const ECON_PERIOD_TITLE = 'Июнь 2026 – декабрь 2027';
  const ECON_PERIOD_SHORT = '2026–2027';
  const ECON_PERIOD_TOTAL_LABEL = 'Итого · июнь 2026 – декабрь 2027';
  const ECON_MONTHS = ['Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь', 'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь'];
  // Выбор месяца/года на дашборде (графики): с 2026 по 2030 год. Выбор сохраняется между перерисовками и перезагрузками.
  const ECON_CHART_YEARS = [2026, 2027, 2028, 2029, 2030];
  const ECON_CHART_PERIOD_KEY = 'renovation_calc_econ_chart_period';
  function econChartPeriods() {
    const out = [];
    ECON_CHART_YEARS.forEach(y => {
      for (let m = 1; m <= 12; m++) {
        out.push({ ym: econYm(y, m), y: y, m: m, label: ECON_MONTHS[m - 1] + ' ' + y, short: ECON_MONTHS_SHORT[m - 1] + ' ' + String(y).slice(-2) });
      }
    });
    return out;
  }
  function econChartPeriodValid(v) {
    if (v === 'all') return true;
    return /^\d{4}-(0[1-9]|1[0-2])$/.test(String(v || '')) && ECON_CHART_YEARS.indexOf(Number(String(v).slice(0, 4))) >= 0;
  }
  function econChartPeriodMeta(v) {
    if (v === 'all' || !econChartPeriodValid(v)) return { label: ECON_PERIOD_TITLE, short: ECON_PERIOD_SHORT };
    const y = Number(String(v).slice(0, 4)), m = Number(String(v).slice(5, 7));
    return { label: ECON_MONTHS[m - 1] + ' ' + y, short: ECON_MONTHS_SHORT[m - 1] + ' ' + String(y).slice(-2) };
  }
  function econChartPeriodLoad() {
    try {
      const saved = window.localStorage ? window.localStorage.getItem(ECON_CHART_PERIOD_KEY) : null;
      if (saved && econChartPeriodValid(saved)) econChartPeriod = saved;
    } catch (e) {}
  }
  function econChartPeriodSave(v) {
    try { if (window.localStorage) window.localStorage.setItem(ECON_CHART_PERIOD_KEY, v); } catch (e) {}
  }
  function econInPeriod(ym) { return ym >= ECON_PERIOD_START && ym <= ECON_PERIOD_END; }
  function econPeriodMonths() {
    const out = [];
    for (let y = 2026; y <= 2027; y++) {
      for (let m = 1; m <= 12; m++) {
        const ym = y + '-' + pad2(m);
        if (econInPeriod(ym)) out.push({ key: ym, ym: ym, y: y, m: m, label: ECON_MONTHS[m - 1] + ' ' + y });
      }
    }
    return out;
  }
  const ECON_DESIGNER_ROWS = [
    { key: 'andrei', label: 'Андрей' },
    { key: 'designer1', label: 'Дизайнер 1' },
    { key: 'pavel', label: 'Павел' },
    { key: 'tatiana', label: 'Татьяна' },
    { key: 'designer2', label: 'Дизайнер 2' }
  ];
  function econDesignerKey(order) {
    const d = String((order && order.order && order.order.designer) || '').trim().toLowerCase().replace(/ё/g, 'е');
    if (d === 'павел' || d === 'pavel') return 'pavel';
    if (d === 'татьяна' || d === 'tatiana') return 'tatiana';
    if (d === 'ольга' || d === 'olga' || d === 'дизайнер 1' || d === 'дизайнер1') return 'designer1';
    if (d === 'яна' || d === 'yana' || d === 'дизайнер 2' || d === 'дизайнер2') return 'designer2';
    if (!d) return order && order.profile === 'tatiana' ? 'tatiana' : 'andrei';
    return 'andrei';
  }
  // Месяц экономики: дата заказа/замера (поле «Дата»), если её нет — дата монтажа,
  // если нет и её — дата сохранения «Заполни».
  function econItemMonth(order, item) {
    const f = normalizeOrder(order.order || {});
    const p = parseIsoDate(f.date) || parseIsoDate(f.installDate);
    if (p) return { y: p.y, m: p.m };
    const ts = (item && item.economy && Number(item.economy.readyAt)) || order.updatedAt || order.createdAt || Date.now();
    const d = new Date(Number(ts) || Date.now());
    return { y: d.getFullYear(), m: d.getMonth() + 1 };
  }
  function econEmptyBucket() { return { amount: 0, cost: 0, income: 0 }; }
  function econAddBucket(b, amount, cost) { b.amount += amount; b.cost += cost; b.income += amount - cost; }
  function econRateOf(b) { return b.amount !== 0 ? b.income / b.amount : null; }
  function econAvgRate(rows) {
    const vals = rows.map(r => r.profitability).filter(v => v != null && Number.isFinite(v));
    return vals.length ? vals.reduce((a, b) => a + b, 0) / vals.length : null;
  }
  function econBuildModel() {
    const months = {};
    econPeriodMonths().forEach(pm => {
      const rows = {};
      ECON_DESIGNER_ROWS.forEach(r => { rows[r.key] = econEmptyBucket(); });
      months[pm.key] = { key: pm.key, ym: pm.key, month: pm.m, year: pm.y, label: pm.label, rows: rows, items: [] };
    });
    const periodRows = {};
    ECON_DESIGNER_ROWS.forEach(r => { periodRows[r.key] = econEmptyBucket(); });
    const allItems = [];
    liveOrders().forEach(o => {
      (o.items || []).forEach(it => {
        if (!it.economy || !Number(it.economy.readyAt)) return;
        const view = orderItemView(o, it);
        const amount = orderItemContractAmount(it, view);
        const cost = orderItemCost(view);
        const dk = econDesignerKey(o);
        const mon = econItemMonth(o, it);
        const ym = mon.y + '-' + pad2(mon.m);
        const rec = {
          order: o, item: it, designerKey: dk, ym: ym, monthY: mon.y, monthM: mon.m,
          amount: amount, cost: cost, income: amount - cost,
          profitability: amount !== 0 ? (amount - cost) / amount : null
        };
        allItems.push(rec);
        if (months[ym]) {
          econAddBucket(months[ym].rows[dk], amount, cost);
          months[ym].items.push(rec);
          econAddBucket(periodRows[dk], amount, cost);
        }
      });
    });
    function finish(bucketRows) {
      const rows = ECON_DESIGNER_ROWS.map(r => {
        const b = bucketRows[r.key];
        return { key: r.key, label: r.label, amount: b.amount, cost: b.cost, income: b.income, profitability: econRateOf(b) };
      });
      const tot = econEmptyBucket();
      rows.forEach(r => { tot.amount += r.amount; tot.cost += r.cost; tot.income += r.income; });
      const total = { amount: tot.amount, cost: tot.cost, income: tot.income, profitability: econAvgRate(rows) };
      return { rows: rows, total: total };
    }
    const monthList = [];
    econPeriodMonths().forEach(pm => {
      const mo = months[pm.key];
      const fin = finish(mo.rows);
      months[pm.key] = { key: pm.key, ym: pm.key, month: pm.m, year: pm.y, label: pm.label, rows: fin.rows, total: fin.total, items: mo.items };
      monthList.push(months[pm.key]);
    });
    const pf = finish(periodRows);
    return { months: months, monthList: monthList, year: pf, period: pf, items: allItems };
  }
  function fmtPct(v) {
    if (v == null || !Number.isFinite(v)) return '—';
    return (Math.round(v * 1000) / 10).toFixed(1).replace('.', ',') + ' %';
  }
  function econProfClass(v) { return v == null || v === 0 ? '' : (v > 0 ? 'pos' : 'neg'); }
  function econRowCells(r) {
    return '<td>' + fmtMoney(r.amount) + '</td><td>' + fmtMoney(r.cost) + '</td>' +
      '<td class="' + econProfClass(r.income) + '">' + fmtMoney(r.income) + '</td>' +
      '<td class="' + econProfClass(r.profitability) + '">' + fmtPct(r.profitability) + '</td>';
  }
  function econDesignerTable(rows, total) {
    let html = '<div class="econ-table-wrap"><table class="econ-table"><thead><tr>' +
      '<th>Дизайнер</th><th>Сумма заключенных договоров</th><th>Сумма себестоимости</th><th>Сумма доходности</th><th>Рентабельность</th>' +
      '</tr></thead><tbody>';
    rows.forEach(r => { html += '<tr data-econ-designer="' + r.key + '"><td>' + esc(r.label) + '</td>' + econRowCells(r) + '</tr>'; });
    html += '<tr class="total"><td>Итого</td>' + econRowCells(total) + '</tr>';
    html += '</tbody></table></div>';
    return html;
  }
  function econMonthsTable(model) {
    let html = '<div class="econ-table-wrap"><table class="econ-table econ-table-months"><thead><tr>' +
      '<th>Месяц</th><th>Сумма заключенных договоров</th><th>Сумма себестоимости</th><th>Сумма доходности</th><th>Рентабельность</th>' +
      '</tr></thead><tbody>';
    model.monthList.forEach(mo => {
      html += '<tr data-month="' + esc(mo.key) + '"><td>' + esc(mo.label) + '</td>' + econRowCells(mo.total) + '</tr>';
    });
    html += '<tr class="total"><td>' + esc(ECON_PERIOD_TOTAL_LABEL) + '</td>' + econRowCells(model.year.total) + '</tr>';
    html += '</tbody></table></div>';
    return html;
  }
  function econKpisHtml(total) {
    return '<div class="econ-kpis">' +
      '<div class="econ-kpi"><div class="econ-kpi-label">Сумма договоров</div><div class="econ-kpi-value" id="econKpiAmount">' + fmtMoney(total.amount) + '</div></div>' +
      '<div class="econ-kpi"><div class="econ-kpi-label">Себестоимость</div><div class="econ-kpi-value" id="econKpiCost">' + fmtMoney(total.cost) + '</div></div>' +
      '<div class="econ-kpi"><div class="econ-kpi-label">Доходность</div><div class="econ-kpi-value ' + econProfClass(total.income) + '" id="econKpiIncome">' + fmtMoney(total.income) + '</div></div>' +
      '<div class="econ-kpi"><div class="econ-kpi-label">Рентабельность</div><div class="econ-kpi-value ' + econProfClass(total.profitability) + '" id="econKpiRate">' + fmtPct(total.profitability) + '</div></div>' +
    '</div>';
  }
  function econItemHtml(rec) {
    const o = rec.order, it = rec.item;
    const f = normalizeOrder(o.order);
    const view = orderItemView(o, it);
    const prof = o.profile || 'andrei';
    const defs = (PROFILE_ENGINES[prof] || PROFILE_ENGINES.andrei).CATEGORIES;
    const def = defs[it.cat] || { glyph: '?', color: '#6b7772', title: it.cat };
    const ec = it.economy || {};
    const sent = Number(ec.sentAt) > 0;
    const dkLabel = (ECON_DESIGNER_ROWS.find(r => r.key === rec.designerKey) || {}).label || '';
    return '<div class="econ-item" data-econ-item="' + it.id + '">' +
      '<div class="item-glyph" style="background:' + def.color + '">' + esc(def.glyph) + '</div>' +
      '<div class="econ-item-info">' +
        '<div class="econ-item-name">' + esc(itemDisplayName(view)) + '</div>' +
        '<div class="econ-item-meta">' + esc(String(f.address || '').trim() || 'Адрес не указан') + ' · дизайнер: ' + esc(dkLabel) + '</div>' +
        '<div class="econ-item-meta">договор: ' + fmtMoney(rec.amount) + ' · себестоимость: ' + fmtMoney(rec.cost) + ' · доходность: ' + fmtMoney(rec.income) + ' · рентабельность: ' + fmtPct(rec.profitability) + '</div>' +
        '<div class="econ-item-meta">«Заполни»: ' + esc(formatTs(ec.readyAt)) + (sent ? ' · передано: ' + esc(formatTs(ec.sentAt)) : ' · ждёт передачи') + '</div>' +
        '<div class="econ-item-actions">' +
          '<button type="button" class="mini-label" data-econ-action="open-ws" data-order-id="' + o.id + '" data-item-id="' + it.id + '">' + icon('workshop') + ' «Заполни»</button>' +
          '<button type="button" class="mini-label' + (sent ? '' : ' econ-send') + '" data-econ-action="toggle-sent" data-order-id="' + o.id + '" data-item-id="' + it.id + '">' + (sent ? 'Вернуть в работу' : 'Передано') + '</button>' +
          '<button type="button" class="mini-label" data-action="open-order" data-order-id="' + o.id + '">Открыть заказ</button>' +
        '</div>' +
      '</div>' +
      '<span class="econ-badge' + (sent ? ' sent' : '') + '">' + (sent ? 'передано' : 'ждёт') + '</span>' +
    '</div>';
  }
  function econTransferHtml() {
    const st = economyStats();
    const filters = [['ready', 'Готовы к передаче', st.readyCount], ['sent', 'Передано', st.sentCount], ['all', 'Все', st.allCount]];
    let html = '<div class="section-card econ-transfer" id="econTransfer">' +
      '<div class="card-head"><div><div class="card-title">Передача в экономику</div><div class="card-sub">Сюда попадают изделия, по которым сохранено «Заполни» после выезда. Отметьте «Передано» или верните в работу.</div></div></div>' +
      '<div class="econ-filters">' + filters.map(f =>
        '<button type="button" class="econ-filter' + (economyFilter === f[0] ? ' active' : '') + '" data-econ-filter="' + f[0] + '">' + f[1] + ' <span>' + f[2] + '</span></button>'
      ).join('') + '</div>';
    const orders = liveOrders().filter(o => (o.items || []).some(econMatchesFilter)).sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0));
    if (!orders.length) {
      html += '<div class="order-empty">В этом фильтре изделий нет. Переключите фильтр или сохраните «Заполни» у изделия в заказе.</div>';
    }
    orders.forEach(o => {
      const f = normalizeOrder(o.order);
      const its = (o.items || []).filter(econMatchesFilter);
      const sum = its.reduce((n, it) => n + N((it.order || {}).amount), 0);
      const anyUnsent = (o.items || []).some(it => it.economy && Number(it.economy.readyAt) && !Number(it.economy.sentAt));
      const when = orderCalendarIso(o);
      html += '<div class="econ-group" data-econ-order="' + o.id + '">' +
        '<div class="econ-group-head">' +
          '<div class="econ-group-title">' + esc(String(f.address || '').trim() || 'Адрес не указан') + '</div>' +
          '<span class="order-status ' + (isOrderStatusDogovor(f.status) ? 'is-dogovor' : 'is-ne-zakl') + '">' + esc(orderStatusDisplay(f.status)) + '</span>' +
        '</div>' +
        '<div class="econ-group-meta">' +
          (f.customer ? 'клиент: ' + esc(f.customer) + ' · ' : '') +
          (f.designer ? 'дизайнер: ' + esc(f.designer) + ' · ' : '') +
          (when ? 'дата: ' + esc(formatIsoRu(when)) + ' · ' : '') +
          'изделий: ' + its.length + ' · сумма: ' + fmtMoney(sum) +
        '</div>';
      its.forEach(it => {
        const view = orderItemView(o, it);
        const prof = o.profile || 'andrei';
        const defs = (PROFILE_ENGINES[prof] || PROFILE_ENGINES.andrei).CATEGORIES;
        const def = defs[it.cat] || { glyph: '?', color: '#6b7772', title: it.cat };
        const per = it.order || {};
        const ec = it.economy || {};
        const sent = Number(ec.sentAt) > 0;
        const amtTxt = String(per.amount == null ? '' : per.amount).trim() !== '' ? fmtMoney(N(per.amount)) : 'сумма не указана';
        html += '<div class="econ-item" data-econ-item="' + it.id + '">' +
          '<div class="item-glyph" style="background:' + def.color + '">' + esc(def.glyph) + '</div>' +
          '<div class="econ-item-info">' +
            '<div class="econ-item-name">' + esc(itemDisplayName(view)) + '</div>' +
            '<div class="econ-item-meta">' + amtTxt + ' · «Заполни»: ' + esc(formatTs(ec.readyAt)) +
              (sent ? ' · передано: ' + esc(formatTs(ec.sentAt)) : '') + '</div>' +
            (String(per.comment || '').trim() ? '<div class="econ-item-meta">комментарий: ' + esc(String(per.comment).trim()) + '</div>' : '') +
            '<div class="econ-item-actions">' +
              '<button type="button" class="mini-label" data-econ-action="open-ws" data-order-id="' + o.id + '" data-item-id="' + it.id + '">' + icon('workshop') + ' «Заполни»</button>' +
              '<button type="button" class="mini-label' + (sent ? '' : ' econ-send') + '" data-econ-action="toggle-sent" data-order-id="' + o.id + '" data-item-id="' + it.id + '">' + (sent ? 'Вернуть в работу' : 'Передано') + '</button>' +
            '</div>' +
          '</div>' +
          '<span class="econ-badge' + (sent ? ' sent' : '') + '">' + (sent ? 'передано' : 'ждёт') + '</span>' +
        '</div>';
      });
      html += '<div class="econ-group-foot">' +
        '<button type="button" class="btn small ' + (anyUnsent ? 'primary' : 'outline') + '" data-econ-action="order-sent" data-order-id="' + o.id + '">' + (anyUnsent ? 'Передать весь заказ' : 'Вернуть весь заказ') + '</button>' +
        '<button type="button" class="btn small outline" data-action="open-order" data-order-id="' + o.id + '">Открыть заказ</button>' +
      '</div></div>';
    });
    html += '</div>';
    return html;
  }
  function econExportHtml() {
    const exportTxt = buildEconomyText();
    return '<div class="section-card econ-export-card">' +
      '<div class="card-head"><div><div class="card-title">Выгрузка для экономики</div><div class="card-sub">Готовый текст со всеми изделиями, суммой и статусом передачи — скопируйте или отправьте.</div></div></div>' +
      '<pre class="econ-export" id="econExportText">' + esc(exportTxt) + '</pre>' +
      '<div class="link-actions">' +
        '<button type="button" class="btn primary" data-econ-action="export-copy">' + icon('copy') + ' Скопировать</button>' +
        '<button type="button" class="btn accent" data-econ-action="export-share">' + icon('share') + ' Поделиться</button>' +
      '</div>' +
    '</div>';
  }
  function econMatchesFilter(item) {
    if (!item || !item.economy || !Number(item.economy.readyAt)) return false;
    if (economyFilter === 'ready') return !Number(item.economy.sentAt);
    if (economyFilter === 'sent') return Number(item.economy.sentAt) > 0;
    return true;
  }
  // Навигация «Экономики» (версия 1.8): кнопка «Дашборд» + список «Год» (2026–2030) + список «Месяц».
  // Месяц открывается сразу, без прокрутки; месяцы вне периода экономики показывают нули и заглушки.
  const ECON_NAV_YEARS = ECON_CHART_YEARS.slice(); // 2026–2030
  function econNavTabValid(cur) {
    const s = String(cur || '');
    const mm = /^(\d{4})-(0[1-9]|1[0-2])$/.exec(s);
    return !!mm && ECON_NAV_YEARS.indexOf(Number(mm[1])) >= 0;
  }
  function econEmptyMonth(y, m) {
    const meta = econMonthMeta(y, m);
    const rows = ECON_DESIGNER_ROWS.map(r => ({ key: r.key, label: r.label, amount: 0, cost: 0, income: 0, profitability: null }));
    const total = { amount: 0, cost: 0, income: 0, profitability: null };
    return { key: meta.ym, ym: meta.ym, month: m, year: y, label: meta.label, rows: rows, total: total, items: [], outOfPeriod: true };
  }
  function econTabsHtml(current) {
    const cur = String(current || 'dashboard');
    const valid = cur !== 'dashboard' && econNavTabValid(cur);
    const y = valid ? Number(cur.slice(0, 4)) : (ECON_NAV_YEARS.indexOf(econNavYear) >= 0 ? econNavYear : 2026);
    const m = valid ? Number(cur.slice(5, 7)) : 0;
    const isDash = !valid;
    const yearOpts = ECON_NAV_YEARS.map(v => '<option value="' + v + '"' + (v === y ? ' selected' : '') + '>' + v + '</option>').join('');
    const monthOpts = '<option value=""' + (m === 0 ? ' selected' : '') + '>Месяц</option>' +
      ECON_MONTHS.map((label, i) => '<option value="' + (i + 1) + '"' + (i + 1 === m ? ' selected' : '') + '>' + esc(label) + '</option>').join('');
    return '<div class="econ-tabs econ-nav" role="group" aria-label="Экономика · выбор месяца">' +
      '<button type="button" class="econ-tab econ-nav-dash' + (isDash ? ' active' : '') + '" aria-pressed="' + (isDash ? 'true' : 'false') + '" data-econ-tab="dashboard">Дашборд</button>' +
      '<label class="econ-pick"><span class="econ-pick-label">Год</span><select class="econ-input econ-pick-select" data-econ-nav="year" aria-label="Год">' + yearOpts + '</select></label>' +
      '<label class="econ-pick"><span class="econ-pick-label">Месяц</span><select class="econ-input econ-pick-select" data-econ-nav="month" aria-label="Месяц">' + monthOpts + '</select></label>' +
    '</div>';
  }
  function econDashboardHtml(model, report) {
    let html = econKpisHtml(model.year.total);
    if (report) html += econChartsBlockHtml('econDashCharts', report, econChartPeriod, { periodPicker: true, prefix: 'econDash' });
    html += '<div class="section-card econ-sheet" id="econDashSummary">' +
      '<div class="card-head"><div><div class="card-title">Экономика · ' + esc(ECON_PERIOD_TITLE) + ' · по дизайнерам</div>' +
      '<div class="card-sub">Как лист «Экономика»: сумма заключенных договоров, себестоимость, доходность и рентабельность. Итого — суммы по строкам, рентабельность — средняя по дизайнерам.</div></div></div>' +
      econDesignerTable(model.year.rows, model.year.total) +
    '</div>';
    html += '<div class="section-card econ-sheet" id="econDashMonths">' +
      '<div class="card-head"><div><div class="card-title">Статистика · по месяцам</div>' +
      '<div class="card-sub">Как лист «Статистика New»: доходность и расход (себестоимость) по месяцам с июня 2026 по декабрь 2027.</div></div></div>' +
      econMonthsTable(model) +
    '</div>';
    return html;
  }
  function econMonthHtml(mo, report) {
    const mi = mo.month - 1;
    const out = !!mo.outOfPeriod;
    let html = '';
    if (out) html += '<div class="order-empty" id="econMonthOutOfPeriod">Нет данных за выбранный период: месяц вне периода экономики (' + esc(ECON_PERIOD_TITLE) + ').</div>';
    html += econKpisHtml(mo.total);
    if (report) {
      const ym = mo.key || (mo.year + '-' + pad2(mo.month));
      const rb = report.months.find(b => b.ym === ym);
      if (rb && (rb.incomeAmount !== 0 || rb.exp.total !== 0 || rb.exp.checksTotal !== 0)) html += econChartsBlockHtml('econMonthCharts', report, ym, { periodPicker: false, prefix: 'econMonth' });
    }
    html += '<div class="section-card econ-sheet" id="econMonthSummary">' +
      '<div class="card-head"><div><div class="card-title">Экономика · ' + esc(mo.label) + '</div>' +
      '<div class="card-sub">Лист «Экономика ' + esc(ECON_MONTHS[mi]) + '»: строки дизайнеров и «Итого».</div></div>' +
      '<span class="count-chip">' + mo.items.length + ' ' + plural(mo.items.length, ['изделие', 'изделия', 'изделий']) + '</span></div>' +
      econDesignerTable(mo.rows, mo.total) +
    '</div>';
    html += '<div class="section-card econ-sheet" id="econMonthItems">' +
      '<div class="card-head"><div><div class="card-title">Изделия за ' + esc(mo.label) + '</div>' +
      '<div class="card-sub">Позиции с сохранённым «Заполни», попавшие в этот месяц.</div></div></div>';
    if (!mo.items.length) {
      html += '<div class="order-empty">' + (out
        ? 'В ' + esc(mo.label) + ' нет данных за выбранный период: месяц вне периода экономики (' + esc(ECON_PERIOD_TITLE) + ').'
        : 'В ' + esc(mo.label) + ' пока нет изделий для экономики. Сохраните «Заполни» у изделия с датой этого месяца — оно появится здесь.') + '</div>';
    } else {
      mo.items.slice().sort((a, b) => (b.amount - a.amount) || 0).forEach(rec => { html += econItemHtml(rec); });
    }
    html += '</div>';
    return html;
  }
  // ---------- «Экономика»: разделы как в AppSheet (Доходы, Расходы, Прибыль, Сотрудники %, Статусы, Статистика, Экономика сотрудники) ----------
  const ECON_SECTIONS = [
    ['dashboard', 'Дашборд'], ['incomes', 'Доходы'], ['expenses', 'Расходы'], ['profit', 'Прибыль'],
    ['staff', 'Сотрудники %'], ['statuses', 'Статусы'], ['stats', 'Статистика'], ['employees', 'Экономика сотрудники']
  ];
  function econSectionsHtml(current) {
    return '<div class="econ-sections" role="tablist" aria-label="Разделы экономики">' +
      ECON_SECTIONS.map(s => '<button type="button" role="tab" class="econ-section-tab' + (current === s[0] ? ' active' : '') +
        '" aria-selected="' + (current === s[0] ? 'true' : 'false') + '" data-econ-section="' + s[0] + '">' + esc(s[1]) + '</button>').join('') +
    '</div>';
  }
  function renderEconomyTab() {
    if (!isOwner()) return '';
    const sec = ECON_SECTIONS.some(s => s[0] === econSection) ? econSection : 'dashboard';
    let html = '<div class="tab-page econ-page">' +
      '<div class="page-head"><div><div class="page-title">Экономика</div>' +
      '<div class="page-sub">Как в AppSheet: доходы, расходы, прибыль, сотрудники, статусы, статистика и дашборд. Доступно только Андрею и Павлу.</div></div></div>' +
      econSectionsHtml(sec);
    if (sec === 'dashboard') {
      const model = econBuildModel();
      const report = econBuildReport();
      let cur = String(econTab || 'dashboard');
      if (cur !== 'dashboard' && !econNavTabValid(cur)) cur = 'dashboard';
      html += econTabsHtml(cur);
      if (cur === 'dashboard') {
        html += econDashboardHtml(model, report);
        html += econTransferHtml();
        html += econExportHtml();
      } else {
        const y = Number(cur.slice(0, 4)), m = Number(cur.slice(5, 7));
        html += econMonthHtml(model.months[cur] || econEmptyMonth(y, m), report);
      }
    } else {
      const report = econBuildReport();
      if (sec === 'incomes') html += econIncomesSection(report);
      else if (sec === 'expenses') html += econExpensesSection(report);
      else if (sec === 'profit') html += econProfitSection(report);
      else if (sec === 'staff') html += econStaffSection(report);
      else if (sec === 'statuses') html += econStatusesSection(report);
      else if (sec === 'stats') html += econStatsSection(report);
      else if (sec === 'employees') html += econEmployeesSection(report);
    }
    html += '</div>';
    return html;
  }

  // ----- Построение отчёта по всем месяцам, где есть данные (доходы, расходы, заказы) -----
  function econYm(y, m) { return y + '-' + pad2(m); }
  function econMonthMeta(y, m) {
    return { ym: econYm(y, m), y: y, m: m, label: ECON_MONTHS[m - 1] + ' ' + y, short: ECON_MONTHS_SHORT[m - 1] + ' ' + String(y).slice(-2) };
  }
  function econDateBucket(iso, fallbackTs) {
    const p = parseIsoDate(iso);
    if (p) return { y: p.y, m: p.m };
    const d = new Date(Number(fallbackTs) || Date.now());
    return { y: d.getFullYear(), m: d.getMonth() + 1 };
  }
  function econOrderMonth(order) {
    const o = normalizeOrder((order && order.order) || {});
    const p = parseIsoDate(o.date) || parseIsoDate(o.installDate);
    if (p) return { y: p.y, m: p.m };
    const d = new Date(Number((order && (order.updatedAt || order.createdAt)) || Date.now()));
    return { y: d.getFullYear(), m: d.getMonth() + 1 };
  }
  // Название изделия для статистики «Изделия» / «Доход изделия» (как в книге «Экономика Renovation.xlsx»).
  function econProductName(item) {
    const cat = item && item.cat;
    const inputs = (item && item.inputs) || {};
    if (cat === 'roman') return 'Римская штора';
    if (cat === 'curtains') return 'Штора';
    if (cat === 'uni2' || cat === 'uni2dn' || cat === 'screen') return 'Uni2';
    if (cat === 'role') return 'Роль';
    if (cat === 'plisse') return 'Плиссе';
    if (cat === 'blinds' || cat === 'blindsAll') return 'Жалюзи';
    if (cat === 'masks') return /плиссе/i.test(String(inputs.product || '')) ? 'Плиссе' : 'Москитка';
    if (cat === 'cafe') return 'Кафе';
    if (cat === 'free') return String(inputs.product || '').trim() || 'Свободная форма';
    const e = PROFILE_ENGINES[(item && item.profile) || 'andrei'] || PROFILE_ENGINES.andrei;
    return (e.CATEGORIES[cat] && e.CATEGORIES[cat].title) || String(cat || 'Прочее');
  }
  function econOrderIncomeRows() {
    const rows = [];
    liveOrders().forEach(o => {
      (o.items || []).forEach(it => {
        if (!it.economy || !Number(it.economy.readyAt)) return;
        const view = orderItemView(o, it);
        const amount = orderItemContractAmount(it, view);
        const cost = orderItemCost(view);
        const f = normalizeOrder(o.order || {});
        const mon = econItemMonth(o, it);
        const dk = econDesignerKey(o);
        const designer = (ECON_DESIGNER_ROWS.find(r => r.key === dk) || {}).label || '';
        const ready = new Date(Number(it.economy.readyAt) || Date.now());
        const fallbackIso = ready.getFullYear() + '-' + pad2(ready.getMonth() + 1) + '-' + pad2(ready.getDate());
        const dateIso = parseIsoDate(f.date) ? f.date : (parseIsoDate(f.installDate) ? f.installDate : fallbackIso);
        rows.push({
          id: 'ord:' + o.id + ':' + it.id, source: 'order', orderId: o.id, itemId: it.id,
          designerKey: dk, designer: designer, address: String(f.address || '').trim(),
          dateIso: dateIso, ym: econYm(mon.y, mon.m), monthY: mon.y, monthM: mon.m,
          product: econProductName(view), itemTitle: itemDisplayName(view),
          amount: amount, cost: cost, income: amount - cost,
          status: orderStatusDisplay(f.status), comment: String((it.order || {}).comment || '')
        });
      });
    });
    return rows;
  }
  function econManualIncomeRows() {
    return (db.incomes || []).filter(r => !r.deleted).map(r => {
      const mon = econDateBucket(r.date, r.updatedAt);
      const dk = econDesignerKey({ order: { designer: r.designer } });
      return {
        id: 'man:' + r.id, source: 'manual', recId: r.id,
        designerKey: r.designer ? dk : '', designer: r.designer || '',
        address: r.address || '', dateIso: r.date || '', ym: econYm(mon.y, mon.m), monthY: mon.y, monthM: mon.m,
        product: r.product || 'Прочее', itemTitle: r.product || 'Доход',
        amount: r.amount, cost: r.cost, income: r.amount - r.cost,
        status: normalizeOrderStatus(r.status) || 'Договор', comment: r.comment || ''
      };
    });
  }
  // Расходы: канонизация категории/наименования по формулам листа «Расходы детализация».
  function econExpenseCanon(category, name) {
    let c = String(category || '').trim();
    let n = String(name || '').trim();
    if (/^Допю\s+затраты$/i.test(n)) n = 'Доп. затраты';
    if (c === 'Чек') return { category: c, name: '' };
    const names = ECON_EXP_CATS[c];
    if (!names || names.indexOf(n) < 0) return null;
    return { category: c, name: n };
  }
  function econEmptyExpBucket() {
    const ads = {};
    ECON_ADS.forEach(a => { ads[a] = 0; });
    return {
      checks: { 'Нал': 0, 'Безнал': 0, 'Карта': 0 }, checksTotal: 0,
      groups: { postoyannye: 0, taxes: 0, nalichnye: 0, instagram: 0, reklama: 0, marketing: 0, dop: 0, transport: 0 },
      names: {},
      tax: { check: 0, reklama: 0, zp: 0, zpBaseDirector: 0, zpBaseDesigner: 0 },
      ads: ads,
      total: 0, allSum: 0, count: 0
    };
  }
  function econAddExpenseToBucket(b, rec) {
    const amt = N(rec.amount);
    b.allSum += amt; b.count++;
    const canon = econExpenseCanon(rec.category, rec.name);
    if (!canon) return;
    if (canon.category === 'Чек') {
      if (rec.check && b.checks[rec.check] !== undefined) { b.checks[rec.check] += amt; b.checksTotal += amt; }
      return;
    }
    const grp = ECON_PROFIT_CATS.find(g => g.cat === canon.category);
    if (!grp) return;
    b.groups[grp.key] += amt;
    b.names[canon.name] = (b.names[canon.name] || 0) + amt;
    if (canon.category === 'Безналичные') {
      if (canon.name === 'ЗП директор') b.tax.zpBaseDirector += amt;
      else if (canon.name === 'ЗП дизайнер') b.tax.zpBaseDesigner += amt;
    }
    if (canon.category === 'Реклама') {
      b.ads[canon.name] = (b.ads[canon.name] || 0) + amt;
    }
  }
  function econFinishExpBucket(b) {
    // Формулы листа «Расходы детализация»: L=(B+C+D)*6%, M=(W+X)*20%, N=(E+F)*45%.
    b.tax.check = (b.checks['Нал'] + b.checks['Безнал'] + b.checks['Карта']) * 0.06;
    b.tax.reklama = ((b.ads['Реклама instagram'] || 0) + (b.ads['Реклама контекст'] || 0)) * 0.20;
    b.tax.zp = (b.tax.zpBaseDirector + b.tax.zpBaseDesigner) * 0.45;
    b.groups.taxes = b.tax.check + b.tax.reklama + b.tax.zp;
    b.total = ECON_PROFIT_CATS.reduce((s, g) => s + b.groups[g.key], 0);
    return b;
  }
  function econBuildReport() {
    // В «Экономику» входят данные с июня 2026 по декабрь 2027 (тот же период, что дашборд и месячные вкладки).
    const periodOf = (iso, fallbackTs) => { const d = econDateBucket(iso, fallbackTs); return econYm(d.y, d.m); };
    const incomeRows = econOrderIncomeRows().concat(econManualIncomeRows()).filter(r => econInPeriod(r.ym));
    const expenseRows = (db.expenses || []).filter(r => !r.deleted).filter(r => econInPeriod(periodOf(r.date, r.updatedAt)));
    const orderRows = liveOrders().map(o => {
      const f = normalizeOrder(o.order || {});
      const mon = econOrderMonth(o);
      return { order: o, ym: econYm(mon.y, mon.m), y: mon.y, m: mon.m, status: f.status || '' };
    }).filter(r => econInPeriod(r.ym));
    const seeds = {};
    const addMonth = (y, m) => { if (y && m >= 1 && m <= 12) { const ym = econYm(y, m); if (!seeds[ym]) seeds[ym] = { y: y, m: m }; } };
    incomeRows.forEach(r => addMonth(r.monthY, r.monthM));
    expenseRows.forEach(r => { const d = econDateBucket(r.date, r.updatedAt); addMonth(d.y, d.m); });
    orderRows.forEach(r => addMonth(r.y, r.m));
    const yms = Object.keys(seeds).sort();
    const months = yms.map(ym => {
      const meta = econMonthMeta(seeds[ym].y, seeds[ym].m);
      return {
        ym: ym, y: meta.y, m: meta.m, label: meta.label, short: meta.short,
        incomeAmount: 0, incomeCost: 0, incomeProfit: 0, incomeRate: null, incomes: [],
        exp: econEmptyExpBucket(),
        statuses: { dogovor: 0, neZakl: 0, all: 0 }
      };
    });
    const monthMap = {};
    months.forEach(b => { monthMap[b.ym] = b; });
    incomeRows.forEach(r => {
      const b = monthMap[r.ym]; if (!b) return;
      b.incomes.push(r);
      b.incomeAmount += r.amount; b.incomeCost += r.cost; b.incomeProfit += r.income;
    });
    months.forEach(b => { b.incomeRate = b.incomeAmount !== 0 ? b.incomeProfit / b.incomeAmount : null; });
    expenseRows.forEach(r => {
      const d = econDateBucket(r.date, r.updatedAt);
      const b = monthMap[econYm(d.y, d.m)]; if (!b) return;
      econAddExpenseToBucket(b.exp, r);
    });
    months.forEach(b => econFinishExpBucket(b.exp));
    orderRows.forEach(r => {
      const b = monthMap[r.ym]; if (!b) return;
      b.statuses.all++;
      if (r.status === 'Договор') b.statuses.dogovor++;
      else b.statuses.neZakl++;
    });
    // Дизайнеры × месяцы и за всё время
    const emptyDes = () => { const o = {}; ECON_DESIGNER_ROWS.forEach(r => { o[r.key] = econEmptyBucket(); }); return o; };
    const desByMonth = {};
    months.forEach(b => { desByMonth[b.ym] = emptyDes(); });
    const desAll = emptyDes();
    incomeRows.forEach(r => {
      if (!r.designerKey) return;
      const target = desByMonth[r.ym];
      if (target && target[r.designerKey]) econAddBucket(target[r.designerKey], r.amount, r.cost);
      if (desAll[r.designerKey]) econAddBucket(desAll[r.designerKey], r.amount, r.cost);
    });
    function finishDes(bucket) {
      const rows = ECON_DESIGNER_ROWS.map(r => {
        const b = bucket[r.key];
        return { key: r.key, label: r.label, amount: b.amount, cost: b.cost, income: b.income, profitability: econRateOf(b) };
      });
      const tot = { amount: 0, cost: 0, income: 0 };
      rows.forEach(r => { tot.amount += r.amount; tot.cost += r.cost; tot.income += r.income; });
      const total = { amount: tot.amount, cost: tot.cost, income: tot.income, profitability: econAvgRate(rows) };
      return { rows: rows, total: total };
    }
    months.forEach(b => { b.designers = finishDes(desByMonth[b.ym]); });
    const designersAll = finishDes(desAll);
    // Итоги (все месяцы)
    const expTotals = econEmptyExpBucket();
    months.forEach(b => {
      expTotals.allSum += b.exp.allSum; expTotals.count += b.exp.count;
      ECON_CHECK_TYPES.forEach(t => { expTotals.checks[t] += b.exp.checks[t]; });
      expTotals.checksTotal += b.exp.checksTotal;
      ECON_PROFIT_CATS.forEach(g => { expTotals.groups[g.key] += b.exp.groups[g.key]; });
      ECON_ADS.forEach(a => { expTotals.ads[a] += b.exp.ads[a] || 0; });
      Object.keys(b.exp.names || {}).forEach(n => { expTotals.names[n] = (expTotals.names[n] || 0) + b.exp.names[n]; });
      expTotals.tax.check += b.exp.tax.check; expTotals.tax.reklama += b.exp.tax.reklama; expTotals.tax.zp += b.exp.tax.zp;
      expTotals.tax.zpBaseDirector += b.exp.tax.zpBaseDirector; expTotals.tax.zpBaseDesigner += b.exp.tax.zpBaseDesigner;
    });
    expTotals.total = ECON_PROFIT_CATS.reduce((s, g) => s + expTotals.groups[g.key], 0);
    const statusTotals = { dogovor: 0, neZakl: 0, all: 0 };
    const incTotals = { amount: 0, cost: 0, income: 0 };
    months.forEach(b => {
      Object.keys(statusTotals).forEach(k => { statusTotals[k] += b.statuses[k]; });
      incTotals.amount += b.incomeAmount; incTotals.cost += b.incomeCost; incTotals.income += b.incomeProfit;
    });
    const total = {
      incomeAmount: incTotals.amount, incomeCost: incTotals.cost, incomeProfit: incTotals.income,
      incomeRate: incTotals.amount !== 0 ? incTotals.income / incTotals.amount : null,
      exp: expTotals, profit: incTotals.amount - expTotals.total,
      profitRate: incTotals.amount !== 0 ? (incTotals.amount - expTotals.total) / incTotals.amount : null
    };
    // Изделия: фиксированный список + встретившиеся вручную
    const products = ECON_PRODUCTS.slice();
    incomeRows.forEach(r => { if (r.product && products.indexOf(r.product) < 0) products.push(r.product); });
    function productMatrix(field) {
      const out = {};
      products.forEach(p => { out[p] = {}; months.forEach(b => { out[p][b.ym] = 0; }); });
      incomeRows.forEach(r => {
        if (!out[r.product]) return;
        if (out[r.product][r.ym] === undefined) return;
        out[r.product][r.ym] += field === 'income' ? r.income : r.amount;
      });
      return out;
    }
    const productAmount = productMatrix('amount');
    const productIncome = productMatrix('income');
    // Реклама по месяцам
    const adsMatrix = {};
    ECON_ADS.forEach(a => {
      adsMatrix[a] = {};
      months.forEach(b => { adsMatrix[a][b.ym] = (b.exp.ads[a] || 0); });
    });
    // Сотрудники %: ставки (Оплата %, Топливо %) и начисления
    const staffRates = (db.econStaff && db.econStaff.rates) || {};
    const rateFor = key => { const r = staffRates[key] || {}; return { pay: Number(r.pay) || 0, fuel: Number(r.fuel) || 0 }; };
    const staffMonths = [];
    months.forEach(b => {
      ECON_DESIGNER_ROWS.forEach(dr => {
        const row = b.designers.rows.find(x => x.key === dr.key);
        const amount = row ? row.amount : 0;
        if (amount === 0) return;
        const rt = rateFor(dr.key);
        const salary = amount * rt.pay / 100;
        const fuel = amount * rt.fuel / 100;
        staffMonths.push({ ym: b.ym, monthLabel: b.short, key: dr.key, label: dr.label, amount: amount, pay: rt.pay, salary: salary, fuelRate: rt.fuel, fuel: fuel, total: salary + fuel });
      });
    });
    const staffAll = ECON_DESIGNER_ROWS.map(dr => {
      const rt = rateFor(dr.key);
      const row = designersAll.rows.find(x => x.key === dr.key);
      const amount = row ? row.amount : 0;
      const salary = amount * rt.pay / 100;
      const fuel = amount * rt.fuel / 100;
      return { key: dr.key, label: dr.label, amount: amount, pay: rt.pay, salary: salary, fuelRate: rt.fuel, fuel: fuel, total: salary + fuel };
    });
    const staffTotal = staffAll.reduce((o, r) => { o.amount += r.amount; o.salary += r.salary; o.fuel += r.fuel; o.total += r.total; return o; }, { amount: 0, salary: 0, fuel: 0, total: 0 });
    return {
      months: months, monthsMap: monthMap, incomes: incomeRows, expenses: expenseRows,
      products: products, productAmount: productAmount, productIncome: productIncome, adsMatrix: adsMatrix,
      designersAll: designersAll, statusTotals: statusTotals, totals: total,
      staffRates: staffRates, staffMonths: staffMonths, staffAll: staffAll, staffTotal: staffTotal
    };
  }

  // ----- Общие элементы форм и графиков -----
  function econOptions(list, selected) {
    const sel = selected == null ? '' : String(selected);
    const arr = list.slice();
    if (sel !== '' && arr.indexOf(sel) < 0) arr.unshift(sel);
    return arr.map(x => '<option value="' + esc(x) + '"' + (String(x) === sel ? ' selected' : '') + '>' + esc(x) + '</option>').join('');
  }
  function econFieldVal(name) {
    const el = document.querySelector('[data-econ-field="' + name + '"]');
    return el ? String(el.value == null ? '' : el.value).trim() : '';
  }
  function econParseAmount(s) {
    const t = String(s == null ? '' : s).replace(/\s|\u00a0/g, '').replace(',', '.');
    const n = Number(t);
    return Number.isFinite(n) ? n : 0;
  }
  function econEmptyNote(text) { return '<div class="order-empty">' + esc(text) + '</div>'; }
  function econSimpleBarsHtml(id, title, items) {
    if (!items.length) return '';
    const maxAbs = items.reduce((mx, it) => Math.max(mx, Math.abs(it.value)), 0);
    let html = '<div class="econ-chart" id="' + id + '"><div class="econ-chart-title">' + esc(title) + '</div><div class="econ-chart-rows">';
    items.forEach(it => {
      const v = it.value;
      const w = maxAbs > 0 ? Math.min(100, Math.abs(v) / maxAbs * 100) : 0;
      html += '<div class="econ-chart-row econ-chart-row-single"><div class="econ-chart-label">' + esc(it.label) + '</div>' +
        '<div class="econ-chart-track"><div class="econ-chart-bar ' + (it.cls || 's1') + (v < 0 ? ' neg' : '') + '" style="width:' + (v === 0 ? 0 : Math.max(2, w)).toFixed(2) + '%"></div></div>' +
        '<span class="econ-chart-value">' + (it.display != null ? esc(it.display) : fmtMoney(v)) + '</span></div>';
    });
    html += '</div></div>';
    return html;
  }
  function econGroupedChartHtml(id, title, series, months, opts) {
    if (!months.length || !series.length) return '';
    const fmtVal = (opts && opts.fmt) || fmtMoney;
    let maxAbs = 0;
    series.forEach(s => s.values.forEach(v => { maxAbs = Math.max(maxAbs, Math.abs(v)); }));
    let html = '<div class="econ-chart" id="' + id + '"><div class="econ-chart-title">' + esc(title) + '</div>' +
      '<div class="econ-chart-legend">' + series.map(s => '<span class="econ-legend-item"><i class="' + (s.cls || 's1') + '"></i>' + esc(s.name) + '</span>').join('') + '</div>' +
      '<div class="econ-chart-rows">';
    months.forEach((b, i) => {
      html += '<div class="econ-chart-row" data-chart-month="' + b.ym + '"><div class="econ-chart-label">' + esc(b.short) + '</div><div class="econ-chart-bars">';
      series.forEach(s => {
        const v = s.values[i] || 0;
        const w = maxAbs > 0 ? Math.min(100, Math.abs(v) / maxAbs * 100) : 0;
        html += '<div class="econ-chart-series"><div class="econ-chart-track"><div class="econ-chart-bar ' + (s.cls || 's1') + (v < 0 ? ' neg' : '') + '" style="width:' + (v === 0 ? 0 : Math.max(2, w)).toFixed(2) + '%"></div></div>' +
          '<span class="econ-chart-value">' + fmtVal(v) + '</span></div>';
      });
      html += '</div></div>';
    });
    html += '</div></div>';
    return html;
  }
  // ----- Графики дашборда и месячных вкладок (SVG/CSS без внешних библиотек, работают офлайн) -----
  const ECON_CHART_COLORS = {
    green: '#2f9e63', red: '#d9534f', blue: '#3b82c4', orange: '#e8913a', yellow: '#e8c547',
    teal: '#16a39a', purple: '#8f6bd6', pink: '#d95fb0', gray: '#9aa5a0'
  };
  const ECON_CAT_COLORS = {
    postoyannye: '#e8c547', taxes: '#d9534f', nalichnye: '#2f9e63', instagram: '#d95fb0',
    reklama: '#3b82c4', marketing: '#8f6bd6', dop: '#16a39a', transport: '#e8913a'
  };
  const ECON_CAT_SHORT = {
    postoyannye: 'Безналичные', taxes: 'Налоги', nalichnye: 'Наличные', instagram: 'Instagram',
    reklama: 'Реклама', marketing: 'Маркетинг', dop: 'Доп. расходы', transport: 'Транспортные'
  };
  const ECON_DESIGNER_COLORS = { andrei: '#3b82c4', designer1: '#8f6bd6', pavel: '#e8913a', tatiana: '#9b59d0', designer2: '#e8c547' };
  const ECON_ADS_COLORS = { 'Продвижение': '#d9534f', 'Реклама TikTok': '#3b82c4', 'Реклама instagram': '#d95fb0', 'Реклама контекст': '#e8913a' };
  function econValueShort(v) {
    const n = Number(v) || 0, a = Math.abs(n);
    const f = x => String(Math.round(x * 10) / 10).replace('.', ',');
    if (a >= 1000000) return f(n / 1000000) + ' млн';
    if (a >= 1000) return f(n / 1000) + ' тыс.';
    return fmtNum(Math.round(n * 100) / 100);
  }
  function econShortRub(v) { return econValueShort(v) + ' Br'; }
  function econNiceMax(v) {
    if (!(v > 0)) return 0;
    const exp = Math.pow(10, Math.floor(Math.log10(v)));
    const f = v / exp;
    return (f <= 1 ? 1 : f <= 2 ? 2 : f <= 2.5 ? 2.5 : f <= 5 ? 5 : 10) * exp;
  }
  function econTruncLabel(s, n) {
    const t = String(s == null ? '' : s);
    return t.length > n ? t.slice(0, n - 1) + '…' : t;
  }
  function econChartEmptyHtml() { return '<div class="econ-chart-empty">Нет данных за выбранный период</div>'; }
  function econPieBodyHtml(items, opts) {
    opts = opts || {};
    const list = (items || []).map(it => ({ label: it.label, value: Number(it.value) || 0, color: it.color || '#9aa5a0' })).filter(it => it.value > 0);
    const total = list.reduce((s, it) => s + it.value, 0);
    if (!(total > 0)) return null;
    const cx = 100, cy = 100, r = 94, inner = opts.donut ? 56 : 0;
    let angle = -Math.PI / 2;
    let paths = '';
    list.forEach(it => {
      const frac = it.value / total;
      const a0 = angle, a1 = angle + frac * Math.PI * 2;
      angle = a1;
      const pct = frac * 100;
      let d;
      if (frac >= 0.9999) {
        if (inner) d = 'M ' + cx + ' ' + (cy - r) + ' A ' + r + ' ' + r + ' 0 1 1 ' + (cx - 0.01) + ' ' + (cy - r) + ' Z M ' + cx + ' ' + (cy - inner) + ' A ' + inner + ' ' + inner + ' 0 1 0 ' + (cx - 0.01) + ' ' + (cy - inner) + ' Z';
        else d = 'M ' + cx + ' ' + (cy - r) + ' A ' + r + ' ' + r + ' 0 1 1 ' + (cx - 0.01) + ' ' + (cy - r) + ' Z';
      } else {
        const large = (a1 - a0) > Math.PI ? 1 : 0;
        const x0 = cx + r * Math.cos(a0), y0 = cy + r * Math.sin(a0);
        const x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
        if (inner) {
          const ix0 = cx + inner * Math.cos(a1), iy0 = cy + inner * Math.sin(a1);
          const ix1 = cx + inner * Math.cos(a0), iy1 = cy + inner * Math.sin(a0);
          d = 'M ' + x0.toFixed(2) + ' ' + y0.toFixed(2) + ' A ' + r + ' ' + r + ' 0 ' + large + ' 1 ' + x1.toFixed(2) + ' ' + y1.toFixed(2) +
            ' L ' + ix0.toFixed(2) + ' ' + iy0.toFixed(2) + ' A ' + inner + ' ' + inner + ' 0 ' + large + ' 0 ' + ix1.toFixed(2) + ' ' + iy1.toFixed(2) + ' Z';
        } else {
          d = 'M ' + cx + ' ' + cy + ' L ' + x0.toFixed(2) + ' ' + y0.toFixed(2) + ' A ' + r + ' ' + r + ' 0 ' + large + ' 1 ' + x1.toFixed(2) + ' ' + y1.toFixed(2) + ' Z';
        }
      }
      const title = it.label + ': ' + fmtMoney(it.value) + ' (' + String(Math.round(pct * 10) / 10).replace('.', ',') + ' %)';
      paths += '<path class="econ-pie-slice" d="' + d + '" fill="' + it.color + '" fill-rule="evenodd" stroke="#fff" stroke-width="1.6" data-slice="' + esc(it.label) + '" data-value="' + it.value + '"><title>' + esc(title) + '</title></path>';
      if (pct >= 7) {
        const mid = (a0 + a1) / 2;
        const lr = inner ? (r + inner) / 2 : r * 0.62;
        const lx = cx + lr * Math.cos(mid), ly = cy + lr * Math.sin(mid);
        paths += '<text x="' + lx.toFixed(1) + '" y="' + (ly + 3).toFixed(1) + '" text-anchor="middle" font-size="10.5" font-weight="800" fill="#fff">' + String(Math.round(pct * 10) / 10).replace('.', ',') + '%</text>';
      }
    });
    let center = '';
    if (opts.donut) {
      center = '<text x="100" y="97" text-anchor="middle" font-size="13" font-weight="800" fill="#1c2421">' + esc(econValueShort(total)) + '</text>' +
        '<text x="100" y="112" text-anchor="middle" font-size="8.5" font-weight="700" fill="#727a75">всего</text>';
    }
    const svg = '<svg class="econ-pie-svg" viewBox="0 0 200 200" role="img" aria-label="' + esc(opts.aria || 'Круговая диаграмма') + '">' + paths + center + '</svg>';
    const legend = '<div class="econ-pie-legend">' + list.map(it => {
      const pct = it.value / total * 100;
      return '<div class="econ-pie-row" data-slice="' + esc(it.label) + '" data-value="' + it.value + '">' +
        '<i style="background:' + it.color + '"></i><span class="econ-pie-name">' + esc(it.label) + '</span>' +
        '<span class="econ-pie-pct">' + String(Math.round(pct * 10) / 10).replace('.', ',') + '%</span>' +
        '<span class="econ-pie-val">' + esc(fmtMoney(it.value)) + '</span></div>';
    }).join('') + '</div>';
    return '<div class="econ-pie-wrap">' + svg + legend + '</div>';
  }
  function econVerticalBarsBodyHtml(items, opts) {
    opts = opts || {};
    const list = (items || []).map(it => ({ label: String(it.label == null ? '' : it.label), value: Number(it.value) || 0, color: it.color || ECON_CHART_COLORS.teal }));
    if (!list.some(it => it.value !== 0)) return null;
    const W = 360, H = 240, L = 44, R = 10, T = 26, B = 60;
    const plotW = W - L - R, plotH = H - T - B;
    const maxV = Math.max(0, ...list.map(it => it.value));
    const minV = Math.min(0, ...list.map(it => it.value));
    const top = econNiceMax(maxV);
    const bottom = -econNiceMax(-minV);
    const span = (top - bottom) || 1;
    const y = v => T + (top - v) / span * plotH;
    const base = y(0);
    let grid = '';
    for (let i = 0; i <= 4; i++) {
      const val = bottom + (top - bottom) * i / 4;
      const yy = y(val);
      grid += '<line x1="' + L + '" y1="' + yy.toFixed(1) + '" x2="' + (W - R) + '" y2="' + yy.toFixed(1) + '" stroke="#e7e1d8" stroke-width="1"' + (Math.abs(val) < 1e-9 ? '' : ' stroke-dasharray="3 3"') + '></line>' +
        '<text x="' + (L - 5) + '" y="' + (yy + 3.5).toFixed(1) + '" text-anchor="end" font-size="9.5" fill="#727a75">' + esc(econValueShort(val)) + '</text>';
    }
    const n = list.length;
    const slot = plotW / n;
    const bw = Math.max(5, Math.min(30, slot * 0.62));
    let bars = '';
    list.forEach((it, i) => {
      const v = it.value;
      const x = L + slot * i + (slot - bw) / 2;
      const yV = y(v);
      const topY = Math.min(base, yV);
      const h = Math.abs(yV - base);
      if (v !== 0) {
        bars += '<rect class="econ-vbar" x="' + x.toFixed(1) + '" y="' + topY.toFixed(1) + '" width="' + bw.toFixed(1) + '" height="' + Math.max(1.5, h).toFixed(1) + '" rx="' + Math.min(4, bw / 3).toFixed(1) + '" fill="' + it.color + '" data-label="' + esc(it.label) + '" data-value="' + v + '"><title>' + esc(it.label + ': ' + fmtMoney(v)) + '</title></rect>';
        const ly = v >= 0 ? Math.max(T - 5, topY - 4) : Math.min(T + plotH - 2, topY + h + 9);
        bars += '<text x="' + (x + bw / 2).toFixed(1) + '" y="' + ly.toFixed(1) + '" text-anchor="middle" font-size="' + (n > 7 ? 7.6 : 8.8) + '" font-weight="700" fill="#33413b">' + esc(econValueShort(v)) + '</text>';
      }
      const cx = x + bw / 2;
      const ly2 = H - B + 13;
      bars += '<text class="econ-xlabel" data-label="' + esc(it.label) + '" x="' + cx.toFixed(1) + '" y="' + ly2.toFixed(1) + '" text-anchor="end" font-size="9.2" font-weight="700" fill="#52605a" transform="rotate(-38 ' + cx.toFixed(1) + ' ' + ly2.toFixed(1) + ')">' + esc(econTruncLabel(it.label, 18)) + '</text>';
    });
    return '<svg class="econ-bars-svg" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + esc(opts.aria || 'Столбчатая диаграмма') + '">' +
      grid + '<line x1="' + L + '" y1="' + base.toFixed(1) + '" x2="' + (W - R) + '" y2="' + base.toFixed(1) + '" stroke="#b9c4bf" stroke-width="1.2"></line>' + bars + '</svg>';
  }
  function econHBarsBodyHtml(items) {
    const list = (items || []).map(it => ({ label: String(it.label == null ? '' : it.label), value: Number(it.value) || 0 })).filter(it => it.value > 0);
    if (!list.length) return null;
    list.sort((a, b) => b.value - a.value);
    const max = Math.max(...list.map(it => it.value));
    return '<div class="econ-hbars">' + list.map(it => {
      const w = max > 0 ? Math.max(2, it.value / max * 100) : 0;
      return '<div class="econ-hbar" data-hbar="' + esc(it.label) + '" data-value="' + it.value + '">' +
        '<span class="econ-hbar-label" title="' + esc(it.label) + '">' + esc(it.label) + '</span>' +
        '<span class="econ-hbar-track"><span class="econ-hbar-fill" style="width:' + w.toFixed(2) + '%"></span></span>' +
        '<span class="econ-hbar-val">' + esc(econShortRub(it.value)) + '</span></div>';
    }).join('') + '</div>';
  }
  // Данные для графиков: 'all' — весь период «Экономики» (июнь 2026 — декабрь 2027), 'YYYY-MM' — конкретный месяц.
  function econChartsData(report, period) {
    const months = report.months.filter(b => period === 'all' ? econInPeriod(b.ym) : b.ym === period);
    const prodAmt = {}, prodInc = {}, desAmt = {}, cats = {}, ads = {}, names = {}, tax = { check: 0, reklama: 0, zp: 0 };
    report.products.forEach(p => { prodAmt[p] = 0; prodInc[p] = 0; });
    ECON_DESIGNER_ROWS.forEach(r => { desAmt[r.key] = 0; });
    ECON_PROFIT_CATS.forEach(g => { cats[g.key] = 0; });
    ECON_ADS.forEach(a => { ads[a] = 0; });
    const d = { incomeAmount: 0, incomeCost: 0, incomeProfit: 0, expenses: 0, checks: 0 };
    months.forEach(b => {
      d.incomeAmount += b.incomeAmount; d.incomeCost += b.incomeCost; d.incomeProfit += b.incomeProfit;
      d.expenses += b.exp.total; d.checks += b.exp.checksTotal;
      tax.check += b.exp.tax.check; tax.reklama += b.exp.tax.reklama; tax.zp += b.exp.tax.zp;
      report.products.forEach(p => {
        prodAmt[p] += (report.productAmount[p] || {})[b.ym] || 0;
        prodInc[p] += (report.productIncome[p] || {})[b.ym] || 0;
      });
      ECON_DESIGNER_ROWS.forEach(r => {
        const row = (b.designers.rows || []).find(x => x.key === r.key);
        desAmt[r.key] += row ? row.amount : 0;
      });
      ECON_PROFIT_CATS.forEach(g => { cats[g.key] += (b.exp.groups && b.exp.groups[g.key]) || 0; });
      ECON_ADS.forEach(a => { ads[a] += (b.exp.ads && b.exp.ads[a]) || 0; });
      Object.keys(b.exp.names || {}).forEach(n => { names[n] = (names[n] || 0) + b.exp.names[n]; });
    });
    d.products = report.products.filter(p => ECON_PRODUCTS.indexOf(p) >= 0 || prodAmt[p] !== 0).map(p => ({ label: p, value: prodAmt[p], color: ECON_CHART_COLORS.teal }));
    d.productIncome = report.products.filter(p => ECON_PRODUCTS.indexOf(p) >= 0 || prodInc[p] !== 0).map(p => ({ label: p, value: prodInc[p], color: prodInc[p] < 0 ? ECON_CHART_COLORS.red : ECON_CHART_COLORS.blue }));
    d.designers = ECON_DESIGNER_ROWS.map(r => ({ label: r.label, value: desAmt[r.key], color: ECON_DESIGNER_COLORS[r.key] || ECON_CHART_COLORS.blue }));
    const nameItems = Object.keys(names).filter(n => names[n] > 0).map(n => ({ label: n, value: names[n] }));
    if (tax.check > 0) nameItems.push({ label: 'Налог на чек 6%', value: tax.check });
    if (tax.reklama > 0) nameItems.push({ label: 'Налог на рекламу 20%', value: tax.reklama });
    if (tax.zp > 0) nameItems.push({ label: 'Налог на ЗП 45%', value: tax.zp });
    d.expNames = nameItems;
    d.categories = ECON_PROFIT_CATS.map(g => ({ label: ECON_CAT_SHORT[g.key] || g.label, value: cats[g.key], color: ECON_CAT_COLORS[g.key] }));
    d.ads = ECON_ADS.map(a => ({ label: a, value: ads[a], color: ECON_ADS_COLORS[a] }));
    return d;
  }
  function econChartsBlockHtml(id, report, period, opts) {
    opts = opts || {};
    if (!econChartPeriodValid(period)) period = 'all';
    const curMeta = econChartPeriodMeta(period);
    const scopeLabel = curMeta.label;
    const scopeShort = curMeta.short;
    const prefix = opts.prefix || 'econDash';
    const data = econChartsData(report, period);
    let cards = '';
    const card = (key, kind, title, sub, body) => {
      cards += '<div class="econ-chart-card" id="' + prefix + 'Chart' + key + '" data-chart="' + kind + '" data-scope="' + esc(period) + '">' +
        '<div class="econ-chart-card-head"><div class="econ-chart-card-title">' + esc(title) + '<span class="econ-chart-scope">' + esc(scopeShort) + '</span></div>' +
        '<div class="econ-chart-card-sub">' + esc(sub) + '</div></div>' +
        (body || econChartEmptyHtml()) + '</div>';
    };
    card('IncomeExpense', 'income-expense', 'Доход / расход', 'Доходы и расходы за период, Br', econPieBodyHtml([
      { label: 'Доход', value: data.incomeAmount, color: ECON_CHART_COLORS.green },
      { label: 'Расход', value: data.expenses, color: ECON_CHART_COLORS.red }
    ], { aria: 'Диаграмма: доход и расход' }));
    card('Products', 'products', 'Изделия', 'Сумма договоров по видам изделий, Br', econVerticalBarsBodyHtml(data.products, { aria: 'Диаграмма: изделия' }));
    card('ProductIncome', 'product-income', 'Доход изделия', 'Доходность (сумма − себестоимость) по видам изделий, Br', econVerticalBarsBodyHtml(data.productIncome, { aria: 'Диаграмма: доход изделия' }));
    card('Designers', 'designers', 'Сотрудники', 'Сумма договоров по дизайнерам, Br', econVerticalBarsBodyHtml(data.designers, { aria: 'Диаграмма: сотрудники' }));
    card('ExpenseStats', 'expense-stats', 'Статистика расходы', 'Расходы по статьям и налоги, Br', econHBarsBodyHtml(data.expNames));
    card('ExpenseCategories', 'expense-categories', 'Стат. расход по категориям', 'Доля 8 групп расходов', econPieBodyHtml(data.categories, { aria: 'Диаграмма: расходы по категориям' }));
    card('Ads', 'ads', 'Реклама', 'Расходы на рекламу, Br', econPieBodyHtml(data.ads, { donut: true, aria: 'Диаграмма: реклама' }));
    let head = '<div class="econ-charts-head"><div><div class="econ-charts-title">Графики · ' + esc(scopeLabel) + '</div>' +
      '<div class="econ-charts-sub">Как дашборд AppSheet: доход и расход, изделия, доход изделия, сотрудники, статистика расходов, категории и реклама.</div></div>';
    if (opts.periodPicker) {
      const groupsHtml = ECON_CHART_YEARS.map(y =>
        '<optgroup label="' + y + '">' +
        econChartPeriods().filter(p => p.y === y).map(p =>
          '<option value="' + esc(p.ym) + '"' + (period === p.ym ? ' selected' : '') + '>' + esc(p.label) + '</option>'
        ).join('') + '</optgroup>'
      ).join('');
      head += '<select class="econ-input econ-chart-period" data-econ-chart-period aria-label="Период графиков: месяц и год">' +
        '<option value="all"' + (period === 'all' ? ' selected' : '') + '>Весь период · ' + esc(ECON_PERIOD_TITLE) + '</option>' +
        groupsHtml + '</select>';
    }
    head += '</div>';
    return '<div class="econ-charts" id="' + id + '">' + head + '<div class="econ-charts-grid">' + cards + '</div></div>';
  }
  // Матрица «строка × месяцы + Итого» (как листы «Изделия», «Расходы по категориям», «Сотрудники», «Реклама»).
  function econMatrixHtml(id, firstHeader, rows, months, cellFn) {
    if (!months.length || !rows.length) return econEmptyNote('Пока нет данных по месяцам.');
    let html = '<div class="econ-table-wrap"><table class="econ-table econ-table-matrix" id="' + id + '"><thead><tr><th>' + esc(firstHeader) + '</th>' +
      months.map(m => '<th>' + esc(m.short) + '</th>').join('') + '<th>Итого</th></tr></thead><tbody>';
    rows.forEach(r => {
      let total = 0; let cells = '';
      months.forEach(m => {
        const c = cellFn(r, m);
        total += c.v;
        cells += '<td class="' + (c.cls || '') + '">' + c.text + '</td>';
      });
      html += '<tr data-matrix-row="' + esc(r.key) + '"><td>' + esc(r.label) + '</td>' + cells +
        '<td class="' + econProfClass(total) + '" data-matrix-total="1">' + fmtMoney(total) + '</td></tr>';
    });
    html += '</tbody></table></div>';
    return html;
  }

  // ----- Раздел «Доходы» -----
  function econIncomeFormHtml() {
    const editing = econEditIncomeId ? (db.incomes || []).find(r => r.id === econEditIncomeId) : null;
    const v = editing || { date: todayIso(), designer: 'Андрей', address: '', product: 'Штора', amount: '', cost: '', status: 'Договор', comment: '' };
    const designers = ECON_DESIGNER_ROWS.map(r => r.label);
    const products = ECON_PRODUCTS.slice();
    if (v.product && products.indexOf(v.product) < 0) products.push(v.product);
    return '<div class="section-card econ-form-card" id="econIncomeForm">' +
      '<div class="card-head"><div><div class="card-title">' + (editing ? 'Изменить доход' : 'Добавить доход вручную') + '</div>' +
      '<div class="card-sub">Доходы из заказов появляются автоматически после «Заполни»; здесь можно внести доход, которого нет в заказах.</div></div></div>' +
      '<div class="econ-form-grid">' +
        '<label class="econ-field"><span class="econ-field-label">Дата</span><input class="econ-input" type="date" data-econ-field="date" value="' + esc(v.date || '') + '"></label>' +
        '<label class="econ-field"><span class="econ-field-label">Дизайнер</span><select class="econ-input" data-econ-field="designer">' + econOptions(designers, v.designer || 'Андрей') + '</select></label>' +
        '<label class="econ-field"><span class="econ-field-label">Изделие</span><select class="econ-input" data-econ-field="product">' + econOptions(products, v.product || 'Штора') + '</select></label>' +
        '<label class="econ-field"><span class="econ-field-label">Статус</span><select class="econ-input" data-econ-field="status">' + econOptions(WS_STATUSES, normalizeOrderStatus(v.status) || 'Договор') + '</select></label>' +
        '<label class="econ-field econ-field-wide"><span class="econ-field-label">Адрес</span><input class="econ-input" type="text" data-econ-field="address" value="' + esc(v.address || '') + '" placeholder="Адрес объекта"></label>' +
        '<label class="econ-field"><span class="econ-field-label">Сумма договора, Br</span><input class="econ-input" type="number" inputmode="decimal" step="0.01" min="0" data-econ-field="amount" value="' + esc(v.amount === '' || v.amount == null ? '' : String(v.amount)) + '" placeholder="0"></label>' +
        '<label class="econ-field"><span class="econ-field-label">Себестоимость, Br</span><input class="econ-input" type="number" inputmode="decimal" step="0.01" min="0" data-econ-field="cost" value="' + esc(v.cost === '' || v.cost == null ? '' : String(v.cost)) + '" placeholder="0"></label>' +
        '<label class="econ-field econ-field-wide"><span class="econ-field-label">Комментарий</span><input class="econ-input" type="text" data-econ-field="comment" value="' + esc(v.comment || '') + '"></label>' +
      '</div>' +
      '<div class="econ-form-actions">' +
        '<button type="button" class="btn small primary" data-econ-action="income-save">' + (editing ? 'Сохранить доход' : 'Добавить доход') + '</button>' +
        (editing ? '<button type="button" class="btn small outline" data-econ-action="income-cancel">Отмена</button>' : '') +
      '</div>' +
    '</div>';
  }
  function econIncomesSection(report) {
    const t = report.totals;
    let html = econIncomeFormHtml();
    html += '<div class="section-card econ-sheet" id="econIncomesCard">' +
      '<div class="card-head"><div><div class="card-title">Доходы</div>' +
      '<div class="card-sub">Как лист «Доходы»: дизайнер, адрес, дата, изделие, сумма договора, себестоимость, доходность, статус и рентабельность.</div></div>' +
      '<span class="count-chip">' + report.incomes.length + ' ' + plural(report.incomes.length, ['запись', 'записи', 'записей']) + '</span></div>' +
      '<div class="econ-kpis econ-kpis-4">' +
        '<div class="econ-kpi"><div class="econ-kpi-label">Сумма договоров</div><div class="econ-kpi-value" id="econIncomeKpiAmount">' + fmtMoney(t.incomeAmount) + '</div></div>' +
        '<div class="econ-kpi"><div class="econ-kpi-label">Себестоимость</div><div class="econ-kpi-value" id="econIncomeKpiCost">' + fmtMoney(t.incomeCost) + '</div></div>' +
        '<div class="econ-kpi"><div class="econ-kpi-label">Доходность</div><div class="econ-kpi-value ' + econProfClass(t.incomeProfit) + '" id="econIncomeKpiIncome">' + fmtMoney(t.incomeProfit) + '</div></div>' +
        '<div class="econ-kpi"><div class="econ-kpi-label">Рентабельность</div><div class="econ-kpi-value ' + econProfClass(t.incomeRate) + '" id="econIncomeKpiRate">' + fmtPct(t.incomeRate) + '</div></div>' +
      '</div>';
    if (!report.incomes.length) {
      html += econEmptyNote('Доходов пока нет. Доходы появляются из изделий заказов с сохранённым «Заполни» или добавляются вручную формой выше.');
    } else {
      html += '<div class="econ-table-wrap"><table class="econ-table econ-table-wide" id="econIncomesTable"><thead><tr>' +
        '<th>Дизайнер</th><th>Адрес</th><th>Дата</th><th>Изделие</th><th>Сумма договора</th><th>Себестоимость</th><th>Доходность</th><th>Статус</th><th>Рентабельность</th><th></th>' +
        '</tr></thead><tbody>';
      report.incomes.slice().sort((a, b) => String(b.dateIso || '').localeCompare(String(a.dateIso || '')) || (b.amount - a.amount)).forEach(r => {
        const rate = r.amount !== 0 ? r.income / r.amount : null;
        html += '<tr data-income-id="' + esc(r.id) + '" data-income-source="' + r.source + '">' +
          '<td>' + esc(r.designer || '—') + '</td>' +
          '<td>' + esc(r.address || '—') + '</td>' +
          '<td>' + esc(r.dateIso ? formatIsoRu(r.dateIso) : '—') + '</td>' +
          '<td>' + esc(r.itemTitle || r.product) + '</td>' +
          '<td data-cell="amount">' + fmtMoney(r.amount) + '</td>' +
          '<td data-cell="cost">' + fmtMoney(r.cost) + '</td>' +
          '<td data-cell="income" class="' + econProfClass(r.income) + '">' + fmtMoney(r.income) + '</td>' +
          '<td>' + esc(r.status || '—') + '</td>' +
          '<td data-cell="rate" class="' + econProfClass(rate) + '">' + fmtPct(rate) + '</td>' +
          '<td class="econ-cell-actions">' + (r.source === 'manual'
            ? '<button type="button" class="mini-label" data-econ-action="income-edit" data-id="' + esc(r.recId) + '">Изменить</button>' +
              '<button type="button" class="mini-label" data-econ-action="income-del" data-id="' + esc(r.recId) + '">Удалить</button>'
            : '<button type="button" class="mini-label" data-econ-action="open-order" data-order-id="' + esc(r.orderId) + '">Заказ</button>') +
          '</td></tr>';
      });
      html += '</tbody></table></div>';
    }
    html += '</div>';
    return html;
  }

  // ----- Раздел «Расходы» -----
  function econExpenseNameOptions(category, selected) {
    const names = ECON_EXP_CATS[category] || [];
    if (!names.length) return '<option value="">— (чек)</option>';
    const sel = selected || names[0];
    return names.map(n => '<option value="' + esc(n) + '"' + (n === sel ? ' selected' : '') + '>' + esc(n) + '</option>').join('');
  }
  function econExpenseFormHtml() {
    const editing = econEditExpenseId ? (db.expenses || []).find(r => r.id === econEditExpenseId) : null;
    const v = editing || { date: todayIso(), check: '', category: econExpFormCat || 'Безналичные', name: '', amount: '', comment: '' };
    const cat = ECON_EXP_CATS[v.category] ? v.category : 'Безналичные';
    return '<div class="section-card econ-form-card" id="econExpenseForm">' +
      '<div class="card-head"><div><div class="card-title">' + (editing ? 'Изменить расход' : 'Добавить расход') + '</div>' +
      '<div class="card-sub">Как лист «Расходы»: дата, чеки (Нал / Безнал / Карта), категория, наименование, сумма, комментарий. Категория «Чек» — это чеки для расчёта налога 6 %.</div></div></div>' +
      '<div class="econ-form-grid">' +
        '<label class="econ-field"><span class="econ-field-label">Дата</span><input class="econ-input" type="date" data-econ-field="date" value="' + esc(v.date || '') + '"></label>' +
        '<label class="econ-field"><span class="econ-field-label">Чеки</span><select class="econ-input" data-econ-field="check"><option value="">—' + '</option>' + econOptions(ECON_CHECK_TYPES, v.check || '') + '</select></label>' +
        '<label class="econ-field"><span class="econ-field-label">Категория расхода</span><select class="econ-input" data-econ-field="category">' + econOptions(ECON_EXP_CAT_ORDER, cat) + '</select></label>' +
        '<label class="econ-field"><span class="econ-field-label">Наименование расхода</span><select class="econ-input" data-econ-field="name">' + econExpenseNameOptions(cat, v.name) + '</select></label>' +
        '<label class="econ-field"><span class="econ-field-label">Сумма, Br</span><input class="econ-input" type="number" inputmode="decimal" step="0.01" min="0" data-econ-field="amount" value="' + esc(v.amount === '' || v.amount == null ? '' : String(v.amount)) + '" placeholder="0"></label>' +
        '<label class="econ-field"><span class="econ-field-label">Комментарий</span><input class="econ-input" type="text" data-econ-field="comment" value="' + esc(v.comment || '') + '"></label>' +
      '</div>' +
      '<div class="econ-form-actions">' +
        '<button type="button" class="btn small primary" data-econ-action="expense-save">' + (editing ? 'Сохранить расход' : 'Добавить расход') + '</button>' +
        (editing ? '<button type="button" class="btn small outline" data-econ-action="expense-cancel">Отмена</button>' : '') +
      '</div>' +
    '</div>';
  }
  function econExpensesSection(report) {
    const t = report.totals.exp;
    let html = econExpenseFormHtml();
    html += '<div class="section-card econ-sheet" id="econExpensesCard">' +
      '<div class="card-head"><div><div class="card-title">Расходы</div>' +
      '<div class="card-sub">Журнал расходов. Налоги (6 % чеков, 20 % рекламы instagram/контекст, 45 % ЗП директора и дизайнера) считаются автоматически в «Прибыли» и «Статистике».</div></div>' +
      '<span class="count-chip" id="econExpenseTotal">' + report.expenses.length + ' ' + plural(report.expenses.length, ['запись', 'записи', 'записей']) + '</span></div>' +
      '<div class="econ-kpis econ-kpis-4">' +
        '<div class="econ-kpi"><div class="econ-kpi-label">Расходов в журнале</div><div class="econ-kpi-value" id="econExpKpiSum">' + fmtMoney(t.allSum) + '</div></div>' +
        '<div class="econ-kpi"><div class="econ-kpi-label">В отчёте (без чеков)</div><div class="econ-kpi-value" id="econExpKpiReport">' + fmtMoney(t.total) + '</div></div>' +
        '<div class="econ-kpi"><div class="econ-kpi-label">Чеки (Нал/Безнал/Карта)</div><div class="econ-kpi-value" id="econExpKpiChecks">' + fmtMoney(t.checksTotal) + '</div></div>' +
        '<div class="econ-kpi"><div class="econ-kpi-label">Налоги (расчёт)</div><div class="econ-kpi-value" id="econExpKpiTaxes">' + fmtMoney(t.groups.taxes) + '</div></div>' +
      '</div>';
    if (!report.expenses.length) {
      html += econEmptyNote('Расходов пока нет. Добавьте первую запись формой выше.');
    } else {
      html += '<div class="econ-table-wrap"><table class="econ-table econ-table-wide" id="econExpensesTable"><thead><tr>' +
        '<th>Дата</th><th>Чеки</th><th>Категория расхода</th><th>Наименование расхода</th><th>Сумма</th><th>Комментарий</th><th></th>' +
        '</tr></thead><tbody>';
      report.expenses.slice().sort((a, b) => String(b.date || '').localeCompare(String(a.date || '')) || (b.updatedAt - a.updatedAt)).forEach(r => {
        html += '<tr data-expense-id="' + esc(r.id) + '">' +
          '<td>' + esc(r.date ? formatIsoRu(r.date) : '—') + '</td>' +
          '<td>' + esc(r.check || '—') + '</td>' +
          '<td>' + esc(r.category || '—') + '</td>' +
          '<td>' + esc(r.name || '—') + '</td>' +
          '<td data-cell="amount">' + fmtMoney(N(r.amount)) + '</td>' +
          '<td>' + esc(r.comment || '—') + '</td>' +
          '<td class="econ-cell-actions">' +
            '<button type="button" class="mini-label" data-econ-action="expense-edit" data-id="' + esc(r.id) + '">Изменить</button>' +
            '<button type="button" class="mini-label" data-econ-action="expense-del" data-id="' + esc(r.id) + '">Удалить</button>' +
          '</td></tr>';
      });
      html += '</tbody></table></div>';
    }
    html += '</div>';
    return html;
  }

  // ----- Раздел «Прибыль» -----
  function econProfitSection(report) {
    const cats = ECON_PROFIT_CATS;
    let html = '<div class="section-card econ-sheet" id="econProfitCard">' +
      '<div class="card-head"><div><div class="card-title">Прибыль по месяцам</div>' +
      '<div class="card-sub">Как лист «Прибыль»: Доходы (сумма договоров) минус все расходы (8 категорий). Налоги — расчётные (6 % чеков, 20 % рекламы instagram и контекста, 45 % ЗП директора и дизайнера). Чеки показаны отдельно и в расходы не входят.</div></div></div>';
    if (!report.months.length) {
      html += econEmptyNote('Нет данных для расчёта прибыли. Добавьте доходы или расходы.');
    } else {
      html += '<div class="econ-table-wrap"><table class="econ-table econ-table-wide" id="econProfitTable"><thead><tr>' +
        '<th>Месяц</th><th>Доходы</th>' + cats.map(c => '<th>' + esc(c.label) + '</th>').join('') +
        '<th>Итого все расходы</th><th>Прибыль</th><th>Чек нал</th><th>Чек безнал</th><th>Чек карта</th></tr></thead><tbody>';
      report.months.forEach(b => {
        const e = b.exp;
        const profit = b.incomeAmount - e.total;
        html += '<tr data-month="' + b.ym + '"><td>' + esc(b.label) + '</td>' +
          '<td data-cell="income">' + fmtMoney(b.incomeAmount) + '</td>' +
          cats.map(c => '<td data-cell="cat-' + c.key + '">' + fmtMoney(e.groups[c.key]) + '</td>').join('') +
          '<td data-cell="expenses">' + fmtMoney(e.total) + '</td>' +
          '<td data-cell="profit" class="' + econProfClass(profit) + '">' + fmtMoney(profit) + '</td>' +
          '<td data-cell="check-nal">' + fmtMoney(e.checks['Нал']) + '</td>' +
          '<td data-cell="check-beznal">' + fmtMoney(e.checks['Безнал']) + '</td>' +
          '<td data-cell="check-karta">' + fmtMoney(e.checks['Карта']) + '</td></tr>';
      });
      const t = report.totals, te = t.exp;
      html += '<tr class="total" data-month="total"><td>Итого</td><td data-cell="income">' + fmtMoney(t.incomeAmount) + '</td>' +
        cats.map(c => '<td data-cell="cat-' + c.key + '">' + fmtMoney(te.groups[c.key]) + '</td>').join('') +
        '<td data-cell="expenses">' + fmtMoney(te.total) + '</td>' +
        '<td data-cell="profit" class="' + econProfClass(t.profit) + '">' + fmtMoney(t.profit) + '</td>' +
        '<td data-cell="check-nal">' + fmtMoney(te.checks['Нал']) + '</td>' +
        '<td data-cell="check-beznal">' + fmtMoney(te.checks['Безнал']) + '</td>' +
        '<td data-cell="check-karta">' + fmtMoney(te.checks['Карта']) + '</td></tr>';
      html += '</tbody></table></div>';
      html += econGroupedChartHtml('econChartProfit', 'Динамика: доходы, расходы и прибыль', [
        { name: 'Доходы', cls: 's1', values: report.months.map(b => b.incomeAmount) },
        { name: 'Расходы', cls: 's2', values: report.months.map(b => b.exp.total) },
        { name: 'Прибыль', cls: 's3', values: report.months.map(b => b.incomeAmount - b.exp.total) }
      ], report.months);
      html += '<div class="econ-note">Итого прибыль: <b class="' + econProfClass(t.profit) + '" id="econProfitTotal">' + fmtMoney(t.profit) + '</b> · рентабельность: <b>' + fmtPct(t.profitRate) + '</b></div>';
    }
    html += '</div>';
    return html;
  }

  // ----- Раздел «Сотрудники %» -----
  function econStaffSection(report) {
    let html = '<div class="section-card econ-sheet" id="econStaffRates">' +
      '<div class="card-head"><div><div class="card-title">Сотрудники %</div>' +
      '<div class="card-sub">Ставки как в листе «ЗП»: «Оплата %» и «Топливо %» от суммы договоров сотрудника. ЗП сотрудника = сумма договоров × Оплата % / 100; Топливо = сумма договоров × Топливо % / 100.</div></div></div>' +
      '<div class="econ-table-wrap"><table class="econ-table econ-table-rates"><thead><tr><th>Сотрудник</th><th>Оплата %</th><th>Топливо %</th></tr></thead><tbody>';
    ECON_DESIGNER_ROWS.forEach(r => {
      const rt = (report.staffRates && report.staffRates[r.key]) || { pay: 0, fuel: 0 };
      html += '<tr data-staff-rate="' + r.key + '"><td>' + esc(r.label) + '</td>' +
        '<td><input class="econ-input econ-input-sm" type="number" inputmode="decimal" step="0.1" min="0" data-econ-rate="pay" data-designer="' + r.key + '" value="' + esc(String(Number(rt.pay) || 0)) + '"></td>' +
        '<td><input class="econ-input econ-input-sm" type="number" inputmode="decimal" step="0.1" min="0" data-econ-rate="fuel" data-designer="' + r.key + '" value="' + esc(String(Number(rt.fuel) || 0)) + '"></td></tr>';
    });
    html += '</tbody></table></div>' +
      '<div class="econ-form-actions"><button type="button" class="btn small primary" data-econ-action="staff-save">Сохранить проценты</button></div>' +
    '</div>';

    // Сводка по сотрудникам (все месяцы)
    html += '<div class="section-card econ-sheet" id="econStaffSummaryCard">' +
      '<div class="card-head"><div><div class="card-title">Расчёт ЗП по сотрудникам</div>' +
      '<div class="card-sub">Суммы договоров по сотрудникам за все месяцы и начисления по сохранённым процентам.</div></div></div>' +
      '<div class="econ-table-wrap"><table class="econ-table econ-table-wide" id="econStaffSummary"><thead><tr>' +
      '<th>Сотрудник</th><th>Сумма договоров</th><th>Оплата %</th><th>ЗП сотрудника</th><th>Топливо %</th><th>Топливо</th><th>Итого начислено</th>' +
      '</tr></thead><tbody>';
    report.staffAll.forEach(r => {
      html += '<tr data-staff-row="' + r.key + '"><td>' + esc(r.label) + '</td>' +
        '<td data-cell="amount">' + fmtMoney(r.amount) + '</td>' +
        '<td data-cell="pay">' + fmtNum(r.pay) + ' %</td>' +
        '<td data-cell="salary">' + fmtMoney(r.salary) + '</td>' +
        '<td data-cell="fuelRate">' + fmtNum(r.fuelRate) + ' %</td>' +
        '<td data-cell="fuel">' + fmtMoney(r.fuel) + '</td>' +
        '<td data-cell="total">' + fmtMoney(r.total) + '</td></tr>';
    });
    html += '<tr class="total" data-staff-row="total"><td>Итого</td><td data-cell="amount">' + fmtMoney(report.staffTotal.amount) + '</td><td>—</td>' +
      '<td data-cell="salary">' + fmtMoney(report.staffTotal.salary) + '</td><td>—</td>' +
      '<td data-cell="fuel">' + fmtMoney(report.staffTotal.fuel) + '</td>' +
      '<td data-cell="total">' + fmtMoney(report.staffTotal.total) + '</td></tr>';
    html += '</tbody></table></div></div>';

    // По месяцам
    html += '<div class="section-card econ-sheet" id="econStaffMonthsCard">' +
      '<div class="card-head"><div><div class="card-title">ЗП по месяцам</div>' +
      '<div class="card-sub">Начисления по сотрудникам за каждый месяц, где есть доходы сотрудника.</div></div></div>';
    if (!report.staffMonths.length) {
      html += econEmptyNote('Пока нет доходов сотрудников для расчёта ЗП.');
    } else {
      html += '<div class="econ-table-wrap"><table class="econ-table econ-table-wide" id="econStaffMonths"><thead><tr>' +
        '<th>Месяц</th><th>Сотрудник</th><th>Сумма договоров</th><th>Оплата %</th><th>ЗП сотрудника</th><th>Топливо %</th><th>Топливо</th><th>Итого начислено</th>' +
        '</tr></thead><tbody>';
      report.staffMonths.forEach(r => {
        html += '<tr data-staff-month="' + r.ym + '" data-staff-row="' + r.key + '"><td>' + esc(r.monthLabel) + '</td><td>' + esc(r.label) + '</td>' +
          '<td>' + fmtMoney(r.amount) + '</td><td>' + fmtNum(r.pay) + ' %</td><td>' + fmtMoney(r.salary) + '</td>' +
          '<td>' + fmtNum(r.fuelRate) + ' %</td><td>' + fmtMoney(r.fuel) + '</td><td>' + fmtMoney(r.total) + '</td></tr>';
      });
      html += '</tbody></table></div>';
    }
    html += '</div>';
    return html;
  }

  // ----- Раздел «Статусы» -----
  // Таблица статусов по месяцам: «Договор» (синий) и «Не заключен» (белый/серый). Используется в «Статусах» и «Статистике».
  function econStatusesTableHtml(months, totals, tableId) {
    let html = '<div class="econ-table-wrap"><table class="econ-table econ-table-statuses" id="' + tableId + '"><thead><tr>' +
      '<th>Месяц</th><th>Договор</th><th>Не заключен</th><th>Всего</th></tr></thead><tbody>';
    months.forEach(b => {
      const s = b.statuses;
      html += '<tr data-month="' + b.ym + '"><td>' + esc(b.label) + '</td>' +
        '<td data-cell="dogovor">' + s.dogovor + '</td><td data-cell="neZakl">' + s.neZakl + '</td>' +
        '<td data-cell="all">' + s.all + '</td></tr>';
    });
    html += '<tr class="total" data-month="total"><td>Итого</td><td data-cell="dogovor">' + totals.dogovor + '</td>' +
      '<td data-cell="neZakl">' + totals.neZakl + '</td><td data-cell="all">' + totals.all + '</td></tr>';
    html += '</tbody></table></div>';
    return html;
  }
  function econStatusesSection(report) {
    let html = '<div class="section-card econ-sheet" id="econStatusesCard">' +
      '<div class="card-head"><div><div class="card-title">Статусы по месяцам</div>' +
      '<div class="card-sub">Как лист «Статусы»: количество заказов (выездов) по месяцу заказа — «Договор» (синий) и «Не заключен» (белый/серый, включая заказы без статуса). Старые статусы перенесены: «Заключен» → «Договор», «Дожим» и «Не взят» → «Не заключен».</div></div></div>';
    if (!report.months.length) {
      html += econEmptyNote('Заказов пока нет — статусы появятся после создания заказов.');
    } else {
      html += econStatusesTableHtml(report.months, report.statusTotals, 'econStatusesTable');
    }
    html += '</div>';
    return html;
  }

  // ----- Раздел «Статистика»: все графики и таблицы по месяцам -----
  function econStatsSection(report) {
    if (!report.months.length) {
      return '<div class="section-card econ-sheet" id="econStatsCard"><div class="card-head"><div><div class="card-title">Статистика</div>' +
        '<div class="card-sub">Графики и таблицы по месяцам, в которых есть данные: доходы и расходы, статусы, изделия, доход изделия, расходы по категориям, сотрудники, реклама.</div></div></div>' +
        econEmptyNote('Данных пока нет — добавьте доходы или расходы, и статистика появится по всем месяцам с данными.') + '</div>';
    }
    const months = report.months;
    const t = report.totals;
    let html = '';

    // 1. Доходы и расходы (Статистика / Статистика New)
    html += '<div class="section-card econ-sheet" id="econStatsCard">' +
      '<div class="card-head"><div><div class="card-title">Статистика: доходы и расходы</div>' +
      '<div class="card-sub">Как листы «Статистика» и «Статистика New»: по месяцам с данными — доходы, расходы, прибыль и рентабельность.</div></div></div>' +
      '<div class="econ-table-wrap"><table class="econ-table" id="econStatsTable"><thead><tr>' +
      '<th>Месяц</th><th>Доходы</th><th>Расходы</th><th>Прибыль</th><th>Рентабельность</th></tr></thead><tbody>';
    months.forEach(b => {
      const profit = b.incomeAmount - b.exp.total;
      const rate = b.incomeAmount !== 0 ? profit / b.incomeAmount : null;
      html += '<tr data-month="' + b.ym + '"><td>' + esc(b.label) + '</td>' +
        '<td data-cell="income">' + fmtMoney(b.incomeAmount) + '</td>' +
        '<td data-cell="expenses">' + fmtMoney(b.exp.total) + '</td>' +
        '<td data-cell="profit" class="' + econProfClass(profit) + '">' + fmtMoney(profit) + '</td>' +
        '<td data-cell="rate" class="' + econProfClass(rate) + '">' + fmtPct(rate) + '</td></tr>';
    });
    html += '<tr class="total" data-month="total"><td>Итого</td><td data-cell="income">' + fmtMoney(t.incomeAmount) + '</td>' +
      '<td data-cell="expenses">' + fmtMoney(t.exp.total) + '</td>' +
      '<td data-cell="profit" class="' + econProfClass(t.profit) + '">' + fmtMoney(t.profit) + '</td>' +
      '<td data-cell="rate" class="' + econProfClass(t.profitRate) + '">' + fmtPct(t.profitRate) + '</td></tr>' +
      '</tbody></table></div>' +
      econGroupedChartHtml('econChartIncomeExpense', 'График: доходы и расходы по месяцам', [
        { name: 'Доходы', cls: 's1', values: months.map(b => b.incomeAmount) },
        { name: 'Расходы', cls: 's2', values: months.map(b => b.exp.total) }
      ], months) +
      '<div class="econ-stats-grid">' +
        econSimpleBarsHtml('econChartProfitMini', 'График: прибыль по месяцам', months.map(b => ({ label: b.short, value: b.incomeAmount - b.exp.total, cls: 's3' }))) +
      '</div>' +
    '</div>';

    // 1b. Статусы (те же цифры, что в разделе «Статусы»): по месяцам — договоров, не заключённых, всего + график.
    html += '<div class="section-card econ-sheet" id="econStatsStatusesCard">' +
      '<div class="card-head"><div><div class="card-title">Статистика: статусы по месяцам</div>' +
      '<div class="card-sub">Те же цифры, что в разделе «Статусы»: количество заказов по месяцу — «Договор» (синий) и «Не заключен» (белый/серый), всего.</div></div></div>' +
      econStatusesTableHtml(months, report.statusTotals, 'econStatsStatusesTable') +
      econGroupedChartHtml('econChartStatsStatuses', 'График: статусы по месяцам', [
        { name: 'Договор', cls: 'st-dogovor', values: months.map(b => b.statuses.dogovor) },
        { name: 'Не заключен', cls: 'st-nezakl', values: months.map(b => b.statuses.neZakl) }
      ], months, { fmt: v => String(Math.round(Number(v) || 0) + ' шт.') }) +
    '</div>';

    // 2. Изделия
    const productRows = report.products.map(p => ({ key: p, label: p }));
    const productTotals = report.products.map(p => ({ label: p, value: months.reduce((s, b) => s + ((report.productAmount[p] || {})[b.ym] || 0), 0), cls: 's1' })).filter(x => x.value !== 0);
    html += '<div class="section-card econ-sheet" id="econProductsCard">' +
      '<div class="card-head"><div><div class="card-title">Статистика: изделия</div>' +
      '<div class="card-sub">Как лист «Изделия»: сумма договоров по видам изделий и месяцам.</div></div></div>' +
      econMatrixHtml('econProductsTable', 'Изделие', productRows, months, (row, b) => {
        const v = (report.productAmount[row.key] || {})[b.ym] || 0;
        return { v: v, text: fmtMoney(v) };
      }) +
      econSimpleBarsHtml('econChartProducts', 'График: сумма договоров по изделиям', productTotals) +
    '</div>';

    // 3. Доход изделия
    const productIncomeTotals = report.products.map(p => ({
      label: p, value: months.reduce((s, b) => s + ((report.productIncome[p] || {})[b.ym] || 0), 0),
      cls: months.reduce((s, b) => s + ((report.productIncome[p] || {})[b.ym] || 0), 0) < 0 ? 'neg' : 's3'
    })).filter(x => x.value !== 0);
    html += '<div class="section-card econ-sheet" id="econProductIncomeCard">' +
      '<div class="card-head"><div><div class="card-title">Статистика: доход изделия</div>' +
      '<div class="card-sub">Как лист «Изделия доходность»: доходность (сумма минус себестоимость) по видам изделий и месяцам.</div></div></div>' +
      econMatrixHtml('econProductIncomeTable', 'Изделие', productRows, months, (row, b) => {
        const v = (report.productIncome[row.key] || {})[b.ym] || 0;
        return { v: v, text: fmtMoney(v), cls: econProfClass(v) };
      }) +
      econSimpleBarsHtml('econChartProductIncome', 'График: доход по изделиям', productIncomeTotals) +
    '</div>';

    // 4. Расходы по категориям
    const catRows = ECON_PROFIT_CATS.map(c => ({ key: c.key, label: c.label }));
    const catTotals = ECON_PROFIT_CATS.map(c => ({ label: c.label, value: t.exp.groups[c.key], cls: 's2' })).filter(x => x.value !== 0);
    html += '<div class="section-card econ-sheet" id="econCategoriesCard">' +
      '<div class="card-head"><div><div class="card-title">Статистика: расходы по категориям</div>' +
      '<div class="card-sub">Как лист «Расходы по категориям и месяцам»: 8 категорий расходов (включая расчётные налоги) по месяцам. Чеки показываются отдельно в «Прибыли».</div></div></div>' +
      econMatrixHtml('econCategoryTable', 'Категория', catRows, months, (row, b) => {
        const v = b.exp.groups[row.key] || 0;
        return { v: v, text: fmtMoney(v) };
      }) +
      econSimpleBarsHtml('econChartCategories', 'График: расходы по категориям за всё время', catTotals) +
    '</div>';

    // 5. Сотрудники (доходы по дизайнерам)
    const staffRows = ECON_DESIGNER_ROWS.map(r => ({ key: r.key, label: r.label }));
    const staffTotals = ECON_DESIGNER_ROWS.map(r => {
      const row = report.designersAll.rows.find(x => x.key === r.key);
      return { label: r.label, value: row ? row.amount : 0, cls: 's1' };
    }).filter(x => x.value !== 0);
    html += '<div class="section-card econ-sheet" id="econStaffStatsCard">' +
      '<div class="card-head"><div><div class="card-title">Статистика: сотрудники</div>' +
      '<div class="card-sub">Как лист «Сотрудники»: сумма договоров по дизайнерам и месяцам.</div></div></div>' +
      econMatrixHtml('econStaffStatsTable', 'Сотрудник', staffRows, months, (row, b) => {
        const found = b.designers.rows.find(x => x.key === row.key);
        const v = found ? found.amount : 0;
        return { v: v, text: fmtMoney(v) };
      }) +
      econSimpleBarsHtml('econChartStaffStats', 'График: сумма договоров по сотрудникам', staffTotals) +
    '</div>';

    // 6. Реклама
    const adsRows = ECON_ADS.map(a => ({ key: a, label: a }));
    const adsTotals = ECON_ADS.map(a => ({ label: a, value: t.exp.ads[a] || 0, cls: 's2' })).filter(x => x.value !== 0);
    html += '<div class="section-card econ-sheet" id="econAdsCard">' +
      '<div class="card-head"><div><div class="card-title">Статистика: реклама</div>' +
      '<div class="card-sub">Как лист «Расходы на рекламу»: Продвижение, Реклама TikTok, Реклама instagram, Реклама контекст по месяцам.</div></div></div>' +
      econMatrixHtml('econAdsTable', 'Реклама', adsRows, months, (row, b) => {
        const v = (report.adsMatrix[row.key] && report.adsMatrix[row.key][b.ym]) || 0;
        return { v: v, text: fmtMoney(v) };
      }) +
      econSimpleBarsHtml('econChartAds', 'График: расходы на рекламу', adsTotals) +
    '</div>';

    return html;
  }

  // ----- Раздел «Экономика сотрудники» -----
  function econEmployeesSection(report) {
    let sel = econEmpMonth !== 'all' && report.monthsMap[econEmpMonth] ? econEmpMonth : 'all';
    let html = '<div class="section-card econ-sheet" id="econEmployeesCard">' +
      '<div class="card-head"><div><div class="card-title">Экономика сотрудники</div>' +
      '<div class="card-sub">Как листы «Экономика» и «Экономика <месяц>»: по дизайнерам — сумма заключенных договоров, сумма себестоимости, сумма доходности и рентабельность. Итого — суммы по строкам, рентабельность — средняя по дизайнерам.</div></div></div>';
    html += '<div class="econ-filters econ-emp-months" role="tablist" aria-label="Месяц">' +
      '<button type="button" class="econ-filter' + (sel === 'all' ? ' active' : '') + '" data-econ-emp-month="all">Все месяцы</button>' +
      report.months.map(b => '<button type="button" class="econ-filter' + (sel === b.ym ? ' active' : '') + '" data-econ-emp-month="' + b.ym + '">' + esc(b.short) + '</button>').join('') +
      '</div>';
    let rows, total, title;
    if (sel === 'all') {
      rows = report.designersAll.rows; total = report.designersAll.total; title = 'Все месяцы';
    } else {
      const mo = report.monthsMap[sel];
      rows = mo.designers.rows; total = mo.designers.total; title = mo.label;
    }
    html += '<div class="econ-subhead" id="econEmployeesSummaryTitle">' + esc(title) + '</div>' +
      '<div id="econEmployeesSummary">' + econDesignerTable(rows, total) + '</div>';
    if (!report.months.length) {
      html += econEmptyNote('Доходов пока нет — таблица заполнится после появления доходов по месяцам.');
    }
    html += '</div>';

    html += '<div class="section-card econ-sheet" id="econEmployeesMonthsCard">' +
      '<div class="card-head"><div><div class="card-title">Сотрудники по месяцам</div>' +
      '<div class="card-sub">Сумма заключенных договоров по сотрудникам и месяцам (как лист «Сотрудники»).</div></div></div>' +
      econMatrixHtml('econEmployeesMonths', 'Сотрудник', ECON_DESIGNER_ROWS.map(r => ({ key: r.key, label: r.label })), report.months, (row, b) => {
        const found = b.designers.rows.find(x => x.key === row.key);
        const v = found ? found.amount : 0;
        return { v: v, text: fmtMoney(v) };
      }) +
    '</div>';
    return html;
  }
  function renderTariffsView() {
    const pTitle = PROFILE_TITLES[state.profile] || 'Андрей';
    const titleEl = $('#tariffsTitle');
    if (titleEl) titleEl.textContent = 'Тарифы · профиль ' + pTitle;
    $('#tariffsBody').innerHTML = renderTariffsTab();
  }
  function openTariffs() {
    if (!state) return;
    renderTariffsView();
    $('#tariffsView').classList.add('open');
    $('#tariffsView').setAttribute('aria-hidden', 'false');
    $('#tariffsBody').scrollTop = 0;
    updateFabVisibility();
  }
  function closeTariffs() {
    const el = $('#tariffsView');
    if (el) { el.classList.remove('open'); el.setAttribute('aria-hidden', 'true'); }
    updateFabVisibility();
  }

  // ---------- Тарифы ----------
  function renderTariffsTab() {
    const e = engFor();
    const schema = e.TARIFF_SCHEMA || [];
    const pTitle = PROFILE_TITLES[state.profile] || 'Андрей';
    let html = '<div class="tab-page">' +
      '<div class="tariff-intro">' + icon('info') + '<div>Профиль расчёта: <b>' + esc(pTitle) + '</b>. Здесь собраны базовые цены и коэффициенты этого профиля. Изменения сохраняются в профиле пользователя «' + esc((currentUser() || {}).name || '') + '» и сразу учитываются в расчётах. Справочные таблицы (роль, Uni2, кронштейны и т.д.) встроены в приложение.</div></div>' +
      '<div class="section-card">' +
        '<div class="card-title">Режим расчёта</div>' +
        '<div class="toggle-row" style="border-bottom:none;padding-bottom:2px">' +
          '<div class="toggle-text">' +
            '<div class="toggle-label">Исправлять ошибки формул</div>' +
            '<div class="toggle-hint">Выкл. — расчёт буквально по формулам таблицы и AppSheet, значения совпадают с исходником. Вкл. — исправленные варианты спорных формул (итог со скидками категорий, надбавки без двойного счёта и т.п.).</div>' +
          '</div>' +
          '<label class="switch"><input type="checkbox" data-setting="fixExcelBugs"' + (fixBugs() ? ' checked' : '') + '><span class="slider"></span></label>' +
        '</div>' +
      '</div>';
    schema.forEach(group => {
      html += '<div class="section-card tariff-group">' +
        '<div class="tariff-group-title">' + esc(group.title) + '</div>' +
        '<div class="tariff-group-hint">' + esc(group.hint || '') + '</div>';
      (group.fields || []).forEach(([key, label, unit]) => {
        const val = state.tariffs[group.id] && state.tariffs[group.id][key] != null ? state.tariffs[group.id][key] : '';
        html += '<div class="tariff-row"><div class="tariff-label">' + esc(label) + '</div>' +
          '<div class="tariff-ctrl"><input class="tariff-input" type="text" inputmode="decimal" autocomplete="off" data-tariff-group="' + group.id + '" data-tariff-key="' + key + '" value="' + esc(val) + '" aria-label="' + esc(label) + '"><span class="tariff-unit">' + esc(unit || '') + '</span></div></div>';
      });
      html += '</div>';
    });
    html += '<button class="btn outline block" data-action="reset-tariffs">' + icon('reset') + ' Сбросить тарифы к исходным</button>' +
      '<div class="section-card" style="margin-top:14px">' +
        '<div class="card-title">Что изменилось по сравнению с отдельными приложениями</div>' +
        '<ul class="notes-list">' +
          '<li><b>Один калькулятор — два профиля расчёта:</b> «Андрей» (Андрей и Павел) и «Татьяна» (Татьяна). У каждого профиля свои категории, формулы, справочники и тарифы; данные пользователей хранятся отдельно.</li>' +
          '<li><b>«Заполни» и «Спецификация» — у каждого изделия заказа.</b> Общих вкладок больше нет: кнопки находятся на карточке изделия в расчете (раздел «Калькулятор»), на карточке изделия в заказе и в редакторе изделия. Общие поля заказа (адрес, клиент, даты, статус, дизайнер, предоплата, курс) хранятся в заказе, сумма изделия, комментарий монтажнику и навеска — у каждого изделия заказа.</li>' +
          '<li><b>Расчет и заказы разделены.</b> Расчет — временный расчёт: очистка расчета и удаление расчётных изделий не удаляют заказы, «Заполни» и спецификации. Один заказ — один адрес; в нём может быть несколько разных изделий и до ' + MAX_ORDER_CAT + ' одинаковых (одной категории) с разными размерами и тканями. Новые изделия добавляются в уже существующий заказ.</li>' +
          '<li><b>Дизайнеры в заказах:</b> Андрей, Павел, Татьяна, «Дизайнер 1», «Дизайнер 2».</li>' +
          '<li><b>Тексты спецификаций по формулам таблиц:</b> римские шторы, шторы, плиссе, Роль (Uni2 Свободные), Uni2, Uni2 ДН, Жалюзи. Для москиток текст собирается приложением по полям формы (в книге формула листа «Спецификация москитки» ошибочно ссылается на «Заполни Плиссе»). Списки значений «Заполни» взяты из xlsx, различия профилей Андрея и Татьяны учтены.</li>' +
          '<li><b>СКРИН, Жалюзи ALL, Кафе:</b> в исходных таблицах AppSheet для этих категорий нет формы «Заполни» и текста спецификации — сохраняются только поля заказа изделия.</li>' +
          '<li><b>«Ссылка», «Календарь», «Экономика»:</b> заказ можно передать ссылкой или кодом (данные внутри, офлайн). Календарь показывает заказы по дате монтажа (или дате заказа). «Экономика» доступна только Андрею и Павлу: туда попадают изделия, по которым сохранено «Заполни», с отметкой «Передано» и выгрузкой.</li>' +
          '<li>Доступ к калькулятору: Андрей (1111), Павел (2222, полный доступ), Татьяна (3333). Заказы Татьяны видны Андрею и Павлу, а Татьяна видит только свои заказы.</li>' +
        '</ul>' +
      '</div>' +
    '</div>';
    return html;
  }

  // ---------- «Заполни» (общие поля заказа) ----------
  function orderInputHtml(key, label, value, opts) {
    opts = opts || {};
    return '<label class="field' + (opts.full ? ' full' : '') + '"><span class="field-label">' + esc(label) + '</span>' +
      '<div class="input-wrap"><input class="order-input" type="' + (opts.type || 'text') + '"' + (opts.inputmode ? ' inputmode="' + opts.inputmode + '"' : '') + ' autocomplete="off" data-order="' + key + '" value="' + esc(value == null ? '' : value) + '"' + (opts.placeholder ? ' placeholder="' + esc(opts.placeholder) + '"' : '') + '></div></label>';
  }
  function orderStatusHtml(value) {
    return '<label class="field"><span class="field-label">Статус</span><div class="select-wrap"><select class="select-input" data-order="status">' + orderStatusSelectOptions(value) + '</select></div></label>';
  }
  function orderDesignerHtml(value) {
    const opts = ['<option value="">Не выбран</option>'].concat(WS_DESIGNERS.map(s => '<option value="' + esc(s) + '"' + (value === s ? ' selected' : '') + '>' + esc(s) + '</option>')).join('');
    return '<label class="field"><span class="field-label">Дизайнер</span><div class="select-wrap"><select class="select-input" data-order="designer">' + opts + '</select></div></label>';
  }
  function orderTextareaHtml(key, label, value, placeholder) {
    return '<label class="field full"><span class="field-label">' + esc(label) + '</span><textarea class="text-area" rows="3" data-order="' + key + '" placeholder="' + esc(placeholder || '') + '">' + esc(value == null ? '' : value) + '</textarea></label>';
  }
  function renderWsForm() {
    if (!wsWorking) return;
    const item = wsWorking.item, cat = item.cat, o = wsWorking.order, ws = wsWorking.ws, inp = item.inputs || {};
    let html = '';
    // Поля заказа: общие (адрес, клиент, даты, статус, дизайнер, предоплата, курс) хранятся
    // в заказе, сумма изделия / комментарий / навеска — у этого изделия заказа.
    html += '<div class="section-card" style="margin-bottom:12px">' +
      '<div class="card-head"><div><div class="card-title">Заказ</div><div class="card-sub">Общие поля заказа — для всех изделий этого адреса; сумма изделия, комментарий и навеска — для этого изделия. Хранятся в заказе, а не в расчете.</div></div>' +
      '<button class="mini-link" data-ws-action="order-from-smeta">Из расчета</button></div>' +
      '<div class="order-grid">' +
        orderInputHtml('customer', 'Клиент / ID клиента', o.customer, { placeholder: 'Фамилия или код клиента' }) +
        orderDesignerHtml(o.designer) +
        orderStatusHtml(o.status) +
        orderInputHtml('date', 'Дата', o.date, { type: 'date' }) +
        orderInputHtml('installDate', 'Дата монтажа', o.installDate, { type: 'date' }) +
        orderInputHtml('address', 'Адрес', o.address, { full: true, placeholder: 'Город, улица, дом, квартира' }) +
        orderTextareaHtml('comment', 'Комент монтажнику', o.comment, 'Например: крепление к потолку в нишу…') +
        orderInputHtml('amount', 'Сумма изделия', o.amount, { inputmode: 'decimal', placeholder: '0' }) +
        orderInputHtml('prepay', 'Предоплата', o.prepay, { inputmode: 'decimal', placeholder: '0' }) +
        orderInputHtml('rate', 'Курс', o.rate, { inputmode: 'decimal', placeholder: '3' }) +
        (cat === 'curtains' ?
          '<div class="toggle-row" style="grid-column:1/-1;border-bottom:none;border-top:1px solid var(--line);margin-top:2px">' +
            '<div class="toggle-text"><div class="toggle-label">Навеска</div><div class="toggle-hint">Для штор: «Да» — в спецификацию выводится стоимость навески для дизайнера: (гардина + портьера) × 8 + подкладка × 4. «Нет» — навеска 0 Br.</div></div>' +
            '<label class="switch"><input type="checkbox" data-order-toggle="naveska"' + (o.naveska ? ' checked' : '') + '><span class="slider"></span></label>' +
          '</div>' : '') +
      '</div>' +
    '</div>';
    // Поля категории
    if (wsCategorySupported(cat)) {
      html += '<div class="form-card">';
      const fields = WS_FIELDS[cat] || [];
      fields.forEach(f => {
        if (f.type === 'section') {
          html += '<div class="form-section"><div class="section-title">' + esc(f.label) + '</div>' + (f.hint ? '<div class="section-hint">' + esc(f.hint) + '</div>' : '') + '</div>';
          return;
        }
        if (f.show && !f.show(ws, inp)) return;
        if (f.type === 'toggle') {
          html += '<div class="toggle-row"><div class="toggle-text"><div class="toggle-label">' + esc(f.label) + '</div>' + (f.hint ? '<div class="toggle-hint">' + esc(f.hint) + '</div>' : '') + '</div>' +
            '<label class="switch"><input type="checkbox" data-wskey="' + f.key + '"' + (ws[f.key] ? ' checked' : '') + '><span class="slider"></span></label></div>';
        } else if (f.type === 'select') {
          const cur = String(ws[f.key] == null ? '' : ws[f.key]);
          let list = wsFieldOptions(f, item.profile || state.profile).slice();
          if (f.emptyLabel != null) list.unshift({ value: '', label: f.emptyLabel });
          if (!list.some(x => String(x.value) === cur)) list.unshift({ value: cur, label: cur || '—' });
          const opts = list.map(x => '<option value="' + esc(x.value) + '"' + (String(x.value) === cur ? ' selected' : '') + '>' + esc(x.label) + '</option>').join('');
          html += '<label class="field"><span class="field-label">' + esc(f.label) + '</span><div class="select-wrap"><select class="select-input" data-wskey="' + f.key + '">' + opts + '</select></div>' + (f.hint ? '<span class="field-hint">' + esc(f.hint) + '</span>' : '') + '</label>';
        } else {
          const val = ws[f.key] == null ? '' : String(ws[f.key]);
          html += '<label class="field"><span class="field-label">' + esc(f.label) + '</span><div class="input-wrap">' +
            '<input type="text"' + (f.type === 'number' ? ' inputmode="decimal"' : '') + ' autocomplete="off" data-wskey="' + f.key + '" value="' + esc(val) + '"' + (f.placeholder ? ' placeholder="' + esc(f.placeholder) + '"' : '') + '>' +
            (f.unit ? '<span class="unit">' + esc(f.unit) + '</span>' : '') + '</div>' +
            (f.hint ? '<span class="field-hint">' + esc(f.hint) + '</span>' : '') + '</label>';
        }
      });
      html += '</div>';
    } else {
      html += '<div class="section-card" style="margin-bottom:12px"><div class="card-title">Форма «Заполни» для этой категории</div>' +
        '<div class="card-sub">' + (cat === 'free'
          ? 'Для «Свободной формы» отдельная форма «Заполни» не нужна: название, количество, сумма договора, себестоимость и остальные поля заполняются в самой «Свободной форме» изделия. Здесь сохраняются общие поля заказа и сумма изделия.'
          : 'В AppSheet для категории «' + esc(elsTitle(cat)) + '» нет отдельной формы «Заполни» — для изделия сохраняются общие поля заказа. Текст спецификации для этой категории не формируется.') + '</div></div>';
    }
    $('#wsForm').innerHTML = html;
  }
  function elsTitle(cat, profile) {
    const p = profile || (working && working.profile) || state.profile;
    const d = catsFor(p)[cat];
    return d ? d.title : cat;
  }
  function renderWsMetrics() {
    if (!wsWorking) return;
    const item = wsWorking.item, cat = item.cat, order = wsWorking.order;
    const rows = [];
    let footerLabel = '', footerValue = '—';
    if (cat === 'roman') {
      const m = wsRomanMetrics(item, wsWorking.ws);
      rows.push({ label: 'Метраж тюли для заказа', value: wsFmtRu(m.metre, 2) + ' м' });
      if (m.double) rows.push({ label: 'Метраж ночной шторы для заказа', value: wsFmtRu(m.nightMetre, 2) + ' м' });
      rows.push({ label: 'Кол-во барабанов', value: String(m.bars) + ' шт.' });
      rows.push({ label: 'Кол-во палочек', value: String(m.sticks) + ' шт. (в спецификации: ' + m.sticksSpec + ' пал)' });
      rows.push({ label: 'Цепь в спецификации', value: m.chainText || '—' });
      footerLabel = 'Метраж тюли';
      footerValue = wsFmtRu(m.metre, 2) + ' м';
    } else if (cat === 'curtains') {
      const m = wsCurtainsMetrics(item, wsWorking.ws, order);
      rows.push({ label: 'Метраж ' + (m.type === 'Гардина' ? 'гардины' : 'портьер') + ' для заказа', value: wsFmtRu(m.mainMetre, 3) + ' м' });
      if (m.hasLining) rows.push({ label: 'Метраж подкладки', value: m.liningInSpec ? wsFmtRu(m.liningMetre, 3) + ' м' : 'не выводится (переключатель выключен)' });
      rows.push({ label: 'Навеска для дизайнера', value: m.naveskaOn ? wsFmtRu(m.naveska, 3) + ' Br.' : '0 Br (навеска выключена)' });
      footerLabel = 'Метраж';
      footerValue = wsFmtRu(m.mainMetre + m.liningMetre, 3) + ' м';
    } else if (cat === 'plisse') {
      const v = item.inputs || {};
      rows.push({ label: 'Размеры', value: wsFmtRu(N(v.width)) + ' × ' + wsFmtRu(N(v.height)) + ' см' });
      rows.push({ label: 'Количество', value: wsFmtRu(N(v.qty)) + ' шт.' });
      const plFurn = String(wsWorking.ws.furniture || '').trim();
      rows.push({ label: 'Строка в спецификации', value: wsFmtRu(N(v.width)) + '\u2013' + wsFmtRu(N(v.height)) + ' (' + wsFmtRu(N(v.qty)) + 'шт)' + (plFurn ? ', ' + plFurn : '') });
      footerLabel = 'Количество';
      footerValue = wsFmtRu(N(v.qty)) + ' шт.';
    } else {
      rows.push({ label: 'Заполнено полей заказа', value: orderFilledCount(order) + ' из 11' });
      if (wsCategorySupported(cat)) rows.push({ label: 'Заполнено полей изделия', value: String(wsFilledCount(cat, wsWorking.ws)) });
      else rows.push({ label: 'Форма «Заполни»', value: 'нет в AppSheet — только поля заказа' });
      if (wsSpecSupported(cat)) {
        const tmp = {
          id: item.id, profile: wsWorking.orderRecord ? wsWorking.orderRecord.profile : (item.profile || state.profile),
          cat: cat, inputs: item.inputs || {}, ws: wsWorking.ws, order: wsWorking.order
        };
        const sp = buildItemSpec(tmp);
        rows.push({ label: 'Текст спецификации', value: sp.text ? 'готов — можно копировать' : 'пока не заполнено' });
      }
      footerLabel = 'Статус';
      footerValue = order.status || '—';
    }
    let html = '';
    if (!wsSpecSupported(cat)) {
      html += '<div class="spec-card"><div class="card-title">' + icon('info') + ' ' + (wsCategorySupported(cat) ? 'Спецификация в работе' : 'Спецификация не предусмотрена') + '</div>' +
        '<div class="card-sub">' + (wsCategorySupported(cat)
          ? 'Поля «Заполни» для этой категории сохраняются в изделии. Автоматическая сборка текста спецификации для неё не предусмотрена.'
          : (cat === 'free'
            ? 'Для «Свободной формы» текст спецификации не формируется: изделие, количество и сумма договора сохраняются в полях «Свободной формы» изделия заказа.'
            : 'В исходных таблицах AppSheet для категории «' + esc(elsTitle(cat)) + '» нет формы «Заполни» и текста спецификации. Сохраняются только общие поля заказа изделия.')) + '</div></div>';
    }
    if (rows.length) {
      const rowsHtml = rows.map(r => '<div class="break-row"><div class="break-label">' + esc(r.label) + '</div><div class="break-val">' + esc(r.value) + '</div></div>').join('');
      html += '<div class="break-card"><div class="break-head">' + icon('calc') + ' Расчётные поля (как в AppSheet)</div>' + rowsHtml + '</div>';
    }
    $('#wsMetrics').innerHTML = html;
    $('#wsFooterLabel').textContent = footerLabel;
    $('#wsFooterValue').textContent = footerValue;
  }
  function openWsForOrderItem(orderId, itemId) {
    const order = findOrder(orderId);
    const item = order ? order.items.find(x => x.id === itemId) : null;
    if (!order || !item) { toast('Изделие заказа не найдено'); return; }
    const prof = order.profile || item.profile || state.profile || 'andrei';
    const def = (PROFILE_ENGINES[prof] || PROFILE_ENGINES.andrei).CATEGORIES[item.cat];
    if (!def) return;
    const view = orderItemView(order, item);
    wsWorking = {
      orderRecord: order,
      item: item,
      ws: wsCategorySupported(item.cat) ? wsNormalize(item.cat, item.ws) : {},
      order: normalizeOrder(view.order)
    };
    const glyph = $('#wsGlyph');
    glyph.textContent = def.glyph;
    glyph.style.background = def.color;
    $('#wsTitle').textContent = 'Заполни · ' + def.title;
    const v = item.inputs || {};
    let params = '';
    if (item.cat === 'roman') params = 'Ширина ' + fmtNum(N(v.width)) + ' × высота ' + fmtNum(N(v.height)) + ' см · количество ' + fmtNum(N(v.qty)) + ' шт.';
    else if (item.cat === 'free') params = itemDisplayName(view) + (String(v.kind || '').trim() ? ' · ' + String(v.kind).trim() : '') + ' · сумма договора ' + fmtMoney(freeInputsAmount(v));
    else if (item.cat === 'curtains') params = (v.type || 'Штора') + ' · ' + fmtNum(N(v.width)) + ' × ' + fmtNum(N(v.height)) + ' см · коэффициент ' + String(v.k || '') + ' · количество ' + fmtNum(N(v.qty)) + ' шт.' + (isLining(v.lining) ? ' · с подкладкой' : '');
    else params = fmtNum(N(v.width)) + ' × ' + fmtNum(N(v.height)) + ' см · количество ' + fmtNum(N(v.qty)) + ' шт.';
    let note;
    if (item.cat === 'free') note = '«Свободная форма»: название, количество, сумма договора и себестоимость хранятся в полях изделия заказа и не зависят от расчета.';
    else if (!wsSpecSupported(item.cat)) note = 'Ширина, высота и количество берутся из параметров изделия в заказе. Поля заказа сохраняются в заказе и не зависят от расчета.';
    else if (item.cat === 'role' || item.cat === 'uni2' || item.cat === 'uni2dn') note = 'Ширина, высота и количество для спецификации берутся из полей формы (если поле пустое — из параметров изделия в заказе). Данные сохраняются в заказе и не зависят от расчета.';
    else note = 'Ширина, высота, количество, коэффициент и тип изделия берутся из параметров изделия в заказе. Данные «Заполни» сохраняются в заказе и не зависят от расчета.';
    $('#wsHint').innerHTML = '<div class="editor-hint">' + icon('info') + '<div><b>' + esc(itemDisplayName(view)) + '</b><br>' + esc(params) + '<br>' + esc(note) + '</div></div>';
    renderWsForm();
    renderWsMetrics();
    $('#wsBody').scrollTop = 0;
    $('#wsEditor').classList.add('open');
    $('#wsEditor').setAttribute('aria-hidden', 'false');
    updateFabVisibility();
  }
  function closeWsEditor() {
    const el = $('#wsEditor');
    if (el) { el.classList.remove('open'); el.setAttribute('aria-hidden', 'true'); }
    wsWorking = null;
    updateFabVisibility();
  }
  function saveWsEditor() {
    if (!wsWorking) return;
    const order = wsWorking.orderRecord, item = wsWorking.item, now = Date.now();
    const ord = normalizeOrder(wsWorking.order);
    order.order = normalizeOrder(order.order);
    // Общие поля заказа — в заказ (для всех его изделий)
    ['customer', 'designer', 'status', 'date', 'installDate', 'address', 'prepay', 'rate'].forEach(k => {
      order.order[k] = String(ord[k] == null ? '' : ord[k]);
    });
    // Сумма изделия, комментарий монтажнику и навеска — у этого изделия
    order.order.amount = ''; order.order.comment = ''; order.order.naveska = false;
    item.order = Object.assign({}, item.order, {
      amount: String(ord.amount == null ? '' : ord.amount),
      comment: String(ord.comment == null ? '' : ord.comment),
      naveska: !!ord.naveska
    });
    if (wsCategorySupported(item.cat)) {
      item.ws = clone(wsWorking.ws);
      syncInputsFromWs(item.cat, item.ws, item.inputs);
    }
    // «Заполни» сохранено — изделие попадает в «Экономику» (вкладка Андрея и Павла).
    item.economy = Object.assign({ readyAt: 0, readyBy: '', sentAt: 0 }, item.economy || {});
    item.economy.readyAt = now;
    item.economy.readyBy = currentUser() ? currentUser().id : '';
    item.economy.sentAt = 0;
    item.updatedAt = now;
    touchOrder(order, now);
    saveState();
    closeWsEditor();
    if (orderWorking && orderWorking.id === order.id && $('#orderView').classList.contains('open')) renderOrderView();
    renderAll();
    toast('Данные «Заполни» сохранены в заказе');
  }

  // ---------- Спецификация изделия заказа ----------
  function openSpecForOrderItem(orderId, itemId) {
    const order = findOrder(orderId);
    const item = order ? order.items.find(x => x.id === itemId) : null;
    if (!order || !item) { toast('Изделие заказа не найдено'); return; }
    const prof = order.profile || item.profile || state.profile || 'andrei';
    const def = (PROFILE_ENGINES[prof] || PROFILE_ENGINES.andrei).CATEGORIES[item.cat];
    if (!def) return;
    const view = orderItemView(order, item);
    specWorking = {
      orderRecord: order, item: item, view: view,
      order: normalizeOrder(view.order), spec: buildOrderItemSpec(order, item)
    };
    const glyph = $('#specGlyph');
    glyph.textContent = def.glyph;
    glyph.style.background = def.color;
    $('#specTitle').textContent = 'Спецификация · ' + def.title;
    renderSpecView();
    $('#specBody').scrollTop = 0;
    $('#specView').classList.add('open');
    $('#specView').setAttribute('aria-hidden', 'false');
    updateFabVisibility();
  }
  function closeSpecView() {
    const el = $('#specView');
    if (el) { el.classList.remove('open'); el.setAttribute('aria-hidden', 'true'); }
    specWorking = null;
    updateFabVisibility();
  }
  function renderSpecView() {
    if (!specWorking) return;
    const view = specWorking.view || specWorking.item;
    const spec = specWorking.spec;
    const def = view ? ((PROFILE_ENGINES[view.profile || 'andrei'] || PROFILE_ENGINES.andrei).CATEGORIES[view.cat]) : null;
    const item = specWorking.item;
    let html = '';
    const o = normalizeOrder(specWorking.order || (view && view.order) || {});
    html += '<div class="spec-card">' +
      '<div class="card-title">' + esc(itemDisplayName(view)) + '</div>' +
      '<div class="card-sub">' + (o.address ? 'Адрес: ' + esc(o.address) : 'Адрес не заполнен') + (o.installDate ? ' · монтаж ' + esc(wsFmtDate(o.installDate)) : '') + (o.designer ? ' · дизайнер: ' + esc(o.designer) : '') + (o.status ? ' · статус: ' + esc(o.status) : '') + '</div>' +
    '</div>';
    if (spec.warnings && spec.warnings.length) {
      html += '<div class="spec-warnings"><div class="spec-warnings-title">' + icon('info') + ' Что стоит заполнить</div><ul>' +
        spec.warnings.map(w => '<li>' + esc(w) + '</li>').join('') + '</ul></div>';
    }
    if (spec.unsupported) {
      html += '<div class="spec-card"><div class="card-title">Спецификация не предусмотрена</div>' +
        '<div class="card-sub">' + (view && view.cat === 'free'
          ? 'Для «Свободной формы» текст спецификации не формируется: название изделия, количество, сумма договора и себестоимость сохраняются в полях «Свободной формы» изделия заказа и попадают в «Экономику».'
          : 'В исходных таблицах AppSheet для категории «' + esc(def ? def.title : view.cat) + '» нет формы «Заполни» и текста спецификации. Поля заказа и изделия можно заполнить кнопкой «Заполни» — данные хранятся в заказе.') + '</div>' +
        '<div style="margin-top:12px"><button class="btn outline block" data-spec-action="open-ws">' + icon('workshop') + ' Открыть «Заполни»</button></div></div>';
    } else if (!spec.text) {
      html += '<div class="spec-card"><div class="card-title">Текст не сформирован</div>' +
        '<div class="card-sub">Заполните поля «Заполни» у этого изделия заказа — текст соберётся автоматически.</div>' +
        '<div style="margin-top:12px"><button class="btn primary block" data-spec-action="open-ws">' + icon('workshop') + ' Открыть «Заполни»</button></div></div>';
    } else {
      html += '<div class="spec-card"><div class="card-title">' + esc(spec.title || (def ? def.title : 'Спецификация')) + '</div>' +
        '<pre class="spec-text">' + esc(spec.text) + '</pre></div>';
    }
    html += '<div class="spec-card spec-notes"><div class="card-title">Как собирается текст</div><ul>' +
      '<li><b>Римские:</b> шапка «(дата монтажа − 7 дней)/адрес»; блоки по окнам, барабаны и палочки (в палочках − 1), цепь; для «Двойной» — второй блок ночной шторы; ткани и строка «Монтаж» с комментарием.</li>' +
      '<li><b>Шторы:</b> дата в шапке = дата монтажа − 7 дней; комната, изделие и ширина; ткани с метражом; карнизы и фурнитура из блока «Аксессуары» изделия; «Навеска … Br.» при включённом переключателе «Навеска».</li>' +
      '<li><b>Плиссе:</b> дата в шапке = дата монтажа в формате ДД.ММ.ГГ; производитель, установка, место, ткань; строки «ширина–высота (Nшт), фурнитура»; ниже «Монтаж» и комментарий.</li>' +
      '<li><b>Роль (Uni2 Свободные):</b> шапка «дата монтажа ДД.ММ.ГГ/адрес»; ткань и вариант ширины («По ткани» / «Габарит»), через пустую строку — место, диаметр вала (до 120 → Ø19, до 190 → Ø25, до 240 → Ø32, иначе Ø45 мм), строка «ширина-высота управление фурнитура», строка «Цепь размер цвет»; затем «Монтаж» и комментарий.</li>' +
      '<li><b>Uni2:</b> шапка «дата монтажа ДД.ММ.ГГГГ/адрес»; место, «uni2», ткань, строка «ширина-высота управление (Nшт) мех-зм, фурнитура»; монтаж и комментарий.</li>' +
      '<li><b>Uni2 ДН:</b> шапка «дата монтажа ДД.ММ.ГГ/адрес»; место, «uni2», ткань, строка «ширина-высота управление [Nшт] фурнитура». Количество выводится в профиле Татьяны, у Андрея — нет; монтаж и комментарий.</li>' +
      '<li><b>Жалюзи:</b> шапка «дата монтажа ДД.ММ/адрес»; производитель и «Жалюзи <ламель>»; место, блоки «ширина-высота / материал и цвет / крепление цвет»; монтаж и комментарий.</li>' +
      '<li><b>Москитки и плиссе:</b> в книге формула листа «Спецификация москитки» ошибочно ссылается на «Заполни Плиссе», поэтому текст собирается приложением по полям «Заполни москитки»: место, изделие, цвет, размеры, порог, «ширина–высота (Nшт)»; монтаж и комментарий.</li>' +
      '<li><b>СКРИН, Жалюзи ALL, Кафе:</b> в исходных таблицах AppSheet нет форм «Заполни» и текстов спецификации — только поля заказа.</li>' +
      '</ul></div>';
    $('#specContent').innerHTML = html;
    const hasText = !!(spec.text);
    const copyBtn = $('#specCopy'), shareBtn = $('#specShare');
    copyBtn.disabled = !hasText; shareBtn.disabled = !hasText;
    copyBtn.classList.toggle('faded', !hasText); shareBtn.classList.toggle('faded', !hasText);
  }
  function copySpec() {
    if (!specWorking || !specWorking.spec.text) { toast('Спецификация пуста — заполните «Заполни»'); return; }
    copyText(specWorking.spec.text, 'Спецификация скопирована в буфер обмена');
  }
  function shareSpec() {
    if (!specWorking || !specWorking.spec.text) { toast('Спецификация пуста — заполните «Заполни»'); return; }
    const title = 'Спецификация — Renovation (' + (specWorking.spec.title || '') + ')';
    shareAnyText(specWorking.spec.text, title);
  }

  // ---------- Общий рендер ----------
  function renderTab() {
    if (!state) return;
    const main = $('#main');
    if (tab === 'economy' && !isOwner()) tab = 'summary';
    if (tab === 'summary') main.innerHTML = renderSummaryTab();
    else if (tab === 'items') main.innerHTML = renderItemsTab();
    else if (tab === 'orders') main.innerHTML = renderOrdersTab();
    else if (tab === 'link') main.innerHTML = renderLinkTab();
    else if (tab === 'calendar') main.innerHTML = renderCalendarTab();
    else if (tab === 'economy') main.innerHTML = renderEconomyTab();
    else { tab = 'summary'; main.innerHTML = renderSummaryTab(); }
    window.scrollTo(0, 0);
  }
  function overlayOpen() {
    return ['#editor', '#wsEditor', '#specView', '#orderView', '#sheet', '#pickSheet', '#tariffsView'].some(s => {
      const el = $(s);
      return el && el.classList.contains('open');
    });
  }
  function updateFabVisibility() {
    const fab = $('#fabAdd');
    if (!fab) return;
    const allowed = state && (tab === 'summary' || tab === 'items');
    const emptyList = state && !state.items.length && (tab === 'summary' || tab === 'items');
    fab.classList.toggle('hidden-fab', !allowed || emptyList || overlayOpen());
  }
  function renderChrome() {
    if (!state) return;
    applyRoleVisibility();
    const owner = isOwner();
    $$('.nav-item').forEach(b => {
      if (b.id === 'navEconomy') b.hidden = !owner;
      b.classList.toggle('active', b.dataset.tab === tab);
    });
    const badge = $('#itemsBadge');
    badge.hidden = state.items.length === 0;
    badge.textContent = String(state.items.length);
    const ob = $('#ordersBadge');
    const orders = visibleOrders();
    if (ob) { ob.hidden = orders.length === 0; ob.textContent = String(orders.length); }
    const eb = $('#economyBadge');
    if (eb) {
      const n = owner ? economyStats().readyCount : 0;
      eb.hidden = n === 0; eb.textContent = String(n);
    }
    updateFabVisibility();
    renderHeader();
  }
  function renderAll() {
    renderChrome();
    renderTab();
  }
  function switchTab(next) {
    if (!state) return;
    if (next === 'economy' && !isOwner()) next = 'summary';
    if (tab === next) { window.scrollTo(0, 0); return; }
    tab = next;
    closeTariffs();
    renderChrome();
    renderTab();
  }

  // ---------- Выбор категории (bottom sheet) ----------
  function buildSheetList() {
    const order = sheetOrderId ? findOrder(sheetOrderId) : null;
    const prof = order ? (order.profile || state.profile) : state.profile;
    const defs = catsFor(prof);
    $('#sheetList').innerHTML = Object.keys(defs).map(key => {
      const c = defs[key];
      const lim = order ? orderCatCount(order, key) >= MAX_ORDER_CAT : false;
      return '<button class="cat-row" data-cat="' + key + '"' + (lim ? ' disabled' : '') + '>' +
        '<span class="cat-glyph" style="background:' + c.color + '">' + esc(c.glyph) + '</span>' +
        '<span class="cat-info"><span class="cat-name">' + esc(c.title) + '</span><span class="cat-desc">' + esc(c.subtitle || '') + (lim ? ' · в заказе уже ' + MAX_ORDER_CAT + ' — лимит' : '') + '</span></span>' +
        '<span class="cat-chevron">' + icon('chevron') + '</span>' +
      '</button>';
    }).join('');
    if (order) {
      $('#sheetTitle').textContent = 'Изделие в заказ';
      $('#sheetSub').textContent = 'Заказ «' + orderTitleText(order) + '» · изделий уже: ' + orderItemsCount(order) + ' · в одной категории — до ' + MAX_ORDER_CAT;
    } else {
      $('#sheetTitle').textContent = 'Новое изделие';
      $('#sheetSub').textContent = 'Выберите категорию · профиль ' + (PROFILE_TITLES[prof] || 'Андрей');
    }
  }
  function openSheet() {
    sheetOrderId = null;
    buildSheetList();
    $('#sheetBackdrop').classList.add('open');
    $('#sheet').classList.add('open');
  }
  // Шторка выбора категории для добавления изделия в существующий заказ
  function openAddToOrderSheet(orderId) {
    const order = findOrder(orderId);
    if (!order) return;
    sheetOrderId = orderId;
    buildSheetList();
    $('#sheetBackdrop').classList.add('open');
    $('#sheet').classList.add('open');
  }
  function closeSheet() {
    const b = $('#sheetBackdrop'), s = $('#sheet');
    if (b) b.classList.remove('open');
    if (s) s.classList.remove('open');
    sheetOrderId = null;
  }

  // ---------- Редактор изделия ----------
  function openEditor(cat, existing, orderId) {
    const order = orderId ? findOrder(orderId) : null;
    const profile = (existing && existing.profile) || (order && order.profile) || state.profile;
    const def = catsFor(profile)[cat];
    if (!def) return;
    const existingInputs = existing && existing.inputs ? existing.inputs : null;
    working = existing
      ? { id: existing.id, cat: existing.cat, profile: profile, inputs: Object.assign({}, def.defaults, existingInputs || {}), _isNew: false, orderCtx: orderId ? { orderId: orderId, itemId: existing.id } : null }
      : { id: null, cat: cat, profile: profile, inputs: clone(def.defaults), _isNew: true, orderCtx: orderId ? { orderId: orderId, itemId: null } : null };
    const glyph = $('#editorGlyph');
    glyph.textContent = def.glyph;
    glyph.style.background = def.color;
    $('#editorTitle').textContent = def.title;
    $('#editorDelete').style.visibility = existing ? 'visible' : 'hidden';
    $('#editorQuickActions').classList.toggle('show', !!existing);
    $('#editorHint').innerHTML = def.hint ? '<div class="editor-hint">' + icon('info') + '<div>' + esc(def.hint) + '</div></div>' : '';
    renderEditorForm();
    renderEditorOutput();
    $('#editorBody').scrollTop = 0;
    $('#editor').classList.add('open');
    $('#editor').setAttribute('aria-hidden', 'false');
    updateFabVisibility();
  }
  function closeEditor() {
    const el = $('#editor');
    if (el) { el.classList.remove('open'); el.setAttribute('aria-hidden', 'true'); }
    working = null;
    updateFabVisibility();
  }
  function renderEditorForm() {
    if (!working) return;
    const def = catsFor(working.profile)[working.cat], v = working.inputs;
    let html = '<div class="form-card">';
    (def.fields || []).forEach(f => {
      if (f.type === 'section') {
        html += '<div class="form-section"><div class="section-title">' + esc(f.label) + '</div>' + (f.hint ? '<div class="section-hint">' + esc(f.hint) + '</div>' : '') + '</div>';
        return;
      }
      if (f.show && !f.show(v)) return;
      if (f.type === 'toggle') {
        html += '<div class="toggle-row"><div class="toggle-text"><div class="toggle-label">' + esc(f.label) + '</div>' + (f.hint ? '<div class="toggle-hint">' + esc(f.hint) + '</div>' : '') + '</div>' +
          '<label class="switch"><input type="checkbox" data-key="' + f.key + '"' + (v[f.key] ? ' checked' : '') + '><span class="slider"></span></label></div>';
      } else if (f.type === 'select') {
        const val = String(v[f.key] == null ? '' : v[f.key]);
        const list = (f.options || []).slice();
        if (!list.some(o => String(o.value) === val)) list.unshift({ value: val, label: val === '' ? '— не выбрано —' : val });
        const opts = list.map(o => '<option value="' + esc(o.value) + '"' + (String(o.value) === val ? ' selected' : '') + '>' + esc(o.label) + '</option>').join('');
        html += '<label class="field"><span class="field-label">' + esc(f.label) + '</span><div class="select-wrap"><select class="select-input" data-key="' + f.key + '">' + opts + '</select></div>' + (f.hint ? '<span class="field-hint">' + esc(f.hint) + '</span>' : '') + '</label>';
      } else if (f.type === 'number') {
        const val = v[f.key] == null ? '' : String(v[f.key]);
        html += '<label class="field"><span class="field-label">' + esc(f.label) + '</span><div class="input-wrap">' +
          '<input type="text" inputmode="decimal" autocomplete="off" data-key="' + f.key + '" value="' + esc(val) + '" placeholder="0">' +
          (f.unit ? '<span class="unit">' + esc(f.unit) + '</span>' : '') + '</div>' +
          (f.hint ? '<span class="field-hint">' + esc(f.hint) + '</span>' : '') + '</label>';
      } else if (f.type === 'text') {
        const val = v[f.key] == null ? '' : String(v[f.key]);
        html += '<label class="field"><span class="field-label">' + esc(f.label) + '</span><div class="input-wrap">' +
          '<input type="text" autocomplete="off" data-key="' + f.key + '" value="' + esc(val) + '"' + (f.placeholder ? ' placeholder="' + esc(f.placeholder) + '"' : '') + '>' +
          (f.unit ? '<span class="unit">' + esc(f.unit) + '</span>' : '') + '</div>' +
          (f.hint ? '<span class="field-hint">' + esc(f.hint) + '</span>' : '') + '</label>';
      } else if (f.type === 'combo') {
        const val = v[f.key] == null ? '' : String(v[f.key]);
        const opts = '<option value="">— выбрать из списка —</option>' + (f.suggestions || []).map(s => '<option value="' + esc(s) + '">' + esc(s) + '</option>').join('');
        html += '<div class="field combo-field"><span class="field-label">' + esc(f.label) + '</span>' +
          '<div class="input-wrap"><input type="text" autocomplete="off" data-key="' + f.key + '" value="' + esc(val) + '" placeholder="' + esc(f.placeholder || 'Напишите свой вариант') + '"></div>' +
          '<div class="select-wrap combo-select"><select class="select-input" data-combo-for="' + f.key + '" aria-label="' + esc(f.label) + ': выбрать из списка">' + opts + '</select></div>' +
          (f.hint ? '<span class="field-hint">' + esc(f.hint) + '</span>' : '') + '</div>';
      }
    });
    html += '</div>';
    $('#editorForm').innerHTML = html;
  }
  function sectionHtml(section) {
    if (!section) return '';
    const rows = (section.rows || []).map(row => {
      const valTxt = row.display === 'number' ? fmtNum(row.value) : fmtMoney(row.value);
      return '<div class="break-row' + (row.strong ? ' strong' : '') + '"><div class="break-label">' + esc(row.label) +
        (row.note ? '<span class="break-note">' + esc(row.note) + '</span>' : '') + '</div><div class="break-val">' + valTxt + '</div></div>';
    }).join('');
    return '<div class="break-section"><div class="break-title">' + esc(section.title) + '</div>' + rows + '</div>';
  }
  function renderEditorOutput() {
    if (!working) return;
    const res = calcFor(working);
    $('#editorTotal').textContent = fmtMoney(res.total);
    $('#breakdown').innerHTML = '<div class="break-card">' +
      '<div class="break-head">' + icon('calc') + ' Расчёт стоимости</div>' +
      sectionHtml(res.primary) +
      (res.accessory ? sectionHtml(res.accessory) : '') +
      '<div class="break-total"><span>Итого</span><span>' + fmtMoney(res.total) + '</span></div>' +
    '</div>';
  }
  function saveEditor(opts) {
    if (!working) return false;
    opts = opts || {};
    const e = engFor(working);
    const err = e.validateItem(working);
    if (err) { toast(err); return false; }
    if (working.orderCtx) return saveOrderEditor(opts);
    if (working._isNew) {
      const item = {
        id: newId(), profile: working.profile || state.profile, cat: working.cat, inputs: clone(working.inputs),
        createdAt: Date.now(), updatedAt: Date.now(), orderId: null, orderItemId: null
      };
      state.items.push(item);
      working.id = item.id;
      working._isNew = false;
      saveState();
      if (!opts.keepOpen) { closeEditor(); renderAll(); }
      toast('Изделие добавлено в расчет');
    } else {
      const idx = state.items.findIndex(it => it.id === working.id);
      if (idx >= 0) { state.items[idx].inputs = clone(working.inputs); state.items[idx].updatedAt = Date.now(); }
      saveState();
      if (!opts.keepOpen) { closeEditor(); renderAll(); }
      toast('Изменения сохранены в расчете');
    }
    return true;
  }
  // Сохранение изделия в заказ (новое или изменение параметров существующего).
  // Параметры изделия в заказе — собственные: расчет и заказ независимы.
  function saveOrderEditor(opts) {
    const oc = working.orderCtx;
    const order = findOrder(oc.orderId);
    if (!order) { toast('Заказ не найден'); return false; }
    const now = Date.now();
    const uid = currentUser() ? currentUser().id : '';
    const orderOpen = orderWorking && orderWorking.id === order.id && $('#orderView').classList.contains('open');
    if (!oc.itemId) {
      if (orderCatCount(order, working.cat) >= MAX_ORDER_CAT) {
        toast('В одном заказе может быть не более ' + MAX_ORDER_CAT + ' изделий категории «' + elsTitle(working.cat) + '»');
        return false;
      }
      const oi = normalizeOrderItem({
        id: newId(), cat: working.cat, profile: working.profile || order.profile || state.profile,
        createdAt: now, updatedAt: now, ws: {}, inputs: clone(working.inputs),
        order: { amount: working.cat === 'free' ? freeOrderAmountText(working.inputs) : '', comment: '', naveska: false },
        economy: working.cat === 'free' ? { readyAt: now, readyBy: uid, sentAt: 0 } : undefined
      }, working.profile || order.profile || state.profile);
      order.items.push(oi);
      touchOrder(order, now);
      working.id = oi.id;
      working._isNew = false;
      working.orderCtx.itemId = oi.id;
      saveState();
      if (orderOpen) renderOrderView();
      if (!opts.keepOpen) {
        closeEditor();
        renderAll();
        toast('Изделие добавлено в заказ: ' + orderTitleText(order));
      } else renderAll();
      return true;
    }
    const oi = order.items.find(it => it.id === oc.itemId);
    if (!oi) { toast('Изделие заказа не найдено'); return false; }
    const inputs = clone(working.inputs);
    const ws = wsCategorySupported(oi.cat) ? wsNormalize(oi.cat, oi.ws) : {};
    if (wsCategorySupported(oi.cat)) {
      wsPrefillFromInputs(oi.cat, ws, inputs);
      syncWsFromInputs(oi.cat, ws, inputs);
      syncInputsFromWs(oi.cat, ws, inputs);
    }
    const prevInputs = JSON.stringify(oi.inputs || {});
    oi.inputs = inputs;
    oi.ws = ws;
    if (oi.cat === 'free') {
      if (!oi.order || typeof oi.order !== 'object') oi.order = { amount: '', comment: '', naveska: false };
      oi.order.amount = freeOrderAmountText(inputs);
      oi.economy = Object.assign({ readyAt: 0, readyBy: '', sentAt: 0 }, oi.economy || {});
      // «Свободная форма» сразу попадает в «Экономику»; при изменении данных — снова ждёт передачи.
      if (!(Number(oi.economy.readyAt) > 0) || prevInputs !== JSON.stringify(inputs)) {
        oi.economy.readyAt = now; oi.economy.readyBy = uid; oi.economy.sentAt = 0;
      }
    }
    oi.updatedAt = now;
    touchOrder(order, now);
    saveState();
    if (orderOpen) renderOrderView();
    if (!opts.keepOpen) {
      closeEditor();
      renderAll();
      toast('Изменения сохранены в заказе');
    } else renderAll();
    return true;
  }
  function deleteWorkingItem() {
    if (!working) return;
    if (working.orderCtx) {
      if (!working.orderCtx.itemId) { closeEditor(); return; }
      const orderId = working.orderCtx.orderId, itemId = working.orderCtx.itemId;
      const ord = findOrder(orderId);
      const nm = ord ? itemDisplayName({ profile: ord.profile || state.profile, cat: working.cat, inputs: working.inputs }) : 'Изделие';
      showConfirm({
        title: 'Удалить изделие из заказа?',
        text: 'Изделие «' + nm + '» будет удалено из заказа вместе с его «Заполни» и спецификацией. Расчет не изменится.',
        okLabel: 'Удалить',
        onOk: () => {
          removeOrderItem(orderId, itemId);
          closeEditor();
          if (orderWorking && orderWorking.id === orderId) renderOrderView();
          renderAll();
          toast('Изделие удалено из заказа');
        }
      });
      return;
    }
    if (working._isNew) { closeEditor(); return; }
    const id = working.id;
    showConfirm({
      title: 'Удалить изделие из расчета?',
      text: 'Расчётное изделие будет удалено из расчета. Заказы, «Заполни» и спецификации не изменятся.',
      okLabel: 'Удалить',
      onOk: () => {
        state.items = state.items.filter(it => it.id !== id);
        saveState();
        closeEditor();
        renderAll();
        toast('Изделие удалено из расчета');
      }
    });
  }

  // ---------- Поделиться / копировать ----------
  function buildShareText() {
    const sum = sumFor();
    const u = currentUser();
    const lines = ['Расчет — Renovation (' + (u ? u.name : '') + ', профиль ' + (PROFILE_TITLES[state.profile] || '') + ')', new Date().toLocaleDateString('ru-RU'), ''];
    state.items.forEach((it, idx) => {
      const res = calcFor(it);
      lines.push((idx + 1) + '. ' + itemDisplayName(it) + ' — ' + fmtMoney(res.total));
    });
    lines.push('');
    lines.push('По категориям:');
    sum.rows.forEach(r => {
      if (r.derived) { lines.push(r.title + ': ' + fmtMoney(r.discounted)); return; }
      let s = r.title + ': ' + fmtMoney(r.subtotal);
      const d = N(r.discount);
      if (d > 0) s += ' (скидка ' + d + ' % → ' + fmtMoney(r.discounted) + ')';
      lines.push(s);
    });
    if (sum.totalDiscountAmount > 0.004) lines.push('Скидка: ' + fmtMoney(sum.totalDiscountAmount));
    lines.push('ИТОГО: ' + fmtMoney(sum.totalDisc));
    return lines.join('\n');
  }
  function fallbackCopy(text, successMsg) {
    try {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.focus(); ta.select();
      const ok = document.execCommand('copy');
      document.body.removeChild(ta);
      toast(ok ? (successMsg || 'Скопировано в буфер обмена') : 'Не удалось скопировать');
      return ok;
    } catch (e) { toast('Не удалось скопировать'); return false; }
  }
  function copyText(text, successMsg) {
    const n = window.AndroidBridge;
    if (n && typeof n.copyText === 'function') {
      try { n.copyText(text); toast(successMsg || 'Скопировано в буфер обмена'); return; } catch (e) {}
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => toast(successMsg || 'Скопировано в буфер обмена')).catch(() => fallbackCopy(text, successMsg));
    } else fallbackCopy(text, successMsg);
  }
  function shareAnyText(text, title) {
    const n = window.AndroidBridge;
    if (n && typeof n.shareText === 'function') {
      try { n.shareText(text); return; } catch (e) {}
    }
    if (navigator.share) {
      navigator.share({ title: title, text: text }).catch(() => {});
      return;
    }
    copyText(text);
  }
  function shareSummary() {
    if (!state.items.length) { toast('Расчет пуст — добавьте изделия'); return; }
    shareAnyText(buildShareText(), 'Расчет — Renovation');
  }

  // ---------- Действия со списком ----------
  function duplicateItem(id) {
    const src = state.items.find(it => it.id === id);
    if (!src) return;
    const def = cats()[src.cat];
    if (!def) return;
    const id2 = newId();
    state.items.push({
      id: id2, profile: src.profile || state.profile, cat: src.cat,
      inputs: Object.assign({}, def.defaults, clone(src.inputs)), createdAt: Date.now(), updatedAt: Date.now(),
      orderId: null, orderItemId: null
    });
    saveState();
    renderAll();
    toast('Изделие продублировано в расчете');
  }
  function confirmDeleteItem(id) {
    const it = state.items.find(x => x.id === id);
    if (!it) return;
    showConfirm({
      title: 'Удалить изделие из расчета?',
      text: 'Расчётное изделие «' + itemDisplayName(it) + '» будет удалено из расчета. Заказы, «Заполни» и спецификации не изменятся.',
      okLabel: 'Удалить',
      onOk: () => {
        state.items = state.items.filter(x => x.id !== id);
        saveState();
        renderAll();
        toast('Изделие удалено из расчета');
      }
    });
  }
  function confirmClearSummary() {
    if (!state.items.length) return;
    showConfirm({
      title: 'Очистить расчет?',
      text: 'Будут удалены все расчётные изделия из расчета (' + state.items.length + ' шт.) и скидки. Заказы, «Заполни» и спецификации сохранятся; тарифы останутся без изменений.',
      okLabel: 'Очистить',
      onOk: () => {
        state.items = [];
        state.discounts = {};
        saveState();
        renderAll();
        toast('Расчет очищен — заказы сохранены');
      }
    });
  }
  // ---------- Экономика: сохранение/удаление записей разделов ----------
  function econSaveIncome() {
    const date = econFieldVal('date') || todayIso();
    if (!parseIsoDate(date)) { toast('Укажите дату дохода'); return; }
    const amount = econParseAmount(econFieldVal('amount'));
    const cost = econParseAmount(econFieldVal('cost'));
    if (!(amount > 0)) { toast('Укажите сумму договора больше 0'); return; }
    if (cost < 0) { toast('Себестоимость не может быть отрицательной'); return; }
    const also = {
      designer: econFieldVal('designer') || 'Андрей',
      address: econFieldVal('address'),
      date: date,
      product: econFieldVal('product') || 'Прочее',
      amount: amount,
      cost: cost,
      status: normalizeOrderStatus(econFieldVal('status')) || 'Договор',
      comment: econFieldVal('comment')
    };
    const now = Date.now();
    Object.assign(also, { updatedAt: now, syncState: 'pending', deleted: false, deletedAt: 0 });
    if (!Array.isArray(db.incomes)) db.incomes = [];
    if (econEditIncomeId) {
      const rec = db.incomes.find(r => r.id === econEditIncomeId);
      econEditIncomeId = null;
      if (!rec) { renderAll(); return; }
      Object.assign(rec, also);
      saveState(); renderAll(); toast('Доход изменён');
    } else {
      const rec = normalizeIncome(Object.assign({ id: newId(), createdAt: now }, also));
      db.incomes.push(rec);
      saveState(); renderAll(); toast('Доход добавлен');
    }
  }
  function confirmDeleteIncome(id) {
    const rec = (db.incomes || []).find(r => r.id === id);
    if (!rec) return;
    showConfirm({
      title: 'Удалить доход?',
      text: 'Ручной доход «' + (rec.product || '') + ' ' + fmtMoney(rec.amount) + '» будет удалён из «Доходов» и статистики.',
      okLabel: 'Удалить',
      onOk: () => {
        rec.deleted = true; rec.deletedAt = Date.now(); rec.updatedAt = Date.now(); rec.syncState = 'pending';
        if (econEditIncomeId === id) econEditIncomeId = null;
        saveState(); renderAll(); toast('Доход удалён');
      }
    });
  }
  function econSaveExpense() {
    const date = econFieldVal('date') || todayIso();
    if (!parseIsoDate(date)) { toast('Укажите дату расхода'); return; }
    const category = econFieldVal('category');
    if (ECON_EXP_CAT_ORDER.indexOf(category) < 0) { toast('Выберите категорию расхода'); return; }
    const check = econFieldVal('check');
    let name = econFieldVal('name');
    if (category === 'Чек') {
      if (ECON_CHECK_TYPES.indexOf(check) < 0) { toast('Для категории «Чек» выберите: Нал, Безнал или Карта'); return; }
      name = '';
    } else if ((ECON_EXP_CATS[category] || []).indexOf(name) < 0) {
      toast('Выберите наименование расхода'); return;
    }
    const amount = econParseAmount(econFieldVal('amount'));
    if (!(amount > 0)) { toast('Укажите сумму расхода больше 0'); return; }
    const now = Date.now();
    const also = {
      date: date, check: category === 'Чек' ? check : '', category: category, name: name,
      amount: amount, comment: econFieldVal('comment'),
      updatedAt: now, syncState: 'pending', deleted: false, deletedAt: 0
    };
    if (!Array.isArray(db.expenses)) db.expenses = [];
    if (econEditExpenseId) {
      const rec = db.expenses.find(r => r.id === econEditExpenseId);
      econEditExpenseId = null;
      if (!rec) { renderAll(); return; }
      Object.assign(rec, also);
      saveState(); renderAll(); toast('Расход изменён');
    } else {
      const rec = normalizeExpense(Object.assign({ id: newId(), createdAt: now }, also));
      db.expenses.push(rec);
      saveState(); renderAll(); toast('Расход добавлен');
    }
  }
  function confirmDeleteExpense(id) {
    const rec = (db.expenses || []).find(r => r.id === id);
    if (!rec) return;
    showConfirm({
      title: 'Удалить расход?',
      text: 'Расход «' + (rec.category || '') + (rec.name ? ' · ' + rec.name : '') + ' ' + fmtMoney(rec.amount) + '» будет удалён из «Расходов», «Прибыли» и статистики.',
      okLabel: 'Удалить',
      onOk: () => {
        rec.deleted = true; rec.deletedAt = Date.now(); rec.updatedAt = Date.now(); rec.syncState = 'pending';
        if (econEditExpenseId === id) econEditExpenseId = null;
        saveState(); renderAll(); toast('Расход удалён');
      }
    });
  }
  function econSaveStaffRates() {
    const base = emptyEconStaff();
    ECON_STAFF_KEYS.forEach(k => {
      const payEl = document.querySelector('[data-econ-rate="pay"][data-designer="' + k + '"]');
      const fuelEl = document.querySelector('[data-econ-rate="fuel"][data-designer="' + k + '"]');
      const num = v => { const n = Number(String(v == null ? '' : v).replace(',', '.')); return Number.isFinite(n) && n > 0 ? n : 0; };
      base.rates[k] = { pay: payEl ? num(payEl.value) : 0, fuel: fuelEl ? num(fuelEl.value) : 0 };
    });
    base.updatedAt = Date.now();
    base.syncState = 'pending';
    db.econStaff = base;
    saveState();
    renderAll();
    toast('Проценты сотрудников сохранены');
  }
  function resetTariffs() {
    const e = engFor();
    showConfirm({
      title: 'Сбросить тарифы?',
      text: 'Все цены и коэффициенты профиля «' + (PROFILE_TITLES[state.profile] || '') + '» вернутся к исходным значениям из таблицы.',
      okLabel: 'Сбросить',
      okClass: 'danger',
      onOk: () => {
        state.tariffs = clone(e.DEFAULT_TARIFFS);
        saveState();
        renderChrome();
        renderTab();
        if ($('#tariffsView').classList.contains('open')) renderTariffsView();
        toast('Тарифы сброшены к исходным');
      }
    });
  }

  // ---------- События ----------
  function bindEvents() {
    $('#brandMark').innerHTML = brandSvg();
    $('#fabAdd').innerHTML = icon('plus');
    $('#btnShare').innerHTML = icon('share');
    $('#sheetClose').innerHTML = icon('close');
    $('#editorBack').innerHTML = icon('back');
    $('#wsBack').innerHTML = icon('back');
    $('#specBack').innerHTML = icon('back');
    $('#orderBack').innerHTML = icon('back');
    $('#orderShare').innerHTML = icon('share');
    $('#orderDelete').innerHTML = icon('trash');
    $('#tariffsBack').innerHTML = icon('back');
    $('#pickClose').innerHTML = icon('close');
    $('#editorDelete').innerHTML = icon('trash');
    $$('.nav-icon').forEach(el => { el.innerHTML = icon(el.dataset.icon); });

    // Вход
    $('#loginUsers').addEventListener('click', e => {
      const btn = e.target.closest('[data-login-user]');
      if (btn) chooseLoginUser(btn.dataset.loginUser);
    });
    $('#loginCancel').addEventListener('click', renderLogin);
    $('#loginSubmit').addEventListener('click', submitPin);
    $('#loginPinInput').addEventListener('keydown', e => { if (e.key === 'Enter') submitPin(); });
    $('#btnUser').addEventListener('click', () => {
      if (!state) return;
      const u = currentUser();
      showConfirm({
        title: 'Сменить пользователя?',
        text: 'Текущий пользователь: ' + (u ? u.name : '') + '. Данные сохраняются в профиле пользователя; для входа под другим именем потребуется PIN.',
        okLabel: 'Выйти',
        okClass: 'primary',
        onOk: logout
      });
    });

    // Нижняя навигация
    $$('.nav-item').forEach(btn => btn.addEventListener('click', () => switchTab(btn.dataset.tab)));
    $('#fabAdd').addEventListener('click', openSheet);
    $('#btnShare').addEventListener('click', () => { if (state) shareSummary(); });

    // Шторка выбора категории
    $('#sheetBackdrop').addEventListener('click', closeSheet);
    $('#sheetClose').addEventListener('click', closeSheet);
    $('#sheetList').addEventListener('click', e => {
      const row = e.target.closest('.cat-row');
      if (!row || row.disabled) return;
      const cat = row.dataset.cat;
      const oid = sheetOrderId;
      closeSheet();
      if (oid) {
        const ord = findOrder(oid);
        if (!ord) { toast('Заказ не найден'); return; }
        if (orderCatCount(ord, cat) >= MAX_ORDER_CAT) { toast('В заказе уже ' + MAX_ORDER_CAT + ' изделий этой категории'); return; }
        openEditor(cat, null, oid);
      } else {
        openEditor(cat, null);
      }
    });

    // Клики в основной области
    $('#main').addEventListener('click', e => {
      const prodBtn = e.target.closest('[data-link-product]');
      if (prodBtn) {
        if (!linkForm) linkForm = freshLinkForm();
        const p = prodBtn.dataset.linkProduct;
        linkForm.product = linkForm.product === p ? '' : p;
        renderAll();
        return;
      }
      const linkAction = e.target.closest('[data-link-action]');
      if (linkAction) {
        const a = linkAction.dataset.linkAction;
        const resultOrder = linkResultId ? findOrder(linkResultId) : null;
        const l = resultOrder ? buildOrderLink(resultOrder) : null;
        if (a === 'save' || a === 'create') { createOrderFromLinkForm(); return; }
        if (a === 'cancel') { cancelLinkForm(); return; }
        if (a === 'new-link') { linkResultId = null; linkForm = freshLinkForm(); renderAll(); return; }
        if (a === 'import') {
          const inp = $('#linkImportInput');
          const txt = inp ? inp.value : linkImportText;
          if (!String(txt || '').trim()) { toast('Вставьте ссылку или код заказа'); return; }
          handleIncomingLink(txt);
          return;
        }
        if (a === 'copy-link') { if (l) copyText(l.link, 'Ссылка на заказ скопирована'); return; }
        if (a === 'share-link') { if (resultOrder) shareOrderLink(resultOrder); return; }
        if (a === 'copy-code') { if (l) copyText(l.code, 'Код заказа скопирован'); return; }
        if (a === 'open-order') { if (linkResultId && resultOrder) openOrderView(linkResultId); return; }
        if (a === 'sync-save' || a === 'sync-now') {
          if (!db.sync) db.sync = { url: '', token: '', lastSyncAt: 0 };
          if (a === 'sync-save') {
            const uEl = document.querySelector('[data-sync-field="url"]');
            const tEl = document.querySelector('[data-sync-field="token"]');
            db.sync.url = String((uEl ? uEl.value : db.sync.url) || '').trim();
            db.sync.token = String((tEl ? tEl.value : db.sync.token) || '').trim();
            saveDb();
            if (!db.sync.url) { toast('Укажите адрес синхронизации'); return; }
            syncStatus = '';
            syncNow({ silent: false });
          } else {
            syncNow({ silent: false });
          }
          return;
        }
        return;
      }
      const dayEl = e.target.closest('[data-cal-day]');
      if (dayEl) {
        calSelected = dayEl.dataset.calDay;
        renderAll();
        const sc = $('#calTitle'); if (sc) sc.scrollIntoView && sc.scrollIntoView({ block: 'nearest' });
        return;
      }
      const calNav = e.target.closest('[data-cal-nav]');
      if (calNav) {
        const nav = calNav.dataset.calNav;
        if (nav === 'prev') calShift(-1);
        else if (nav === 'next') calShift(1);
        else {
          const d = new Date();
          calCursor = { y: d.getFullYear(), m: d.getMonth() + 1 };
          calSelected = todayIso();
          renderAll();
        }
        return;
      }
      const econSecEl = e.target.closest('[data-econ-section]');
      if (econSecEl) {
        econSection = econSecEl.dataset.econSection;
        econEditExpenseId = null;
        econEditIncomeId = null;
        renderAll();
        return;
      }
      const econEmpEl = e.target.closest('[data-econ-emp-month]');
      if (econEmpEl) {
        econEmpMonth = econEmpEl.dataset.econEmpMonth;
        renderAll();
        return;
      }
      const econTabEl = e.target.closest('[data-econ-tab]');
      if (econTabEl) {
        econTab = econTabEl.dataset.econTab;
        renderAll();
        return;
      }
      const econFilterEl = e.target.closest('[data-econ-filter]');
      if (econFilterEl) {
        economyFilter = econFilterEl.dataset.econFilter;
        renderAll();
        return;
      }
      const econActionEl = e.target.closest('[data-econ-action]');
      if (econActionEl) {
        e.stopPropagation();
        const a = econActionEl.dataset.econAction;
        const oid = econActionEl.dataset.orderId;
        const iid = econActionEl.dataset.itemId;
        if (a === 'open-ws') { openWsForOrderItem(oid, iid); return; }
        if (a === 'toggle-sent') {
          const ord = findOrder(oid);
          const it = ord ? (ord.items || []).find(x => x.id === iid) : null;
          if (!ord || !it || !it.economy || !it.economy.readyAt) return;
          it.economy.sentAt = Number(it.economy.sentAt) > 0 ? 0 : Date.now();
          it.updatedAt = Date.now();
          touchOrder(ord, Date.now());
          saveState();
          renderAll();
          toast(it.economy.sentAt ? 'Изделие отмечено «Передано»' : 'Изделие возвращено в «Ждут передачи»');
          return;
        }
        if (a === 'order-sent') {
          const ord = findOrder(oid);
          if (!ord) return;
          const ready = (ord.items || []).filter(x => x.economy && Number(x.economy.readyAt) > 0);
          const anyUnsent = ready.some(x => !Number(x.economy.sentAt));
          const now = Date.now();
          ready.forEach(x => { x.economy.sentAt = anyUnsent ? now : 0; x.updatedAt = now; });
          touchOrder(ord, now);
          saveState();
          renderAll();
          toast(anyUnsent ? 'Весь заказ отмечен «Передано»' : 'Заказ возвращён в работу');
          return;
        }
        if (a === 'export-copy') { copyText(buildEconomyText(), 'Текст экономики скопирован'); return; }
        if (a === 'export-share') { shareAnyText(buildEconomyText(), 'Экономика — Renovation'); return; }
        if (a === 'income-save') { econSaveIncome(); return; }
        if (a === 'income-edit') { econEditIncomeId = econActionEl.dataset.id || null; econSection = 'incomes'; renderAll(); return; }
        if (a === 'income-del') { confirmDeleteIncome(econActionEl.dataset.id); return; }
        if (a === 'income-cancel') { econEditIncomeId = null; renderAll(); return; }
        if (a === 'expense-save') { econSaveExpense(); return; }
        if (a === 'expense-edit') { econEditExpenseId = econActionEl.dataset.id || null; econSection = 'expenses'; renderAll(); return; }
        if (a === 'expense-del') { confirmDeleteExpense(econActionEl.dataset.id); return; }
        if (a === 'expense-cancel') { econEditExpenseId = null; renderAll(); return; }
        if (a === 'staff-save') { econSaveStaffRates(); return; }
        if (a === 'open-order') { if (oid) openOrderView(oid); return; }
        return;
      }
      const actionEl = e.target.closest('[data-action]');
      if (actionEl) {
        const action = actionEl.dataset.action;
        if (action === 'add') { openSheet(); return; }
        if (action === 'new-order') { createOrder(); return; }
        if (action === 'open-order') { if (actionEl.dataset.orderId) openOrderView(actionEl.dataset.orderId); return; }
        if (action === 'open-tariffs') { openTariffs(); return; }
        if (action === 'goto-orders') { switchTab('orders'); return; }
        if (action === 'share') { shareSummary(); return; }
        if (action === 'clear') { confirmClearSummary(); return; }
        if (action === 'dup') { e.stopPropagation(); duplicateItem(actionEl.dataset.id); return; }
        if (action === 'del') { e.stopPropagation(); confirmDeleteItem(actionEl.dataset.id); return; }
        if (action === 'reset-tariffs') { resetTariffs(); return; }
        if (action === 'ws-edit') { e.stopPropagation(); openCalcWsOrSpec(actionEl.dataset.id, 'ws'); return; }
        if (action === 'spec-view') { e.stopPropagation(); openCalcWsOrSpec(actionEl.dataset.id, 'spec'); return; }
      }
      const orderCard = e.target.closest('.order-card[data-order-id]');
      if (orderCard) { openOrderView(orderCard.dataset.orderId); return; }
      const card = e.target.closest('.item-card');
      if (card) {
        const it = state.items.find(x => x.id === card.dataset.id);
        if (it) openEditor(it.cat, it);
      }
    });

    // Поля «Ссылки», импорт и синхронизация (без перерисовки, чтобы не терять фокус)
    $('#main').addEventListener('input', e => {
      const t = e.target;
      if (t.dataset && t.dataset.linkField) {
        linkForm[t.dataset.linkField] = t.value;
        return;
      }
      if (t.dataset && t.dataset.linkImport !== undefined) {
        linkImportText = t.value;
        return;
      }
      if (t.dataset && t.dataset.syncField) {
        if (!db.sync) db.sync = { url: '', token: '', lastSyncAt: 0 };
        db.sync[t.dataset.syncField] = t.value;
        return;
      }
      if (t.classList && t.classList.contains('disc-input')) {
        state.discounts[t.dataset.disc] = t.value;
        saveState();
        updateSummaryNumbers();
        return;
      }
      if (t.dataset && t.dataset.tariffKey) {
        const g = t.dataset.tariffGroup, k = t.dataset.tariffKey;
        if (!state.tariffs[g]) state.tariffs[g] = {};
        state.tariffs[g][k] = t.value;
        saveState();
      }
    });
    $('#main').addEventListener('change', e => {
      const t = e.target;
      if (t.dataset && t.dataset.linkField) {
        linkForm[t.dataset.linkField] = t.value;
        return;
      }
      if (t.dataset && t.dataset.syncField) {
        if (!db.sync) db.sync = { url: '', token: '', lastSyncAt: 0 };
        db.sync[t.dataset.syncField] = String(t.value || '').trim();
        saveDb();
        return;
      }
      if (t.dataset && (t.dataset.econNav === 'year' || t.dataset.econNav === 'month')) {
        const cur = String(econTab || 'dashboard');
        const curValid = cur !== 'dashboard' && econNavTabValid(cur);
        const curY = curValid ? Number(cur.slice(0, 4)) : (ECON_NAV_YEARS.indexOf(econNavYear) >= 0 ? econNavYear : 2026);
        const curM = curValid ? Number(cur.slice(5, 7)) : 0;
        if (t.dataset.econNav === 'month') {
          const nm = Number(t.value) || 0;
          if (!nm || nm < 1 || nm > 12) return;
          econNavYear = curY;
          econNavMonth = nm;
          econTab = econYm(curY, nm);
          renderAll();
          return;
        }
        const ny = ECON_NAV_YEARS.indexOf(Number(t.value)) >= 0 ? Number(t.value) : curY;
        econNavYear = ny;
        if (curValid) {
          econTab = econYm(ny, curM);
          econNavMonth = curM;
        }
        renderAll();
        return;
      }
      if (t.dataset && t.dataset.econChartPeriod !== undefined) {
        econChartPeriod = econChartPeriodValid(t.value) ? (t.value || 'all') : 'all';
        econChartPeriodSave(econChartPeriod);
        renderAll();
        return;
      }
      if (t.dataset && t.dataset.econField === 'category') {
        const form = t.closest('#econExpenseForm');
        const nameSel = form ? form.querySelector('[data-econ-field="name"]') : null;
        if (nameSel) nameSel.innerHTML = econExpenseNameOptions(t.value, '');
        return;
      }
      if (t.dataset && t.dataset.setting) {
        if (!state.settings) state.settings = {};
        state.settings[t.dataset.setting] = t.type === 'checkbox' ? t.checked : t.value;
        saveState();
        if (t.dataset.setting === 'fixExcelBugs') {
          toast(t.checked ? 'Включены исправленные формулы' : 'Расчёт по формулам таблицы и AppSheet');
          renderChrome();
          renderTab();
        }
      }
    });

    // «Тарифы» (оверлей из «Расчета»)
    const tariffsBody = $('#tariffsBody');
    tariffsBody.addEventListener('input', e => {
      const t = e.target;
      if (!state || !t.dataset || !t.dataset.tariffKey) return;
      const g = t.dataset.tariffGroup, k = t.dataset.tariffKey;
      if (!state.tariffs[g]) state.tariffs[g] = {};
      state.tariffs[g][k] = t.value;
      saveState();
    });
    tariffsBody.addEventListener('change', e => {
      const t = e.target;
      if (!state || !t.dataset || !t.dataset.setting) return;
      if (!state.settings) state.settings = {};
      state.settings[t.dataset.setting] = t.type === 'checkbox' ? t.checked : t.value;
      saveState();
      if (t.dataset.setting === 'fixExcelBugs') {
        toast(t.checked ? 'Включены исправленные формулы' : 'Расчёт по формулам таблицы и AppSheet');
        renderAll();
      }
    });
    tariffsBody.addEventListener('click', e => {
      const btn = e.target.closest('[data-action="reset-tariffs"]');
      if (btn) resetTariffs();
    });
    $('#tariffsBack').addEventListener('click', closeTariffs);

    // Экран заказа: общие поля и изделия
    const orderBody = $('#orderBody');
    orderBody.addEventListener('input', e => {
      const t = e.target;
      if (!orderWorking || !t.dataset || !t.dataset.ofield) return;
      orderWorking.order = normalizeOrder(orderWorking.order);
      orderWorking.order[t.dataset.ofield] = t.value;
      touchOrder(orderWorking, Date.now());
      saveState();
      if (t.dataset.ofield === 'address') {
        $('#orderTitle').textContent = 'Заказ · ' + (String(t.value || '').trim() || 'без адреса');
      }
    });
    orderBody.addEventListener('change', e => {
      const t = e.target;
      if (!orderWorking || !t.dataset || !t.dataset.ofield) return;
      orderWorking.order = normalizeOrder(orderWorking.order);
      orderWorking.order[t.dataset.ofield] = t.value;
      touchOrder(orderWorking, Date.now());
      saveState();
    });
    orderBody.addEventListener('click', e => {
      if (!orderWorking) return;
      const orderId = orderWorking.id;
      const act = e.target.closest('[data-oaction]');
      if (act) {
        e.stopPropagation();
        const itemId = act.dataset.id;
        const a = act.dataset.oaction;
        if (a === 'ws') { openWsForOrderItem(orderId, itemId); return; }
        if (a === 'spec') { openSpecForOrderItem(orderId, itemId); return; }
        if (a === 'dup') { duplicateOrderItem(orderId, itemId); return; }
        if (a === 'del') { confirmDeleteOrderItem(orderId, itemId); return; }
        return;
      }
      const card = e.target.closest('.order-item-card[data-order-item]');
      if (card) {
        const order = findOrder(orderId);
        const it = order ? order.items.find(x => x.id === card.dataset.orderItem) : null;
        if (it) openEditor(it.cat, it, orderId);
      }
    });
    $('#orderAddItem').addEventListener('click', () => { if (orderWorking) openAddToOrderSheet(orderWorking.id); });
    $('#orderBack').addEventListener('click', closeOrderView);
    $('#orderShare').addEventListener('click', () => { if (orderWorking) shareOrderLink(orderWorking); });
    $('#orderDelete').addEventListener('click', () => { if (orderWorking) deleteOrder(orderWorking.id); });

    // Шторка выбора заказа для «Заполни» / «Спецификации» изделия из расчета
    $('#pickBackdrop').addEventListener('click', closePickSheet);
    $('#pickClose').addEventListener('click', closePickSheet);
    $('#pickList').addEventListener('click', e => {
      const btn = e.target.closest('[data-pick], [data-pick-order]');
      if (!btn || !pickWorking) return;
      if (btn.dataset.pick === 'new') {
        const ord = addNewOrder();
        saveState();
        pickAddAndOpen(ord);
        return;
      }
      if (btn.dataset.pickOrder) {
        const ord = findOrder(btn.dataset.pickOrder);
        if (!ord) { toast('Заказ не найден'); closePickSheet(); return; }
        pickAddAndOpen(ord);
      }
    });

    // «Заполни»: поля заказа и изделия
    const wsForm = $('#wsForm');
    wsForm.addEventListener('input', e => {
      const t = e.target;
      if (!wsWorking || !t.dataset) return;
      if (t.dataset.order) {
        wsWorking.order[t.dataset.order] = t.value;
        if (t.dataset.order === 'installDate' || t.dataset.order === 'date' || t.dataset.order === 'address' || t.dataset.order === 'comment') renderWsMetrics();
        return;
      }
      if (t.dataset.wskey && t.type !== 'checkbox' && t.tagName !== 'SELECT') {
        wsWorking.ws[t.dataset.wskey] = t.value;
        renderWsMetrics();
      }
    });
    wsForm.addEventListener('change', e => {
      const t = e.target;
      if (!wsWorking || !t.dataset) return;
      if (t.dataset.order) {
        wsWorking.order[t.dataset.order] = t.value;
        if (t.tagName === 'SELECT') { const sc = $('#wsBody'); const top = sc.scrollTop; renderWsForm(); renderWsMetrics(); sc.scrollTop = top; }
        return;
      }
      if (t.dataset.orderToggle) {
        wsWorking.order[t.dataset.orderToggle] = t.checked;
        renderWsMetrics();
        return;
      }
      if (t.dataset.wskey) {
        wsWorking.ws[t.dataset.wskey] = t.type === 'checkbox' ? t.checked : t.value;
        const sc = $('#wsBody');
        const top = sc.scrollTop;
        renderWsForm();
        renderWsMetrics();
        sc.scrollTop = top;
      }
    });
    wsForm.addEventListener('click', e => {
      const btn = e.target.closest('[data-ws-action]');
      if (!btn || !wsWorking) return;
      if (btn.dataset.wsAction === 'order-from-smeta') {
        const res = calcFor(wsWorking.item);
        wsWorking.order.amount = String(wsRound(res.total, 2));
        const rate = (wsWorking.item.inputs || {}).rate;
        if (rate != null && rate !== '') wsWorking.order.rate = String(N(rate));
        const sc = $('#wsBody'); const top = sc.scrollTop;
        renderWsForm(); renderWsMetrics(); sc.scrollTop = top;
        toast('Сумма и курс подставлены из расчёта изделия');
      }
    });
    $('#wsBack').addEventListener('click', closeWsEditor);
    $('#wsSave').addEventListener('click', saveWsEditor);

    // «Спецификация»
    $('#specBack').addEventListener('click', closeSpecView);
    $('#specCopy').addEventListener('click', copySpec);
    $('#specShare').addEventListener('click', shareSpec);
    $('#specContent').addEventListener('click', e => {
      const btn = e.target.closest('[data-spec-action]');
      if (!btn) return;
      if (btn.dataset.specAction === 'open-ws' && specWorking) {
        const oid = specWorking.orderRecord.id;
        const iid = specWorking.item.id;
        closeSpecView();
        openWsForOrderItem(oid, iid);
      }
    });

    // Кнопки редактора изделия
    $('#editorForm').addEventListener('input', e => {
      const t = e.target;
      if (!working) return;
      if (t.dataset && t.dataset.key && t.type !== 'checkbox' && t.tagName !== 'SELECT') {
        working.inputs[t.dataset.key] = t.value;
        renderEditorOutput();
      }
    });
    $('#editorForm').addEventListener('change', e => {
      const t = e.target;
      if (!working || !t.dataset) return;
      if (t.dataset.comboFor) {
        if (t.value) {
          working.inputs[t.dataset.comboFor] = t.value;
          const scroller = $('#editorBody');
          const top = scroller.scrollTop;
          renderEditorForm();
          renderEditorOutput();
          scroller.scrollTop = top;
        }
        return;
      }
      if (!t.dataset.key) return;
      if (t.type === 'checkbox') working.inputs[t.dataset.key] = t.checked;
      else working.inputs[t.dataset.key] = t.value;
      if (t.type === 'checkbox' || t.tagName === 'SELECT') {
        const scroller = $('#editorBody');
        const top = scroller.scrollTop;
        renderEditorForm();
        renderEditorOutput();
        scroller.scrollTop = top;
      }
    });
    $('#editorBack').addEventListener('click', closeEditor);
    $('#editorDelete').addEventListener('click', deleteWorkingItem);
    $('#editorSave').addEventListener('click', () => saveEditor());
    $('#editorWs').addEventListener('click', () => {
      if (!working) return;
      if (saveEditor({ keepOpen: true })) {
        const oc = working.orderCtx;
        if (oc) openWsForOrderItem(oc.orderId, oc.itemId);
        else openCalcWsOrSpec(working.id, 'ws');
        renderChrome();
      }
    });
    $('#editorSpec').addEventListener('click', () => {
      if (!working) return;
      if (saveEditor({ keepOpen: true })) {
        const oc = working.orderCtx;
        if (oc) openSpecForOrderItem(oc.orderId, oc.itemId);
        else openCalcWsOrSpec(working.id, 'spec');
        renderChrome();
      }
    });

    // Подтверждение
    $('#confirmCancel').addEventListener('click', closeConfirm);
    $('#confirmOk').addEventListener('click', () => {
      const cb = confirmCallback;
      closeConfirm();
      if (cb) cb();
    });
    $('#confirmBackdrop').addEventListener('click', e => { if (e.target === $('#confirmBackdrop')) closeConfirm(); });

    // Аппаратная кнопка «Назад» в Android
    window.handleBack = function () {
      if ($('#confirmBackdrop').classList.contains('open')) { closeConfirm(); return true; }
      if ($('#pickSheet').classList.contains('open')) { closePickSheet(); return true; }
      if ($('#tariffsView').classList.contains('open')) { closeTariffs(); return true; }
      if ($('#specView').classList.contains('open')) { closeSpecView(); return true; }
      if ($('#wsEditor').classList.contains('open')) { closeWsEditor(); return true; }
      if ($('#editor').classList.contains('open')) { closeEditor(); return true; }
      if ($('#sheet').classList.contains('open')) { closeSheet(); return true; }
      if ($('#orderView').classList.contains('open')) { closeOrderView(); return true; }
      if (tab !== 'summary') { switchTab('summary'); return true; }
      return false;
    };
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && !$('#loginScreen').classList.contains('open')) window.handleBack();
    });
    // Входящая ссылка из Android (renovation://order?d=…) или смены #order=…
    window.renovationImportLink = function (url) { return handleIncomingLink(url, { silent: false }); };
    window.addEventListener('hashchange', function () {
      const link = readLocationOrderLink();
      if (!link) return;
      handleIncomingLink(link, { silent: false });
      clearOrderLinkFromUrl();
    });
    // Связь вернулась — отправляем накопленные изменения
    window.addEventListener('online', function () {
      if (state && db && db.sync && String(db.sync.url || '').trim()) syncNow({ silent: true });
    });
  }

  function init() {
    bindEvents();
    db = loadDb();
    econChartPeriodLoad();
    // Входящая ссылка из адресной строки: если вход не выполнен — запомним до входа
    const locLink = readLocationOrderLink();
    if (locLink) {
      const data = decodeOrderLink(locLink);
      if (data) pendingLinkData = data;
      clearOrderLinkFromUrl();
    }
    if (db.session && USER_BY_ID[db.session]) {
      state = db.users[db.session];
      tab = 'summary';
      hideLogin();
      renderAll();
      afterLogin();
    } else {
      showLogin();
    }
    // Офлайн-кеш для PWA (работает только при открытии по http/https; в APK — file://)
    if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
      try { navigator.serviceWorker.register('./sw.js').catch(() => {}); } catch (e) {}
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();

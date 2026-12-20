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
    workshop: '<rect x="5" y="4" width="14" height="17" rx="2.5"/><path d="M9 4.5h6v3H9zM8.5 11.5h7M8.5 15h7M8.5 18.5h4"/>',
    spec: '<path d="M7 3h7l4 4v14H7z"/><path d="M14 3v4h4M10 12h6M10 16h6"/>',
    orders: '<rect x="5" y="4" width="14" height="17" rx="2.5"/><path d="M9 3.5h6v3H9zM8.5 11h7M8.5 14.5h7M8.5 18h4"/>',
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
    return rubFmt.format(Math.abs(n) < 0.005 ? 0 : n) + ' ₽';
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
  // Ольга и Яна в данных обозначаются как «Дизайнер 1» и «Дизайнер 2» (см. WS_DESIGNERS).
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
  function newOrderRecord(profile) {
    return { id: newId(), profile: profile, createdAt: Date.now(), updatedAt: Date.now(), order: defaultOrder(), items: [] };
  }
  // Размеры/ткань из расчёта подставляем в пустые поля «Заполни», чтобы заказ не зависел от сметы.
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
    return {
      id: raw.id || newId(), cat: raw.cat, profile: profile,
      createdAt: raw.createdAt || Date.now(), updatedAt: raw.updatedAt || raw.createdAt || Date.now(),
      ws: ws, inputs: inputs, order: per
    };
  }
  function normalizeOrderRecord(raw, profile) {
    const base = newOrderRecord(profile);
    if (!raw || typeof raw !== 'object') return base;
    base.id = raw.id || base.id;
    base.createdAt = raw.createdAt || base.createdAt;
    base.updatedAt = raw.updatedAt || base.createdAt;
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
    if (!state || !Array.isArray(state.orders)) return null;
    return state.orders.find(o => o.id === orderId) || null;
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

  function emptyDb() {
    const d = { version: 1, session: null, users: {} };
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
    } else {
      // Перенос данных прежней версии приложения для Татьяны (если они есть на устройстве)
      try {
        const legacyRaw = localStorage.getItem(LEGACY_TATIANA_KEY);
        if (legacyRaw) d.users.tatiana = normalizeUserState(JSON.parse(legacyRaw), 'tatiana');
      } catch (e) {}
    }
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
  }

  // ---------- UI-состояние ----------
  let tab = 'summary';
  let working = null; // редактируемое изделие (сметы или заказа)
  let wsWorking = null; // { orderRecord, item, ws, order } в форме «Заполни»
  let specWorking = null; // { orderRecord, item, view, order, spec } в окне «Спецификация»
  let orderWorking = null; // открытый заказ
  let pickWorking = null; // { calcId, kind: 'ws' | 'spec' } выбор заказа для изделия из сметы
  let sheetOrderId = null; // не null — шторка категорий открыта для добавления изделия в заказ
  let loginUser = null;
  let confirmCallback = null;
  let toastTimer = null;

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
  }
  function logout() {
    saveDb();
    db.session = null;
    state = null;
    tab = 'summary';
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
    shareBtn.setAttribute('aria-label', 'Поделиться сметой');
    if (tab === 'summary') {
      sub.textContent = (u ? u.name : '') + ' · профиль ' + pTitle + ' · смета';
      shareBtn.classList.toggle('off', state.items.length === 0);
      if (!state.items.length) {
        hero.innerHTML = '<div class="hero-sub">Добавьте изделия — приложение посчитает стоимость по формулам профиля «' + esc(pTitle) + '».</div>';
      } else {
        const count = state.items.length;
        let chips = '<span class="hero-chip">' + count + ' ' + plural(count, ['изделие', 'изделия', 'изделий']) + '</span>';
        if (sum.totalDiscountAmount > 0.004) {
          chips += '<span class="hero-chip accent">скидка ' + fmtMoney(sum.totalDiscountAmount) + '</span><span class="hero-chip">без скидки ' + fmtMoney(sum.totalRaw) + '</span>';
        }
        hero.innerHTML = '<div class="hero-label">Итого по смете</div>' +
          '<div class="hero-total">' + fmtMoney(sum.totalDisc) + '</div>' +
          '<div class="hero-meta">' + chips + '</div>';
      }
    } else if (tab === 'items') {
      sub.textContent = (u ? u.name : '') + ' · изделия · смета';
      shareBtn.classList.toggle('off', state.items.length === 0);
      if (state.items.length) {
        hero.innerHTML = '<div class="hero-sub">Изделий в смете: <b>' + state.items.length + '</b> · сумма: <b>' + fmtMoney(sum.totalDisc) + '</b><br>«Заполни» и спецификации сохраняются в заказах и не зависят от сметы.</div>';
      } else {
        hero.innerHTML = '<div class="hero-sub">Список расчётных изделий появится здесь после добавления. «Заполни» и спецификации хранятся в разделе «Заказы».</div>';
      }
    } else if (tab === 'orders') {
      const orders = state.orders || [];
      const itemsCount = orders.reduce((n, o) => n + (o.items ? o.items.length : 0), 0);
      sub.textContent = (u ? u.name : '') + ' · заказы';
      shareBtn.classList.add('off');
      if (orders.length) {
        hero.innerHTML = '<div class="hero-sub">Заказов: <b>' + orders.length + '</b> · изделий в заказах: <b>' + itemsCount + '</b><br>Один заказ — один адрес. «Заполни» и спецификации хранятся в заказах и не зависят от сметы.</div>';
      } else {
        hero.innerHTML = '<div class="hero-sub">Заказы не зависят от сметы: один заказ — один адрес, внутри — разные изделия (до 15 одинаковых с разными размерами и тканями) со своими «Заполни» и спецификацией.</div>';
      }
    } else {
      sub.textContent = (u ? u.name : '') + ' · тарифы · профиль ' + pTitle;
      shareBtn.classList.add('off');
      hero.innerHTML = '<div class="hero-sub">Цены и коэффициенты профиля «' + esc(pTitle) + '». Изменения сохраняются в вашем профиле и сразу влияют на расчёт.</div>';
    }
  }

  // ---------- Смета ----------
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
        '<div class="empty-title">Смета пока пуста</div>' +
        '<div class="empty-text">Добавьте изделие — стоимость посчитается автоматически по формулам профиля «' + esc(PROFILE_TITLES[state.profile] || 'Андрей') + '». Смета — это только расчёт: её можно очистить, а заказы, «Заполни» и спецификации сохранятся в разделе «Заказы».</div>' +
        '<button class="btn accent block" data-action="add">' + icon('plus') + ' Добавить изделие</button>' +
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
        '<div class="card-head"><div><div class="card-title">Смета по категориям</div><div class="card-sub">Скидку можно указать для каждой категории</div></div></div>' +
        '<div class="sum-list" id="sumList">' + rowsHtml + '</div>' +
      '</div>' +
      '<div class="summary-total-note" id="summaryTotalNote">' + summaryNoteHtml(sum) + '</div>' +
      '<div class="summary-actions">' +
        '<button class="btn primary wide" data-action="share">' + icon('share') + ' Поделиться сметой</button>' +
        '<button class="btn outline" data-action="add">' + icon('plus') + ' Добавить изделие</button>' +
        '<button class="btn text-danger" data-action="clear">' + icon('trash') + ' Очистить смету</button>' +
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

  // ---------- Изделия ----------
  function itemMetaText(item, res) {
    const v = item.inputs || {};
    const parts = [];
    if (item.cat === 'masks') {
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
          '<div class="empty-title">Изделий в смете пока нет</div>' +
          '<div class="empty-text">Нажмите «Добавить изделие», выберите категорию и заполните параметры. Расчёт появится сразу. «Заполни» и «Спецификация» на карточке сохраняют данные в заказе — они не зависят от сметы.</div>' +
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
      '<div class="page-head"><div><div class="page-title">Изделия</div><div class="page-sub">Нажмите на карточку, чтобы изменить параметры. «Заполни» и «Спецификация» сохраняются в заказе (раздел «Заказы») и не зависят от сметы.</div></div></div>';
    groups.forEach((items, cat) => {
      const def = defs[cat];
      if (!def) return;
      let groupSum = 0;
      const cards = items.map(it => {
        const res = calcFor(it);
        groupSum += res.total;
        return '<div class="item-card" data-id="' + it.id + '">' +
          '<div class="item-glyph" style="background:' + def.color + '">' + esc(def.glyph) + '</div>' +
          '<div class="item-info">' +
            '<div class="item-name">' + esc(itemDisplayName(it)) + '</div>' +
            '<div class="item-meta">' + esc(itemMetaText(it, res)) + '</div>' +
            '<div class="item-buttons">' +
              '<button class="mini-label" data-action="ws-edit" data-id="' + it.id + '" title="Открыть «Заполни» (данные сохраняются в заказе)">' + icon('workshop') + ' Заполни</button>' +
              '<button class="mini-label" data-action="spec-view" data-id="' + it.id + '" title="Открыть спецификацию изделия (сохраняется в заказе)">' + icon('spec') + ' Спецификация</button>' +
            '</div>' +
          '<div class="item-right">' +
            '<div class="item-total">' + fmtMoney(res.total) + '</div>' +
            '<div class="item-actions">' +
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
  // Смета (state.items) — только расчёт: её очистка и удаление изделий заказы не затрагивают.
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
  function addNewOrder() {
    const o = newOrderRecord(state.profile);
    o.order.date = todayIso();
    state.orders.push(o);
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
    if (String(per.amount == null ? '' : per.amount).trim() !== '') parts.push('сумма: ' + fmtMoney(N(per.amount)));
    if (String(per.comment == null ? '' : per.comment).trim() !== '') parts.push('комментарий: ' + String(per.comment).trim());
    if (per.naveska) parts.push('навеска');
    return parts.join(' · ');
  }
  function renderOrdersTab() {
    const orders = (state.orders || []).slice().sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0));
    if (!orders.length) {
      return '<div class="tab-page"><div class="empty">' +
        '<div class="empty-art">' + emptyArt() + '</div>' +
        '<div class="empty-title">Заказов пока нет</div>' +
        '<div class="empty-text">Заказ — это один адрес. Внутри может быть несколько разных изделий и до ' + MAX_ORDER_CAT + ' одинаковых с разными размерами и тканями. «Заполни» и спецификации каждого изделия хранятся в заказе и не зависят от сметы.</div>' +
        '<button class="btn accent block" data-action="new-order">' + icon('plus') + ' Создать заказ</button>' +
      '</div></div>';
    }
    let html = '<div class="tab-page">' +
      '<div class="page-head"><div><div class="page-title">Заказы</div><div class="page-sub">Один заказ — один адрес. Изделия, «Заполни» и спецификации не зависят от сметы.</div></div></div>' +
      '<button class="btn primary block new-order-btn" data-action="new-order">' + icon('plus') + ' Новый заказ</button>' +
      '<div class="orders-list">';
    orders.forEach(o => {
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
      html += '<button type="button" class="order-card" data-order-id="' + o.id + '">' +
        '<div class="order-card-top">' +
          '<div class="order-address">' + esc(addr || 'Адрес не указан') + '</div>' +
          '<span class="order-status' + (f.status ? '' : ' draft') + '">' + esc(f.status || 'Без статуса') + '</span>' +
        '</div>' +
        '<div class="order-meta">' +
          (f.customer ? 'Клиент: ' + esc(f.customer) + ' · ' : '') +
          (f.designer ? 'дизайнер: ' + esc(f.designer) + ' · ' : '') +
          'изделий: ' + count +
          (wsTotal > 0 ? ' · полей «Заполни»: ' + wsTotal : '') +
        '</div>' +
        (catText ? '<div class="order-meta">' + esc(catText) + '</div>' : '') +
        '<div class="order-foot"><span>' + esc(dateTxt) + (amt.filled ? ' · сумма изделий: ' + fmtMoney(amt.sum) : '') + '</span>' +
          '<span class="order-foot-open">Открыть ' + icon('chevron') + '</span></div>' +
      '</button>';
    });
    html += '</div></div>';
    return html;
  }

  // Поля общих данных заказа в экране заказа (не путать с data-order в форме «Заполни»)
  function orderFieldHtml(key, label, value, opts) {
    opts = opts || {};
    return '<label class="field' + (opts.full ? ' full' : '') + '"><span class="field-label">' + esc(label) + '</span>' +
      '<div class="input-wrap"><input class="order-input" type="' + (opts.type || 'text') + '"' + (opts.inputmode ? ' inputmode="' + opts.inputmode + '"' : '') + ' autocomplete="off" data-ofield="' + key + '" value="' + esc(value == null ? '' : value) + '"' + (opts.placeholder ? ' placeholder="' + esc(opts.placeholder) + '"' : '') + '></div></label>';
  }
  function orderFieldStatusHtml(value) {
    const opts = ['<option value="">Не выбран</option>'].concat(WS_STATUSES.map(s => '<option value="' + esc(s) + '"' + (value === s ? ' selected' : '') + '>' + esc(s) + '</option>')).join('');
    return '<label class="field"><span class="field-label">Статус</span><div class="select-wrap"><select class="select-input" data-ofield="status">' + opts + '</select></div></label>';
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
    order.updatedAt = Date.now();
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
      text: 'Заказ «' + orderTitleText(order) + '» и все его изделия (' + n + ' шт.) с данными «Заполни» и спецификациями будут удалены. Смета останется без изменений.',
      okLabel: 'Удалить',
      onOk: () => {
        state.orders = state.orders.filter(o => o.id !== orderId);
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
    const copy = normalizeOrderItem({
      id: newId(), cat: src.cat, profile: src.profile || order.profile || state.profile,
      createdAt: now, updatedAt: now,
      ws: clone(src.ws || {}), inputs: clone(src.inputs || {}),
      order: { amount: '', comment: (src.order || {}).comment || '', naveska: !!(src.order || {}).naveska }
    }, order.profile || state.profile);
    order.items.push(copy);
    order.updatedAt = now;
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
      text: 'Изделие «' + itemDisplayName(view) + '» будет удалено из заказа вместе с его «Заполни» и спецификацией. Смета не изменится.',
      okLabel: 'Удалить',
      onOk: () => {
        removeOrderItem(orderId, itemId);
        if (orderWorking && orderWorking.id === orderId) renderOrderView();
        renderAll();
        toast('Изделие удалено из заказа');
      }
    });
  }
  // Сохранение расчётного изделия из сметы в заказ: снимок параметров изделия,
  // «Заполни» остаётся в заказе и не зависит от сметы.
  function addCalcItemToOrder(order, calc) {
    if (orderCatCount(order, calc.cat) >= MAX_ORDER_CAT) {
      toast('В заказе уже ' + MAX_ORDER_CAT + ' изделий категории «' + elsTitle(calc.cat) + '» — выберите другой заказ или создайте новый');
      return null;
    }
    const now = Date.now();
    const oi = normalizeOrderItem({
      id: newId(), cat: calc.cat, profile: order.profile || state.profile,
      createdAt: now, updatedAt: now, ws: {}, inputs: clone(calc.inputs || {}),
      order: { amount: '', comment: '', naveska: false }
    }, order.profile || state.profile);
    order.items.push(oi);
    order.updatedAt = now;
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
    $('#pickSub').textContent = 'Куда сохранить ' + what + ' изделия «' + itemDisplayName(calc) + '»? Данные останутся в заказе, даже если очистить смету.';
    const orders = (state.orders || []).slice().sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0));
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
        '<span class="cat-desc">' + (f.customer ? 'клиент: ' + esc(f.customer) + ' · ' : '') + 'изделий: ' + orderItemsCount(o) + (f.status ? ' · ' + esc(f.status) : '') + (lim ? ' · лимит ' + MAX_ORDER_CAT + ' для этой категории' : '') + '</span></span>' +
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
          '<li><b>«Заполни» и «Спецификация» — у каждого изделия заказа.</b> Общих вкладок больше нет: кнопки находятся на карточке изделия в смете (раздел «Изделия»), на карточке изделия в заказе и в редакторе изделия. Общие поля заказа (адрес, клиент, даты, статус, дизайнер, предоплата, курс) хранятся в заказе, сумма изделия, комментарий монтажнику и навеска — у каждого изделия заказа.</li>' +
          '<li><b>Смета и заказы разделены.</b> Смета — временный расчёт: очистка сметы и удаление расчётных изделий не удаляют заказы, «Заполни» и спецификации. Один заказ — один адрес; в нём может быть несколько разных изделий и до ' + MAX_ORDER_CAT + ' одинаковых (одной категории) с разными размерами и тканями. Новые изделия добавляются в уже существующий заказ.</li>' +
          '<li><b>Дизайнеры:</b> Ольга обозначается как «Дизайнер 1», Яна — как «Дизайнер 2».</li>' +
          '<li><b>Тексты спецификаций по формулам таблиц:</b> римские шторы, шторы, плиссе, Роль (Uni2 Свободные), Uni2, Uni2 ДН, Жалюзи. Для москиток текст собирается приложением по полям формы (в книге формула листа «Спецификация москитки» ошибочно ссылается на «Заполни Плиссе»). Списки значений «Заполни» взяты из xlsx, различия профилей Андрея и Татьяны учтены.</li>' +
          '<li><b>СКРИН, Жалюзи ALL, Кафе:</b> в исходных таблицах AppSheet для этих категорий нет формы «Заполни» и текста спецификации — сохраняются только поля заказа изделия.</li>' +
          '<li>Доступ к калькулятору: Андрей, Павел, Татьяна (PIN). Раздел «Экономика» — отдельная программа, в это приложение не входит.</li>' +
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
    const opts = ['<option value="">Не выбран</option>'].concat(WS_STATUSES.map(s => '<option value="' + esc(s) + '"' + (value === s ? ' selected' : '') + '>' + esc(s) + '</option>')).join('');
    return '<label class="field"><span class="field-label">Статус</span><div class="select-wrap"><select class="select-input" data-order="status">' + opts + '</select></div></label>';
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
      '<div class="card-head"><div><div class="card-title">Заказ</div><div class="card-sub">Общие поля заказа — для всех изделий этого адреса; сумма изделия, комментарий и навеска — для этого изделия. Хранятся в заказе, а не в смете.</div></div>' +
      '<button class="mini-link" data-ws-action="order-from-smeta">Из сметы</button></div>' +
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
            '<div class="toggle-text"><div class="toggle-label">Навеска</div><div class="toggle-hint">Для штор: «Да» — в спецификацию выводится стоимость навески для дизайнера: (гардина + портьера) × 8 + подкладка × 4. «Нет» — навеска 0 руб.</div></div>' +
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
        '<div class="card-sub">В AppSheet для категории «' + esc(elsTitle(cat)) + '» нет отдельной формы «Заполни» — для изделия сохраняются общие поля заказа. Текст спецификации для этой категории не формируется.</div></div>';
    }
    $('#wsForm').innerHTML = html;
  }
  function elsTitle(cat) {
    const d = cats()[cat];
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
      rows.push({ label: 'Навеска для дизайнера', value: m.naveskaOn ? wsFmtRu(m.naveska, 3) + ' руб.' : '0 руб. (навеска выключена)' });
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
          : 'В исходных таблицах AppSheet для категории «' + esc(elsTitle(cat)) + '» нет формы «Заполни» и текста спецификации. Сохраняются только общие поля заказа изделия.') + '</div></div>';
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
    else if (item.cat === 'curtains') params = (v.type || 'Штора') + ' · ' + fmtNum(N(v.width)) + ' × ' + fmtNum(N(v.height)) + ' см · коэффициент ' + String(v.k || '') + ' · количество ' + fmtNum(N(v.qty)) + ' шт.' + (isLining(v.lining) ? ' · с подкладкой' : '');
    else params = fmtNum(N(v.width)) + ' × ' + fmtNum(N(v.height)) + ' см · количество ' + fmtNum(N(v.qty)) + ' шт.';
    let note;
    if (!wsSpecSupported(item.cat)) note = 'Ширина, высота и количество берутся из параметров изделия в заказе. Поля заказа сохраняются в заказе и не зависят от сметы.';
    else if (item.cat === 'role' || item.cat === 'uni2' || item.cat === 'uni2dn') note = 'Ширина, высота и количество для спецификации берутся из полей формы (если поле пустое — из параметров изделия в заказе). Данные сохраняются в заказе и не зависят от сметы.';
    else note = 'Ширина, высота, количество, коэффициент и тип изделия берутся из параметров изделия в заказе. Данные «Заполни» сохраняются в заказе и не зависят от сметы.';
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
    item.updatedAt = now;
    order.updatedAt = now;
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
        '<div class="card-sub">В исходных таблицах AppSheet для категории «' + esc(def ? def.title : view.cat) + '» нет формы «Заполни» и текста спецификации. Поля заказа и изделия можно заполнить кнопкой «Заполни» — данные хранятся в заказе.</div>' +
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
      '<li><b>Шторы:</b> дата в шапке = дата монтажа − 7 дней; комната, изделие и ширина; ткани с метражом; карнизы и фурнитура из блока «Аксессуары» изделия; «Навеска … руб.» при включённом переключателе «Навеска».</li>' +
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
    if (tab === 'summary') main.innerHTML = renderSummaryTab();
    else if (tab === 'items') main.innerHTML = renderItemsTab();
    else if (tab === 'orders') main.innerHTML = renderOrdersTab();
    else main.innerHTML = renderTariffsTab();
    window.scrollTo(0, 0);
  }
  function overlayOpen() {
    return ['#editor', '#wsEditor', '#specView', '#orderView', '#sheet', '#pickSheet'].some(s => {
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
    $$('.nav-item').forEach(b => b.classList.toggle('active', b.dataset.tab === tab));
    const badge = $('#itemsBadge');
    badge.hidden = state.items.length === 0;
    badge.textContent = String(state.items.length);
    const ob = $('#ordersBadge');
    const orders = state.orders || [];
    if (ob) { ob.hidden = orders.length === 0; ob.textContent = String(orders.length); }
    updateFabVisibility();
    renderHeader();
  }
  function renderAll() {
    renderChrome();
    renderTab();
  }
  function switchTab(next) {
    if (!state) return;
    if (tab === next) { window.scrollTo(0, 0); return; }
    tab = next;
    renderChrome();
    renderTab();
  }

  // ---------- Выбор категории (bottom sheet) ----------
  function buildSheetList() {
    const defs = cats();
    const order = sheetOrderId ? findOrder(sheetOrderId) : null;
    $('#sheetList').innerHTML = categoryOrder().map(key => {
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
      $('#sheetSub').textContent = 'Выберите категорию · профиль ' + (PROFILE_TITLES[state.profile] || 'Андрей');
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
    const def = cats()[cat];
    if (!def) return;
    const existingInputs = existing && existing.inputs ? existing.inputs : null;
    working = existing
      ? { id: existing.id, cat: existing.cat, inputs: Object.assign({}, def.defaults, existingInputs || {}), _isNew: false, orderCtx: orderId ? { orderId: orderId, itemId: existing.id } : null }
      : { id: null, cat: cat, inputs: clone(def.defaults), _isNew: true, orderCtx: orderId ? { orderId: orderId, itemId: null } : null };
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
    const def = cats()[working.cat], v = working.inputs;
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
    const e = engFor();
    const err = e.validateItem(working);
    if (err) { toast(err); return false; }
    if (working.orderCtx) return saveOrderEditor(opts);
    if (working._isNew) {
      const item = {
        id: newId(), profile: state.profile, cat: working.cat, inputs: clone(working.inputs),
        createdAt: Date.now(), updatedAt: Date.now(), orderId: null, orderItemId: null
      };
      state.items.push(item);
      working.id = item.id;
      working._isNew = false;
      saveState();
      if (!opts.keepOpen) { closeEditor(); renderAll(); }
      toast('Изделие добавлено в смету');
    } else {
      const idx = state.items.findIndex(it => it.id === working.id);
      if (idx >= 0) { state.items[idx].inputs = clone(working.inputs); state.items[idx].updatedAt = Date.now(); }
      saveState();
      if (!opts.keepOpen) { closeEditor(); renderAll(); }
      toast('Изменения сохранены в смете');
    }
    return true;
  }
  // Сохранение изделия в заказ (новое или изменение параметров существующего).
  // Параметры изделия в заказе — собственные: смета и заказ независимы.
  function saveOrderEditor(opts) {
    const oc = working.orderCtx;
    const order = findOrder(oc.orderId);
    if (!order) { toast('Заказ не найден'); return false; }
    const now = Date.now();
    const orderOpen = orderWorking && orderWorking.id === order.id && $('#orderView').classList.contains('open');
    if (!oc.itemId) {
      if (orderCatCount(order, working.cat) >= MAX_ORDER_CAT) {
        toast('В одном заказе может быть не более ' + MAX_ORDER_CAT + ' изделий категории «' + elsTitle(working.cat) + '»');
        return false;
      }
      const oi = normalizeOrderItem({
        id: newId(), cat: working.cat, profile: order.profile || state.profile,
        createdAt: now, updatedAt: now, ws: {}, inputs: clone(working.inputs),
        order: { amount: '', comment: '', naveska: false }
      }, order.profile || state.profile);
      order.items.push(oi);
      order.updatedAt = now;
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
    oi.inputs = inputs;
    oi.ws = ws;
    oi.updatedAt = now;
    order.updatedAt = now;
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
        text: 'Изделие «' + nm + '» будет удалено из заказа вместе с его «Заполни» и спецификацией. Смета не изменится.',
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
      title: 'Удалить изделие из сметы?',
      text: 'Расчётное изделие будет удалено из сметы. Заказы, «Заполни» и спецификации не изменятся.',
      okLabel: 'Удалить',
      onOk: () => {
        state.items = state.items.filter(it => it.id !== id);
        saveState();
        closeEditor();
        renderAll();
        toast('Изделие удалено из сметы');
      }
    });
  }

  // ---------- Поделиться / копировать ----------
  function buildShareText() {
    const sum = sumFor();
    const u = currentUser();
    const lines = ['Смета — Renovation (' + (u ? u.name : '') + ', профиль ' + (PROFILE_TITLES[state.profile] || '') + ')', new Date().toLocaleDateString('ru-RU'), ''];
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
    if (!state.items.length) { toast('Смета пуста — добавьте изделия'); return; }
    shareAnyText(buildShareText(), 'Смета — Renovation');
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
    toast('Изделие продублировано в смете');
  }
  function confirmDeleteItem(id) {
    const it = state.items.find(x => x.id === id);
    if (!it) return;
    showConfirm({
      title: 'Удалить изделие из сметы?',
      text: 'Расчётное изделие «' + itemDisplayName(it) + '» будет удалено из сметы. Заказы, «Заполни» и спецификации не изменятся.',
      okLabel: 'Удалить',
      onOk: () => {
        state.items = state.items.filter(x => x.id !== id);
        saveState();
        renderAll();
        toast('Изделие удалено из сметы');
      }
    });
  }
  function confirmClearSummary() {
    if (!state.items.length) return;
    showConfirm({
      title: 'Очистить смету?',
      text: 'Будут удалены все расчётные изделия из сметы (' + state.items.length + ' шт.) и скидки. Заказы, «Заполни» и спецификации сохранятся; тарифы останутся без изменений.',
      okLabel: 'Очистить',
      onOk: () => {
        state.items = [];
        state.discounts = {};
        saveState();
        renderAll();
        toast('Смета очищена — заказы сохранены');
      }
    });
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
    $('#orderDelete').innerHTML = icon('trash');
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
      const actionEl = e.target.closest('[data-action]');
      if (actionEl) {
        const action = actionEl.dataset.action;
        if (action === 'add') { openSheet(); return; }
        if (action === 'new-order') { createOrder(); return; }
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

    // Поля заказа и скидки в смете (без перерисовки, чтобы не терять фокус)
    $('#main').addEventListener('input', e => {
      const t = e.target;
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

    // Экран заказа: общие поля и изделия
    const orderBody = $('#orderBody');
    orderBody.addEventListener('input', e => {
      const t = e.target;
      if (!orderWorking || !t.dataset || !t.dataset.ofield) return;
      orderWorking.order = normalizeOrder(orderWorking.order);
      orderWorking.order[t.dataset.ofield] = t.value;
      orderWorking.updatedAt = Date.now();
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
      orderWorking.updatedAt = Date.now();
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
    $('#orderDelete').addEventListener('click', () => { if (orderWorking) deleteOrder(orderWorking.id); });

    // Шторка выбора заказа для «Заполни» / «Спецификации» изделия из сметы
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
      if (!working || !t.dataset || !t.dataset.key) return;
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
  }

  function init() {
    bindEvents();
    db = loadDb();
    if (db.session && USER_BY_ID[db.session]) {
      state = db.users[db.session];
      hideLogin();
      renderAll();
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

// «Заполни» и «Спецификация» по каждому изделию (офлайн-версия форм AppSheet).
// Тексты спецификаций перенесены из формул книг «Заполни Андрей.xlsx» и
// «Заполни Татьяна.xlsx»: римские, шторы, плиссе, Роль, Uni2, Uni2 ДН, жалюзи.
// Для москиток собирается текст по полям формы «Заполни москитки».

const N = (v) => {
  if (typeof v === 'number') return Number.isFinite(v) ? v : 0;
  const s = String(v == null ? '' : v).replace(/\s+/g, '').replace(',', '.');
  const n = parseFloat(s);
  return Number.isFinite(n) ? n : 0;
};

// ---------- Справочники (значения списков из форм «Заполни …» xlsx) ----------
// Комнаты в формах (кроме «Роль» у Андрея) — 8 значений; в «Роль» Андрея добавлена «Терасса».
const WS_ROOMS = ['Спальня', 'Кухня', 'Балкон', 'Зал', 'Детская 1', 'Детская 2', 'Комната 1', 'Комната 2'];
const WS_ROOMS_ROLE_ANDREI = ['Спальня', 'Кухня', 'Балкон', 'Зал', 'Терасса', 'Детская 1', 'Детская 2', 'Комната 1', 'Комната 2'];
const WS_ROMAN_PRODUCERS = ['ADEKO', 'ELYSIUM', 'EL DESING', 'NOPE', 'ESPERANSA', 'EcoBella', 'Ultra', 'Anka', 'Espokada', 'Svetlana', 'Mona Lisa'];
const WS_CURTAIN_PRODUCERS = ['ADEKO', 'ELYSIUM', 'EL DESING', 'NOPE', 'ESPERANSA', 'EcoBella', 'Ultra', 'Anka', 'Espokada', 'Svetlana', 'Mona Lisa', 'Philosophy'];
const WS_ROMAN_KINDS = ['Одинарная', 'Двойная'];
const WS_ROMAN_CONTROLS = ['L', 'R', 'LR'];
const WS_ROMAN_FOLDS = ['Кулиска наружу', 'Лента одна строчка', 'Кулиска внутрь', 'Лента две строчки'];
const WS_CHAINS = ['Белая пласт', 'Хром мет'];
// Статусы заказа (версия 1.8): только два — «Договор» (синий) и «Не заключен» (белый/серый).
// Старые значения переносятся: «Заключен» → «Договор», «Дожим»/«Не взят» → «Не заключен».
const WS_STATUSES = ['Договор', 'Не заключен'];
function normalizeOrderStatus(v) {
  const s = String(v == null ? '' : v).trim();
  if (!s) return '';
  if (s === 'Договор') return 'Договор';
  if (s === 'Не заключен' || s === 'Не заключён') return 'Не заключен';
  if (s === 'Заключен' || s === 'Заключён') return 'Договор';
  return 'Не заключен';
}
function orderStatusDisplay(v) { return normalizeOrderStatus(v) || 'Не заключен'; }
function isOrderStatusDogovor(v) { return normalizeOrderStatus(v) === 'Договор'; }
const WS_PLISSE_PRODUCERS = ['СЗС', 'Delfa'];
const WS_PLISSE_INSTALLS = ['На кронштейны', 'В проем'];
const WS_PLISSE_FURNITURE = ['коричневый', 'темно-серый', 'антрацит'];
// «Роль» (лист «Заполни Роль»)
const WS_ROLE_WIDTH_VARIANTS = ['По ткани', 'Габарит'];
const WS_ROLE_CONTROLS = ['L', 'R', 'LR'];
const WS_ROLE_FURNITURE = ['комплектация коричневая', 'комплектация антрацит', 'комплектация черная'];
const WS_ROLE_CHAINS_ANDREI = ['150 белая', 'черная', 'хром', 'черная металл', 'Никель'];
const WS_ROLE_CHAINS_TATIANA = ['150 белая', 'черная', 'хром'];
const WS_FABRIC_CATS = ['1', '2', '3', '4', '5'];
// «Uni2» (лист «Заполни Uni2»)
const WS_UNI2_CONTROLS_ANDREI = ['L', 'R', 'LR', 'LL', 'RR'];
const WS_UNI2_CONTROLS_TATIANA = ['L', 'R', 'LR'];
const WS_UNI2_SPRINGS = ['пружина сверху', 'пружина снизу'];
const WS_UNI2_FURNITURE = ['коричневый', 'темно-серый', 'антрацит'];
// «Uni2 ДН» (лист «Заполни Uni2 ДН»)
const WS_UNI2DN_CONTROLS = ['L', 'R', 'LR'];
const WS_UNI2DN_CATS = [
  '0К160', '0К200', '0К240', '1К160', '1К200', '1К240',
  '2К160', '2К200', '2К240', '3К160', '3К200', '3К240',
  '4К160', '4К200', '4К240'
];
// «Жалюзи» (лист «Заполни Жалюзи»)
const WS_BLINDS_PRODUCERS = ['Amigo', 'Neofusion'];
const WS_BLINDS_LAMELLAS = ['50мм', '25мм'];
const WS_BLINDS_MOUNTS = ['Трос', 'Тесьма'];
// «Москитки» (лист «Заполни москитки»)
const WS_MASK_PRODUCTS = ['Москитные внутренние', 'Москитные наружные', 'Плиссе горизонт', 'Плиссе вертикаль', 'Плиссе двойные'];
const WS_MASK_COLORS = ['Белый', 'Коричневый', 'Антрацит'];
const WS_MASK_SIZES = ['Габарит', 'По ткани'];
const WS_MASK_THRESHOLDS = ['Низкий', 'Стандарт'];

// Дизайнеры в заказах: Андрей, Павел, Татьяна, «Дизайнер 1» и «Дизайнер 2».
const WS_DESIGNERS = ['Андрей', 'Павел', 'Татьяна', 'Дизайнер 1', 'Дизайнер 2'];

// ---------- Поля заказа (общие для всех форм «Заполни …», хранятся в каждом изделии) ----------
const ORDER_DEFAULTS = {
  customer: '', designer: '', status: '', date: '', address: '', installDate: '',
  comment: '', amount: '', prepay: '', rate: '', naveska: false,
  phone: '', link: '', timeStart: '', timeEnd: '', product: '', leadId: ''
};
function defaultOrder() { return Object.assign({}, ORDER_DEFAULTS); }
function normalizeOrder(raw) {
  const o = defaultOrder();
  if (raw && typeof raw === 'object') {
    for (const k of Object.keys(o)) {
      if (raw[k] == null) continue;
      o[k] = k === 'naveska' ? !!raw[k] : (k === 'status' ? normalizeOrderStatus(raw[k]) : String(raw[k]));
    }
  }
  return o;
}

// ---------- Поля форм «Заполни …» ----------
const wsOpt = (arr) => arr.map(x => ({ value: String(x), label: String(x) }));
const wsSelect = (key, label, values, extra) => Object.assign({ key, label, type: 'select', options: wsOpt(values), emptyLabel: '— не выбрано —' }, extra || {});
const wsText = (key, label, extra) => Object.assign({ key, label, type: 'text' }, extra || {});
const wsNum = (key, label, extra) => Object.assign({ key, label, type: 'number' }, extra || {});
const wsSection = (label, hint) => ({ type: 'section', label, hint });
const wsToggle = (key, label, hint) => ({ key, label, type: 'toggle', hint });
// Список значений, который зависит от профиля расчёта (Андрей / Татьяна).
function wsSelectP(key, label, byProfile, extra) {
  const optionsByProfile = {};
  Object.keys(byProfile).forEach(p => { optionsByProfile[p] = wsOpt(byProfile[p]); });
  return Object.assign({
    key, label, type: 'select',
    options: optionsByProfile.andrei || optionsByProfile.tatiana || [],
    optionsByProfile, emptyLabel: '— не выбрано —'
  }, extra || {});
}
function wsFieldOptions(field, profile) {
  if (!field) return [];
  if (field.optionsByProfile && profile && field.optionsByProfile[profile]) return field.optionsByProfile[profile];
  return field.options || [];
}

const WS_FIELDS = {
  roman: [
    wsSection('Окно и крепление'),
    wsSelect('kind', 'Изделие', WS_ROMAN_KINDS, { emptyLabel: null }),
    wsSelect('room', 'Место установки тюли', WS_ROOMS),
    wsSelect('control', 'Управление тюли', WS_ROMAN_CONTROLS),
    wsSelect('fold', 'Палочки тюли (день)', WS_ROMAN_FOLDS),
    wsSection('Ткань дня'),
    wsSelect('producer', 'Производитель тюли', WS_ROMAN_PRODUCERS),
    wsText('design', 'Desing тюли', { placeholder: 'например, 214' }),
    wsText('color', 'Color тюли', { placeholder: 'например, 05' }),
    wsSection('Цепь'),
    wsSelect('chain', 'Цепь', WS_CHAINS),
    wsNum('chainSize', 'Размер цепи', { placeholder: '150', unit: 'см' }),
    wsSection('Ночная штора (только для «Двойной»)'),
    wsSelect('nightFold', 'Палочки ночной', WS_ROMAN_FOLDS, { show: (ws) => ws.kind === 'Двойная' }),
    wsSelect('nightProducer', 'Производитель ночной', WS_ROMAN_PRODUCERS, { show: (ws) => ws.kind === 'Двойная' }),
    wsText('nightDesign', 'Desing ночной', { placeholder: 'например, KAZAN', show: (ws) => ws.kind === 'Двойная' }),
    wsText('nightColor', 'Color ночной', { placeholder: 'например, 112', show: (ws) => ws.kind === 'Двойная' })
  ],
  curtains: [
    wsSection('Размещение и ткань'),
    wsSelect('room', 'Место установки', WS_ROOMS),
    wsSelect('producer', 'Производитель ткани', WS_CURTAIN_PRODUCERS),
    wsText('design', 'Desing ткани', { placeholder: 'например, CHANEL VELVET' }),
    wsText('color', 'Color ткани', { placeholder: 'например, PUDRA' }),
    wsSection('Подкладка'),
    wsToggle('liningInSpec', 'Добавить подкладку в спецификацию', 'Доступно, если в изделии выбрана подкладка. В AppSheet подкладка — отдельная строка «Подкладка» со своей тканью.'),
    wsSelect('liningProducer', 'Производитель подкладки', WS_CURTAIN_PRODUCERS, { show: (ws, inp) => isLining(inp.lining) && ws.liningInSpec }),
    wsText('liningDesign', 'Desing подкладки', { show: (ws, inp) => isLining(inp.lining) && ws.liningInSpec }),
    wsText('liningColor', 'Color подкладки', { show: (ws, inp) => isLining(inp.lining) && ws.liningInSpec })
  ],
  plisse: [
    wsSection('Изделие'),
    wsSelect('room', 'Место установки', WS_ROOMS),
    wsSelect('producer', 'Производитель', WS_PLISSE_PRODUCERS),
    wsSelect('install', 'Установка', WS_PLISSE_INSTALLS),
    wsText('fabric', 'Ткань', { placeholder: 'например, 611' }),
    wsSelect('furniture', 'Фурнитура цвет', WS_PLISSE_FURNITURE, { hint: 'Цвет фурнитуры выводится в конце строки изделия: «ширина–высота (Nшт), фурнитура».' })
  ],
  role: [
    wsSection('Роль / Uni2 Свободные (форма «Заполни Роль»)'),
    wsSelectP('room', 'Место установки', { andrei: WS_ROOMS_ROLE_ANDREI, tatiana: WS_ROOMS }),
    wsSection('Размеры для спецификации', 'Ширина, высота и количество для текста спецификации. Если поле пустое — берётся значение из расчёта изделия.'),
    wsNum('width', 'Ширина', { placeholder: 'например, 160', unit: 'см' }),
    wsNum('height', 'Высота', { placeholder: 'например, 247', unit: 'см' }),
    wsNum('qty', 'Количество', { placeholder: '1', unit: 'шт.' }),
    wsSection('Ткань и фурнитура'),
    wsSelect('widthVariant', 'Вариант ширины', WS_ROLE_WIDTH_VARIANTS, { emptyLabel: '— не выбрано —', hint: 'В таблице: «По ткани» или «Габарит».' }),
    wsSelect('control', 'Управление', WS_ROLE_CONTROLS, { emptyLabel: '— не выбрано —' }),
    wsSelect('furnitureColor', 'Фурнитура цвет', WS_ROLE_FURNITURE, { emptyLabel: '— не выбрано —' }),
    wsText('fabric', 'Ткань', { placeholder: 'например, Карина серая' }),
    wsSelect('fabricCategory', 'Категория ткани', WS_FABRIC_CATS, { emptyLabel: '— не выбрано —' }),
    wsSection('Цепь'),
    wsSelectP('chain', 'Цепь', { andrei: WS_ROLE_CHAINS_ANDREI, tatiana: WS_ROLE_CHAINS_TATIANA }, { emptyLabel: '— не выбрано —' }),
    wsNum('chainSize', 'Размер цепи', { placeholder: 'например, 150', unit: 'см' })
  ],
  uni2: [
    wsSection('Uni2 (форма «Заполни Uni2»)'),
    wsSelect('room', 'Место установки', WS_ROOMS),
    wsSection('Размеры для спецификации', 'Ширина, высота и количество для текста спецификации. Если поле пустое — берётся значение из расчёта изделия.'),
    wsNum('width', 'Ширина', { placeholder: 'например, 99', unit: 'см' }),
    wsNum('height', 'Высота', { placeholder: 'например, 153,5', unit: 'см' }),
    wsNum('qty', 'Количество', { placeholder: '1', unit: 'шт.' }),
    wsSection('Изделие и ткань'),
    wsSelectP('control', 'Управление', { andrei: WS_UNI2_CONTROLS_ANDREI, tatiana: WS_UNI2_CONTROLS_TATIANA }, { emptyLabel: '— не выбрано —' }),
    wsSelect('spring', 'Пруж-ный мех-зм', WS_UNI2_SPRINGS, { emptyLabel: '— не выбрано —' }),
    wsSelect('furniture', 'Фурнитура с П образ. направл.', WS_UNI2_FURNITURE, { emptyLabel: '— не выбрано —' }),
    wsText('fabric', 'Ткань', { placeholder: 'например, Скрин черный' }),
    wsSelect('fabricCategory', 'Категория ткани', WS_FABRIC_CATS, { emptyLabel: '— не выбрано —' })
  ],
  uni2dn: [
    wsSection('Uni2 ДН (форма «Заполни Uni2 ДН»)'),
    wsSelect('room', 'Место установки', WS_ROOMS),
    wsSection('Размеры для спецификации', 'Ширина, высота и количество для текста спецификации. Если поле пустое — берётся значение из расчёта изделия.'),
    wsNum('width', 'Ширина', { placeholder: 'например, 100', unit: 'см' }),
    wsNum('height', 'Высота', { placeholder: 'например, 160', unit: 'см' }),
    wsNum('qty', 'Количество', { placeholder: '1', unit: 'шт.' }),
    wsSection('Изделие и ткань'),
    wsSelect('control', 'Управление', WS_UNI2DN_CONTROLS, { emptyLabel: '— не выбрано —' }),
    wsSelect('furniture', 'Фурнитура с П образ. направл.', WS_UNI2_FURNITURE, { emptyLabel: '— не выбрано —' }),
    wsText('fabric', 'Ткань', { placeholder: 'например, Скрин черный' }),
    wsSelect('fabricCategory', 'Кат-выс ткани', WS_UNI2DN_CATS, { emptyLabel: '— не выбрано —' })
  ],
  blinds: [
    wsSection('Жалюзи (форма «Заполни Жалюзи»)'),
    wsSelect('room', 'Место установки', WS_ROOMS),
    wsSelect('manufacturer', 'Производитель', WS_BLINDS_PRODUCERS, { emptyLabel: '— не выбрано —' }),
    wsSelect('lamella', 'Ламель', WS_BLINDS_LAMELLAS, { emptyLabel: '— не выбрано —' }),
    wsText('materialColor', 'Материал и цвет', { placeholder: 'например, Дерево павлония Белый 0225' }),
    wsSelect('mount', 'Крепление', WS_BLINDS_MOUNTS, { emptyLabel: '— не выбрано —' }),
    wsText('color', 'Цвет', { placeholder: 'например, Белый 0225' })
  ],
  masks: [
    wsSection('Москитки и плиссе (форма «Заполни москитки»)'),
    wsSelect('room', 'Место установки', WS_ROOMS),
    wsSelect('product', 'Изделие', WS_MASK_PRODUCTS, { emptyLabel: '— не выбрано —' }),
    wsSelect('color', 'Цвет', WS_MASK_COLORS, { emptyLabel: '— не выбрано —' }),
    wsSelect('sizeType', 'Размеры', WS_MASK_SIZES, { emptyLabel: '— не выбрано —' }),
    wsSelect('threshold', 'Порог', WS_MASK_THRESHOLDS, { emptyLabel: '— не выбрано —' })
  ]
};

const WS_DEFAULTS = {
  roman: {
    kind: 'Одинарная', room: '', control: 'L', fold: 'Лента одна строчка',
    producer: '', design: '', color: '', chain: '', chainSize: '',
    nightFold: 'Кулиска внутрь', nightProducer: '', nightDesign: '', nightColor: ''
  },
  curtains: {
    room: '', producer: '', design: '', color: '',
    liningInSpec: false, liningProducer: '', liningDesign: '', liningColor: ''
  },
  plisse: { room: '', producer: 'СЗС', install: 'На кронштейны', fabric: '', furniture: '' },
  role: { room: '', width: '', height: '', qty: '', widthVariant: '', control: '', furnitureColor: '', fabric: '', fabricCategory: '', chain: '', chainSize: '' },
  uni2: { room: '', width: '', height: '', qty: '', control: '', spring: '', furniture: '', fabric: '', fabricCategory: '' },
  uni2dn: { room: '', width: '', height: '', qty: '', control: '', furniture: '', fabric: '', fabricCategory: '' },
  blinds: { room: '', manufacturer: '', lamella: '', materialColor: '', mount: '', color: '' },
  masks: { room: '', product: '', color: '', sizeType: '', threshold: '' }
};

// Категории, для которых текст спецификации собирается по формулам таблиц.
const WS_SPEC_CATS = { roman: true, curtains: true, plisse: true, role: true, uni2: true, uni2dn: true, blinds: true, masks: true };
// Категории, у которых есть форма «Заполни» (поля сохраняются в изделии).
const WS_DATA_CATS = { roman: true, curtains: true, plisse: true, role: true, uni2: true, uni2dn: true, blinds: true, masks: true };

function isLining(v) { return v === 'Подкладка' || v === 'Подкладка Блэкаут'; }
function wsCategorySupported(cat) { return !!WS_FIELDS[cat]; }
function wsSpecSupported(cat) { return !!WS_SPEC_CATS[cat]; }
function wsDefaults(cat) { return WS_DEFAULTS[cat] ? JSON.parse(JSON.stringify(WS_DEFAULTS[cat])) : {}; }
function wsNormalize(cat, raw) {
  const def = wsDefaults(cat);
  if (!WS_FIELDS[cat] || !raw || typeof raw !== 'object') return def;
  for (const k of Object.keys(def)) {
    const v = raw[k];
    if (v == null) continue;
    if (typeof def[k] === 'boolean') { def[k] = !!v; continue; }
    // Старые boolean-значения (например, spring/pProfile из первой версии формы) не переносим.
    if (typeof v === 'boolean') continue;
    def[k] = String(v);
  }
  return def;
}

// ---------- Даты и числа ----------
function wsParseIsoDate(s) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(s || '').trim());
  if (!m) return null;
  const d = new Date(+m[1], +m[2] - 1, +m[3]);
  if (d.getFullYear() !== +m[1] || d.getMonth() !== +m[2] - 1 || d.getDate() !== +m[3]) return null;
  return d;
}
function wsShiftIso(s, days) {
  const d = wsParseIsoDate(s);
  if (!d) return '';
  d.setDate(d.getDate() + days);
  const p = (n) => (n < 10 ? '0' : '') + n;
  return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate());
}
function wsFmtDate(isoOrDate, shortYear) {
  const d = isoOrDate instanceof Date ? isoOrDate : wsParseIsoDate(isoOrDate);
  if (!d) return '';
  const p = (n) => (n < 10 ? '0' : '') + n;
  return p(d.getDate()) + '.' + p(d.getMonth() + 1) + '.' + (shortYear ? String(d.getFullYear()).slice(-2) : String(d.getFullYear()));
}
function wsRound(x, digits) {
  const n = N(x), m = Math.pow(10, digits), eps = n >= 0 ? 1e-10 : -1e-10;
  return Math.round((n + eps) * m) / m;
}
function wsFmtRu(x, digits) {
  const d = digits == null ? 3 : digits;
  const r = wsRound(x, d);
  let s = String(Math.abs(r) < Math.pow(10, -d) / 2 ? 0 : r);
  if (s.indexOf('e') >= 0) s = r.toFixed(d);
  return s.replace('.', ',');
}
// Как в Google Sheets: число без лишних нулей, с запятой (99,5; 153,5; 244).
function wsFmtNum(x) {
  const r = wsRound(x, 3);
  if (!Number.isFinite(r)) return '';
  let s = String(Math.abs(r) < 0.0005 ? 0 : r);
  if (s.indexOf('e') >= 0) s = r.toFixed(3).replace(/0+$/, '').replace(/\.$/, '');
  return s.replace('.', ',');
}
function wsFmtDateMask(iso, mode) {
  const d = wsParseIsoDate(iso);
  if (!d) return '';
  const p = (n) => (n < 10 ? '0' : '') + n;
  if (mode === 'MM') return p(d.getDate()) + '.' + p(d.getMonth() + 1);
  if (mode === 'YY') return p(d.getDate()) + '.' + p(d.getMonth() + 1) + '.' + String(d.getFullYear()).slice(-2);
  return p(d.getDate()) + '.' + p(d.getMonth() + 1) + '.' + d.getFullYear();
}
function wsCeilStep(x, step) {
  if (!(x > 0)) return 0;
  return wsRound(Math.ceil((x - 1e-9) / step) * step, 4);
}
function wsRoom(ws, fallback) {
  return (ws && ws.room && String(ws.room).trim()) ? String(ws.room).trim() : (fallback || 'Комната не указана');
}

// ---------- Расчётные метрики (как скрытые столбцы «Заполни …») ----------
function wsRomanChainText(ws) {
  const size = ws && ws.chainSize != null ? String(ws.chainSize).trim() : '';
  const chain = ws && ws.chain ? String(ws.chain) : '';
  const mark = chain === 'Хром мет' ? 'Хром мет' : (chain === 'Белая пласт' ? '+груз' : '');
  const parts = [];
  if (size !== '' && Number.isFinite(N(size)) && N(size) > 0) parts.push(wsFmtRu(N(size), 2));
  if (mark) parts.push(mark);
  return parts.join(' ');
}
function wsRomanMetrics(item, ws) {
  const v = (item && item.inputs) || {};
  const width = N(v.width), height = N(v.height);
  const metre = width > 0 ? wsCeilStep((width + 20) / 100, 0.1) : 0;
  const bars = width > 0 ? Math.ceil(width / 50) : 0;
  const sticks = height > 0 ? Math.ceil(height / 25) : 0;
  const double = ((ws && ws.kind) || 'Одинарная') === 'Двойная';
  const chainText = wsRomanChainText(ws);
  return {
    metre, nightMetre: double ? metre : 0,
    bars, sticks, sticksSpec: sticks > 0 ? sticks - 1 : 0,
    double, chainText,
    plastic: ws && ws.chain === 'Белая пласт' ? '+груз' : ''
  };
}
function wsCurtainsMetrics(item, ws, order) {
  const v = (item && item.inputs) || {};
  const width = N(v.width), k = N(v.k), qty = N(v.qty);
  const type = v.type || '';
  const mainMetre = type === 'Гардина' ? (width * qty * k + qty * 10) / 100
    : type === 'Портьера' ? (width * qty * k + qty * 25) / 100 : 0;
  const hasLining = isLining(v.lining);
  const liningInSpec = !!(hasLining && ws && ws.liningInSpec);
  const liningMetre = liningInSpec ? (width * qty * k + qty * 25) / 100 : 0;
  const naveskaOn = !!(order && order.naveska);
  const naveska = naveskaOn ? mainMetre * 8 + liningMetre * 4 : 0;
  return {
    type, width, k, qty, hasLining, liningInSpec, mainMetre, liningMetre, naveska, naveskaOn,
    totalMetre: mainMetre + liningMetre
  };
}
function wsPlisseMetrics(item) {
  const v = (item && item.inputs) || {};
  const width = N(v.width), height = N(v.height), qty = N(v.qty);
  return { width, height, qty, area: width * height / 10000 };
}

// ---------- Текст «Спецификации» для одного изделия ----------
function wsHeader(isoDate, address, sep, shortYear) {
  const d = wsFmtDate(isoDate || '', shortYear);
  const a = String(address || '').trim();
  if (d && a) return d + sep + a;
  return d || a || '';
}
function wsRomanHeaderDate(order) {
  const shifted = wsShiftIso(order && order.installDate, -7);
  return shifted || (order && order.date) || '';
}
function wsCurtainHeaderDate(order) {
  const shifted = wsShiftIso(order && order.installDate, -7);
  return shifted || (order && order.date) || '';
}
function wsPlisseHeaderDate(order) {
  const raw = (order && order.installDate) || (order && order.date) || '';
  return wsParseIsoDate(raw) ? raw : '';
}

function wsRomanBlock(item, ws) {
  const v = item.inputs || {};
  const m = wsRomanMetrics(item, ws);
  const w = wsRound(N(v.width) - 1, 2), h = wsRound(N(v.height), 2);
  const control = ws.control || '';
  const dims = wsFmtRu(w) + '*' + wsFmtRu(h) + (control ? ' ' + control : '');
  const counts = m.bars + ' бар, ' + m.sticksSpec + ' пал';
  const lines = [];
  lines.push((ws.kind || 'Одинарная'));
  lines.push(wsRoom(ws));
  lines.push(dims);
  lines.push(counts);
  if (m.chainText) lines.push(m.chainText);
  if (ws.fold) lines.push(ws.fold);
  if (m.double) {
    lines.push(dims);
    lines.push(counts);
    if (m.chainText) lines.push(m.chainText);
    if (ws.nightFold) lines.push(ws.nightFold);
  }
  return lines.join('\n');
}
function wsRomanFabricLine(ws, metre, night) {
  const producer = night ? ws.nightProducer : ws.producer;
  if (!producer) return '';
  const design = night ? ws.nightDesign : ws.design;
  const color = night ? ws.nightColor : ws.color;
  const m = wsRound(metre, 1);
  return producer + '; des ' + (design || '') + '; col ' + (color || '') + ' (' + wsFmtRu(m, 1) + 'м)';
}
function wsRomanMount(order) {
  const lines = [];
  const d = wsFmtDate(order.installDate || order.date || '');
  if (d) lines.push('Монтаж ' + d);
  if (order.comment && String(order.comment).trim()) lines.push(String(order.comment).trim());
  return lines.join('\n');
}

// Размеры, которые попадают в спецификацию. Для Роль/Uni2/Uni2 ДН ширина,
// высота и количество хранятся в «Заполни» (в расчёте могут быть другие поля).
function wsSpecDims(item, ws, cat) {
  const v = (item && item.inputs) || {};
  const fromWs = cat === 'role' || cat === 'uni2' || cat === 'uni2dn';
  const wRaw = fromWs && String(ws.width == null ? '' : ws.width).trim() !== '' ? ws.width : v.width;
  const hRaw = fromWs && String(ws.height == null ? '' : ws.height).trim() !== '' ? ws.height : v.height;
  const qRaw = fromWs && String(ws.qty == null ? '' : ws.qty).trim() !== '' ? ws.qty : v.qty;
  return { w: N(wRaw), h: N(hRaw), q: N(qRaw) };
}
function wsSpecHead(order, mode, sep) {
  const d = wsFmtDateMask(order && order.installDate, mode || 'YYYY');
  const a = String((order && order.address) || '').trim();
  if (d && a) return d + sep + a;
  return d || a || '';
}
function wsSpecMount(order, mode) {
  const lines = [];
  const d = wsFmtDateMask(order && order.installDate, mode || 'YYYY');
  if (d) lines.push('Монтаж ' + d);
  const c = String((order && order.comment) || '').trim();
  if (c) lines.push(c);
  return lines.join('\n');
}
function wsRoleDiameter(width) {
  if (!(width > 0)) return '';
  if (width <= 120) return 'Ø19 мм';
  if (width <= 190) return 'Ø25 мм';
  if (width <= 240) return 'Ø32 мм';
  return 'Ø45 мм';
}
// Хвост строки Uni2/Uni2 ДН: «пружина сверху, коричневый» (мех-зм и фурнитура — списки из формы).
function wsUni2Tail(ws) {
  return [
    String((ws && ws.spring) || '').trim(),
    String((ws && ws.furniture) || '').trim()
  ].filter(Boolean).join(', ');
}
function wsSpecLine(parts) {
  return parts.map(x => String(x == null ? '' : x).trim()).filter(Boolean).join('\n');
}

function buildItemSpec(item) {
  const warnings = [];
  const out = { text: '', warnings, unsupported: false, title: '' };
  if (!item) return out;
  const cat = item.cat;
  const order = normalizeOrder(item.order);
  const ws = wsNormalize(cat, item.ws);
  const def = (PROFILE_ENGINES[item.profile || 'andrei'] || PROFILE_ENGINES.andrei).CATEGORIES[cat];
  const title = def ? def.title : cat;
  out.title = title;
  if (!wsSpecSupported(cat)) { out.unsupported = true; return out; }

  if (!String(order.address || '').trim()) warnings.push('Заказ: не заполнен адрес.');
  if (!order.installDate) warnings.push('Заказ: не заполнена дата монтажа — она нужна для шапки и строки «Монтаж».');
  if (!String(order.designer || '').trim()) warnings.push('Заказ: не выбран дизайнер.');

  if (cat === 'roman') {
    const blocks = [], fabrics = [];
    const m = wsRomanMetrics(item, ws);
    const qty = Math.max(1, Math.round(N((item.inputs || {}).qty) || 1));
    for (let i = 0; i < qty; i++) {
      blocks.push(wsRomanBlock(item, ws));
      const dayLine = wsRomanFabricLine(ws, m.metre, false);
      if (dayLine) fabrics.push(dayLine);
      if (m.double) {
        const nightLine = wsRomanFabricLine(ws, m.metre, true);
        if (nightLine) fabrics.push(nightLine);
      }
    }
    const miss = [];
    if (!String(ws.room || '').trim()) miss.push('место установки');
    if (!ws.producer) miss.push('производитель ткани');
    if (!String(ws.design || '').trim()) miss.push('desing ткани');
    if (!String(ws.color || '').trim()) miss.push('color ткани');
    if (!ws.fold) miss.push('палочки тюли');
    if (!ws.chain) miss.push('цепь');
    if (ws.kind === 'Двойная') {
      if (!ws.nightFold) miss.push('палочки ночной');
      if (!ws.nightProducer) miss.push('производитель ночной ткани');
    }
    if (miss.length) warnings.push(itemDisplayNameFor(item) + ': не заполнено — ' + miss.join(', ') + '.');
    const parts = [];
    const head = wsHeader(wsRomanHeaderDate(order), order.address, '/');
    if (head) parts.push(head);
    parts.push(...blocks);
    if (fabrics.length) parts.push(fabrics.join('\n'));
    const mount = wsRomanMount(order);
    if (mount) parts.push(mount);
    out.text = parts.filter(Boolean).join('\n\n');
    if (out.text) out.title = 'Римские шторы';
  } else if (cat === 'curtains') {
    const v = item.inputs || {};
    const m = wsCurtainsMetrics(item, ws, order);
    const room = wsRoom(ws);
    const roomLines = [m.type || 'Штора' + ' — ' + wsFmtRu(m.width, 2) + ' см (' + wsFmtRu(m.qty, 2) + ' шт.)'];
    roomLines[0] = (m.type || 'Штора') + ' — ' + wsFmtRu(m.width, 2) + ' см (' + wsFmtRu(m.qty, 2) + ' шт.)';
    if (m.liningInSpec) roomLines.push('Подкладка — ' + wsFmtRu(m.width, 2) + ' см (' + wsFmtRu(m.qty, 2) + ' шт.)');
    const fabricMap = new Map();
    const addFabric = (producer, design, color, metre) => {
      if (!producer) return;
      const key = producer + ': des.' + (design || '') + ', col.' + (color || '');
      fabricMap.set(key, (fabricMap.get(key) || 0) + metre);
    };
    addFabric(ws.producer, ws.design, ws.color, m.mainMetre);
    if (m.liningInSpec) addFabric(ws.liningProducer, ws.liningDesign, ws.liningColor, m.liningMetre);
    const corniceBlocks = [];
    if (v.accEnabled) {
      const lines = [];
      const corniceNames = { 'Д 2': 'Д2', 'Д 2 усиленный': 'Д2 усиленный', 'Д 6': 'Д6', 'Электро': 'Электро' };
      const corniceName = corniceNames[v.corniceType] || '';
      const cm = N(v.corniceCm), cnt = N(v.corniceCount);
      if (corniceName && (cm > 0 || cnt > 0)) {
        const color = v.corniceColor ? 'Черный' : 'Белый';
        lines.push(corniceName + ' - ' + wsFmtRu(cm, 2) + 'см. (' + wsFmtRu(cnt || 1, 2) + 'шт.) ' + color);
      }
      if (v.electro) lines.push(String(v.electro) + (v.remote ? ' (Пульт)' : ''));
      else if (v.remote) lines.push('Пульт');
      if (N(v.roundings) > 0) lines.push('Закругления - (' + wsFmtRu(N(v.roundings), 2) + 'шт.)');
      if (v.bracketSize && N(v.bracketCount) > 0) lines.push('Кронштейн - ' + v.bracketSize + ' (' + wsFmtRu(N(v.bracketCount), 2) + 'шт.)');
      if (lines.length) corniceBlocks.push(lines.join('\n'));
    }
    const miss = [];
    if (!String(ws.room || '').trim()) miss.push('место установки');
    if (!ws.producer) miss.push('производитель ткани');
    if (!String(ws.design || '').trim()) miss.push('desing ткани');
    if (!String(ws.color || '').trim()) miss.push('color ткани');
    if (m.hasLining && ws.liningInSpec) {
      if (!ws.liningProducer) miss.push('производитель подкладки');
      if (!String(ws.liningDesign || '').trim()) miss.push('desing подкладки');
      if (!String(ws.liningColor || '').trim()) miss.push('color подкладки');
    }
    if (miss.length) warnings.push(itemDisplayNameFor(item) + ': не заполнено — ' + miss.join(', ') + '.');
    const fabricLines = Array.from(fabricMap.keys()).sort().filter(k => Math.abs(fabricMap.get(k)) > 1e-9)
      .map(k => k + ' (' + wsFmtRu(wsRound(fabricMap.get(k), 3), 3) + ' м)');
    const parts = [];
    const head = wsHeader(wsCurtainHeaderDate(order), order.address, ' / ');
    if (head) parts.push(head);
    parts.push(room + '\n' + roomLines.join('\n'));
    if (fabricLines.length) parts.push(fabricLines.join('\n'));
    if (corniceBlocks.length) parts.push(corniceBlocks.join('\n\n'));
    const d = wsFmtDate(order.installDate || '');
    parts.push((d ? d + ' ' : '') + 'Навеска ' + wsFmtRu(wsRound(m.naveska, 3), 3) + ' Br');
    if (order.comment && String(order.comment).trim()) parts.push(String(order.comment).trim());
    out.text = parts.filter(Boolean).join('\n\n');
    if (out.text) out.title = 'Шторы';
  } else if (cat === 'plisse') {
    const v = item.inputs || {};
    const room = String(ws.room || '').trim();
    const producer = String(ws.producer || '').trim();
    const install = String(ws.install || '').trim();
    const fabric = String(ws.fabric || '').trim();
    const miss = [];
    if (!room) miss.push('место установки');
    if (!producer) miss.push('производитель');
    if (!install) miss.push('установка');
    if (!fabric) miss.push('ткань');
    if (miss.length) warnings.push(itemDisplayNameFor(item) + ': не заполнено — ' + miss.join(', ') + '.');
    const headLines = [];
    headLines.push('Плиссе' + (producer ? ' ' + producer : ''));
    if (install) headLines.push(install);
    headLines.push(room || 'Комната не указана');
    if (fabric) headLines.push('Ткань ' + fabric);
    const plFurn = String(ws.furniture || '').trim();
    const line = wsFmtRu(N(v.width)) + '\u2013' + wsFmtRu(N(v.height)) + ' (' + wsFmtRu(N(v.qty)) + 'шт)' + (plFurn ? ', ' + plFurn : '');
    const parts = [];
    const head = wsHeader(wsPlisseHeaderDate(order), order.address, '/', true);
    if (head) parts.push(head);
    parts.push(headLines.join('\n') + '\n\n' + line);
    const mountLines = [];
    if (order.installDate) { const d = wsFmtDate(order.installDate, true); if (d) mountLines.push('Монтаж ' + d); }
    if (order.comment && String(order.comment).trim()) mountLines.push(String(order.comment).trim());
    if (mountLines.length) parts.push(mountLines.join('\n'));
    out.text = parts.filter(Boolean).join('\n\n');
    if (out.text) out.title = 'Плиссе';
  } else if (cat === 'role') {
    const d = wsSpecDims(item, ws, 'role');
    const room = String(ws.room || '').trim();
    const fabric = String(ws.fabric || '').trim();
    const variant = String(ws.widthVariant || '').trim();
    const control = String(ws.control || '').trim();
    const miss = [];
    if (!room) miss.push('место установки');
    if (!(d.w > 0)) miss.push('ширина для спецификации');
    if (!(d.h > 0)) miss.push('высота для спецификации');
    if (!fabric) miss.push('ткань');
    if (!variant) miss.push('вариант ширины');
    if (miss.length) warnings.push(itemDisplayNameFor(item) + ': не заполнено — ' + miss.join(', ') + '.');
    // Как в формуле «Спецификация Роль»: ткань, вариант ширины, затем (через пустую строку,
    // если ткань выводится) место, диаметр вала, строка «ширина-высота управление фурнитура», цепь.
    const lines = [];
    if (fabric) lines.push(fabric);
    if (variant) lines.push(variant);
    if (room) {
      if (fabric) lines.push('');
      lines.push(room);
    }
    const diameter = wsRoleDiameter(d.w);
    if (diameter) lines.push(diameter);
    if (d.w > 0 && d.h > 0) {
      const furn = String(ws.furnitureColor || '').trim();
      lines.push([wsFmtNum(d.w) + '-' + wsFmtNum(d.h), control, furn].filter(Boolean).join(' '));
    }
    const chainSize = String(ws.chainSize || '').trim();
    const chainColor = String(ws.chain || '').trim();
    if (chainSize || chainColor) lines.push('Цепь ' + [chainSize, chainColor].filter(Boolean).join(' '));
    const parts = [];
    const head = wsSpecHead(order, 'YY', '/');
    if (head) parts.push(head);
    if (lines.length) parts.push(lines.join('\n'));
    const mount = wsSpecMount(order, 'YY');
    if (mount) parts.push(mount);
    out.text = parts.filter(Boolean).join('\n\n');
    if (out.text) out.title = 'Роль';
  } else if (cat === 'uni2') {
    const d = wsSpecDims(item, ws, 'uni2');
    const room = String(ws.room || '').trim();
    const fabric = String(ws.fabric || '').trim();
    const control = String(ws.control || '').trim();
    const qty = d.q > 0 ? d.q : 1;
    const miss = [];
    if (!room) miss.push('место установки');
    if (!(d.w > 0)) miss.push('ширина для спецификации');
    if (!(d.h > 0)) miss.push('высота для спецификации');
    if (!fabric) miss.push('ткань');
    if (miss.length) warnings.push(itemDisplayNameFor(item) + ': не заполнено — ' + miss.join(', ') + '.');
    // Как в формуле «Спецификация Uni2»: место, uni2, ткань, строка
    // «ширина-высота управление (Nшт) мех-зм, фурнитура».
    const parts = [];
    const head = wsSpecHead(order, 'YYYY', '/');
    if (head) parts.push(head);
    const inner = [];
    if (room) inner.push(room);
    inner.push('uni2');
    if (fabric) inner.push(fabric);
    if (d.w > 0 && d.h > 0) {
      const tail = wsUni2Tail(ws);
      let line = wsFmtNum(d.w) + '-' + wsFmtNum(d.h) + (control ? ' ' + control : '') + ' (' + wsFmtNum(qty) + 'шт)';
      if (tail) line += ' ' + tail;
      inner.push(line);
    }
    if (inner.length) parts.push(inner.join('\n'));
    const mount = wsSpecMount(order, 'YYYY');
    if (mount) parts.push(mount);
    out.text = parts.filter(Boolean).join('\n\n');
    if (out.text) out.title = 'Uni2';
  } else if (cat === 'uni2dn') {
    const d = wsSpecDims(item, ws, 'uni2dn');
    const room = String(ws.room || '').trim();
    const fabric = String(ws.fabric || '').trim();
    const control = String(ws.control || '').trim();
    const qty = d.q > 0 ? d.q : 1;
    // Отличие профилей: у Татьяны в строке есть количество «(Nшт)», у Андрея — нет.
    const withQty = (item.profile || 'andrei') === 'tatiana';
    const miss = [];
    if (!room) miss.push('место установки');
    if (!(d.w > 0)) miss.push('ширина для спецификации');
    if (!(d.h > 0)) miss.push('высота для спецификации');
    if (!fabric) miss.push('ткань');
    if (miss.length) warnings.push(itemDisplayNameFor(item) + ': не заполнено — ' + miss.join(', ') + '.');
    // Как в формуле «Спецификация Uni2 ДН»: место, uni2, ткань, строка
    // «ширина-высота управление [(Nшт)] фурнитура».
    const parts = [];
    const head = wsSpecHead(order, 'YY', '/');
    if (head) parts.push(head);
    const inner = [];
    if (room) inner.push(room);
    inner.push('uni2');
    if (fabric) inner.push(fabric);
    if (d.w > 0 && d.h > 0) {
      const furn = String(ws.furniture || '').trim();
      let line = wsFmtNum(d.w) + '-' + wsFmtNum(d.h) + (control ? ' ' + control : '');
      if (withQty) line += ' (' + wsFmtNum(qty) + 'шт)';
      if (furn) line += ' ' + furn;
      inner.push(line);
    }
    if (inner.length) parts.push(inner.join('\n'));
    const mount = wsSpecMount(order, 'YY');
    if (mount) parts.push(mount);
    out.text = parts.filter(Boolean).join('\n\n');
    if (out.text) out.title = 'Uni2 ДН';
  } else if (cat === 'blinds') {
    const v = item.inputs || {};
    const w = N(v.width), h = N(v.height);
    const room = String(ws.room || '').trim();
    const lamella = String(ws.lamella || v.lamella || '').trim();
    const mount = String(ws.mount || '').trim();
    const color = String(ws.color || '').trim();
    const material = String(ws.materialColor || '').trim();
    const manufacturer = String(ws.manufacturer || '').trim();
    const miss = [];
    if (!room) miss.push('место установки');
    if (!lamella) miss.push('ламель');
    if (!mount) miss.push('крепление');
    if (!(w > 0 && h > 0)) miss.push('размеры');
    if (miss.length) warnings.push(itemDisplayNameFor(item) + ': не заполнено — ' + miss.join(', ') + '.');
    // Как в формуле «Спецификация Жалюзи»: дата/адрес, производитель и «Жалюзи <ламель>»,
    // место и блоки «ширина-высота / материал / крепление цвет», затем монтаж и комментарий.
    const parts = [];
    const head = wsSpecHead(order, 'MM', '/');
    if (head) parts.push(head);
    const titleLines = [];
    if (manufacturer) titleLines.push(manufacturer);
    if (lamella) titleLines.push('Жалюзи ' + lamella);
    if (titleLines.length) parts.push(titleLines.join('\n'));
    const block = [];
    if (room) block.push(room);
    if (w > 0 && h > 0) block.push(wsFmtNum(w) + '-' + wsFmtNum(h));
    if (material) block.push(material);
    const mountColor = [mount, color].filter(Boolean).join(' ');
    if (mountColor) block.push(mountColor);
    if (block.length) parts.push(block.join('\n'));
    const mountBlock = wsSpecMount(order, 'MM');
    if (mountBlock) parts.push(mountBlock);
    out.text = parts.filter(Boolean).join('\n\n');
    if (out.text) out.title = 'Жалюзи';
  } else if (cat === 'masks') {
    // В книге «Заполни Андрей.xlsx» формула листа «Спецификация москитки» ошибочно ссылается
    // на «Заполни Плиссе», поэтому здесь собственный текст по полям «Заполни москитки».
    const v = item.inputs || {};
    const w = N(v.width), h = N(v.height), qty = Math.max(1, Math.round(N(v.qty) || 1));
    const room = String(ws.room || '').trim();
    const product = String(ws.product || maskProductFromCalc(v.product) || '').trim();
    const color = String(ws.color || v.color || '').trim();
    const sizeType = String(ws.sizeType || '').trim();
    const threshold = String(ws.threshold || '').trim();
    const miss = [];
    if (!room) miss.push('место установки');
    if (!product) miss.push('изделие');
    if (!(w > 0 && h > 0)) miss.push('размеры');
    if (miss.length) warnings.push(itemDisplayNameFor(item) + ': не заполнено — ' + miss.join(', ') + '.');
    const parts = [];
    const head = wsSpecHead(order, 'YY', '/');
    if (head) parts.push(head);
    const inner = [];
    if (room) inner.push(room);
    if (product) inner.push(product);
    if (color) inner.push('Цвет: ' + color);
    if (sizeType) inner.push('Размеры: ' + sizeType);
    if (threshold) inner.push('Порог: ' + threshold);
    if (w > 0 && h > 0) inner.push(wsFmtNum(w) + '–' + wsFmtNum(h) + ' (' + wsFmtNum(qty) + 'шт)');
    if (inner.length) parts.push(inner.join('\n'));
    const mount = wsSpecMount(order, 'YY');
    if (mount) parts.push(mount);
    out.text = parts.filter(Boolean).join('\n\n');
    if (out.text) out.title = 'Москитки и плиссе';
  }
  return out;
}

// Значения изделия в расчёте «масок» отличаются от формы: «Москит …» → «Москитные …».
function maskProductFromCalc(product) {
  if (product === 'Москит внутренние') return 'Москитные внутренние';
  if (product === 'Москит наружные') return 'Москитные наружные';
  return product || '';
}

function itemDisplayNameFor(item) {
  const e = PROFILE_ENGINES[item.profile || 'andrei'] || PROFILE_ENGINES.andrei;
  return e.itemDisplayName(item);
}

// Короткое описание заполненности изделия
function wsSummaryLine(cat, raw, item) {
  const ws = wsNormalize(cat, raw);
  if (cat === 'roman') {
    const parts = [];
    parts.push(ws.kind || 'Одинарная');
    if (ws.room) parts.push(ws.room);
    if (ws.producer) parts.push(ws.producer + (ws.design ? ' ' + ws.design : '') + (ws.color ? '/' + ws.color : ''));
    if (ws.chain) parts.push(ws.chain + (ws.chainSize ? ' ' + ws.chainSize : ''));
    return parts.join(' · ');
  }
  if (cat === 'curtains') {
    const parts = [];
    if (ws.room) parts.push(ws.room);
    if (ws.producer) parts.push(ws.producer + (ws.design ? ' ' + ws.design : '') + (ws.color ? '/' + ws.color : ''));
    const m = wsCurtainsMetrics(item, ws, { naveska: false });
    if (m.mainMetre > 0) parts.push('метраж ' + wsFmtRu(m.mainMetre, 3) + ' м');
    return parts.join(' · ');
  }
  if (cat === 'plisse') {
    const parts = [];
    if (ws.room) parts.push(ws.room);
    if (ws.producer) parts.push(ws.producer);
    if (ws.install) parts.push(ws.install);
    if (ws.fabric) parts.push('ткань ' + ws.fabric);
    return parts.join(' · ');
  }
  if (cat === 'role') {
    const parts = [];
    if (ws.room) parts.push(ws.room);
    if (ws.fabric) parts.push(ws.fabric);
    if (ws.control) parts.push(ws.control);
    if (ws.width && ws.height) parts.push(wsFmtNum(ws.width) + '×' + wsFmtNum(ws.height) + ' см');
    return parts.join(' · ');
  }
  if (cat === 'uni2' || cat === 'uni2dn') {
    const parts = [];
    if (ws.room) parts.push(ws.room);
    if (ws.fabric) parts.push(ws.fabric);
    if (ws.control) parts.push(ws.control);
    if (ws.width && ws.height) parts.push(wsFmtNum(ws.width) + '×' + wsFmtNum(ws.height) + ' см');
    return parts.join(' · ');
  }
  if (cat === 'blinds') {
    const parts = [];
    if (ws.room) parts.push(ws.room);
    if (ws.manufacturer) parts.push(ws.manufacturer);
    if (ws.materialColor) parts.push(ws.materialColor);
    return parts.join(' · ');
  }
  if (cat === 'masks') {
    const v = (item && item.inputs) || {};
    const parts = [];
    if (ws.room) parts.push(ws.room);
    if (ws.product || v.product) parts.push(ws.product || maskProductFromCalc(v.product));
    if (ws.color || v.color) parts.push(ws.color || v.color);
    return parts.join(' · ');
  }
  return '';
}
function wsFilledCount(cat, raw) {
  const ws = wsNormalize(cat, raw);
  const nonEmpty = (list) => list.filter(x => String(x || '').trim() !== '').length;
  if (cat === 'roman') return nonEmpty([ws.room, ws.producer, ws.design, ws.color, ws.chain, ws.chainSize]);
  if (cat === 'curtains') {
    const base = nonEmpty([ws.room, ws.producer, ws.design, ws.color]);
    return base + (ws.liningInSpec ? nonEmpty([ws.liningProducer, ws.liningDesign, ws.liningColor]) : 0);
  }
  if (cat === 'plisse') return nonEmpty([ws.room, ws.fabric]);
  if (cat === 'role') return nonEmpty([ws.room, ws.width, ws.height, ws.fabric, ws.widthVariant, ws.furnitureColor, ws.chain, ws.chainSize]);
  if (cat === 'uni2') return nonEmpty([ws.room, ws.width, ws.height, ws.fabric, ws.control, ws.spring, ws.furniture]);
  if (cat === 'uni2dn') return nonEmpty([ws.room, ws.width, ws.height, ws.fabric, ws.control, ws.furniture]);
  if (cat === 'blinds') return nonEmpty([ws.room, ws.manufacturer, ws.lamella, ws.materialColor, ws.mount, ws.color]);
  if (cat === 'masks') return nonEmpty([ws.room, ws.product, ws.color, ws.sizeType, ws.threshold]);
  return 0;
}

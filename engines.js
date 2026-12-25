// Движки расчёта: два независимых профиля (Андрей / Татьяна).
// Код профилей изолирован в IIFE, чтобы одноимённые функции и таблицы не конфликтовали.
const PROFILE_ENGINES = {
  andrei: (function () {
'use strict';
// Справочные таблицы из книги Andrei.xlsx (листы «Данные ...»)
const LOOKUP = {
  role: { widths: [30,35,40,45,50,55,60,65,70,75,80,85,90,95,100,110,120,130,140,150,160,170,180,190,200,210,220,230,240,250,260,270,280,290,300], values: [
    [19.42,23.3,29.12,34.96,44.66,51.36],
    [19.7,23.65,29.56,35.48,45.34,52.14],
    [20,24,30,36,46,52.91],
    [20.5,24.6,30.76,36.9,47.16,54.23],
    [21.1,25.3,31.5,37.8,48.3,55.54],
    [23.1,27.3,33.6,42,50.4,57.96],
    [25.2,29.4,35.7,46.2,52.5,60.38],
    [26.2,30.46,38.86,48.3,56.7,65.21],
    [26.36,31.08,42,50.5,60.9,70.04],
    [28.36,32.56,44.1,53.56,65.1,74.87],
    [29.4,33.6,46.2,56.7,69.3,79.7],
    [31.5,36.4,48.3,58.8,72.46,83.33],
    [33.6,35.7,50.4,60.9,75.6,86.94],
    [34.66,38.86,52.5,63,78.76,90.57],
    [35.7,42,54.6,65.1,81.9,94.19],
    [39.9,44.1,58.8,71.4,90.3,103.85],
    [42,46.2,63,77.7,98.7,113.51],
    [44.1,48.3,67.2,81.9,107.1,117.81],
    [48.3,59.85,71.4,88.2,113.4,124.74],
    [52.5,64.05,75.6,94.5,119.7,131.67],
    [56.7,68.25,79.8,100.8,128.1,140.91],
    [58.8,73.5,88.2,109.2,134.4,147.84],
    [65.1,78.75,92.4,113.4,138.6,152.46],
    [75.6,84,105,140.7,161.7,177.87],
    [77.7,89.25,111.3,151.2,176.4,194.05],
    [79.8,94.5,117.6,163.8,197.4,217.14],
    [81.9,99.75,123.9,165.9,207.9,228.69],
    [91.5,105,130.2,168,218.4,240.24],
    [94.5,110.25,136.5,170.1,228.9,251.79],
    [99,115.5,142.8,172.2,239.4,263.34],
    [103.5,120.75,149.1,174.3,249.9,274.89],
    [106.5,126,155.4,176.4,260.4,286.44],
    [110.4,131.25,161.7,178.5,270.9,297.99],
    [114,136.5,168,180.6,281.4,309.54],
    [118.5,141.75,174.3,182.7,291.9,321.09],
  ] },
  uni2: { widths: [30,35,40,45,50,55,60,65,70,75,80,85,90,95,100,110,120,130,140,150], values: [
    [22.9,27.5,35.3,41.2,45.1,52.1],
    [23.7,29.4,37.3,44.1,48.1,55.1],
    [24.6,30,37.8,45.1,48.3,55.3],
    [25.5,31.5,39.9,48.3,51.5,58.5],
    [26.5,33.6,42,52.5,54.6,61.6],
    [30.2,36.8,44.1,54.6,58.8,65.8],
    [34,39.9,46.2,56.7,63,70],
    [35,41,49.4,58.8,65.1,72.1],
    [35.9,42,52.5,60.9,67.2,74.2],
    [36.9,43.1,54.6,64.1,71.4,78.4],
    [37.8,44.1,56.7,67.2,75.6,83.6],
    [40.6,47.3,59.9,70.4,78.8,86.8],
    [43.5,50.4,63,73.5,81.9,89.9],
    [45.4,52.5,65.1,76.7,86.1,94.1],
    [47.3,54.6,67.2,79.8,90.3,98.3],
    [49.1,56.7,71.4,86.1,96.6,104.6],
    [51,58.8,77.7,92.4,105,115],
    [54.8,63,81.9,96.6,113.4,123.4],
    [56.7,65.1,88.2,105,119.7,129.7],
    [58.6,67.2,100.8,109.2,128.1,138.1],
  ] },
  screen: { widths: [100,110,120,130,140,150,160,170,180,190,200,210,220,230,240,250,260,270,280,290,300], heights: [160,170,180,190,200,210,220,230,240,250,260,270,280,290,300,310,320,330,340,350,360,370,380,390,400], values: [
    [110.7,119.4,128.1,136.8,164.4,172.5,180.6,188.7,196.8,204.9,213,221.1,229.2,237.3,245.4,253.5,261.6,269.7,277.8,285.9,294],
    [115.8,124.8,133.8,143.1,171.3,180,188.7,197.4,206.1,214.8,223.5,232.2,240.9,249.6,258.3,267,275.7,284.4,293.1,301.8,310.5],
    [120.6,130.2,139.8,149.4,177.9,187.2,196.5,205.8,215.1,224.4,233.7,243,252.3,261.6,270.9,280.2,289.5,298.8,308.1,317.4,326.7],
    [125.7,135.6,145.5,155.7,184.8,194.4,204,213.9,223.5,233.4,243,252.9,262.5,272.4,282,291.9,301.5,311.4,321,330.9,340.8],
    [130.5,141,151.8,162.3,187.5,197.4,207,216.9,226.5,236.4,246,255.9,265.5,275.4,285,294.9,304.5,314.4,324,333.9,343.8],
    [135.3,146.4,157.5,168.6,193.8,204,214.2,224.4,234.6,244.8,255,265.2,275.4,285.6,295.8,306,316.2,326.4,336.6,346.8,357],
    [140.4,151.8,163.5,175.2,200.4,210.9,221.4,231.9,242.4,252.9,263.4,273.9,284.4,294.9,305.4,315.9,326.4,336.9,347.4,357.9,368.4],
    [145.2,157.2,169.2,181.5,206.7,217.8,228.6,239.4,250.5,261.3,272.1,283.2,294,304.8,315.9,326.7,337.5,348.6,359.4,370.2,381],
    [150,162.6,175.2,187.8,210.9,222.3,233.7,245.1,256.5,267.9,279.3,290.7,302.1,313.5,324.9,336.3,347.4,358.8,370.2,381.6,393],
    [154.8,168,181.2,194.4,217.5,229.2,240.9,252.6,264.3,276,287.7,299.4,311.1,322.8,334.5,346.2,357.9,369.6,381.3,393,405.4],
    [159.9,173.4,187.2,201,223.8,236.1,248.1,260.1,272.1,284.1,296.1,308.1,320.1,332.1,344.1,356.1,368.1,380.1,392.1,404.1,417.8],
    [164.7,178.8,192.9,207.3,230.4,243,255.3,267.6,279.9,292.2,304.5,316.8,329.1,341.4,353.7,366,378.3,390.6,402.9,415.2,430.1],
    [169.5,184.2,198.6,213.3,234,247.2,260.1,273.3,286.2,299.4,312.3,325.5,338.4,351.3,364.5,377.4,390.6,403.5,416.7,429.6,442.5],
    [174.6,189.6,204.6,219.6,240.6,254.4,267.9,281.4,294.9,308.4,321.9,335.4,348.9,362.4,375.9,389.4,402.9,416.4,429.9,443.4,456.9],
    [179.4,195,210.6,226.2,246.9,261.3,275.4,289.2,303.3,317.4,331.5,345.3,359.4,373.5,387.3,401.4,415.5,429.3,443.4,457.5,471.6],
    [184.5,200.4,216.6,232.5,253.5,268.2,282.6,297,311.4,325.8,340.2,354.6,369,383.4,397.8,412.2,426.6,441,455.4,469.8,484.2],
    [189.3,205.8,222.3,238.8,257.4,272.1,286.8,301.5,316.2,330.9,345.6,360,374.7,389.4,404.1,418.8,433.5,448.2,462.9,477.6,492.3],
    [194.166176470588,211.2,228.280147058824,245.353676470588,264.057352941177,279.370588235294,294.39705882353,309.386029411765,324.423529411765,339.469852941177,354.496323529412,369.425735294118,384.452205882353,399.454411764706,414.478676470588,429.480882352941,444.533823529413,459.489705882353,474.560294117647,489.562499999999,505.121323529412],
    [199.067647058823,216.6,234.177941176471,251.742647058823,269.855882352941,285.588235294118,301.017647058824,316.401470588236,331.841176470589,347.286764705883,362.716176470588,378.033823529412,393.463235294118,408.861764705883,424.286764705882,439.685294117647,455.14411764706,470.491176470588,485.967647058824,501.366176470588,517.350490196079],
    [203.969117647058,222,240.075735294118,258.131617647059,275.654411764706,291.805882352941,307.638235294118,323.416911764706,339.258823529412,355.103676470589,370.936029411765,386.641911764706,402.474264705883,418.269117647059,434.094852941176,449.889705882353,465.754411764707,481.492647058824,497.375,513.169852941176,529.579656862745],
    [208.870588235294,227.4,245.973529411765,264.520588235294,281.452941176471,298.023529411765,314.258823529412,330.432352941177,346.676470588236,362.920588235295,379.155882352941,395.25,411.485294117647,427.676470588236,443.90294117647,460.094117647059,476.364705882354,492.494117647059,508.782352941177,524.973529411764,541.808823529412],
    [213.772058823529,232.8,251.871323529412,270.909558823529,287.251470588235,304.241176470588,320.879411764706,337.447794117647,354.094117647059,370.7375,387.375735294118,403.858088235294,420.496323529412,437.083823529412,453.711029411764,470.298529411765,486.975000000001,503.495588235294,520.189705882353,536.777205882352,554.037990196079],
    [218.673529411764,238.2,257.769117647059,277.298529411765,293.05,310.458823529412,327.5,344.463235294118,361.511764705883,378.554411764706,395.595588235294,412.466176470588,429.507352941177,446.491176470589,463.519117647058,480.502941176471,497.585294117648,514.49705882353,531.59705882353,548.58088235294,566.267156862745],
    [223.574999999999,243.6,263.666911764706,283.6875,298.848529411765,316.676470588235,334.120588235294,351.478676470589,368.929411764706,386.371323529412,403.815441176471,421.074264705882,438.518382352941,455.898529411765,473.327205882352,490.707352941177,508.195588235295,525.498529411765,543.004411764706,560.384558823529,578.496323529412],
    [228.476470588235,249,269.564705882353,290.076470588235,304.647058823529,322.894117647059,340.741176470588,358.494117647059,376.34705882353,394.188235294118,412.035294117647,429.682352941176,447.529411764706,465.305882352942,483.135294117646,500.911764705883,518.805882352943,536.5,554.411764705883,572.188235294117,590.725490196079],
  ] },
  dn: { widths: [40,50,60,70,80,90,100,110,120,130,140,150,160], labels: ['0К160','0К200','0К240','1К160','1К200','1К240','2К160','2К200','2К240','3К160','3К200','3К240','4К160','4К200','4К240'], values: [
    [44.3,48.4,52.4,47.4,51.8,56.2,49.6,54,60.6,54,60.6,69.4,103,115.2,132.2],
    [48.4,50.4,56.5,51.8,54,60.6,54,56.2,65,60.6,67.2,76,117.4,129.4,146.2],
    [50.4,54.4,60.5,54,58.4,65,58.4,60.6,71.6,65,71.6,82.6,127.6,139.2,160.2],
    [52.4,58.5,64.5,56.2,62.8,69.4,60.6,67.2,76,69.4,78.2,91.4,137.6,153.4,178.6],
    [56.5,60.5,68.6,60.6,65,73.8,65,71.6,80.4,73.8,84.8,98,147.6,163.2,192.6],
    [58.5,64.5,70.6,62.8,69.4,76,67.2,76,87,78.2,89.2,104.6,157.6,177.4,206.8],
    [64.5,70.6,78.7,69.4,76,84.8,73.8,82.6,93.6,84.8,98,115.6,172.2,196,229.6],
    [66.5,72.6,82.7,71.6,78.2,89.2,78.2,87,100.2,91.4,102.4,122.2,186.6,205.8,243.6],
    [68.6,76.6,84.7,72.8,82.6,91.4,82.6,91.4,104.6,95.8,109,128.8,196.6,220,257.6],
    [72.6,78.7,88.8,78.2,84.8,95.8,84.8,95.8,109,100.2,113.4,137.6,206.6,229.8,276],
    [74.6,82.7,92.8,80.4,89.2,100.2,89.2,98,115.6,104.6,120,144.2,216.8,244,290],
    [76.6,84.7,96.8,82.6,91.4,104.6,91.4,102.4,120,109,124.4,150.8,226.8,253.8,304.2],
    [80.7,88.8,100.9,87,95.8,109,95.8,106.8,124.4,113.4,131,157.4,236.8,268,318.2],
  ] },
};

// Справочники, тарифы и описание категорий.
// Все цены и коэффициенты взяты из книги Andrei.xlsx (листы «Данные ...»).

const DEFAULT_TARIFFS = {
  roman: {
    cornicePerM: 45,    // цена карниза за 1 м.п.
    install: 15,        // монтаж 1 шт.
    assembly: 5,        // сборка 1 шт.
    sewingPerM2: 35,    // пошив за 1 м²
    hemCm: 20,          // подгиб ткани, см
    cuffPerM2: 3        // кулиска наружу за 1 м²
  },
  curtain: {
    sewUpTo2m: 10,
    sewOver2m: 6,
    liningSewUpTo2m: 10,
    liningSewOver2m: 6,
    tapePerM: 2,
    foldBantPerM: 15,
    foldManualPerM: 15,
    foldPencilPerM: 0,
    corniceD2: 30,
    corniceD6: 40,
    corniceElectro: 55,
    rounding: 10,
    electro220: 150,
    electroSwitch: 150,
    electroBattery: 250,
    installStandard: 20,
    installComplex: 30,
    remote: 30,
    liningFabricPerM2: 24,
    overheadHeight: 289,
    overheadFactor: 1.5,
    fixedFee: 20
  },
  romanAcc: {
    chromeChainPerM: 4,
    combinedMarkup: 0.3, // +30 % к стоимости изделия
    decorEnd: 5,
    weight: 10,
    bracket6: 4,
    bracket10: 5,
    bracket15: 7,
    bracket20: 8
  },
  blinds: {
    tapeMount: 10        // крепление на тесьме, у.е. за м²
  },
  uni2: {
    springFee: 45        // пружинный механизм, у.е. за изделие (в Excel K=45, итог SUM(I:L)*курс)
  }
};

const TARIFF_SCHEMA = [
  {
    id: 'roman',
    title: 'Римские шторы и кафе',
    hint: 'Листы «Данные римские», «Данные кафе»',
    fields: [
      ['cornicePerM', 'Карниз, за 1 м.п.', 'у.е.'],
      ['install', 'Монтаж, 1 шт.', 'у.е.'],
      ['assembly', 'Сборка, 1 шт.', 'у.е.'],
      ['sewingPerM2', 'Пошив, за 1 м²', 'у.е.'],
      ['hemCm', 'Подгиб ткани', 'см'],
      ['cuffPerM2', 'Кулиска наружу, за 1 м²', 'у.е.']
    ]
  },
  {
    id: 'curtain',
    title: 'Шторы и аксессуары',
    hint: 'Лист «Данные Шторы+аксессуары»',
    fields: [
      ['sewUpTo2m', 'Пошив до 2 м.п.', 'у.е.'],
      ['sewOver2m', 'Пошив свыше 2 м.п. (за м)', 'у.е.'],
      ['liningSewUpTo2m', 'Пошив подкладки до 2 м.п.', 'у.е.'],
      ['liningSewOver2m', 'Пошив подкладки свыше 2 м.п. (за м)', 'у.е.'],
      ['tapePerM', 'Лента, за 1 м', 'у.е.'],
      ['foldBantPerM', 'Складка бантовая, за 1 м', 'у.е.'],
      ['foldManualPerM', 'Складка ручная, за 1 м', 'у.е.'],
      ['foldPencilPerM', 'Складка карандаш, за 1 м', 'у.е.'],
      ['corniceD2', 'Карниз Д 2, за 1 м', 'у.е.'],
      ['corniceD6', 'Карниз Д 6, за 1 м', 'у.е.'],
      ['corniceElectro', 'Электро карниз, за 1 м', 'у.е.'],
      ['rounding', 'Закругление, 1 шт.', 'у.е.'],
      ['electro220', 'Электропривод 220 В', 'у.е.'],
      ['electroSwitch', 'Электропривод 220 В + выключатель', 'у.е.'],
      ['electroBattery', 'Электропривод АКБ', 'у.е.'],
      ['installStandard', 'Монтаж стандарт', 'у.е.'],
      ['installComplex', 'Монтаж сложный', 'у.е.'],
      ['remote', 'Пульт', 'у.е.'],
      ['liningFabricPerM2', 'Подкладка Блэкаут, за 1 м²', 'у.е.'],
      ['overheadHeight', 'Высота для коэффициента навески', 'см'],
      ['overheadFactor', 'Коэффициент навески при высоте выше', 'множ.'],
      ['fixedFee', 'Фиксированная надбавка к изделию', 'руб.']
    ]
  },
  {
    id: 'romanAcc',
    title: 'Аксессуары для римских штор',
    hint: 'Лист «Данные римские с аксессуарами» и цены кронштейнов',
    fields: [
      ['chromeChainPerM', 'Цепь хром, за 1 м (в формуле × 2)', 'у.е.'],
      ['combinedMarkup', 'Надбавка за комбинированную ткань (0,3 = 30 %)', 'доля'],
      ['decorEnd', 'Декоративный торец, 1 шт.', 'у.е.'],
      ['weight', 'Цветной утяжелитель, 1 шт.', 'у.е.'],
      ['bracket6', 'Кронштейн 6 см', 'у.е.'],
      ['bracket10', 'Кронштейн 10 см', 'у.е.'],
      ['bracket15', 'Кронштейн 15 см', 'у.е.'],
      ['bracket20', 'Кронштейн 20 см', 'у.е.']
    ]
  },
  {
    id: 'blinds',
    title: 'Жалюзи',
    hint: 'Лист «Данные жалюзи»',
    fields: [
      ['tapeMount', 'Крепление на тесьме, за 1 м²', 'у.е.']
    ]
  },
  {
    id: 'uni2',
    title: 'Рулонные Uni2',
    hint: 'Доплата за пружинный механизм',
    fields: [
      ['springFee', 'Пружинный механизм, 1 шт.', 'у.е.']
    ]
  }
];

// ---------- вспомогательные конструкторы опций ----------
const optList = (arr) => arr.map(x => Array.isArray(x) ? { value: String(x[0]), label: String(x[1]) } : { value: String(x), label: String(x) });
const rangeNums = (from, to, step) => { const r = []; for (let x = from; x <= to; x += step) r.push(x); return r; };
const bracketOpts = (withNone) => {
  const base = [['6см', '6 см'], ['10см', '10 см'], ['15см', '15 см'], ['20см', '20 см']];
  return withNone ? [{ value: '', label: 'Нет' }, ...optList(base)] : optList(base);
};
const numberField = (key, label, unit, extra) => Object.assign({ key, label, unit, type: 'number' }, extra || {});
const selectField = (key, label, options, extra) => Object.assign({ key, label, options, type: 'select' }, extra || {});
const toggleField = (key, label, hint) => ({ key, label, type: 'toggle', hint });
const sectionField = (label, hint) => ({ type: 'section', label, hint });
const textField = (key, label, extra) => Object.assign({ key, label, type: 'text' }, extra || {});
const comboField = (key, label, suggestions, extra) => Object.assign({ key, label, type: 'combo', suggestions: suggestions || [] }, extra || {});
// Подсказки для «Свободной формы»: можно выбрать из списка или написать своё значение.
const FREE_PRODUCT_HINTS = ['Карниз', 'Ткань', 'Пошив штор', 'Монтаж', 'Римская штора', 'Рулонная штора', 'Жалюзи', 'Плиссе', 'Москитная сетка', 'Кровать', 'Диван', 'Шкаф', 'Комод', 'Стол', 'Стул', 'Зеркало', 'Полка', 'Люстра', 'Светильник', 'Ковёр', 'Подушка', 'Покрывало', 'Матрас', 'Изголовье', 'Обои', 'Услуга', 'Другое'];
const FREE_KINDS = ['Шторы и карнизы', 'Мягкая мебель', 'Корпусная мебель', 'Свет', 'Декор и текстиль', 'Сантехника', 'Электрика', 'Отделка', 'Услуга / работа', 'Другое'];
const FREE_UNITS = ['шт.', 'компл.', 'м', 'м.п.', 'м²', 'услуга', 'упак.'];
const FREE_MATERIALS = ['Лён', 'Хлопок', 'Блэкаут', 'Полиэстер', 'Велюр', 'Шенилл', 'Жаккард', 'Бархат', 'Рогожка', 'Дерево', 'МДФ', 'Массив', 'Металл', 'Стекло', 'Пластик', 'Алюминий', 'Кожа', 'Эко-кожа', 'Поролон', 'Другое'];
const FREE_COLORS = ['Белый', 'Бежевый', 'Серый', 'Графит', 'Антрацит', 'Чёрный', 'Коричневый', 'Венге', 'Дуб', 'Орех', 'Золото', 'Серебро', 'Хром', 'Синий', 'Зелёный', 'Терракотовый', 'Бордовый', 'Розовый', 'Другое'];
const FREE_MAKERS = ['Свой цех', 'AMIGO', 'Neofusion', 'Поставщик', 'Другое'];

// ---------- категории ----------
// У каждой категории: поля формы, значения по умолчанию, как называется изделие,
// и признак — участвует ли изделие в смете.
const CATEGORIES = {
  roman: {
    title: 'Римские шторы',
    subtitle: 'Карниз, ткань, пошив, кулиска',
    glyph: 'Р',
    color: '#256B5E',
    defaults: {
      width: '', height: '', sewType: '', fabricPrice: '', qty: '', rate: '',
      accEnabled: false, bracketSize: '', bracketCount: '', combined: false,
      chainChromeM: '', weightCount: '', tapeMeters: '', tapePrice: '', decorEndsCount: ''
    },
    fields: [
      sectionField('Изделие'),
      numberField('width', 'Ширина', 'см', { min: 1 }),
      numberField('height', 'Высота', 'см', { min: 1 }),
      selectField('sewType', 'Тип пошива', optList([['Лента', 'Лента'], ['Кулиска', 'Кулиска']])),
      numberField('fabricPrice', 'Цена ткани', 'у.е./м²', { min: 0 }),
      numberField('qty', 'Количество', 'шт.', { min: 1, step: 1 }),
      numberField('rate', 'Курс', 'руб.', { min: 0.01, hint: 'Курс пересчёта валюты прайса в рубли' }),
      sectionField('Аксессуары для римской шторы', 'Необязательный блок: цветной кронштейн, комбинированная ткань, цепь хром, утяжелитель, тесьма, декор торца'),
      toggleField('accEnabled', 'Добавить аксессуары', 'Если выключено — считается только сама римская штора'),
      selectField('bracketSize', 'Цветной кронштейн с крышкой', bracketOpts(false), { show: v => v.accEnabled, default: '' }),
      numberField('bracketCount', 'Кол-во кронштейнов', 'шт.', { min: 0, step: 1, show: v => v.accEnabled }),
      Object.assign(toggleField('combined', 'Комбинированная ткань', 'Надбавка 30 % к стоимости римской шторы. Начисляется при включённых аксессуарах'), { show: v => v.accEnabled }),
      numberField('chainChromeM', 'Цепь хром', 'м', { min: 0, show: v => v.accEnabled }),
      numberField('weightCount', 'Цветной утяжелитель на цепь', 'шт.', { min: 0, step: 1, show: v => v.accEnabled }),
      numberField('tapeMeters', 'Метраж декоративной тесьмы', 'м', { min: 0, show: v => v.accEnabled }),
      numberField('tapePrice', 'Цена декоративной тесьмы', 'у.е./м', { min: 0, show: v => v.accEnabled }),
      numberField('decorEndsCount', 'Кол-во декоративного торца', 'шт.', { min: 0, step: 1, show: v => v.accEnabled })
    ],
    required: ['width', 'height', 'fabricPrice', 'qty', 'rate']
  },
  curtains: {
    title: 'Шторы',
    subtitle: 'Гардины и портьеры, подкладка, навеска',
    glyph: 'Ш',
    color: '#B4552D',
    defaults: {
      type: '', width: '', height: '', k: '', fold: '', fabricPrice: '',
      lining: '', naveska: false, qty: '', rate: '',
      accEnabled: false, corniceType: '', corniceCm: '', electro: '', installType: '',
      remote: false, roundings: '', bracketSize: '', bracketCount: ''
    },
    fields: [
      sectionField('Изделие'),
      selectField('type', 'Изделие', optList([['Гардина', 'Гардина'], ['Портьера', 'Портьера']])),
      numberField('width', 'Ширина изделия', 'см', { min: 1 }),
      numberField('height', 'Высота', 'см', { min: 1 }),
      selectField('k', 'Коэффициент', optList([['1.5', '1,5'], ['1.6', '1,6'], ['1.8', '1,8'], ['2.0', '2,0']])),
      selectField('fold', 'Складки', optList([['Карандаш', 'Карандаш'], ['Ручная', 'Ручная'], ['Бантовая', 'Бантовая']])),
      numberField('fabricPrice', 'Цена ткани', 'у.е./м', { min: 0 }),
      selectField('lining', 'Подкладка', [{ value: '', label: 'Без подкладки' }, { value: 'Подкладка Блэкаут', label: 'Подкладка Блэкаут' }]),
      toggleField('naveska', 'Навеска', 'Стоимость навески = (пошив + подкладка) / 2; при высоте выше 289 см — коэффициент 1,5'),
      numberField('qty', 'Количество', 'шт.', { min: 1, step: 1 }),
      numberField('rate', 'Курс', 'руб.', { min: 0.01 }),
      sectionField('Аксессуары для штор', 'Необязательный блок: карниз, электропривод, монтаж, пульт, закругления, кронштейны'),
      toggleField('accEnabled', 'Добавить аксессуары', 'Считаются в стоимости этого изделия'),
      selectField('corniceType', 'Карниз', [{ value: '', label: 'Не выбран' }, { value: 'Д 2', label: 'Д 2' }, { value: 'Д 6', label: 'Д 6' }, { value: 'Электро', label: 'Электро' }], { show: v => v.accEnabled }),
      numberField('corniceCm', 'Длина карниза', 'см', { min: 0, show: v => v.accEnabled }),
      selectField('electro', 'Электропривод', [{ value: '', label: 'Нет' }, { value: '220', label: '220 В' }, { value: '220+выключатель', label: '220 В + выключатель' }, { value: 'АКБ', label: 'АКБ' }], { show: v => v.accEnabled }),
      selectField('installType', 'Монтаж', [{ value: '', label: 'Нет' }, { value: 'Стандарт', label: 'Стандартный' }, { value: 'Сложный', label: 'Сложный' }], { show: v => v.accEnabled }),
      Object.assign(toggleField('remote', 'Пульт'), { show: v => v.accEnabled }),
      numberField('roundings', 'Закругления', 'шт.', { min: 0, step: 1, hint: 'В прайсе — 1 или 2 закругления', show: v => v.accEnabled }),
      selectField('bracketSize', 'Цветной кронштейн с крышкой', bracketOpts(true), { show: v => v.accEnabled }),
      numberField('bracketCount', 'Кол-во кронштейнов', 'шт.', { min: 0, step: 1, show: v => v.accEnabled })
    ],
    required: ['width', 'height', 'fabricPrice', 'qty', 'rate']
  },
  uni2: {
    title: 'Рулонные Uni2',
    subtitle: 'Ширина + категория, высота свыше 180 см',
    glyph: 'U2',
    color: '#3D5A80',
    defaults: { width: '', category: '', height: '', spring: false, colorFurniture: false, qty: '', rate: '' },
    fields: [
      sectionField('Изделие'),
      selectField('width', 'Ширина', optList(LOOKUP.uni2.widths.map(w => [w, w + ' см'])), { unit: 'см' }),
      selectField('category', 'Категория', optList([0, 1, 2, 3, 4, 5])),
      selectField('height', 'Высота свыше 180 см', [{ value: '', label: 'До 180 см' }, ...optList(rangeNums(190, 260, 10).map(h => [h, h + ' см']))]),
      toggleField('spring', 'Пружинный механизм', 'Доплата 45 у.е. × курс за изделие'),
      toggleField('colorFurniture', 'Цветная фурнитура', 'Надбавка 20 % к стоимости изделия'),
      numberField('qty', 'Количество', 'шт.', { min: 1, step: 1 }),
      numberField('rate', 'Курс', 'руб.', { min: 0.01 })
    ],
    required: ['width', 'category', 'qty', 'rate']
  },
  role: {
    title: 'Uni2 Свободные',
    subtitle: 'Рольшторы: таблица «Роль», цепь, вал',
    glyph: 'UС',
    color: '#5B5F97',
    defaults: { width: '', category: '', height: '', colorFurniture: false, chainMetal: false, chainMeters: '', valve: '', qty: '', rate: '' },
    fields: [
      sectionField('Изделие'),
      selectField('width', 'Ширина', optList(LOOKUP.role.widths.map(w => [w, w + ' см']))),
      selectField('category', 'Категория', optList([0, 1, 2, 3, 4, 5])),
      selectField('height', 'Высота свыше 180 см', [{ value: '', label: 'До 180 см' }, ...optList(rangeNums(190, 400, 10).map(h => [h, h + ' см']))]),
      toggleField('colorFurniture', 'Цветная фурнитура', 'Надбавка 10 % к стоимости'),
      toggleField('chainMetal', 'Цепь металл', '4 у.е. за метр, двойной метраж (4 × 2 × метры)'),
      numberField('chainMeters', 'Метров цепи', 'м', { min: 0 }),
      selectField('valve', 'Вал', [{ value: '', label: 'Не учитывать' }, { value: '19', label: '19 — стандарт для 30–120 см' }, { value: '25', label: '25' }, { value: '32', label: '32' }, { value: '45', label: '45' }], { hint: 'Для нестандартного вала начисляется надбавка к базовой стоимости' }),
      numberField('qty', 'Количество', 'шт.', { min: 1, step: 1 }),
      numberField('rate', 'Курс', 'руб.', { min: 0.01 })
    ],
    required: ['width', 'category', 'qty', 'rate']
  },
  uni2dn: {
    title: 'Uni2 ДН',
    subtitle: 'День–ночь: ширина и категория-высота',
    glyph: 'ДН',
    color: '#7A4EAB',
    defaults: { width: '', cat: '', colorFurniture: false, qty: '', rate: '' },
    fields: [
      sectionField('Изделие'),
      selectField('width', 'Ширина', optList(LOOKUP.dn.widths.map(w => [w, w + ' см']))),
      selectField('cat', 'Категория-высота', LOOKUP.dn.labels.map(l => ({ value: l, label: l.replace('К', 'К ') }))),
      toggleField('colorFurniture', 'Цветная фурнитура', 'Надбавка 20 % к стоимости изделия'),
      numberField('qty', 'Количество', 'шт.', { min: 1, step: 1 }),
      numberField('rate', 'Курс', 'руб.', { min: 0.01 })
    ],
    required: ['width', 'cat', 'qty', 'rate']
  },
  screen: {
    title: 'СКРИН',
    subtitle: 'Рулонные шторы «скрин»',
    glyph: 'СК',
    color: '#2D6E8C',
    defaults: { width: '', height: '', chainMetal: false, chainMeters: '', colorFurniture: false, qty: '', rate: '' },
    fields: [
      sectionField('Изделие'),
      selectField('width', 'Ширина', optList(LOOKUP.screen.widths.map(w => [w, w + ' см']))),
      selectField('height', 'Высота', optList(LOOKUP.screen.heights.map(h => [h, h + ' см']))),
      toggleField('chainMetal', 'Цепь металл', '4 у.е. за метр, двойной метраж (4 × 2 × метры)'),
      numberField('chainMeters', 'Метров цепи', 'м', { min: 0 }),
      toggleField('colorFurniture', 'Цветная фурнитура', 'Надбавка 10 % к стоимости'),
      numberField('qty', 'Количество', 'шт.', { min: 1, step: 1 }),
      numberField('rate', 'Курс', 'руб.', { min: 0.01 })
    ],
    required: ['width', 'height', 'qty', 'rate']
  },
  plisse: {
    title: 'Плиссе',
    subtitle: 'Расчёт по квадратуре и цене за м²',
    glyph: 'ПЛ',
    color: '#8C6239',
    defaults: { width: '', height: '', qty: '', rate: '', pricePerM2: '' },
    fields: [
      sectionField('Изделие'),
      numberField('width', 'Ширина', 'см', { min: 1 }),
      numberField('height', 'Высота', 'см', { min: 1 }),
      selectField('pricePerM2', 'Цена за м²', optList([60, 70, 80, 90]), { unit: 'у.е./м²' }),
      numberField('qty', 'Количество', 'шт.', { min: 1, step: 1 }),
      numberField('rate', 'Курс', 'руб.', { min: 0.01 })
    ],
    required: ['width', 'height', 'qty', 'rate']
  },
  blinds: {
    title: 'Жалюзи',
    subtitle: 'Ламели 25/50 мм, трос или тесьма',
    glyph: 'Ж',
    color: '#4F6D3A',
    defaults: { width: '', height: '', lamella: '', mount: '', qty: '', rate: '' },
    fields: [
      sectionField('Изделие'),
      numberField('width', 'Ширина', 'см', { min: 1 }),
      numberField('height', 'Высота', 'см', { min: 1 }),
      selectField('lamella', 'Ламель', [{ value: '25мм', label: '25 мм (150 у.е./м²)' }, { value: '50мм', label: '50 мм (130 у.е./м²)' }]),
      selectField('mount', 'Крепление', optList([['Трос', 'Трос'], ['Тесьма', 'Тесьма']]), { hint: 'Крепление на тесьме: 10 у.е. за м²' }),
      numberField('qty', 'Количество', 'шт.', { min: 1, step: 1 }),
      numberField('rate', 'Курс', 'руб.', { min: 0.01 })
    ],
    required: ['width', 'height', 'lamella', 'qty', 'rate']
  },
  blindsAll: {
    title: 'Жалюзи ALL',
    subtitle: 'Бамбук, дерево, пластик, павлония, алюминий',
    glyph: 'ЖА',
    color: '#6B5B3E',
    defaults: { manufacturer: '', material: '', width: '', height: '', lamella: '', mount: '', qty: '', rate: '' },
    fields: [
      sectionField('Изделие'),
      selectField('manufacturer', 'Производитель', optList(['AMIGO', 'Neofusion'])),
      selectField('material', 'Материал', optList(['Павлония', 'Бамбук', 'Дерево', 'Пластик', 'Алюминий'])),
      numberField('width', 'Ширина', 'см', { min: 1 }),
      numberField('height', 'Высота', 'см', { min: 1 }),
      selectField('lamella', 'Ламель', [{ value: '50мм', label: '50 мм' }, { value: '25мм', label: '25 мм' }]),
      selectField('mount', 'Крепление', optList([['Трос', 'Трос'], ['Тесьма', 'Тесьма']]), { hint: 'Крепление на тесьме: 10 у.е. за м²' }),
      numberField('qty', 'Количество', 'шт.', { min: 1, step: 1 }),
      numberField('rate', 'Курс', 'руб.', { min: 0.01 })
    ],
    required: ['manufacturer', 'material', 'width', 'height', 'lamella', 'qty', 'rate']
  },
  masks: {
    title: 'Маскитки и плиссе',
    subtitle: 'Москитные сетки, плиссе горизонт/вертикаль/двойные',
    glyph: 'МС',
    color: '#A0473C',
    defaults: { product: '', color: '', width: '', height: '', qty: '' },
    fields: [
      sectionField('Изделие'),
      selectField('product', 'Изделие', optList(['Москит внутренние', 'Москит наружные', 'Плиссе горизонт', 'Плиссе вертикаль', 'Плиссе двойные'])),
      selectField('color', 'Цвет', optList(['Белый', 'Коричневый', 'Антрацит'])),
      numberField('width', 'Ширина', 'см', { min: 1 }),
      numberField('height', 'Высота', 'см', { min: 1 }),
      numberField('qty', 'Количество', 'шт.', { min: 1, step: 1 })
    ],
    required: ['product', 'width', 'height', 'qty'],
    hint: 'Цены в рублях по таблице листа «Маскитки»; высота свыше 240 см и двойное плиссе — коэффициент 1,15.'
  },
  cafe: {
    title: 'Кафе',
    subtitle: 'Короткие шторы: карниз, ткань, пошив',
    glyph: 'КФ',
    color: '#7B6247',
    defaults: { width: '', height: '', fabricPrice: '', qty: '', rate: '' },
    fields: [
      sectionField('Изделие'),
      numberField('width', 'Ширина', 'см', { min: 1 }),
      numberField('height', 'Высота', 'см', { min: 1 }),
      numberField('fabricPrice', 'Цена ткани', 'у.е./м', { min: 0 }),
      numberField('qty', 'Количество', 'шт.', { min: 1, step: 1 }),
      numberField('rate', 'Курс', 'руб.', { min: 0.01 })
    ],
    required: ['width', 'height', 'fabricPrice', 'qty', 'rate'],
    hint: 'Расчёт по формулам листа «Кафе». Коэффициент и тип карниза из исходного файла в формулах не участвовали.'
  },
  free: {
    title: 'Свободная форма',
    subtitle: 'Любое изделие или услуга: своё название, количество, сумма договора',
    glyph: 'СФ',
    color: '#8A5A44',
    defaults: {
      product: '', kind: '', unit: '', qty: '', price: '', amount: '', cost: '',
      room: '', material: '', color: '', manufacturer: '', note: ''
    },
    fields: [
      sectionField('Изделие'),
      comboField('product', 'Название изделия', FREE_PRODUCT_HINTS, { hint: 'Напишите своё название или выберите подходящее из списка' }),
      selectField('kind', 'Вид изделия', optList(FREE_KINDS)),
      selectField('unit', 'Единица измерения', optList(FREE_UNITS)),
      numberField('qty', 'Количество', '', { min: 1, step: 1 }),
      sectionField('Стоимость', 'Заполните сумму договора — или цену за единицу: тогда сумма посчитается как цена × количество.'),
      numberField('price', 'Цена за единицу', '₽', { min: 0 }),
      numberField('amount', 'Сумма договора', '₽', { min: 0, hint: 'Если пусто — считается как цена за единицу × количество' }),
      numberField('cost', 'Себестоимость', '₽', { min: 0, hint: 'Необязательно: сколько изделие стоит вам. Нужна для дохода в «Экономике»; если пусто — доход равен сумме договора' }),
      sectionField('Детали', 'Необязательные поля — помогают в спецификации и поиске'),
      selectField('room', 'Помещение', optList([['', '— не выбрано —'], 'Гостиная', 'Спальня', 'Кухня', 'Детская', 'Прихожая', 'Ванная', 'Кабинет', 'Балкон', 'Лестница', 'Другое'])),
      comboField('material', 'Материал / ткань', FREE_MATERIALS),
      comboField('color', 'Цвет', FREE_COLORS),
      comboField('manufacturer', 'Производитель / поставщик', FREE_MAKERS),
      textField('note', 'Примечание', { hint: 'Любая дополнительная информация об изделии' })
    ],
    required: ['product', 'qty'],
    validate: function (v) {
      const amtRaw = String(v.amount == null ? '' : v.amount).trim();
      const priceRaw = String(v.price == null ? '' : v.price).trim();
      if (amtRaw === '' && priceRaw === '') return 'Укажите «Сумма договора» или «Цена за единицу»';
      if (!(N(v.amount) > 0) && !(N(v.price) > 0)) return 'Сумма договора или цена за единицу должны быть больше нуля';
      return null;
    },
    hint: 'Свободная форма — для любых изделий и услуг, которых нет в других категориях. Заполните название, количество и сумму договора; остальные поля выбираются из выпадающих списков или пишутся свои. Сумма договора попадает в «Заказы» и «Экономику».'
  }
};

// Строки сводной сметы (лист «Расчет»)
const SUMMARY_ROWS = [
  { id: 'roman', title: 'Римские', kind: 'roman' },
  { id: 'romanAcc', title: 'Аксессуары для римских', kind: 'romanAcc' },
  { id: 'romanSet', title: 'Римские с аксессуарами', kind: 'derived' },
  { id: 'curtains', title: 'Шторы', kind: 'cat', cat: 'curtains' },
  { id: 'uni2', title: 'Uni2', kind: 'cat', cat: 'uni2' },
  { id: 'plisse', title: 'Плиссе', kind: 'cat', cat: 'plisse' },
  { id: 'blinds', title: 'Жалюзи', kind: 'cat', cat: 'blinds' },
  { id: 'uni2dn', title: 'Uni2 ДН', kind: 'cat', cat: 'uni2dn' },
  { id: 'role', title: 'Uni2 Свободные', kind: 'cat', cat: 'role' },
  { id: 'blindsAll', title: 'Жалюзи ALL', kind: 'cat', cat: 'blindsAll' },
  { id: 'screen', title: 'СКРИН', kind: 'cat', cat: 'screen' },
  { id: 'masks', title: 'Маскитки', kind: 'cat', cat: 'masks' },
  { id: 'cafe', title: 'Кафе', kind: 'cat', cat: 'cafe' },
  { id: 'free', title: 'Свободная форма', kind: 'cat', cat: 'free' }
];

// Расчётные формулы, перенесённые из Andrei.xlsx.

const N = (v) => {
  if (typeof v === 'number') return Number.isFinite(v) ? v : 0;
  const s = String(v == null ? '' : v).replace(/\s+/g, '').replace(',', '.');
  const n = parseFloat(s);
  return Number.isFinite(n) ? n : 0;
};
const has = (v) => v !== '' && v != null && Number.isFinite(parseFloat(String(v).replace(',', '.')));
const filled = (v) => v !== '' && v != null && String(v).trim() !== '' && Number.isFinite(parseFloat(String(v).replace(',', '.')));
const nonEmpty = (v) => v !== '' && v != null && String(v).trim() !== '';
const pos = (v) => filled(v) && N(v) > 0;
const zeroResult = (title) => ({ base: 0, acc: 0, total: 0, primary: { title: title || '', rows: [], total: 0 }, accessory: null });

function tariffBracketPrice(t, size) {
  const map = { '6см': 'bracket6', '10см': 'bracket10', '15см': 'bracket15', '20см': 'bracket20' };
  const key = map[size];
  return key ? N(t.romanAcc[key]) : 0;
}

// ---------- Римские шторы ----------
function calcRoman(v, t) {
  const c = t.roman;
  if (!(pos(v.width) && pos(v.height) && filled(v.fabricPrice) && pos(v.qty) && pos(v.rate))) return zeroResult('Римская штора');
  const width = N(v.width), height = N(v.height), fabricPrice = N(v.fabricPrice);
  const qty = N(v.qty), rate = N(v.rate);
  const area = width * height / 10000;

  const install = rate * c.install;
  const assembly = rate * c.assembly;
  const cornice = Math.max(width / 100 * c.cornicePerM * rate, c.cornicePerM * rate);
  const fabricMeters = (width / 100 < 1) ? 1 : (width + c.hemCm) / 100;
  const fabric = fabricMeters * fabricPrice * rate;
  const sewing = Math.max(area * c.sewingPerM2 * rate, c.sewingPerM2 * rate);
  const cuffRaw = area * c.cuffPerM2 * rate;
  const cuff = v.sewType === 'Кулиска' ? cuffRaw : 0;

  const perUnit = install + assembly + cornice + fabric + sewing + cuff;
  const base = perUnit * qty;

  const primary = {
    title: 'Римская штора',
    rows: [
      { label: 'Монтаж одного изделия', value: install },
      { label: 'Сборка одного изделия', value: assembly },
      { label: 'Стоимость карниза', value: cornice },
      { label: 'Стоимость ткани', value: fabric, note: (width / 100 < 1 ? '1 м' : fabricMeters.toFixed(2) + ' м') + ' × ' + fabricPrice + ' у.е. × курс' },
      { label: 'Стоимость пошива', value: sewing, note: 'не менее 1 м²' },
      { label: 'Стоимость кулиски', value: cuff },
      { label: 'Итого за 1 шт.', value: perUnit, strong: true },
      { label: 'Количество', value: qty, display: 'number' },
      { label: 'Итого за изделия', value: base, strong: true }
    ],
    total: base
  };

  let accessory = null;
  let acc = 0;
  if (v.accEnabled) {
    const bracket = tariffBracketPrice(t, v.bracketSize) * N(v.bracketCount) * rate;
    const combined = v.combined ? base * N(t.romanAcc.combinedMarkup) : 0;
    // Excel: цепь считается с двойным метражом — (E × A2(=4) × 2) × курс.
    const chain = N(t.romanAcc.chromeChainPerM) * 2 * N(v.chainChromeM) * rate;
    const weight = N(t.romanAcc.weight) * N(v.weightCount) * rate;
    const tape = N(v.tapeMeters) * N(v.tapePrice) * rate;
    const decor = N(t.romanAcc.decorEnd) * N(v.decorEndsCount) * rate;
    acc = bracket + combined + chain + weight + tape + decor;
    accessory = {
      title: 'Аксессуары для римской шторы',
      rows: [
        { label: 'Цветной кронштейн с крышкой', value: bracket },
        { label: 'Комбинированная ткань (+' + Math.round(N(t.romanAcc.combinedMarkup) * 100) + ' %)', value: combined },
        { label: 'Цепь хром', value: chain, note: N(v.chainChromeM) > 0 ? (N(v.chainChromeM) + ' м × ' + N(t.romanAcc.chromeChainPerM) + ' у.е. × 2 × курс') : '' },
        { label: 'Цветной утяжелитель на цепь', value: weight },
        { label: 'Декоративная тесьма', value: tape },
        { label: 'Декоративный торец', value: decor },
        { label: 'Итого аксессуары', value: acc, strong: true }
      ],
      total: acc
    };
  }

  return { base, acc, total: base + acc, primary, accessory };
}

// ---------- Шторы (гардины и портьеры) ----------
function calcCurtains(v, t, fixBugs) {
  const c = t.curtain;
  if (!(nonEmpty(v.type) && pos(v.width) && pos(v.height) && pos(v.k) && filled(v.fabricPrice) && pos(v.qty) && pos(v.rate))) return zeroResult('Штора');
  const width = N(v.width), height = N(v.height), k = N(v.k), fabricPrice = N(v.fabricPrice);
  const qty = N(v.qty), rate = N(v.rate);
  const lining = v.lining === 'Подкладка Блэкаут';
  const naveska = !!v.naveska;

  const totalWidth = v.type === 'Гардина' ? width * k + 10 : (v.type === 'Портьера' ? width * k + 25 : 0);
  const meters = totalWidth / 100;

  const fabric = meters * fabricPrice * rate;
  const tape = meters * c.tapePerM * rate;
  const sewUpTo2 = 2 * c.sewUpTo2m * rate;
  const sewOver2 = (meters > 2 ? (meters - 2) * c.sewOver2m : 0) * rate;
  const liningFabric = lining ? meters * c.liningFabricPerM2 * rate : 0;
  const liningSewUpTo2 = lining ? 2 * c.liningSewUpTo2m * rate : 0;
  const liningSewOver2 = lining ? (meters > 2 ? (meters - 2) * c.liningSewOver2m * rate : 0) : 0;

  let fold = 0;
  if (v.fold === 'Бантовая') fold = meters * c.foldBantPerM * rate;
  else if (v.fold === 'Ручная') fold = meters * c.foldManualPerM * rate;
  else if (v.fold === 'Карандаш') fold = meters * c.foldPencilPerM * rate;

  const naveskaCost = naveska
    ? (sewUpTo2 + sewOver2 + liningSewUpTo2 + liningSewOver2) / 2 * (height > c.overheadHeight ? c.overheadFactor : 1)
    : 0;

  const unitSumAll = fabric + naveskaCost + fold + tape + sewUpTo2 + sewOver2 + liningFabric + liningSewUpTo2 + liningSewOver2;
  // В исходной таблице в строках «Портьера» итоговая формула =СУММ(M:R) не включала
  // стоимость ткани и пошива подкладки (столбцы S:U). В режиме «как в Excel» повторяем это.
  const excludeLining = !fixBugs && v.type === 'Портьера' && lining;
  const unitSum = excludeLining ? unitSumAll - liningFabric - liningSewUpTo2 - liningSewOver2 : unitSumAll;
  const base = unitSum * qty + c.fixedFee;

  const primary = {
    title: 'Штора',
    rows: [
      { label: 'Итого ширина', value: totalWidth, display: 'number', note: 'см' + (v.type === 'Гардина' ? ' (ширина × коэффициент + 10 см)' : ' (ширина × коэффициент + 25 см)') },
      { label: 'Стоимость ткани', value: fabric },
      { label: 'Навеска', value: naveskaCost, note: naveska ? (height > c.overheadHeight ? 'коэффициент ' + c.overheadFactor : '') : 'выключена' },
      { label: 'Стоимость складки', value: fold },
      { label: 'Стоимость ленты', value: tape },
      { label: 'Пошив до 2 м.п.', value: sewUpTo2 },
      { label: 'Пошив свыше 2 м.п.', value: sewOver2 },
      { label: 'Подкладка Блэкаут', value: liningFabric },
      { label: 'Пошив подкладки до 2 м.п.', value: liningSewUpTo2 },
      { label: 'Пошив подкладки свыше 2 м.п.', value: liningSewOver2 },
      { label: 'Стоимость за 1 шт. (без надбавки)', value: unitSum, strong: true, note: excludeLining ? 'как в Excel: подкладка не входит в итог портьеры' : '' },
      { label: 'Количество', value: qty, display: 'number' },
      { label: 'Фиксированная надбавка', value: c.fixedFee },
      { label: 'Итого за изделия', value: base, strong: true }
    ],
    total: base
  };

  let accessory = null;
  let acc = 0;
  if (v.accEnabled) {
    const accC = t.curtain;
    let cornice = 0;
    const cornicePrice = v.corniceType === 'Д 2' ? accC.corniceD2 : v.corniceType === 'Д 6' ? accC.corniceD6 : v.corniceType === 'Электро' ? accC.corniceElectro : 0;
    if (cornicePrice) cornice = cornicePrice * (N(v.corniceCm) / 100 * rate);
    let electro = 0;
    if (v.electro === '220') electro = accC.electro220 * rate;
    else if (v.electro === '220+выключатель') electro = accC.electroSwitch * rate;
    else if (v.electro === 'АКБ') electro = accC.electroBattery * rate;
    let install = 0;
    if (v.installType === 'Стандарт') install = accC.installStandard * rate;
    else if (v.installType === 'Сложный') install = accC.installComplex * rate;
    const remote = v.remote ? accC.remote * rate : 0;
    const roundings = N(v.roundings) * accC.rounding * rate;
    const bracket = tariffBracketPrice(t, v.bracketSize) * N(v.bracketCount) * rate;
    acc = cornice + electro + install + remote + roundings + bracket;
    accessory = {
      title: 'Аксессуары для штор',
      rows: [
        { label: 'Карниз', value: cornice, note: v.corniceType ? v.corniceType + ', ' + N(v.corniceCm) + ' см' : '' },
        { label: 'Электропривод', value: electro },
        { label: 'Монтаж', value: install },
        { label: 'Пульт', value: remote },
        { label: 'Закругления', value: roundings },
        { label: 'Цветной кронштейн с крышкой', value: bracket },
        { label: 'Итого аксессуары', value: acc, strong: true }
      ],
      total: acc
    };
  }

  return { base, acc, total: base + acc, primary, accessory };
}

// ---------- Рулонные Uni2 ----------
function calcUni2(v, t, fixBugs) {
  const c = t.uni2;
  if (!(pos(v.width) && filled(v.category) && pos(v.qty) && pos(v.rate))) return zeroResult('Рулонная штора Uni2');
  const wi = LOOKUP.uni2.widths.indexOf(N(v.width));
  const cat = Math.round(N(v.category));
  const baseUE = (wi >= 0 && cat >= 0 && cat < 6) ? LOOKUP.uni2.values[wi][cat] : 0;
  const rate = N(v.rate), qty = N(v.qty);
  const height = N(v.height);

  // Excel: J = IFS(D="190", I×1,1−I … D="260", I×1,8−I; для прочих непустых — как 260; пусто — 0).
  const heightInTable = height >= 190 && height <= 260 && height % 10 === 0;
  const heightUE = height ? (heightInTable ? baseUE * (height - 180) / 100 : baseUE * 0.8) : 0;
  // Excel: K = IF(E="Да", 45, 0), а итог M = SUM(I:L)*G*H — пружина тоже умножается на курс.
  const springUE = v.spring ? c.springFee : 0;
  // Excel: L = (I+J)*1,2 - I. При исправлении — просто +20 % к базе с надбавкой за высоту.
  const colorUE = v.colorFurniture
    ? (fixBugs ? (baseUE + heightUE) * 0.2 : (baseUE + heightUE) * 1.2 - baseUE)
    : 0;

  const parts = [
    { label: 'Ширина + категория', value: baseUE * rate },
    { label: 'Высота свыше 180 см', value: heightUE * rate, note: height > 180 ? '+' + (heightInTable ? (height - 180) : 80) + ' %' : '' },
    { label: 'Пружинный механизм', value: springUE * rate, note: springUE ? (springUE + ' у.е. × курс') : '' },
    { label: 'Цветная фурнитура (+20 %)', value: colorUE * rate, note: (!fixBugs && v.colorFurniture && heightUE > 0) ? 'формула Excel: (база + высота) × 1,2 − база' : '' }
  ];
  const perUnit = parts.reduce((s, r) => s + r.value, 0);
  const base = perUnit * qty;
  return {
    base, acc: 0, total: base,
    primary: {
      title: 'Рулонная штора Uni2',
      rows: [
        ...parts,
        { label: 'Итого за 1 шт.', value: perUnit, strong: true },
        { label: 'Количество', value: qty, display: 'number' },
        { label: 'Итого за изделия', value: base, strong: true }
      ],
      total: base
    },
    accessory: null
  };
}

// ---------- Uni2 Свободные (лист «Роль») ----------
function calcRole(v, t, fixBugs) {
  if (!(pos(v.width) && filled(v.category) && pos(v.qty) && pos(v.rate))) return zeroResult('Роль');
  const c = t.role || {};
  const wi = LOOKUP.role.widths.indexOf(N(v.width));
  const cat = Math.round(N(v.category));
  const baseUE = (wi >= 0 && cat >= 0 && cat < 6) ? LOOKUP.role.values[wi][cat] : 0;
  const rate = N(v.rate), qty = N(v.qty);
  const width = N(v.width), height = N(v.height);

  const heightUE = height > 180 ? baseUE * (height - 180) / 100 : 0;
  const colorUE = v.colorFurniture ? (baseUE + heightUE) * 0.1 : 0;
  const chainUE = v.chainMetal ? 4 * 2 * N(v.chainMeters) : 0;

  // Надбавка за нестандартный вал (лист «Роль», столбец O)
  const valve = N(v.valve);
  let valveMarkup = 0;
  let valveNonstandard = false;
  if (valve) {
    const standard =
      (valve === 19 && width >= 30 && width <= 120) ||
      (valve === 25 && width >= 130 && width <= 180) ||
      (valve === 32 && width >= 190 && width <= 220) ||
      (valve === 45 && width >= 230 && width <= 300);
    valveNonstandard = !standard;
    if (valveNonstandard) {
      if (width <= 110) {
        if (valve === 25) valveMarkup = 0.2;
        else if (valve === 32) valveMarkup = 0.4;
        else if (valve === 45) valveMarkup = 0.75;
      } else if (width > 110 && width <= 170) {
        if (valve === 32) valveMarkup = 0.15;
        else if (valve === 45) valveMarkup = 0.4;
      } else if (width >= 180 && width <= 220) {
        if (valve === 45) valveMarkup = 0.22;
      }
    }
  }
  // Excel: при нестандартном вале O = K*(1+надбавка) — базовая стоимость учитывается повторно.
  const valveUE = valveNonstandard ? (fixBugs ? baseUE * valveMarkup : baseUE * (1 + valveMarkup)) : 0;

  const parts = [
    { label: 'Ширина + категория', value: baseUE * rate },
    { label: 'Высота свыше 180 см', value: heightUE * rate, note: height > 180 ? '+' + (height - 180) + ' %' : '' },
    { label: 'Цветная фурнитура (+10 %)', value: colorUE * rate },
    { label: 'Цепь', value: chainUE * rate, note: v.chainMetal ? (N(v.chainMeters) + ' м × 4 у.е. × 2') : '' },
    { label: 'Вал (надбавка)', value: valveUE * rate, note: valveNonstandard ? ((valveMarkup ? '+' + Math.round(valveMarkup * 100) + ' % к базовой стоимости' : 'надбавка 0 %') + (!fixBugs ? ' (формула Excel: K × (1 + надбавка))' : '')) : (valve ? 'стандартный, без надбавки' : '') }
  ];
  const perUnit = parts.reduce((s, r) => s + r.value, 0);
  const base = perUnit * qty;
  return {
    base, acc: 0, total: base,
    primary: {
      title: 'Рулонная штора Uni2 Свободные',
      rows: [
        ...parts,
        { label: 'Итого за 1 шт.', value: perUnit, strong: true },
        { label: 'Количество', value: qty, display: 'number' },
        { label: 'Итого за изделия', value: base, strong: true }
      ],
      total: base
    },
    accessory: null
  };
}

// ---------- Uni2 ДН ----------
function calcUni2DN(v, t) {
  if (!(pos(v.width) && nonEmpty(v.cat) && pos(v.qty) && pos(v.rate))) return zeroResult('Рулонная штора Uni2 ДН');
  const wi = LOOKUP.dn.widths.indexOf(N(v.width));
  const ci = LOOKUP.dn.labels.indexOf(String(v.cat));
  const baseUE = (wi >= 0 && ci >= 0) ? LOOKUP.dn.values[wi][ci] : 0;
  const rate = N(v.rate), qty = N(v.qty);
  const colorUE = v.colorFurniture ? baseUE * 0.2 : 0;
  const parts = [
    { label: 'Ширина + категория-высота', value: baseUE * rate },
    { label: 'Цветная фурнитура (+20 %)', value: colorUE * rate }
  ];
  const perUnit = parts.reduce((s, r) => s + r.value, 0);
  const base = perUnit * qty;
  return {
    base, acc: 0, total: base,
    primary: {
      title: 'Рулонная штора Uni2 ДН',
      rows: [
        ...parts,
        { label: 'Итого за 1 шт.', value: perUnit, strong: true },
        { label: 'Количество', value: qty, display: 'number' },
        { label: 'Итого за изделия', value: base, strong: true }
      ],
      total: base
    },
    accessory: null
  };
}

// ---------- СКРИН ----------
function calcScreen(v, t) {
  if (!(pos(v.width) && pos(v.height) && pos(v.qty) && pos(v.rate))) return zeroResult('Рулонная штора СКРИН');
  const hi = LOOKUP.screen.heights.indexOf(N(v.height));
  const wi = LOOKUP.screen.widths.indexOf(N(v.width));
  const baseUE = (hi >= 0 && wi >= 0) ? LOOKUP.screen.values[hi][wi] : 0;
  const rate = N(v.rate), qty = N(v.qty);
  const chainUE = v.chainMetal ? 4 * 2 * N(v.chainMeters) : 0;
  const colorUE = v.colorFurniture ? baseUE * 0.1 : 0;
  const parts = [
    { label: 'Ширина + высота (таблица)', value: baseUE * rate },
    { label: 'Цепь', value: chainUE * rate, note: v.chainMetal ? (N(v.chainMeters) + ' м × 4 у.е. × 2') : '' },
    { label: 'Цветная фурнитура (+10 %)', value: colorUE * rate }
  ];
  const perUnit = parts.reduce((s, r) => s + r.value, 0);
  const base = perUnit * qty;
  return {
    base, acc: 0, total: base,
    primary: {
      title: 'Рулонная штора СКРИН',
      rows: [
        ...parts,
        { label: 'Итого за 1 шт.', value: perUnit, strong: true },
        { label: 'Количество', value: qty, display: 'number' },
        { label: 'Итого за изделия', value: base, strong: true }
      ],
      total: base
    },
    accessory: null
  };
}

// ---------- Плиссе ----------
function calcPlisse(v, t) {
  if (!(pos(v.width) && pos(v.height) && pos(v.qty) && pos(v.rate) && pos(v.pricePerM2))) return zeroResult('Плиссе');
  const width = N(v.width), height = N(v.height), qty = N(v.qty), rate = N(v.rate), pricePerM2 = N(v.pricePerM2);
  const area = width * height / 10000;
  const priceRub = pricePerM2 * rate;
  const areaCost = Math.max(area * priceRub, priceRub);
  const base = areaCost * qty;
  return {
    base, acc: 0, total: base,
    primary: {
      title: 'Плиссе',
      rows: [
        { label: 'Квадратура', value: area, display: 'number', note: 'м²' },
        { label: 'Цена в руб. за 1 м²', value: priceRub },
        { label: 'Стоимость за 1 шт. (не менее 1 м²)', value: areaCost, strong: true },
        { label: 'Количество', value: qty, display: 'number' },
        { label: 'Итого за изделия', value: base, strong: true }
      ],
      total: base
    },
    accessory: null
  };
}

// ---------- Жалюзи ----------
function blindsPriceUE(lamella) {
  // Excel: IFS(D="50мм",130, 0,150, D="",0, 0,0, D="25мм",150, 0,130)
  if (!nonEmpty(lamella)) return 0;
  return lamella === '25мм' ? 150 : 130;
}
function blindsUnitPrice(area, priceRub, mountCost, fixBugs) {
  if (fixBugs) return Math.max(area, 1) * priceRub + mountCost;
  // Excel: =ЕСЛИ(площадь*цена < цена; цена; (площадь*цена + крепление) + крепление)
  return (area * priceRub < priceRub) ? priceRub : (area * priceRub + mountCost) + mountCost;
}
function calcBlinds(v, t, fixBugs) {
  if (!(pos(v.width) && pos(v.height) && nonEmpty(v.lamella) && pos(v.qty) && pos(v.rate))) return zeroResult('Жалюзи');
  const width = N(v.width), height = N(v.height), qty = N(v.qty), rate = N(v.rate);
  const area = width * height / 10000;
  const priceUE = blindsPriceUE(v.lamella);
  const priceRub = priceUE * rate;
  const mountCost = v.mount === 'Тесьма' ? N(t.blinds.tapeMount) * rate * area : 0;
  const perUnit = blindsUnitPrice(area, priceRub, mountCost, fixBugs);
  const base = perUnit * qty;
  return {
    base, acc: 0, total: base,
    primary: {
      title: 'Жалюзи',
      rows: [
        { label: 'Квадратура', value: area, display: 'number', note: 'м²' },
        { label: 'Цена за 1 м² (' + (v.lamella || '—') + ')', value: priceRub },
        { label: 'Крепление на тесьме', value: mountCost, note: (!fixBugs && mountCost > 0) ? 'в формуле Excel при площади ≥ 1 м² учитывается дважды' : '' },
        { label: 'Итого за 1 шт. (не менее 1 м²)', value: perUnit, strong: true },
        { label: 'Количество', value: qty, display: 'number' },
        { label: 'Итого за изделия', value: base, strong: true }
      ],
      total: base
    },
    accessory: null
  };
}

// ---------- Жалюзи ALL ----------
function blindsAllPriceUE(manufacturer, material, lamella) {
  // Excel «Жалюзи ALL», столбец J (IFS по материалу и ламели):
  //   Дерево: 50мм/25мм/прочее → 150, пусто → 0
  //   Бамбук: Neofusion 50мм → 130, иначе → 150; прочие 50мм → 140, 25мм → 160, иначе → 140
  //   Пластик/Павлония: 50мм → 130, иначе → 150
  //   Алюминий: 50мм/25мм → 75, иначе → 0
  if (!nonEmpty(manufacturer) || !nonEmpty(material) || !nonEmpty(lamella)) return 0;
  if (material === 'Дерево') return 150;
  if (material === 'Бамбук') {
    if (manufacturer === 'Neofusion') return lamella === '50мм' ? 130 : 150;
    return lamella === '25мм' ? 160 : 140;
  }
  if (material === 'Пластик' || material === 'Павлония') return lamella === '50мм' ? 130 : 150;
  if (material === 'Алюминий') return (lamella === '50мм' || lamella === '25мм') ? 75 : 0;
  return 0;
}
function calcBlindsAll(v, t, fixBugs) {
  if (!(nonEmpty(v.manufacturer) && nonEmpty(v.material) && pos(v.width) && pos(v.height) && nonEmpty(v.lamella) && pos(v.qty) && pos(v.rate))) return zeroResult('Жалюзи ALL');
  const width = N(v.width), height = N(v.height), qty = N(v.qty), rate = N(v.rate);
  const area = width * height / 10000;
  const priceUE = blindsAllPriceUE(v.manufacturer, v.material, v.lamella);
  const priceRub = priceUE * rate;
  const mountCost = v.mount === 'Тесьма' ? N(t.blinds.tapeMount) * rate * area : 0;
  const perUnit = blindsUnitPrice(area, priceRub, mountCost, fixBugs);
  const base = perUnit * qty;
  return {
    base, acc: 0, total: base,
    primary: {
      title: 'Жалюзи ALL',
      rows: [
        { label: 'Квадратура', value: area, display: 'number', note: 'м²' },
        { label: 'Цена за 1 м² (' + (v.material || '—') + ', ' + (v.lamella || '—') + ')', value: priceRub },
        { label: 'Крепление на тесьме', value: mountCost, note: (!fixBugs && mountCost > 0) ? 'в формуле Excel при площади ≥ 1 м² учитывается дважды' : '' },
        { label: 'Итого за 1 шт. (не менее 1 м²)', value: perUnit, strong: true },
        { label: 'Количество', value: qty, display: 'number' },
        { label: 'Итого за изделия', value: base, strong: true }
      ],
      total: base
    },
    accessory: null
  };
}

// ---------- Маскитки / плиссе ----------
function masksPrice(area, product, color) {
  if (product === 'Москит внутренние' || product === 'Москит наружные') return 37.5;
  if (!nonEmpty(product)) return 0;
  const table = {
    'Белый': [120, 180, 240, 120],
    'Коричневый': [130, 190, 260, 130],
    'Антрацит': [140, 200, 280, 140]
  };
  const row = table[color] || null;
  if (!row) return 0;
  const idx = area <= 1 ? 0 : area <= 1.5 ? 1 : area <= 2 ? 2 : 3;
  return row[idx];
}
function calcMasks(v, t) {
  if (!(nonEmpty(v.product) && pos(v.width) && pos(v.height) && pos(v.qty))) return zeroResult('Маскитка');
  const width = N(v.width), height = N(v.height), qty = N(v.qty);
  const area = width * height / 10000;
  let price = masksPrice(area, v.product, v.color);
  const heightFactor = height > 240 ? 1.15 : 1;
  const doubleFactor = v.product === 'Плиссе двойные' ? 1.15 : 1;
  price = price * heightFactor * doubleFactor;
  const perUnit = price * Math.max(area, 1) * 2;
  const base = perUnit * qty;
  return {
    base, acc: 0, total: base,
    primary: {
      title: v.product || 'Маскитка',
      rows: [
        { label: 'Квадратура', value: area, display: 'number', note: 'м²' },
        { label: 'Цена за 1 м² с коэффициентами', value: price },
        { label: 'Стоимость за 1 шт. (× 2)', value: perUnit, strong: true },
        { label: 'Количество', value: qty, display: 'number' },
        { label: 'Итого за изделия', value: base, strong: true }
      ],
      total: base
    },
    accessory: null
  };
}

// ---------- Кафе ----------
function calcCafe(v, t) {
  if (!(pos(v.width) && pos(v.height) && filled(v.fabricPrice) && pos(v.qty) && pos(v.rate))) return zeroResult('Штора кафе');
  const c = t.roman;
  const width = N(v.width), height = N(v.height), fabricPrice = N(v.fabricPrice);
  const qty = N(v.qty), rate = N(v.rate);
  const area = width * height / 10000;
  const install = rate * c.install;
  const assembly = rate * c.assembly;
  const cornice = Math.max(width / 100 * c.cornicePerM * rate, c.cornicePerM * rate);
  const fabricMeters = (width / 100 < 1) ? 1 : (width + c.hemCm) / 100;
  const fabric = fabricMeters * fabricPrice * rate;
  const sewing = Math.max(area * c.sewingPerM2 * rate, c.sewingPerM2 * rate);
  const perUnit = install + assembly + cornice + fabric + sewing;
  const base = perUnit * qty;
  return {
    base, acc: 0, total: base,
    primary: {
      title: 'Штора кафе',
      rows: [
        { label: 'Монтаж одного изделия', value: install },
        { label: 'Сборка одного изделия', value: assembly },
        { label: 'Стоимость карниза', value: cornice },
        { label: 'Стоимость ткани', value: fabric, note: (width / 100 < 1 ? '1 м' : fabricMeters.toFixed(2) + ' м') + ' × ' + fabricPrice + ' у.е. × курс' },
        { label: 'Стоимость пошива', value: sewing, note: 'не менее 1 м²' },
        { label: 'Итого за 1 шт.', value: perUnit, strong: true },
        { label: 'Количество', value: qty, display: 'number' },
        { label: 'Итого за изделия', value: base, strong: true }
      ],
      total: base
    },
    accessory: null
  };
}

// ---------- Свободная форма ----------
// Любое изделие или услуга: сумма договора (или цена × количество). Себестоимость — необязательное поле.
function calcFree(v) {
  const qty = N(v.qty);
  const amountRaw = String(v.amount == null ? '' : v.amount).trim();
  const costRaw = String(v.cost == null ? '' : v.cost).trim();
  const amount = (amountRaw !== '' && N(v.amount) > 0) ? N(v.amount) : N(v.price) * qty;
  const title = String(v.product || '').trim() || 'Свободная форма';
  if (!(qty > 0) || !(amount > 0)) return zeroResult(title);
  const unitPrice = amount / qty;
  const rows = [
    { label: 'Цена за единицу', value: unitPrice },
    { label: 'Количество', value: qty, display: 'number' },
    { label: 'Сумма договора', value: amount, strong: true }
  ];
  if (costRaw !== '') {
    const cost = N(v.cost);
    rows.push({ label: 'Себестоимость', value: cost });
    rows.push({ label: 'Доход (сумма − себестоимость)', value: amount - cost });
  }
  return {
    base: amount, acc: 0, total: amount,
    primary: { title: title, rows: rows, total: amount },
    accessory: null
  };
}

function calcItem(item, t, fixBugs) {
  const v = item.inputs || {};
  switch (item.cat) {
    case 'roman': return calcRoman(v, t);
    case 'curtains': return calcCurtains(v, t, fixBugs);
    case 'uni2': return calcUni2(v, t, fixBugs);
    case 'role': return calcRole(v, t, fixBugs);
    case 'uni2dn': return calcUni2DN(v, t);
    case 'screen': return calcScreen(v, t);
    case 'plisse': return calcPlisse(v, t);
    case 'blinds': return calcBlinds(v, t, fixBugs);
    case 'blindsAll': return calcBlindsAll(v, t, fixBugs);
    case 'masks': return calcMasks(v, t);
    case 'cafe': return calcCafe(v, t);
    case 'free': return calcFree(v);
    default: return { base: 0, acc: 0, total: 0, primary: { title: '', rows: [], total: 0 }, accessory: null };
  }
}

// ---------- Проверка обязательных полей ----------
function validateItem(item) {
  const cat = CATEGORIES[item.cat];
  if (!cat) return 'Неизвестная категория';
  const v = item.inputs || {};
  for (const key of (cat.required || [])) {
    const f = cat.fields.find(x => x.key === key);
    const label = f ? f.label : key;
    const raw = v[key];
    if (raw === '' || raw == null) return 'Заполните поле «' + label + '»';
    const n = N(raw);
    if (key === 'fabricPrice') { if (n < 0) return 'Поле «' + label + '» не может быть отрицательным'; continue; }
    // Нечисловые значения списков (например, категория-высота «0К160») проверяем только на заполненность.
    if (f && f.type === 'select' && !/^[-+]?\d+([.,]\d+)?$/.test(String(raw).trim())) continue;
    // Текстовые поля (название изделия) и поля-комбо проверяем только на заполненность.
    if (f && (f.type === 'text' || f.type === 'combo')) continue;
    if (n <= 0) return 'Поле «' + label + '» должно быть больше нуля';
  }
  for (const f of cat.fields) {
    if (f.type === 'number' && typeof f.min === 'number' && (!f.show || f.show(v))) {
      const n = N(v[f.key]);
      if (n < f.min) return 'Поле «' + f.label + '» не может быть меньше ' + f.min;
    }
  }
  if (typeof cat.validate === 'function') return cat.validate(v);
  return null;
}

// ---------- Сводная смета ----------
function computeSummary(items, tariffs, discounts, fixBugs) {
  const groups = {};
  for (const row of SUMMARY_ROWS) groups[row.id] = 0;
  for (const item of items) {
    const res = calcItem(item, tariffs, fixBugs);
    if (item.cat === 'roman') {
      groups.roman += res.base;
      groups.romanAcc += res.acc;
    } else if (CATEGORIES[item.cat]) {
      groups[item.cat] += res.total;
    }
  }
  groups.romanSet = groups.roman + groups.romanAcc;

  const rows = [];
  let totalRaw = 0, totalDisc = 0, totalDiscountAmount = 0;
  for (const def of SUMMARY_ROWS) {
    let subtotal = groups[def.id] || 0;
    let hasItems = false;
    if (def.kind === 'roman') hasItems = items.some(i => i.cat === 'roman');
    else if (def.kind === 'romanAcc') hasItems = items.some(i => i.cat === 'roman') && subtotal > 0;
    else if (def.kind === 'derived') hasItems = items.some(i => i.cat === 'roman');
    else hasItems = items.some(i => i.cat === def.cat);
    if (def.kind === 'romanAcc' && !hasItems) continue;
    if (!hasItems) continue;

    if (def.kind === 'derived') {
      const dRoman = groups.roman * (1 - (N(discounts.roman) / 100));
      const dAcc = groups.romanAcc * (1 - (N(discounts.romanAcc) / 100));
      rows.push({ id: def.id, title: def.title, subtotal, discount: null, discounted: dRoman + dAcc, derived: true });
      continue;
    }
    const disc = discounts && discounts[def.id] != null ? discounts[def.id] : '';
    const discN = N(disc);
    const discounted = subtotal * (1 - discN / 100);
    rows.push({ id: def.id, title: def.title, subtotal, discount: disc, discounted, kind: def.kind });
    totalRaw += subtotal;
    totalDisc += discounted;
    totalDiscountAmount += subtotal - discounted;
  }
  return { rows, totalRaw, totalDisc, totalDiscountAmount, groups };
}

function itemDisplayName(item) {
  const v = item.inputs || {};
  switch (item.cat) {
    case 'roman': return 'Римская штора ' + N(v.width) + '×' + N(v.height) + ' см';
    case 'curtains': return (v.type || 'Штора') + ' ' + N(v.width) + '×' + N(v.height) + ' см';
    case 'uni2': return 'Uni2 ' + N(v.width) + ' см, кат. ' + N(v.category) + (N(v.height) ? ', h ' + N(v.height) : '');
    case 'role': return 'Uni2 Свободные ' + N(v.width) + ' см, кат. ' + N(v.category) + (N(v.height) ? ', h ' + N(v.height) : '');
    case 'uni2dn': return 'Uni2 ДН ' + N(v.width) + ' см, ' + String(v.cat || '').replace('К', 'К ');
    case 'screen': return 'СКРИН ' + N(v.width) + '×' + N(v.height) + ' см';
    case 'plisse': return 'Плиссе ' + N(v.width) + '×' + N(v.height) + ' см';
    case 'blinds': return 'Жалюзи ' + N(v.width) + '×' + N(v.height) + ' см, ' + (v.lamella || '');
    case 'blindsAll': return 'Жалюзи ALL ' + (v.material || '') + ' ' + N(v.width) + '×' + N(v.height) + ' см';
    case 'masks': return (v.product || 'Маскитка') + ' ' + N(v.width) + '×' + N(v.height) + ' см';
    case 'cafe': return 'Кафе ' + N(v.width) + '×' + N(v.height) + ' см';
    case 'free': {
      const nm = String(v.product || '').trim() || 'Свободная форма';
      const q = N(v.qty);
      return nm + (q > 0 ? ' ' + q + ' ' + (String(v.unit || '').trim() || 'шт.') : '');
    }
    default: return CATEGORIES[item.cat] ? CATEGORIES[item.cat].title : 'Изделие';
  }
}

return { DEFAULT_TARIFFS, TARIFF_SCHEMA, CATEGORIES, SUMMARY_ROWS, LOOKUP, calcItem, computeSummary, validateItem, itemDisplayName };
})(),
  tatiana: (function () {
'use strict';
// Справочная таблица из книги Tatiana.xlsx и приложения AppSheet «Tatiana»
// (лист «Данные роль»: цены для ширин 190–300 см отличаются от версии Andrei).
const LOOKUP = {
  role: { widths: [30,35,40,45,50,55,60,65,70,75,80,85,90,95,100,110,120,130,140,150,160,170,180,190,200,210,220,230,240,250,260,270,280,290,300], values: [
    [19.42,23.3,29.12,34.96,44.66,51.36],
    [19.7,23.65,29.56,35.48,45.34,52.14],
    [20,24,30,36,46,52.91],
    [20.5,24.6,30.76,36.9,47.16,54.23],
    [21.1,25.3,31.5,37.8,48.3,55.54],
    [23.1,27.3,33.6,42,50.4,57.96],
    [25.2,29.4,35.7,46.2,52.5,60.38],
    [26.2,30.46,38.86,48.3,56.7,65.21],
    [26.36,31.08,42,50.5,60.9,70.04],
    [28.36,32.56,44.1,53.56,65.1,74.87],
    [29.4,33.6,46.2,56.7,69.3,79.7],
    [31.5,36.4,48.3,58.8,72.46,83.33],
    [33.6,35.7,50.4,60.9,75.6,86.94],
    [34.66,38.86,52.5,63,78.76,90.57],
    [35.7,42,54.6,65.1,81.9,94.19],
    [39.9,44.1,58.8,71.4,90.3,103.85],
    [42,46.2,63,77.7,98.7,113.51],
    [44.1,48.3,67.2,81.9,107.1,117.81],
    [48.3,59.85,71.4,88.2,113.4,124.74],
    [52.5,64.05,75.6,94.5,119.7,131.67],
    [56.7,68.25,79.8,100.8,128.1,140.91],
    [58.8,73.5,88.2,109.2,134.4,147.84],
    [65.1,78.75,92.4,113.4,138.6,152.46],
    [75.6,72,105,140.7,161.7,177.87],
    [77.7,79.8,111.3,151.2,176.4,194.05],
    [79.8,81.9,117.6,163.8,197.4,217.14],
    [81.9,84,123.9,165.9,207.9,228.69],
    [91.5,97.5,114,147,163.5,172.43],
    [94.5,102,120,154.5,171,180.3],
    [99,106.5,126,162,178.5,188.16],
    [103.5,111,130.5,168,186,196.05],
    [106.5,114,133.5,172.5,192,202.35],
    [110.4,118,139.5,180,199.5,210.33],
    [114,123,144,186,207,218.1],
    [118.5,127.5,153,198,220.5,232.28],
  ] }
};

// Справочники, тарифы и описание категорий.
// Цены и коэффициенты взяты из книги Tatiana.xlsx и приложения AppSheet «Tatiana»
// (листы «Данные римские», «Данные римские с аксесуарами», «Данные Шторы+аксессуары», «Данные жалюзи»).

const DEFAULT_TARIFFS = {
  roman: {
    cornicePerM: 45,    // цена карниза за 1 м.п.
    install: 15,        // монтаж 1 шт.
    assembly: 5,        // сборка 1 шт.
    sewingPerM2: 35,    // пошив за 1 м²
    hemCm: 20,          // подгиб ткани, см
    cuffPerM2: 3        // кулиска наружу за 1 м²
  },
  curtain: {
    sewUpTo2m: 10,
    sewOver2m: 6,
    liningSewUpTo2m: 10,
    liningSewOver2m: 6,
    tapePerM: 2,
    foldBantPerM: 15,
    foldManualPerM: 15,
    foldPencilPerM: 0,
    corniceD2: 30,
    corniceD2heavy: 35,
    corniceD6: 40,
    corniceElectro: 55,
    corniceColorFactor: 1.1, // цветной карниз: +10 %
    rounding: 10,
    electro220: 150,
    electroSwitch: 150,
    electroBattery: 250,
    installStandard: 20,
    installComplex: 30,
    remote: 30,
    overheadHeight: 289,
    overheadFactor: 1.5,
    fixedFee: 45,       // фиксированная надбавка к изделию, руб.
    liningFee: 20       // надбавка за подкладку к изделию, руб.
  },
  romanAcc: {
    chromeChainPerM: 4,
    combinedMarkup: 0.3, // +30 % к стоимости изделия
    decorEnd: 5,
    weight: 10,
    bracket6: 4,
    bracket10: 5,
    bracket15: 7,
    bracket20: 8
  },
  blinds: {
    tapeMount: 10        // крепление на тесьме, у.е. за м²
  }
};

const TARIFF_SCHEMA = [
  {
    id: 'roman',
    title: 'Римские шторы',
    hint: 'Лист «Данные римские»',
    fields: [
      ['cornicePerM', 'Карниз, за 1 м.п.', 'у.е.'],
      ['install', 'Монтаж, 1 шт.', 'у.е.'],
      ['assembly', 'Сборка, 1 шт.', 'у.е.'],
      ['sewingPerM2', 'Пошив, за 1 м²', 'у.е.'],
      ['hemCm', 'Подгиб ткани', 'см'],
      ['cuffPerM2', 'Кулиска наружу, за 1 м²', 'у.е.']
    ]
  },
  {
    id: 'curtain',
    title: 'Шторы и аксессуары',
    hint: 'Лист «Данные Шторы+аксессуары»',
    fields: [
      ['sewUpTo2m', 'Пошив до 2 м.п.', 'у.е.'],
      ['sewOver2m', 'Пошив свыше 2 м.п. (за м)', 'у.е.'],
      ['liningSewUpTo2m', 'Пошив подкладки до 2 м.п.', 'у.е.'],
      ['liningSewOver2m', 'Пошив подкладки свыше 2 м.п. (за м)', 'у.е.'],
      ['tapePerM', 'Лента, за 1 м', 'у.е.'],
      ['foldBantPerM', 'Складка бантовая, за 1 м', 'у.е.'],
      ['foldManualPerM', 'Складка ручная, за 1 м', 'у.е.'],
      ['foldPencilPerM', 'Складка карандаш, за 1 м', 'у.е.'],
      ['corniceD2', 'Карниз Д 2, за 1 м', 'у.е.'],
      ['corniceD2heavy', 'Карниз Д 2 усиленный, за 1 м', 'у.е.'],
      ['corniceD6', 'Карниз Д 6, за 1 м', 'у.е.'],
      ['corniceElectro', 'Электро карниз, за 1 м', 'у.е.'],
      ['corniceColorFactor', 'Цветной карниз, множитель (1,1 = +10 %)', 'множ.'],
      ['rounding', 'Закругление, 1 шт.', 'у.е.'],
      ['electro220', 'Электропривод 220 В', 'у.е.'],
      ['electroSwitch', 'Электропривод 220 В + выключатель', 'у.е.'],
      ['electroBattery', 'Электропривод АКБ', 'у.е.'],
      ['installStandard', 'Монтаж стандарт, за 1 м', 'у.е.'],
      ['installComplex', 'Монтаж сложный, за 1 м', 'у.е.'],
      ['remote', 'Пульт', 'у.е.'],
      ['overheadHeight', 'Высота для коэффициента навески', 'см'],
      ['overheadFactor', 'Коэффициент навески при высоте выше', 'множ.'],
      ['fixedFee', 'Фиксированная надбавка к изделию', 'руб.'],
      ['liningFee', 'Надбавка за подкладку к изделию', 'руб.']
    ]
  },
  {
    id: 'romanAcc',
    title: 'Аксессуары для римских штор',
    hint: 'Лист «Данные римские с аксесуарами» и цены кронштейнов',
    fields: [
      ['chromeChainPerM', 'Цепь хром, за 1 м (в формуле × 2)', 'у.е.'],
      ['combinedMarkup', 'Надбавка за комбинированную ткань (0,3 = 30 %)', 'доля'],
      ['decorEnd', 'Декоративный торец, 1 шт.', 'у.е.'],
      ['weight', 'Цветной утяжелитель, 1 шт.', 'у.е.'],
      ['bracket6', 'Кронштейн 6 см', 'у.е.'],
      ['bracket10', 'Кронштейн 10 см', 'у.е.'],
      ['bracket15', 'Кронштейн 15 см', 'у.е.'],
      ['bracket20', 'Кронштейн 20 см', 'у.е.']
    ]
  },
  {
    id: 'blinds',
    title: 'Жалюзи',
    hint: 'Лист «Данные жалюзи»',
    fields: [
      ['tapeMount', 'Крепление на тесьме, за 1 м²', 'у.е.']
    ]
  }
];

// ---------- вспомогательные конструкторы опций ----------
const optList = (arr) => arr.map(x => Array.isArray(x) ? { value: String(x[0]), label: String(x[1]) } : { value: String(x), label: String(x) });
const rangeNums = (from, to, step) => { const r = []; for (let x = from; x <= to; x += step) r.push(x); return r; };
const bracketOpts = (withNone) => {
  const base = [['6см', '6 см'], ['10см', '10 см'], ['15см', '15 см'], ['20см', '20 см']];
  return withNone ? [{ value: '', label: 'Нет' }, ...optList(base)] : optList(base);
};
const numberField = (key, label, unit, extra) => Object.assign({ key, label, unit, type: 'number' }, extra || {});
const selectField = (key, label, options, extra) => Object.assign({ key, label, options, type: 'select' }, extra || {});
const toggleField = (key, label, hint) => ({ key, label, type: 'toggle', hint });
const sectionField = (label, hint) => ({ type: 'section', label, hint });
const textField = (key, label, extra) => Object.assign({ key, label, type: 'text' }, extra || {});
const comboField = (key, label, suggestions, extra) => Object.assign({ key, label, type: 'combo', suggestions: suggestions || [] }, extra || {});
// Подсказки для «Свободной формы»: можно выбрать из списка или написать своё значение.
const FREE_PRODUCT_HINTS = ['Карниз', 'Ткань', 'Пошив штор', 'Монтаж', 'Римская штора', 'Рулонная штора', 'Жалюзи', 'Плиссе', 'Москитная сетка', 'Кровать', 'Диван', 'Шкаф', 'Комод', 'Стол', 'Стул', 'Зеркало', 'Полка', 'Люстра', 'Светильник', 'Ковёр', 'Подушка', 'Покрывало', 'Матрас', 'Изголовье', 'Обои', 'Услуга', 'Другое'];
const FREE_KINDS = ['Шторы и карнизы', 'Мягкая мебель', 'Корпусная мебель', 'Свет', 'Декор и текстиль', 'Сантехника', 'Электрика', 'Отделка', 'Услуга / работа', 'Другое'];
const FREE_UNITS = ['шт.', 'компл.', 'м', 'м.п.', 'м²', 'услуга', 'упак.'];
const FREE_MATERIALS = ['Лён', 'Хлопок', 'Блэкаут', 'Полиэстер', 'Велюр', 'Шенилл', 'Жаккард', 'Бархат', 'Рогожка', 'Дерево', 'МДФ', 'Массив', 'Металл', 'Стекло', 'Пластик', 'Алюминий', 'Кожа', 'Эко-кожа', 'Поролон', 'Другое'];
const FREE_COLORS = ['Белый', 'Бежевый', 'Серый', 'Графит', 'Антрацит', 'Чёрный', 'Коричневый', 'Венге', 'Дуб', 'Орех', 'Золото', 'Серебро', 'Хром', 'Синий', 'Зелёный', 'Терракотовый', 'Бордовый', 'Розовый', 'Другое'];
const FREE_MAKERS = ['Свой цех', 'AMIGO', 'Neofusion', 'Поставщик', 'Другое'];

// ---------- категории ----------
// У каждой категории: поля формы, значения по умолчанию, как называется изделие,
// и признак — участвует ли изделие в смете.
const CATEGORIES = {
  roman: {
    title: 'Римские шторы',
    subtitle: 'Карниз, ткань, пошив, кулиска',
    glyph: 'Р',
    color: '#256B5E',
    defaults: {
      width: '', height: '', sewType: '', fabricPrice: '', qty: '', rate: '',
      accEnabled: false, bracketSize: '', bracketCount: '', combined: false,
      chainChromeM: '', weightCount: '', tapeMeters: '', tapePrice: '', decorEndsCount: ''
    },
    fields: [
      sectionField('Изделие'),
      numberField('width', 'Ширина', 'см', { min: 1 }),
      numberField('height', 'Высота', 'см', { min: 1 }),
      selectField('sewType', 'Тип пошива', optList([['Лента', 'Лента'], ['Кулиска', 'Кулиска']])),
      numberField('fabricPrice', 'Цена ткани', 'у.е./м²', { min: 0 }),
      numberField('qty', 'Количество', 'шт.', { min: 1, step: 1 }),
      numberField('rate', 'Курс', 'руб.', { min: 0.01, hint: 'Курс пересчёта валюты прайса в рубли' }),
      sectionField('Аксессуары для римской шторы', 'Необязательный блок: цветной кронштейн, комбинированная ткань, цепь хром, утяжелитель, тесьма, декор торца. В смете учитывается отдельной строкой «Аксессуары для римских».'),
      toggleField('accEnabled', 'Добавить аксессуары', 'Если выключено — считается только сама римская штора'),
      selectField('bracketSize', 'Цветной кронштейн с крышкой', bracketOpts(false), { show: v => v.accEnabled, default: '' }),
      numberField('bracketCount', 'Кол-во кронштейнов', 'шт.', { min: 0, step: 1, show: v => v.accEnabled }),
      Object.assign(toggleField('combined', 'Комбинированная ткань', 'Надбавка 30 % к стоимости римской шторы. Начисляется при включённых аксессуарах'), { show: v => v.accEnabled }),
      numberField('chainChromeM', 'Цепь хром', 'м', { min: 0, hint: 'В формуле цепь считается с двойным метражом: метры × 4 × 2 × курс', show: v => v.accEnabled }),
      numberField('weightCount', 'Цветной утяжелитель на цепь', 'шт.', { min: 0, step: 1, show: v => v.accEnabled }),
      numberField('tapeMeters', 'Метраж декоративной тесьмы', 'м', { min: 0, show: v => v.accEnabled }),
      numberField('tapePrice', 'Цена декоративной тесьмы', 'у.е./м', { min: 0, show: v => v.accEnabled }),
      numberField('decorEndsCount', 'Кол-во декоративного торца', 'шт.', { min: 0, step: 1, show: v => v.accEnabled })
    ],
    required: ['width', 'height', 'fabricPrice', 'qty', 'rate']
  },
  curtains: {
    title: 'Шторы',
    subtitle: 'Гардины и портьеры, подкладка, навеска',
    glyph: 'Ш',
    color: '#B4552D',
    defaults: {
      type: '', width: '', height: '', k: '', fold: '', fabricPrice: '',
      lining: '', liningPrice: '', naveska: false, qty: '', rate: '',
      accEnabled: false, corniceType: '', corniceCm: '', corniceCount: '', corniceColor: false,
      electro: '', installType: '', remote: false, roundings: '', bracketSize: '', bracketCount: ''
    },
    fields: [
      sectionField('Изделие'),
      selectField('type', 'Изделие', optList([['Гардина', 'Гардина'], ['Портьера', 'Портьера']])),
      numberField('width', 'Ширина изделия', 'см', { min: 1 }),
      numberField('height', 'Высота', 'см', { min: 1 }),
      selectField('k', 'Коэффициент', optList([['1.5', '1,5'], ['1.6', '1,6'], ['1.8', '1,8'], ['2', '2'], ['1', '1']])),
      selectField('fold', 'Складки', optList([['Карандаш', 'Карандаш'], ['Ручная', 'Ручная']])),
      numberField('fabricPrice', 'Цена ткани', 'у.е./м', { min: 0 }),
      selectField('lining', 'Подкладка', [{ value: '', label: 'Без подкладки' }, { value: 'Подкладка', label: 'Подкладка' }]),
      numberField('liningPrice', 'Цена подкладки', 'у.е./м', { min: 0, show: v => v.lining === 'Подкладка', hint: 'В AppSheet поле текстовое и необязательное: если пусто — цена подкладки 0' }),
      toggleField('naveska', 'Навеска', 'Навеска = 0,5 × пошив + 0,25 × пошив подкладки; при высоте выше 289 см — коэффициент 1,5'),
      selectField('qty', 'Количество', optList([1, 2, 3, 4, 5, 6]), { unit: 'шт.' }),
      numberField('rate', 'Курс', 'руб.', { min: 0.01 }),
      sectionField('Аксессуары для штор', 'Необязательный блок: карниз, электропривод, монтаж, пульт, закругления, кронштейны. В смете учитывается отдельной строкой «Аксессуары штор».'),
      toggleField('accEnabled', 'Добавить аксессуары', 'Если выключено — считаются только сами шторы (смета: «Шторы» и «Шторы с аксессуарами»)'),
      selectField('corniceType', 'Карниз', optList([['Д 2', 'Д 2'], ['Д 2 усиленный', 'Д 2 усиленный'], ['Д 6', 'Д 6'], ['Электро', 'Электро']]), { show: v => v.accEnabled }),
      numberField('corniceCm', 'Длина карниза', 'см', { min: 0, show: v => v.accEnabled }),
      numberField('corniceCount', 'Кол-во карниза', 'шт.', { min: 0, step: 1, show: v => v.accEnabled }),
      Object.assign(toggleField('corniceColor', 'Цветной карниз', 'Надбавка 10 % к стоимости карниза (множитель 1,1)'), { show: v => v.accEnabled }),
      selectField('electro', 'Электропривод', [{ value: '', label: 'Нет' }, { value: '220', label: '220' }, { value: '220+выключатель', label: '220 + выключатель' }, { value: 'АКБ', label: 'АКБ' }], { show: v => v.accEnabled }),
      selectField('installType', 'Монтаж', [{ value: '', label: 'Нет' }, { value: 'Стандарт', label: 'Стандарт' }, { value: 'Сложный', label: 'Сложный' }], { show: v => v.accEnabled, hint: 'Стоимость монтажа умножается на длину карниза / 100' }),
      Object.assign(toggleField('remote', 'Пульт'), { show: v => v.accEnabled }),
      selectField('roundings', 'Закругления', [{ value: '', label: 'Нет' }, { value: '1', label: '1' }, { value: '2', label: '2' }], { show: v => v.accEnabled }),
      selectField('bracketSize', 'Цветной кронштейн с крышкой', bracketOpts(true), { show: v => v.accEnabled }),
      numberField('bracketCount', 'Кол-во кронштейна', 'шт.', { min: 0, step: 1, show: v => v.accEnabled })
    ],
    required: ['width', 'height', 'fabricPrice', 'qty', 'rate']
  },
  role: {
    title: 'Роль',
    subtitle: 'Рулонные шторы: таблица «Роль», высота свыше 180 см',
    glyph: 'РЛ',
    color: '#5B5F97',
    defaults: { width: '', category: '', height: '', colorFurniture: false, valve: '', qty: '', rate: '' },
    fields: [
      sectionField('Изделие'),
      selectField('width', 'Ширина', optList(LOOKUP.role.widths.map(w => [w, w + ' см']))),
      selectField('category', 'Категория', optList([0, 1, 2, 3, 4, 5])),
      selectField('height', 'Высота свыше 180 см', [{ value: '', label: 'До 180 см' }, ...optList(rangeNums(190, 310, 10).map(h => [h, h + ' см']))]),
      toggleField('colorFurniture', 'Цветная фурнитура', 'Фурнитура с П образ. направл. коричневый, темно-серый (антрацит). В AppSheet надбавка 20 %: (база + высота) × 1,2 − база'),
      selectField('valve', 'Вал (служебное поле)', [{ value: '', label: 'Не учитывать — как в AppSheet' }, { value: '25', label: '25' }, { value: '32', label: '32' }, { value: '45', label: '45' }], { hint: 'В форме AppSheet поле «Вал» скрыто и пустое, поэтому надбавка обычно не начисляется. Здесь вал можно выбрать вручную: для нестандартного вала начисляется надбавка к базовой стоимости.' }),
      numberField('qty', 'Количество', 'шт.', { min: 1, step: 1 }),
      numberField('rate', 'Курс', 'руб.', { min: 0.01 })
    ],
    required: ['width', 'category', 'qty', 'rate']
  },
  plisse: {
    title: 'Плиссе',
    subtitle: 'Расчёт по квадратуре и цене за м²',
    glyph: 'ПЛ',
    color: '#8C6239',
    defaults: { width: '', height: '', qty: '', rate: '', pricePerM2: '' },
    fields: [
      sectionField('Изделие'),
      numberField('width', 'Ширина', 'см', { min: 1 }),
      numberField('height', 'Высота', 'см', { min: 1 }),
      selectField('pricePerM2', 'Цена за м²', optList([60, 70, 80, 90]), { unit: 'у.е./м²' }),
      numberField('qty', 'Количество', 'шт.', { min: 1, step: 1 }),
      numberField('rate', 'Курс', 'руб.', { min: 0.01 })
    ],
    required: ['width', 'height', 'qty', 'rate']
  },
  blinds: {
    title: 'Жалюзи',
    subtitle: 'Ламели 25/50 мм, трос или тесьма',
    glyph: 'Ж',
    color: '#4F6D3A',
    defaults: { width: '', height: '', lamella: '', mount: '', qty: '', rate: '' },
    fields: [
      sectionField('Изделие'),
      numberField('width', 'Ширина', 'см', { min: 1 }),
      numberField('height', 'Высота', 'см', { min: 1 }),
      selectField('lamella', 'Ламель', [{ value: '25мм', label: '25 мм (150 у.е./м²)' }, { value: '50мм', label: '50 мм (130 у.е./м²)' }]),
      selectField('mount', 'Крепление', optList([['Трос', 'Трос'], ['Тесьма', 'Тесьма']]), { hint: 'Крепление на тесьме: 10 у.е. за м²' }),
      numberField('qty', 'Количество', 'шт.', { min: 1, step: 1 }),
      numberField('rate', 'Курс', 'руб.', { min: 0.01 })
    ],
    required: ['width', 'height', 'lamella', 'qty', 'rate']
  },
  free: {
    title: 'Свободная форма',
    subtitle: 'Любое изделие или услуга: своё название, количество, сумма договора',
    glyph: 'СФ',
    color: '#8A5A44',
    defaults: {
      product: '', kind: '', unit: '', qty: '', price: '', amount: '', cost: '',
      room: '', material: '', color: '', manufacturer: '', note: ''
    },
    fields: [
      sectionField('Изделие'),
      comboField('product', 'Название изделия', FREE_PRODUCT_HINTS, { hint: 'Напишите своё название или выберите подходящее из списка' }),
      selectField('kind', 'Вид изделия', optList(FREE_KINDS)),
      selectField('unit', 'Единица измерения', optList(FREE_UNITS)),
      numberField('qty', 'Количество', '', { min: 1, step: 1 }),
      sectionField('Стоимость', 'Заполните сумму договора — или цену за единицу: тогда сумма посчитается как цена × количество.'),
      numberField('price', 'Цена за единицу', '₽', { min: 0 }),
      numberField('amount', 'Сумма договора', '₽', { min: 0, hint: 'Если пусто — считается как цена за единицу × количество' }),
      numberField('cost', 'Себестоимость', '₽', { min: 0, hint: 'Необязательно: сколько изделие стоит вам. Нужна для дохода в «Экономике»; если пусто — доход равен сумме договора' }),
      sectionField('Детали', 'Необязательные поля — помогают в спецификации и поиске'),
      selectField('room', 'Помещение', optList([['', '— не выбрано —'], 'Гостиная', 'Спальня', 'Кухня', 'Детская', 'Прихожая', 'Ванная', 'Кабинет', 'Балкон', 'Лестница', 'Другое'])),
      comboField('material', 'Материал / ткань', FREE_MATERIALS),
      comboField('color', 'Цвет', FREE_COLORS),
      comboField('manufacturer', 'Производитель / поставщик', FREE_MAKERS),
      textField('note', 'Примечание', { hint: 'Любая дополнительная информация об изделии' })
    ],
    required: ['product', 'qty'],
    validate: function (v) {
      const amtRaw = String(v.amount == null ? '' : v.amount).trim();
      const priceRaw = String(v.price == null ? '' : v.price).trim();
      if (amtRaw === '' && priceRaw === '') return 'Укажите «Сумма договора» или «Цена за единицу»';
      if (!(N(v.amount) > 0) && !(N(v.price) > 0)) return 'Сумма договора или цена за единицу должны быть больше нуля';
      return null;
    },
    hint: 'Свободная форма — для любых изделий и услуг, которых нет в других категориях. Заполните название, количество и сумму договора; остальные поля выбираются из выпадающих списков или пишутся свои. Сумма договора попадает в «Заказы» и «Экономику».'
  }
};

// Строки сводной сметы (лист «Расчет» книги Tatiana.xlsx и приложения AppSheet «Tatiana»)
const SUMMARY_ROWS = [
  { id: 'roman', title: 'Римские', kind: 'roman' },
  { id: 'romanAcc', title: 'Аксессуары для римских', kind: 'romanAcc' },
  { id: 'romanSet', title: 'Римские с аксессуарами', kind: 'derived', parts: ['roman', 'romanAcc'] },
  { id: 'curtains', title: 'Шторы', kind: 'cat', cat: 'curtains' },
  { id: 'curtainAcc', title: 'Аксессуары штор', kind: 'curtainAcc' },
  { id: 'curtainSet', title: 'Шторы с аксессуарами', kind: 'derived', parts: ['curtains', 'curtainAcc'] },
  { id: 'blinds', title: 'Жалюзи', kind: 'cat', cat: 'blinds' },
  { id: 'plisse', title: 'Плиссе', kind: 'cat', cat: 'plisse' },
  { id: 'role', title: 'Роль', kind: 'cat', cat: 'role' },
  { id: 'free', title: 'Свободная форма', kind: 'cat', cat: 'free' },
  { id: 'total', title: 'Общая сумма всех изделий', kind: 'total' }
];

// Расчётные формулы из книги Tatiana.xlsx и приложения AppSheet «Tatiana».

const N = (v) => {
  if (typeof v === 'number') return Number.isFinite(v) ? v : 0;
  const s = String(v == null ? '' : v).replace(/\s+/g, '').replace(',', '.');
  const n = parseFloat(s);
  return Number.isFinite(n) ? n : 0;
};
const has = (v) => v !== '' && v != null && Number.isFinite(parseFloat(String(v).replace(',', '.')));
const filled = (v) => v !== '' && v != null && String(v).trim() !== '' && Number.isFinite(parseFloat(String(v).replace(',', '.')));
const nonEmpty = (v) => v !== '' && v != null && String(v).trim() !== '';
const pos = (v) => filled(v) && N(v) > 0;
const zeroResult = (title) => ({ base: 0, acc: 0, total: 0, primary: { title: title || '', rows: [], total: 0 }, accessory: null });

function tariffBracketPrice(t, size) {
  const map = { '6см': 'bracket6', '10см': 'bracket10', '15см': 'bracket15', '20см': 'bracket20' };
  const key = map[size];
  return key ? N(t.romanAcc[key]) : 0;
}

// ---------- Римские шторы ----------
function calcRoman(v, t) {
  const c = t.roman;
  if (!(pos(v.width) && pos(v.height) && filled(v.fabricPrice) && pos(v.qty) && pos(v.rate))) return zeroResult('Римская штора');
  const width = N(v.width), height = N(v.height), fabricPrice = N(v.fabricPrice);
  const qty = N(v.qty), rate = N(v.rate);
  const area = width * height / 10000;

  const install = rate * c.install;
  const assembly = rate * c.assembly;
  const cornice = Math.max(width / 100 * c.cornicePerM * rate, c.cornicePerM * rate);
  const fabricMeters = (width / 100 < 1) ? 1 : (width + c.hemCm) / 100;
  const fabric = fabricMeters * fabricPrice * rate;
  const sewing = Math.max(area * c.sewingPerM2 * rate, c.sewingPerM2 * rate);
  const cuffRaw = area * c.cuffPerM2 * rate;
  const cuff = v.sewType === 'Кулиска' ? cuffRaw : 0;

  const perUnit = install + assembly + cornice + fabric + sewing + cuff;
  const base = perUnit * qty;

  const primary = {
    title: 'Римская штора',
    rows: [
      { label: 'Монтаж одного изделия', value: install },
      { label: 'Сборка одного изделия', value: assembly },
      { label: 'Стоимость карниза', value: cornice },
      { label: 'Стоимость ткани', value: fabric, note: (width / 100 < 1 ? '1 м' : fabricMeters.toFixed(2) + ' м') + ' × ' + fabricPrice + ' у.е. × курс' },
      { label: 'Стоимость пошива', value: sewing, note: 'не менее 1 м²' },
      { label: 'Стоимость кулиски', value: cuff },
      { label: 'Итого за 1 шт.', value: perUnit, strong: true },
      { label: 'Количество', value: qty, display: 'number' },
      { label: 'Итого за изделия', value: base, strong: true }
    ],
    total: base
  };

  let accessory = null;
  let acc = 0;
  if (v.accEnabled) {
    const bracket = tariffBracketPrice(t, v.bracketSize) * N(v.bracketCount) * rate;
    const combined = v.combined ? base * N(t.romanAcc.combinedMarkup) : 0;
    // Как в AppSheet: цепь считается с двойным метражом — метры × цена × 2 × курс.
    const chain = N(t.romanAcc.chromeChainPerM) * 2 * N(v.chainChromeM) * rate;
    const weight = N(t.romanAcc.weight) * N(v.weightCount) * rate;
    const tape = N(v.tapeMeters) * N(v.tapePrice) * rate;
    const decor = N(t.romanAcc.decorEnd) * N(v.decorEndsCount) * rate;
    acc = bracket + combined + chain + weight + tape + decor;
    accessory = {
      title: 'Аксессуары для римской шторы',
      rows: [
        { label: 'Цветной кронштейн с крышкой', value: bracket, note: v.bracketSize ? (v.bracketSize + ' × ' + N(v.bracketCount) + ' шт. × курс') : '' },
        { label: 'Комбинированная ткань (+' + Math.round(N(t.romanAcc.combinedMarkup) * 100) + ' %)', value: combined, note: v.combined ? Math.round(N(t.romanAcc.combinedMarkup) * 100) + ' % от стоимости римской шторы' : '' },
        { label: 'Цепь хром', value: chain, note: N(v.chainChromeM) > 0 ? (N(v.chainChromeM) + ' м × ' + N(t.romanAcc.chromeChainPerM) + ' у.е. × 2 × курс') : '' },
        { label: 'Цветной утяжелитель на цепь', value: weight },
        { label: 'Декоративная тесьма', value: tape },
        { label: 'Декоративный торец', value: decor },
        { label: 'Итого аксессуары', value: acc, strong: true }
      ],
      total: acc
    };
  }

  return { base, acc, total: base + acc, primary, accessory };
}

// ---------- Шторы (гардины и портьеры) ----------
function calcCurtains(v, t, fixBugs) {
  const c = t.curtain;
  if (!(nonEmpty(v.type) && pos(v.width) && pos(v.height) && pos(v.k) && filled(v.fabricPrice) && pos(v.qty) && pos(v.rate))) return zeroResult('Штора');
  const width = N(v.width), height = N(v.height), k = N(v.k), fabricPrice = N(v.fabricPrice);
  const qty = N(v.qty), rate = N(v.rate);
  const lining = v.lining === 'Подкладка';
  const naveska = !!v.naveska;
  const liningPrice = N(v.liningPrice);

  const totalWidth = v.type === 'Гардина' ? width * k + 10 : (v.type === 'Портьера' ? width * k + 25 : 0);
  const meters = totalWidth / 100;

  const fabric = meters * fabricPrice * rate;
  const tape = meters * c.tapePerM * rate;
  const sewUpTo2 = 2 * c.sewUpTo2m * rate;
  const sewOver2 = (meters > 2 ? (meters - 2) * c.sewOver2m : 0) * rate;
  const liningFabric = lining ? meters * liningPrice * rate : 0;
  const liningSewUpTo2 = lining ? 2 * c.liningSewUpTo2m * rate : 0;
  const liningSewOver2 = lining ? (meters > 2 ? (meters - 2) * c.liningSewOver2m : 0) * rate : 0;

  let fold = 0;
  if (v.fold === 'Бантовая') fold = meters * c.foldBantPerM * rate;
  else if (v.fold === 'Ручная') fold = meters * c.foldManualPerM * rate;
  else if (v.fold === 'Карандаш') fold = meters * c.foldPencilPerM * rate;

  const overHeight = height > N(c.overheadHeight);
  const overhead = overHeight ? N(c.overheadFactor) : 1;
  // Как в AppSheet «Tatiana»: 0,5 от пошива + 0,25 от пошива подкладки; порог — по высоте изделия.
  const naveskaCost = naveska
    ? ((sewUpTo2 + sewOver2) * 0.5 + (lining ? (liningSewUpTo2 + liningSewOver2) * 0.25 : 0)) * overhead
    : 0;

  const unitSum = fabric + naveskaCost + fold + tape + sewUpTo2 + sewOver2 + liningFabric + liningSewUpTo2 + liningSewOver2;
  const liningFee = lining ? N(c.liningFee) : 0;
  const base = v.type ? unitSum * qty + N(c.fixedFee) + liningFee : 0;

  const naveskaNote = !naveska
    ? 'выключена'
    : '0,5 × пошив' + (lining ? ' + 0,25 × пошив подкладки' : '') + (overHeight ? '; высота > ' + N(c.overheadHeight) + ' см → ×' + N(c.overheadFactor) : '');

  const rows = [
    { label: 'Итого ширина', value: totalWidth, display: 'number', note: 'см' + (v.type === 'Гардина' ? ' (ширина × коэффициент + 10 см)' : v.type === 'Портьера' ? ' (ширина × коэффициент + 25 см)' : '') },
    { label: 'Стоимость ткани', value: fabric },
    { label: 'Навеска', value: naveskaCost, note: naveskaNote },
    { label: 'Стоимость складки', value: fold },
    { label: 'Стоимость ленты', value: tape },
    { label: 'Пошив до 2 м.п.', value: sewUpTo2 },
    { label: 'Пошив свыше 2 м.п.', value: sewOver2 },
    { label: 'Подкладка (стоимость ткани)', value: liningFabric, note: lining ? (liningPrice + ' у.е./м × ' + meters.toFixed(2) + ' м × курс') : 'без подкладки' },
    { label: 'Пошив подкладки до 2 м.п.', value: liningSewUpTo2 },
    { label: 'Пошив подкладки свыше 2 м.п.', value: liningSewOver2 },
    { label: 'Стоимость за 1 шт. (без надбавок)', value: unitSum, strong: true },
    { label: 'Количество', value: qty, display: 'number' },
    { label: 'Фиксированная надбавка', value: N(c.fixedFee), note: 'как в формуле: + 45 к изделию' }
  ];
  if (lining) rows.push({ label: 'Надбавка за подкладку', value: liningFee, note: 'как в формуле: + 20 при подкладке' });
  rows.push({ label: 'Стоимость изделия', value: base, strong: true });

  const primary = { title: 'Штора', rows, total: base };

  let accessory = null;
  let acc = 0;
  if (v.accEnabled) {
    const accC = t.curtain;
    const cornicePrice = v.corniceType === 'Д 2' ? N(accC.corniceD2)
      : v.corniceType === 'Д 2 усиленный' ? N(accC.corniceD2heavy)
      : v.corniceType === 'Д 6' ? N(accC.corniceD6)
      : v.corniceType === 'Электро' ? N(accC.corniceElectro) : 0;
    const cf = N(accC.corniceColorFactor);
    const colorFactor = v.corniceColor ? (cf > 0 ? cf : 1.1) : 1;
    const corniceLen = N(v.corniceCm) / 100;
    const corniceCount = N(v.corniceCount);
    const cornice = cornicePrice * (corniceLen * corniceCount * rate) * colorFactor;

    let electro = 0;
    if (v.electro === '220') electro = N(accC.electro220) * rate;
    else if (v.electro === '220+выключатель') electro = N(accC.electroSwitch) * rate;
    else if (v.electro === 'АКБ') electro = N(accC.electroBattery) * rate;

    // Как в AppSheet: ставка монтажа × курс × длина карниза / 100.
    let install = 0;
    if (v.installType === 'Стандарт') install = N(accC.installStandard) * rate * corniceLen;
    else if (v.installType === 'Сложный') install = N(accC.installComplex) * rate * corniceLen;

    const remote = v.remote ? N(accC.remote) * rate : 0;
    const roundings = N(v.roundings) * N(accC.rounding) * rate;
    const bracket = tariffBracketPrice(t, v.bracketSize) * N(v.bracketCount) * rate;
    acc = cornice + electro + install + remote + roundings + bracket;
    accessory = {
      title: 'Аксессуары для штор',
      rows: [
        { label: 'Карниз', value: cornice, note: v.corniceType ? (v.corniceType + ', ' + N(v.corniceCm) + ' см' + (corniceCount !== 1 ? ' × ' + corniceCount + ' шт.' : '') + (v.corniceColor ? ', цветной × ' + String(colorFactor).replace('.', ',') : '')) : '' },
        { label: 'Электропривод', value: electro },
        { label: 'Монтаж', value: install, note: v.installType ? (v.installType + ' × курс × длина / 100') : '' },
        { label: 'Пульт', value: remote },
        { label: 'Закругления', value: roundings },
        { label: 'Цветной кронштейн с крышкой', value: bracket },
        { label: 'Итого аксессуары', value: acc, strong: true }
      ],
      total: acc
    };
  }

  return { base, acc, total: base + acc, primary, accessory };
}

// ---------- Роль (лист «Роль», AppSheet «Tatiana») ----------
function calcRole(v, t, fixBugs) {
  if (!(pos(v.width) && filled(v.category) && pos(v.qty) && pos(v.rate))) return zeroResult('Роль');
  const wi = LOOKUP.role.widths.indexOf(N(v.width));
  const cat = Math.round(N(v.category));
  const baseUE = (wi >= 0 && cat >= 0 && cat < 6) ? LOOKUP.role.values[wi][cat] : 0;
  const rate = N(v.rate), qty = N(v.qty);
  const width = N(v.width), height = N(v.height);

  const heightUE = height > 180 ? baseUE * (height - 180) / 100 : 0;
  // Как в AppSheet: (база + высота) × 1,2 − база. При исправлении — +20 % к базе с надбавкой за высоту.
  const colorUE = v.colorFurniture
    ? (fixBugs ? (baseUE + heightUE) * 0.2 : (baseUE + heightUE) * 1.2 - baseUE)
    : 0;

  // Надбавка за нестандартный вал (как в формуле столбца «Вал_12»)
  const valve = N(v.valve);
  let valveMarkup = 0;
  let valveNonstandard = false;
  if (valve) {
    const standard =
      (valve === 19 && width >= 30 && width <= 120) ||
      (valve === 25 && width >= 130 && width <= 180) ||
      (valve === 32 && width >= 190 && width <= 220) ||
      (valve === 45 && width >= 230 && width <= 300);
    valveNonstandard = !standard;
    if (valveNonstandard) {
      if (width <= 110) {
        if (valve === 25) valveMarkup = 0.2;
        else if (valve === 32) valveMarkup = 0.4;
        else if (valve === 45) valveMarkup = 0.75;
      } else if (width > 110 && width <= 170) {
        if (valve === 32) valveMarkup = 0.15;
        else if (valve === 45) valveMarkup = 0.4;
      } else if (width >= 180 && width <= 220) {
        if (valve === 45) valveMarkup = 0.22;
      }
    }
  }
  // AppSheet: при нестандартном вале Вал_12 = база × (1 + надбавка) — базовая стоимость учитывается повторно.
  const valveUE = valveNonstandard ? (fixBugs ? baseUE * valveMarkup : baseUE * (1 + valveMarkup)) : 0;

  const parts = [
    { label: 'Ширина + категория', value: baseUE * rate },
    { label: 'Высота свыше 180 см', value: heightUE * rate, note: height > 180 ? '+' + (height - 180) + ' %' : '' },
    { label: 'Цветная фурнитура (+20 %)', value: colorUE * rate, note: (!fixBugs && v.colorFurniture && heightUE > 0) ? 'формула AppSheet: (база + высота) × 1,2 − база' : '' },
    { label: 'Вал (надбавка)', value: valveUE * rate, note: valveNonstandard ? ((valveMarkup ? '+' + Math.round(valveMarkup * 100) + ' % к базовой стоимости' : 'надбавка 0 %') + (!fixBugs ? ' (формула AppSheet: база × (1 + надбавка))' : '')) : (valve ? 'стандартный, без надбавки' : 'не учитывается') }
  ];
  const perUnit = parts.reduce((s, r) => s + r.value, 0);
  const base = perUnit * qty;
  return {
    base, acc: 0, total: base,
    primary: {
      title: 'Роль',
      rows: [
        ...parts,
        { label: 'Итого за 1 шт.', value: perUnit, strong: true },
        { label: 'Количество', value: qty, display: 'number' },
        { label: 'Итого за изделия', value: base, strong: true }
      ],
      total: base
    },
    accessory: null
  };
}

// ---------- Плиссе ----------
function calcPlisse(v, t) {
  if (!(pos(v.width) && pos(v.height) && pos(v.qty) && pos(v.rate) && pos(v.pricePerM2))) return zeroResult('Плиссе');
  const width = N(v.width), height = N(v.height), qty = N(v.qty), rate = N(v.rate), pricePerM2 = N(v.pricePerM2);
  const area = width * height / 10000;
  const priceRub = pricePerM2 * rate;
  const areaCost = Math.max(area * priceRub, priceRub);
  const base = areaCost * qty;
  return {
    base, acc: 0, total: base,
    primary: {
      title: 'Плиссе',
      rows: [
        { label: 'Квадратура', value: area, display: 'number', note: 'м²' },
        { label: 'Цена в руб. за 1 м²', value: priceRub },
        { label: 'Стоимость за 1 шт. (не менее 1 м²)', value: areaCost, strong: true },
        { label: 'Количество', value: qty, display: 'number' },
        { label: 'Итого за изделия', value: base, strong: true }
      ],
      total: base
    },
    accessory: null
  };
}

// ---------- Жалюзи ----------
function blindsPriceUE(lamella) {
  // Excel: IFS(D="50мм",130, 0,150, D="",0, 0,0, D="25мм",150, 0,130)
  if (!nonEmpty(lamella)) return 0;
  return lamella === '25мм' ? 150 : 130;
}
function blindsUnitPrice(area, priceRub, mountCost, fixBugs) {
  if (fixBugs) return Math.max(area, 1) * priceRub + mountCost;
  // AppSheet/Excel: =ЕСЛИ(площадь*цена < цена; цена; (площадь*цена + крепление) + крепление)
  return (area * priceRub < priceRub) ? priceRub : (area * priceRub + mountCost) + mountCost;
}
function calcBlinds(v, t, fixBugs) {
  if (!(pos(v.width) && pos(v.height) && nonEmpty(v.lamella) && pos(v.qty) && pos(v.rate))) return zeroResult('Жалюзи');
  const width = N(v.width), height = N(v.height), qty = N(v.qty), rate = N(v.rate);
  const area = width * height / 10000;
  const priceUE = blindsPriceUE(v.lamella);
  const priceRub = priceUE * rate;
  const mountCost = v.mount === 'Тесьма' ? N(t.blinds.tapeMount) * rate * area : 0;
  const perUnit = blindsUnitPrice(area, priceRub, mountCost, fixBugs);
  const base = perUnit * qty;
  return {
    base, acc: 0, total: base,
    primary: {
      title: 'Жалюзи',
      rows: [
        { label: 'Квадратура', value: area, display: 'number', note: 'м²' },
        { label: 'Цена за 1 м² (' + (v.lamella || '—') + ')', value: priceRub },
        { label: 'Крепление на тесьме', value: mountCost, note: (!fixBugs && mountCost > 0) ? 'в формуле при площади ≥ 1 м² учитывается дважды' : '' },
        { label: 'Итого за 1 шт. (не менее 1 м²)', value: perUnit, strong: true },
        { label: 'Количество', value: qty, display: 'number' },
        { label: 'Итого за изделия', value: base, strong: true }
      ],
      total: base
    },
    accessory: null
  };
}

// ---------- Свободная форма ----------
// Любое изделие или услуга: сумма договора (или цена × количество). Себестоимость — необязательное поле.
function calcFree(v) {
  const qty = N(v.qty);
  const amountRaw = String(v.amount == null ? '' : v.amount).trim();
  const costRaw = String(v.cost == null ? '' : v.cost).trim();
  const amount = (amountRaw !== '' && N(v.amount) > 0) ? N(v.amount) : N(v.price) * qty;
  const title = String(v.product || '').trim() || 'Свободная форма';
  if (!(qty > 0) || !(amount > 0)) return zeroResult(title);
  const unitPrice = amount / qty;
  const rows = [
    { label: 'Цена за единицу', value: unitPrice },
    { label: 'Количество', value: qty, display: 'number' },
    { label: 'Сумма договора', value: amount, strong: true }
  ];
  if (costRaw !== '') {
    const cost = N(v.cost);
    rows.push({ label: 'Себестоимость', value: cost });
    rows.push({ label: 'Доход (сумма − себестоимость)', value: amount - cost });
  }
  return {
    base: amount, acc: 0, total: amount,
    primary: { title: title, rows: rows, total: amount },
    accessory: null
  };
}

function calcItem(item, t, fixBugs) {
  const v = item.inputs || {};
  switch (item.cat) {
    case 'roman': return calcRoman(v, t);
    case 'curtains': return calcCurtains(v, t, fixBugs);
    case 'role': return calcRole(v, t, fixBugs);
    case 'plisse': return calcPlisse(v, t);
    case 'blinds': return calcBlinds(v, t, fixBugs);
    case 'free': return calcFree(v);
    default: return { base: 0, acc: 0, total: 0, primary: { title: '', rows: [], total: 0 }, accessory: null };
  }
}

// ---------- Проверка обязательных полей ----------
function validateItem(item) {
  const cat = CATEGORIES[item.cat];
  if (!cat) return 'Неизвестная категория';
  const v = item.inputs || {};
  for (const key of (cat.required || [])) {
    const f = cat.fields.find(x => x.key === key);
    const label = f ? f.label : key;
    const raw = v[key];
    if (raw === '' || raw == null) return 'Заполните поле «' + label + '»';
    const n = N(raw);
    if (key === 'fabricPrice') { if (n < 0) return 'Поле «' + label + '» не может быть отрицательным'; continue; }
    // Нечисловые значения списков (например, категория-высота «0К160») проверяем только на заполненность.
    if (f && f.type === 'select' && !/^[-+]?\d+([.,]\d+)?$/.test(String(raw).trim())) continue;
    // Текстовые поля (название изделия) и поля-комбо проверяем только на заполненность.
    if (f && (f.type === 'text' || f.type === 'combo')) continue;
    if (n <= 0) return 'Поле «' + label + '» должно быть больше нуля';
  }
  for (const f of cat.fields) {
    if (f.type === 'number' && typeof f.min === 'number' && (!f.show || f.show(v))) {
      const n = N(v[f.key]);
      if (n < f.min) return 'Поле «' + f.label + '» не может быть меньше ' + f.min;
    }
  }
  if (typeof cat.validate === 'function') return cat.validate(v);
  return null;
}

// ---------- Сводная смета (лист «Расчет») ----------
// Строки: Римские, Аксессуары для римских, Римские с аксессуарами (= стр.1 + стр.2),
// Шторы, Аксессуары штор, Шторы с аксессуарами (= стр.4 + стр.5),
// Жалюзи, Плиссе, Роль, Общая сумма всех изделий (= стр.3 + стр.6 + стр.7 + стр.9 + стр.8).
function computeSummary(items, tariffs, discounts, fixBugs) {
  const groups = {};
  for (const row of SUMMARY_ROWS) groups[row.id] = 0;
  const counts = {};
  for (const item of items) {
    const res = calcItem(item, tariffs, fixBugs);
    counts[item.cat] = (counts[item.cat] || 0) + 1;
    if (item.cat === 'roman') {
      groups.roman += res.base;
      groups.romanAcc += res.acc;
    } else if (item.cat === 'curtains') {
      groups.curtains += res.base;
      groups.curtainAcc += res.acc;
    } else if (CATEGORIES[item.cat]) {
      groups[item.cat] += res.total;
    }
  }
  groups.romanSet = groups.roman + groups.romanAcc;
  groups.curtainSet = groups.curtains + groups.curtainAcc;

  const discOf = (id) => (discounts && discounts[id] != null ? discounts[id] : '');
  const pct = (id) => (discounts && discounts[id] != null ? N(discounts[id]) : 0);
  const after = (amount, id) => amount * (1 - pct(id) / 100);
  const discountedById = {};

  const hasRoman = counts.roman > 0;
  const hasCurtains = counts.curtains > 0;
  const anyDiscount = ['roman', 'romanAcc', 'curtains', 'curtainAcc', 'blinds', 'plisse', 'role', 'total'].some(id => pct(id) !== 0);

  const rows = [];
  const pushRegular = (def, subtotal) => {
    const disc = discOf(def.id);
    const discounted = after(subtotal, def.id);
    discountedById[def.id] = discounted;
    rows.push({ id: def.id, title: def.title, subtotal, discount: disc, discounted, kind: def.kind });
  };

  for (const def of SUMMARY_ROWS) {
    if (def.kind === 'derived') {
      const show = def.parts[0] === 'roman' ? hasRoman : def.parts[0] === 'curtains' ? hasCurtains : false;
      if (!show) continue;
      const subtotal = def.parts.reduce((s, id) => s + (groups[id] || 0), 0);
      const discounted = def.parts.reduce((s, id) => s + (discountedById[id] || 0), 0);
      discountedById[def.id] = discounted;
      rows.push({ id: def.id, title: def.title, subtotal, discount: null, discounted, derived: true });
      continue;
    }
    if (def.kind === 'roman') {
      if (!hasRoman) continue;
      pushRegular(def, groups.roman);
      continue;
    }
    if (def.kind === 'romanAcc') {
      if (!hasRoman || groups.romanAcc <= 0.004) continue;
      pushRegular(def, groups.romanAcc);
      continue;
    }
    if (def.kind === 'cat' && def.cat === 'curtains') {
      if (!hasCurtains) continue;
      pushRegular(def, groups.curtains);
      continue;
    }
    if (def.kind === 'curtainAcc') {
      if (!hasCurtains || groups.curtainAcc <= 0.004) continue;
      pushRegular(def, groups.curtainAcc);
      continue;
    }
    if (def.kind === 'cat') {
      if (!counts[def.cat]) continue;
      pushRegular(def, groups[def.cat]);
      continue;
    }
  }

  // Итоговая строка «Общая сумма всех изделий»
  const includedIds = ['romanSet', 'curtainSet', 'blinds', 'plisse', 'role', 'free'];
  const rawTotal = includedIds.reduce((s, id) => s + (groups[id] || 0), 0);
  // Буквально по формуле листа «Расчет»: =B4+B7+B8+B10+B9 — скидки строк-категорий в итог не входят.
  const literalTotal = rawTotal * (1 - pct('total') / 100);
  // Исправленный вариант: итог считается по суммам со скидками, затем применяется скидка самой итоговой строки.
  const fixedBase = includedIds.reduce((s, id) => s + (discountedById[id] || 0), 0);
  const fixedTotal = fixedBase * (1 - pct('total') / 100);
  const totalDiscounted = fixBugs ? fixedTotal : literalTotal;
  const totalRow = {
    id: 'total', title: 'Общая сумма всех изделий', subtotal: rawTotal,
    discount: discOf('total'), discounted: totalDiscounted, kind: 'total',
    note: (!fixBugs && anyDiscount && Math.abs(literalTotal - fixedTotal) > 0.004) ? 'как в таблице: формула B4+B7+B8+B10+B9, скидки категорий в итог не входят' : ''
  };
  if (items.length) rows.push(totalRow);

  // Суммы по скидкам (для шапки и итоговой строки)
  const totalRaw = rawTotal;
  let totalDisc = totalDiscounted;
  if (!items.length) totalDisc = 0;
  const totalDiscountAmount = totalRaw - totalDisc;
  return { rows, totalRaw, totalDisc, totalDiscountAmount, groups, counts };
}

function itemDisplayName(item) {
  const v = item.inputs || {};
  switch (item.cat) {
    case 'roman': return 'Римская штора ' + N(v.width) + '×' + N(v.height) + ' см';
    case 'curtains': return (v.type || 'Штора') + ' ' + N(v.width) + '×' + N(v.height) + ' см';
    case 'role': return 'Роль ' + N(v.width) + ' см, кат. ' + N(v.category) + (N(v.height) ? ', h ' + N(v.height) : '');
    case 'plisse': return 'Плиссе ' + N(v.width) + '×' + N(v.height) + ' см';
    case 'blinds': return 'Жалюзи ' + N(v.width) + '×' + N(v.height) + ' см, ' + (v.lamella || '');
    case 'free': {
      const nm = String(v.product || '').trim() || 'Свободная форма';
      const q = N(v.qty);
      return nm + (q > 0 ? ' ' + q + ' ' + (String(v.unit || '').trim() || 'шт.') : '');
    }
    default: return CATEGORIES[item.cat] ? CATEGORIES[item.cat].title : 'Изделие';
  }
}

return { DEFAULT_TARIFFS, TARIFF_SCHEMA, CATEGORIES, SUMMARY_ROWS, LOOKUP, calcItem, computeSummary, validateItem, itemDisplayName };
})(),
};

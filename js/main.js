/**
 * HGMA Wulf GmbH & ASUTEK - Partner Site JavaScript
 * Handles catalog rendering, filters, search, modals, calculator, and lead capture.
 */

// Global state
let allProducts = [];
let activeCategory = 'all';
let searchQuery = '';

// Exact real products matching hgma-wulf.de
const FALLBACK_PRODUCTS = [
  {
    "id": "exe-119",
    "article": "ExE 119",
    "name": "б/у гусеничный экскаватор CATERPILLAR 320DL",
    "brand": "Caterpillar",
    "category": "construction",
    "categoryName": "Строительная техника",
    "year": 2012,
    "operatingHours": "6 450 м/ч",
    "power": "110 кВт / 148 л.с.",
    "weight": "21 500 кг",
    "status": "В наличии (Дюссельдорф)",
    "description": "Надежный тяжелый гусеничный экскаватор Caterpillar 320DL в отличном техническом состоянии. Прошел полную диагностику немецкими специалистами HGMA Wulf. Дополнительные гидролинии под гидромолот и гидроножницы, кондиционер, система автоматической смазки.",
    "specs": {
      "Двигатель": "Cat C6.4 ACERT",
      "Глубина копания": "6 720 мм",
      "Объем ковша": "1.2 м³",
      "Ходовая часть": "Остаток ресурса 85%",
      "Сертификация": "CE (Европейский сертификат)"
    },
    "image": "assets/images/products/cat-320dl.jpg"
  },
  {
    "id": "exe-115",
    "article": "ExE 115",
    "name": "б/у экскаватор–погрузчик JCB 3CX SUPER TELE, 4/1",
    "brand": "JCB",
    "category": "construction",
    "categoryName": "Строительная техника",
    "year": 2011,
    "operatingHours": "5 800 м/ч",
    "power": "68 кВт / 92 л.с.",
    "weight": "8 425 кг",
    "status": "В наличии (Дюссельдорф)",
    "description": "Универсальный экскаватор-погрузчик JCB 3CX Super Tele с телескопической рукоятью и челюстным ковшом 4-в-1. Равновеликие колеса, полноповоротный крабовый ход.",
    "specs": {
      "Двигатель": "JCB Dieselmax Turbo",
      "Глубина копания": "5 460 мм",
      "Ковш погрузчика": "1.1 м³ (челюстной)",
      "Трансмиссия": "Powershift 4WD"
    },
    "image": "assets/images/products/exe_115.jpg"
  },
  {
    "id": "m-247",
    "article": "M 247",
    "name": "б/у телескопический погрузчик MERLO P72.10",
    "brand": "Merlo",
    "category": "construction",
    "categoryName": "Строительная техника",
    "year": 2014,
    "operatingHours": "4 200 м/ч",
    "power": "101 кВт",
    "weight": "11 200 кг",
    "status": "В наличии (Дюссельдорф)",
    "description": "Тяжелый телескопический погрузчик Merlo Panoramic P72.10. Грузоподъемность 7.2 тонны, вылет стрелы 10 метров. Гидростатическая трансмиссия, кабина с панорамным остеклением.",
    "specs": {
      "Грузоподъемность": "7 200 кг",
      "Высота подъема": "9.55 м",
      "Двигатель": "Deutz TCD 3.6 Tier 4",
      "Скорость хода": "40 км/ч"
    },
    "image": "assets/images/products/m_247.jpg"
  },
  {
    "id": "m-252",
    "article": "M 252",
    "name": "б/у грейдер HBM-NOBAS BG 160 TA",
    "brand": "HBM-NOBAS",
    "category": "construction",
    "categoryName": "Строительная техника",
    "year": 2008,
    "operatingHours": "7 100 м/ч",
    "power": "119 кВт",
    "weight": "16 000 кг",
    "status": "В наличии (Дюссельдорф)",
    "description": "Тяжелый трехосный автогрейдер немецкого производства HBM-NOBAS с тандемным приводом 6х4, средним грейдерным и передним бульдозерным отвалом.",
    "specs": {
      "Двигатель": "Cummins QSB 6.7",
      "Длина отвала": "3 660 мм",
      "Привод": "6x4 / 6x6",
      "Кабина": "ROPS/FOPS с отоплением"
    },
    "image": "assets/images/products/m_252.jpg"
  },
  {
    "id": "m-257",
    "article": "M 257",
    "name": "гидравлическое прицепное подъёмное, BROM BSDC 20ft",
    "brand": "BROM",
    "category": "construction",
    "categoryName": "Строительная техника",
    "year": 2010,
    "operatingHours": "3 100 ч",
    "power": "Гидравлический привод",
    "weight": "6 800 кг",
    "status": "В наличии (Дюссельдорф)",
    "description": "Специализированный полуприцеп-самопогрузчик BROM BSDC для автоматической погрузки, разгрузки и транспортировки 20-футовых морских и промышленных контейнеров.",
    "specs": {
      "Тип контейнеров": "20 ft ISO",
      "Грузоподъемность": "до 30 000 кг",
      "Опоры": "Гидравлические аутригеры",
      "Управление": "Дистанционный радиопульт"
    },
    "image": "assets/images/products/m_257.jpg"
  },
  {
    "id": "me-142",
    "article": "ME 142",
    "name": "б/у токарно-фрезерный обрабатывающий центр с ЧПУ(CNC) MAZAK",
    "brand": "Mazak",
    "category": "metal",
    "categoryName": "Металлообработка и ЧПУ",
    "year": 2007,
    "operatingHours": "14 200 ч",
    "power": "22 кВт",
    "weight": "7 500 кг",
    "status": "В наличии (Дюссельдорф)",
    "description": "Высокоточный японский токарно-фрезерный обрабатывающий центр Mazak с ЧПУ Mazatrol. Позволяет выполнять токарную и 4-осевую фрезерную обработку за одну установку детали.",
    "specs": {
      "Система ЧПУ": "Mazatrol Matrix",
      "Макс. диаметр обработки": "380 мм",
      "Скорость шпинделя": "до 5 000 об/мин",
      "Инструментальный магазин": "Револьвер с приводным инструментом"
    },
    "image": "assets/images/products/me_142.jpg"
  },
  {
    "id": "me-154",
    "article": "ME 154",
    "name": "б/у портально фрезерный станок с ЧПУ(CNC) HEMER HP",
    "brand": "HEMER",
    "category": "metal",
    "categoryName": "Металлообработка и ЧПУ",
    "year": 2006,
    "operatingHours": "16 500 ч",
    "power": "37 кВт",
    "weight": "24 000 кг",
    "status": "В наличии (Дюссельдорф)",
    "description": "Тяжелый прецизионный портальный обрабатывающий центр HEMER серии HP для обработки крупногабаритных пресс-форм, штампов и станин.",
    "specs": {
      "Система ЧПУ": "Heidenhain iTNC",
      "Длина стола": "3 000 мм",
      "Ширина стола": "1 600 мм",
      "Проход между колоннами": "1 800 мм"
    },
    "image": "assets/images/products/me_154.jpg"
  },
  {
    "id": "me-162",
    "article": "ME 162",
    "name": "б/у пружинонавивочный станок WAFIOS FS 6",
    "brand": "Wafios",
    "category": "metal",
    "categoryName": "Металлообработка и станки",
    "year": 2005,
    "operatingHours": "11 200 ч",
    "power": "15 кВт",
    "weight": "4 500 кг",
    "status": "В наличии (Дюссельдорф)",
    "description": "Автоматический высокопроизводительный пружинонавивочный автомат мирового лидера WAFIOS (Германия) для навивки пружин сжатия, растяжения и кручения.",
    "specs": {
      "Диаметр проволоки": "1.5 - 6.0 мм",
      "Макс. диаметр пружины": "80 мм",
      "Производительность": "до 120 шт/мин",
      "Контроль длины": "Оптический датчик шага"
    },
    "image": "assets/images/products/me_162.jpg"
  },
  {
    "id": "me-110",
    "article": "ME 110",
    "name": "б/у станок для накатки резьбы LUTTENBERG тип UPW 12.5.1",
    "brand": "Luttenberg",
    "category": "metal",
    "categoryName": "Металлообработка и станки",
    "year": 2004,
    "operatingHours": "9 800 ч",
    "power": "7.5 кВт",
    "weight": "2 200 кг",
    "status": "В наличии (Дюссельдорф)",
    "description": "Промышленный двухроликовый резьбонакатной полуавтомат для холодного накатывания метрической, трапецеидальной резьбы, шлицев и профилей на валах.",
    "specs": {
      "Усилие накатки": "125 кН (12.5 тонн)",
      "Диаметр накатки": "3 - 70 мм",
      "Шаг резьбы": "до 5 мм",
      "Макс. длина резьбы": "до 2 000 мм (проходная)"
    },
    "image": "assets/images/products/me_110.jpg"
  },
  {
    "id": "ke-499",
    "article": "КЕ 499",
    "name": "б\\у термопластавтомат DR BOY 90 M",
    "brand": "Dr. Boy",
    "category": "plastics",
    "categoryName": "Термопластавтоматы (ТПА)",
    "year": 2010,
    "operatingHours": "15 400 ч",
    "power": "22 кВт",
    "weight": "3 900 кг",
    "status": "В наличии (Дюссельдорф)",
    "description": "Компактный и экономичный термопластавтомат немецкого лидера Dr. Boy GmbH. Сервоприводная гидравлика, блок управления Procan ALPHA.",
    "specs": {
      "Усилие смыкания": "900 кН (90 тонн)",
      "Диаметр шнека": "42 мм",
      "Давление впрыска": "1 840 бар",
      "Управление": "Procan ALPHA 2 (Touch)"
    },
    "image": "assets/images/products/ke_499.jpg"
  },
  {
    "id": "ke-497",
    "article": "KE 497",
    "name": "б\\у термопластавтомат BATTENFELD BA 20000-45000 HM",
    "brand": "Battenfeld",
    "category": "plastics",
    "categoryName": "Термопластавтоматы (ТПА)",
    "year": 2008,
    "operatingHours": "19 800 ч",
    "power": "110 кВт",
    "weight": "65 000 кг",
    "status": "В наличии (Дюссельдорф)",
    "description": "Сверхмощный промышленный термопластавтомат австрийского концерна Battenfeld с гидравлическим узлом смыкания HM. Для крупногабаритных изделий, ящиков, автокомпонентов.",
    "specs": {
      "Усилие смыкания": "20 000 кН (2 000 тонн)",
      "Объем впрыска": "14 500 см³",
      "Расстояние между колоннами": "1 600 x 1 400 мм",
      "Система управления": "Unilog B4"
    },
    "image": "assets/images/products/ke_497.jpg"
  },
  {
    "id": "ke-516",
    "article": "КЕ 516",
    "name": "б/у экструзионная линия для PVC-профилей KROOS KDS 85-830",
    "brand": "KROOS",
    "category": "extruders",
    "categoryName": "Экструдеры и линии",
    "year": 2007,
    "operatingHours": "17 600 ч",
    "power": "55 кВт",
    "weight": "8 500 кг",
    "status": "В наличии (Дюссельдорф)",
    "description": "Комплексная экструзионная линия KROOS на базе двухшнекового конического экструдера KDS 85 для производства оконного профиля, сайдинга и кабель-каналов из жесткого ПВХ.",
    "specs": {
      "Тип шнеков": "Конические двухшнековые (85 мм)",
      "Производительность": "до 250 кг/час (ПВХ)",
      "Калибровочный стол": "Вакуумный 6 метров",
      "Тянущее устройство": "Гусеничное с отрезной пилой"
    },
    "image": "assets/images/products/ke_516.jpg"
  },
  {
    "id": "ke-445",
    "article": "KE 445",
    "name": "б/у линия (WPC) WEBER",
    "brand": "Weber",
    "category": "extruders",
    "categoryName": "Экструдеры и линии",
    "year": 2009,
    "operatingHours": "13 400 ч",
    "power": "75 кВт",
    "weight": "12 000 кг",
    "status": "В наличии (Дюссельдорф)",
    "description": "Высокотехнологичная экструзионная линия Hans Weber Maschinenfabrik для производства древесно-полимерного композита (ДПК / WPC), декинга, террасной доски.",
    "specs": {
      "Экструдер": "Двухшнековый параллельный Weber DS 9",
      "Сырье": "Древесная мука + ПНД/ПП/ПВХ",
      "Производительность": "до 350 кг/час",
      "Дегазация": "Двойная вакуумная зона"
    },
    "image": "assets/images/products/ke_445.jpg"
  },
  {
    "id": "ke-437",
    "article": "КЕ 437",
    "name": "б/у экструзионная линия изготовления профилей MAPLAN",
    "brand": "Maplan",
    "category": "extruders",
    "categoryName": "Экструдеры и линии",
    "year": 2006,
    "operatingHours": "16 100 ч",
    "power": "45 кВт",
    "weight": "7 200 кг",
    "status": "В наличии (Дюссельдорф)",
    "description": "Австрийская экструзионная линия Maplan для производства высокоточных технических и строительных профилей. Высокая стабильность геометрии и пластикации.",
    "specs": {
      "Диаметр шнеков": "60 мм / 28D",
      "Производительность": "180 кг/час",
      "Тянущее": "Ленточно-траковое",
      "Система реза": "Гильотинный пневмонож"
    },
    "image": "assets/images/products/ke_437.jpg"
  },
  {
    "id": "e-752",
    "article": "E 752",
    "name": "б/у дробилка для древесины и древесных отходов HOHBURG HB 20",
    "brand": "Hohburg",
    "category": "recycling",
    "categoryName": "Прессы и рециклинг",
    "year": 2008,
    "operatingHours": "6 900 ч",
    "power": "45 кВт",
    "weight": "5 400 кг",
    "status": "В наличии (Дюссельдорф)",
    "description": "Тяжелый одновальный шредер Hohburg HB 20 с гидравлическим подпрессовщиком для измельчения поддонов, бруса, ДСП и древесных отходов в технологическую щепу.",
    "specs": {
      "Диаметр ротора": "360 мм",
      "Длина ротора": "1 000 мм",
      "Фракция щепы": "Фракционное сито 20-40 мм",
      "Производительность": "до 3-5 м³/час"
    },
    "image": "assets/images/products/e_752.jpg"
  },
  {
    "id": "e-897",
    "article": "Е 897",
    "name": "б/у двухроторная универсальная дробилка HAMMEL VB",
    "brand": "Hammel",
    "category": "recycling",
    "categoryName": "Прессы и рециклинг",
    "year": 2011,
    "operatingHours": "7 800 ч",
    "power": "Дизель CAT 260 кВт",
    "weight": "19 000 кг",
    "status": "В наличии (Дюссельдорф)",
    "description": "Первичный тихоходный синхронный двухроторный измельчитель Hammel VB. Перемалывает строительный мусор, бревна, шпалы, кузова автомобилей и смешанный металлолом.",
    "specs": {
      "Принцип": "Тихоходные роторы высокого крутящего момента",
      "Длина роторов": "1 750 мм",
      "Привод": "Дизель-гидравлический",
      "Шасси": "Гусеничное мобильное"
    },
    "image": "assets/images/products/e_897.jpg"
  }
];

// Multilingual helpers (ru default, en on /en/, de on /de/)
const LANG = (() => {
  const htmlLang = (document.documentElement.lang || '').toLowerCase();
  if (htmlLang === 'en' || htmlLang === 'de') return htmlLang;
  const p = window.location.pathname;
  if (p.includes('/en/')) return 'en';
  if (p.includes('/de/')) return 'de';
  return 'ru';
})();
const ROOT_PREFIX = document.documentElement.getAttribute('data-root') || '';

const UI_I18N = {
  ru: {
    locale: 'ru-RU',
    shownOf: (a, b) => `Показано позиций: ${a} из ${b}`,
    emptyTitle: 'Ничего не найдено',
    emptyText: q => `По запросу «${q}» оборудование не найдено. Оставьте заявку, и мы найдем необходимый станок в Германии!`,
    emptyBtn: 'Запросить подбор станка',
    onRequest: 'По запросу',
    hoursLbl: 'Наработка:',
    weightLbl: 'Масса:',
    detailsBtn: 'Подробнее',
    quoteBtn: 'Запросить КП',
    yearFmt: y => `${y} г.`,
    locLabel: 'Локация:',
    locVal: 'Склад HGMA Wulf GmbH, Дюссельдорф',
    artLabel: 'Артикул в реестре:',
    ceBadge: '✓ Проверен немецкими инженерами (CE)',
    calcDeliveryBtn: 'Получить расчет стоимости с доставкой',
    openPageBtn: 'Открыть страницу товара',
    specsTitle: 'Технические характеристики:',
    yearRow: 'Год выпуска',
    hoursRow: 'Наработка',
    powerRow: 'Мощность привода',
    weightRow: 'Транспортный вес',
    inquiryTemplate: (name, art) => `Здравствуйте! Прошу предоставить коммерческое предложение и расчет доставки оборудования: ${name} (Арт. ${art}).`,
    daysFmt: (d1, d2) => `${d1}-${d2} дней`,
    costFmt: c => `от ${c.toLocaleString('ru-RU')} €`,
    visaText: 'Включено в договор (3-5 дней)',
    sending: 'Отправка...',
    toastOk: 'Ваша заявка успешно отправлена! Эксперт ASUTEK & HGMA Wulf свяжется с вами в течение 15 минут.',
    toastErr: 'Ошибка отправки заявки. Позвоните нам по номеру +998 99 501 77 88.'
  },
  en: {
    locale: 'en-US',
    shownOf: (a, b) => `Showing ${a} of ${b} items`,
    emptyTitle: 'No equipment found',
    emptyText: q => `No equipment matched "${q}". Submit an inquiry and we will source the required machine in Germany!`,
    emptyBtn: 'Request Machine Sourcing',
    onRequest: 'On request',
    hoursLbl: 'Operating hours:',
    weightLbl: 'Weight:',
    detailsBtn: 'Details',
    quoteBtn: 'Request Quote',
    yearFmt: y => `${y}`,
    locLabel: 'Location:',
    locVal: 'HGMA Wulf GmbH Warehouse, Düsseldorf',
    artLabel: 'Registry Article:',
    ceBadge: '✓ Inspected by German engineers (CE)',
    calcDeliveryBtn: 'Get Price & Delivery Quote',
    openPageBtn: 'Open Product Page',
    specsTitle: 'Technical Specifications:',
    yearRow: 'Year',
    hoursRow: 'Operating hours',
    powerRow: 'Drive power',
    weightRow: 'Transport weight',
    inquiryTemplate: (name, art) => `Hello! Please provide a commercial quotation and delivery calculation for: ${name} (Ref. ${art}).`,
    daysFmt: (d1, d2) => `${d1}-${d2} days`,
    costFmt: c => `from €${c.toLocaleString('en-US')}`,
    visaText: 'Included in contract (3-5 days)',
    sending: 'Sending...',
    toastOk: 'Your request has been sent! An ASUTEK & HGMA Wulf specialist will contact you within 15 minutes.',
    toastErr: 'Submission error. Please call us at +998 99 501 77 88.'
  },
  de: {
    locale: 'de-DE',
    shownOf: (a, b) => `Angezeigt: ${a} von ${b} Positionen`,
    emptyTitle: 'Keine Maschinen gefunden',
    emptyText: q => `Für „${q}“ wurden keine Maschinen gefunden. Senden Sie uns eine Anfrage und wir beschaffen die passende Anlage in Deutschland!`,
    emptyBtn: 'Maschinenauswahl anfragen',
    onRequest: 'Auf Anfrage',
    hoursLbl: 'Betriebsstunden:',
    weightLbl: 'Gewicht:',
    detailsBtn: 'Details',
    quoteBtn: 'Angebot anfordern',
    yearFmt: y => `Bj. ${y}`,
    locLabel: 'Standort:',
    locVal: 'Lager HGMA Wulf GmbH, Düsseldorf',
    artLabel: 'Artikelnummer:',
    ceBadge: '✓ Geprüft von deutschen Ingenieuren (CE)',
    calcDeliveryBtn: 'Preis & Lieferkosten anfragen',
    openPageBtn: 'Produktseite öffnen',
    specsTitle: 'Technische Daten:',
    yearRow: 'Baujahr',
    hoursRow: 'Betriebsstunden',
    powerRow: 'Antriebsleistung',
    weightRow: 'Transportgewicht',
    inquiryTemplate: (name, art) => `Guten Tag! Bitte senden Sie mir ein Angebot inkl. Lieferkalkulation für: ${name} (Art.-Nr. ${art}).`,
    daysFmt: (d1, d2) => `${d1}-${d2} Tage`,
    costFmt: c => `ab ${c.toLocaleString('de-DE')} €`,
    visaText: 'Im Vertrag enthalten (3–5 Tage)',
    sending: 'Wird gesendet...',
    toastOk: 'Ihre Anfrage wurde gesendet! Ein Spezialist von ASUTEK & HGMA Wulf meldet sich innerhalb von 15 Minuten bei Ihnen.',
    toastErr: 'Fehler beim Senden. Bitte rufen Sie uns unter +998 99 501 77 88 an.'
  }
};
const T = UI_I18N[LANG] || UI_I18N.ru;

function pField(item, field) {
  if (!item) return '';
  if (LANG !== 'ru') {
    const locVal = item[`${field}_${LANG}`];
    if (locVal !== undefined && locVal !== null && locVal !== '') return locVal;
    const enVal = item[`${field}_en`];
    if (enVal !== undefined && enVal !== null && enVal !== '') return enVal;
  }
  return item[field] || '';
}

function pSpecs(item) {
  if (!item) return {};
  if (LANG !== 'ru') {
    const locSpecs = item[`specs_${LANG}`];
    if (locSpecs && Object.keys(locSpecs).length) return locSpecs;
    if (item.specs_en && Object.keys(item.specs_en).length) return item.specs_en;
  }
  return item.specs || {};
}

// Document Ready
document.addEventListener('DOMContentLoaded', () => {
  initLanguageSwitcher();
  initCatalog();
  initSearch();
  initCategoryFilter();
  initModals();
  initCalculator();
  initLeadForms();
  initMobileMenu();
});

/**
 * Language switcher state & query param preservation
 */
function initLanguageSwitcher() {
  const btns = document.querySelectorAll('.lang-btn[data-lang]');
  if (!btns.length) return;
  const search = window.location.search || '';
  btns.forEach(btn => {
    const targetLang = btn.getAttribute('data-lang');
    const href = btn.getAttribute('href');
    if (href && search && !href.includes('?')) {
      btn.setAttribute('href', href + search);
    }
    btn.addEventListener('click', () => {
      try {
        localStorage.setItem('asutek_lang', targetLang);
      } catch (err) {
        // ignore storage errors
      }
    });
  });
}

/**
 * Initialize catalog data
 */
async function initCatalog() {
  const container = document.getElementById('products-container');
  if (!container) return;

  // Support ?cat=... query parameter
  const params = new URLSearchParams(window.location.search);
  const urlCat = params.get('cat');
  if (urlCat) {
    activeCategory = urlCat;
    document.querySelectorAll('.pill-btn').forEach(p => {
      p.classList.toggle('active', p.getAttribute('data-category') === activeCategory);
    });
  }

  try {
    const res = await fetch(`${ROOT_PREFIX}data/products.json`);
    if (res.ok) {
      allProducts = await res.json();
    } else {
      allProducts = FALLBACK_PRODUCTS;
    }
  } catch (e) {
    console.log('Using fallback products data:', e);
    allProducts = FALLBACK_PRODUCTS;
  }

  updateCategoryCounts();
  renderProducts();
}

/**
 * Update category filter pill counts dynamically
 */
function updateCategoryCounts() {
  const pills = document.querySelectorAll('.pill-btn');
  if (!pills.length) return;
  const counts = { all: allProducts.length };
  allProducts.forEach(p => {
    counts[p.category] = (counts[p.category] || 0) + 1;
  });
  pills.forEach(pill => {
    const cat = pill.getAttribute('data-category');
    const baseLabel = pill.getAttribute('data-label') || pill.textContent.replace(/\s*\(\d+\)\s*$/, '').trim();
    pill.setAttribute('data-label', baseLabel);
    const cnt = counts[cat] || 0;
    pill.textContent = `${baseLabel} (${cnt})`;
  });
}

/**
 * Render products in catalog grid
 */
function renderProducts() {
  const container = document.getElementById('products-container');
  if (!container) return;

  const filtered = allProducts.filter(item => {
    const matchCategory = (activeCategory === 'all' || item.category === activeCategory);
    const q = searchQuery.toLowerCase().trim();
    const matchQuery = !q ||
      (item.name || '').toLowerCase().includes(q) ||
      (item.name_en || '').toLowerCase().includes(q) ||
      (item.name_de || '').toLowerCase().includes(q) ||
      (item.article || '').toLowerCase().includes(q) ||
      (item.article_en || '').toLowerCase().includes(q) ||
      (item.brand || '').toLowerCase().includes(q) ||
      (item.categoryName || '').toLowerCase().includes(q) ||
      (item.categoryName_en || '').toLowerCase().includes(q) ||
      (item.categoryName_de || '').toLowerCase().includes(q);
    return matchCategory && matchQuery;
  });

  const countEl = document.getElementById('catalog-results-count');
  const isHomePreview = container.hasAttribute('data-home-preview') && activeCategory === 'all' && !searchQuery.trim();
  const toShow = isHomePreview ? filtered.slice(0, 12) : filtered;

  if (countEl) {
    countEl.textContent = T.shownOf(toShow.length, allProducts.length);
  }

  if (filtered.length === 0) {
    container.innerHTML = `
      <div style="grid-column: 1 / -1; text-align: center; padding: 40px; background: #fff; border-radius: 8px;">
        <h3 style="font-family: var(--font-heading); font-size: 20px; color: var(--dark-primary); margin-bottom: 8px;">${T.emptyTitle}</h3>
        <p style="color: #6b7280; font-size: 15px;">${T.emptyText(escapeHtml(searchQuery))}</p>
        <button class="btn btn-gold btn-sm" onclick="openModal('modal-inquiry')" style="margin-top: 16px;">${T.emptyBtn}</button>
      </div>
    `;
    return;
  }

  container.innerHTML = toShow.map(item => {
    const itemName = pField(item, 'name');
    const itemCat = pField(item, 'categoryName');
    const itemStatus = pField(item, 'status');
    const itemHours = pField(item, 'operatingHours') || T.onRequest;
    const itemWeight = pField(item, 'weight') || T.onRequest;
    const specsObj = pSpecs(item);

    const specsPreview = Object.entries(specsObj).slice(0, 3).map(([k, v]) => `
      <div class="spec-row">
        <span class="spec-name">${k}:</span>
        <span class="spec-val">${v}</span>
      </div>
    `).join('');

    const rawYear = item.year;
    const hasYear = rawYear && rawYear !== 'По запросу' && rawYear !== 'On request' && rawYear !== 'Auf Anfrage';
    const yearLabel = hasYear ? ` • ${T.yearFmt(rawYear)}` : '';

    return `
      <div class="product-card" data-id="${item.id}">
        <div class="product-thumb">
          <img src="${ROOT_PREFIX}${item.image}" alt="${escapeHtml(itemName)}" loading="lazy" />
          <span class="badge-article">${pField(item, 'article')}</span>
          <span class="badge-status">${itemStatus}</span>
        </div>
        <div class="product-body">
          <div class="product-cat">${itemCat}${yearLabel}</div>
          <h3 class="product-title"><a href="products/${item.id}.html">${escapeHtml(itemName)}</a></h3>
          
          <div class="product-specs">
            <div class="spec-row">
              <span class="spec-name">${T.hoursLbl}</span>
              <span class="spec-val">${itemHours}</span>
            </div>
            <div class="spec-row">
              <span class="spec-name">${T.weightLbl}</span>
              <span class="spec-val">${itemWeight}</span>
            </div>
            ${specsPreview}
          </div>

          <div class="product-card-actions">
            <button class="btn btn-outline-gold btn-sm" onclick="showProductDetails('${item.id}')">
              ${T.detailsBtn}
            </button>
            <button class="btn btn-hgma btn-sm" onclick="inquireProduct('${item.id}')">
              <span>${T.quoteBtn}</span>
            </button>
          </div>
        </div>
      </div>
    `;
  }).join('');
}

/**
 * Live search filter
 */
function initSearch() {
  const searchInputs = document.querySelectorAll('.catalog-search-input');
  searchInputs.forEach(input => {
    input.addEventListener('input', (e) => {
      searchQuery = e.target.value;
      renderProducts();
    });
  });
}

/**
 * Category filter pills
 */
function initCategoryFilter() {
  const pills = document.querySelectorAll('.pill-btn');
  pills.forEach(pill => {
    pill.addEventListener('click', () => {
      pills.forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      activeCategory = pill.getAttribute('data-category');
      renderProducts();
    });
  });
}

/**
 * Show product details modal
 */
function showProductDetails(id) {
  const product = allProducts.find(p => p.id === id);
  if (!product) return;

  const modal = document.getElementById('modal-product');
  const content = document.getElementById('modal-product-content');
  if (!modal || !content) return;

  const prodName = pField(product, 'name');
  const prodCat = pField(product, 'categoryName');
  const prodDesc = pField(product, 'description');
  const prodHours = pField(product, 'operatingHours');
  const prodPower = pField(product, 'power');
  const prodWeight = pField(product, 'weight');
  const rawYear = product.year;
  const hasYear = rawYear && rawYear !== 'По запросу' && rawYear !== 'On request' && rawYear !== 'Auf Anfrage';
  const yearDisplay = hasYear ? T.yearFmt(rawYear) : T.onRequest;

  const specsList = Object.entries(pSpecs(product)).map(([k, v]) => `
    <tr style="border-bottom: 1px solid #f1f5f9;">
      <td style="padding: 10px; font-weight: 600; color: #4b5563; width: 40%;">${k}</td>
      <td style="padding: 10px; color: #111827; font-weight: 600;">${v}</td>
    </tr>
  `).join('');

  content.innerHTML = `
    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 25px; margin-bottom: 25px;">
      <div>
        <img src="${ROOT_PREFIX}${product.image}" alt="${escapeHtml(prodName)}" style="width: 100%; border-radius: 6px; object-fit: cover; height: 260px;" />
        <div style="margin-top: 15px; background: #f8fafc; padding: 12px; border-radius: 6px; font-size: 13px;">
          <div style="color: #64748b; margin-bottom: 4px;"><strong>${T.locLabel}</strong> ${T.locVal}</div>
          <div style="color: #64748b; margin-bottom: 4px;"><strong>${T.artLabel}</strong> ${pField(product, 'article')}</div>
          <div style="color: #10b981; font-weight: 600;">${T.ceBadge}</div>
        </div>
      </div>
      <div>
        <div style="font-size: 12px; font-weight: 700; color: var(--accent); text-transform: uppercase;">${prodCat}</div>
        <h2 style="font-family: var(--font-heading); font-size: 22px; color: var(--dark-primary); margin: 6px 0 14px 0; text-transform: uppercase;">
          ${escapeHtml(prodName)}
        </h2>
        <p style="font-size: 14px; color: #4b5563; line-height: 1.6; margin-bottom: 15px;">
          ${escapeHtml(prodDesc)}
        </p>
        <button class="btn btn-gold btn-sm" style="width: 100%;" onclick="inquireProduct('${product.id}')">
          ${T.calcDeliveryBtn}
        </button>
        <a href="products/${product.id}.html" class="btn btn-outline-gold btn-sm" style="width: 100%; margin-top: 8px;">
          ${T.openPageBtn}
        </a>
      </div>
    </div>

    <h4 style="font-family: var(--font-heading); font-size: 18px; text-transform: uppercase; margin-bottom: 10px;">
      ${T.specsTitle}
    </h4>
    <table style="width: 100%; border-collapse: collapse; font-size: 13.5px; background: #ffffff;">
      <tbody>
        <tr style="border-bottom: 1px solid #f1f5f9;">
          <td style="padding: 10px; font-weight: 600; color: #4b5563;">${T.yearRow}</td>
          <td style="padding: 10px; color: #111827; font-weight: 600;">${yearDisplay}</td>
        </tr>
        <tr style="border-bottom: 1px solid #f1f5f9;">
          <td style="padding: 10px; font-weight: 600; color: #4b5563;">${T.hoursRow}</td>
          <td style="padding: 10px; color: #111827; font-weight: 600;">${prodHours}</td>
        </tr>
        <tr style="border-bottom: 1px solid #f1f5f9;">
          <td style="padding: 10px; font-weight: 600; color: #4b5563;">${T.powerRow}</td>
          <td style="padding: 10px; color: #111827; font-weight: 600;">${prodPower}</td>
        </tr>
        <tr style="border-bottom: 1px solid #f1f5f9;">
          <td style="padding: 10px; font-weight: 600; color: #4b5563;">${T.weightRow}</td>
          <td style="padding: 10px; color: #111827; font-weight: 600;">${prodWeight}</td>
        </tr>
        ${specsList}
      </tbody>
    </table>
  `;

  openModal('modal-product');
}

/**
 * Open quote modal pre-filled with product info
 */
function inquireProduct(id) {
  closeModal('modal-product');
  const product = allProducts.find(p => p.id === id);
  const inputMsg = document.getElementById('inquiry-message');
  if (product && inputMsg) {
    inputMsg.value = T.inquiryTemplate(pField(product, 'name'), pField(product, 'article'));
  }
  openModal('modal-inquiry');
}

/**
 * Modals initialization
 */
function initModals() {
  document.querySelectorAll('.modal-close').forEach(btn => {
    btn.addEventListener('click', () => {
      const modal = btn.closest('.modal-overlay');
      if (modal) modal.classList.remove('active');
    });
  });

  document.querySelectorAll('.modal-overlay').forEach(overlay => {
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) {
        overlay.classList.remove('active');
      }
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      document.querySelectorAll('.modal-overlay.active').forEach(m => m.classList.remove('active'));
    }
  });
}

function openModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) modal.classList.add('active');
}

function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) modal.classList.remove('active');
}

/**
 * Interactive Shipping Calculator
 */
function initCalculator() {
  const weightInput = document.getElementById('calc-weight');
  const destSelect = document.getElementById('calc-destination');
  const typeSelect = document.getElementById('calc-type');

  if (!weightInput || !destSelect) return;

  function updateEstimate() {
    const weight = parseFloat(weightInput.value) || 5;
    const dest = destSelect.value;
    
    let days = 14;
    let baseRate = 220;
    
    if (dest === 'msk') { days = 12; baseRate = 180; }
    else if (dest === 'spb') { days = 10; baseRate = 170; }
    else if (dest === 'ural') { days = 16; baseRate = 240; }
    else if (dest === 'siberia') { days = 22; baseRate = 310; }
    else if (dest === 'kz') { days = 18; baseRate = 270; }
    else if (dest === 'uz') { days = 21; baseRate = 290; }

    const costEur = Math.round(weight * baseRate + 1200);

    const elDays = document.getElementById('calc-res-days');
    const elCost = document.getElementById('calc-res-cost');
    const elVisa = document.getElementById('calc-res-visa');

    if (elDays) elDays.textContent = T.daysFmt(days, days + 4);
    if (elCost) elCost.textContent = T.costFmt(costEur);
    if (elVisa) elVisa.textContent = T.visaText;
  }

  weightInput.addEventListener('input', updateEstimate);
  destSelect.addEventListener('change', updateEstimate);
  if (typeSelect) typeSelect.addEventListener('change', updateEstimate);

  updateEstimate();
}

// Google Apps Script proxy endpoint (keeps Telegram bot token hidden from client code)
const TG_PROXY_URL = 'https://script.google.com/macros/s/AKfycbz0Lojh0dtFSijliuZkTTBvzyWPtrXByb5eEp0MurCLiVKciln0sFxq_osnyYKaXa9M9g/exec';

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

/**
 * Handle lead forms & toast notification
 */
function initLeadForms() {
  const forms = document.querySelectorAll('.ajax-lead-form');
  forms.forEach(form => {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();

      const submitBtn = form.querySelector('button[type="submit"]');
      const originalHtml = submitBtn ? submitBtn.innerHTML : '';
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = T.sending;
      }

      const formData = new FormData(form);
      const dataObj = Object.fromEntries(formData.entries());
      dataObj.timestamp = new Date().toISOString();

      let formKind = dataObj.form_type;
      if (!formKind) {
        if (form.closest('#modal-callback')) formKind = 'callback';
        else if (form.closest('#modal-inquiry')) formKind = 'quote_inquiry';
        else formKind = 'lead';
      }

      const titleMap = {
        callback: '📞 <b>Заказ обратного звонка — ASUTEK</b>',
        quote_inquiry: '🏭 <b>Запрос КП / подбор оборудования — ASUTEK</b>',
        contacts_form: '✉️ <b>Сообщение со страницы Контакты — ASUTEK</b>',
        lead: '📩 <b>Новая заявка с сайта ASUTEK</b>'
      };

      const lines = [titleMap[formKind] || titleMap.lead, ''];
      if (LANG !== 'ru') lines.push(`🌍 <b>Язык сайта:</b> ${LANG.toUpperCase()}`);
      if (dataObj.name) lines.push(`👤 <b>Имя:</b> ${escapeHtml(dataObj.name)}`);
      if (dataObj.phone) lines.push(`📱 <b>Телефон:</b> ${escapeHtml(dataObj.phone)}`);
      if (dataObj.email) lines.push(`📧 <b>E-Mail:</b> ${escapeHtml(dataObj.email)}`);
      if (dataObj.message) lines.push(`📝 <b>Сообщение:</b> ${escapeHtml(dataObj.message)}`);
      lines.push('');
      lines.push(`🌐 <b>Страница:</b> ${escapeHtml(window.location.href)}`);
      lines.push(`🕒 <b>Время:</b> ${escapeHtml(new Date().toLocaleString('ru-RU'))}`);

      try {
        const stored = JSON.parse(localStorage.getItem('hgma_partner_leads') || '[]');
        stored.push(dataObj);
        localStorage.setItem('hgma_partner_leads', JSON.stringify(stored));
      } catch (err) {
        console.error('LocalStorage write error:', err);
      }

      try {
        const res = await fetch(TG_PROXY_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify({ text: lines.join('\n') })
        });
        const result = await res.json();
        if (!res.ok || !result.ok) {
          throw new Error(result.error || result.description || 'Proxy API error');
        }

        document.querySelectorAll('.modal-overlay.active').forEach(m => m.classList.remove('active'));
        showToast(T.toastOk);
        form.reset();
      } catch (err) {
        console.error('Telegram send error:', err);
        showToast(T.toastErr, true);
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.innerHTML = originalHtml;
        }
      }
    });
  });
}

/**
 * Toast Notice Alert
 */
function showToast(message, isError = false) {
  let toast = document.getElementById('toast-notice');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toast-notice';
    toast.className = 'toast-notice';
    document.body.appendChild(toast);
  }
  toast.style.background = isError ? '#dc2626' : '#10b981';
  toast.innerHTML = isError
    ? `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
        <circle cx="12" cy="12" r="10"></circle>
        <line x1="15" y1="9" x2="9" y2="15"></line>
        <line x1="9" y1="9" x2="15" y2="15"></line>
      </svg>
      <span>${message}</span>`
    : `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
        <polyline points="22 4 12 14.01 9 11.01"></polyline>
      </svg>
      <span>${message}</span>`;
  toast.classList.add('show');
  setTimeout(() => {
    toast.classList.remove('show');
  }, 4500);
}

/**
 * Mobile navigation menu drawer
 */
function initMobileMenu() {
  const toggle = document.querySelector('.mobile-toggle');
  const menu = document.querySelector('.nav-menu');
  if (!toggle || !menu) return;

  toggle.addEventListener('click', () => {
    menu.classList.toggle('active');
  });

  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      menu.classList.remove('active');
    });
  });
}

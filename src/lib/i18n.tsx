import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type Lang = "ru" | "en" | "ba";
export const LANGS: { id: Lang; label: string }[] = [
  { id: "ru", label: "RU" },
  { id: "en", label: "EN" },
  { id: "ba", label: "БА" },
];

const ru = {
  nav: { services: "Услуги", objects: "Объекты", about: "О нас", contact: "Заявка", privacy: "Конфиденциальность", terms: "Соглашение" },
  hero: {
    kicker: "Агентство недвижимости · Кумертау",
    title1: "Ваш новый дом",
    title2: "взлетает здесь",
    text: "Покупка, продажа и аренда квартир и домов в Кумертау и окрестностях. Проверяем юридическую чистоту, помогаем с ипотекой и сопровождаем сделку до ключей.",
    cta: "Подобрать недвижимость",
    cta2: "Смотреть объекты",
  },
  stats: [
    ["12+", "лет на рынке"],
    ["850+", "закрытых сделок"],
    ["100%", "юридическая проверка"],
    ["24 ч", "первый ответ"],
  ],
  services: {
    title: "Что мы делаем",
    items: [
      ["Покупка", "Подбор квартиры или дома под ваш бюджет, показы и торг с продавцом."],
      ["Продажа", "Оценка, профессиональные фото, реклама и поиск покупателя."],
      ["Аренда", "Надёжные арендаторы и проверенные собственники, договор под ключ."],
      ["Ипотека", "Одобрение в банках-партнёрах, господдержка и семейная ипотека."],
      ["Юрпроверка", "Проверка истории объекта, обременений и документов собственника."],
      ["Сопровождение", "Безопасные расчёты, регистрация сделки и передача ключей."],
    ],
  },
  objects: {
    title: "Направления",
    items: [
      ["Квартиры во вторичке", "Готовое жильё во всех районах города"],
      ["Частные дома", "Дома с участками в Кумертау и пригороде"],
      ["Новостройки", "Квартиры от застройщиков без комиссии"],
    ],
  },
  about: {
    kicker: "Руководитель агентства",
    title: "Лично отвечаю за каждую сделку",
    text: "«Самолет плюс» — это команда, которая знает Кумертау изнутри. Мы ценим ваше время и деньги, поэтому работаем прозрачно: фиксированные условия в договоре и честная оценка рынка.",
    quote: "Недвижимость — это не квадратные метры, а новая глава вашей жизни.",
  },
  form: {
    title: "Оставьте заявку",
    text: "Перезвоним в течение рабочего дня и бесплатно проконсультируем.",
    name: "Ваше имя",
    phone: "Телефон",
    email: "Email (необязательно)",
    message: "Комментарий",
    interest: "Что вас интересует",
    interests: { buy: "Купить", sell: "Продать", rent: "Аренда", mortgage: "Ипотека", other: "Другое" },
    captcha: "Проверка: сколько будет",
    captchaWrong: "Неверный ответ на проверку, попробуйте ещё раз",
    send: "Отправить заявку",
    sending: "Отправляем…",
    ok: "Спасибо! Заявка отправлена, мы скоро свяжемся с вами.",
    fail: "Не удалось отправить. Попробуйте позже или напишите нам на почту.",
    invalid: "Проверьте имя и телефон",
    consentLead:
      "Я даю согласие на обработку моих персональных данных (имя, телефон, email, комментарий) с целью получения обратного звонка и консультации по подбору, покупке, продаже или аренде недвижимости.",
    consentPrivacy:
      "Я даю согласие на обработку указанных данных с целью рассмотрения и исполнения моего запроса об удалении данных или отзыве согласия.",
    policy: "Политика конфиденциальности",
    revoke: "Отозвать согласие можно в любой момент",
    needConsent: "Отметьте согласие на обработку данных",
  },
  footer: {
    contacts: "Контакты",
    inn: "ИНН",
    rights: "Все права защищены.",
    cookies: "Настройки cookie",
    docs: "Документы",
  },
  cookie: {
    text: "Мы используем cookie и похожие технологии. Технические нужны для работы сайта, аналитические и маркетинговые — только с вашего согласия.",
    accept: "Принять все",
    reject: "Отказать",
    settings: "Настройки",
    save: "Сохранить выбор",
    technical: "Технические",
    technicalDesc: "Обеспечивают работу сайта и запоминают ваш выбор. Всегда включены.",
    analytics: "Аналитические",
    analyticsDesc: "Подсчёт посещений и действий на сайте для его улучшения (сервис Lovable).",
    marketing: "Маркетинговые",
    marketingDesc: "Показ релевантной рекламы. Сейчас не используются, но вы можете заранее запретить их.",
    gpc: "Ваш браузер передаёт сигнал «не отслеживать», поэтому необязательные cookie отключены.",
    more: "Подробнее в",
  },
  legal: {
    ruOnly: "",
    privacyTitle: "Политика конфиденциальности",
    termsTitle: "Пользовательское соглашение",
    requestTitle: "Удаление данных и отзыв согласия",
    requestText: "Заполните форму — мы удалим ваши данные или прекратим их обработку в течение 10 рабочих дней и сообщим об этом.",
    requestType: "Тип запроса",
    requests: { delete: "Удалить мои данные", withdraw: "Отозвать согласие", access: "Узнать, какие данные хранятся" },
    back: "На главную",
  },
};

type Dict = typeof ru;

const en: Dict = {
  nav: { services: "Services", objects: "Listings", about: "About", contact: "Request", privacy: "Privacy", terms: "Terms" },
  hero: {
    kicker: "Real estate agency · Kumertau",
    title1: "Your new home",
    title2: "takes off here",
    text: "Buying, selling and renting apartments and houses in Kumertau and nearby. We check legal history, help with mortgages and guide the deal all the way to the keys.",
    cta: "Find a property",
    cta2: "View listings",
  },
  stats: [
    ["12+", "years on the market"],
    ["850+", "closed deals"],
    ["100%", "legal checks"],
    ["24 h", "first reply"],
  ],
  services: {
    title: "What we do",
    items: [
      ["Buying", "Apartments and houses matched to your budget, viewings and negotiation."],
      ["Selling", "Valuation, professional photos, advertising and finding a buyer."],
      ["Renting", "Reliable tenants and verified owners, turnkey contracts."],
      ["Mortgage", "Approval with partner banks, state and family programs."],
      ["Legal check", "Property history, encumbrances and owner documents."],
      ["Deal support", "Safe payments, registration and handing over the keys."],
    ],
  },
  objects: {
    title: "Directions",
    items: [
      ["Resale apartments", "Ready homes in every district of the city"],
      ["Private houses", "Houses with land in Kumertau and suburbs"],
      ["New buildings", "Developer apartments with no commission"],
    ],
  },
  about: {
    kicker: "Head of the agency",
    title: "I personally answer for every deal",
    text: "Samolet Plus is a team that knows Kumertau from the inside. We value your time and money, so we work transparently: fixed terms in the contract and an honest market valuation.",
    quote: "Real estate isn't square meters — it's a new chapter of your life.",
  },
  form: {
    title: "Leave a request",
    text: "We'll call you back within a business day for a free consultation.",
    name: "Your name",
    phone: "Phone",
    email: "Email (optional)",
    message: "Comment",
    interest: "You are interested in",
    interests: { buy: "Buying", sell: "Selling", rent: "Renting", mortgage: "Mortgage", other: "Other" },
    captcha: "Check: what is",
    captchaWrong: "Wrong check answer, please try again",
    send: "Send request",
    sending: "Sending…",
    ok: "Thank you! Your request was sent, we'll contact you soon.",
    fail: "Couldn't send. Please try later or email us.",
    invalid: "Please check your name and phone",
    consentLead:
      "I consent to the processing of my personal data (name, phone, email, comment) in order to receive a call back and a consultation on finding, buying, selling or renting property.",
    consentPrivacy:
      "I consent to the processing of this data in order to review and fulfil my request to delete data or withdraw consent.",
    policy: "Privacy Policy",
    revoke: "You can withdraw consent at any time",
    needConsent: "Please tick the consent box",
  },
  footer: { contacts: "Contacts", inn: "TIN (INN)", rights: "All rights reserved.", cookies: "Cookie settings", docs: "Documents" },
  cookie: {
    text: "We use cookies and similar technologies. Technical ones keep the site working; analytics and marketing only with your consent.",
    accept: "Accept all",
    reject: "Reject",
    settings: "Settings",
    save: "Save choice",
    technical: "Technical",
    technicalDesc: "Keep the site working and remember your choice. Always on.",
    analytics: "Analytics",
    analyticsDesc: "Counting visits and actions to improve the site (provided by Lovable).",
    marketing: "Marketing",
    marketingDesc: "Relevant advertising. Not used now, but you can refuse in advance.",
    gpc: "Your browser sends a 'do not track' signal, so optional cookies are off.",
    more: "Details in the",
  },
  legal: {
    ruOnly: "The legally binding version of this document is in Russian.",
    privacyTitle: "Privacy Policy",
    termsTitle: "User Agreement",
    requestTitle: "Delete data or withdraw consent",
    requestText: "Fill in the form — we will delete your data or stop processing it within 10 business days and let you know.",
    requestType: "Request type",
    requests: { delete: "Delete my data", withdraw: "Withdraw consent", access: "What data do you hold" },
    back: "Home",
  },
};

const ba: Dict = {
  nav: { services: "Хеҙмәттәр", objects: "Объекттар", about: "Беҙ тураһында", contact: "Ғариза", privacy: "Серлелек", terms: "Килешеү" },
  hero: {
    kicker: "Күсемһеҙ милек агентлығы · Күмертау",
    title1: "Һеҙҙең яңы йортоғоҙ",
    title2: "бында осоп китә",
    text: "Күмертауҙа һәм тирә-яҡта фатирҙар һәм йорттар һатып алыу, һатыу һәм ҡуртымға алыу. Юридик таҙалыҡты тикшерәбеҙ, ипотека менән ярҙам итәбеҙ һәм асҡыстарға тиклем оҙатабыҙ.",
    cta: "Күсемһеҙ милек һайларға",
    cta2: "Объекттарҙы ҡарарға",
  },
  stats: [
    ["12+", "йыл баҙарҙа"],
    ["850+", "тамамланған килешеү"],
    ["100%", "юридик тикшереү"],
    ["24 сәғ", "беренсе яуап"],
  ],
  services: {
    title: "Беҙ нимә эшләйбеҙ",
    items: [
      ["Һатып алыу", "Бюджетығыҙға фатир йәки йорт һайлау, күрһәтеүҙәр һәм һатыусы менән һөйләшеү."],
      ["Һатыу", "Баһалау, профессиональ фотолар, реклама һәм һатып алыусы эҙләү."],
      ["Ҡуртым", "Ышаныслы ҡуртымсылар һәм тикшерелгән милекселәр."],
      ["Ипотека", "Партнёр банктарҙа хупланыу, дәүләт һәм ғаилә ипотекаһы."],
      ["Юридик тикшереү", "Объект тарихын, йөкләмәләрҙе һәм документтарҙы тикшереү."],
      ["Оҙатыу", "Хәүефһеҙ иҫәп-хисап, теркәү һәм асҡыстарҙы тапшырыу."],
    ],
  },
  objects: {
    title: "Йүнәлештәр",
    items: [
      ["Икенсел фатирҙар", "Ҡаланың бөтә райондарында әҙер торлаҡ"],
      ["Шәхси йорттар", "Күмертауҙа һәм ҡала янында ер участкалы йорттар"],
      ["Яңы йорттар", "Төҙөүселәрҙән комиссияһыҙ фатирҙар"],
    ],
  },
  about: {
    kicker: "Агентлыҡ етәксеһе",
    title: "Һәр килешеү өсөн шәхсән яуап бирәм",
    text: "«Самолет плюс» — Күмертауҙы эстән белгән команда. Беҙ һеҙҙең ваҡытығыҙҙы һәм аҡсағыҙҙы ҡәҙерләйбеҙ, шуға асыҡ эшләйбеҙ: килешеүҙә нығытылған шарттар һәм баҙарҙы намыҫлы баһалау.",
    quote: "Күсемһеҙ милек — квадрат метрҙар түгел, ә тормошоғоҙҙоң яңы бите.",
  },
  form: {
    title: "Ғариза ҡалдырығыҙ",
    text: "Эш көнө эсендә шылтыратып, бушлай кәңәш бирербеҙ.",
    name: "Исемегеҙ",
    phone: "Телефон",
    email: "Email (мотлаҡ түгел)",
    message: "Аңлатма",
    interest: "Һеҙҙе нимә ҡыҙыҡһындыра",
    interests: { buy: "Һатып алыу", sell: "Һатыу", rent: "Ҡуртым", mortgage: "Ипотека", other: "Башҡа" },
    captcha: "Тикшереү: нисә була",
    captchaWrong: "Тикшереүгә яуап дөрөҫ түгел, ҡабатлап ҡарағыҙ",
    send: "Ғариза ебәрергә",
    sending: "Ебәрәбеҙ…",
    ok: "Рәхмәт! Ғариза ебәрелде, тиҙҙән бәйләнешкә сығырбыҙ.",
    fail: "Ебәреп булманы. Һуңыраҡ ҡабатлағыҙ йәки почтаға яҙығыҙ.",
    invalid: "Исемде һәм телефонды тикшерегеҙ",
    consentLead:
      "Кире шылтыратыу һәм күсемһеҙ милекте һайлау, һатып алыу, һатыу йәки ҡуртымға алыу буйынса кәңәш алыу маҡсатында шәхси мәғлүмәттәремде (исем, телефон, email, аңлатма) эшкәртеүгә ризалыҡ бирәм.",
    consentPrivacy: "Мәғлүмәтте юйыу йәки ризалыҡты кире алыу тураһындағы үтенесемде ҡарау һәм үтәү маҡсатында был мәғлүмәтте эшкәртеүгә ризалыҡ бирәм.",
    policy: "Серлелек сәйәсәте",
    revoke: "Ризалыҡты теләһә ҡасан кире алырға мөмкин",
    needConsent: "Мәғлүмәт эшкәртеүгә ризалыҡты билдәләгеҙ",
  },
  footer: { contacts: "Бәйләнеш", inn: "ИНН", rights: "Бөтә хоҡуҡтар яҡланған.", cookies: "Cookie көйләүҙәре", docs: "Документтар" },
  cookie: {
    text: "Беҙ cookie һәм оҡшаш технологиялар ҡулланабыҙ. Техник cookie сайт эше өсөн кәрәк, аналитик һәм маркетинг cookie — һеҙҙең ризалыҡ менән генә.",
    accept: "Барыһын ҡабул итергә",
    reject: "Баш тартырға",
    settings: "Көйләүҙәр",
    save: "Һайлауҙы һаҡларға",
    technical: "Техник",
    technicalDesc: "Сайт эшен тәьмин итә һәм һайлауығыҙҙы хәтерләй. Һәр ваҡыт ҡабыҙылған.",
    analytics: "Аналитик",
    analyticsDesc: "Сайтты яҡшыртыу өсөн килеүҙәрҙе һәм ғәмәлдәрҙе иҫәпләү (Lovable хеҙмәте).",
    marketing: "Маркетинг",
    marketingDesc: "Урынлы реклама күрһәтеү. Хәҙер ҡулланылмай, әммә алдан тыйырға мөмкин.",
    gpc: "Браузерығыҙ «күҙәтмәҫкә» сигналын ебәрә, шуға мотлаҡ булмаған cookie һүндерелгән.",
    more: "Ентеклерәк:",
  },
  legal: {
    ruOnly: "Документтың юридик көскә эйә булған версияһы — рус телендә.",
    privacyTitle: "Серлелек сәйәсәте",
    termsTitle: "Ҡулланыусы килешеүе",
    requestTitle: "Мәғлүмәтте юйыу һәм ризалыҡты кире алыу",
    requestText: "Форманы тултырығыҙ — 10 эш көнө эсендә мәғлүмәтегеҙҙе юйырбыҙ йәки эшкәртеүҙе туҡтатырбыҙ һәм хәбәр итербеҙ.",
    requestType: "Үтенес төрө",
    requests: { delete: "Мәғлүмәтемде юйырға", withdraw: "Ризалыҡты кире алырға", access: "Ниндәй мәғлүмәт һаҡлана" },
    back: "Баш биткә",
  },
};

const DICTS: Record<Lang, Dict> = { ru, en, ba };

const Ctx = createContext<{ lang: Lang; t: Dict; setLang: (l: Lang) => void }>({ lang: "ru", t: ru, setLang: () => {} });

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("ru");
  useEffect(() => {
    const saved = localStorage.getItem("lang");
    if (saved === "en" || saved === "ba" || saved === "ru") setLangState(saved);
  }, []);
  useEffect(() => {
    document.documentElement.lang = lang === "ba" ? "ba" : lang;
  }, [lang]);
  const setLang = (l: Lang) => {
    setLangState(l);
    localStorage.setItem("lang", l);
  };
  return <Ctx.Provider value={{ lang, t: DICTS[lang], setLang }}>{children}</Ctx.Provider>;
}

export const useI18n = () => useContext(Ctx);

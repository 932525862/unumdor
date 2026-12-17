import type { Lang } from './i18n';

export const supportedLanguages: Lang[] = ['uz', 'ru', 'en'];

export function normalizeLang(value: unknown): Lang {
  return value === 'ru' || value === 'en' ? value : 'uz';
}

export function localizedPath(path: string, lang: Lang) {
  return lang === 'uz' ? path : `${path}?lang=${lang}`;
}

type LocalizedText = Record<Lang, string>;
export type SeoCopy = { title: LocalizedText; description: LocalizedText };
const l = (uz: string, ru: string, en: string): LocalizedText => ({ uz, ru, en });
const copy = (title: LocalizedText, description: LocalizedText): SeoCopy => ({ title, description });

export function languageLinks(path: string, lang: Lang) {
  return [
    { rel: 'canonical', href: localizedPath(path, lang) },
    ...supportedLanguages.map((language) => ({
      rel: 'alternate',
      hrefLang: language === 'uz' ? 'uz-UZ' : language === 'ru' ? 'ru-RU' : 'en',
      href: localizedPath(path, language),
    })),
    { rel: 'alternate', hrefLang: 'x-default', href: path },
  ];
}

export function createSeoHead(path: string, lang: Lang, seo: SeoCopy, type: 'website' | 'product' = 'website') {
  const title = seo.title[lang];
  const description = seo.description[lang];
  return {
    meta: [
      { title },
      { name: 'description', content: description },
      { property: 'og:title', content: title },
      { property: 'og:description', content: description },
      { property: 'og:type', content: type },
      { property: 'og:url', content: localizedPath(path, lang) },
      { property: 'og:locale', content: lang === 'uz' ? 'uz_UZ' : lang === 'ru' ? 'ru_RU' : 'en_US' },
      { name: 'twitter:card', content: 'summary_large_image' },
    ],
    links: languageLinks(path, lang),
  };
}

export type StaticSeoPath = '/' | '/about' | '/gallery' | '/delivery' | '/contact';
const staticSeo: Record<StaticSeoPath, SeoCopy> = {
  '/': copy(
    l('UNUMDOR — tuproq va substratlar', 'UNUMDOR — грунты и субстраты для растений', 'UNUMDOR — Soils & Substrates for Plants'),
    l(
      'O‘simliklar uchun tuproq, vermikulit, perlit, biogumus va tabiiy substratlar. UNUMDOR mahsulotlarini Uzum Market orqali xarid qiling.',
      'Грунты, вермикулит, перлит, биогумус и природные субстраты для растений. Продукция UNUMDOR доступна на Uzum Market.',
      'Soils, vermiculite, perlite, vermicompost and natural substrates for plants. Shop UNUMDOR products on Uzum Market.',
    ),
  ),
  '/about': copy(
    l('UNUMDOR haqida — tabiiy parvarish va bog‘chamiz', 'О UNUMDOR — забота о растениях и наш сад', 'About UNUMDOR — Plant Care & Our Garden'),
    l(
      'UNUMDOR mahsulotlari, sifatga yondashuvimiz va o‘z mahsulotlarimizdan foydalanib yaratilgan kichik manzarali bog‘chamiz haqida.',
      'Узнайте о продукции UNUMDOR, нашем подходе к качеству и небольшом декоративном саду, созданном с использованием наших продуктов.',
      'Discover UNUMDOR products, our approach to quality and the small ornamental garden created using our own products.',
    ),
  ),
  '/gallery': copy(
    l('UNUMDOR galereyasi — mahsulotlar va bog‘cha', 'Галерея UNUMDOR — продукты и наш сад', 'UNUMDOR Gallery — Products & Garden'),
    l(
      'UNUMDOR tuproqlari, tabiiy minerallari, organik komponentlari va kompaniyaning yashil bog‘chasidan haqiqiy fotosuratlar.',
      'Реальные фотографии грунтов, природных минералов, органических компонентов UNUMDOR и зелёного сада компании.',
      'Real photographs of UNUMDOR soils, natural minerals, organic components and the company’s green garden.',
    ),
  ),
  '/delivery': copy(
    l('Yetkazib berish — UNUMDOR Uzum Market’da', 'Доставка UNUMDOR — заказ на Uzum Market', 'UNUMDOR Delivery — Order on Uzum Market'),
    l(
      'UNUMDOR mahsulotlarini Uzum Market orqali buyurtma qiling. Manzil yoki olish punktini tanlang; muddat va narx buyurtmada ko‘rsatiladi.',
      'Закажите продукцию UNUMDOR на Uzum Market. Выберите адрес или пункт выдачи; сроки и стоимость указаны при оформлении.',
      'Order UNUMDOR products through Uzum Market. Choose an address or pickup point; timing and cost appear at checkout.',
    ),
  ),
  '/contact': copy(
    l('UNUMDOR kontaktlari — Piskent, Toshkent', 'Контакты UNUMDOR — Пскент, Ташкентская область', 'Contact UNUMDOR — Piskent, Tashkent Region'),
    l(
      'UNUMDOR bilan bog‘laning: telefon, Telegram, Piskent tumanidagi manzil va o‘simlik mahsulotlarini tanlash bo‘yicha maslahat.',
      'Свяжитесь с UNUMDOR: телефон, Telegram, адрес в Пскентском районе и помощь с выбором продуктов для растений.',
      'Contact UNUMDOR by phone or Telegram, find our Piskent address and get help choosing products for your plants.',
    ),
  ),
};

export function staticPageHead(path: StaticSeoPath, lang: Lang) {
  return createSeoHead(path, lang, staticSeo[path]);
}

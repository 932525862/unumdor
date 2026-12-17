import type { Lang } from "./i18n";
import type { Product } from "./products";
import { createSeoHead, localizedPath, type SeoCopy } from "./seo";

const l = (uz: string, ru: string, en: string): Record<Lang, string> => ({ uz, ru, en });
const seo = (title: Record<Lang, string>, description: Record<Lang, string>): SeoCopy => ({
  title,
  description,
});

const productSeo: Record<string, SeoCopy> = {
  "product-0": seo(
    l(
      "O‘simliklar uchun vermikulit — UNUMDOR",
      "Вермикулит для растений и рассады — UNUMDOR",
      "Vermiculite for Plants & Seedlings — UNUMDOR",
    ),
    l(
      "Tabiiy vermikulit tuproqda namlik va havo almashinuvini yaxshilaydi. Ko‘chat, urug‘ va qalamchalar uchun qo‘llash miqdorlari.",
      "Природный вермикулит удерживает влагу и улучшает воздухообмен. Инструкция для рассады, семян, черенков и комнатных растений.",
      "Natural vermiculite retains moisture and improves soil aeration. See how to use it for seedlings, seeds, cuttings and indoor plants.",
    ),
  ),
  "product-1": seo(
    l(
      "Biogumus 5L — o‘simliklar uchun oziqlantiruvchi substrat | UNUMDOR",
      "Биогумус 5 л — питательный субстрат для растений | UNUMDOR",
      "Biogumus 5L — Nourishing Substrate for Plants | UNUMDOR",
    ),
    l(
      "Sabzavot, mevali, rezavor, manzarali va xona o‘simliklari uchun UNUMDOR® biogumus substrati. Tarkibi, qo‘llash usullari va texnik ko‘rsatkichlari.",
      "Субстрат UNUMDOR® с биогумусом для овощных, плодовых, ягодных, декоративных и комнатных растений. Состав, применение и характеристики.",
      "UNUMDOR® vermicompost substrate for vegetables, fruit, berries, ornamental and indoor plants. Explore its ingredients, use and specifications.",
    ),
  ),
  "product-2": seo(
    l(
      "Universal Biogumus — sabzavot va xona o‘simliklari uchun | UNUMDOR",
      "Универсальный биогумус для растений — UNUMDOR",
      "Universal Biogumus Soil for Plants — UNUMDOR",
    ),
    l(
      "UNUMDOR® Biogumus — sabzavot, mevali, rezavor, manzarali va xona o‘simliklari uchun tayyor tuproq aralashmasi. Tarkibi, qo‘llash usullari va agrotexnik ko‘rsatkichlari.",
      "Готовая почвенная смесь UNUMDOR® Биогумус для овощных, плодовых, ягодных, декоративных и комнатных растений. Состав, применение и характеристики.",
      "Ready-to-use UNUMDOR® Biogumus soil mix for vegetables, fruit, berries, ornamental and indoor plants. Explore its composition, use and specifications.",
    ),
  ),
  "product-3": seo(
    l(
      "Seolit UNUMDOR® — tuproqni yaxshilovchi tabiiy mineral",
      "Цеолит UNUMDOR® — природный минерал для улучшения почвы",
      "UNUMDOR® Zeolite — Natural Mineral for Soil Improvement",
    ),
    l(
      "UNUMDOR® Seolit namlik va oziqa elementlarini saqlashga, tuproq strukturasini yaxshilashga yordam beradi. Granulalar, qo‘llash bo‘yicha tavsiyalar va 10–30% aralashtirish miqdori.",
      "Цеолит UNUMDOR® помогает удерживать влагу и питательные элементы и улучшать структуру почвы. Размер гранул, рекомендации по применению и дозировка 10–30%.",
      "UNUMDOR® Zeolite helps retain moisture and nutrients and improve soil structure. See granule sizes, usage guidance and the 10–30% mixing ratio.",
    ),
  ),
  "product-4": seo(
    l(
      "Agroperlit UNUMDOR® — tuproq aeratsiyasi va drenaj uchun",
      "Агроперлит UNUMDOR® для аэрации и дренажа почвы",
      "UNUMDOR® Agroperlite for Soil Aeration & Drainage",
    ),
    l(
      "UNUMDOR® Agroperlit tuproqni yumshatish, aeratsiya, drenaj va ildiz o‘sishiga yordam beradi. Granula o‘lchamlari, qo‘llanilish sohalari hamda xona o‘simliklari, ko‘chatlar va sukkulentlar uchun tavsiyalar.",
      "Агроперлит UNUMDOR® помогает разрыхлить почву, улучшить аэрацию, дренаж и условия для корней. Размер гранул, области применения и рекомендации для комнатных растений, рассады и суккулентов.",
      "UNUMDOR® Agroperlite helps loosen soil, improve aeration and drainage, and support root growth. See granule sizes, applications and guidance for indoor plants, seedlings and succulents.",
    ),
  ),
  "product-5": seo(
    l(
      "Kislotali grunt UNUMDOR® — golubika, gortenziya va azaliya uchun",
      "Кислый грунт UNUMDOR® для голубики, гортензии и азалии",
      "UNUMDOR® Acidic Soil for Blueberries, Hydrangeas & Azaleas",
    ),
    l(
      "UNUMDOR® Kislotali grunt golubika, gortenziya, azaliya, rododendron, magnoliya va kameliya uchun tayyor substrat. pH 4,5–5,5, ekish va parvarish bo‘yicha tavsiyalar.",
      "Готовый субстрат UNUMDOR® для голубики, гортензии, азалии, рододендрона, магнолии и камелии. pH 4,5–5,5, рекомендации по посадке и уходу.",
      "Ready-to-use UNUMDOR® substrate for blueberries, hydrangeas, azaleas, rhododendrons, magnolias and camellias. pH 4.5–5.5, with planting and care guidance.",
    ),
  ),
  "product-6": seo(
    l(
      "O‘simliklar uchun keramzit UNUMDOR® — tabiiy drenaj",
      "Керамзит UNUMDOR® для растений — природный дренаж",
      "UNUMDOR® Expanded Clay for Plants — Natural Drainage",
    ),
    l(
      "UNUMDOR® Keramzit — gullar, tuvaklar va bog‘ uchun tabiiy drenaj, mulchalash va dekor materiali. 20–30 mm fraksiya, xususiyatlari va 2–5 cm drenaj qatlami bo‘yicha tavsiyalar.",
      "Керамзит UNUMDOR® для дренажа, мульчирования и декора цветов, горшков и сада. Фракция 20–30 мм, свойства и рекомендации по слою 2–5 см.",
      "UNUMDOR® Expanded Clay for drainage, mulching and decoration for plants, pots and gardens. 20–30 mm granules, properties and guidance for a 2–5 cm drainage layer.",
    ),
  ),
  "product-7": seo(
    l(
      "O‘simliklar uchun tabiiy yog‘och ko‘miri UNUMDOR® — 0–5 mm",
      "Натуральный древесный уголь UNUMDOR® для растений — 0–5 мм",
      "UNUMDOR® Natural Wood Charcoal for Plants — 0–5 mm",
    ),
    l(
      "UNUMDOR® yog‘och ko‘miri — orxideya, xona gullari va ko‘chatlar uchun tuproq aralashmasiga qo‘shiladigan 100% tabiiy material. 0–5 mm fraksiya va qo‘llash tavsiyalari.",
      "Древесный уголь UNUMDOR® — 100% натуральный материал для почвенных смесей орхидей, комнатных цветов и рассады. Фракция 0–5 мм и рекомендации по применению.",
      "UNUMDOR® Wood Charcoal is a 100% natural additive for growing mixes for orchids, indoor plants and seedlings. 0–5 mm fraction and usage guidance.",
    ),
  ),
  "product-8": seo(
    l(
      "Tilog‘och po‘stlog‘i 0–1 sm — orxideya va aroidlar uchun | UNUMDOR",
      "Кора лиственницы 0–1 см для орхидей и ароидных — UNUMDOR",
      "Larch Bark 0–1 cm for Orchids & Aroids — UNUMDOR",
    ),
    l(
      "UNUMDOR® tabiiy tilog‘och po‘stlog‘i, fraksiyasi 0–1 sm. Orxideya va aroidlar uchun substrat komponenti; qo‘llash va saqlash yo‘riqnomasi.",
      "Натуральная кора лиственницы UNUMDOR® фракции 0–1 см. Компонент субстрата для орхидей и ароидных растений; инструкция по применению и хранению.",
      "Natural UNUMDOR® larch bark, 0–1 cm. A substrate component for orchids and aroids, with usage and storage guidance.",
    ),
  ),
  "product-9": seo(
    l(
      "Tilog‘och po‘stlog‘idan tabiiy mulcha — UNUMDOR",
      "Натуральная мульча из коры лиственницы — UNUMDOR",
      "Natural Larch Bark Mulch — UNUMDOR",
    ),
    l(
      "UNUMDOR® tilog‘och po‘stlog‘idan tabiiy dekorativ mulcha gulzor, daraxt va manzarali o‘simliklar uchun. Fraksiyalar va 3–5 sm qatlamda qo‘llash bo‘yicha tavsiyalar.",
      "Натуральная декоративная мульча UNUMDOR® из коры лиственницы для цветников, деревьев и декоративных растений. Фракции и рекомендации по укладке слоем 3–5 см.",
      "UNUMDOR® natural decorative larch-bark mulch for flower beds, trees and ornamental plants. Fraction sizes and guidance for applying a 3–5 cm layer.",
    ),
  ),
  "product-10": seo(
    l(
      "Neytrallashtirilgan torf 0–10 mm — UNUMDOR",
      "Нейтрализованный торф 0–10 мм — UNUMDOR",
      "Neutralized Peat 0–10 mm — UNUMDOR",
    ),
    l(
      "UNUMDOR® neytrallashtirilgan torf: 0–10 mm fraksiya, pH 5,5–6,5. Ko‘chatlar va o‘simliklar uchun, perlit, vermikulit va biogumus bilan aralashma retseptlari.",
      "Нейтрализованный торф UNUMDOR®: фракция 0–10 мм, pH 5,5–6,5. Для рассады и растений; рецепты смесей с перлитом, вермикулитом и биогумусом.",
      "UNUMDOR® neutralized peat: 0–10 mm fraction, pH 5.5–6.5. For seedlings and plants, with mix recipes using perlite, vermiculite and biogumus.",
    ),
  ),
  "product-11": seo(
    l(
      "Universal kokos grunti 5 litr — UNUMDOR",
      "Универсальный кокосовый грунт 5 л — UNUMDOR",
      "Universal Coconut Substrate 5 L — UNUMDOR",
    ),
    l(
      "UNUMDOR® universal kokos grunti, 5 litr: kokos substrati, biogumus va mineral komponentlar. Tarkibi, pH, EC, qo‘llanishi va aralashtirish nisbatlari.",
      "Универсальный кокосовый грунт UNUMDOR®, 5 л: кокосовый субстрат, биогумус и минеральные компоненты. Состав, pH, EC, применение и пропорции смесей.",
      "UNUMDOR® Universal Coconut Substrate, 5 L: coconut substrate, biogumus and mineral components. Ingredients, pH, EC, uses and mixing ratios.",
    ),
  ),
};

export function productPageHead(product: Product | undefined, lang: Lang) {
  if (!product) {
    return {
      meta: [{ title: "UNUMDOR" }, { name: "robots", content: "noindex" }],
    };
  }
  const path = `/products/${product.id}`;
  const fallback: SeoCopy = { title: product.name, description: product.description };
  const head = createSeoHead(path, lang, productSeo[product.id] ?? fallback, "product");
  const schema = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name[lang],
    description: (productSeo[product.id] ?? fallback).description[lang],
    image: product.image,
    url: localizedPath(path, lang),
    brand: { "@type": "Brand", name: "UNUMDOR" },
  };
  const breadcrumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "UNUMDOR", item: localizedPath("/", lang) },
      {
        "@type": "ListItem",
        position: 2,
        name: product.name[lang],
        item: localizedPath(path, lang),
      },
    ],
  };
  return {
    ...head,
    scripts: [
      { type: "application/ld+json", children: JSON.stringify(schema) },
      { type: "application/ld+json", children: JSON.stringify(breadcrumbs) },
    ],
  };
}

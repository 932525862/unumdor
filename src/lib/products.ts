import type { Lang } from "./i18n";
import image0 from "../assets/product-0.jpg.asset.json";
import image1 from "../assets/product-1.jpg.asset.json";
import image2 from "../assets/product-2.jpg.asset.json";
import image3 from "../assets/product-3.jpg.asset.json";
import image4 from "../assets/product-4.jpg.asset.json";
import image5 from "../assets/product-5.jpg.asset.json";
import image6 from "../assets/product-6.jpg.asset.json";
import image7 from "../assets/product-7.jpg.asset.json";
import image8 from "../assets/product-8.jpg.asset.json";
import image9 from "../assets/product-9.jpg.asset.json";
import image10 from "../assets/product-10.jpg.asset.json";
import image11 from "../assets/product-11.jpg.asset.json";
export type Category = "soil" | "minerals" | "organic";
export interface Product {
  id: string;
  name: Record<Lang, string>;
  description: Record<Lang, string>;
  category: Category;
  image: string;
  url: string;
}
export const products: Product[] = [
  {
    id: "product-0",
    name: { uz: "Vermikulit", ru: "Вермикулит", en: "Vermiculite" },
    description: {
      uz: "O‘simliklar va ko‘chatlar uchun tabiiy mineral.",
      ru: "Природный минерал для растений и рассады.",
      en: "A natural mineral for plants and seedlings.",
    },
    category: "minerals",
    url: "https://uzum.uz/uz/product/vermikulit-unumdor-osimliklar-3742109?skuId=14234326",
    image: image0.url,
  },
  {
    id: "product-1",
    name: { uz: "Biogumus", ru: "Биогумус", en: "Vermicompost" },
    description: {
      uz: "Sabzavot, mevali, rezavor, manzarali va xona o‘simliklari uchun professional oziqlantiruvchi substrat.",
      ru: "Профессиональный питательный субстрат для овощных, плодовых, ягодных, декоративных и комнатных растений.",
      en: "A professional nourishing substrate for vegetables, fruit, berries, ornamental and indoor plants.",
    },
    category: "soil",
    url: "https://uzum.uz/uz/product/biogumus-unumdorboyitilgan-tarkibli-3730994?skuId=14061946",
    image: image1.url,
  },
  {
    id: "product-2",
    name: {
      uz: "Biogumus universal",
      ru: "Биогумус универсальный",
      en: "Universal Biogumus",
    },
    description: {
      uz: "Sabzavot, mevali, rezavor, manzarali va xona o‘simliklari uchun tayyor oziqlantiruvchi tuproq aralashmasi.",
      ru: "Готовая питательная почвенная смесь для овощных, плодовых, ягодных, декоративных и комнатных растений.",
      en: "A ready-to-use nourishing soil mix for vegetables, fruit, berries, ornamental and indoor plants.",
    },
    category: "soil",
    url: "https://uzum.uz/uz/product/biogumus-unumdor-sabzavotrezavormanzarali-3735234?skuId=14215337",
    image: image2.url,
  },
  {
    id: "product-3",
    name: { uz: "Seolit", ru: "Цеолит", en: "Zeolite" },
    description: {
      uz: "O‘simliklar uchun tuproq namligi va tuzilishini yaxshilashga yordam beruvchi tabiiy mineral.",
      ru: "Природный минерал, помогающий улучшить влажность и структуру почвы для растений.",
      en: "A natural mineral that helps improve soil moisture and structure for plants.",
    },
    category: "minerals",
    url: "https://uzum.uz/uz/product/seolit-unumdor-osimliklar-3791044?skuId=14292103",
    image: image3.url,
  },
  {
    id: "product-4",
    name: { uz: "Agroperlit", ru: "Агроперлит", en: "Agroperlite" },
    description: {
      uz: "O‘simliklar uchun tuproqni yumshatish, aeratsiya, drenaj va ildiz o‘sishiga ko‘maklashuvchi tabiiy mineral.",
      ru: "Природный минерал для разрыхления почвы, аэрации, дренажа и развития корней растений.",
      en: "A natural mineral for loosening soil, aeration, drainage and supporting root growth.",
    },
    category: "minerals",
    url: "https://uzum.uz/uz/product/agroperlit-osimliklar-uchun-3791168?skuId=14275482",
    image: image4.url,
  },
  {
    id: "product-5",
    name: { uz: "Kislotali grunt", ru: "Кислый грунт", en: "Acidic soil" },
    description: {
      uz: "Golubika, gortenziya, azaliya, rododendron, magnoliya, kameliya va veresk o‘simliklari uchun tayyor kislotali substrat.",
      ru: "Готовый кислый субстрат для голубики, гортензии, азалии, рододендрона, магнолии, камелии и вересковых растений.",
      en: "Ready-to-use acidic substrate for blueberries, hydrangeas, azaleas, rhododendrons, magnolias, camellias and heathers.",
    },
    category: "soil",
    url: "https://uzum.uz/uz/product/kislotali-grunt-unumdor-3726856?skuId=14214321",
    image: image5.url,
  },
  {
    id: "product-6",
    name: { uz: "Keramzit", ru: "Керамзит", en: "Expanded clay" },
    description: {
      uz: "O‘simliklar, bog‘ va dekor uchun yengil, g‘ovak tabiiy drenaj materiali.",
      ru: "Лёгкий пористый природный дренажный материал для растений, сада и декора.",
      en: "A lightweight, porous natural drainage material for plants, gardens and decoration.",
    },
    category: "minerals",
    url: "https://uzum.uz/uz/product/osimliklar-uchun-keramzit-3742387?skuId=14231765",
    image: image6.url,
  },
  {
    id: "product-7",
    name: { uz: "Yog‘och ko‘miri", ru: "Древесный уголь", en: "Wood charcoal" },
    description: {
      uz: "O‘simlik tuproq aralashmalari uchun 100% tabiiy yog‘och ko‘miri qo‘shimchasi.",
      ru: "100% натуральная добавка из древесного угля для почвенных смесей растений.",
      en: "A 100% natural wood-charcoal additive for plant growing mixes.",
    },
    category: "organic",
    url: "https://uzum.uz/uz/product/yogoch-komiri-osimliklar-3802699?skuId=14304272",
    image: image7.url,
  },
  {
    id: "product-8",
    name: { uz: "Tilog‘och po‘stlog‘i", ru: "Кора лиственницы", en: "Larch bark" },
    description: {
      uz: "Orxideya va aroid o‘simliklari uchun 0–1 sm tabiiy tilog‘och po‘stlog‘i.",
      ru: "Натуральная кора лиственницы 0–1 см для орхидей и ароидных растений.",
      en: "Natural 0–1 cm larch bark for orchids and aroid plants.",
    },
    category: "organic",
    url: "https://uzum.uz/uz/product/mulcha-kora-derevo-3753204?skuId=14305659",
    image: image8.url,
  },
  {
    id: "product-9",
    name: { uz: "Dekorativ mulcha", ru: "Декоративная мульча", en: "Decorative mulch" },
    description: {
      uz: "Gulzor, daraxt va manzarali o‘simliklar uchun tilog‘och po‘stlog‘idan tabiiy dekorativ mulcha.",
      ru: "Натуральная декоративная мульча из коры лиственницы для цветников, деревьев и декоративных растений.",
      en: "Natural decorative larch-bark mulch for flower beds, trees and ornamental plants.",
    },
    category: "organic",
    url: "https://uzum.uz/uz/product/mulcha-unumdor-tabiiy-3753117?skuId=14318602",
    image: image9.url,
  },
  {
    id: "product-10",
    name: { uz: "Neytral torf", ru: "Нейтральный торф", en: "Neutral peat" },
    description: {
      uz: "Ko‘chatlar, xona va bog‘ o‘simliklari uchun 0–10 mm fraksiyali, pH 5,5–6,5 neytrallashtirilgan torf.",
      ru: "Нейтрализованный торф фракции 0–10 мм, pH 5,5–6,5, для рассады, комнатных и садовых растений.",
      en: "Neutralized 0–10 mm peat, pH 5.5–6.5, for seedlings, indoor and garden plants.",
    },
    category: "soil",
    url: "https://uzum.uz/uz/product/neytral-torf-unumdor-3742385?skuId=14321092",
    image: image10.url,
  },
  {
    id: "product-11",
    name: {
      uz: "Universal kokos grunti 5 litr",
      ru: "Универсальный кокосовый грунт 5 л",
      en: "Universal Coconut Substrate 5 L",
    },
    description: {
      uz: "Kokos asosi, biogumus va mineral komponentlardan tayyorlangan ko‘p komponentli aralashma. Ko‘chatlar, xona o‘simliklari, sabzavot, rezavor va manzarali o‘simliklar uchun.",
      ru: "Многокомпонентная смесь на основе кокоса, биогумуса и минеральных компонентов. Для рассады, комнатных, овощных, ягодных и декоративных растений.",
      en: "A multi-component blend of coconut substrate, biogumus and mineral components for seedlings, houseplants, vegetables, berries and ornamental plants.",
    },
    category: "soil",
    url: "https://uzum.uz/uz/product/kokos-grunti-universal-3729384?skuId=14234107",
    image: image11.url,
  },
];
export function filterProducts(category: string) {
  return products.filter((p) => !category || category === "all" || p.category === category);
}

import type { Lang } from "./i18n";

const l = (uz: string, ru: string, en: string): Record<Lang, string> => ({ uz, ru, en });

export const coconutSubstrate = {
  subtitle: l(
    "Universal kokos grunti, 5 litr — xona o‘simliklari, ko‘chat va gullar uchun",
    "Универсальный кокосовый грунт, 5 л — для комнатных растений, рассады и цветов",
    "Universal coconut substrate, 5 L — for houseplants, seedlings and flowers",
  ),
  description: l(
    "UNUMDOR® universal kokos substrati — ekish, parvarishlash va ko‘chirib o‘tqazish uchun mo‘ljallangan tayyor ko‘p komponentli aralashma. Kokos asosi, biogumus va mineral komponentlar ildizlar rivojlanishi uchun yumshoq, havodor muhit yaratishga yordam beradi. Xona gullari, ko‘chatlar, sabzavot, rezavor va manzarali o‘simliklar uchun mos.",
    "Универсальный кокосовый субстрат UNUMDOR® — готовая многокомпонентная смесь для посадки, ухода и пересадки растений. Кокосовая основа, биогумус и минеральные компоненты помогают создать мягкую, воздухопроницаемую среду для развития корней. Подходит для комнатных цветов, рассады, овощных, ягодных и декоративных растений.",
    "UNUMDOR® Universal Coconut Substrate is a ready-made multi-component mix for planting, plant care and repotting. Its coconut base, biogumus and mineral components help create a soft, airy environment for root development. Suitable for houseplants, seedlings, vegetables, berries and ornamental plants.",
  ),
  images: {
    overview: "/assets/coconut-substrate-overview.png",
    benefits: "/assets/coconut-substrate-benefits.png",
    usage: "/assets/coconut-substrate-usage.png",
  },
  composition: [
    l("Kokos substrati", "Кокосовый субстрат", "Coconut substrate"),
    l("Biogumus", "Биогумус", "Biogumus"),
    l("Ko‘pchitilgan perlit", "Вспученный перлит", "Expanded perlite"),
    l("Ko‘pchitilgan vermikulit", "Вспученный вермикулит", "Expanded vermiculite"),
    l("Vulkanik zeolit", "Вулканический цеолит", "Volcanic zeolite"),
    l("Yog‘och ko‘miri", "Древесный уголь", "Wood charcoal"),
    l(
      "Kompleks organik-mineral o‘g‘it",
      "Комплексное органоминеральное удобрение",
      "Complete organo-mineral fertilizer",
    ),
    l("Namlashtiruvchi vosita", "Смачиватель", "Wetting agent"),
  ],
  benefits: [
    l(
      "Yumshoq va barqaror struktura tuproq aralashmasining tuzilishini yaxshilashga yordam beradi.",
      "Мягкая и стабильная структура помогает улучшить свойства почвенной смеси.",
      "Its soft, stable structure helps improve the texture of the growing mix.",
    ),
    l(
      "Yaxshi havo o‘tkazuvchanlik ildizlarga havo yetib borishiga ko‘maklashadi.",
      "Хорошая воздухопроницаемость помогает обеспечить доступ воздуха к корням.",
      "Good airflow helps provide oxygen to plant roots.",
    ),
    l(
      "Namlikni samarali saqlashga yordam beradi.",
      "Помогает эффективно удерживать влагу.",
      "Helps retain moisture effectively.",
    ),
    l(
      "Ildiz tizimining rivojlanishi uchun qulay muhit yaratishga ko‘maklashadi.",
      "Способствует созданию благоприятной среды для развития корневой системы.",
      "Helps create a favorable environment for root development.",
    ),
    l(
      "Foydalanishga tayyor ko‘p komponentli substrat.",
      "Готовый к использованию многокомпонентный субстрат.",
      "A ready-to-use multi-component substrate.",
    ),
    l(
      "Tabiiy kokos asosi va mineral komponentlardan tashkil topgan.",
      "Содержит натуральную кокосовую основу и минеральные компоненты.",
      "Made with a natural coconut base and mineral components.",
    ),
  ],
  specifications: [
    {
      name: l("Mahsulot turi", "Тип продукта", "Product type"),
      value: l(
        "Universal kokos grunti",
        "Универсальный кокосовый грунт",
        "Universal coconut substrate",
      ),
    },
    { name: l("Hajmi", "Объём", "Volume"), value: l("5 litr", "5 л", "5 L") },
    { name: l("pH (H₂O)", "pH (H₂O)", "pH (H₂O)"), value: l("5,5–6,5", "5,5–6,5", "5.5–6.5") },
    {
      name: l(
        "Elektr o‘tkazuvchanlik (EC)",
        "Электропроводность (EC)",
        "Electrical conductivity (EC)",
      ),
      value: l("≤0,8 mS/cm", "≤0,8 мСм/см", "≤0.8 mS/cm"),
    },
    { name: l("Namlik", "Влажность", "Moisture"), value: l("45–60%", "45–60%", "45–60%") },
    {
      name: l("Organik moddalar", "Органическое вещество", "Organic matter"),
      value: l("≥65%", "≥65%", "≥65%"),
    },
  ],
  applications: [
    l("Ko‘chatlar", "Рассада", "Seedlings"),
    l(
      "Xona o‘simliklari va orxideyalar",
      "Комнатные растения и орхидеи",
      "Houseplants and orchids",
    ),
    l("Sabzavot ekinlari", "Овощные культуры", "Vegetable crops"),
    l("Rezavorli ekinlar", "Ягодные культуры", "Berry crops"),
    l(
      "Gullar va manzarali o‘simliklar",
      "Цветы и декоративные растения",
      "Flowers and ornamental plants",
    ),
  ],
  mixRatios: [
    {
      plant: l("Ko‘chatlar", "Рассада", "Seedlings"),
      amount: l("100% kokos substrati", "100% кокосовый субстрат", "100% coconut substrate"),
      note: l(
        "Mustaqil substrat sifatida.",
        "Используйте как самостоятельный субстрат.",
        "Use as a standalone substrate.",
      ),
    },
    {
      plant: l("Xona o‘simliklari", "Комнатные растения", "Houseplants"),
      amount: l("50–70%", "50–70%", "50–70%"),
      note: l(
        "Qolgan qismini perlit, vermikulit va biogumus bilan o‘simlik ehtiyojiga qarab to‘ldiring.",
        "Остальную часть дополните перлитом, вермикулитом и биогумусом с учётом потребностей растения.",
        "Use perlite, vermiculite and biogumus for the remainder, adjusted to the plant’s needs.",
      ),
    },
    {
      plant: l("Sabzavot ekinlari", "Овощные культуры", "Vegetable crops"),
      amount: l("30–70%", "30–70%", "30–70%"),
      note: l(
        "Tuproq aralashmasidagi kokos substrati ulushi.",
        "Доля кокосового субстрата в почвенной смеси.",
        "Coconut substrate portion of the growing mix.",
      ),
    },
    {
      plant: l("Manzarali o‘simliklar", "Декоративные растения", "Ornamental plants"),
      amount: l("30–50%", "30–50%", "30–50%"),
      note: l(
        "Tuproq tuzilishi va namlikni saqlash xususiyatini yaxshilash uchun.",
        "Для улучшения структуры почвы и удержания влаги.",
        "To improve growing-mix structure and moisture retention.",
      ),
    },
  ],
  preparationSteps: [
    l(
      "Kerakli miqdordagi substratni tayyorlang.",
      "Подготовьте необходимое количество субстрата.",
      "Measure the required amount of substrate.",
    ),
    l(
      "Infografika tavsiyasiga ko‘ra, 5 litr substratga taxminan 3–5 litr iliq suv quying.",
      "Согласно инфографике, добавьте примерно 3–5 л тёплой воды на 5 л субстрата.",
      "According to the infographic, add approximately 3–5 L of warm water per 5 L of substrate.",
    ),
    l("10–15 daqiqa kuting.", "Подождите 10–15 минут.", "Wait 10–15 minutes."),
    l(
      "Substratni yaxshilab maydalab, yengil va bir xil holga keltiring.",
      "Тщательно разрыхлите субстрат до лёгкой однородной структуры.",
      "Loosen the substrate thoroughly until it is light and even.",
    ),
    l(
      "Tayyor substratdan ekish va ko‘chirib o‘tqazishda foydalaning.",
      "Используйте подготовленный субстрат для посадки и пересадки растений.",
      "Use the prepared substrate for planting and repotting.",
    ),
  ],
};

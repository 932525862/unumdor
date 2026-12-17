import type { Lang } from "./i18n";

const l = (uz: string, ru: string, en: string): Record<Lang, string> => ({ uz, ru, en });

export const woodCharcoal = {
  subtitle: l(
    "O‘simliklar uchun 100% tabiiy yog‘och ko‘miri",
    "100% натуральный древесный уголь для растений",
    "100% natural wood charcoal for plants",
  ),
  description: l(
    "UNUMDOR® yog‘och ko‘miri — xona gullari, orxideyalar, ko‘chatlar va turli o‘simliklar uchun tuproq aralashmalariga qo‘shiladigan tabiiy material. U tuproqning havo o‘tkazuvchanligi va namlik muvozanatini yaxshilash, ildizlar atrofida qulay muhit yaratishga yordam beradi.",
    "Древесный уголь UNUMDOR® — натуральный материал для почвенных смесей комнатных растений, орхидей, рассады и других культур. Он помогает улучшить воздухообмен и баланс влаги в почве, создавая благоприятную среду вокруг корней.",
    "UNUMDOR® Wood Charcoal is a natural material added to growing mixes for indoor plants, orchids, seedlings and other plants. It helps improve soil aeration and moisture balance and creates a favorable environment around roots.",
  ),
  image: "/assets/wood-charcoal-granules.png",
  benefits: [
    l(
      "Tuproqning havo o‘tkazuvchanligini yaxshilashga yordam beradi.",
      "Помогает улучшить воздухообмен в почве.",
      "Helps improve airflow through the soil.",
    ),
    l(
      "Tuproqdagi namlik muvozanatini me’yorlashtirishga ko‘maklashadi.",
      "Способствует поддержанию сбалансированной влажности почвы.",
      "Helps maintain balanced soil moisture.",
    ),
    l(
      "Ildizlar atrofida qulay muhit shakllanishiga yordam beradi.",
      "Помогает создать благоприятную среду вокруг корней.",
      "Helps create a favorable environment around the roots.",
    ),
    l(
      "Tuproq aralashmasining tarkibi va tuzilishini yaxshilash uchun ishlatiladi.",
      "Используется для улучшения состава и структуры почвенной смеси.",
      "Used to improve the composition and structure of growing mixes.",
    ),
    l(
      "Yog‘ochdan olingan 100% tabiiy material.",
      "100% натуральный материал из древесины.",
      "A 100% natural material derived from wood.",
    ),
  ],
  applications: [
    l("Orxideyalar va xona gullari", "Орхидеи и комнатные цветы", "Orchids and indoor flowers"),
    l("Dekorativ o‘simliklar", "Декоративные растения", "Ornamental plants"),
    l("Ko‘chat yetishtirish", "Выращивание рассады", "Growing seedlings"),
    l(
      "Tuproq aralashmalarini tayyorlash",
      "Приготовление почвенных смесей",
      "Preparing growing mixes",
    ),
    l("O‘simliklarni ko‘chirib o‘tqazish", "Пересадка растений", "Transplanting plants"),
  ],
  specifications: [
    {
      name: l("Fraksiya", "Фракция", "Particle size"),
      value: l("0–5 mm", "0–5 мм", "0–5 mm"),
    },
    {
      name: l("Material", "Материал", "Material"),
      value: l(
        "100% tabiiy yog‘och ko‘miri",
        "100% натуральный древесный уголь",
        "100% natural wood charcoal",
      ),
    },
    {
      name: l("Tuzilishi", "Структура", "Structure"),
      value: l("Granulali", "Гранулированная", "Granular"),
    },
    {
      name: l("Qo‘llanishi", "Применение", "Use"),
      value: l(
        "Tuproq aralashmasiga qo‘shimcha",
        "Добавка к почвенной смеси",
        "Growing-mix additive",
      ),
    },
  ],
  methods: [
    {
      title: l(
        "Tuproq aralashmasiga qo‘shish",
        "Добавление в почвенную смесь",
        "Add to the growing mix",
      ),
      steps: [
        l(
          "Yog‘och ko‘mirini maydalangan yoki mavjud granulalar holida tuproq aralashmasiga qo‘shing.",
          "Добавьте древесный уголь в почвенную смесь в измельчённом виде или в виде имеющихся гранул.",
          "Add the wood charcoal to the growing mix, crushed or in its available granule form.",
        ),
      ],
    },
    {
      title: l(
        "Substratlar bilan aralashtirish",
        "Смешивание с субстратами",
        "Mix with the substrate",
      ),
      steps: [
        l(
          "Boshqa substratlar bilan bir tekis aralashtiring.",
          "Равномерно перемешайте с другими субстратами.",
          "Mix evenly with the other substrates.",
        ),
      ],
    },
    {
      title: l("Miqdorni moslash", "Подбор количества", "Adjust the amount"),
      steps: [
        l(
          "Qo‘shiladigan miqdorni o‘simlik turi va tuproq tarkibiga qarab belgilang.",
          "Определяйте количество с учётом вида растения и состава почвы.",
          "Adjust the amount according to the plant type and soil composition.",
        ),
      ],
    },
  ],
};

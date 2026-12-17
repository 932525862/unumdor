import type { Lang } from "./i18n";

const l = (uz: string, ru: string, en: string): Record<Lang, string> => ({ uz, ru, en });

export const seolite = {
  subtitle: l(
    "O‘simliklar uchun tuproqni yaxshilovchi tabiiy mineral",
    "Природный минерал для улучшения почвы и растений",
    "A natural mineral for improving soil for plants",
  ),
  description: l(
    "UNUMDOR® Seolit — vulqon kelib chiqishiga ega tabiiy, g‘ovak mineral. Uning tuzilishi namlik va oziqa elementlarini ushlab turishga yordam beradi hamda o‘simlik ildizlari rivojlanishi uchun qulay muhit yaratadi.",
    "UNUMDOR® Цеолит — природный пористый минерал вулканического происхождения. Его структура помогает удерживать влагу и питательные элементы, создавая благоприятную среду для развития корней растений.",
    "UNUMDOR® Zeolite is a natural porous mineral of volcanic origin. Its structure helps retain moisture and nutrients, creating a favorable environment for plant roots.",
  ),
  granuleImage: "/assets/seolite-granule-sizes.png",
  effectsImage: "/assets/seolite-soil-effects.png",
  guideImage: "/assets/seolite-usage-guide.png",
  benefits: [
    l(
      "Tuproq namligini saqlashga va uning tez qurib qolishini kamaytirishga yordam beradi.",
      "Помогает удерживать влагу в почве и уменьшить её быстрое высыхание.",
      "Helps retain soil moisture and reduce how quickly it dries out.",
    ),
    l(
      "Oziqa elementlarini tuproqda ushlab turishga ko‘maklashadi.",
      "Способствует удержанию питательных элементов в почве.",
      "Helps retain nutrients in the soil.",
    ),
    l(
      "Tuproqni g‘ovak va barqaror qilishga yordam beradi.",
      "Помогает сделать почву пористой и устойчивой.",
      "Helps make soil porous and stable.",
    ),
    l(
      "Ildiz zonasida havo almashinuvini yaxshilashga ko‘maklashadi.",
      "Способствует улучшению воздухообмена в зоне корней.",
      "Helps improve air exchange around roots.",
    ),
    l(
      "Chirimaydi va parchalanmaydi, mineral xususiyatlarini saqlaydi.",
      "Не гниёт и не разлагается, сохраняя свои минеральные свойства.",
      "Does not rot or decompose and retains its mineral properties.",
    ),
    l(
      "Turli tuproq va substratlar bilan aralashtirib ishlatish mumkin.",
      "Подходит для смешивания с различными почвами и субстратами.",
      "Can be mixed with a range of soils and growing media.",
    ),
  ],
  applications: [
    l("Xona o‘simliklari", "Комнатные растения", "Indoor plants"),
    l("Dekorativ gullar", "Декоративные цветы", "Ornamental flowers"),
    l("Ko‘chatlar", "Рассада", "Seedlings"),
    l("Kaktuslar va sukkulentlar", "Кактусы и суккуленты", "Cacti and succulents"),
    l("Bog‘ va poliz ekinlari", "Садовые и овощные культуры", "Garden and vegetable crops"),
    l("Issiqxonalar va ko‘chatxonalar", "Теплицы и питомники", "Greenhouses and nurseries"),
  ],
  methods: [
    {
      title: l("Tayyorlash", "Подготовка", "Prepare"),
      steps: [
        l(
          "Ishlatishdan oldin granulalarni mineral changidan tozalash uchun suvda yuvish tavsiya etiladi.",
          "Перед использованием рекомендуется промыть гранулы водой, чтобы удалить минеральную пыль.",
          "Before use, rinse the granules with water to remove mineral dust.",
        ),
      ],
    },
    {
      title: l("Tuproqqa qo‘shish", "Добавление в почву", "Mix into soil"),
      steps: [
        l(
          "O‘simlik turi va tuproq tarkibiga qarab, seolitni substrat umumiy hajmining 10–30% miqdorida aralashtiring.",
          "В зависимости от вида растения и состава почвы смешайте цеолит в количестве 10–30% от общего объёма субстрата.",
          "Depending on the plant and soil, mix in zeolite at 10–30% of the total substrate volume.",
        ),
        l(
          "Torf, perlit yoki vermikulit bilan aralashtirib, tuproq aralashmasini tayyorlash mumkin.",
          "Для приготовления почвенной смеси его можно сочетать с торфом, перлитом или вермикулитом.",
          "It can be combined with peat, perlite or vermiculite to prepare a growing mix.",
        ),
      ],
    },
    {
      title: l("O‘simlik ekish", "Посадка растений", "Plant"),
      steps: [
        l(
          "Tayyor aralashmadan xona o‘simliklari, gullar, ko‘chatlar, kaktuslar va sukkulentlarni ekishda foydalaning.",
          "Используйте готовую смесь для посадки комнатных растений, цветов, рассады, кактусов и суккулентов.",
          "Use the prepared mix for indoor plants, flowers, seedlings, cacti and succulents.",
        ),
        l(
          "Bog‘ va poliz ekinlari, issiqxona hamda ko‘chatxonalarda ham qo‘llash mumkin.",
          "Также подходит для сада, огорода, теплиц и питомников.",
          "It can also be used in gardens, vegetable plots, greenhouses and nurseries.",
        ),
      ],
    },
    {
      title: l("Parvarish va saqlash", "Уход и хранение", "Care and storage"),
      steps: [
        l(
          "Sug‘orishni o‘simlik ehtiyojiga moslang. Seolitni quruq joyda, namlikdan himoyalangan, mahkam yopilgan qadoqda saqlang.",
          "Поливайте с учётом потребностей растений. Храните цеолит в сухом месте, в плотно закрытой упаковке, защищённой от влаги.",
          "Water according to the plants’ needs. Store zeolite in a dry place, in tightly sealed packaging protected from moisture.",
        ),
      ],
    },
  ],
  notice: l(
    "Oziq-ovqat sifatida iste’mol qilmang. Bolalar ololmaydigan joyda saqlang.",
    "Не употреблять в пищу. Хранить в недоступном для детей месте.",
    "Do not ingest. Keep out of reach of children.",
  ),
};

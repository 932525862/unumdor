import type { Lang } from "./i18n";

const l = (uz: string, ru: string, en: string): Record<Lang, string> => ({ uz, ru, en });

export const expandedClay = {
  subtitle: l(
    "Gullar va tuvaklar uchun tabiiy drenaj",
    "Природный дренаж для цветов и горшков",
    "Natural drainage for flowers and pots",
  ),
  description: l(
    "UNUMDOR® Keramzit — maxsus gilni yuqori haroratda pishirish orqali olinadigan tabiiy mineral material. G‘ovak tuzilishi uni yengil, mustahkam va namlikka chidamli qiladi; keramzit drenaj, mulchalash va dekorativ bezatishda qo‘llanadi.",
    "UNUMDOR® Керамзит — природный минеральный материал, получаемый обжигом специальной глины при высокой температуре. Пористая структура делает его лёгким, прочным и устойчивым к влаге; керамзит используют для дренажа, мульчирования и декора.",
    "UNUMDOR® Expanded Clay is a natural mineral material made by firing special clay at high temperatures. Its porous structure makes it lightweight, durable and moisture-resistant; it is used for drainage, mulching and decoration.",
  ),
  image: "/assets/expanded-clay-usage-guide.png",
  benefits: [
    l(
      "Ortiqcha suvni chiqarishga yordam berib, samarali drenaj hosil qiladi.",
      "Помогает отводить лишнюю воду и обеспечивает эффективный дренаж.",
      "Helps remove excess water and provides effective drainage.",
    ),
    l(
      "Ildizlarga havo yetib borishini yaxshilaydi.",
      "Улучшает поступление воздуха к корням.",
      "Improves airflow to the roots.",
    ),
    l(
      "Namlikning turg‘unlashishini kamaytirib, ildizlarni himoya qilishga yordam beradi.",
      "Помогает защитить корни, уменьшая застой влаги.",
      "Helps protect roots by reducing moisture stagnation.",
    ),
    l(
      "Yengil vazni tuvak va tuproq aralashmalarini ortiqcha og‘irlashtirmaydi.",
      "Лёгкий материал не утяжеляет горшок и почвенную смесь.",
      "Its light weight does not add much weight to pots or growing mixes.",
    ),
    l(
      "Chirimaydi va uzoq vaqt tuzilishini saqlaydi.",
      "Не гниёт и долго сохраняет свою структуру.",
      "Does not rot and retains its structure over time.",
    ),
    l(
      "O‘simliklar, bog‘ va dekorativ bezatish uchun ko‘p maqsadli material.",
      "Многоцелевой материал для растений, сада и декоративного оформления.",
      "A versatile material for plants, gardens and decorative use.",
    ),
  ],
  applications: [
    l(
      "Tuvak va dekorativ idishlar tagida drenaj",
      "Дренаж на дне горшков и кашпо",
      "Drainage at the bottom of pots and planters",
    ),
    l("Xona va bog‘ o‘simliklari", "Комнатные и садовые растения", "Indoor and garden plants"),
    l("Tuproq yuzasini mulchalash", "Мульчирование поверхности почвы", "Mulching the soil surface"),
    l("Landshaft dizayni", "Ландшафтный дизайн", "Landscape design"),
    l(
      "Tuproq aralashmasi tuzilishini yaxshilash",
      "Улучшение структуры почвенной смеси",
      "Improving growing-mix structure",
    ),
    l(
      "Dekorativ va xo‘jalik maqsadlari",
      "Декоративное и хозяйственное применение",
      "Decorative and household uses",
    ),
  ],
  specifications: [
    {
      name: l("Fraksiya", "Фракция", "Particle size"),
      value: l("20–30 mm", "20–30 мм", "20–30 mm"),
    },
    {
      name: l("Material", "Материал", "Material"),
      value: l("Tabiiy pishirilgan gil", "Натуральная обожжённая глина", "Natural fired clay"),
    },
    {
      name: l("Tuzilishi", "Структура", "Structure"),
      value: l("G‘ovakli, granulali", "Пористая, гранулированная", "Porous, granular"),
    },
    {
      name: l("Rangi", "Цвет", "Color"),
      value: l("Tabiiy jigarrang", "Натуральный коричневый", "Natural brown"),
    },
    {
      name: l("Vazifasi", "Назначение", "Uses"),
      value: l(
        "Drenaj, mulcha, dekor, qurilish",
        "Дренаж, мульча, декор, строительство",
        "Drainage, mulch, decor, construction",
      ),
    },
  ],
  methods: [
    {
      title: l(
        "Drenaj qatlamini hosil qilish",
        "Создание дренажного слоя",
        "Create a drainage layer",
      ),
      steps: [
        l(
          "Tuvak tagiga o‘simlik va tuvak hajmiga mos miqdorda, taxminan 2–5 cm qatlam keramzit soling.",
          "Насыпьте на дно горшка слой керамзита около 2–5 см, учитывая размер растения и горшка.",
          "Add an approximately 2–5 cm layer of expanded clay to the pot, adjusted to the plant and pot size.",
        ),
      ],
    },
    {
      title: l("Grunt solish va ekish", "Добавление грунта и посадка", "Add soil and plant"),
      steps: [
        l(
          "Keramzit ustidan grunt soling va o‘simlikni eking.",
          "Поверх керамзита насыпьте грунт и посадите растение.",
          "Add soil over the expanded clay and plant the plant.",
        ),
      ],
    },
    {
      title: l("Dekorativ mulchalash", "Декоративное мульчирование", "Decorative mulching"),
      steps: [
        l(
          "Tuproq yuzasiga keramzit yoyib, o‘simlik atrofini dekorativ tarzda bezating.",
          "Распределите керамзит по поверхности почвы, чтобы украсить пространство вокруг растения.",
          "Spread expanded clay over the soil surface to decorate around the plant.",
        ),
      ],
    },
  ],
};

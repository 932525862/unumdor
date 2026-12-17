import type { Lang } from "./i18n";

const l = (uz: string, ru: string, en: string): Record<Lang, string> => ({ uz, ru, en });

export const decorativeMulch = {
  subtitle: l(
    "Gulzor, daraxt va manzarali o‘simliklar uchun tilog‘och po‘stlog‘idan tabiiy mulcha",
    "Натуральная мульча из коры лиственницы для клумб, деревьев и декоративных растений",
    "Natural larch-bark mulch for flower beds, trees and ornamental plants",
  ),
  description: l(
    "UNUMDOR® mulchasi tilog‘och daraxtining tabiiy po‘stlog‘idan tayyorlangan dekorativ material bo‘lib, bog‘, gulzor, gul klumbalari va manzarali o‘simliklarni bezash hamda parvarishlash uchun mo‘ljallangan.",
    "Мульча UNUMDOR® — декоративный материал из натуральной коры лиственницы для оформления и ухода за садом, клумбами и декоративными растениями.",
    "UNUMDOR® mulch is a decorative material made from natural larch bark for landscaping and caring for gardens, flower beds and ornamental plants.",
  ),
  benefits: [
    l(
      "Tuproq yuzasidan suv bug‘lanishini kamaytirib, namlikni saqlashga va sug‘orish oralig‘ini uzaytirishga yordam beradi.",
      "Помогает сохранять влагу, уменьшая испарение воды с поверхности почвы и увеличивая интервалы между поливами.",
      "Helps retain moisture by reducing evaporation from the soil surface and extending the intervals between watering.",
    ),
    l(
      "Begona o‘tlarning o‘sishini cheklashga yordam beradi.",
      "Помогает сдерживать рост сорняков.",
      "Helps limit weed growth.",
    ),
    l(
      "Yozgi issiqda tuproqning qizib ketishi va haroratning keskin o‘zgarishini kamaytirishga yordam beradi.",
      "Помогает уменьшить перегрев почвы в летнюю жару и резкие перепады температуры.",
      "Helps reduce soil overheating in summer and sudden temperature changes.",
    ),
    l(
      "Tilog‘och daraxtining tabiiy po‘stlog‘idan tayyorlangan.",
      "Изготовлена из натуральной коры лиственницы.",
      "Made from natural larch bark.",
    ),
    l(
      "Gulzor va klumbalarga ozoda, parvarishlangan ko‘rinish beradi.",
      "Придаёт клумбам аккуратный и ухоженный вид.",
      "Gives flower beds a neat, well-maintained appearance.",
    ),
    l(
      "Vaqt o‘tishi bilan asta-sekin parchalanib, tuproqning organik qatlamiga qo‘shiladi.",
      "Со временем постепенно разлагается и становится частью органического слоя почвы.",
      "Gradually decomposes over time and becomes part of the soil’s organic layer.",
    ),
  ],
  applications: [
    l("Gulzor va klumbalarni bezash", "Оформление цветников и клумб", "Decorating flower beds"),
    l(
      "Ignabargli o‘simliklar va manzarali butalar",
      "Хвойные растения и декоративные кустарники",
      "Conifers and ornamental shrubs",
    ),
    l(
      "Daraxtlar atrofiga qoplama sifatida",
      "В качестве покрытия вокруг деревьев",
      "As ground cover around trees",
    ),
    l(
      "Bog‘ yo‘laklari va dekorativ hududlar",
      "Садовые дорожки и декоративные зоны",
      "Garden paths and decorative areas",
    ),
    l(
      "Landshaft dizayni va obodonlashtirish",
      "Ландшафтный дизайн и благоустройство",
      "Landscape design and landscaping",
    ),
    l(
      "Gultuvaklar va bog‘ kompozitsiyalari",
      "Цветочные горшки и садовые композиции",
      "Planters and garden arrangements",
    ),
  ],
  fractions: [
    l("1–3 sm — mayda fraksiya", "1–3 см — мелкая фракция", "1–3 cm — fine fraction"),
    l("3–6 sm — o‘rta fraksiya", "3–6 см — средняя фракция", "3–6 cm — medium fraction"),
    l("6–12 sm — yirik fraksiya", "6–12 см — крупная фракция", "6–12 cm — coarse fraction"),
    l(
      "10+ sm — juda yirik fraksiya",
      "10+ см — очень крупная фракция",
      "10+ cm — extra-large fraction",
    ),
  ],
  images: {
    fractions: "/assets/decorative-mulch-fractions.png",
    usage: "/assets/decorative-mulch-usage.png",
  },
  methods: [
    {
      title: l("Hududni tayyorlash", "Подготовьте участок", "Prepare the area"),
      steps: [
        l(
          "Tuproq yuzasini begona o‘tlardan tozalang.",
          "Очистите поверхность почвы от сорняков.",
          "Clear weeds from the soil surface.",
        ),
      ],
    },
    {
      title: l("Tuproqni namlash", "Увлажните почву", "Moisten the soil"),
      steps: [
        l(
          "Mulchalashdan oldin tuproqni namlang.",
          "Перед мульчированием увлажните почву.",
          "Moisten the soil before mulching.",
        ),
      ],
    },
    {
      title: l("Mulchani yoyish", "Распределите мульчу", "Spread the mulch"),
      steps: [
        l(
          "Mulchani tuproq yuzasiga 3–5 sm qalinlikda bir tekis yoying.",
          "Равномерно распределите мульчу по поверхности слоем 3–5 см.",
          "Spread the mulch evenly over the soil in a 3–5 cm layer.",
        ),
      ],
    },
    {
      title: l(
        "Poya va tanalarni ochiq qoldirish",
        "Оставьте стебли и стволы открытыми",
        "Keep stems and trunks clear",
      ),
      steps: [
        l(
          "Daraxt tanasi va o‘simlik poyalarining tagini mulchaga ko‘mib yubormang.",
          "Не засыпайте мульчей основания стволов деревьев и стеблей растений.",
          "Do not cover the bases of tree trunks or plant stems with mulch.",
        ),
      ],
    },
  ],
};

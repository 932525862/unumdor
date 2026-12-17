import type { Lang } from "./i18n";

const l = (uz: string, ru: string, en: string): Record<Lang, string> => ({ uz, ru, en });

export const acidicSoil = {
  subtitle: l(
    "Kislotali muhitni yoqtiruvchi o‘simliklar uchun tayyor substrat",
    "Готовый субстрат для растений, предпочитающих кислую среду",
    "Ready-to-use substrate for acid-loving plants",
  ),
  description: l(
    "UNUMDOR® Kislotali grunt — kislotali tuproqni yoqtiruvchi o‘simliklar uchun maxsus ishlab chiqilgan, foydalanishga tayyor professional substrat. Organik komponentlar va tabiiy minerallar aralashmasi ildizlar rivojlanishi uchun yumshoq, g‘ovak va namlikni saqlovchi muhit yaratishga yordam beradi.",
    "UNUMDOR® Кислый грунт — готовый профессиональный субстрат, разработанный для растений, предпочитающих кислую почву. Смесь органических компонентов и природных минералов помогает создать рыхлую, пористую и влагоёмкую среду для развития корней.",
    "UNUMDOR® Acidic Soil is a ready-to-use professional substrate developed for plants that prefer acidic soil. Its blend of organic components and natural minerals helps create a loose, porous, moisture-retaining environment for root growth.",
  ),
  pH: "4,5–5,5",
  benefits: [
    l(
      "Yumshoq va g‘ovak tuzilishi sog‘lom ildiz tizimi rivojlanishiga yordam beradi.",
      "Рыхлая и пористая структура способствует развитию здоровой корневой системы.",
      "Its loose, porous structure supports healthy root development.",
    ),
    l(
      "Kerakli namlikni saqlashga va substratning tez qurib qolishini kamaytirishga yordam beradi.",
      "Помогает удерживать влагу и уменьшить быстрое высыхание субстрата.",
      "Helps retain moisture and reduce how quickly the substrate dries out.",
    ),
    l(
      "Havo o‘tkazuvchanligini yaxshilab, gruntning zichlashib qolishiga yo‘l qo‘ymaydi.",
      "Улучшает воздухообмен и помогает предотвратить уплотнение грунта.",
      "Improves airflow and helps prevent the soil from compacting.",
    ),
    l(
      "Organik komponentlar o‘simliklarning faol o‘sishi va uzoq gullashini qo‘llab-quvvatlaydi.",
      "Органические компоненты поддерживают активный рост и продолжительное цветение растений.",
      "Organic components support active growth and prolonged flowering.",
    ),
    l(
      "Foydalanishga tayyor, ekish va ko‘chirib o‘tqazish uchun qulay.",
      "Готов к применению, подходит для посадки и пересадки.",
      "Ready to use and suitable for planting and transplanting.",
    ),
  ],
  plants: [
    l("Golubika (ko‘k meva)", "Голубика", "Blueberries"),
    l("Gortenziya", "Гортензия", "Hydrangeas"),
    l("Azaliya", "Азалия", "Azaleas"),
    l("Rododendron", "Рододендрон", "Rhododendrons"),
    l("Magnoliya", "Магнолия", "Magnolias"),
    l("Kameliya", "Камелия", "Camellias"),
    l("Veresk o‘simliklari", "Вересковые растения", "Heathers"),
  ],
  benefitsImage: "/assets/acidic-soil-benefits.png",
  guideImage: "/assets/acidic-soil-usage-guide.png",
  productImage: "/assets/acidic-soil-product-benefits.png",
  methods: [
    {
      title: l("Tuvakni tayyorlash", "Подготовка горшка", "Prepare the pot"),
      steps: [
        l(
          "Drenaj teshiklari bor tuvak tanlang.",
          "Выберите горшок с дренажными отверстиями.",
          "Choose a pot with drainage holes.",
        ),
        l(
          "Tuvak tagiga 2–4 cm keramzit yoki shag‘aldan drenaj qatlami yoting.",
          "Уложите на дно слой дренажа из керамзита или гальки толщиной 2–4 см.",
          "Add a 2–4 cm drainage layer of expanded clay or gravel to the bottom.",
        ),
      ],
    },
    {
      title: l("Grunt solish", "Заполнение грунтом", "Fill with soil"),
      steps: [
        l(
          "Kislotali gruntni soling va ildiz to‘pi uchun joy qoldiring.",
          "Насыпьте кислый грунт, оставив место для корневого кома.",
          "Add acidic soil, leaving room for the root ball.",
        ),
      ],
    },
    {
      title: l("O‘simlik ekish", "Посадка растения", "Plant"),
      steps: [
        l(
          "O‘simlikni joylashtiring, ildiz atrofiga grunt to‘ldiring va yengil zichlang.",
          "Разместите растение, заполните грунтом пространство вокруг корней и слегка уплотните.",
          "Position the plant, fill around the roots with soil and firm it lightly.",
        ),
        l(
          "Ekib bo‘lgach, yaxshilab sug‘oring.",
          "После посадки обильно полейте.",
          "Water thoroughly after planting.",
        ),
      ],
    },
    {
      title: l("Ustki qatlam va mulcha", "Верхний слой и мульча", "Top layer and mulch"),
      steps: [
        l(
          "Mavsum davomida 1–2 marta gruntning ustki qatlamini yangilang.",
          "Обновляйте верхний слой грунта 1–2 раза за сезон.",
          "Refresh the top layer of soil once or twice per season.",
        ),
        l(
          "Mulchalash uchun tuproq yuzasiga 2–3 cm qalinlikda qatlam yoying.",
          "Для мульчирования распределите по поверхности слой толщиной 2–3 см.",
          "For mulching, spread a 2–3 cm layer over the soil surface.",
        ),
      ],
    },
  ],
  readyNotice: l(
    "Substrat foydalanishga tayyor, qo‘shimcha tayyorlash talab qilinmaydi.",
    "Субстрат готов к использованию и не требует дополнительной подготовки.",
    "The substrate is ready to use and needs no additional preparation.",
  ),
};

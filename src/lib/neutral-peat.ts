import type { Lang } from "./i18n";

const l = (uz: string, ru: string, en: string): Record<Lang, string> => ({ uz, ru, en });

export const neutralPeat = {
  subtitle: l(
    "Neytrallashtirilgan torf, 0–10 mm mayda fraksiya, pH 5,5–6,5",
    "Нейтрализованный торф мелкой фракции 0–10 мм, pH 5,5–6,5",
    "Neutralized fine-fraction peat, 0–10 mm, pH 5.5–6.5",
  ),
  description: l(
    "UNUMDOR® neytrallashtirilgan torfi — bir xil, yengil va g‘ovak tuzilishga ega tabiiy organik material. Namlikni ushlab turishga va havo almashinuviga yordam beradi; ko‘chatlar, xona va bog‘ o‘simliklarini yetishtirish hamda professional tuproq aralashmalarini tayyorlash uchun mos.",
    "Нейтрализованный торф UNUMDOR® — натуральный органический материал однородной, лёгкой и пористой структуры. Помогает удерживать влагу и поддерживать воздухообмен; подходит для рассады, комнатных и садовых растений, а также для приготовления профессиональных почвенных смесей.",
    "UNUMDOR® neutralized peat is a natural organic material with a uniform, light and porous structure. It helps retain moisture and support airflow; suitable for seedlings, indoor and garden plants, and professional growing mixes.",
  ),
  image: "/assets/neutral-peat-product.png",
  images: {
    mixes: "/assets/neutral-peat-mix-guide.png",
    seedlings: "/assets/neutral-peat-seedlings-guide.png",
    care: "/assets/neutral-peat-care-guide.png",
  },
  benefits: [
    l(
      "pH 5,5–6,5 — ko‘plab turdagi o‘simliklarni yetishtirish uchun qulay muhit.",
      "pH 5,5–6,5 — благоприятная среда для выращивания многих видов растений.",
      "pH 5.5–6.5 provides a suitable environment for growing many types of plants.",
    ),
    l(
      "0–10 mm mayda fraksiya bir xil substrat va tuproq aralashmalarini tayyorlashga mos.",
      "Мелкая фракция 0–10 мм подходит для приготовления однородного субстрата и почвенных смесей.",
      "The fine 0–10 mm fraction is suitable for preparing uniform substrate and growing mixes.",
    ),
    l(
      "Namlikni samarali ushlab turishga va suv muvozanatini saqlashga yordam beradi.",
      "Помогает удерживать влагу и поддерживать водный баланс.",
      "Helps retain moisture and maintain a balanced water supply.",
    ),
    l(
      "Havo o‘tkazuvchanligi ildizlarga havo yetib borishiga ko‘maklashadi.",
      "Воздухопроницаемость помогает обеспечить доступ воздуха к корням.",
      "Its air permeability helps provide airflow to plant roots.",
    ),
    l(
      "Yengil va g‘ovak tuzilishi tuproq strukturasini yaxshilashga yordam beradi.",
      "Лёгкая и пористая структура помогает улучшить структуру почвы.",
      "Its light, porous structure helps improve growing-mix structure.",
    ),
    l(
      "Tabiiy kelib chiqishga ega organik asos.",
      "Органическая основа натурального происхождения.",
      "An organic base of natural origin.",
    ),
  ],
  applications: [
    l(
      "Sabzavot va gul ko‘chatlarini yetishtirish",
      "Выращивание рассады овощей и цветов",
      "Growing vegetable and flower seedlings",
    ),
    l(
      "Xona va dekorativ o‘simliklar",
      "Комнатные и декоративные растения",
      "Indoor and ornamental plants",
    ),
    l("Gullar va bog‘ ekinlari", "Цветы и садовые культуры", "Flowers and garden crops"),
    l("Issiqxonalar va ko‘chatxonalar", "Теплицы и питомники", "Greenhouses and nurseries"),
    l(
      "Universal va maxsus tuproq aralashmalari",
      "Универсальные и специализированные почвенные смеси",
      "Universal and specialty growing mixes",
    ),
    l(
      "Professional o‘simlik substratlarini tayyorlash",
      "Приготовление профессиональных субстратов для растений",
      "Preparing professional plant substrates",
    ),
    l(
      "Perlit, vermikulit, biogumus va boshqa komponentlar bilan aralashtirish",
      "Смешивание с перлитом, вермикулитом, биогумусом и другими компонентами",
      "Mixing with perlite, vermiculite, biogumus and other components",
    ),
  ],
  specifications: [
    {
      name: l("Mahsulot turi", "Тип продукта", "Product type"),
      value: l("Neytrallashtirilgan torf", "Нейтрализованный торф", "Neutralized peat"),
    },
    { name: l("Fraksiya", "Фракция", "Fraction"), value: l("0–10 mm", "0–10 мм", "0–10 mm") },
    {
      name: l("Kislotalilik (pH)", "Кислотность (pH)", "Acidity (pH)"),
      value: l("5,5–6,5", "5,5–6,5", "5.5–6.5"),
    },
    {
      name: l("Tuzilishi", "Структура", "Texture"),
      value: l("Mayda va bir xil", "Мелкая и однородная", "Fine and uniform"),
    },
    { name: l("Qadoq hajmi", "Объём упаковки", "Package size"), value: l("20 L", "20 л", "20 L") },
    {
      name: l("Ishlab chiqarilgan mamlakat", "Страна производства", "Country of manufacture"),
      value: l("Rossiya", "Россия", "Russia"),
    },
    {
      name: l("Uskuna", "Оборудование", "Equipment"),
      value: l(
        "Kanadaning Premier Tech kompaniyasi uskunasi",
        "Оборудование канадской компании Premier Tech",
        "Equipment from Canada's Premier Tech",
      ),
    },
    {
      name: l("Mo‘ljallangan", "Назначение", "Intended for"),
      value: l(
        "Bog‘dorchilik va o‘simlik yetishtirish",
        "Садоводство и выращивание растений",
        "Gardening and plant growing",
      ),
    },
  ],
  recipes: [
    {
      title: l("Ko‘chatlar uchun", "Для рассады", "For seedlings"),
      ingredients: [
        l("Torf — 70%", "Торф — 70%", "Peat — 70%"),
        l("Perlit — 20%", "Перлит — 20%", "Perlite — 20%"),
        l("Biogumus — 10%", "Биогумус — 10%", "Biogumus — 10%"),
      ],
    },
    {
      title: l("Xona o‘simliklari uchun", "Для комнатных растений", "For indoor plants"),
      ingredients: [
        l("Torf — 60%", "Торф — 60%", "Peat — 60%"),
        l("Perlit — 20%", "Перлит — 20%", "Perlite — 20%"),
        l("Vermikulit — 10%", "Вермикулит — 10%", "Vermiculite — 10%"),
        l("Biogumus — 10%", "Биогумус — 10%", "Biogumus — 10%"),
      ],
    },
    {
      title: l("Bog‘ ekinlari uchun", "Для садовых культур", "For garden crops"),
      ingredients: [
        l("Torf — 50%", "Торф — 50%", "Peat — 50%"),
        l("Bog‘ tuprog‘i — 30%", "Садовая земля — 30%", "Garden soil — 30%"),
        l("Perlit — 10%", "Перлит — 10%", "Perlite — 10%"),
        l("Biogumus — 10%", "Биогумус — 10%", "Biogumus — 10%"),
      ],
    },
  ],
  preparationSteps: [
    l(
      "Kerakli komponentlarni tayyorlang.",
      "Подготовьте необходимые компоненты.",
      "Prepare the required components.",
    ),
    l(
      "Torfni perlit yoki vermikulit kabi yumshatuvchi komponentlar va biogumus kabi oziqlantiruvchi qo‘shimchalar bilan aralashtiring.",
      "Смешайте торф с разрыхлителями (перлитом, вермикулитом) и питательными добавками (биогумусом).",
      "Mix peat with loosening materials such as perlite or vermiculite and nourishing additions such as biogumus.",
    ),
    l(
      "Bir xil tuzilma hosil bo‘lguncha yaxshilab aralashtiring.",
      "Тщательно перемешайте до однородной структуры.",
      "Mix thoroughly until the texture is uniform.",
    ),
    l(
      "Tayyor substratdan urug‘ ekish, ko‘chat yetishtirish yoki o‘simliklarni ko‘chirib o‘tqazishda foydalaning.",
      "Используйте готовый субстрат для посева семян, выращивания рассады или пересадки растений.",
      "Use the prepared substrate for sowing seeds, growing seedlings or repotting plants.",
    ),
  ],
  seedlingSteps: [
    l(
      "Drenaj teshiklari bor idish yoki ko‘chat kassetasini tayyorlang.",
      "Подготовьте ёмкость или кассету для рассады с дренажными отверстиями.",
      "Prepare a container or seedling tray with drainage holes.",
    ),
    l(
      "Idishni neytrallashtirilgan torf bilan to‘ldiring.",
      "Наполните ёмкость нейтрализованным торфом.",
      "Fill the container with neutralized peat.",
    ),
    l(
      "Urug‘larni yuzaga bir tekis seping va ustidan yupqa torf seping.",
      "Равномерно распределите семена по поверхности и слегка присыпьте торфом.",
      "Distribute seeds evenly over the surface and cover them lightly with peat.",
    ),
    l(
      "Tuproqni namlang va namligini me’yorida saqlang.",
      "Увлажните субстрат и поддерживайте умеренную влажность.",
      "Moisten the substrate and keep it moderately moist.",
    ),
    l(
      "Infografikada dastlabki nihollar 7–14 kunda ko‘rina boshlashi ko‘rsatilgan; muddat ekin va sharoitga qarab farq qilishi mumkin.",
      "На инфографике указано, что первые всходы появляются через 7–14 дней; срок может зависеть от культуры и условий.",
      "The infographic indicates first sprouts in 7–14 days; timing may vary by crop and growing conditions.",
    ),
  ],
  careSteps: [
    l(
      "Mo‘tadil sug‘oring, ortiqcha namlashdan saqlaning.",
      "Поливайте умеренно, избегая переувлажнения.",
      "Water moderately and avoid overwatering.",
    ),
    l(
      "O‘simlik ehtiyojiga mos yetarli yorug‘lik bilan ta’minlang.",
      "Обеспечьте достаточно света с учётом потребностей растения.",
      "Provide sufficient light according to the plant’s needs.",
    ),
    l(
      "Infografikada ko‘pchilik o‘simliklar uchun +18…+26 °C harorat oralig‘i tavsiya etilgan.",
      "На инфографике для большинства растений рекомендован диапазон +18…+26 °C.",
      "The infographic recommends +18…+26 °C for most plants.",
    ),
    l(
      "Zarurat bo‘lsa, ko‘rsatmaga muvofiq organik yoki kompleks o‘g‘it bilan oziqlantiring.",
      "При необходимости подкармливайте органическими или комплексными удобрениями согласно инструкции.",
      "If needed, feed with organic or complete fertilizer according to its instructions.",
    ),
    l(
      "Ildizlarga havo yetib borishiga yordam berish uchun tuproqning ustki qatlamini ehtiyotkorlik bilan yumshating.",
      "Осторожно рыхлите верхний слой почвы, чтобы улучшить доступ воздуха к корням.",
      "Loosen the topsoil carefully to improve airflow to the roots.",
    ),
  ],
};

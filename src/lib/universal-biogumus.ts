import type { Lang } from "./i18n";

const l = (uz: string, ru: string, en: string): Record<Lang, string> => ({ uz, ru, en });

export const universalBiogumus = {
  subtitle: l(
    "O‘simliklar uchun universal tuproq aralashmasi",
    "Универсальная почвенная смесь для растений",
    "Universal growing mix for plants",
  ),
  description: l(
    "UNUMDOR® «Biogumus» — sabzavot, mevali, rezavor, manzarali va xona o‘simliklari uchun tayyor oziqlantiruvchi tuproq aralashmasi. Tarkibida biogumus, vermikulit, perlit, go‘ng, yog‘och po‘stlog‘i hamda makro va mikroelementlar majmuasi mavjud.",
    "UNUMDOR® «Биогумус» — готовая питательная почвенная смесь для овощных, плодовых, ягодных, декоративных и комнатных растений. Содержит биогумус, вермикулит, перлит, навоз, древесную кору и комплекс макро- и микроэлементов.",
    "UNUMDOR® “Biogumus” is a ready-to-use nourishing growing mix for vegetables, fruit, berries, ornamental and indoor plants. It contains vermicompost, vermiculite, perlite, manure, wood bark, and a complex of macro- and micronutrients.",
  ),
  compositionImage: "/assets/universal-biogumus-composition.png",
  guideImage: "/assets/universal-biogumus-guide.png",
  ingredients: [
    {
      name: l("Biogumus", "Биогумус", "Vermicompost"),
      detail: l(
        "O‘simliklar uchun oziqa moddalarini ta’minlaydi.",
        "Обеспечивает растения питательными веществами.",
        "Provides nutrients for plants.",
      ),
    },
    {
      name: l("Vermikulit", "Вермикулит", "Vermiculite"),
      detail: l(
        "Namlikni saqlashga yordam beradi.",
        "Помогает удерживать влагу.",
        "Helps retain moisture.",
      ),
    },
    {
      name: l("Perlit", "Перлит", "Perlite"),
      detail: l(
        "Tuproq g‘ovakligi va havo almashinuvini yaxshilaydi.",
        "Улучшает пористость почвы и воздухообмен.",
        "Improves soil porosity and air exchange.",
      ),
    },
    {
      name: l("Go‘ng", "Навоз", "Manure"),
      detail: l("Tabiiy o‘g‘it.", "Натуральное удобрение.", "A natural fertilizer."),
    },
    {
      name: l("Yog‘och po‘stlog‘i", "Древесная кора", "Wood bark"),
      detail: l(
        "Tuproq tuzilishini yaxshilashga yordam beradi.",
        "Помогает улучшить структуру почвы.",
        "Helps improve soil structure.",
      ),
    },
    {
      name: l("Makro va mikroelementlar", "Макро- и микроэлементы", "Macro- and micronutrients"),
      detail: l(
        "O‘simliklarni oziqlantiradi.",
        "Обеспечивают питание растений.",
        "Provide plant nutrition.",
      ),
    },
  ],
  benefits: [
    l("Tuproq tuzilishini yaxshilaydi", "Улучшает структуру почвы", "Improves soil structure"),
    l(
      "Havo va namlikni saqlash xususiyatini oshiradi",
      "Улучшает удержание воздуха и влаги",
      "Improves air and moisture retention",
    ),
    l(
      "Kuchli ildiz tizimi rivojlanishiga yordam beradi",
      "Способствует развитию сильной корневой системы",
      "Supports strong root system development",
    ),
    l(
      "O‘simliklarni oson o‘zlashtiriladigan oziqa elementlari bilan ta’minlaydi",
      "Обеспечивает растения легкоусвояемыми элементами питания",
      "Provides plants with readily available nutrients",
    ),
    l(
      "Organik va gumus moddalariga boy",
      "Богат органическими и гумусовыми веществами",
      "Rich in organic and humus substances",
    ),
    l(
      "O‘simliklarning faol o‘sishini qo‘llab-quvvatlaydi",
      "Поддерживает активный рост растений",
      "Supports active plant growth",
    ),
    l(
      "Tabiiy mineral komponentlarni o‘z ichiga oladi",
      "Содержит природные минеральные компоненты",
      "Contains natural mineral components",
    ),
    l("Foydalanishga tayyor", "Готов к применению", "Ready to use"),
  ],
  plants: [
    l("Sabzavot ekinlari", "Овощные культуры", "Vegetable crops"),
    l("Rezavor o‘simliklar", "Ягодные растения", "Berry plants"),
    l("Mevali daraxtlar va butalar", "Плодовые деревья и кустарники", "Fruit trees and shrubs"),
    l("Gulli o‘simliklar", "Цветущие растения", "Flowering plants"),
    l("Dekorativ o‘simliklar", "Декоративные растения", "Ornamental plants"),
    l("Xona o‘simliklari", "Комнатные растения", "Indoor plants"),
    l("Ko‘chatlar", "Рассада", "Seedlings"),
  ],
  methods: [
    {
      title: l("Ekish paytida", "При посадке", "When planting"),
      steps: [
        l(
          "Gultuvakni substrat bilan taxminan 1/3 qismigacha to‘ldiring.",
          "Заполните горшок субстратом примерно на треть.",
          "Fill the pot about one-third full with substrate.",
        ),
        l(
          "O‘simlikni ildizlarini yoygan holda joylashtiring.",
          "Разместите растение, расправив корни.",
          "Place the plant with its roots spread out.",
        ),
        l(
          "Substrat bilan to‘ldiring, yengil zichlang va sug‘oring.",
          "Добавьте субстрат, слегка уплотните и полейте.",
          "Add substrate, lightly firm it and water.",
        ),
      ],
    },
    {
      title: l("Ko‘chirib o‘tqazishda", "При пересадке", "When transplanting"),
      steps: [
        l(
          "O‘simlikni eski tuvagidan ehtiyotkorlik bilan chiqaring.",
          "Осторожно извлеките растение из старого горшка.",
          "Carefully remove the plant from its old pot.",
        ),
        l(
          "Eski tuproqni olib tashlab, o‘simlikni yangi substratga ko‘chiring.",
          "Удалите старую почву и пересадите растение в свежий субстрат.",
          "Remove the old soil and transplant the plant into fresh substrate.",
        ),
        l(
          "Yengil sug‘oring va o‘simlikning 3–7 kun moslashishiga imkon bering.",
          "Слегка полейте и дайте растению 3–7 дней на адаптацию.",
          "Water lightly and allow the plant 3–7 days to adapt.",
        ),
      ],
    },
    {
      title: l("Ko‘chat yetishtirishda", "При выращивании рассады", "When growing seedlings"),
      steps: [
        l(
          "Idishlarni substrat bilan to‘ldiring.",
          "Заполните ёмкости субстратом.",
          "Fill the containers with substrate.",
        ),
        l(
          "Urug‘larni kerakli chuqurlikka eking.",
          "Посейте семена на нужную глубину.",
          "Sow the seeds at the required depth.",
        ),
        l(
          "Yengil sug‘oring va yetarli yorug‘lik bilan ta’minlang.",
          "Слегка полейте и обеспечьте достаточное освещение.",
          "Water lightly and provide sufficient light.",
        ),
      ],
    },
    {
      title: l(
        "Bog‘ tuprog‘ini yaxshilashda",
        "Для улучшения садовой почвы",
        "To improve garden soil",
      ),
      steps: [
        l(
          "Substratni tuproq yuzasiga 1 m² ga 2–5 litr hisobida bir tekis yoying.",
          "Равномерно распределите 2–5 л субстрата на 1 м² почвы.",
          "Spread 2–5 L of substrate evenly over each 1 m² of soil.",
        ),
        l(
          "Tuproqning ustki qatlami bilan aralashtiring va sug‘oring.",
          "Перемешайте с верхним слоем почвы и полейте.",
          "Mix into the topsoil and water.",
        ),
      ],
    },
  ],
  care: l(
    "Namlikni me’yorida saqlang, o‘simlik uchun yetarli yorug‘lik va unga mos qulay haroratni ta’minlang. Zarurat bo‘lsa, qo‘shimcha oziqlantiring.",
    "Поддерживайте умеренную влажность, обеспечьте достаточное освещение и комфортную для растения температуру. При необходимости дополнительно подкармливайте.",
    "Maintain moderate moisture, provide sufficient light and a comfortable temperature for the plant. Feed additionally when needed.",
  ),
  notice: l(
    "Substrat foydalanishga tayyor, qo‘shimcha ishlov talab qilmaydi. Ortiqcha sug‘orib yubormang.",
    "Субстрат готов к использованию и не требует дополнительной обработки. Не допускайте переувлажнения.",
    "The substrate is ready to use and needs no additional preparation. Avoid waterlogging.",
  ),
  storage: l(
    "Quruq, salqin joyda, to‘g‘ridan-to‘g‘ri quyosh nurlaridan himoyalangan holda saqlang.",
    "Храните в сухом прохладном месте, защищённом от прямых солнечных лучей.",
    "Store in a dry, cool place protected from direct sunlight.",
  ),
  specifications: [
    { name: l("pH", "pH", "pH"), value: "6,0–6,8" },
    {
      name: l(
        "EC (elektr o‘tkazuvchanligi)",
        "EC (электропроводность)",
        "EC (electrical conductivity)",
      ),
      value: "≤ 2,0 mS/cm",
    },
    { name: l("Namlik", "Влажность", "Moisture"), value: "40–60%" },
    { name: l("Organik moddalar", "Органические вещества", "Organic matter"), value: "≥ 60%" },
    { name: l("Gumus moddalari", "Гумусовые вещества", "Humus substances"), value: "≥ 5%" },
    {
      name: l("Saqlash muddati", "Срок хранения", "Shelf life"),
      value: l("24 oy", "24 месяца", "24 months"),
    },
  ],
};

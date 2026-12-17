import type { Lang } from "./i18n";

const l = (uz: string, ru: string, en: string): Record<Lang, string> => ({ uz, ru, en });

export const biogumus = {
  subtitle: l(
    "Professional oziqlantiruvchi substrat",
    "Профессиональный питательный субстрат",
    "Professional nourishing substrate",
  ),
  description: l(
    "UNUMDOR® «Biogumus» — yuqori sifatli biogumus asosida, yuqori torf, yuvilgan kokos substrati va tabiiy mineral komponentlar qo‘shilgan professional oziqlantiruvchi substrat. Organik va mineral tarkibiy qismlarning puxta tanlangan kombinatsiyasi tuproqda havo, namlik, struktura va oziqlanishning optimal muvozanatini ta’minlaydi. Bu o‘simliklarning kuchli ildiz tizimini shakllantirishi va faol o‘sishi uchun qulay muhit yaratadi.",
    "UNUMDOR® «Биогумус» — профессиональный питательный субстрат на основе высококачественного биогумуса с добавлением верхового торфа, промытого кокосового субстрата и природных минеральных компонентов. Тщательно подобранное сочетание органических и минеральных компонентов обеспечивает оптимальный баланс воздуха, влаги, структуры и питания в почве. Это создаёт благоприятную среду для формирования сильной корневой системы и активного роста растений.",
    "UNUMDOR® “Biogumus” is a professional nourishing substrate based on high-quality vermicompost, with added sphagnum peat, washed coco coir and natural mineral components. Its carefully selected organic and mineral ingredients provide an optimal balance of air, moisture, structure and nutrition in the soil, creating a supportive environment for strong root systems and active plant growth.",
  ),
  ingredients: [
    {
      key: "vermicompost",
      image: "/assets/biogumus-component-vermicompost.png",
      name: l("Biogumus", "Биогумус", "Vermicompost"),
    },
    {
      key: "peat",
      image: "/assets/biogumus-component-peat.png",
      name: l("Yuqori sfagnum torfi", "Верховой сфагновый торф", "High sphagnum peat"),
    },
    {
      key: "coco",
      image: "/assets/biogumus-component-coco-coir.png",
      name: l("Yuvilgan kokos substrati", "Промытый кокосовый субстрат", "Washed coco coir"),
    },
    {
      key: "perlite",
      image: "/assets/biogumus-component-perlite.png",
      name: l("Kengaytirilgan perlit", "Вспученный перлит", "Expanded perlite"),
    },
    {
      key: "vermiculite",
      image: "/assets/biogumus-component-vermiculite.png",
      name: l("Kengaytirilgan vermikulit", "Вспученный вермикулит", "Expanded vermiculite"),
    },
    {
      key: "zeolite",
      image: "/assets/biogumus-component-zeolite.png",
      name: l("Vulkanik zeolit", "Вулканический цеолит", "Volcanic zeolite"),
    },
    {
      key: "charcoal",
      image: "/assets/biogumus-component-charcoal.png",
      name: l("Yog‘och ko‘miri", "Древесный уголь", "Wood charcoal"),
    },
    {
      key: "fertilizer",
      image: "/assets/biogumus-component-organomineral-fertilizer.png",
      name: l(
        "Kompleks organomineral o‘g‘it",
        "Комплексное органоминеральное удобрение",
        "Complex organomineral fertilizer",
      ),
    },
    {
      key: "moisture",
      image: "/assets/biogumus-component-moisture-retainer.png",
      name: l(
        "Namlikni saqlovchi vosita",
        "Влагоудерживающий компонент",
        "Moisture-retaining agent",
      ),
    },
  ],
  benefits: [
    l(
      "Organik moddalar miqdori yuqori",
      "Высокое содержание органических веществ",
      "High organic matter content",
    ),
    l("Gumin moddalarga boy", "Богат гуминовыми веществами", "Rich in humic substances"),
    l(
      "Substrat strukturasini yaxshilaydi",
      "Улучшает структуру субстрата",
      "Improves substrate structure",
    ),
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
      "O‘simliklarni o‘zlashtira oladigan oziqa elementlari bilan ta’minlaydi",
      "Обеспечивает растения доступными элементами питания",
      "Provides plants with available nutrients",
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
    l("Rezavor ekinlar", "Ягодные культуры", "Berry crops"),
    l("Mevali daraxtlar va butalar", "Плодовые деревья и кустарники", "Fruit trees and shrubs"),
    l("Gulli o‘simliklar", "Цветущие растения", "Flowering plants"),
    l("Manzarali o‘simliklar", "Декоративные растения", "Ornamental plants"),
    l("Xona o‘simliklari", "Комнатные растения", "Indoor plants"),
    l("Ko‘chatlar", "Рассада", "Seedlings"),
  ],
  methods: [
    {
      title: l("O‘simlik ekishda", "При посадке растения", "When planting"),
      steps: [
        l(
          "Gultuvak yoki ekish chuquriga substrat soling.",
          "Насыпьте субстрат в горшок или посадочную яму.",
          "Add substrate to the pot or planting hole.",
        ),
        l(
          "O‘simlikni ildizlarini ehtiyotkorlik bilan yoygan holda joylashtiring.",
          "Разместите растение, аккуратно расправив корни.",
          "Position the plant, carefully spreading its roots.",
        ),
        l(
          "Bo‘shliqlarni substrat bilan to‘ldiring, yengil zichlang va yaxshilab sug‘oring.",
          "Заполните пустоты субстратом, слегка уплотните и хорошо полейте.",
          "Fill the gaps with substrate, lightly firm it and water thoroughly.",
        ),
      ],
    },
    {
      title: l("O‘simliklarni ko‘chirib ekishda", "При пересадке растений", "When transplanting"),
      steps: [
        l(
          "O‘simlikni eski gultuvagidan ehtiyotkorlik bilan chiqaring.",
          "Аккуратно извлеките растение из старого горшка.",
          "Carefully remove the plant from its old pot.",
        ),
        l(
          "Shikastlangan ildizlarini olib tashlang va yangi substratga ko‘chiring.",
          "Удалите повреждённые корни и пересадите в свежий субстрат.",
          "Remove damaged roots and transplant into fresh substrate.",
        ),
        l(
          "Ko‘chirib ekilgandan so‘ng yaxshilab sug‘oring.",
          "После пересадки хорошо полейте растение.",
          "Water thoroughly after transplanting.",
        ),
      ],
    },
    {
      title: l(
        "Tuproq unumdorligini oshirishda",
        "Для повышения плодородия почвы",
        "To improve soil fertility",
      ),
      steps: [
        l(
          "Substratdan tayyor tuproq aralashmasi sifatida foydalaning yoki bog‘ tuprog‘i bilan aralashtiring.",
          "Используйте субстрат как готовую почвенную смесь или смешайте с садовой землёй.",
          "Use as a ready-to-use growing medium or mix with garden soil.",
        ),
        l(
          "Bu tuproq unumdorligi, struktura va organik moddalar miqdorini oshirishga yordam beradi.",
          "Это помогает повысить плодородие почвы, улучшить её структуру и увеличить содержание органических веществ.",
          "This helps improve soil fertility and structure and increase organic matter content.",
        ),
      ],
    },
  ],
  care: l(
    "Ustki qatlam quriganda sug‘oring. O‘simlikni unga mos yorug‘lik sharoitiga joylashtiring, qulay haroratni saqlang va zarurat bo‘lsa qo‘shimcha oziqlantiring.",
    "Поливайте по мере подсыхания верхнего слоя. Размещайте растение при подходящем освещении, поддерживайте комфортную для него температуру и при необходимости дополнительно подкармливайте.",
    "Water as the top layer dries. Place the plant in suitable light, maintain a comfortable temperature for it and provide additional feeding when needed.",
  ),
  storage: l(
    "Quruq, salqin joyda saqlang. To‘g‘ridan-to‘g‘ri quyosh nurlaridan saqlang va qadoqni mahkam yopib qo‘ying.",
    "Храните в сухом прохладном месте. Избегайте прямых солнечных лучей и плотно закрывайте упаковку.",
    "Store in a dry, cool place. Keep out of direct sunlight and close the package tightly.",
  ),
  specifications: [
    { name: l("pH", "pH", "pH"), value: "6,0–6,8" },
    { name: l("EC", "EC", "EC"), value: "≤ 2,0 mS/cm" },
    { name: l("Namlik", "Влажность", "Moisture"), value: "40–60%" },
    { name: l("Organik moddalar", "Органические вещества", "Organic matter"), value: "≥ 60%" },
    { name: l("Gumin moddalar", "Гуминовые вещества", "Humic substances"), value: "≥ 5%" },
    {
      name: l("Saqlash muddati", "Срок хранения", "Shelf life"),
      value: l("24 oy", "24 месяца", "24 months"),
    },
  ],
};

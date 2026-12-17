import type { Lang } from "./i18n";

const l = (uz: string, ru: string, en: string): Record<Lang, string> => ({ uz, ru, en });

export const larchBark = {
  subtitle: l(
    "Orxideya va aroid o‘simliklari uchun 0–1 sm tabiiy tilog‘och po‘stlog‘i",
    "Натуральная кора лиственницы 0–1 см для орхидей и ароидных растений",
    "Natural 0–1 cm larch bark for orchids and aroid plants",
  ),
  description: l(
    "UNUMDOR® tabiiy daraxt po‘stlog‘i xona o‘simliklari uchun substrat tayyorlash va parvarish qilishda foydalanishga mo‘ljallangan. Orxideyalar, aroid o‘simliklari va boshqa manzarali gullar uchun mos; mustaqil substrat komponenti sifatida yoki boshqa tarkibiy qismlar bilan aralashtirib ishlatish mumkin.",
    "Натуральная кора UNUMDOR® предназначена для приготовления субстрата и ухода за комнатными растениями. Подходит для орхидей, ароидных и других декоративных растений; используйте её как самостоятельный компонент субстрата или смешивайте с другими компонентами.",
    "UNUMDOR® natural bark is intended for preparing substrate and caring for indoor plants. Suitable for orchids, aroids and other ornamental plants; use it as a standalone substrate component or mix it with other components.",
  ),
  image: "/assets/larch-bark-granules.png",
  guideImage: "/assets/larch-bark-usage-guide.png",
  benefits: [
    l(
      "Tabiiy yog‘och materialidan tayyorlangan.",
      "Изготовлена из натурального древесного материала.",
      "Made from natural wood material.",
    ),
    l(
      "Suvning erkin o‘tishiga yordam beradi.",
      "Помогает воде свободно проходить через субстрат.",
      "Helps water pass freely through the substrate.",
    ),
    l(
      "Substratning havo o‘tkazuvchanligini ta’minlashga ko‘maklashadi.",
      "Способствует воздухопроницаемости субстрата.",
      "Helps maintain airflow through the substrate.",
    ),
    l(
      "Turli substrat aralashmalarini tayyorlash uchun mos.",
      "Подходит для приготовления различных субстратных смесей.",
      "Suitable for preparing different substrate mixes.",
    ),
    l(
      "Orxideya va aroid o‘simliklari uchun foydalanish mumkin.",
      "Можно использовать для орхидей и ароидных растений.",
      "Can be used for orchids and aroid plants.",
    ),
  ],
  applications: [
    l("Orxideyalar", "Орхидеи", "Orchids"),
    l("Aroid o‘simliklari", "Ароидные растения", "Aroid plants"),
    l(
      "Boshqa manzarali xona gullari",
      "Другие декоративные комнатные растения",
      "Other ornamental houseplants",
    ),
    l(
      "Mustaqil substrat komponenti yoki aralashma tarkibi",
      "Самостоятельный компонент субстрата или часть смеси",
      "A standalone substrate component or part of a mix",
    ),
  ],
  specifications: [
    {
      name: l("Fraksiya", "Фракция", "Particle size"),
      value: l("0–1 sm", "0–1 см", "0–1 cm"),
    },
    {
      name: l("Material", "Материал", "Material"),
      value: l("Tabiiy tilog‘och po‘stlog‘i", "Натуральная кора лиственницы", "Natural larch bark"),
    },
    {
      name: l("Qo‘llanishi", "Применение", "Use"),
      value: l("Substrat komponenti", "Компонент субстрата", "Substrate component"),
    },
  ],
  methods: [
    {
      title: l(
        "Substrat komponenti sifatida",
        "Как компонент субстрата",
        "Use as a substrate component",
      ),
      steps: [
        l(
          "Po‘stloqni orxideya va aroid o‘simliklari uchun substrat komponenti sifatida ishlating.",
          "Используйте кору как компонент субстрата для орхидей и ароидных растений.",
          "Use the bark as a substrate component for orchids and aroid plants.",
        ),
      ],
    },
    {
      title: l(
        "Ishlatishdan oldin tekshirish",
        "Проверьте перед использованием",
        "Inspect before use",
      ),
      steps: [
        l(
          "Po‘stloqni ko‘zdan kechiring va begona aralashmalarni olib tashlang.",
          "Осмотрите кору и удалите посторонние включения.",
          "Inspect the bark and remove any foreign material.",
        ),
      ],
    },
    {
      title: l("Namlikni moslash", "Отрегулируйте влажность", "Adjust moisture"),
      steps: [
        l(
          "Zarur bo‘lsa, boshqa komponentlar bilan aralashtirishdan oldin po‘stloqni namlang.",
          "При необходимости увлажните кору перед смешиванием с другими компонентами.",
          "If needed, moisten the bark before mixing it with other components.",
        ),
      ],
    },
    {
      title: l("Aralashma tayyorlash", "Приготовьте смесь", "Prepare the mix"),
      steps: [
        l(
          "O‘simlik ehtiyojiga qarab boshqa komponentlar bilan aralashtiring.",
          "Смешайте с другими компонентами с учётом потребностей растения.",
          "Mix with other components according to the plant’s needs.",
        ),
      ],
    },
    {
      title: l("Ko‘chirib o‘tqazish", "Пересадите растение", "Repot the plant"),
      steps: [
        l(
          "Ko‘chirib o‘tqazishda aralashmani o‘simlik ildizlari atrofida bir tekis taqsimlang.",
          "При пересадке равномерно распределите смесь вокруг корней растения.",
          "When repotting, distribute the mix evenly around the plant’s roots.",
        ),
      ],
    },
  ],
  storage: [
    l("Quruq joyda saqlang.", "Храните в сухом месте.", "Store in a dry place."),
    l(
      "Ortiqcha namlikdan asrang.",
      "Берегите от избыточной влаги.",
      "Protect from excessive moisture.",
    ),
    l(
      "Ishlatgandan so‘ng qadoqni yopib qo‘ying.",
      "После использования закрывайте упаковку.",
      "Close the package after use.",
    ),
  ],
};

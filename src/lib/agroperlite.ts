import type { Lang } from "./i18n";

const l = (uz: string, ru: string, en: string): Record<Lang, string> => ({ uz, ru, en });

export const agroperlite = {
  subtitle: l(
    "Tuproq yumshatgich, aeratsiya va drenaj uchun",
    "Для разрыхления почвы, аэрации и дренажа",
    "For soil loosening, aeration and drainage",
  ),
  description: l(
    "UNUMDOR® Agroperlit — vulqon perlit jinsini yuqori haroratda ko‘pchitish orqali olinadigan tabiiy mineral material. Yengil va g‘ovak tuzilishi tuproq strukturasini yaxshilash, havo o‘tkazuvchanligini oshirish va ildizlar rivojlanishi uchun qulay muhit yaratishga yordam beradi.",
    "UNUMDOR® Агроперлит — природный минеральный материал, получаемый вспучиванием вулканической перлитовой породы при высокой температуре. Лёгкая пористая структура помогает улучшить почву, воздухообмен и создать условия для развития корней.",
    "UNUMDOR® Agroperlite is a natural mineral material made by expanding volcanic perlite rock at high temperatures. Its light, porous structure helps improve soil, airflow and conditions for root growth.",
  ),
  granuleImage: "/assets/agroperlite-granule-sizes.png",
  explainerImage: "/assets/agroperlite-explainer.png",
  benefitsImage: "/assets/agroperlite-benefits.png",
  benefits: [
    l(
      "Tuproq aeratsiyasini yaxshilab, ildizlarga havo yetib borishiga yordam beradi.",
      "Улучшает аэрацию почвы и помогает воздуху поступать к корням.",
      "Improves soil aeration and helps air reach the roots.",
    ),
    l(
      "Tuproq zichlashishining oldini olib, substratni g‘ovak va yumshoq saqlaydi.",
      "Предотвращает уплотнение почвы и сохраняет субстрат рыхлым и пористым.",
      "Helps prevent soil compaction and keeps the substrate loose and porous.",
    ),
    l(
      "Ortiqcha namlikning chiqib ketishiga ko‘maklashib, drenajni yaxshilaydi.",
      "Способствует отводу лишней влаги и улучшает дренаж.",
      "Helps excess moisture drain away and improves drainage.",
    ),
    l(
      "Namlikni shimib, uni o‘simlikka asta-sekin qaytarishga yordam beradi.",
      "Впитывает влагу и помогает постепенно отдавать её растению.",
      "Absorbs moisture and helps release it gradually to the plant.",
    ),
    l(
      "Tuproq aralashmasini yengil va havodor qiladi.",
      "Делает почвенную смесь более лёгкой и воздушной.",
      "Makes the growing mix lighter and airier.",
    ),
    l(
      "Mineral va kimyoviy jihatdan barqaror: chirimaydi, mog‘orlamaydi va parchalanmaydi.",
      "Минерально и химически стабилен: не гниёт, не плесневеет и не разлагается.",
      "Minerally and chemically stable: it does not rot, mold or decompose.",
    ),
    l(
      "Substrat tarkibida uzoq vaqt asosiy xususiyatlarini saqlaydi.",
      "Долго сохраняет свои основные свойства в составе субстрата.",
      "Retains its key properties in the substrate over time.",
    ),
  ],
  applications: [
    l(
      "Xona va dekorativ o‘simliklar",
      "Комнатные и декоративные растения",
      "Indoor and ornamental plants",
    ),
    l("Gullar va bog‘ ekinlari", "Цветы и садовые культуры", "Flowers and garden crops"),
    l(
      "Tuproq aralashmalarini tayyorlash",
      "Приготовление почвенных смесей",
      "Preparing growing mixes",
    ),
    l(
      "Og‘ir va zich tuproqni yaxshilash",
      "Улучшение тяжёлой и плотной почвы",
      "Improving heavy, compact soil",
    ),
    l("Issiqxonalar va ko‘chatxonalar", "Теплицы и питомники", "Greenhouses and nurseries"),
    l("Kaktuslar va sukkulentlar", "Кактусы и суккуленты", "Cacti and succulents"),
    l("Qalamchalarni ildizlantirish", "Укоренение черенков", "Rooting cuttings"),
    l("Gidroponika", "Гидропоника", "Hydroponics"),
  ],
  dosages: [
    {
      title: l("Xona o‘simliklari", "Комнатные растения", "Indoor plants"),
      range: "10–20%",
      detail: l(
        "Tuproq aralashmasiga qo‘shing.",
        "Добавьте в почвенную смесь.",
        "Add to the growing mix.",
      ),
    },
    {
      title: l("Ko‘chatlar", "Рассада", "Seedlings"),
      range: "20–30%",
      detail: l(
        "Ko‘chat uchun tayyorlanadigan substrat tarkibida ishlating.",
        "Используйте в составе субстрата для рассады.",
        "Use in the substrate prepared for seedlings.",
      ),
    },
    {
      title: l("Sukkulentlar va kaktuslar", "Суккуленты и кактусы", "Succulents and cacti"),
      range: "30–50%",
      detail: l(
        "Miqdorni tuproq tarkibiga qarab tanlang.",
        "Выбирайте количество с учётом состава почвы.",
        "Adjust the amount to the soil composition.",
      ),
    },
    {
      title: l("Drenajni yaxshilash", "Улучшение дренажа", "Improving drainage"),
      range: null,
      detail: l(
        "Asosiy substrat bilan aralashtiring yoki drenaj qatlamida foydalaning.",
        "Смешайте с основным субстратом или используйте в дренажном слое.",
        "Mix with the main substrate or use as a drainage layer.",
      ),
    },
  ],
};

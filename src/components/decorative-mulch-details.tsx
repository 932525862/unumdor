import { Check, Flower2, Layers, Leaf, Sprout } from "lucide-react";
import { decorativeMulch } from "@/lib/decorative-mulch";
import { pick, useLanguage } from "@/lib/i18n";

export function DecorativeMulchDetails() {
  const { lang } = useLanguage();

  return (
    <div className="decorative-mulch-details">
      <section className="container biogumus-overview">
        <div className="biogumus-overview-copy">
          <span className="eyebrow">
            <Leaf size={16} /> UNUMDOR® ·{" "}
            {pick(lang, "TABIIY MULCHA", "НАТУРАЛЬНАЯ МУЛЬЧА", "NATURAL MULCH")}
          </span>
          <h2>
            {pick(
              lang,
              "Tilog‘och po‘stlog‘idan tabiiy mulcha",
              "Натуральная мульча из коры лиственницы",
              "Natural mulch made from larch bark",
            )}
          </h2>
          <p className="large-copy">{decorativeMulch.description[lang]}</p>
        </div>
        <div className="biogumus-benefits">
          {decorativeMulch.benefits.map((benefit) => (
            <div key={benefit.en}>
              <Check size={18} />
              <span>{benefit[lang]}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="container biogumus-plants-specs">
        <div className="biogumus-plants">
          <div className="biogumus-section-heading">
            <span className="eyebrow">
              <Sprout size={16} />{" "}
              {pick(lang, "QO‘LLANILISH SOHALARI", "ОБЛАСТИ ПРИМЕНЕНИЯ", "APPLICATIONS")}
            </span>
            <h2>
              {pick(
                lang,
                "Bog‘ va manzarali hududlar uchun",
                "Для сада и декоративных зон",
                "For gardens and landscaped areas",
              )}
            </h2>
          </div>
          <div className="biogumus-plant-list">
            {decorativeMulch.applications.map((application) => (
              <div key={application.en}>
                <Flower2 size={19} />
                <span>{application[lang]}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="biogumus-specs">
          <div className="biogumus-section-heading">
            <span className="eyebrow">
              <Layers size={15} /> {pick(lang, "FRAKSIYALAR", "ФРАКЦИИ", "FRACTIONS")}
            </span>
            <h2>
              {pick(
                lang,
                "Kerakli o‘lchamni tanlang",
                "Выберите подходящий размер",
                "Choose a suitable size",
              )}
            </h2>
          </div>
          <div className="biogumus-plant-list">
            {decorativeMulch.fractions.map((fraction) => (
              <div key={fraction.en}>
                <Layers size={19} />
                <span>{fraction[lang]}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container wood-charcoal-usage">
        <div className="biogumus-section-heading">
          <span className="eyebrow">
            <Layers size={15} />{" "}
            {pick(lang, "FRAKSIYA O‘LCHAMLARI", "РАЗМЕРЫ ФРАКЦИЙ", "FRACTION SIZES")}
          </span>
          <h2>{pick(lang, "Po‘stloq bo‘laklari", "Размеры коры", "Bark sizes")}</h2>
        </div>
        <div className="biogumus-guide-aside">
          <figure className="wood-charcoal-figure decorative-mulch-fractions-figure">
            <img
              src={decorativeMulch.images.fractions}
              alt={pick(
                lang,
                "Tilog‘och po‘stlog‘i mulchasining 1–3, 3–6, 6–12 va 10+ sm fraksiyalari",
                "Фракции мульчи из коры лиственницы: 1–3, 3–6, 6–12 и 10+ см",
                "Larch bark mulch fractions: 1–3, 3–6, 6–12 and 10+ cm",
              )}
              width={540}
              height={720}
              loading="lazy"
            />
            <figcaption>
              {pick(
                lang,
                "Fraksiyalar bo‘yicha infografika (asl rasm rus tilida)",
                "Инфографика о фракциях (оригинал на русском языке)",
                "Fraction infographic (original image in Russian)",
              )}
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="container wood-charcoal-usage">
        <div className="biogumus-section-heading">
          <span className="eyebrow">
            {pick(
              lang,
              "FOYDALANISH BO‘YICHA TAVSIYALAR",
              "РЕКОМЕНДАЦИИ ПО ПРИМЕНЕНИЮ",
              "HOW TO USE",
            )}
          </span>
          <h2>
            {pick(
              lang,
              "Mulchani qanday yoyish kerak?",
              "Как укладывать мульчу?",
              "How to apply the mulch",
            )}
          </h2>
        </div>
        <div className="biogumus-guide-layout">
          <aside className="biogumus-guide-aside">
            <figure className="wood-charcoal-figure">
              <img
                className="decorative-mulch-usage-image"
                src={decorativeMulch.images.usage}
                alt={pick(
                  lang,
                  "Mulchalash yo‘riqnomasi: tuproqni tozalash va namlash, mulchani yoyish, poya va daraxt tanalarini ochiq qoldirish",
                  "Инструкция по мульчированию: очистите и увлажните почву, распределите мульчу, оставляя стебли и стволы открытыми",
                  "Mulching guide: clear and moisten the soil, spread the mulch, and keep stems and trunks clear",
                )}
                width={540}
                height={720}
                loading="lazy"
              />
              <figcaption>
                {pick(
                  lang,
                  "Mulchalash bo‘yicha infografika (asl rasm rus tilida)",
                  "Инфографика по мульчированию (оригинал на русском языке)",
                  "Mulching infographic (original image in Russian)",
                )}
              </figcaption>
            </figure>
          </aside>
          <div className="biogumus-methods">
            {decorativeMulch.methods.map((method, index) => (
              <article className="biogumus-method" key={method.title.en}>
                <div className="biogumus-method-icon" aria-hidden="true">
                  {index === 0 ? <Flower2 size={22} /> : <Sprout size={22} />}
                </div>
                <div>
                  <span className="eyebrow">0{index + 1}</span>
                  <h3>{method.title[lang]}</h3>
                  <ul>
                    {method.steps.map((step) => (
                      <li key={step[lang]}>{step[lang]}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

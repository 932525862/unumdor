import { Check, Layers, Leaf, RefreshCw, Sprout } from "lucide-react";
import { woodCharcoal } from "@/lib/wood-charcoal";
import { pick, useLanguage } from "@/lib/i18n";

const methodIcons = [Layers, RefreshCw, Sprout] as const;

function WoodCharcoalMethod({ index }: { index: number }) {
  const { lang } = useLanguage();
  const method = woodCharcoal.methods[index];
  const Icon = methodIcons[index] ?? Leaf;

  if (!method) return null;

  return (
    <article className="biogumus-method">
      <div className="biogumus-method-icon" aria-hidden="true">
        <Icon size={22} />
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
  );
}

export function WoodCharcoalDetails() {
  const { lang } = useLanguage();

  return (
    <div className="wood-charcoal-details">
      <section className="container biogumus-overview">
        <div className="biogumus-overview-copy">
          <span className="eyebrow">
            <Leaf size={16} /> UNUMDOR® YOG‘OCH KO‘MIRI
          </span>
          <h2>
            {pick(
              lang,
              "Tuproq aralashmalari uchun tabiiy qo‘shimcha",
              "Природная добавка для почвенных смесей",
              "A natural addition to growing mixes",
            )}
          </h2>
          <p className="large-copy">{woodCharcoal.description[lang]}</p>
        </div>
        <div className="biogumus-benefits">
          {woodCharcoal.benefits.map((benefit) => (
            <div key={benefit.en}>
              <Check size={18} />
              <span>{benefit[lang]}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="container biogumus-plants-specs wood-charcoal-plants-specs">
        <div className="biogumus-plants">
          <div className="biogumus-section-heading">
            <span className="eyebrow">
              <Sprout size={16} />{" "}
              {pick(lang, "QAYERDA ISHLATISH MUMKIN?", "ГДЕ ИСПОЛЬЗУЮТ?", "APPLICATIONS")}
            </span>
            <h2>
              {pick(
                lang,
                "Turli o‘simliklar va aralashmalar uchun",
                "Для разных растений и смесей",
                "For a range of plants and mixes",
              )}
            </h2>
          </div>
          <div className="biogumus-plant-list">
            {woodCharcoal.applications.map((application) => (
              <div key={application.en}>
                <Sprout size={19} />
                <span>{application[lang]}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="biogumus-specs">
          <div className="biogumus-section-heading">
            <span className="eyebrow">
              <Layers size={15} /> {pick(lang, "XUSUSIYATLARI", "ХАРАКТЕРИСТИКИ", "SPECIFICATIONS")}
            </span>
            <h2>{pick(lang, "Material haqida", "О материале", "Material details")}</h2>
          </div>
          <dl>
            {woodCharcoal.specifications.map((specification) => (
              <div key={specification.name.en}>
                <dt>{specification.name[lang]}</dt>
                <dd>{specification.value[lang]}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="container wood-charcoal-usage">
        <div className="biogumus-section-heading">
          <span className="eyebrow">
            {pick(lang, "QO‘LLASH USULI", "СПОСОБ ПРИМЕНЕНИЯ", "HOW TO USE")}
          </span>
          <h2>
            {pick(
              lang,
              "Tuproq aralashmasiga qo‘shing",
              "Добавьте в почвенную смесь",
              "Add it to the growing mix",
            )}
          </h2>
        </div>
        <div className="biogumus-guide-layout">
          <aside className="biogumus-guide-aside">
            <figure className="wood-charcoal-figure">
              <img
                src={woodCharcoal.image}
                alt={pick(
                  lang,
                  "UNUMDOR yog‘och ko‘miri granulalari, fraksiyasi 0–5 mm",
                  "Гранулы древесного угля UNUMDOR фракции 0–5 мм",
                  "UNUMDOR Wood Charcoal granules, 0–5 mm fraction",
                )}
                width={540}
                height={720}
                loading="lazy"
              />
              <figcaption>
                {pick(
                  lang,
                  "Yog‘och ko‘miri granulalari: 0–5 mm",
                  "Гранулы древесного угля: 0–5 мм",
                  "Wood charcoal granules: 0–5 mm",
                )}
              </figcaption>
            </figure>
          </aside>
          <div className="biogumus-methods">
            {woodCharcoal.methods.map((method, index) => (
              <WoodCharcoalMethod key={method.title.en} index={index} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

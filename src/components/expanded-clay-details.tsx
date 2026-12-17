import { Check, Flower2, Layers, Leaf, Sprout } from "lucide-react";
import { expandedClay } from "@/lib/expanded-clay";
import { pick, useLanguage } from "@/lib/i18n";

const methodIcons = [Layers, Sprout, Flower2] as const;

function ExpandedClayMethod({ index }: { index: number }) {
  const { lang } = useLanguage();
  const method = expandedClay.methods[index];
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

export function ExpandedClayDetails() {
  const { lang } = useLanguage();

  return (
    <div className="expanded-clay-details">
      <section className="container biogumus-overview">
        <div className="biogumus-overview-copy">
          <span className="eyebrow">
            <Leaf size={16} /> UNUMDOR® KERAMZIT
          </span>
          <h2>
            {pick(
              lang,
              "Samarali drenaj va sog‘lom ildizlar uchun",
              "Для эффективного дренажа и здоровых корней",
              "For effective drainage and healthy roots",
            )}
          </h2>
          <p className="large-copy">{expandedClay.description[lang]}</p>
        </div>
        <div className="biogumus-benefits">
          {expandedClay.benefits.map((benefit) => (
            <div key={benefit.en}>
              <Check size={18} />
              <span>{benefit[lang]}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="container biogumus-plants-specs expanded-clay-plants-specs">
        <div className="biogumus-plants">
          <div className="biogumus-section-heading">
            <span className="eyebrow">
              <Sprout size={16} />{" "}
              {pick(lang, "QO‘LLANILISH SOHALARI", "ОБЛАСТИ ПРИМЕНЕНИЯ", "APPLICATIONS")}
            </span>
            <h2>
              {pick(lang, "Ko‘p maqsadli qo‘llanish", "Многоцелевое применение", "Versatile uses")}
            </h2>
          </div>
          <div className="biogumus-plant-list">
            {expandedClay.applications.map((application) => (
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
              <Layers size={15} /> {pick(lang, "XUSUSIYATLARI", "ХАРАКТЕРИСТИКИ", "SPECIFICATIONS")}
            </span>
            <h2>{pick(lang, "Material haqida", "О материале", "Material details")}</h2>
          </div>
          <dl>
            {expandedClay.specifications.map((specification) => (
              <div key={specification.name.en}>
                <dt>{specification.name[lang]}</dt>
                <dd>{specification.value[lang]}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="container expanded-clay-usage">
        <div className="biogumus-section-heading">
          <span className="eyebrow">
            {pick(lang, "QO‘LLASH BO‘YICHA YO‘RIQNOMA", "ИНСТРУКЦИЯ ПО ПРИМЕНЕНИЮ", "HOW TO USE")}
          </span>
          <h2>
            {pick(
              lang,
              "Keramzitni qanday qo‘llash kerak?",
              "Как применять керамзит?",
              "How to use Expanded Clay",
            )}
          </h2>
        </div>
        <div className="biogumus-guide-layout">
          <aside className="biogumus-guide-aside">
            <figure className="expanded-clay-guide-figure">
              <img
                src={expandedClay.image}
                alt={pick(
                  lang,
                  "Keramzitdan drenaj qatlamini tayyorlash, o‘simlik ekish va tuproq yuzasini mulchalash infografikasi",
                  "Инфографика по созданию дренажного слоя из керамзита, посадке растения и мульчированию поверхности почвы",
                  "Infographic for making an expanded-clay drainage layer, planting and mulching the soil surface",
                )}
                width={540}
                height={720}
                loading="lazy"
              />
              <figcaption>
                {pick(
                  lang,
                  "Keramzitdan foydalanish bo‘yicha infografika (asl rasm rus tilida)",
                  "Инфографика по применению керамзита (оригинал на русском языке)",
                  "Expanded Clay usage infographic (original image in Russian)",
                )}
              </figcaption>
            </figure>
          </aside>
          <div className="biogumus-methods">
            {expandedClay.methods.map((method, index) => (
              <ExpandedClayMethod key={method.title.en} index={index} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

import { Check, Flower2, Layers, Leaf, Sprout } from "lucide-react";
import { larchBark } from "@/lib/larch-bark";
import { pick, useLanguage } from "@/lib/i18n";

export function LarchBarkDetails() {
  const { lang } = useLanguage();

  return (
    <div className="larch-bark-details">
      <section className="container biogumus-overview">
        <div className="biogumus-overview-copy">
          <span className="eyebrow">
            <Leaf size={16} /> UNUMDOR® TABIIY DARAXT PO‘STLOG‘I
          </span>
          <h2>
            {pick(
              lang,
              "Orxideya va aroid o‘simliklari uchun tabiiy komponent",
              "Натуральный компонент для орхидей и ароидных растений",
              "A natural component for orchids and aroid plants",
            )}
          </h2>
          <p className="large-copy">{larchBark.description[lang]}</p>
        </div>
        <div className="biogumus-benefits">
          {larchBark.benefits.map((benefit) => (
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
              {pick(lang, "QAYERDA ISHLATISH MUMKIN?", "ГДЕ ИСПОЛЬЗУЮТ?", "APPLICATIONS")}
            </span>
            <h2>
              {pick(lang, "Xona o‘simliklari uchun", "Для комнатных растений", "For indoor plants")}
            </h2>
          </div>
          <div className="biogumus-plant-list">
            {larchBark.applications.map((application) => (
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
            {larchBark.specifications.map((specification) => (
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
            {pick(lang, "QO‘LLASH BO‘YICHA YO‘RIQNOMA", "ИНСТРУКЦИЯ ПО ПРИМЕНЕНИЮ", "HOW TO USE")}
          </span>
          <h2>
            {pick(lang, "Po‘stloqdan foydalanish", "Как использовать кору", "How to use the bark")}
          </h2>
        </div>
        <div className="biogumus-guide-layout">
          <aside className="biogumus-guide-aside">
            <figure className="wood-charcoal-figure">
              <img
                src={larchBark.guideImage}
                alt={pick(
                  lang,
                  "Tilog‘och po‘stlog‘ini substratga qo‘shish, namlash, aralashtirish va o‘simlikni ko‘chirib o‘tqazish yo‘riqnomasi",
                  "Инструкция по добавлению коры лиственницы в субстрат, увлажнению, смешиванию и пересадке растения",
                  "Guide to adding larch bark to substrate, moistening, mixing and repotting a plant",
                )}
                width={540}
                height={720}
                loading="lazy"
              />
              <figcaption>
                {pick(
                  lang,
                  "Tilog‘och po‘stlog‘idan foydalanish bo‘yicha yo‘riqnoma",
                  "Инструкция по применению коры лиственницы",
                  "Larch bark usage guide",
                )}
              </figcaption>
            </figure>
          </aside>
          <div className="biogumus-methods">
            {larchBark.methods.map((method, index) => (
              <article className="biogumus-method" key={method.title.en}>
                <div className="biogumus-method-icon" aria-hidden="true">
                  {index === 0 ? <Layers size={22} /> : <Sprout size={22} />}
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

      <section className="container wood-charcoal-usage">
        <div className="biogumus-section-heading">
          <span className="eyebrow">
            <Layers size={15} /> {pick(lang, "SAQLASH", "ХРАНЕНИЕ", "STORAGE")}
          </span>
          <h2>
            {pick(
              lang,
              "Qadoqni quruq saqlang",
              "Храните упаковку в сухом месте",
              "Keep the package dry",
            )}
          </h2>
        </div>
        <div className="biogumus-benefits">
          {larchBark.storage.map((instruction) => (
            <div key={instruction.en}>
              <Check size={18} />
              <span>{instruction[lang]}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

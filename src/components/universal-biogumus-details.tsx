import { Check, Flower2, Layers, Leaf, RefreshCw, Sprout, TreeDeciduous } from "lucide-react";
import { universalBiogumus } from "@/lib/universal-biogumus";
import { pick, useLanguage } from "@/lib/i18n";

const methodIcons = [Sprout, RefreshCw, Sprout, Layers] as const;

function UniversalUseMethod({ index }: { index: number }) {
  const { lang } = useLanguage();
  const method = universalBiogumus.methods[index];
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

export function UniversalBiogumusDetails() {
  const { lang } = useLanguage();

  return (
    <div className="universal-biogumus-details">
      <section className="container biogumus-overview">
        <div className="biogumus-overview-copy">
          <span className="eyebrow">
            <Leaf size={16} /> UNUMDOR® BIOGUMUS
          </span>
          <h2>
            {pick(
              lang,
              "Unumdor tuproq, sog‘lom ildizlar",
              "Плодородная почва, здоровые корни",
              "Productive soil, healthy roots",
            )}
          </h2>
          <p className="large-copy">{universalBiogumus.description[lang]}</p>
        </div>
        <div className="biogumus-benefits">
          {universalBiogumus.benefits.map((benefit) => (
            <div key={benefit.en}>
              <Check size={18} />
              <span>{benefit[lang]}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="container universal-biogumus-composition">
        <div className="biogumus-section-heading">
          <span className="eyebrow">
            <Layers size={15} /> {pick(lang, "TARKIBI", "СОСТАВ", "COMPOSITION")}
          </span>
          <h2>
            {pick(
              lang,
              "O‘simliklar uchun 6 muhim komponent",
              "Шесть важных компонентов для растений",
              "Six key ingredients for plants",
            )}
          </h2>
        </div>
        <div className="universal-biogumus-composition-grid">
          <ol className="universal-biogumus-ingredients">
            {universalBiogumus.ingredients.map((ingredient, index) => (
              <li key={ingredient.name.en}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <div>
                  <h3>{ingredient.name[lang]}</h3>
                  <p>{ingredient.detail[lang]}</p>
                </div>
              </li>
            ))}
          </ol>
          <figure className="universal-biogumus-composition-figure">
            <img
              src={universalBiogumus.compositionImage}
              alt={pick(
                lang,
                "UNUMDOR Biogumus universal tuprog‘i tarkibiy qismlari infografikasi",
                "Инфографика состава универсального грунта UNUMDOR Биогумус",
                "Infographic of the ingredients in UNUMDOR Universal Biogumus soil",
              )}
              width={540}
              height={720}
              loading="lazy"
            />
            <figcaption>
              {pick(
                lang,
                "Tarkib infografikasi (asl rasm rus tilida)",
                "Инфографика состава (оригинал на русском языке)",
                "Composition infographic (original image in Russian)",
              )}
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="container biogumus-plants-specs">
        <div className="biogumus-plants">
          <div className="biogumus-section-heading">
            <span className="eyebrow">
              <Sprout size={16} /> {pick(lang, "MOS O‘SIMLIKLAR", "ПОДХОДИТ ДЛЯ", "SUITABLE FOR")}
            </span>
            <h2>
              {pick(
                lang,
                "Turli o‘simliklar uchun",
                "Для разных растений",
                "For a range of plants",
              )}
            </h2>
          </div>
          <div className="biogumus-plant-list">
            {universalBiogumus.plants.map((plant, index) => (
              <div key={plant.en}>
                {index < 3 ? <TreeDeciduous size={19} /> : <Flower2 size={19} />}
                <span>{plant[lang]}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="biogumus-specs">
          <div className="biogumus-section-heading">
            <span className="eyebrow">
              <Leaf size={15} />{" "}
              {pick(
                lang,
                "AGROTEXNIK KO‘RSATKICHLAR",
                "АГРОТЕХНИЧЕСКИЕ ПОКАЗАТЕЛИ",
                "SPECIFICATIONS",
              )}
            </span>
            <h2>
              {pick(lang, "Asosiy ko‘rsatkichlar", "Основные показатели", "Product parameters")}
            </h2>
          </div>
          <dl>
            {universalBiogumus.specifications.map((spec) => (
              <div key={spec.name.en}>
                <dt>{spec.name[lang]}</dt>
                <dd>{typeof spec.value === "string" ? spec.value : spec.value[lang]}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="container universal-biogumus-usage">
        <div className="biogumus-section-heading">
          <span className="eyebrow">
            {pick(lang, "QO‘LLASH BO‘YICHA YO‘RIQNOMA", "ИНСТРУКЦИЯ ПО ПРИМЕНЕНИЮ", "HOW TO USE")}
          </span>
          <h2>{pick(lang, "Qanday qo‘llaniladi?", "Как применять?", "How to use it")}</h2>
        </div>
        <div className="biogumus-guide-layout">
          <aside className="biogumus-guide-aside">
            <figure className="universal-biogumus-guide-figure">
              <img
                src={universalBiogumus.guideImage}
                alt={pick(
                  lang,
                  "Ekish, ko‘chirib o‘tqazish, ko‘chat yetishtirish va tuproqni yaxshilash bo‘yicha infografika",
                  "Инфографика по посадке, пересадке, выращиванию рассады и улучшению почвы",
                  "Infographic for planting, transplanting, growing seedlings and improving soil",
                )}
                width={540}
                height={720}
                loading="lazy"
              />
              <figcaption>
                {pick(
                  lang,
                  "Qo‘llash infografikasi (asl rasm rus tilida)",
                  "Инструкция по применению (оригинал на русском языке)",
                  "Application infographic (original image in Russian)",
                )}
              </figcaption>
            </figure>
            <div className="biogumus-care-card">
              <h3>
                {pick(
                  lang,
                  "Parvarish tavsiyalari",
                  "Рекомендации по уходу",
                  "Care recommendations",
                )}
              </h3>
              <p>{universalBiogumus.care[lang]}</p>
            </div>
            <div className="biogumus-care-card">
              <h3>{pick(lang, "Muhim", "Важно", "Important")}</h3>
              <p>{universalBiogumus.notice[lang]}</p>
            </div>
            <div className="biogumus-care-card">
              <h3>{pick(lang, "Saqlash shartlari", "Условия хранения", "Storage conditions")}</h3>
              <p>{universalBiogumus.storage[lang]}</p>
            </div>
          </aside>
          <div className="biogumus-methods">
            {universalBiogumus.methods.map((method, index) => (
              <UniversalUseMethod key={method.title.en} index={index} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

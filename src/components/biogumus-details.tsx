import { Check, Flower2, Layers, Leaf, RefreshCw, Sprout, TreeDeciduous } from "lucide-react";
import { biogumus } from "@/lib/biogumus";
import { pick, useLanguage } from "@/lib/i18n";

const methodIcons = [Sprout, RefreshCw, Layers] as const;

function UseMethod({ index }: { index: number }) {
  const { lang } = useLanguage();
  const method = biogumus.methods[index];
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

export function BiogumusDetails() {
  const { lang } = useLanguage();

  return (
    <div className="biogumus-details">
      <section className="container biogumus-overview">
        <div className="biogumus-overview-copy">
          <span className="eyebrow">
            <Leaf size={16} /> UNUMDOR® BIOGUMUS 5L
          </span>
          <h2>
            {pick(
              lang,
              "O‘sish uchun puxta muvozanat",
              "Продуманный баланс для роста",
              "A considered balance for growth",
            )}
          </h2>
          <p className="large-copy">{biogumus.description[lang]}</p>
        </div>
        <div className="biogumus-benefits">
          {biogumus.benefits.map((benefit) => (
            <div key={benefit.en}>
              <Check size={18} />
              <span>{benefit[lang]}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="container biogumus-composition">
        <div className="biogumus-section-heading">
          <span className="eyebrow">
            <Layers size={15} /> {pick(lang, "TARKIBI", "СОСТАВ", "COMPOSITION")}
          </span>
          <h2>
            {pick(
              lang,
              "To‘qqiz komponentli tarkib",
              "Девять компонентов",
              "Nine selected ingredients",
            )}
          </h2>
          <p>
            {pick(
              lang,
              "Tarkib foydalanuvchi taqdim etgan mahsulot ma’lumotlari asosida keltirildi.",
              "Состав приведён на основе предоставленной информации о продукте.",
              "The composition below follows the product information provided.",
            )}
          </p>
        </div>
        <ol className="biogumus-ingredient-list">
          {biogumus.ingredients.map((ingredient, index) => (
            <li className="biogumus-list-item" key={ingredient.key}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <img
                className="biogumus-ingredient-photo"
                src={ingredient.image}
                alt=""
                width={64}
                height={64}
                loading="lazy"
              />
              <strong>{ingredient.name[lang]}</strong>
            </li>
          ))}
        </ol>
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
            {biogumus.plants.map((plant, index) => (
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
              {pick(lang, "TEXNIK KO‘RSATKICHLAR", "ТЕХНИЧЕСКИЕ ХАРАКТЕРИСТИКИ", "SPECIFICATIONS")}
            </span>
            <h2>{pick(lang, "Aniq ko‘rsatkichlar", "Основные параметры", "Product parameters")}</h2>
          </div>
          <dl>
            {biogumus.specifications.map((spec) => (
              <div key={spec.name.en}>
                <dt>{spec.name[lang]}</dt>
                <dd>{typeof spec.value === "string" ? spec.value : spec.value[lang]}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="container biogumus-usage-guide">
        <div className="biogumus-section-heading">
          <span className="eyebrow">
            {pick(lang, "BOSQICHMA-BOSQICH", "ШАГ ЗА ШАГОМ", "STEP BY STEP")}
          </span>
          <h2>{pick(lang, "Qanday qo‘llaniladi?", "Как применять?", "How to use it")}</h2>
          <p>
            {pick(
              lang,
              "Ekish, ko‘chirib ekish va tuproqni boyitish uchun qo‘llash tartibi.",
              "Порядок применения при посадке, пересадке и улучшении почвы.",
              "Application steps for planting, transplanting and improving soil.",
            )}
          </p>
        </div>
        <div className="biogumus-guide-layout">
          <aside className="biogumus-guide-aside">
            <figure>
              <img
                src="/assets/biogumus-use-guide.png"
                alt={pick(
                  lang,
                  "Biogumusni ekish, ko‘chirib ekish, tuproqni yaxshilash, parvarish va saqlash bo‘yicha infografika",
                  "Инфографика по посадке, пересадке, улучшению почвы, уходу и хранению биогумуса",
                  "Infographic for planting, transplanting, soil improvement, care and storage of Biogumus",
                )}
                width={540}
                height={720}
                loading="lazy"
              />
              <figcaption>
                {pick(
                  lang,
                  "Rasmli qo‘llanma (asl infografika rus tilida)",
                  "Иллюстрированная инструкция (оригинальная инфографика на русском языке)",
                  "Illustrated guide (original infographic in Russian)",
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
              <p>{biogumus.care[lang]}</p>
            </div>
            <div className="biogumus-care-card">
              <h3>{pick(lang, "Saqlash shartlari", "Условия хранения", "Storage conditions")}</h3>
              <p>{biogumus.storage[lang]}</p>
            </div>
          </aside>
          <div className="biogumus-methods">
            {biogumus.methods.map((method, index) => (
              <UseMethod key={method.title.en} index={index} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

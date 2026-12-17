import { Check, Flower2, Layers, Leaf, RefreshCw, Sprout } from "lucide-react";
import { acidicSoil } from "@/lib/acidic-soil";
import { pick, useLanguage } from "@/lib/i18n";

const methodIcons = [Layers, Sprout, Flower2, RefreshCw] as const;

function AcidicSoilMethod({ index }: { index: number }) {
  const { lang } = useLanguage();
  const method = acidicSoil.methods[index];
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

export function AcidicSoilDetails() {
  const { lang } = useLanguage();

  return (
    <div className="acidic-soil-details">
      <section className="container biogumus-overview">
        <div className="biogumus-overview-copy">
          <span className="eyebrow">
            <Leaf size={16} /> UNUMDOR® KISLOTALI GRUNT
          </span>
          <h2>
            {pick(
              lang,
              "Kislotasevar o‘simliklar uchun qulay muhit",
              "Комфортная среда для растений, любящих кислую почву",
              "A suitable growing environment for acid-loving plants",
            )}
          </h2>
          <p className="large-copy">{acidicSoil.description[lang]}</p>
        </div>
        <div className="biogumus-benefits acidic-soil-benefits">
          {acidicSoil.benefits.map((benefit) => (
            <div key={benefit.en}>
              <Check size={18} />
              <span>{benefit[lang]}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="container acidic-soil-plants">
        <div>
          <div className="biogumus-section-heading">
            <span className="eyebrow">
              <Sprout size={16} /> {pick(lang, "MOS O‘SIMLIKLAR", "ПОДХОДИТ ДЛЯ", "SUITABLE FOR")}
            </span>
            <h2>
              {pick(
                lang,
                "Kislotali muhitni yoqtiruvchi o‘simliklar",
                "Растения, предпочитающие кислую среду",
                "Plants that prefer acidic soil",
              )}
            </h2>
          </div>
          <div className="acidic-soil-plant-list">
            {acidicSoil.plants.map((plant) => (
              <div key={plant.en}>
                <Flower2 size={18} />
                <span>{plant[lang]}</span>
              </div>
            ))}
          </div>
        </div>
        <aside className="acidic-soil-ph">
          <span>{pick(lang, "SUBSTRAT pH", "pH СУБСТРАТА", "SUBSTRATE pH")}</span>
          <strong>{acidicSoil.pH}</strong>
          <p>{pick(lang, "Kislotali muhit", "Кислая среда", "Acidic environment")}</p>
        </aside>
      </section>

      <section className="container acidic-soil-gallery">
        <div className="biogumus-section-heading">
          <span className="eyebrow">
            <Layers size={15} /> {pick(lang, "MAHSULOT HAQIDA", "О ПРОДУКТЕ", "ABOUT THE PRODUCT")}
          </span>
          <h2>
            {pick(
              lang,
              "UNUMDOR® kislotali grunt",
              "Кислый грунт UNUMDOR®",
              "UNUMDOR® Acidic Soil",
            )}
          </h2>
        </div>
        <div className="acidic-soil-image-grid">
          <figure className="acidic-soil-figure">
            <img
              src={acidicSoil.benefitsImage}
              alt={pick(
                lang,
                "Kislotali gruntning pH ko‘rsatkichi va asosiy afzalliklari",
                "Инфографика с уровнем pH и основными преимуществами кислого грунта",
                "Acidic soil pH and key benefits infographic",
              )}
              width={540}
              height={720}
              loading="lazy"
            />
            <figcaption>
              {pick(
                lang,
                "pH va asosiy afzalliklar (asl rasm rus tilida)",
                "pH и основные преимущества (оригинал на русском языке)",
                "pH and key benefits (original image in Russian)",
              )}
            </figcaption>
          </figure>
          <figure className="acidic-soil-figure">
            <img
              src={acidicSoil.productImage}
              alt={pick(
                lang,
                "UNUMDOR kislotali grunt qadoqlanishi va xususiyatlari",
                "Упаковка и свойства кислого грунта UNUMDOR",
                "UNUMDOR Acidic Soil packaging and product features",
              )}
              width={540}
              height={720}
              loading="lazy"
            />
            <figcaption>
              {pick(
                lang,
                "Mahsulot xususiyatlari (asl rasm rus tilida)",
                "Особенности продукта (оригинал на русском языке)",
                "Product features (original image in Russian)",
              )}
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="container acidic-soil-usage">
        <div className="biogumus-section-heading">
          <span className="eyebrow">
            {pick(lang, "QO‘LLASH BO‘YICHA YO‘RIQNOMA", "ИНСТРУКЦИЯ ПО ПРИМЕНЕНИЮ", "HOW TO USE")}
          </span>
          <h2>{pick(lang, "Ekish va parvarishlash", "Посадка и уход", "Planting and care")}</h2>
        </div>
        <div className="biogumus-guide-layout">
          <aside className="biogumus-guide-aside">
            <figure className="acidic-soil-guide-figure">
              <img
                src={acidicSoil.guideImage}
                alt={pick(
                  lang,
                  "Kislotali grunt bilan ekish, ko‘chirib o‘tqazish va mulchalash yo‘riqnomasi",
                  "Инструкция по посадке, пересадке и мульчированию кислым грунтом",
                  "Guide to planting, transplanting and mulching with acidic soil",
                )}
                width={540}
                height={720}
                loading="lazy"
              />
              <figcaption>
                {pick(
                  lang,
                  "Rasmli qo‘llanma (asl infografika rus tilida)",
                  "Иллюстрированная инструкция (оригинал на русском языке)",
                  "Illustrated guide (original infographic in Russian)",
                )}
              </figcaption>
            </figure>
            <div className="biogumus-care-card">
              <h3>{pick(lang, "Foydalanishga tayyor", "Готов к применению", "Ready to use")}</h3>
              <p>{acidicSoil.readyNotice[lang]}</p>
            </div>
          </aside>
          <div className="biogumus-methods">
            {acidicSoil.methods.map((method, index) => (
              <AcidicSoilMethod key={method.title.en} index={index} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

import { Check, Droplets, Leaf, Sprout, Wind } from "lucide-react";
import { agroperlite } from "@/lib/agroperlite";
import { pick, useLanguage } from "@/lib/i18n";

export function AgroperliteDetails() {
  const { lang } = useLanguage();

  return (
    <div className="agroperlite-details">
      <section className="container biogumus-overview">
        <div className="biogumus-overview-copy">
          <span className="eyebrow">
            <Leaf size={16} /> UNUMDOR® AGROPERLIT
          </span>
          <h2>
            {pick(
              lang,
              "Yengil va havodor tuproq uchun",
              "Для лёгкой и воздушной почвы",
              "For lighter, airier soil",
            )}
          </h2>
          <p className="large-copy">{agroperlite.description[lang]}</p>
        </div>
        <div className="biogumus-benefits agroperlite-benefits">
          {agroperlite.benefits.map((benefit) => (
            <div key={benefit.en}>
              <Check size={18} />
              <span>{benefit[lang]}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="container agroperlite-gallery">
        <div className="biogumus-section-heading">
          <span className="eyebrow">
            <Wind size={16} />{" "}
            {pick(lang, "AGROPERLIT HAQIDA", "ОБ АГРОПЕРЛИТЕ", "ABOUT AGROPERLITE")}
          </span>
          <h2>
            {pick(
              lang,
              "Yengil mineral, qulay muhit",
              "Лёгкий минерал — комфортная среда",
              "A light mineral for a healthier growing medium",
            )}
          </h2>
        </div>
        <div className="agroperlite-image-grid">
          <figure className="agroperlite-figure">
            <img
              src={agroperlite.granuleImage}
              alt={pick(
                lang,
                "UNUMDOR agroperlitining 3–5 mm va 5–6 mm granulalari",
                "Гранулы агроперлита UNUMDOR размером 3–5 мм и 5–6 мм",
                "UNUMDOR Agroperlite granules in 3–5 mm and 5–6 mm sizes",
              )}
              width={540}
              height={720}
              loading="lazy"
            />
            <figcaption>
              {pick(
                lang,
                "Agroperlit granulalari: 3–5 mm va 5–6 mm",
                "Гранулы агроперлита: 3–5 мм и 5–6 мм",
                "Agroperlite granules: 3–5 mm and 5–6 mm",
              )}
            </figcaption>
          </figure>
          <figure className="agroperlite-figure">
            <img
              src={agroperlite.explainerImage}
              alt={pick(
                lang,
                "Agroperlitning kelib chiqishi, g‘ovak tuzilishi va xususiyatlari haqidagi infografika",
                "Инфографика о происхождении, пористой структуре и свойствах агроперлита",
                "Infographic about the origin, porous structure and properties of Agroperlite",
              )}
              width={540}
              height={720}
              loading="lazy"
            />
            <figcaption>
              {pick(
                lang,
                "Agroperlit haqida infografika (asl rasm rus tilida)",
                "Инфографика об агроперлите (оригинал на русском языке)",
                "Agroperlite infographic (original image in Russian)",
              )}
            </figcaption>
          </figure>
          <figure className="agroperlite-figure">
            <img
              src={agroperlite.benefitsImage}
              alt={pick(
                lang,
                "Agroperlitning aeratsiya, drenaj, namlik va tuproq tuzilishiga foydasi",
                "Преимущества агроперлита для аэрации, дренажа, влажности и структуры почвы",
                "Agroperlite benefits for aeration, drainage, moisture and soil structure",
              )}
              width={540}
              height={720}
              loading="lazy"
            />
            <figcaption>
              {pick(
                lang,
                "Agroperlitning asosiy afzalliklari (asl rasm rus tilida)",
                "Основные преимущества агроперлита (оригинал на русском языке)",
                "Main Agroperlite benefits (original image in Russian)",
              )}
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="container agroperlite-applications">
        <div className="biogumus-section-heading">
          <span className="eyebrow">
            <Sprout size={16} />{" "}
            {pick(lang, "QO‘LLANILISH SOHALARI", "ОБЛАСТИ ПРИМЕНЕНИЯ", "APPLICATIONS")}
          </span>
          <h2>
            {pick(
              lang,
              "Turli o‘simliklar va tuproq aralashmalari uchun",
              "Для разных растений и почвенных смесей",
              "For a range of plants and growing mixes",
            )}
          </h2>
        </div>
        <div className="agroperlite-application-list">
          {agroperlite.applications.map((application) => (
            <div key={application.en}>
              <Sprout size={18} />
              <span>{application[lang]}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="container agroperlite-dosages">
        <div className="biogumus-section-heading">
          <span className="eyebrow">
            <Droplets size={16} />{" "}
            {pick(lang, "QO‘LLASH MIQDORI", "РЕКОМЕНДАЦИИ ПО ДОЗИРОВКЕ", "USAGE GUIDANCE")}
          </span>
          <h2>
            {pick(
              lang,
              "O‘simlik turiga qarab aralashtiring",
              "Дозировка зависит от растения",
              "Adjust the mix to the plant",
            )}
          </h2>
          <p>
            {pick(
              lang,
              "Quyidagi miqdorlar siz taqdim etgan yozma tavsiyalar asosida berildi.",
              "Рекомендации ниже приведены на основе предоставленной вами текстовой инструкции.",
              "The guidance below follows the written recommendations you provided.",
            )}
          </p>
        </div>
        <div className="agroperlite-dosage-grid">
          {agroperlite.dosages.map((dosage) => (
            <article key={dosage.title.en} className="agroperlite-dosage-card">
              <div className="agroperlite-dosage-icon" aria-hidden="true">
                <Sprout size={20} />
              </div>
              <h3>{dosage.title[lang]}</h3>
              {dosage.range && <strong>{dosage.range}</strong>}
              <p>{dosage.detail[lang]}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

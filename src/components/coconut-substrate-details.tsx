import { Check, Flower2, Layers, Leaf, Sprout } from "lucide-react";
import type { Lang } from "@/lib/i18n";
import { coconutSubstrate } from "@/lib/coconut-substrate";
import { pick, useLanguage } from "@/lib/i18n";

type LocalizedText = Record<Lang, string>;

function CoconutGuideSection({
  eyebrow,
  title,
  image,
  imageAlt,
  caption,
  steps,
}: {
  eyebrow: string;
  title: string;
  image: string;
  imageAlt: string;
  caption: string;
  steps: LocalizedText[];
}) {
  const { lang } = useLanguage();

  return (
    <section className="container product-guide-section">
      <div className="biogumus-section-heading">
        <span className="eyebrow">{eyebrow}</span>
        <h2>{title}</h2>
      </div>
      <div className="biogumus-guide-layout">
        <aside className="biogumus-guide-aside">
          <figure className="wood-charcoal-figure product-guide-figure">
            <img src={image} alt={imageAlt} width={540} height={720} loading="lazy" />
            <figcaption>{caption}</figcaption>
          </figure>
        </aside>
        <ol className="product-steps">
          {steps.map((step) => (
            <li key={step.en}>{step[lang]}</li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function CoconutSubstrateDetails() {
  const { lang } = useLanguage();

  return (
    <div className="coconut-substrate-details">
      <section className="container biogumus-overview">
        <div className="biogumus-overview-copy">
          <span className="eyebrow">
            <Leaf size={16} /> UNUMDOR®{" "}
            {pick(
              lang,
              "UNIVERSAL KOKOS GRUNTI",
              "УНИВЕРСАЛЬНЫЙ КОКОСОВЫЙ ГРУНТ",
              "UNIVERSAL COCONUT SUBSTRATE",
            )}
          </span>
          <h2>
            {pick(
              lang,
              "O‘simliklar uchun tayyor ko‘p komponentli aralashma",
              "Готовая многокомпонентная смесь для растений",
              "A ready-made multi-component mix for plants",
            )}
          </h2>
          <p className="large-copy">{coconutSubstrate.description[lang]}</p>
        </div>
      </section>

      <section className="container product-guide-section">
        <div className="biogumus-section-heading">
          <span className="eyebrow">
            <Sprout size={16} /> {pick(lang, "AFZALLIKLARI", "ПРЕИМУЩЕСТВА", "BENEFITS")}
          </span>
          <h2>
            {pick(
              lang,
              "Ildizlar uchun qulay muhit",
              "Благоприятная среда для корней",
              "A favorable environment for roots",
            )}
          </h2>
        </div>
        <div className="biogumus-guide-layout">
          <aside className="biogumus-guide-aside">
            <figure className="wood-charcoal-figure product-guide-figure">
              <img
                src={coconutSubstrate.images.benefits}
                alt={pick(
                  lang,
                  "Kokos gruntining foydalari: ildizlar aeratsiyasi, namlikni saqlash va sog‘lom o‘sishga yordam beruvchi g‘ovak substrat",
                  "Преимущества кокосового грунта: аэрация корней, удержание влаги и пористый субстрат для здорового роста",
                  "Coconut substrate benefits: root aeration, moisture retention and a porous medium for healthy growth",
                )}
                width={540}
                height={720}
                loading="lazy"
              />
              <figcaption>
                {pick(
                  lang,
                  "Afzalliklar infografikasi (asl rasm rus tilida)",
                  "Инфографика о преимуществах (оригинал на русском языке)",
                  "Benefits infographic (original image in Russian)",
                )}
              </figcaption>
            </figure>
          </aside>
          <div className="biogumus-benefits">
            {coconutSubstrate.benefits.map((benefit) => (
              <div key={benefit.en}>
                <Check size={18} />
                <span>{benefit[lang]}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container biogumus-plants-specs">
        <div className="biogumus-plants">
          <div className="biogumus-section-heading">
            <span className="eyebrow">
              <Layers size={15} /> {pick(lang, "TARKIBI", "СОСТАВ", "COMPOSITION")}
            </span>
            <h2>
              {pick(
                lang,
                "Ko‘p komponentli tarkib",
                "Многокомпонентный состав",
                "Multi-component formula",
              )}
            </h2>
          </div>
          <div className="biogumus-plant-list">
            {coconutSubstrate.composition.map((ingredient) => (
              <div key={ingredient.en}>
                <Flower2 size={19} />
                <span>{ingredient[lang]}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="biogumus-specs">
          <div className="biogumus-section-heading">
            <span className="eyebrow">
              <Layers size={15} />{" "}
              {pick(lang, "TEXNIK XUSUSIYATLARI", "ТЕХНИЧЕСКИЕ ХАРАКТЕРИСТИКИ", "SPECIFICATIONS")}
            </span>
            <h2>{pick(lang, "Mahsulot haqida", "О продукте", "Product details")}</h2>
          </div>
          <dl>
            {coconutSubstrate.specifications.map((specification) => (
              <div key={specification.name.en}>
                <dt>{specification.name[lang]}</dt>
                <dd>{specification.value[lang]}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="container product-guide-section">
        <div className="biogumus-section-heading">
          <span className="eyebrow">
            <Sprout size={16} />{" "}
            {pick(
              lang,
              "QO‘LLANILISHI VA NISBATLAR",
              "ПРИМЕНЕНИЕ И ПРОПОРЦИИ",
              "USES AND MIX RATIOS",
            )}
          </span>
          <h2>
            {pick(
              lang,
              "O‘simlikka mos aralashmani tanlang",
              "Подберите смесь для растения",
              "Choose a mix for your plant",
            )}
          </h2>
        </div>
        <div className="biogumus-guide-layout">
          <aside className="biogumus-guide-aside">
            <figure className="wood-charcoal-figure product-guide-figure">
              <img
                src={coconutSubstrate.images.overview}
                alt={pick(
                  lang,
                  "UNUMDOR universal kokos grunti: 5 litrli qadoq, tayyor ko‘p komponentli aralashma va o‘simliklar uchun qo‘llanishi",
                  "Универсальный кокосовый грунт UNUMDOR: упаковка 5 л, готовая многокомпонентная смесь и применение для растений",
                  "UNUMDOR Universal Coconut Substrate: 5 L pack, ready-made multi-component mix and plant uses",
                )}
                width={540}
                height={720}
                loading="lazy"
              />
              <figcaption>
                {pick(
                  lang,
                  "Mahsulot va qo‘llanilish sohasi (asl rasm rus tilida)",
                  "Продукт и области применения (оригинал на русском языке)",
                  "Product and use cases (original image in Russian)",
                )}
              </figcaption>
            </figure>
          </aside>
          <div className="product-recipes">
            <div>
              <h3>
                {pick(
                  lang,
                  "Qaysi o‘simliklar uchun mos?",
                  "Для каких растений подходит?",
                  "Suitable for",
                )}
              </h3>
              <div className="biogumus-plant-list">
                {coconutSubstrate.applications.map((application) => (
                  <div key={application.en}>
                    <Flower2 size={19} />
                    <span>{application[lang]}</span>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h3>
                {pick(
                  lang,
                  "Tavsiya etilgan nisbatlar",
                  "Рекомендуемые пропорции",
                  "Recommended proportions",
                )}
              </h3>
              {coconutSubstrate.mixRatios.map((ratio) => (
                <article className="product-recipe" key={ratio.plant.en}>
                  <h3>{ratio.plant[lang]}</h3>
                  <p>
                    <strong>{ratio.amount[lang]}</strong>
                  </p>
                  <p>{ratio.note[lang]}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CoconutGuideSection
        eyebrow={pick(
          lang,
          "TAYYORLASH VA QO‘LLASH",
          "ПОДГОТОВКА И ПРИМЕНЕНИЕ",
          "PREPARATION AND USE",
        )}
        title={pick(
          lang,
          "Substratni ishlatishga tayyorlash",
          "Подготовка субстрата к использованию",
          "Prepare the substrate for use",
        )}
        image={coconutSubstrate.images.usage}
        imageAlt={pick(
          lang,
          "Kokos substratini tayyorlash: iliq suv qo‘shish, 10–15 daqiqa kutish, yumshatish va ekishda foydalanish",
          "Подготовка кокосового субстрата: добавление тёплой воды, ожидание 10–15 минут, рыхление и использование для посадки",
          "Preparing coconut substrate: add warm water, wait 10–15 minutes, loosen and use for planting",
        )}
        caption={pick(
          lang,
          "Tayyorlash bo‘yicha infografika (asl rasm rus tilida)",
          "Инфографика по подготовке (оригинал на русском языке)",
          "Preparation infographic (original image in Russian)",
        )}
        steps={coconutSubstrate.preparationSteps}
      />
    </div>
  );
}

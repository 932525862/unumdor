import { Check, Flower2, Layers, Leaf, Sprout } from "lucide-react";
import type { Lang } from "@/lib/i18n";
import { neutralPeat } from "@/lib/neutral-peat";
import { pick, useLanguage } from "@/lib/i18n";

type LocalizedText = Record<Lang, string>;

function PeatGuideSection({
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

export function NeutralPeatDetails() {
  const { lang } = useLanguage();

  return (
    <div className="neutral-peat-details">
      <section className="container biogumus-overview">
        <div className="biogumus-overview-copy">
          <span className="eyebrow">
            <Leaf size={16} /> UNUMDOR®{" "}
            {pick(lang, "NEYTRAL TORF", "НЕЙТРАЛЬНЫЙ ТОРФ", "NEUTRAL PEAT")}
          </span>
          <h2>
            {pick(
              lang,
              "O‘simliklar uchun professional substrat",
              "Профессиональный субстрат для растений",
              "Professional substrate for plants",
            )}
          </h2>
          <p className="large-copy">{neutralPeat.description[lang]}</p>
        </div>
        <div className="biogumus-benefits">
          {neutralPeat.benefits.map((benefit) => (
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
                "Ko‘chat, uy va bog‘ o‘simliklari uchun",
                "Для рассады, дома и сада",
                "For seedlings, homes and gardens",
              )}
            </h2>
          </div>
          <div className="biogumus-plant-list">
            {neutralPeat.applications.map((application) => (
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
              <Layers size={15} />{" "}
              {pick(lang, "TEXNIK XUSUSIYATLARI", "ТЕХНИЧЕСКИЕ ХАРАКТЕРИСТИКИ", "SPECIFICATIONS")}
            </span>
            <h2>{pick(lang, "Mahsulot haqida", "О продукте", "Product details")}</h2>
          </div>
          <dl>
            {neutralPeat.specifications.map((specification) => (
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
            <Layers size={15} />{" "}
            {pick(lang, "TUPROQ ARALASHMASI", "ПОЧВЕННАЯ СМЕСЬ", "GROWING MIX")}
          </span>
          <h2>
            {pick(
              lang,
              "Ehtiyojga mos nisbatlarni tanlang",
              "Подберите пропорции под задачу",
              "Choose a mix for your plants",
            )}
          </h2>
        </div>
        <div className="biogumus-guide-layout">
          <aside className="biogumus-guide-aside">
            <figure className="wood-charcoal-figure product-guide-figure">
              <img
                src={neutralPeat.images.mixes}
                alt={pick(
                  lang,
                  "Torfni perlit, vermikulit, biogumus va bog‘ tuprog‘i bilan aralashtirish bo‘yicha infografika",
                  "Инфографика по смешиванию торфа с перлитом, вермикулитом, биогумусом и садовой землёй",
                  "Infographic for mixing peat with perlite, vermiculite, biogumus and garden soil",
                )}
                width={540}
                height={720}
                loading="lazy"
              />
              <figcaption>
                {pick(
                  lang,
                  "Aralashma tayyorlash infografikasi (asl rasm rus tilida)",
                  "Инфографика по приготовлению смеси (оригинал на русском языке)",
                  "Mixing guide infographic (original image in Russian)",
                )}
              </figcaption>
            </figure>
          </aside>
          <div className="product-recipes">
            <div className="product-preparation">
              <h3>{pick(lang, "Aralashtirish tartibi", "Порядок смешивания", "Mixing steps")}</h3>
              <ol className="product-steps">
                {neutralPeat.preparationSteps.map((step) => (
                  <li key={step.en}>{step[lang]}</li>
                ))}
              </ol>
            </div>
            {neutralPeat.recipes.map((recipe) => (
              <article className="product-recipe" key={recipe.title.en}>
                <h3>{recipe.title[lang]}</h3>
                <ul>
                  {recipe.ingredients.map((ingredient) => (
                    <li key={ingredient.en}>{ingredient[lang]}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <PeatGuideSection
        eyebrow={pick(
          lang,
          "URUG‘DAN KO‘CHAT YETISHTIRISH",
          "ВЫРАЩИВАНИЕ РАССАДЫ",
          "GROWING SEEDLINGS",
        )}
        title={pick(
          lang,
          "Urug‘ ekish va nihollarni parvarishlash",
          "Посев семян и уход за всходами",
          "Sowing seeds and caring for seedlings",
        )}
        image={neutralPeat.images.seedlings}
        imageAlt={pick(
          lang,
          "Neytrallashtirilgan torfda urug‘ ekish: drenaj teshikli idish, urug‘larni sepish, namlash va nihollarni kutish",
          "Посев семян в нейтрализованный торф: ёмкость с дренажными отверстиями, посев, увлажнение и ожидание всходов",
          "Sowing seeds in neutralized peat: a container with drainage holes, sowing, watering and waiting for seedlings",
        )}
        caption={pick(
          lang,
          "Ko‘chat yetishtirish bo‘yicha infografika (asl rasm rus tilida)",
          "Инфографика по выращиванию рассады (оригинал на русском языке)",
          "Seedling guide infographic (original image in Russian)",
        )}
        steps={neutralPeat.seedlingSteps}
      />

      <PeatGuideSection
        eyebrow={pick(
          lang,
          "EKISHDAN KEYINGI PARVARISH",
          "УХОД ПОСЛЕ ПОСАДКИ",
          "AFTER-PLANTING CARE",
        )}
        title={pick(
          lang,
          "O‘simlik parvarishi bo‘yicha tavsiyalar",
          "Рекомендации по уходу за растениями",
          "Plant care recommendations",
        )}
        image={neutralPeat.images.care}
        imageAlt={pick(
          lang,
          "O‘simlik parvarishi: mo‘tadil sug‘orish, yetarli yorug‘lik, +18–+26 °C harorat, oziqlantirish va tuproqni yumshatish",
          "Уход за растениями: умеренный полив, достаточное освещение, температура +18–+26 °C, подкормка и рыхление почвы",
          "Plant care: moderate watering, sufficient light, +18–+26 °C temperature, feeding and loosening the soil",
        )}
        caption={pick(
          lang,
          "Parvarish bo‘yicha infografika (asl rasm rus tilida)",
          "Инфографика по уходу (оригинал на русском языке)",
          "Plant care infographic (original image in Russian)",
        )}
        steps={neutralPeat.careSteps}
      />
    </div>
  );
}

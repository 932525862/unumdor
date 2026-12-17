import { Check, Droplets, Layers, Leaf, ShieldCheck, Sprout } from "lucide-react";
import { seolite } from "@/lib/seolite";
import { pick, useLanguage } from "@/lib/i18n";

const methodIcons = [Droplets, Layers, Sprout, ShieldCheck] as const;

function SeoliteMethod({ index }: { index: number }) {
  const { lang } = useLanguage();
  const method = seolite.methods[index];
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

export function SeoliteDetails() {
  const { lang } = useLanguage();

  return (
    <div className="seolite-details">
      <section className="container biogumus-overview">
        <div className="biogumus-overview-copy">
          <span className="eyebrow">
            <Leaf size={16} /> UNUMDOR® SEOLIT
          </span>
          <h2>
            {pick(
              lang,
              "Tuproq va ildizlar uchun tabiiy yordam",
              "Природная поддержка почвы и корней",
              "Natural support for soil and roots",
            )}
          </h2>
          <p className="large-copy">{seolite.description[lang]}</p>
        </div>
        <div className="biogumus-benefits">
          {seolite.benefits.map((benefit) => (
            <div key={benefit.en}>
              <Check size={18} />
              <span>{benefit[lang]}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="container seolite-visuals">
        <div className="biogumus-section-heading">
          <span className="eyebrow">
            {pick(lang, "TABIIY MINERAL", "ПРИРОДНЫЙ МИНЕРАЛ", "NATURAL MINERAL")}
          </span>
          <h2>
            {pick(
              lang,
              "Granula o‘lchami va tuproqdagi ta’siri",
              "Размер гранул и действие в почве",
              "Granule sizes and how it works in soil",
            )}
          </h2>
        </div>
        <div className="seolite-visual-grid">
          <figure className="seolite-figure">
            <img
              src={seolite.granuleImage}
              alt={pick(
                lang,
                "UNUMDOR seolitining 1–3 mm va 3–6 mm granulalari",
                "Гранулы цеолита UNUMDOR размером 1–3 мм и 3–6 мм",
                "UNUMDOR Zeolite granules in 1–3 mm and 3–6 mm sizes",
              )}
              width={540}
              height={720}
              loading="lazy"
            />
            <figcaption>
              {pick(
                lang,
                "Seolit granulalari: 1–3 mm va 3–6 mm",
                "Гранулы цеолита: 1–3 мм и 3–6 мм",
                "Zeolite granules: 1–3 mm and 3–6 mm",
              )}
            </figcaption>
          </figure>
          <figure className="seolite-figure">
            <img
              src={seolite.effectsImage}
              alt={pick(
                lang,
                "Seolit namlikni saqlashi, oziqa elementlarini tutishi va tuproq strukturasini yaxshilashini ko‘rsatuvchi infografika",
                "Инфографика об удержании влаги и питательных веществ и улучшении структуры почвы цеолитом",
                "Infographic showing how zeolite retains moisture and nutrients and improves soil structure",
              )}
              width={540}
              height={720}
              loading="lazy"
            />
            <figcaption>
              {pick(
                lang,
                "Seolitning tuproqdagi ishlashi (asl infografika rus tilida)",
                "Действие цеолита в почве (оригинальная инфографика на русском языке)",
                "How zeolite works in soil (original infographic in Russian)",
              )}
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="container seolite-applications">
        <div className="biogumus-section-heading">
          <span className="eyebrow">
            <Sprout size={16} />{" "}
            {pick(lang, "QO‘LLANISH SOHASI", "ОБЛАСТЬ ПРИМЕНЕНИЯ", "APPLICATIONS")}
          </span>
          <h2>
            {pick(
              lang,
              "Turli o‘simlik va tuproq aralashmalari uchun",
              "Для разных растений и почвенных смесей",
              "For a range of plants and growing mixes",
            )}
          </h2>
        </div>
        <div className="seolite-application-list">
          {seolite.applications.map((application) => (
            <div key={application.en}>
              <Sprout size={18} />
              <span>{application[lang]}</span>
            </div>
          ))}
        </div>
        <p className="seolite-mix-note">
          <Layers size={18} />
          {pick(
            lang,
            "Torf, perlit va vermikulit bilan aralashtirib, turli tuproq aralashmalarini tayyorlash mumkin.",
            "Можно смешивать с торфом, перлитом и вермикулитом для приготовления различных почвенных смесей.",
            "Mix with peat, perlite and vermiculite to prepare different growing mixes.",
          )}
        </p>
      </section>

      <section className="container seolite-usage">
        <div className="biogumus-section-heading">
          <span className="eyebrow">
            {pick(lang, "QO‘LLASH BO‘YICHA YO‘RIQNOMA", "ИНСТРУКЦИЯ ПО ПРИМЕНЕНИЮ", "HOW TO USE")}
          </span>
          <h2>
            {pick(
              lang,
              "Seolitni qanday qo‘llash kerak?",
              "Как применять цеолит?",
              "How to use Zeolite",
            )}
          </h2>
        </div>
        <div className="biogumus-guide-layout">
          <aside className="biogumus-guide-aside">
            <figure className="seolite-guide-figure">
              <img
                src={seolite.guideImage}
                alt={pick(
                  lang,
                  "Seolitni yuvish, tuproqqa 10–30% miqdorida qo‘shish, ekish va saqlash bo‘yicha yo‘riqnoma",
                  "Инструкция по промыванию цеолита, добавлению в почву в количестве 10–30%, посадке и хранению",
                  "Guide to rinsing zeolite, mixing it into soil at 10–30%, planting and storage",
                )}
                width={540}
                height={720}
                loading="lazy"
              />
              <figcaption>
                {pick(
                  lang,
                  "Qo‘llash bo‘yicha infografika (asl rasm rus tilida)",
                  "Инструкция по применению (оригинал на русском языке)",
                  "Application infographic (original image in Russian)",
                )}
              </figcaption>
            </figure>
            <div className="biogumus-care-card">
              <h3>{pick(lang, "Muhim eslatma", "Важно", "Important")}</h3>
              <p>{seolite.notice[lang]}</p>
            </div>
          </aside>
          <div className="biogumus-methods">
            {seolite.methods.map((method, index) => (
              <SeoliteMethod key={method.title.en} index={index} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

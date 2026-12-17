import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowUpRight, Leaf, Package, Layers, Sprout } from "lucide-react";
import { products } from "@/lib/products";
import { biogumus } from "@/lib/biogumus";
import { universalBiogumus } from "@/lib/universal-biogumus";
import { seolite } from "@/lib/seolite";
import { agroperlite } from "@/lib/agroperlite";
import { acidicSoil } from "@/lib/acidic-soil";
import { expandedClay } from "@/lib/expanded-clay";
import { woodCharcoal } from "@/lib/wood-charcoal";
import { larchBark } from "@/lib/larch-bark";
import { decorativeMulch } from "@/lib/decorative-mulch";
import { neutralPeat } from "@/lib/neutral-peat";
import { coconutSubstrate } from "@/lib/coconut-substrate";
import { pick, useLanguage, words } from "@/lib/i18n";
import { VermiculitePhotos, VermiculiteDetails } from "@/components/vermiculite-details";
import { BiogumusDetails } from "@/components/biogumus-details";
import { UniversalBiogumusDetails } from "@/components/universal-biogumus-details";
import { SeoliteDetails } from "@/components/seolite-details";
import { AgroperliteDetails } from "@/components/agroperlite-details";
import { AcidicSoilDetails } from "@/components/acidic-soil-details";
import { ExpandedClayDetails } from "@/components/expanded-clay-details";
import { WoodCharcoalDetails } from "@/components/wood-charcoal-details";
import { LarchBarkDetails } from "@/components/larch-bark-details";
import { DecorativeMulchDetails } from "@/components/decorative-mulch-details";
import { NeutralPeatDetails } from "@/components/neutral-peat-details";
import { CoconutSubstrateDetails } from "@/components/coconut-substrate-details";
import { ProductOrder } from "@/components/product-order";
import { ProductCard, ContactTeaser } from "@/components/site";
import { normalizeLang } from "@/lib/seo";
import { productPageHead } from "@/lib/product-seo";
export const Route = createFileRoute("/products/$slug")({
  loader: ({ params }) => {
    const product = products.find((p) => p.id === params.slug);
    if (!product) throw notFound();
    return product;
  },
  head: ({ loaderData, match }) => productPageHead(loaderData, normalizeLang(match.search.lang)),
  notFoundComponent: () => (
    <div className="container page-intro">
      <h1>Mahsulot topilmadi</h1>
      <Link to="/">UNUMDOR</Link>
    </div>
  ),
  errorComponent: () => (
    <div className="container page-intro">
      <h1>Sahifani qayta oching</h1>
      <Link to="/">UNUMDOR</Link>
    </div>
  ),
  component: ProductDetail,
});
function ProductDetail() {
  const p = Route.useLoaderData();
  const { lang } = useLanguage();
  const t = words[lang];
  return (
    <main>
      <section className="product-intro container">
        <Link to="/" hash="products" className="text-link">
          <ArrowLeft size={16} />
          {t.back}
        </Link>
        <div className="product-detail-grid">
          <>
            {p.id === "product-0" ? (
              <VermiculitePhotos key={p.id} product={p} />
            ) : (
              <div className="detail-image">
                <img src={p.image} alt={p.name[lang]} fetchPriority="high" />
              </div>
            )}
          </>
          <div>
            <span className="eyebrow">
              <Leaf size={14} />
              UNUMDOR · {t[p.category]}
            </span>
            <h1>{p.name[lang]}</h1>
            {p.id === "product-1" && (
              <p className="biogumus-product-subtitle">
                UNUMDOR® BIOGUMUS 5L · {biogumus.subtitle[lang]}
              </p>
            )}
            {p.id === "product-2" && (
              <p className="biogumus-product-subtitle">
                UNUMDOR® BIOGUMUS · {universalBiogumus.subtitle[lang]}
              </p>
            )}
            {p.id === "product-3" && (
              <p className="biogumus-product-subtitle">
                UNUMDOR® SEOLIT · {seolite.subtitle[lang]}
              </p>
            )}
            {p.id === "product-4" && (
              <p className="biogumus-product-subtitle">
                UNUMDOR® AGROPERLIT · {agroperlite.subtitle[lang]}
              </p>
            )}
            {p.id === "product-5" && (
              <p className="biogumus-product-subtitle">
                UNUMDOR® KISLOTALI GRUNT · {acidicSoil.subtitle[lang]}
              </p>
            )}
            {p.id === "product-6" && (
              <p className="biogumus-product-subtitle">
                UNUMDOR® KERAMZIT · {expandedClay.subtitle[lang]}
              </p>
            )}
            {p.id === "product-7" && (
              <p className="biogumus-product-subtitle">
                UNUMDOR® YOG‘OCH KO‘MIRI · {woodCharcoal.subtitle[lang]}
              </p>
            )}
            {p.id === "product-8" && (
              <p className="biogumus-product-subtitle">
                UNUMDOR® TABIIY DARAXT PO‘STLOG‘I · {larchBark.subtitle[lang]}
              </p>
            )}
            {p.id === "product-9" && (
              <p className="biogumus-product-subtitle">
                UNUMDOR® · {decorativeMulch.subtitle[lang]}
              </p>
            )}
            {p.id === "product-10" && (
              <p className="biogumus-product-subtitle">UNUMDOR® · {neutralPeat.subtitle[lang]}</p>
            )}
            {p.id === "product-11" && (
              <p className="biogumus-product-subtitle">
                UNUMDOR® · {coconutSubstrate.subtitle[lang]}
              </p>
            )}
            <p className="large-copy">{p.description[lang]}</p>
            <div className="product-facts">
              <span>
                <Leaf size={18} />
                {pick(
                  lang,
                  "Puxta tanlangan sifat",
                  "Тщательно отобранное качество",
                  "Thoughtfully selected quality",
                )}
              </span>
              <span>
                <Sprout size={18} />
                {pick(
                  lang,
                  "O‘simliklarga mehr bilan",
                  "С заботой о растениях",
                  "With care for your plants",
                )}
              </span>
            </div>
            <div className="detail-buttons">
              <a href={p.url} className="button" target="_blank" rel="noreferrer">
                {t.buy}
                <ArrowUpRight size={17} />
              </a>
              {p.id === "product-0" ? (
                <a href="#order" className="button outline">
                  {pick(lang, "Buyurtma berish", "Заказать", "Order now")}
                </a>
              ) : (
                <Link to="/contact" search={{ product: p.id }} className="button outline">
                  {t.request}
                </Link>
              )}
            </div>
            <p className="fine-print">
              {pick(
                lang,
                "Hajm, joriy narx va mavjud variantlarni Uzum Market’da ko‘ring.",
                "Объём, актуальную цену и варианты смотрите на Uzum Market.",
                "See sizes, current prices and available options on Uzum Market.",
              )}
            </p>
          </div>
        </div>
      </section>
      {p.id === "product-0" ? (
        <>
          <VermiculiteDetails />
          <div className="container product-order-wrap">
            <ProductOrder product={p} />
          </div>
        </>
      ) : p.id === "product-1" ? (
        <BiogumusDetails />
      ) : p.id === "product-2" ? (
        <UniversalBiogumusDetails />
      ) : p.id === "product-3" ? (
        <SeoliteDetails />
      ) : p.id === "product-4" ? (
        <AgroperliteDetails />
      ) : p.id === "product-5" ? (
        <AcidicSoilDetails />
      ) : p.id === "product-6" ? (
        <ExpandedClayDetails />
      ) : p.id === "product-7" ? (
        <WoodCharcoalDetails />
      ) : p.id === "product-8" ? (
        <LarchBarkDetails />
      ) : p.id === "product-9" ? (
        <DecorativeMulchDetails />
      ) : p.id === "product-10" ? (
        <NeutralPeatDetails />
      ) : p.id === "product-11" ? (
        <CoconutSubstrateDetails />
      ) : (
        <section className="container product-information">
          <div>
            <span className="eyebrow">
              <Layers size={15} />
              {t.composition}
            </span>
            <h2>
              {pick(lang, "Sifat har bir", "Качество в каждом", "Quality in every")}
              <br />
              <em>{pick(lang, "detalda.", "элементе.", "detail.")}</em>
            </h2>
            <p>{p.description[lang]}</p>
            <p className="fine-print">
              {pick(
                lang,
                "Aniq tarkib, nisbatlar va texnik ko‘rsatkichlar bo‘yicha biz bilan bog‘laning yoki mahsulotning Uzum sahifasini oching.",
                "Для уточнения состава, пропорций и характеристик свяжитесь с нами или откройте страницу продукта на Uzum.",
                "For precise ingredients, ratios and specifications, contact us or open the product listing on Uzum.",
              )}
            </p>
          </div>
          <div className="usage-box">
            <Package size={28} strokeWidth={1.3} />
            <h3>{t.usage}</h3>
            <p>
              {pick(
                lang,
                "Mahsulotni o‘simlik ehtiyojiga qarab tanlang. Qo‘llashdan oldin qadoqdagi ko‘rsatmalar bilan tanishing.",
                "Подбирайте продукт по потребностям растения. Перед использованием ознакомьтесь с инструкцией на упаковке.",
                "Choose according to your plant’s needs. Read the instructions on the packaging before use.",
              )}
            </p>
            <a href={p.url} target="_blank" rel="noreferrer" className="text-link">
              {pick(lang, "To‘liq ma’lumot", "Полная информация", "Full product information")}
              <ArrowUpRight size={16} />
            </a>
          </div>
        </section>
      )}
      <section className="container related">
        <span className="eyebrow">
          {pick(lang, "YANA KASHF ETING", "ОТКРОЙТЕ БОЛЬШЕ", "KEEP EXPLORING")}
        </span>
        <h2>{t.products}</h2>
        <div className="product-grid">
          {products
            .filter((x) => x.id !== p.id)
            .slice(0, 4)
            .map((x) => (
              <ProductCard key={x.id} product={x} />
            ))}
        </div>
        <ContactTeaser />
      </section>
    </main>
  );
}

import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef } from "react";
import { ArrowUpRight, ArrowDown, Leaf, Sprout, ArrowRight } from "lucide-react";
import { useLanguage, words, pick } from "@/lib/i18n";
import { filterProducts } from "@/lib/products";
import { ProductCard, Benefits } from "@/components/site";
import { ContactPageContent } from "@/components/contact-page-content";
import storyVideo from "@/assets/unumdor-story.mp4";
import { companyPhotos } from "@/lib/company-photos";
import { normalizeLang, staticPageHead } from "@/lib/seo";

const siteOrigin = "https://unumdor.vercel.app";
const homeImage = "/assets/homepage-hero.png";

export const Route = createFileRoute("/")({
  validateSearch: (s: Record<string, unknown>): { category?: string } => ({
    ...(typeof s["category"] === "string" ? { category: s["category"] } : {}),
  }),
  head: ({ match }) => {
    const lang = normalizeLang(match.search.lang);
    const pageHead = staticPageHead("/", lang);
    const imageUrl = new URL(homeImage, siteOrigin).href;
    const imageAlt = pick(
      lang,
      "UNUMDOR mahsulotlari yashil bog‘ fonida",
      "Продукция UNUMDOR на фоне зелёного сада",
      "UNUMDOR products in a green garden",
    );

    return {
      ...pageHead,
      meta: [
        ...pageHead.meta,
        { property: "og:image", content: imageUrl },
        { property: "og:image:type", content: "image/png" },
        { property: "og:image:width", content: "1280" },
        { property: "og:image:height", content: "631" },
        { property: "og:image:alt", content: imageAlt },
        { name: "twitter:image", content: imageUrl },
        { name: "twitter:image:alt", content: imageAlt },
      ],
    };
  },
  component: Home,
});

function StoryVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.play().catch((error: unknown) => {
            if (!(error instanceof DOMException && error.name === "NotAllowedError")) {
              console.error("Unable to play the home story video.", error);
            }
          });
        } else {
          video.pause();
        }
      },
      { threshold: 0.35 },
    );

    observer.observe(video);
    return () => {
      observer.disconnect();
      video.pause();
    };
  }, []);

  const { lang } = useLanguage();

  return (
    <div className="story-image">
      <video
        ref={videoRef}
        src={storyVideo}
        poster={companyPhotos[0]?.image}
        muted
        loop
        playsInline
        preload="none"
        controls
        aria-label={pick(lang, "UNUMDOR hikoyasi", "История UNUMDOR", "The UNUMDOR story")}
      />
      <span className="image-caption">
        {pick(lang, "Tabiatdan ilhomlangan", "Вдохновлено природой", "Inspired by nature")}
      </span>
    </div>
  );
}

function Home() {
  const { lang } = useLanguage();
  const t = words[lang];
  const { category = "all" } = Route.useSearch();
  const navigate = Route.useNavigate();

  return (
    <main>
      <section className="hero">
        <img
          className="hero-image"
          src={homeImage}
          alt={pick(
            lang,
            "Mahsulotlarimiz yashil bog‘ fonida",
            "Наша продукция на фоне зелёного сада",
            "Our products in a green garden",
          )}
          fetchPriority="high"
        />
        <div className="hero-shade" />
        <div className="hero-content">
          <span className="eyebrow">
            <span className="tiny-leaf">
              <Leaf size={15} />
            </span>{" "}
            {pick(
              lang,
              "TABIIY MEHR. HAQIQIY SIFAT.",
              "ПРИРОДНАЯ ЗАБОТА. НАСТОЯЩЕЕ КАЧЕСТВО.",
              "NATURAL CARE. GENUINE QUALITY.",
            )}
          </span>
          <h1>
            {pick(lang, "Har bir nihol —", "Каждый росток —", "Every little sprout.")}
            <br />
            <em>{pick(lang, "yangi hayot.", "новая жизнь.", "A new beginning.")}</em>
          </h1>
          <p>
            {pick(
              lang,
              "O‘simliklaringiz sog‘lom o‘sishi uchun tabiatdan ilhomlangan tuproq, substratlar va parvarish mahsulotlari.",
              "Вдохновлённые природой грунты, субстраты и средства ухода для здорового роста ваших растений.",
              "Nature-inspired soils, substrates and essentials to help your plants grow beautifully.",
            )}
          </p>
          <div className="hero-buttons">
            <Link to="/" hash="products" className="button">
              {pick(
                lang,
                "Mahsulotlarni kashf eting",
                "Откройте нашу продукцию",
                "Explore our products",
              )}
              <ArrowUpRight size={18} />
            </Link>
            <Link to="/about" className="text-link">
              {t.about}
              <ArrowUpRight size={16} />
            </Link>
          </div>
          <div className="hero-note">
            <span className="line" />
            <span>
              {pick(
                lang,
                "Kichik g‘amxo‘rlik. Katta o‘zgarish.",
                "Маленькая забота. Большие перемены.",
                "Small acts of care. Beautiful changes.",
              )}
            </span>
          </div>
        </div>
        <div className="hero-stamp">
          <Leaf size={25} />
          <span>
            {pick(lang, "Tabiat bilan", "В гармонии", "In harmony")}
            <br />
            {pick(lang, "uyg‘unlikda", "с природой", "with nature")}
          </span>
        </div>
        <a className="scroll-cue" href="#products">
          <ArrowDown size={15} />
          {pick(
            lang,
            "Kashf etish uchun pastga",
            "Листайте, чтобы узнать больше",
            "Scroll to discover",
          )}
        </a>
      </section>

      <div className="container">
        <Benefits />
      </div>

      <section className="catalog container" id="products">
        <div className="section-heading">
          <div>
            <span className="eyebrow">
              <Leaf size={14} />
              {pick(lang, "BIZNING MAHSULOTLAR", "НАША ПРОДУКЦИЯ", "OUR COLLECTION")}
            </span>
            <h2>
              {pick(lang, "Sog‘lom o‘sish", "Здоровый рост", "Healthy growth")}
              <br />
              <em>{pick(lang, "shu yerdan boshlanadi.", "начинается здесь.", "starts here.")}</em>
            </h2>
          </div>
          <p>
            {pick(
              lang,
              "Har bir o‘simlikning o‘z ehtiyoji bor. Biz esa har biriga mos mehr va sifatni bir joyga jamladik.",
              "У каждого растения свои потребности. Мы собрали заботу и качество для каждого из них.",
              "Every plant has its own needs. We bring together the care and quality each one deserves.",
            )}
          </p>
        </div>
        <div className="catalog-toolbar">
          <div className="filters">
            {(["all", "soil", "minerals", "organic"] as const).map((c) => (
              <button
                key={c}
                className={category === c ? "active" : ""}
                onClick={() =>
                  navigate({
                    to: ".",
                    search: c === "all" ? {} : { category: c },
                    hash: "products",
                    replace: true,
                  })
                }
              >
                {t[c]}
              </button>
            ))}
          </div>
          <span>
            {filterProducts(category).length} {pick(lang, "mahsulot", "продуктов", "products")}
          </span>
        </div>
        <div className="product-grid">
          {filterProducts(category).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
        <div className="market-link">
          <div className="flex items-center gap-3">
            <img
              src="/assets/uzum-market.png"
              alt="Uzum Market"
              className="h-12 w-12 shrink-0 object-contain"
              loading="lazy"
            />
            <span>
              {pick(
                lang,
                "Unumdor mahsulotlari — endi Uzum Market’da",
                "Продукция Unumdor — теперь на Uzum Market",
                "Unumdor products — now on Uzum Market",
              )}
            </span>
          </div>
          <a href="https://uzum.uz/uz/shop/unumdor" target="_blank" rel="noreferrer">
            {pick(lang, "Do‘konga o‘tish", "Перейти в магазин", "Visit our store")}
            <ArrowUpRight size={16} />
          </a>
        </div>
      </section>

      <section className="story-section">
        <div className="container story-grid">
          <StoryVideo />
          <div className="story-copy">
            <span className="eyebrow">
              <Sprout size={15} />
              {pick(lang, "UNUMDOR FALSAFASI", "ФИЛОСОФИЯ UNUMDOR", "THE UNUMDOR PHILOSOPHY")}
            </span>
            <h2>
              {pick(lang, "Biz shunchaki tuproq", "Мы создаём не просто", "We do more than")}
              <br />
              {pick(lang, "tayyorlamaymiz.", "грунт.", "make soil.")}
              <br />
              <em>{pick(lang, "Hayotga mehr beramiz.", "Мы дарим заботу.", "We nurture life.")}</em>
            </h2>
            <p>
              {pick(
                lang,
                "Biz sifat va qulaylikni qadrlaymiz. Puxta tanlangan assortimentimiz bilan xonaki gullar, bog‘dorchilik va o‘simliksevarlarga yanada yaxshiroq parvarish qilishda yordam beramiz.",
                "Мы ценим качество и удобство. Наш тщательно подобранный ассортимент помогает любителям растений заботиться о комнатных цветах и саде.",
                "We value quality and convenience. Our carefully selected range helps plant lovers care for their indoor plants and gardens.",
              )}
            </p>
            <Link to="/about" className="text-link">
              {pick(lang, "Bizning hikoyamiz", "Наша история", "Our story")}
              <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      <div className="container">
        <ContactPageContent />
      </div>
    </main>
  );
}

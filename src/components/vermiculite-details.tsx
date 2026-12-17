import { useState } from "react";
import { ChevronLeft, ChevronRight, Check, Leaf } from "lucide-react";
import { vermiculite } from "@/lib/vermiculite";
import { pick, useLanguage } from "@/lib/i18n";
import type { Product } from "@/lib/products";
export function VermiculitePhotos({ product }: { product: Product }) {
  const { lang } = useLanguage();
  const [index, setIndex] = useState(0);
  const photos = [{ url: product.image, name: product.name }, ...vermiculite.guides];
  const photo = photos[index] ?? photos[0];
  return (
    <div className="vermiculite-photos">
      <div className="detail-image">
        <img
          src={photo?.url}
          alt={photo?.name[lang]}
          width={540}
          height={720}
          fetchPriority="high"
        />
      </div>
      <div className="photo-controls">
        <button
          type="button"
          aria-label={pick(lang, "Oldingi rasm", "Предыдущее фото", "Previous image")}
          onClick={() => setIndex((index + photos.length - 1) % photos.length)}
        >
          <ChevronLeft size={20} />
        </button>
        <span aria-live="polite">
          {index + 1} / {photos.length}
        </span>
        <button
          type="button"
          aria-label={pick(lang, "Keyingi rasm", "Следующее фото", "Next image")}
          onClick={() => setIndex((index + 1) % photos.length)}
        >
          <ChevronRight size={20} />
        </button>
      </div>
      <div className="photo-thumbnails">
        {photos.map((p, i) => (
          <button
            key={p.url}
            type="button"
            aria-label={p.name[lang]}
            aria-pressed={i === index}
            onClick={() => setIndex(i)}
          >
            <img src={p.url} alt="" width={70} height={90} loading="lazy" />
          </button>
        ))}
      </div>
    </div>
  );
}
function Method({ index }: { index: number }) {
  const { lang } = useLanguage();
  const method = vermiculite.methods[index];
  if (!method) return null;

  return (
    <article className="usage-step" data-testid={`usage-step-${index}`}>
      <div className="usage-step-image">
        <img src={method.image} alt={method.title[lang]} width={300} height={250} loading="lazy" />
      </div>
      <div>
        <span className="eyebrow">
          0{index + 1} · {method.dose}
        </span>
        <h3>{method.title[lang]}</h3>
        <p>{method.text[lang]}</p>
      </div>
    </article>
  );
}
export function VermiculiteDetails() {
  const { lang } = useLanguage();
  return (
    <>
      <section className="container vermiculite-benefits">
        <span className="eyebrow">
          <Leaf size={16} />
          UNUMDOR®
        </span>
        <h2>
          {pick(
            lang,
            "Tabiiy mineral. Qulay o‘sish.",
            "Природный минерал. Комфортный рост.",
            "Natural mineral. Better growing conditions.",
          )}
        </h2>
        <p className="large-copy">{vermiculite.description[lang]}</p>
        <div className="vermiculite-benefit-grid">
          {vermiculite.benefits.map((b) => (
            <div key={b.en}>
              <Check size={20} />
              <span>{b[lang]}</span>
            </div>
          ))}
        </div>
      </section>
      <section className="container usage-guide">
        <span className="eyebrow">
          {pick(lang, "BOSQICHMA-BOSQICH", "ШАГ ЗА ШАГОМ", "STEP BY STEP")}
        </span>
        <h2>{pick(lang, "Qanday qo‘llaniladi?", "Как применять?", "How to use it")}</h2>
        {vermiculite.methods.map((m, i) => (
          <Method key={m.title.en} index={i} />
        ))}
        <aside className="usage-tips">
          <h3>{pick(lang, "Foydali tavsiyalar", "Полезные советы", "Helpful tips")}</h3>
          <p>{vermiculite.tips[lang]}</p>
        </aside>
      </section>
    </>
  );
}

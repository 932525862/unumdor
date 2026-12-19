import {createFileRoute,Link} from '@tanstack/react-router';
import {ArrowUpRight,Leaf,Sprout} from 'lucide-react';
import {pick,useLanguage} from '@/lib/i18n';
import {Benefits,ContactTeaser} from '@/components/site';
import {companyPhotos} from '@/lib/company-photos';
import {normalizeLang,staticPageHead} from '@/lib/seo';
import aboutVideo from '@/assets/unumdor-story.mp4';
export const Route=createFileRoute('/about')({head:({match})=>staticPageHead('/about',normalizeLang(match.search.lang)),component:About});
function About(){
  const {lang}=useLanguage();
  return <main>
    <section className="container page-intro">
      <span className="eyebrow"><Leaf size={15}/> UNUMDOR</span>
      <h1>{pick(lang,'Yashil hayotga','Забота о зелёной','A little care.')}<br/><em>{pick(lang,'mehr bilan.','жизни.','A greener world.')}</em></h1>
      <p>{pick(lang,'O‘simliklaringiz uchun kerakli mahsulotlar — bir joyda.','Всё необходимое для ваших растений — в одном месте.','Everything your plants need, thoughtfully brought together.')}</p>
    </section>
    <section className="container about-grid">
      <div className="about-media">
        <video src={aboutVideo} poster={companyPhotos[0]?.image} controls muted loop preload="metadata" playsInline aria-label={pick(lang,'UNUMDOR hikoyasi','История UNUMDOR','The UNUMDOR story')}/>
        <span className="media-caption">{pick(lang,'UNUMDOR hayotidan lavha','Моменты из жизни UNUMDOR','A moment from UNUMDOR')}</span>
      </div>
      <div>
        <span className="eyebrow">{pick(lang,'BIZNING HIKOYAMIZ','НАША ИСТОРИЯ','OUR STORY')}</span>
        <h2>{pick(lang,'Har bir o‘simlik','Каждое растение','Every plant')}<br/><em>{pick(lang,'mehrga loyiq.','заслуживает заботы.','deserves care.')}</em></h2>
        <p>{pick(lang,'UNUMDOR’da sifatli tuproq va substratlar, perlit, vermikulit, seolit, keramzit hamda o‘simliklarni ekish va parvarishlash uchun zarur mahsulotlarni topasiz.','В UNUMDOR вы найдёте качественные грунты и субстраты, перлит, вермикулит, цеолит, керамзит и всё необходимое для посадки и ухода за растениями.','At UNUMDOR, you’ll find quality soils and substrates, perlite, vermiculite, zeolite, expanded clay and the essentials for planting and caring for your plants.')}</p>
        <p>{pick(lang,'Biz sifat va qulaylikni qadrlaymiz va o‘simliklaringizga yanada yaxshiroq parvarish qilishda yordam berishga intilamiz.','Мы ценим качество и удобство и стремимся помочь вам ещё лучше заботиться о растениях.','We value quality and convenience, and we’re here to help you give your plants better care.')}</p>
      </div>
    </section>
    <div className="container"><Benefits/></div>
    <section className="container garden-section" id="garden">
      <span className="eyebrow"><Sprout size={15}/>{pick(lang,'BIZNING BOG‘CHAMIZ','НАШ САД','OUR GARDEN')}</span>
      <h2>{pick(lang,'Mehrning','Забота, которую','Care you can')} <em>{pick(lang,'jonli ifodasi.','можно увидеть.','see.')}</em></h2>
      <p>{pick(lang,'Kompaniyamizning kichik manzarali bog‘chasi — UNUMDOR mahsulotlaridan foydalanib yaratilgan yashil maskan. Bu yerda o‘simliklarga bo‘lgan mehrimizni hayotga tatbiq etamiz.','Наш небольшой декоративный сад — зелёное пространство, созданное с использованием продуктов UNUMDOR. Здесь наша забота о растениях становится частью жизни.','Our small ornamental garden is a green space created using UNUMDOR products. It is where our love for plants comes to life.')}</p>
      <div className="garden-photos">{companyPhotos.slice(0,2).map(p=><span className={`photo-frame garden-photo${p.rotate?' photo-frame--rotated':''}`} key={p.image}><img src={p.image} alt={p.name[lang]} loading="lazy"/></span>)}</div>
      <Link to="/gallery" className="text-link">{pick(lang,'Galereyani ochish','Открыть галерею','Explore the gallery')}<ArrowUpRight size={17}/></Link>
    </section>
    <div className="container"><ContactTeaser/></div>
  </main>;
}

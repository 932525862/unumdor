import { ArrowUpRight, Leaf, MapPin, Phone, Send } from 'lucide-react';
import { CompanyMap } from '@/components/map';
import { ContactForm } from '@/components/contact-form';
import { company } from '@/lib/company';
import { pick, useLanguage, words } from '@/lib/i18n';

export function ContactPageContent() {
  const { lang } = useLanguage();
  const t = words[lang];

  return (
    <>
      <section className="page-intro">
        <span className="eyebrow">
          <Leaf size={15} />
          {t.contact}
        </span>
        <h1>
          {pick(lang, 'Keling, birga', 'Давайте расти', 'Let’s grow')}
          <br />
          <em>{pick(lang, 'o‘stiramiz.', 'вместе.', 'together.')}</em>
        </h1>
        <p>
          {pick(
            lang,
            'Savolingiz bormi? O‘simligingiz uchun mos mahsulotni birga tanlaymiz.',
            'Есть вопросы? Вместе выберем подходящий продукт для вашего растения.',
            'Have a question? Let’s find the right product for your plant.',
          )}
        </p>
      </section>
      <div className="contact-grid">
        <div className="contact-details">
          <div className="contact-phones">
            <Phone size={23} />
            <span>{pick(lang, 'BIZGA QO‘NG‘IROQ QILING', 'ПОЗВОНИТЕ НАМ', 'GIVE US A CALL')}</span>
            {company.phones.map((phone) => (
              <a key={phone.href} href={phone.href}>
                {phone.display}
              </a>
            ))}
          </div>
          <div className="contact-telegram">
            <Send size={23} />
            <span>TELEGRAM</span>
            {company.telegram.map((telegram) => (
              <a key={telegram.url} href={telegram.url} target="_blank" rel="noreferrer">
                {telegram.handle}
                <ArrowUpRight size={15} />
              </a>
            ))}
          </div>
          <div>
            <MapPin size={23} />
            <span>{pick(lang, 'MANZIL', 'АДРЕС', 'LOCATION')}</span>
            <p>{company.address[lang]}</p>
            <p className="fine-print">{company.addressNote[lang]}</p>
          </div>
          <div className="contact-market">
            <span>UZUM MARKET</span>
            <a href="https://uzum.uz/uz/shop/unumdor" target="_blank" rel="noreferrer">
              UNUMDOR
              <ArrowUpRight size={19} />
            </a>
          </div>
        </div>
        <ContactForm />
      </div>
      <CompanyMap />
    </>
  );
}

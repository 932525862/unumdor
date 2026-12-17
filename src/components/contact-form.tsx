import { useMutation } from '@tanstack/react-query';
import { useServerFn } from '@tanstack/react-start';
import { useState } from 'react';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { pick, useLanguage, words } from '@/lib/i18n';
import { products } from '@/lib/products';
import { contactSchema } from '@/lib/contact-schema';
import { sendContact } from '@/lib/contact.functions';

export function ContactForm({ product }: { product?: string }) {
  const { lang } = useLanguage();
  const t = words[lang];
  const send = useServerFn(sendContact);
  const mutation = useMutation({ mutationFn: send });
  const [invalid, setInvalid] = useState(false);

  return (
    <div className="form-box">
      {mutation.data?.ok ? (
        <div className="form-success" role="status">
          <CheckCircle2 size={45} />
          <h2>{t.success}</h2>
          <button className="button outline" onClick={() => mutation.reset()}>
            {pick(lang, 'Yana ariza yuborish', 'Отправить ещё заявку', 'Send another enquiry')}
          </button>
        </div>
      ) : (
        <form
          onSubmit={(event) => {
            event.preventDefault();
            const formData = new FormData(event.currentTarget);
            const parsed = contactSchema.safeParse({
              name: formData.get('name'),
              phone: formData.get('phone'),
              product: formData.get('product'),
              message: formData.get('message'),
              trap: formData.get('website'),
              language: lang,
            });
            setInvalid(!parsed.success);
            if (parsed.success) mutation.mutate({ data: parsed.data });
          }}
        >
          <h2>{t.request}</h2>
          <div className="form-row">
            <label>
              {t.name}
              <input
                name="name"
                required
                minLength={2}
                maxLength={100}
                autoComplete="name"
                placeholder={pick(lang, 'Ismingizni kiriting', 'Введите имя', 'Enter your name')}
              />
            </label>
            <label>
              {t.phone}
              <input
                name="phone"
                type="tel"
                required
                minLength={9}
                maxLength={20}
                autoComplete="tel"
                placeholder="+998 …"
              />
            </label>
          </div>
          <label>
            {t.select}
            <select name="product" defaultValue={product ?? ''}>
              <option value="">
                {pick(lang, 'Umumiy maslahat', 'Общая консультация', 'General enquiry')}
              </option>
              {products.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.name[lang]}
                </option>
              ))}
            </select>
          </label>
          <label>
            {t.message}
            <textarea
              name="message"
              maxLength={2000}
              rows={4}
              placeholder={pick(
                lang,
                'Sizga qanday yordam bera olamiz?',
                'Чем мы можем помочь?',
                'How can we help?',
              )}
            />
          </label>
          <label className="honeypot" aria-hidden="true">
            Website
            <input name="website" tabIndex={-1} autoComplete="off" />
          </label>
          {(invalid || mutation.isError || mutation.data?.ok === false) && (
            <p role="alert" className="form-error">
              {invalid
                ? pick(
                    lang,
                    'Ism va telefon raqamini tekshiring.',
                    'Проверьте имя и телефон.',
                    'Please check your name and phone number.',
                  )
                : t.error}
            </p>
          )}
          <p className="fine-print">{t.privacy}</p>
          <button type="submit" className="button" disabled={mutation.isPending}>
            {mutation.isPending ? t.sending : t.send}
            <ArrowUpRight size={17} />
          </button>
        </form>
      )}
    </div>
  );
}

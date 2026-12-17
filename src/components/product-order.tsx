import { useState } from 'react';
import { useServerFn } from '@tanstack/react-start';
import { useMutation } from '@tanstack/react-query';
import { CheckCircle2, ArrowUpRight } from 'lucide-react';
import { orderSchema } from '@/lib/contact-schema';
import { sendContact } from '@/lib/contact.functions';
import { pick, useLanguage, words } from '@/lib/i18n';
import type { Product } from '@/lib/products';
export function ProductOrder({product}:{product:Product}) {
 const {lang}=useLanguage();const t=words[lang];const send=useServerFn(sendContact);const mutation=useMutation({mutationFn:send});const [invalid,setInvalid]=useState(false);
 return <section id="order" className="form-box product-order" aria-label={pick(lang,'Mahsulot buyurtmasi','Заказ продукта','Product order')}>
 {mutation.data?.ok?<div className="form-success" role="status"><CheckCircle2 size={45}/><h2>{t.success}</h2><button className="button outline" onClick={()=>mutation.reset()}>{pick(lang,'Yana buyurtma','Ещё заказ','Another order')}</button></div>:<form onSubmit={e=>{e.preventDefault();const f=new FormData(e.currentTarget);const result=orderSchema.safeParse({name:f.get('name'),phone:f.get('phone'),product:product.id,quantity:f.get('quantity'),address:f.get('address'),message:f.get('message'),trap:f.get('website'),language:lang});setInvalid(!result.success);if(result.success)mutation.mutate({data:result.data});}}>
 <span className="eyebrow">UNUMDOR® · {product.name[lang]}</span><h2>{pick(lang,'Vermikulit buyurtma qilish','Заказать вермикулит','Order vermiculite')}</h2>
 <label>{pick(lang,'Mahsulot','Продукт','Product')}<input value={product.name[lang]} readOnly/></label>
 <div className="form-row"><label>{t.name}<input name="name" required minLength={2} maxLength={100} autoComplete="name"/></label><label>{t.phone}<input name="phone" type="tel" required minLength={9} maxLength={20} autoComplete="tel"/></label></div>
 <label>{pick(lang,'Kerakli miqdor','Необходимое количество','Required quantity')}<input name="quantity" required maxLength={100} placeholder={pick(lang,'Miqdor va o‘lchov birligini yozing','Укажите количество и единицу измерения','Enter the amount and unit')}/></label>
 <label>{pick(lang,'Yetkazib berish manzili','Адрес доставки','Delivery address')}<textarea name="address" required minLength={5} maxLength={500} rows={2} autoComplete="street-address"/></label>
 <label>{t.message}<textarea name="message" maxLength={2000} rows={2}/></label><label className="honeypot" aria-hidden="true">Website<input name="website" tabIndex={-1} autoComplete="off"/></label>
 {(invalid||mutation.isError||mutation.data?.ok===false)&&<p className="form-error" role="alert">{invalid?pick(lang,'Ism, telefon, miqdor va manzilni tekshiring.','Проверьте имя, телефон, количество и адрес.','Check your name, phone, quantity and address.'):t.error}</p>}
 <p className="fine-print">{t.privacy}</p><button className="button" type="submit" disabled={mutation.isPending}>{mutation.isPending?t.sending:pick(lang,'Buyurtmani yuborish','Отправить заказ','Send order')}<ArrowUpRight size={17}/></button>
 </form>}
 </section>
}

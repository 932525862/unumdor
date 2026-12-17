import { createContext, useContext, useEffect, type ReactNode } from 'react';
import { useNavigate, useSearch } from '@tanstack/react-router';
import { normalizeLang } from './seo';
export type Lang = 'uz' | 'ru' | 'en';
const LanguageContext = createContext<{lang:Lang;setLang:(l:Lang)=>void}>({lang:'uz',setLang:()=>{}});
export function LanguageProvider({children}:{children:ReactNode}) {
 const search=useSearch({strict:false});
 const navigate=useNavigate();
 const lang=normalizeLang(search.lang);
 const setLang=(next:Lang)=>{void navigate({to:'.',search:(prev)=>({...prev,lang:next}),replace:true})};
 useEffect(()=>{document.documentElement.lang=lang},[lang]);
 return <LanguageContext.Provider value={{lang,setLang}}>{children}</LanguageContext.Provider>
}
export const useLanguage=()=>useContext(LanguageContext);
export function pick(lang:Lang,uz:string,ru:string,en:string){return lang==='uz'?uz:lang==='ru'?ru:en}
export const words={
 uz:{home:'Bosh sahifa',products:'Mahsulotlar',about:'Biz haqimizda',garden:'Bizning bog‘chamiz',gallery:'Galereya',delivery:'Yetkazib berish',contact:'Bog‘lanish',request:'Ariza qoldirish',all:'Barchasi',soil:'Tuproq va substratlar',minerals:'Tabiiy minerallar',organic:'Organik komponentlar',detail:'Batafsil',buy:'Uzum Market’da xarid qilish',back:'Mahsulotlarga qaytish',composition:'Tarkibi',usage:'Qo‘llanilishi',name:'Ismingiz',phone:'Telefon raqamingiz',message:'Xabaringiz',send:'Arizani yuborish',sending:'Yuborilmoqda…',success:'Arizangiz qabul qilindi. Rahmat!',error:'Ariza yuborilmadi. Qayta urinib ko‘ring.',select:'Mahsulotni tanlang',privacy:'Arizani yuborish orqali ma’lumotlaringizdan murojaatingizga javob berish uchun foydalanishga rozilik bildirasiz.'},
 ru:{home:'Главная',products:'Продукция',about:'О компании',garden:'Наш сад',gallery:'Галерея',delivery:'Доставка',contact:'Контакты',request:'Оставить заявку',all:'Все',soil:'Грунты и субстраты',minerals:'Природные минералы',organic:'Органические компоненты',detail:'Подробнее',buy:'Купить на Uzum Market',back:'Вернуться к продукции',composition:'Состав',usage:'Применение',name:'Ваше имя',phone:'Ваш телефон',message:'Ваше сообщение',send:'Отправить заявку',sending:'Отправляем…',success:'Ваша заявка принята. Спасибо!',error:'Не удалось отправить заявку. Попробуйте ещё раз.',select:'Выберите продукт',privacy:'Отправляя заявку, вы соглашаетесь на использование ваших данных для ответа на обращение.'},
 en:{home:'Home',products:'Products',about:'About us',garden:'Our garden',gallery:'Gallery',delivery:'Delivery',contact:'Contact',request:'Make an enquiry',all:'All products',soil:'Soils & substrates',minerals:'Natural minerals',organic:'Organic components',detail:'Explore',buy:'Shop on Uzum Market',back:'Back to products',composition:'Composition',usage:'Application',name:'Your name',phone:'Your phone number',message:'Your message',send:'Send enquiry',sending:'Sending…',success:'Your enquiry has been received. Thank you!',error:'Your enquiry could not be sent. Please try again.',select:'Choose a product',privacy:'By submitting, you agree to the use of your details to respond to your enquiry.'}
};

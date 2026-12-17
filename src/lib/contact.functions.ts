import { createServerFn } from '@tanstack/react-start';
import { contactSchema } from './contact-schema';
export const sendContact=createServerFn({method:'POST'}).inputValidator(contactSchema).handler(async({data})=>{
 const {supabaseAdmin}=await import('@/integrations/supabase/client.server');
 const id=crypto.randomUUID();
 const message=data.quantity&&data.address?`Miqdor: ${data.quantity}\nYetkazib berish manzili: ${data.address}\n\n${data.message}`:data.message;
 const {error}=await supabaseAdmin.from('contact_submissions').insert({id,name:data.name,phone:data.phone,product:data.product,message,language:data.language});
 if(error){console.error('Contact insert failed',error.code);return {ok:false}}
 if(!data.trap){const {notifyOwner}=await import('@lovable.dev/email-js');const result=await notifyOwner({subject:'UNUMDOR — yangi ariza',text:`Ism: ${data.name}\nTelefon: ${data.phone}\nMahsulot: ${data.product}\n\n${message}`},{apiKey:process.env['LOVABLE_API_KEY'],idempotencyKey:`unumdor-contact-${id}`});console.log('owner notification',JSON.stringify(result));}
 return {ok:true};
});

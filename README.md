# UNUMDOR

Uch tilli (o‘zbek, rus, ingliz) UNUMDOR mahsulotlar sayti. TanStack Start, React, TypeScript va Tailwind CSS asosida yaratilgan.

## Arxiv tarkibi

- 12 mahsulotli katalog va alohida mahsulot sahifalari;
- Vermikulit uchun fotosuratli qo‘llanma, bosqichlar va buyurtma shakli;
- kompaniya, galereya, yetkazib berish va aloqa sahifalari;
- uch tilli SEO sarlavhalari, tavsiflar, canonical/hreflang va tuzilmali ma’lumotlar;
- barcha sayt rasmlari `public/assets` ichida, tashqi Lovable CDN’siz ham ochiladi;
- ma’lumotlar bazasi migratsiyasi `drizzle/migrations` ichida.

## Kompyuterda ishga tushirish

Bun 1.4 yoki mos Node.js muhiti kerak.

```sh
bun install --frozen-lockfile
cp .env.example .env
bun run dev
```

Brauzerda terminal ko‘rsatgan manzilni oching (odatda `http://localhost:5173`).

Muhim: `.env` ichiga o‘zingizning backend va xarita qiymatlaringizni kiriting. Arxivda maxfiy kalitlar yo‘q. Sayt sahifalari backend’siz ochiladi, ammo buyurtma/arizalarni saqlash uchun backend migratsiyasini o‘rnatish va server kalitlarini sozlash kerak. Google xaritasi uchun brauzer kaliti kerak; kalitsiz sahifada manzil havolasi ishlayveradi. Egasiga elektron pochta xabari Lovable muhitiga bog‘liq; boshqa hostingda alohida pochta xizmatini ulash lozim.

## Tekshirish va tayyor versiya

```sh
bun run test -- --maxWorkers=2
bun run build
bun run preview
```

## Xavfsizlik

`.env`, xususiy kalitlar, `node_modules`, build natijalari va `.git` arxivga kiritilmagan. `SUPABASE_SERVICE_ROLE_KEY` faqat serverda saqlanishi shart.
# unumdor

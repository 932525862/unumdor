export const company = {
  phones: [
    {display: '+998 93 890 98 89', href: 'tel:+998938909889'},
    {display: '+998 93 572 72 96', href: 'tel:+998935727296'},
    {display: '+998 94 617 16 46', href: 'tel:+998946171646'},
  ],
  telegram: [
    {handle: '@UNUMDOR.UZ', url: 'https://t.me/UNUMDOR.UZ'},
    {handle: '@VERMICULIT.UZ', url: 'https://t.me/VERMICULIT.UZ'},
    {handle: '@PERLITE.UZ', url: 'https://t.me/PERLITE.UZ'},
    {handle: '@MULCHA_UZ', url: 'https://t.me/MULCHA_UZ'},
  ],
  mapsUrl: 'https://maps.app.goo.gl/C5vDed1qNMDsXhf78',
  location: {lat: 40.919682, lng: 69.389343},
  address: {
    uz: 'Piskent tumani, Toshkent viloyati, O‘zbekiston',
    ru: 'Пискентский район, Ташкентская область, Узбекистан',
    en: 'Piskent District, Tashkent Region, Uzbekistan',
  },
  addressNote: {
    uz: 'Xaritada ko‘rsatilgan nuqta — bizning manzilimiz. Tashrifdan oldin telefon orqali tasdiqlang.',
    ru: 'Точка на карте — наш адрес. Перед визитом подтвердите его по телефону.',
    en: 'The pin on the map is our location. Please confirm by phone before visiting.',
  },
} as const;

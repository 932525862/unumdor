import { describe, expect, it } from 'vitest';
import { languageLinks, localizedPath, normalizeLang } from '@/lib/seo';

describe('Language indexing rules', () => {
  it('gives Russian and English their own URLs', () => {
    expect(localizedPath('/products/product-0', 'ru')).toBe('/products/product-0?lang=ru');
    expect(localizedPath('/products/product-0', 'en')).toBe('/products/product-0?lang=en');
  });
  it('keeps Uzbek at the default URL', () => {
    expect(localizedPath('/products/product-0', 'uz')).toBe('/products/product-0');
    expect(normalizeLang('invalid')).toBe('uz');
  });
  it('self-references each language without pointing products to the homepage', () => {
    const links = languageLinks('/products/product-0', 'ru');
    expect(links.filter(link => link.rel === 'canonical')).toEqual([
      { rel: 'canonical', href: '/products/product-0?lang=ru' },
    ]);
    expect(links.filter(link => link.rel === 'alternate').map(link => link.href)).toEqual([
      '/products/product-0', '/products/product-0?lang=ru', '/products/product-0?lang=en', '/products/product-0',
    ]);
  });
});  
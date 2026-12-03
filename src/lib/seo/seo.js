/**
 * Поисковая разметка сайта: единые meta-теги, canonical, Open Graph
 * и структурированные данные schema.org для Google и Яндекса.
 */

export const SITE = {
  name: 'Добрый Доббль',
  game: 'Добрый Доббль «Байкал»',
  url: 'https://babrs.github.io',
  base: '/good-dobble',
  locale: 'ru_RU',
  city: 'Иркутск',
  defaultImage: 'images/dobble/baikal/hero-baikal.webp',
  telegram: 'https://t.me/babr_games',
  email: 'hello@babr.games'
};

/**
 * Собирает объект SEO для страницы.
 * @param {Object} input
 * @param {string} input.title
 * @param {string} input.description
 * @param {Array<string>} [input.keywords]
 * @param {string} [input.path] - путь без base, например /product/nefrit/
 * @param {string} [input.image] - путь к картинке без base
 * @param {'website'|'article'|'product'} [input.type]
 * @param {Array<Object>} [input.jsonLd]
 */
export function buildSeo({
  title,
  description,
  keywords = [],
  path = '/',
  image = SITE.defaultImage,
  type = 'website',
  jsonLd = []
}) {
  const base = SITE.base;
  const pagePath = path.startsWith('/') ? path : `/${path}`;
  const fullPath = pagePath === '/' ? `${base}/` : `${base}${pagePath}`;

  return {
    title,
    description,
    keywords,
    type,
    path: fullPath,
    url: `${SITE.url}${fullPath}`,
    image: `${SITE.url}${base}/${image}`,
    siteName: SITE.name,
    locale: SITE.locale,
    jsonLd
  };
}

/**
 * Хлебные крошки для JSON-LD.
 * @param {Array<{name: string, path: string}>} items
 */
export function breadcrumbLd(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: `${SITE.url}${SITE.base}${item.path}`
    }))
  };
}

/**
 * Карточка товара для расширенных сниппетов (цена, наличие, бренд).
 * @param {Object} product
 * @param {{path: string, images: Array<string>}} extra
 */
export function productLd(product, { path, images = [] }) {
  const url = `${SITE.url}${SITE.base}${path}`;

  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.lead,
    sku: product.slug,
    brand: { '@type': 'Brand', name: SITE.name },
    material: product.mineral,
    image: images.map((src) => `${SITE.url}${SITE.base}/${src}`),
    offers: {
      '@type': 'Offer',
      url,
      price: String(product.price),
      priceCurrency: 'RUB',
      availability: 'https://schema.org/InStock',
      itemCondition: 'https://schema.org/NewCondition',
      seller: { '@type': 'Organization', name: SITE.name }
    }
  };
}

/** Организация-продавец. */
export function organizationLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: SITE.name,
    url: `${SITE.url}${SITE.base}/`,
    email: SITE.email,
    sameAs: [SITE.telegram],
    address: {
      '@type': 'PostalAddress',
      addressLocality: SITE.city,
      addressCountry: 'RU'
    }
  };
}

/**
 * Каталог товаров на главной.
 * @param {Array<{name: string, path: string}>} products
 */
export function itemListLd(products) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: `Каталог ${SITE.game}`,
    itemListElement: products.map((product, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: product.name,
      url: `${SITE.url}${SITE.base}${product.path}`
    }))
  };
}

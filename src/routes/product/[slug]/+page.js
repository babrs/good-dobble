import { error } from '@sveltejs/kit';
import baikalProducts, { getBaikalProduct } from '$lib/content/baikalProducts/index.js';
import { buildSeo, breadcrumbLd, productLd } from '$lib/seo/seo.js';

export const prerender = true;

/** Список страниц товаров для пререндера: /product/<slug>/. */
export function entries() {
	return baikalProducts.map((product) => ({ slug: product.slug }));
}

/**
 * Метод страницы товара: сам выпуск, соседние выпуски и поисковая разметка
 * (meta-теги, canonical, Open Graph, schema.org Product и BreadcrumbList).
 */
export function load({ params }) {
	const product = getBaikalProduct(params.slug);

	if (!product) {
		error(404, 'Такого выпуска нет');
	}

	const related = baikalProducts.filter((item) => item.slug !== product.slug).slice(0, 3);

	const seo = buildSeo({
		title: `${product.name} — купить за ${product.price} ₽ | Добрый Доббль`,
		description: `${product.lead} Цена ${product.price} ₽, ручная сборка в Иркутске, доставка по России.`,
		keywords: [...product.keywords, `купить ${product.shortName.toLowerCase()}`, 'добрый доббль байкал цена'],
		path: `/product/${product.slug}/`,
		image: product.cover,
		type: 'product',
		jsonLd: [
			productLd(product, {
				path: `/product/${product.slug}/`,
				images: product.gallery.map((image) => image.src)
			}),
			breadcrumbLd([
				{ name: 'Каталог', path: '/' },
				{ name: product.shortName, path: `/product/${product.slug}/` }
			])
		]
	});

	return { product, related, seo, mobileHero: true };
}

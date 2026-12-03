
import baikalProducts from '$lib/content/baikalProducts/index.js';
import { buildSeo, itemListLd, organizationLd, breadcrumbLd } from '$lib/seo/seo.js';

export const prerender = true;

/**
 * Метод страницы главной: отдаёт товары каталога и SEO-разметку.
 * Данные одинаковы для серверной и клиентской сборки (adapter-static),
 * поэтому страница полностью пререндерится с готовыми meta-тегами.
 */
export function load() {
	// Пути к изображениям остаются относительными: base-префикс добавляют компоненты,
	// поэтому один и тот же объект товара годится и для карточки, и для модального окна.
	const products = baikalProducts;

	const seo = buildSeo({
		title: 'Добрый Доббль «Байкал» — настольная игра с байкальскими минералами | Добрый Доббль',
		description:
			'Каталог «Доброго Доббля «Байкал»»: четыре выпуска с настоящими минералами в эпоксидной смоле — гранатовый песок, байкальский лазурит, нефрит и чароит. 57 символов Байкала, 2–8 игроков, от 2500 ₽. Ручная сборка в Иркутске.',
		keywords: [
			'добрый доббль байкал',
			'настольная игра байкал',
			'игра с минералами',
			'гранатовый песок',
			'байкальский лазурит',
			'нефрит',
			'чароит',
			'настольные игры Иркутск',
			'игра в подарок',
			'доббль купить'
		],
		path: '/',
		image: 'images/dobble/baikal/hero-baikal.webp',
		type: 'website',
		jsonLd: [
			organizationLd(),
			itemListLd(products.map((product) => ({ name: product.name, path: `/product/${product.slug}/` }))),
			breadcrumbLd([{ name: 'Каталог', path: '/' }])
		]
	});

	// Главная начинается с hero-блока с фоновым изображением: он сам даёт тёмную
	// подложку под прозрачный хедер, поэтому отдельная плашка в layout не нужна.
	return { products, seo, hasHero: true };
}

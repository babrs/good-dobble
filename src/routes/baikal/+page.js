import { base } from '$app/paths';
import dobbleBaikal from '$lib/content/dobbleBaikal/index.js';
import { buildSeo, breadcrumbLd } from '$lib/seo/seo.js';

export const prerender = true;

export function load() {
	const seo = buildSeo({
		title: 'Символы игры Добрый Доббль «Байкал» — 57 карточек | Добрый Доббль',
		description: 'Все 57 символов настольной игры Добрый Доббль «Байкал»: нерпа, омуль, голомянка, шаман-камень и другие обитатели озера. Посмотрите каждую карточку.',
		keywords: ['символы добрый доббль байкал', 'карточки доббль байкал', 'доббль байкал символы'],
		path: '/baikal/',
		jsonLd: [breadcrumbLd([{ name: 'Каталог', path: '/' }, { name: 'Символы', path: '/baikal/' }])]
	});

	return {
		seo,
		game: {
			...dobbleBaikal,
			heroImage: `${base}${dobbleBaikal.heroImage}`,
			symbols: dobbleBaikal.symbols.map((symbol) => ({ ...symbol, image: `${base}${symbol.image}` }))
		}
	};
}

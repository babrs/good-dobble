import { base } from '$app/paths';
import dobbleBaikalRules from '$lib/content/dobbleBaikalRules/index.js';
import { buildSeo, breadcrumbLd } from '$lib/seo/seo.js';

export const prerender = true;

export function load() {
	const seo = buildSeo({
		title: 'Правила игры Добрый Доббль «Байкал» — как играть | Добрый Доббль',
		description: 'Правила настольной игры Добрый Доббль «Байкал»: как найти общий символ, кто побеждает и как играть в четыре мини-игры. Коротко и понятно.',
		keywords: ['правила добрый доббль байкал', 'как играть в доббль байкал', 'правила настольной игры байкал'],
		path: '/baikal/rules/',
		jsonLd: [breadcrumbLd([{ name: 'Каталог', path: '/' }, { name: 'Правила', path: '/baikal/rules/' }])]
	});

	return {
		seo,
		rules: {
			...dobbleBaikalRules,
			heroImage: `${base}${dobbleBaikalRules.heroImage}`
		}
	};
}

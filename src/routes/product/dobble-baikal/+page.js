import { base } from '$app/paths';
import goodDobbleCatalog from '$lib/content/goodDobbleCatalog/index.js';
import dobbleBaikal from '$lib/content/dobbleBaikal/index.js';

export const prerender = true;

export function load() {
	return {
		product: {
			...goodDobbleCatalog,
			heroImage: `${base}${dobbleBaikal.heroImage}`,
			mosaic: Array.from(
				{ length: 9 },
				(_, index) => `${base}/images/dobble/baikal/symbols/${index + 1}.webp`
			),
			symbols: dobbleBaikal.symbols.slice(0, 8).map((symbol) => ({
				...symbol,
				image: `${base}${symbol.image}`
			})),
			heroHref: `${base}/${goodDobbleCatalog.links.symbols}`,
			rulesHref: `${base}/${goodDobbleCatalog.links.rules}`
		}
	};
}

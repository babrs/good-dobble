<script>
	import { base } from '$app/paths';
	import { page } from '$app/state';
	import { SiteHero, ProductCard, ProductPreviewModal } from '$lib/components';
	import { buildSiteNav, markActive } from '$lib/content/siteNav/index.js';

	let { data } = $props();

	const products = $derived(data.products);
	const items = $derived(markActive(buildSiteNav(base), page.url.pathname, base));

	/** @type {number|null} */
	let preview = $state(null);
	const activeProduct = $derived(preview === null ? null : products[preview]);

	/** @param {number} index */
	function open(index) {
		preview = index;
	}

	function close() {
		preview = null;
	}
</script>

<SiteHero
	backgroundImage="{base}/images/dobble/baikal/hero-baikal.webp"
	titleImage="{base}/images/dobble/baikal/title-baikal.webp"
	titleAlt="Добрый Доббль «Байкал» — настольная игра с минералами Байкала"
	title="Добрый Доббль «Байкал»"
	subtitle="Добрый Доббль"
	tagline="Соберите компанию — и найдите общий символ. Правила объясняются за минуту."
	action={{ href: '#catalog', label: 'Выбрать выпуск' }}
	{items}
/>

<div class="storefront">
	<section id="catalog" class="container section" aria-labelledby="catalog-title">
		<div class="section__header">
			<h2 class="section__title" id="catalog-title">Каталог</h2>
			<p class="section__subtitle">
				Каждая баночка уникальна — сделана вручную и с душой. Двух одинаковых не бывает.
			</p>
		</div>

		<div class="product-grid">
			{#each products as product, index (product.slug)}
				<ProductCard {product} onopen={() => open(index)} />
			{/each}
		</div>
	</section>
</div>

{#if activeProduct}
	<ProductPreviewModal product={activeProduct} onclose={close} />
{/if}

<style>
	.storefront {
		padding-bottom: var(--space-2xl);
	}

	.section {
		display: grid;
		gap: var(--space-lg);
		padding-block: var(--space-xl) var(--space-2xl);
	}

	.section__header {
		display: grid;
		gap: var(--space-xs);
		text-align: center;
	}

	.section__title {
		margin: 0;
		font-family: var(--font-display);
		font-size: var(--font-size-xl);
		font-weight: var(--font-weight-black);
	}

	.section__subtitle {
		margin: 0;
		color: var(--color-text-muted);
		font-size: var(--font-size-sm);
		line-height: 1.6;
	}

	.section__subtitle {
		max-width: 62ch;
		margin-inline: auto;
		text-wrap: pretty;
	}

	.product-grid {
		display: grid;
		grid-template-columns: repeat(4, minmax(0, 1fr));
		gap: var(--space-lg);
		align-items: stretch;
	}

	@media (max-width: 1100px) {
		.product-grid {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}
	}

	@media (max-width: 640px) {
		.product-grid {
			grid-template-columns: minmax(0, 1fr);
		}
	}
</style>

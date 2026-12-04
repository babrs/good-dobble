<script>
	import { base } from '$app/paths';
	import { page } from '$app/state';
	import { SiteHero, ProductCard, Carousel, GameStory, BoxContents } from '$lib/components';
	import { buildSiteNav, markActive } from '$lib/content/siteNav/index.js';

	let { data } = $props();

	const products = $derived(data.products);
	const items = $derived(markActive(buildSiteNav(base), page.url.pathname, base));
</script>

<SiteHero
	backgroundImage="{base}/images/dobble/baikal/hero-baikal.webp"
	titleImage="{base}/images/dobble/baikal/title-baikal.webp"
	titleAlt="Добрый Доббль «Байкал» — настольная игра с минералами Байкала"
	title="Добрый Доббль «Байкал»"
	subtitle="Добрый Доббль"
	tagline="Выберите свою уникальную баночку: четыре выпуска с минералами Байкала — двух одинаковых не бывает."
	action={{ href: '#catalog', label: 'Выбрать баночку' }}
	{items}
/>

<GameStory />
<BoxContents />

<div class="storefront">
	<section id="catalog" class="container section" aria-labelledby="catalog-title">
		<div class="section__header">
			<h2 class="section__title" id="catalog-title">Каталог</h2>
			<p class="section__subtitle">
				Четыре выпуска — четыре минерала Байкала: гранатовый песок, лазурит, нефрит и чароит. Крышку
				собираем вручную.
			</p>
		</div>

		<Carousel
			items={products}
			label="Каталог выпусков"
			layout="responsive"
			columns={4}
			columnsTablet={2}
			slideWidth="min(72vw, 18rem)"
			gap="var(--space-lg)"
		>
			{#snippet slide(product)}
				<ProductCard {product} />
			{/snippet}
		</Carousel>
	</section>
</div>

<style>
	:global(html) {
		scroll-behavior: smooth;
	}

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
		justify-items: start;
		text-align: left;
	}

	.section__title {
		margin: 0;
		font-family: var(--font-display);
		font-size: var(--font-size-xl);
		font-weight: var(--font-weight-black);
	}

	.section__subtitle {
		margin: 0;
		max-width: 62ch;
		color: var(--color-text-muted);
		font-size: var(--font-size-sm);
		line-height: 1.6;
		text-wrap: pretty;
	}
</style>

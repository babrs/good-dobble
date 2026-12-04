<script>
	import { base } from '$app/paths';
	import { page } from '$app/state';
	import { pullDirection } from 'babrs-ui';
	import { SiteHero, ProductCard } from '$lib/components';
	import { buildSiteNav, markActive } from '$lib/content/siteNav/index.js';

	let { data } = $props();

	const products = $derived(data.products);
	const items = $derived(markActive(buildSiteNav(base), page.url.pathname, base));

	/** @type {HTMLDivElement | undefined} */
	let track = $state();

	/** Шаг прокрутки: ширина карточки плюс зазор между ними. */
	function step() {
		if (!track) return 0;
		const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
		const card = track.querySelector('.product-grid__slide');
		const width = card?.getBoundingClientRect().width ?? 0;
		return width + gap;
	}

	/** @param {number} direction */
	function scrollByCards(direction) {
		if (!track) return;
		track.scrollBy({ left: step() * direction, behavior: 'smooth' });
	}

	/**
	 * Свайп по каталогу на узких экранах: тот же аттач, что листает галерею в модалке символа.
	 * На тач-устройствах работает нативный скролл со снапом — жест не перехватываем.
	 *
	 * @param {{ direction: string, input: string }} detail
	 */
	function handleSwipe({ direction, input }) {
		if (input === 'touch') return;
		if (direction === 'left') scrollByCards(1);
		if (direction === 'right') scrollByCards(-1);
	}

	/** @param {KeyboardEvent} event */
	function onKeydown(event) {
		if (event.key === 'ArrowRight') {
			event.preventDefault();
			scrollByCards(1);
		}
		if (event.key === 'ArrowLeft') {
			event.preventDefault();
			scrollByCards(-1);
		}
	}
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

<div class="storefront">
	<section id="catalog" class="container section" aria-labelledby="catalog-title">
		<div class="section__header">
			<h2 class="section__title" id="catalog-title">Каталог</h2>
			<p class="section__subtitle">
				Четыре выпуска — четыре минерала Байкала: гранатовый песок, лазурит, нефрит и чароит. Крышку собираем вручную.
			</p>
		</div>

		<div
			class="product-grid"
			bind:this={track}
			role="group"
			aria-label="Каталог выпусков"
			tabindex="0"
			onkeydown={onKeydown}
			{@attach pullDirection({
				onswipe: handleSwipe,
				ignore: 'a, button, input, textarea, select',
				preventScroll: false,
				touchAction: false
			})}
		>
			{#each products as product (product.slug)}
				<div class="product-grid__slide">
					<ProductCard {product} />
				</div>
			{/each}
		</div>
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

	.product-grid {
		display: grid;
		grid-template-columns: repeat(4, minmax(0, 1fr));
		gap: var(--space-lg);
		align-items: stretch;
	}

	.product-grid__slide {
		display: flex;
		min-width: 0;
	}

	.product-grid__slide > :global(.product-card) {
		width: 100%;
	}

	.product-grid:focus-visible {
		outline: 2px solid var(--color-primary);
		outline-offset: 6px;
		border-radius: var(--radius-card);
	}

	@media (max-width: 1100px) and (min-width: 641px) {
		.product-grid {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}
	}

	/* Узкие экраны: карточки листаются слайдером со свайпом и снапом. */
	@media (max-width: 640px) {
		.product-grid {
			display: flex;
			grid-template-columns: none;
			gap: var(--space-md);
			overflow-x: auto;
			overscroll-behavior-x: contain;
			scroll-snap-type: x mandatory;
			scroll-padding-inline: 0;
			scrollbar-width: none;
			/* Сдвигаем стартовую точку к краю контейнера, чтобы первая карточка не «прыгала». */
			scroll-behavior: smooth;
			padding-bottom: 0.25rem;
		}

		.product-grid::-webkit-scrollbar {
			display: none;
		}

		.product-grid__slide {
			flex: 0 0 min(78%, 20rem);
			scroll-snap-align: start;
		}
	}
</style>

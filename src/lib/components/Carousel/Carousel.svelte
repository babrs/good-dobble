<script>
	import { centerSnapAttach, scrollCarousel } from '$lib/carousel/carousel.js';
	import '$lib/carousel/carousel.css';

	/**
	 * Универсальная лента карточек: одна и та же механика на главной
	 * и на страницах товаров.
	 *
	 * `layout: 'center'` — карусель всегда: карточка в центре, соседние выглядывают.
	 * `layout: 'responsive'` — сетка на широких экранах, карусель на узких.
	 *
	 * @typedef {Object} Props
	 * @property {Array<any>} items - Данные карточек
	 * @property {import('svelte').Snippet<[any, number]>} slide - Разметка одной карточки
	 * @property {string} [label] - Название ленты для скринридеров
	 * @property {'center' | 'responsive'} [layout]
	 * @property {number} [columns] - Колонок сетки в режиме `responsive`
	 * @property {number} [columnsTablet]
	 * @property {string} [slideWidth] - CSS-ширина карточки в режиме карусели
	 * @property {string} [gap] - CSS-зазор между карточками
	 * @property {boolean} [arrows] - Показывать стрелки на широких экранах
	 */

	/** @type {Props} */
	let {
		items = [],
		slide,
		label = 'Карусель',
		layout = 'center',
		columns = 4,
		columnsTablet = 2,
		slideWidth = '',
		gap = '',
		arrows = true
	} = $props();

	/** @type {HTMLDivElement | undefined} */
	let track = $state();

	let current = $state(0);

	/* Стабильный объект опций: attachment не должен пересоздаваться на каждый рендер. */
	const snap = { onactive: (/** @type {number} */ index) => (current = index) };

	/** @param {number} direction */
	function move(direction) {
		if (track) scrollCarousel(track, direction);
	}
</script>

<div
	class="carousel"
	class:carousel_responsive={layout === 'responsive'}
	class:carousel_static-arrows={!arrows}
	style:--carousel-columns={columns}
	style:--carousel-columns-tablet={columnsTablet}
>
	{#if arrows}
		<button
			class="carousel__nav carousel__nav_prev"
			type="button"
			aria-label="Предыдущие карточки"
			disabled={current === 0}
			onclick={() => move(-1)}
		>
			<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
				<path
					d="M15 5 8 12l7 7"
					fill="none"
					stroke="currentColor"
					stroke-width="2"
					stroke-linecap="round"
					stroke-linejoin="round"
				/>
			</svg>
		</button>
	{/if}

	<div
		class="carousel__track"
		bind:this={track}
		role="group"
		aria-label={label}
		tabindex="0"
		style:--slide-width={slideWidth || null}
		style:--slide-gap={gap || null}
		{@attach centerSnapAttach(snap)}
	>
		{#each items as item, index (item.slug ?? index)}
			<div class="carousel__slide" class:carousel__slide_active={index === current}>
				{@render slide(item, index)}
			</div>
		{/each}
	</div>

	{#if arrows}
		<button
			class="carousel__nav carousel__nav_next"
			type="button"
			aria-label="Следующие карточки"
			disabled={current >= items.length - 1}
			onclick={() => move(1)}
		>
			<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
				<path
					d="M9 5l7 7-7 7"
					fill="none"
					stroke="currentColor"
					stroke-width="2"
					stroke-linecap="round"
					stroke-linejoin="round"
				/>
			</svg>
		</button>
	{/if}
</div>

<style>
	@media (min-width: 768px) {
		.carousel__nav {
			display: grid;
		}
	}

	/* ---- Режим «сетка на широких экранах» ---- */
	@media (min-width: 641px) {
		.carousel_responsive .carousel__track {
			display: grid;
			grid-template-columns: repeat(var(--carousel-columns, 4), minmax(0, 1fr));
			gap: var(--slide-gap, var(--space-lg));
			overflow: visible;
			padding-inline: 0;
			padding-block: 0;
			scroll-snap-type: none;
		}

		.carousel_responsive .carousel__slide {
			flex: none;
			opacity: 1;
			transform: none;
			scroll-snap-align: none;
			will-change: auto;
		}

		.carousel_responsive.carousel_static-arrows .carousel__nav,
		.carousel_responsive .carousel__nav {
			display: none;
		}
	}

	@media (min-width: 641px) and (max-width: 1100px) {
		.carousel_responsive .carousel__track {
			grid-template-columns: repeat(var(--carousel-columns-tablet, 2), minmax(0, 1fr));
		}
	}
</style>

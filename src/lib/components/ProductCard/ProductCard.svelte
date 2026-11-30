<script>
	import { base } from '$app/paths';
	import { formatPrice, productBadges } from '$lib/content/baikalProducts/index.js';

	/**
	 * Карточка товара в каталоге на главной.
	 * Клик по карточке открывает модальное окно предпросмотра (onopen),
	 * а ссылка на страницу товара остаётся настоящей — для поиска и без JS.
	 *
	 * @typedef {Object} Props
	 * @property {Object} product
	 * @property {() => void} onopen
	 */

	/** @type {Props} */
	let { product, onopen } = $props();

	const href = $derived(`${base}/product/${product.slug}/`);
	const price = $derived(formatPrice(product));
	const badgeText = $derived(product.badge ? productBadges[product.badge] : '');

	/** @param {string} label */
	const specValue = (label) => product.specs.find((spec) => spec.label === label)?.value ?? '';

	/** Короткая строка характеристик: игроки и длительность партии. */
	const meta = $derived(
		[
			specValue('Игроков') && `${specValue('Игроков')} игроков`,
			specValue('Партия')
		]
			.filter(Boolean)
			.join(' · ')
	);

	/** @param {MouseEvent} event */
	function openFrom(event) {
		// Ссылка остаётся рабочей: модальное окно перехватывает только обычный клик.
		if (event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return;
		event.preventDefault();
		onopen();
	}
</script>

<article class="product-card" style:--card-accent={product.accent}>
	<a
		class="product-card__media"
		href={href}
		onclick={openFrom}
		aria-label="Быстрый просмотр: {product.shortName}"
	>
		<img
			class="product-card__image"
			src="{base}/{product.cover}"
			alt={product.gallery[0].alt}
			loading="lazy"
			decoding="async"
			width="800"
			height="1200"
		/>
		{#if badgeText}
			<span class="product-card__badge">{badgeText}</span>
		{/if}
	</a>

	<div class="product-card__body">
		<p class="product-card__mineral">{product.mineral}</p>
		<h3 class="product-card__title">
			<a class="product-card__title-link" href={href} onclick={openFrom}>{product.shortName}</a>
		</h3>
		<p class="product-card__desc">{product.description}</p>
		{#if meta}
			<p class="product-card__meta">{meta}</p>
		{/if}
	</div>

	<div class="product-card__footer">
		<span class="product-card__price">{price}</span>
		<button class="button button_primary button_sm" type="button" onclick={onopen}>
			Подробнее
		</button>
	</div>
</article>

<style>
	.product-card {
		display: flex;
		flex-direction: column;
		overflow: hidden;
		border: 1px solid var(--color-border);
		border-radius: var(--radius-card);
		background: var(--color-surface);
		box-shadow: var(--shadow-sm);
		transition:
			transform var(--duration-normal),
			box-shadow var(--duration-normal),
			border-color var(--duration-normal);
	}

	.product-card:hover,
	.product-card:focus-within {
		transform: translateY(-3px);
		border-color: color-mix(in srgb, var(--color-primary) 28%, var(--color-border));
		box-shadow: var(--shadow-md);
	}

	/* ---- Фото ---- */
	.product-card__media {
		position: relative;
		display: block;
		overflow: hidden;
		/* Вертикальный кадр 2:3 — единый формат всех фотографий выпусков. */
		aspect-ratio: 2 / 3;
		background: var(--color-bg-alt);
		text-decoration: none;
	}

	.product-card__image {
		display: block;
		width: 100%;
		height: 100%;
		object-fit: cover;
		transition: transform var(--duration-slow, 320ms);
	}

	.product-card:hover .product-card__image {
		transform: scale(1.04);
	}

	.product-card__badge {
		position: absolute;
		top: 0.6rem;
		left: 0.6rem;
		padding: 0.25rem 0.55rem;
		border-radius: var(--radius-sm, 0.35rem);
		background: rgb(255 255 255 / 0.92);
		color: var(--color-primary-strong);
		font-size: 0.6875rem;
		font-weight: var(--font-weight-bold);
		letter-spacing: 0.06em;
		line-height: 1.2;
		text-transform: uppercase;
		backdrop-filter: blur(4px);
	}

	/* ---- Текст ---- */
	.product-card__body {
		display: flex;
		flex-direction: column;
		gap: 0.4rem;
		padding: var(--space-sm) var(--space-md) 0;
		flex: 1 1 auto;
	}

	.product-card__mineral {
		margin: 0;
		color: var(--card-accent, var(--color-primary));
		font-size: 0.6875rem;
		font-weight: var(--font-weight-bold);
		letter-spacing: 0.09em;
		line-height: 1.3;
		text-transform: uppercase;
	}

	.product-card__title {
		margin: 0;
		font-family: var(--font-display);
		font-size: var(--font-size-md);
		font-weight: var(--font-weight-bold);
		line-height: 1.2;
		text-wrap: balance;
	}

	.product-card__title-link {
		color: inherit;
		text-decoration: none;
	}

	.product-card__title-link:hover {
		color: var(--color-primary);
	}

	.product-card__desc {
		margin: 0;
		color: var(--color-text-muted);
		font-size: var(--font-size-sm);
		line-height: 1.5;
		display: -webkit-box;
		-webkit-line-clamp: 4;
		line-clamp: 4;
		-webkit-box-orient: vertical;
		overflow: hidden;
	}

	.product-card__meta {
		margin-top: auto;
		padding-top: var(--space-xs);
		color: var(--color-text-muted);
		font-size: var(--font-size-2xs);
		letter-spacing: 0.01em;
	}

	/* ---- Цена и кнопка ---- */
	.product-card__footer {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: var(--space-sm);
		padding: var(--space-sm) var(--space-md) var(--space-md);
	}

	.product-card__price {
		font-family: var(--font-display);
		font-size: var(--font-size-lg);
		font-weight: var(--font-weight-black);
		line-height: 1;
		white-space: nowrap;
	}
</style>

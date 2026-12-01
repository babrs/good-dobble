<script>
	import { base } from '$app/paths';
	import { formatPrice, productBadges } from '$lib/content/baikalProducts/index.js';

	/**
	 * Карточка товара в каталоге на главной.
	 * Вся карточка — одна ссылка на страницу выпуска: модального окна больше нет,
	 * товар открывается только на собственной странице.
	 *
	 * @typedef {Object} Props
	 * @property {Object} product
	 * @property {string} [headingLevel] - Не используется, оставлено для совместимости
	 */

	/** @type {Props} */
	let { product } = $props();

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
</script>

<a class="product-card" href={href} style:--card-accent={product.accent}>
	<span class="product-card__media">
		<img
			class="product-card__image"
			src="{base}/{product.cover}"
			alt={product.gallery[0].alt}
			loading="lazy"
			decoding="async"
			width="900"
			height="1200"
		/>
		{#if badgeText}
			<span class="product-card__badge">{badgeText}</span>
		{/if}
	</span>

	<span class="product-card__body">
		<span class="product-card__mineral">{product.mineral}</span>
		<span class="product-card__title">{product.shortName}</span>
		<span class="product-card__desc">{product.description}</span>
		{#if meta}
			<span class="product-card__meta">{meta}</span>
		{/if}
	</span>

	<span class="product-card__footer">
		<span class="product-card__price">{price}</span>
		<span class="product-card__more">Подробнее →</span>
	</span>
</a>

<style>
	.product-card {
		display: flex;
		flex-direction: column;
		overflow: hidden;
		border: 1px solid var(--color-border);
		border-radius: var(--radius-card);
		background: var(--color-surface);
		box-shadow: var(--shadow-sm);
		color: inherit;
		text-decoration: none;
		transition:
			transform var(--duration-base, 240ms),
			box-shadow var(--duration-base, 240ms),
			border-color var(--duration-base, 240ms);
	}

	.product-card:hover,
	.product-card:focus-visible {
		transform: translateY(-3px);
		border-color: color-mix(in srgb, var(--color-primary) 28%, var(--color-border));
		box-shadow: var(--shadow-md);
	}

	.product-card:focus-visible {
		outline: 2px solid var(--color-primary);
		outline-offset: 3px;
	}

	/* ---- Фото ---- */
	.product-card__media {
		position: relative;
		display: block;
		overflow: hidden;
		/* Вертикальный кадр 3:4 — единый формат всех фотографий выпусков. */
		aspect-ratio: 3 / 4;
		background: var(--color-bg-alt);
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
		color: var(--card-accent, var(--color-primary));
		font-size: 0.6875rem;
		font-weight: var(--font-weight-bold);
		letter-spacing: 0.09em;
		line-height: 1.3;
		text-transform: uppercase;
	}

	.product-card__title {
		font-family: var(--font-display);
		font-size: var(--font-size-md);
		font-weight: var(--font-weight-bold);
		line-height: 1.2;
		text-wrap: balance;
	}

	.product-card:hover .product-card__title {
		color: var(--color-primary);
	}

	.product-card__desc {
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

	/* ---- Цена и переход ---- */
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

	.product-card__more {
		color: var(--color-primary);
		font-size: var(--font-size-sm);
		font-weight: var(--font-weight-bold);
		white-space: nowrap;
	}

	.product-card:hover .product-card__more {
		text-decoration: underline;
	}
</style>

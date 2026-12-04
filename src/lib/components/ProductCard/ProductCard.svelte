<script>
	import { base } from '$app/paths';
	import { formatPrice, productBadges } from '$lib/content/baikalProducts/index.js';
	import { contacts } from '$lib/content/index.js';

	/**
	 * Карточка товара в каталоге на главной.
	 *
	 * @typedef {Object} Props
	 * @property {Object} product
	 * @property {string} [headingLevel]
	 */

	/** @type {Props} */
	let { product } = $props();

	const href = $derived(`${base}/product/${product.slug}/`);
	const price = $derived(formatPrice(product));
	const badgeText = $derived(product.badge ? productBadges[product.badge] : '');

	const telegram = $derived(contacts.links.find((link) => link.label === 'Telegram'));
	const orderText = $derived(
		`Здравствуйте! Хочу заказать баночку «${product.name}» (${price}).`
	);
	const telegramOrder = $derived(telegram ? `${telegram.href}?text=${encodeURIComponent(orderText)}` : '#');
</script>

<div class="product-card" style:--card-accent={product.accent}>
	<a class="product-card__media-link" href={href} aria-label={product.name}>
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
	</a>

	<div class="product-card__body">
		<a class="product-card__title-link" href={href}>
			<span class="product-card__mineral">{product.mineral}</span>
			<span class="product-card__title">{product.shortName}</span>
		</a>
		<p class="product-card__desc">{product.description}</p>
	</div>

	<div class="product-card__footer">
		<span class="product-card__price">{price}</span>
		<a class="button button_primary product-card__btn" href={telegramOrder} target="_blank" rel="noopener noreferrer">
			Хочу эту!
		</a>
	</div>
</div>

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
		transition:
			transform var(--duration-base, 240ms),
			box-shadow var(--duration-base, 240ms),
			border-color var(--duration-base, 240ms);
	}

	.product-card:hover {
		transform: translateY(-3px);
		border-color: color-mix(in srgb, var(--color-primary) 28%, var(--color-border));
		box-shadow: var(--shadow-md);
	}

	/* ---- Фото ---- */
	.product-card__media-link {
		display: block;
		text-decoration: none;
	}

	.product-card__media {
		position: relative;
		display: block;
		overflow: hidden;
		aspect-ratio: 3 / 4;
		background: #fcfcfc;
		padding: 1rem;
		display: flex;
		align-items: center;
		justify-content: center;
	}

	.product-card__image {
		display: block;
		max-width: 100%;
		max-height: 100%;
		object-fit: contain;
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
		background: rgb(255 255 255 / 0.95);
		color: var(--color-primary-strong);
		font-size: 0.6875rem;
		font-weight: var(--font-weight-bold);
		letter-spacing: 0.06em;
		line-height: 1.2;
		text-transform: uppercase;
		box-shadow: 0 1px 3px rgba(0,0,0,0.08);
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

	.product-card__title-link {
		text-decoration: none;
		color: inherit;
		display: grid;
		gap: 0.2rem;
	}

	.product-card__title-link:hover .product-card__title {
		color: var(--color-primary);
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

	/* ---- Цена и кнопка ---- */
	.product-card__footer {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: var(--space-sm);
		padding: var(--space-sm) var(--space-md) var(--space-md);
		margin-top: auto;
	}

	.product-card__price {
		font-family: var(--font-display);
		font-size: var(--font-size-lg);
		font-weight: var(--font-weight-black);
		line-height: 1;
		white-space: nowrap;
	}

	.product-card__btn {
		font-size: var(--font-size-xs);
		padding: 0.5rem 1rem;
		white-space: nowrap;
	}
</style>

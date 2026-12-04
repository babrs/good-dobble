<script>
	import { base } from '$app/paths';
	import { formatPrice } from '$lib/content/baikalProducts/index.js';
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

	const telegram = $derived(contacts.links.find((link) => link.label === 'Telegram'));
	const orderText = $derived(
		`Здравствуйте! Хочу заказать баночку «${product.name}» (${price}).`
	);
	const telegramOrder = $derived(telegram ? `${telegram.href}?text=${encodeURIComponent(orderText)}` : '#');
	const imageAlt = $derived(product.gallery[0]?.alt ?? product.name);
</script>

<div class="product-card" style:--card-accent={product.accent}>
	<a class="product-card__media-link" href={href} aria-label={product.name}>
		<span class="product-card__media">
			<img
				class="product-card__image"
				src="{base}/{product.cover}"
				alt={imageAlt}
				loading="lazy"
				decoding="async"
				width="1200"
				height="1200"
			/>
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

	/* ---- Фото: от края до края, без зазоров ---- */
	.product-card__media-link {
		display: block;
		text-decoration: none;
		/* Убираем скругление у верхних углов картинки — карточка сама обрезает её. */
		border-radius: var(--radius-card) var(--radius-card) 0 0;
		overflow: hidden;
	}

	.product-card__media {
		position: relative;
		display: block;
		line-height: 0;
		aspect-ratio: 1 / 1;
		background: #f4f2ee;
	}

	.product-card__image {
		display: block;
		width: 100%;
		height: 100%;
		object-fit: cover;
		object-position: center;
		transition: transform var(--duration-slow, 320ms);
	}

	.product-card:hover .product-card__image {
		transform: scale(1.04);
	}

	/* ---- Текст ---- */
	.product-card__body {
		display: flex;
		flex-direction: column;
		gap: 0.4rem;
		padding: var(--space-md) var(--space-md) 0;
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

	/* ---- Кнопка ---- */
	.product-card__footer {
		display: flex;
		align-items: center;
		padding: var(--space-md);
		margin-top: auto;
	}

	.product-card__btn {
		flex: 1 1 auto;
		justify-content: center;
		font-size: var(--font-size-sm);
		padding: 0.6rem 1rem;
		text-align: center;
	}
</style>

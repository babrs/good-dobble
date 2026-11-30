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

	/** @param {MouseEvent} event */
	function openFrom(event) {
		// Ссылка остаётся рабочей: модальное окно перехватывает только обычный клик.
		if (event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return;
		event.preventDefault();
		onopen();
	}
</script>

<article class="product-card" style:--card-accent={product.accent}>
	<a class="product-card__media" href={href} onclick={openFrom} aria-label="Быстрый просмотр: {product.shortName}">
		<img
			class="product-card__image"
			src="{base}/{product.cover}"
			alt={product.gallery[0].alt}
			loading="lazy"
			decoding="async"
			width="560"
			height="560"
		/>
		{#if badgeText}
			<span class="product-card__badge">{badgeText}</span>
		{/if}
		<span class="product-card__zoom">Быстрый просмотр</span>
	</a>

	<div class="product-card__content">
		<p class="product-card__mineral">{product.mineral}</p>
		<h3 class="product-card__title">
			<a class="product-card__title-link" href={href} onclick={openFrom}>
				{product.name}
			</a>
		</h3>
		<p class="product-card__desc">{product.description}</p>

		<ul class="product-card__tags">
			{#each product.specs.slice(0, 2) as spec (spec.label)}
				<li class="product-card__tag">{spec.label}: {spec.value}</li>
			{/each}
		</ul>

		<div class="product-card__footer">
			<span class="product-card__price">{price}</span>
			<button class="button button_primary button_sm" type="button" onclick={onopen}>
				Подробнее
			</button>
		</div>
	</div>
</article>

<style>
	.product-card {
		display: flex;
		flex-direction: column;
		overflow: hidden;
		border: 1px solid var(--color-border);
		border-radius: var(--radius-xl);
		background: var(--color-surface);
		box-shadow: var(--shadow-sm);
		transition:
			transform var(--duration-normal),
			box-shadow var(--duration-normal);
	}

	.product-card:hover,
	.product-card:focus-within {
		transform: translateY(-4px);
		box-shadow: var(--shadow-md);
	}

	.product-card__media {
		position: relative;
		display: block;
		overflow: hidden;
		aspect-ratio: 1 / 1;
		background: var(--color-bg-alt);
		border-bottom: 1px solid var(--color-border);
		text-decoration: none;
	}

	.product-card__image {
		width: 100%;
		height: 100%;
		object-fit: cover;
		transition: transform var(--duration-slow, 320ms);
	}

	.product-card:hover .product-card__image {
		transform: scale(1.05);
	}

	.product-card__badge {
		position: absolute;
		top: var(--space-sm);
		left: var(--space-sm);
		padding: 0.3rem 0.65rem;
		border-radius: var(--radius-pill);
		background: var(--card-accent, var(--color-primary));
		color: #fff;
		font-size: var(--font-size-xs);
		font-weight: var(--font-weight-bold);
		letter-spacing: 0.04em;
		text-transform: uppercase;
	}

	.product-card__zoom {
		position: absolute;
		left: 50%;
		bottom: var(--space-md);
		transform: translate(-50%, 0.5rem);
		padding: 0.4rem 0.9rem;
		border-radius: var(--radius-pill);
		background: color-mix(in srgb, var(--color-text) 82%, transparent);
		color: #fff;
		font-size: var(--font-size-xs);
		font-weight: var(--font-weight-bold);
		white-space: nowrap;
		opacity: 0;
		pointer-events: none;
		transition:
			opacity var(--duration-normal),
			transform var(--duration-normal);
	}

	.product-card:hover .product-card__zoom,
	.product-card:focus-within .product-card__zoom {
		opacity: 1;
		transform: translate(-50%, 0);
	}

	.product-card__content {
		display: flex;
		flex-direction: column;
		gap: var(--space-sm);
		padding: var(--space-md);
		height: 100%;
	}

	.product-card__mineral {
		margin: 0;
		color: var(--color-primary);
		font-size: var(--font-size-xs);
		font-weight: var(--font-weight-bold);
		letter-spacing: 0.08em;
		text-transform: uppercase;
	}

	.product-card__title {
		margin: 0;
		font-family: var(--font-display);
		font-size: var(--font-size-md);
		font-weight: var(--font-weight-bold);
		line-height: 1.25;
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
	}

	.product-card__tags {
		display: flex;
		flex-wrap: wrap;
		gap: 0.35rem;
		margin: 0;
		padding: 0;
		list-style: none;
	}

	.product-card__tag {
		padding: 0.2rem 0.55rem;
		border: 1px solid var(--color-border);
		border-radius: var(--radius-pill);
		color: var(--color-text-muted);
		font-size: var(--font-size-xs);
	}

	.product-card__footer {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: var(--space-sm);
		margin-top: auto;
		padding-top: var(--space-sm);
	}

	.product-card__price {
		font-family: var(--font-display);
		font-size: var(--font-size-lg);
		font-weight: var(--font-weight-black);
		white-space: nowrap;
	}
</style>

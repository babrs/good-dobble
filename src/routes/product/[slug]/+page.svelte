<script>
	import { base } from '$app/paths';
	import { ProductGallery, ProductCard } from '$lib/components';
	import { contacts, formatPrice } from '$lib/content/index.js';

	let { data } = $props();

	const product = $derived(data.product);
	const related = $derived(data.related);
	const price = $derived(formatPrice(product));

	const telegram = $derived(contacts.links.find((link) => link.label === 'Telegram'));
	const email = $derived(contacts.links.find((link) => link.label === 'Почта'));

	const gallery = $derived(
		product.gallery.map((image) => ({ src: `${base}/${image.src}`, alt: image.alt }))
	);

	const relatedCards = $derived(
		related.map((item) => ({ ...item, cover: `${base}/${item.cover}`, gallery: item.gallery }))
	);

	const orderText = $derived(
		`Здравствуйте! Хочу заказать «${product.name}» (${price}).`
	);
	const telegramOrder = $derived(`${telegram.href}?text=${encodeURIComponent(orderText)}`);
</script>

<nav class="crumbs container" aria-label="Хлебные крошки">
	<a class="crumbs__link" href="{base}/">Каталог</a>
	<span class="crumbs__sep" aria-hidden="true">/</span>
	<span class="crumbs__current" aria-current="page">{product.shortName}</span>
</nav>

<section class="container product" aria-labelledby="product-title">
	<div class="product__gallery">
		<ProductGallery
			hero
			images={gallery}
			caption="Крышка залита эпоксидной смолой с натуральным минералом — каждая партия уникальна"
			label="Фотографии товара «{product.shortName}»"
		/>

		<ul class="product__trust">
			<li class="product__trust-item">Ручная сборка в Иркутске</li>
			<li class="product__trust-item">Отправка по России</li>
			<li class="product__trust-item">Подарочная упаковка</li>
		</ul>
	</div>

	<div class="product__info">
		<p class="product__eyebrow">Настольная игра · {product.mineral}</p>
		<h1 class="product__title" id="product-title">{product.name}</h1>
		<p class="product__tagline">{product.tagline}</p>
		<p class="product__lead">{product.lead}</p>

		<div class="product__buy">
			<span class="product__price">{price}</span>
			<span class="product__stock">В наличии, ручная сборка</span>
		</div>

		<div class="product__actions">
			<a class="button button_primary" href={telegramOrder} target="_blank" rel="noopener noreferrer">
				Заказать в Telegram
			</a>
			<a class="button button_outline" href={email.href}>Написать на почту</a>
		</div>

		<ul class="product__features">
			{#each product.features as feature (feature)}
				<li class="product__feature">{feature}</li>
			{/each}
		</ul>

		<dl class="product__quick">
			{#each product.specs.slice(0, 3) as spec (spec.label)}
				<div class="product__quick-row">
					<dt class="product__quick-label">{spec.label}</dt>
					<dd class="product__quick-value">{spec.value}</dd>
				</div>
			{/each}
		</dl>
	</div>
</section>

<section class="container story" aria-labelledby="story-title">
	<h2 class="story__title" id="story-title">Как это сделано</h2>
	<div class="story__body">
		{#each product.story as paragraph (paragraph)}
			<p class="story__text">{paragraph}</p>
		{/each}
	</div>
</section>

<section class="container details" aria-label="Характеристики и комплектация">
	<div class="details__card">
		<h2 class="details__title">Характеристики</h2>
		<dl class="details__specs">
			{#each product.specs as spec (spec.label)}
				<div class="details__row">
					<dt class="details__label">{spec.label}</dt>
					<dd class="details__value">{spec.value}</dd>
				</div>
			{/each}
		</dl>
	</div>

	<div class="details__card">
		<h2 class="details__title">В комплекте</h2>
		<ul class="details__list">
			{#each product.included as item (item)}
				<li class="details__item">{item}</li>
			{/each}
		</ul>

		<a class="details__link" href="{base}/baikal/">Посмотреть все 57 символов →</a>
		<a class="details__link" href="{base}/baikal/rules/">Как играть: правила →</a>
	</div>
</section>

{#if relatedCards.length}
	<section class="container related" aria-labelledby="related-title">
		<div class="related__header">
			<h2 class="related__title" id="related-title">Другие выпуски</h2>
			<p class="related__lead">Та же игра, другой минерал в крышке.</p>
		</div>

		<div class="related__grid">
			{#each relatedCards as item, index (item.slug)}
				<a class="related__card" href="{base}/product/{item.slug}/">
					<img
						class="related__image"
						src={item.cover}
						alt={item.gallery[0].alt}
						loading="lazy"
						decoding="async"
						width="800"
						height="1200"
					/>
					<span class="related__name">{item.shortName}</span>
					<span class="related__price">{formatPrice(item)}</span>
				</a>
			{/each}
		</div>
	</section>
{/if}

<section class="container order" aria-labelledby="order-heading">
	<div class="order__inner">
		<h2 class="order__title" id="order-heading">Как заказать</h2>
		<p class="order__text">
			Напишите нам в Telegram или на почту: подтвердим наличие, согласуем доставку и пришлём ссылку на оплату.
			Отправляем по России, по Иркутску можно забрать лично.
		</p>
		<div class="order__actions">
			<a class="button button_primary" href={telegram.href} target="_blank" rel="noopener noreferrer">
				Telegram {telegram.value}
			</a>
			<a class="button button_outline" href={email.href}>{email.value}</a>
		</div>
		<p class="order__note">{contacts.footer}</p>
	</div>
</section>

<style>
	.crumbs {
		display: flex;
		align-items: center;
		gap: 0.4rem;
		padding-block: var(--space-md) 0;
		color: var(--color-text-muted);
		font-size: var(--font-size-xs);
	}

	.crumbs__link {
		color: var(--color-text-muted);
		text-decoration: none;
	}

	.crumbs__link:hover {
		color: var(--color-primary);
	}

	.crumbs__current {
		color: var(--color-text);
		font-weight: var(--font-weight-bold);
	}

	.product {
		display: grid;
		grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
		gap: var(--space-2xl);
		align-items: start;
		padding-block: var(--space-lg) var(--space-xl);
	}

	.product__gallery {
		display: grid;
		gap: var(--space-sm);
		position: sticky;
		top: calc(var(--header-height, 72px) + var(--space-md));
	}

	.product__trust {
		display: flex;
		flex-wrap: wrap;
		justify-content: center;
		gap: 0.4rem;
		margin: 0;
		padding: 0;
		list-style: none;
	}

	.product__trust-item {
		padding: 0.25rem 0.65rem;
		border: 1px solid var(--color-border);
		border-radius: var(--radius-pill);
		color: var(--color-text-muted);
		font-size: var(--font-size-xs);
	}

	.product__info {
		display: grid;
		gap: var(--space-md);
	}

	.product__eyebrow {
		margin: 0;
		color: var(--color-primary);
		font-size: var(--font-size-xs);
		font-weight: var(--font-weight-bold);
		letter-spacing: 0.1em;
		text-transform: uppercase;
	}

	.product__title {
		margin: 0;
		font-family: var(--font-display);
		font-size: var(--font-size-2xl);
		font-weight: var(--font-weight-black);
		line-height: 1.08;
	}

	.product__tagline {
		margin: 0;
		color: var(--color-text);
		font-family: var(--font-display);
		font-size: var(--font-size-md);
		font-weight: var(--font-weight-bold);
	}

	.product__lead {
		margin: 0;
		color: var(--color-text-muted);
		font-size: var(--font-size-md);
		line-height: 1.6;
	}

	.product__buy {
		display: flex;
		flex-wrap: wrap;
		align-items: baseline;
		gap: var(--space-sm);
	}

	.product__price {
		font-family: var(--font-display);
		font-size: var(--font-size-xl);
		font-weight: var(--font-weight-black);
	}

	.product__stock {
		color: var(--color-text-muted);
		font-size: var(--font-size-sm);
	}

	.product__actions {
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-sm);
	}

	.product__features {
		display: grid;
		gap: 0.5rem;
		margin: 0;
		padding: 0;
		list-style: none;
	}

	.product__feature {
		position: relative;
		padding-left: 1.4rem;
		font-size: var(--font-size-sm);
		line-height: 1.5;
	}

	.product__feature::before {
		content: '';
		position: absolute;
		left: 0;
		top: 0.55em;
		width: 6px;
		height: 6px;
		border-radius: 50%;
		background: var(--color-primary);
	}

	.product__quick {
		display: grid;
		gap: 0.35rem;
		margin: 0;
		padding: var(--space-sm) 0 0;
		border-top: 1px solid var(--color-border);
	}

	.product__quick-row {
		display: flex;
		justify-content: space-between;
		gap: var(--space-sm);
	}

	.product__quick-label {
		color: var(--color-text-muted);
		font-size: var(--font-size-sm);
	}

	.product__quick-value {
		margin: 0;
		font-size: var(--font-size-sm);
		font-weight: var(--font-weight-bold);
	}

	.story {
		display: grid;
		gap: var(--space-md);
		padding-block: var(--space-xl);
		border-top: 1px solid var(--color-border);
	}

	.story__title,
	.details__title,
	.related__title,
	.order__title {
		margin: 0;
		font-family: var(--font-display);
		font-size: var(--font-size-xl);
		font-weight: var(--font-weight-black);
	}

	.story__body {
		display: grid;
		gap: var(--space-sm);
		max-width: 70ch;
	}

	.story__text {
		margin: 0;
		color: var(--color-text-muted);
		font-size: var(--font-size-md);
		line-height: 1.7;
	}

	.details {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: var(--space-lg);
		padding-block: var(--space-xl);
	}

	.details__card {
		display: grid;
		gap: var(--space-md);
		align-content: start;
		padding: var(--space-lg);
		border: 1px solid var(--color-border);
		border-radius: var(--radius-xl);
		background: var(--color-surface);
	}

	.details__specs {
		display: grid;
		gap: 0.5rem;
		margin: 0;
	}

	.details__row {
		display: flex;
		justify-content: space-between;
		gap: var(--space-md);
		padding-bottom: 0.5rem;
		border-bottom: 1px solid var(--color-border);
	}

	.details__row:last-child {
		border-bottom: 0;
		padding-bottom: 0;
	}

	.details__label {
		color: var(--color-text-muted);
		font-size: var(--font-size-sm);
	}

	.details__value {
		margin: 0;
		font-size: var(--font-size-sm);
		font-weight: var(--font-weight-bold);
		text-align: right;
	}

	.details__list {
		display: grid;
		gap: 0.5rem;
		margin: 0;
		padding: 0;
		list-style: none;
	}

	.details__item {
		position: relative;
		padding-left: 1.4rem;
		font-size: var(--font-size-sm);
		line-height: 1.5;
	}

	.details__item::before {
		content: '✓';
		position: absolute;
		left: 0;
		color: var(--color-primary);
		font-weight: var(--font-weight-bold);
	}

	.details__link {
		color: var(--color-primary);
		font-size: var(--font-size-sm);
		font-weight: var(--font-weight-bold);
		text-decoration: none;
	}

	.details__link:hover {
		text-decoration: underline;
	}

	.related {
		display: grid;
		gap: var(--space-lg);
		padding-block: var(--space-xl);
		border-top: 1px solid var(--color-border);
	}

	.related__header {
		display: grid;
		gap: 0.35rem;
	}

	.related__lead {
		margin: 0;
		color: var(--color-text-muted);
		font-size: var(--font-size-sm);
	}

	.related__grid {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: var(--space-md);
	}

	.related__card {
		display: grid;
		gap: 0.35rem;
		padding: var(--space-sm);
		border: 1px solid var(--color-border);
		border-radius: var(--radius-lg);
		background: var(--color-surface);
		color: inherit;
		text-decoration: none;
		transition:
			transform var(--duration-normal),
			box-shadow var(--duration-normal);
	}

	.related__card:hover {
		transform: translateY(-3px);
		box-shadow: var(--shadow-md);
	}

	.related__image {
		width: 100%;
		height: auto;
		aspect-ratio: 2 / 3;
		object-fit: cover;
		border-radius: var(--radius-md);
	}

	.related__name {
		font-family: var(--font-display);
		font-size: var(--font-size-md);
		font-weight: var(--font-weight-bold);
	}

	.related__price {
		color: var(--color-text-muted);
		font-size: var(--font-size-sm);
	}

	.order {
		padding-block: var(--space-xl) var(--space-2xl);
	}

	.order__inner {
		display: grid;
		gap: var(--space-md);
		justify-items: center;
		padding: var(--space-xl);
		border-radius: var(--radius-xl);
		background: var(--color-bg-alt);
		text-align: center;
	}

	.order__text {
		max-width: 60ch;
		margin: 0;
		color: var(--color-text-muted);
		font-size: var(--font-size-md);
		line-height: 1.65;
	}

	.order__actions {
		display: flex;
		flex-wrap: wrap;
		justify-content: center;
		gap: var(--space-sm);
	}

	.order__note {
		margin: 0;
		color: var(--color-text-muted);
		font-size: var(--font-size-xs);
	}

	@media (max-width: 1000px) {
		.product {
			grid-template-columns: minmax(0, 1fr);
		}

		.product__gallery {
			position: static;
		}

		.details {
			grid-template-columns: minmax(0, 1fr);
		}

		.related__grid {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}
	}

	@media (max-width: 640px) {
		.related__grid {
			grid-template-columns: minmax(0, 1fr);
		}
	}

	/* Мобильный hero: фото выпуска открывает страницу и уходит под прозрачную шапку.
	   Хлебные крошки на телефоне прячем — они бы наезжали на снимок. */
	@media (max-width: 767px) {
		.crumbs {
			display: none;
		}

		.product {
			width: auto;
			margin-inline: calc(var(--container-pad) * -1);
			gap: 0;
			padding-block: 0 var(--space-lg);
		}

		.product__gallery {
			gap: 0;
		}

		.product__trust {
			padding: var(--space-md) var(--container-pad) 0;
		}

		.product__info {
			padding: var(--space-lg) var(--container-pad) 0;
		}
	}
</style>

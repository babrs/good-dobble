<script>
	import { base } from '$app/paths';
	import { Button } from 'babrs-ui';
	import { HeroBanner } from '$lib/components';
	import { contacts } from '$lib/content';

	let { data } = $props();
	const product = $derived(data.product);
	const telegram = $derived(contacts.links.find((link) => link.label === 'Telegram'));
	const email = $derived(contacts.links.find((link) => link.label === 'Почта'));
	const price = $derived(`${product.price.toLocaleString('ru-RU')} ${product.currency}`);
</script>

<svelte:head>
	<title>{product.name} — купить за {product.price} ₽ | Бабр Игры</title>
	<meta name="description" content={product.lead} />
</svelte:head>

<HeroBanner
	size="compact"
	backgroundImage={product.heroImage}
	title={product.name}
	subtitle={product.shortName}
>
	<nav class="hero-menu" aria-label="Разделы Доброго Доббля">
		<a class="hero-menu__item hero-menu__item_active" href="{base}/product/dobble-baikal/">Товар</a>
		<a class="hero-menu__item" href={product.heroHref}>Символы</a>
		<a class="hero-menu__item" href={product.rulesHref}>Правила</a>
	</nav>
</HeroBanner>

<section class="container product" aria-labelledby="product-title">
	<div class="product__gallery">
		<div class="product__cover">
			{#each product.mosaic as image, index (image)}
				<img
					class="product__symbol"
					src={image}
					alt=""
					aria-hidden="true"
					loading={index < 3 ? 'eager' : 'lazy'}
					decoding="async"
					width="200"
					height="200"
				/>
			{/each}
		</div>
		<p class="product__caption">Крышки залиты эпоксидной смолой с байкальским минералом</p>
	</div>

	<div class="product__info">
		<p class="product__eyebrow">Настольная игра · {product.mineral}</p>
		<h1 class="product__title" id="product-title">{product.name}</h1>
		<p class="product__lead">{product.lead}</p>

		<div class="product__buy">
			<span class="product__price">{price}</span>
			<span class="product__stock">В наличии, ручная сборка</span>
		</div>

		<div class="product__actions">
			<Button href={telegram.href} variant="primary">Заказать в Telegram</Button>
			<Button href={product.rulesHref} variant="secondary">Правила игры</Button>
		</div>

		<ul class="product__features">
			{#each product.features as feature (feature)}
				<li class="product__feature">{feature}</li>
			{/each}
		</ul>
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
	</div>
</section>

<section class="container symbols" aria-labelledby="symbols-heading">
	<header class="symbols__header">
		<h2 class="symbols__title" id="symbols-heading">Символы Байкала</h2>
		<a class="symbols__link" href={product.heroHref}>Все 57 символов →</a>
	</header>

	<ul class="symbols__grid">
		{#each product.symbols as symbol (symbol.id)}
			<li class="symbols__item">
				<img
					class="symbols__image"
					src={symbol.image}
					alt={symbol.title}
					loading="lazy"
					decoding="async"
					width="120"
					height="120"
				/>
			</li>
		{/each}
	</ul>
</section>

<section class="container order" aria-labelledby="order-heading">
	<div class="order__inner">
		<h2 class="order__title" id="order-heading">Как заказать</h2>
		<p class="order__text">
			Напишите нам в Telegram или на почту: подтвердим наличие, согласуем доставку и пришлём
			ссылку на оплату. Отправляем по России, по Иркутску можно забрать лично.
		</p>
		<div class="order__actions">
			<Button href={telegram.href} variant="primary">Telegram {telegram.value}</Button>
			<Button href={email.href} variant="secondary">{email.value}</Button>
		</div>
		<p class="order__note">{contacts.footer}</p>
	</div>
</section>

<style>
	.hero-menu {
		display: flex;
		flex-wrap: wrap;
		justify-content: center;
		align-items: center;
		gap: var(--space-lg);
		margin-top: auto;
		padding-top: var(--space-md);
	}

	.hero-menu__item {
		display: inline-flex;
		align-items: center;
		color: rgba(255, 255, 255, 0.85);
		font-family: var(--font-display);
		font-size: var(--font-size-md);
		font-weight: 400;
		text-decoration: none;
		padding-bottom: 4px;
		border-bottom: 3px solid transparent;
		transition:
			color var(--duration-fast),
			border-color var(--duration-fast);
	}

	.hero-menu__item:hover,
	.hero-menu__item_active {
		color: #fff;
		border-bottom-color: #fff;
	}

	.product {
		display: grid;
		grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
		gap: var(--space-2xl);
		align-items: start;
		padding-block: var(--space-xl);
	}

	.product__gallery {
		display: grid;
		gap: var(--space-sm);
		position: sticky;
		top: calc(var(--header-height, 72px) + var(--space-md));
	}

	.product__cover {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 0.5rem;
		padding: var(--space-md);
		border: 1px solid var(--color-border);
		border-radius: var(--radius-xl);
		background: var(--color-bg-alt);
	}

	.product__symbol {
		width: 100%;
		height: auto;
		aspect-ratio: 1 / 1;
		object-fit: cover;
		border-radius: var(--radius-md);
		background: var(--color-surface);
	}

	.product__caption {
		margin: 0;
		color: var(--color-text-muted);
		font-size: var(--font-size-xs);
		text-align: center;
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
		line-height: 1.05;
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
		top: 0.5em;
		width: 6px;
		height: 6px;
		border-radius: 50%;
		background: var(--color-primary);
	}

	.details {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
		gap: var(--space-lg);
		padding-bottom: var(--space-xl);
	}

	.details__card {
		display: grid;
		gap: var(--space-md);
		align-content: start;
		padding: var(--space-lg);
		border: 1px solid var(--color-border);
		border-radius: var(--radius-xl);
		background: var(--color-surface);
		box-shadow: var(--shadow-sm);
	}

	.details__title {
		margin: 0;
		font-family: var(--font-display);
		font-size: var(--font-size-lg);
		font-weight: var(--font-weight-bold);
	}

	.details__specs {
		display: grid;
		gap: 0.5rem;
		margin: 0;
	}

	.details__row {
		display: flex;
		align-items: baseline;
		justify-content: space-between;
		gap: var(--space-md);
		padding-bottom: 0.5rem;
		border-bottom: 1px dashed var(--color-border);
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
		padding-left: 1.1rem;
		font-size: var(--font-size-sm);
		line-height: 1.5;
	}

	.symbols {
		display: grid;
		gap: var(--space-md);
		padding-bottom: var(--space-xl);
	}

	.symbols__header {
		display: flex;
		flex-wrap: wrap;
		align-items: baseline;
		justify-content: space-between;
		gap: var(--space-sm);
	}

	.symbols__title {
		margin: 0;
		font-family: var(--font-display);
		font-size: var(--font-size-lg);
		font-weight: var(--font-weight-bold);
	}

	.symbols__link {
		color: var(--color-primary);
		font-size: var(--font-size-sm);
		font-weight: var(--font-weight-bold);
		text-decoration: none;
	}

	.symbols__link:hover {
		text-decoration: underline;
	}

	.symbols__grid {
		display: grid;
		grid-template-columns: repeat(8, minmax(0, 1fr));
		gap: var(--space-sm);
		margin: 0;
		padding: 0;
		list-style: none;
	}

	.symbols__item {
		overflow: hidden;
		border: 1px solid var(--color-border);
		border-radius: var(--radius-md);
		background: var(--color-surface);
	}

	.symbols__image {
		display: block;
		width: 100%;
		height: auto;
		aspect-ratio: 1 / 1;
		object-fit: cover;
	}

	.order {
		padding-bottom: var(--space-2xl);
	}

	.order__inner {
		display: grid;
		gap: var(--space-md);
		justify-items: center;
		padding: var(--space-xl) var(--space-lg);
		border: 1px solid var(--color-border);
		border-radius: var(--radius-xl);
		background: var(--color-primary-glow);
		text-align: center;
	}

	.order__title {
		margin: 0;
		font-family: var(--font-display);
		font-size: var(--font-size-xl);
		font-weight: var(--font-weight-black);
	}

	.order__text {
		max-width: 56ch;
		margin: 0;
		color: var(--color-text-muted);
		font-size: var(--font-size-sm);
		line-height: 1.6;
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

	@media (max-width: 900px) {
		.product {
			grid-template-columns: minmax(0, 1fr);
			gap: var(--space-lg);
		}

		.product__gallery {
			position: static;
		}

		.symbols__grid {
			grid-template-columns: repeat(4, minmax(0, 1fr));
		}
	}
</style>

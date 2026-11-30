<script>
	import { base } from '$app/paths';
	import { Button } from 'babrs-ui';
	import { HeroBanner } from '$lib/components';
	import { goodDobbleCatalog } from '$lib/content';

	const product = goodDobbleCatalog;

	/** Витрина: пока один товар, поэтому четыре одинаковые карточки Доббля. */
	const cards = Array.from({ length: 4 }, (_, index) => ({ ...product, key: `${product.id}-${index + 1}` }));

	/** Мозаика символов для обложки карточки. */
	const mosaic = Array.from({ length: 9 }, (_, index) => `${base}/images/dobble/baikal/symbols/${index + 1}.webp`);

	const productHref = `${base}/${product.links.product}`;
	const rulesHref = `${base}/${product.links.rules}`;
	const symbolsHref = `${base}/${product.links.symbols}`;

	const price = (value) => `${value.toLocaleString('ru-RU')} ${product.currency}`;
</script>

<svelte:head>
	<title>Бабр Игры — настольные игры из Сибири</title>
	<meta
		name="description"
		content="Добрый Доббль «Байкал» — настольная игра с настоящими байкальскими минералами в эпоксидной смоле. 57 символов Байкала, 2–8 игроков, 2500 ₽."
	/>
</svelte:head>

<HeroBanner
	backgroundImage="{base}/images/dobble/baikal/hero-baikal.webp"
	title="Добрый Доббль"
	titleImage="{base}/images/dobble/baikal/title-baikal.webp"
	titleAlt="Добрый Доббль Байкал"
	subtitle="Добрый Доббль"
>
	<nav class="hero-menu" aria-label="Разделы сайта">
		<a class="hero-menu__item hero-menu__item_active" href="#catalog">Каталог</a>
		<a class="hero-menu__item" href={symbolsHref}>Символы</a>
		<a class="hero-menu__item" href={rulesHref}>Правила</a>
	</nav>
</HeroBanner>

<div class="storefront">
	<section id="catalog" class="container section" aria-labelledby="catalog-title">
		<header class="section__header">
			<h2 class="section__title" id="catalog-title">Каталог</h2>
			<p class="section__subtitle">Игры для компании и всей семьи</p>
		</header>

		<div class="product-grid">
			{#each cards as card (card.key)}
				<article class="product-card">
					<a class="product-card__media" href={productHref} aria-label={card.name}>
						<div class="product-card__mosaic">
							{#each mosaic as image, index (image)}
								<img
									class="product-card__symbol"
									src={image}
									alt=""
									aria-hidden="true"
									loading="lazy"
									decoding="async"
									width="120"
									height="120"
									style:--i={index}
								/>
							{/each}
						</div>
						<span class="product-card__mineral">{card.mineral}</span>
					</a>

					<div class="product-card__content">
						<h3 class="product-card__title">
							<a class="product-card__title-link" href={productHref}>{card.name}</a>
						</h3>
						<p class="product-card__desc">{card.description}</p>

						<div class="product-card__footer">
							<span class="product-card__price">{price(card.price)}</span>
							<Button href={productHref} variant="primary">Подробнее</Button>
						</div>

						<a class="product-card__link" href={rulesHref}>Правила игры →</a>
					</div>
				</article>
			{/each}
		</div>
	</section>
</div>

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
		text-align: center;
	}

	.section__title {
		margin: 0;
		font-family: var(--font-display);
		font-size: var(--font-size-xl);
		font-weight: var(--font-weight-black);
	}

	.section__subtitle {
		margin: 0;
		color: var(--color-text-muted);
		font-size: var(--font-size-sm);
	}

	.product-grid {
		display: grid;
		grid-template-columns: repeat(4, minmax(0, 1fr));
		gap: var(--space-lg);
	}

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

	.product-card:hover {
		transform: translateY(-4px);
		box-shadow: var(--shadow-md);
	}

	.product-card__media {
		position: relative;
		display: block;
		aspect-ratio: 1 / 1;
		padding: var(--space-md);
		background: var(--color-bg-alt);
		border-bottom: 1px solid var(--color-border);
		text-decoration: none;
	}

	.product-card__mosaic {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 0.4rem;
		height: 100%;
	}

	.product-card__symbol {
		width: 100%;
		height: 100%;
		object-fit: cover;
		border-radius: var(--radius-md);
		background: var(--color-surface);
		transition: transform var(--duration-normal);
	}

	.product-card:hover .product-card__symbol {
		transform: scale(1.03);
	}

	.product-card__mineral {
		position: absolute;
		right: var(--space-sm);
		bottom: var(--space-sm);
		padding: 0.25rem 0.6rem;
		border-radius: var(--radius-pill);
		background: color-mix(in srgb, var(--color-surface) 88%, transparent);
		color: var(--color-text-muted);
		font-size: var(--font-size-xs);
		font-weight: var(--font-weight-bold);
		letter-spacing: 0.04em;
		backdrop-filter: blur(6px);
	}

	.product-card__content {
		display: flex;
		flex-direction: column;
		gap: var(--space-sm);
		padding: var(--space-md);
		height: 100%;
	}

	.product-card__title {
		margin: 0;
		font-family: var(--font-display);
		font-size: var(--font-size-md);
		font-weight: var(--font-weight-bold);
		line-height: 1.2;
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

	.product-card__link {
		color: var(--color-primary);
		font-size: var(--font-size-sm);
		font-weight: var(--font-weight-bold);
		text-decoration: none;
	}

	.product-card__link:hover {
		text-decoration: underline;
	}

	@media (max-width: 1100px) {
		.product-grid {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}
	}

	@media (max-width: 640px) {
		.product-grid {
			grid-template-columns: minmax(0, 1fr);
		}
	}
</style>

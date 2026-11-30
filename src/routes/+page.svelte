<script>
	import { base } from '$app/paths';
	import { page } from '$app/state';
	import { SiteHero, ProductCard, ProductPreviewModal } from '$lib/components';
	import { buildSiteNav, markActive } from '$lib/content/siteNav/index.js';

	let { data } = $props();

	const products = $derived(data.products);
	const items = $derived(markActive(buildSiteNav(base), page.url.pathname, base));

	/** @type {number|null} */
	let preview = $state(null);
	const activeProduct = $derived(preview === null ? null : products[preview]);

	/** @param {number} index */
	function open(index) {
		preview = index;
	}

	function close() {
		preview = null;
	}

	const steps = [
		{
			title: 'Раздайте карточки',
			text: 'Каждому по одной карточке лицом вверх, остальные — в центр стола лицом вниз.'
		},
		{
			title: 'Ищите общий символ',
			text: 'На вашей карточке и на верхней карточке колоды всегда есть ровно один общий символ. Назовите его первым.'
		},
		{
			title: 'Забирайте карточку',
			text: 'Кто первым назвал символ — тот забирает карточку из центра и кладёт сверху своей.'
		},
		{
			title: 'Побеждает самый быстрый',
			text: 'Когда колода заканчивается, побеждает тот, у кого больше карточек. В правилах есть ещё четыре мини-игры.'
		}
	];
</script>

<SiteHero
	backgroundImage="{base}/images/dobble/baikal/hero-baikal.webp"
	titleImage="{base}/images/dobble/baikal/title-baikal.webp"
	titleAlt="Добрый Доббль «Байкал» — настольная игра с минералами Байкала"
	title="Добрый Доббль «Байкал»"
	subtitle="Добрый Доббль"
	tagline="Соберите компанию — и найдите общий символ. Правила объясняются за минуту."
	action={{ href: '#catalog', label: 'Выбрать выпуск' }}
	{items}
/>

<div class="storefront">
	<section id="catalog" class="container section" aria-labelledby="catalog-title">
		<header class="section__header">
			<h2 class="section__title" id="catalog-title">Каталог</h2>
			<p class="section__subtitle">
				Одна игра, четыре выпуска. Отличаются минералом, впаянным в эпоксидный слой крышки, — и характером.
			</p>
		</header>

		<div class="product-grid">
			{#each products as product, index (product.slug)}
				<ProductCard {product} onopen={() => open(index)} />
			{/each}
		</div>

		<p class="section__note">
			Нажмите на карточку — откроется быстрый просмотр с фотографиями и ценой. Кнопка «Подробнее» ведёт на
			страницу выпуска.
		</p>
	</section>

	<section class="container section" aria-labelledby="about-title">
		<div class="about">
			<div class="about__text">
				<h2 class="section__title" id="about-title">Печатаем на принтере, собираем руками</h2>
				<p>
					Крышки мы печатаем на принтере, а дальше начинается ручная работа: мастер вскрывает поверхность,
					укладывает минерал, заливает эпоксидной смолой и шлифует до стеклянной гладкости. Поэтому банка
					получается тяжёлой, тёплой и совсем не похожей на фабричную коробку.
				</p>
				<p>
					Внутри — та же игра, что и в базовом «Байкале»: 55 карточек с 57 символами Байкала, пять мини-игр
					и правила на русском языке. Собираем в Иркутске, отправляем по России.
				</p>
			</div>

			<ol class="about__steps">
				{#each steps as step, index (step.title)}
					<li class="about__step">
						<span class="about__step-number">{String(index + 1).padStart(2, '0')}</span>
						<div>
							<h3 class="about__step-title">{step.title}</h3>
							<p class="about__step-text">{step.text}</p>
						</div>
					</li>
				{/each}
			</ol>
		</div>
	</section>
</div>

{#if activeProduct}
	<ProductPreviewModal product={activeProduct} onclose={close} />
{/if}

<style>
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

	.section__subtitle,
	.section__note {
		margin: 0;
		color: var(--color-text-muted);
		font-size: var(--font-size-sm);
		line-height: 1.6;
	}

	.section__note {
		text-align: center;
		max-width: 52ch;
		margin-inline: auto;
	}

	.product-grid {
		display: grid;
		grid-template-columns: repeat(4, minmax(0, 1fr));
		gap: var(--space-lg);
		align-items: stretch;
	}

	.about {
		display: grid;
		grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
		gap: var(--space-2xl);
		align-items: start;
	}

	.about__text {
		display: grid;
		gap: var(--space-md);
	}

	.about__text p {
		margin: 0;
		color: var(--color-text-muted);
		font-size: var(--font-size-md);
		line-height: 1.65;
	}

	.about__steps {
		display: grid;
		gap: var(--space-md);
		margin: 0;
		padding: 0;
		list-style: none;
	}

	.about__step {
		display: grid;
		grid-template-columns: auto minmax(0, 1fr);
		gap: var(--space-md);
		padding: var(--space-md);
		border: 1px solid var(--color-border);
		border-radius: var(--radius-lg);
		background: var(--color-surface);
	}

	.about__step-number {
		color: var(--color-primary);
		font-family: var(--font-display);
		font-size: var(--font-size-lg);
		font-weight: var(--font-weight-black);
	}

	.about__step-title {
		margin: 0 0 0.25rem;
		font-family: var(--font-display);
		font-size: var(--font-size-md);
		font-weight: var(--font-weight-bold);
	}

	.about__step-text {
		margin: 0;
		color: var(--color-text-muted);
		font-size: var(--font-size-sm);
		line-height: 1.55;
	}

	@media (max-width: 1100px) {
		.product-grid {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}

		.about {
			grid-template-columns: minmax(0, 1fr);
			gap: var(--space-lg);
		}
	}

	@media (max-width: 640px) {
		.product-grid {
			grid-template-columns: minmax(0, 1fr);
		}
	}
</style>

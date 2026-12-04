<script>
	import { base } from '$app/paths';

	/**
	 * Блок «что в коробке»: банка с уникальной крышкой, колода 55 карточек
	 * с 57 символами Байкала и инструкция. Плюс ссылки на подробные страницы
	 * символов и правил.
	 */

	const items = [
		{
			title: 'Баночка с уникальной крышкой',
			text: 'Жестяная банка, разработанная специально для этой игры. Крышку заливаем эпоксидной смолой вручную: внутри минералы и песок с берегов Байкала, поэтому почти у каждой коробки — свой рисунок, свой цвет и свой набор камешков.'
		},
		{
			title: 'Колода из 55 карточек',
			text: 'На карточках — 57 символов, которые можно повстречать, приехав на Байкал: нерпа и омуль, скалы Ольхона, бурятский орнамент, травы и ветры. На каждой карточке восемь символов, и любые две карточки совпадают ровно одним.'
		},
		{
			title: 'Инструкция с правилами',
			text: 'Бумажная памятка внутри банки: базовые правила и подписи ко всем 57 символам. Листать её приятно даже без игры — как маленький атлас Байкала.'
		}
	];

	const links = [
		{
			href: `${base}/baikal/`,
			title: 'Все 57 символов',
			text: 'Подробное описание каждого символа: что это такое и где это искать на Байкале.'
		},
		{
			href: `${base}/baikal/rules/`,
			title: 'Больше вариантов правил',
			text: 'Пять мини-игр на той же колоде — от быстрой на реакцию до спокойной на память.'
		}
	];
</script>

<section class="box container" aria-labelledby="box-title">
	<div class="box__media">
		<img
			class="box__image"
			src="{base}/images/dobble/baikal/box-contents.webp"
			alt="Комплект игры «Добрый Доббль «Байкал»»: жестяная банка с эпоксидной крышкой и колода круглых карточек"
			width="900"
			height="1200"
			loading="lazy"
			decoding="async"
		/>
	</div>

	<div class="box__body">
		<p class="box__kicker">Что в коробке</p>
		<h2 class="box__title" id="box-title">Банка, колода и правила</h2>
		<p class="box__lead">
			Всё, что нужно для игры, помещается в жестяную банку размером с ладонь — её удобно взять
			в поезд, на дачу и на берег.
		</p>

		<ol class="box__list">
			{#each items as item, index (item.title)}
				<li class="box__item">
					<span class="box__num" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
					<div class="box__item-body">
						<h3 class="box__item-title">{item.title}</h3>
						<p class="box__item-text">{item.text}</p>
					</div>
				</li>
			{/each}
		</ol>

		<div class="box__links">
			{#each links as link (link.href)}
				<a class="box__link" href={link.href}>
					<span class="box__link-title">{link.title}</span>
					<span class="box__link-text">{link.text}</span>
					<span class="box__link-arrow" aria-hidden="true">→</span>
				</a>
			{/each}
		</div>
	</div>
</section>

<style>
	.box {
		display: grid;
		gap: clamp(1.5rem, 4vw, 3rem);
		padding-block: clamp(2rem, 5vw, 4rem);
	}

	.box__media {
		position: relative;
	}

	.box__image {
		display: block;
		width: 100%;
		height: auto;
		aspect-ratio: 3 / 4;
		object-fit: cover;
		border-radius: var(--radius-lg);
		background: #fff;
		box-shadow: var(--shadow-md);
	}

	.box__body {
		display: grid;
		gap: var(--space-md);
		align-content: start;
	}

	.box__kicker {
		margin: 0;
		color: var(--color-primary);
		font-size: 0.6875rem;
		font-weight: var(--font-weight-bold);
		letter-spacing: 0.14em;
		text-transform: uppercase;
	}

	.box__title {
		margin: 0;
		font-family: var(--font-display);
		font-size: clamp(1.5rem, 3.4vw, 2.4rem);
		font-weight: var(--font-weight-black);
		line-height: 1.15;
	}

	.box__lead {
		max-width: 52ch;
		margin: 0;
		color: var(--color-text-muted);
		font-size: var(--font-size-sm);
		line-height: 1.7;
		text-wrap: pretty;
	}

	.box__list {
		display: grid;
		gap: var(--space-md);
		margin: 0;
		padding: 0;
		list-style: none;
		counter-reset: none;
	}

	.box__item {
		display: grid;
		grid-template-columns: auto 1fr;
		gap: var(--space-md);
		align-items: start;
		padding: var(--space-md);
		border: 1px solid var(--color-border);
		border-radius: var(--radius-lg);
		background: var(--color-surface);
	}

	.box__num {
		font-family: var(--font-display);
		font-size: var(--font-size-md);
		font-weight: var(--font-weight-black);
		line-height: 1;
		color: color-mix(in srgb, var(--color-primary) 55%, #ffffff);
	}

	.box__item-body {
		display: grid;
		gap: 0.35rem;
	}

	.box__item-title {
		margin: 0;
		font-size: var(--font-size-md);
		font-weight: var(--font-weight-bold);
	}

	.box__item-text {
		margin: 0;
		color: var(--color-text-muted);
		font-size: var(--font-size-sm);
		line-height: 1.65;
		text-wrap: pretty;
	}

	.box__links {
		display: grid;
		gap: var(--space-sm);
	}

	.box__link {
		position: relative;
		display: grid;
		gap: 0.25rem;
		padding: var(--space-md) calc(var(--space-lg) + 1rem) var(--space-md) var(--space-md);
		border: 1px solid color-mix(in srgb, var(--color-primary) 24%, var(--color-border));
		border-radius: var(--radius-lg);
		background: color-mix(in srgb, var(--color-primary) 5%, var(--color-surface));
		color: inherit;
		text-decoration: none;
		transition:
			border-color var(--duration-base, 240ms),
			background-color var(--duration-base, 240ms),
			transform var(--duration-base, 240ms);
	}

	.box__link:hover {
		border-color: var(--color-primary);
		background: color-mix(in srgb, var(--color-primary) 9%, var(--color-surface));
		transform: translateY(-2px);
	}

	.box__link-title {
		font-family: var(--font-display);
		font-size: var(--font-size-md);
		font-weight: var(--font-weight-bold);
	}

	.box__link-text {
		color: var(--color-text-muted);
		font-size: var(--font-size-sm);
		line-height: 1.55;
	}

	.box__link-arrow {
		position: absolute;
		top: 50%;
		right: var(--space-md);
		transform: translateY(-50%);
		color: var(--color-primary);
		font-size: 1.15rem;
	}

	@media (min-width: 900px) {
		.box {
			grid-template-columns: minmax(0, 0.85fr) minmax(0, 1.15fr);
			align-items: start;
		}

		.box__links {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}
	}
</style>

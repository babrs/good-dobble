<script>
	import { base } from '$app/paths';
	import WashBackdrop from '$lib/components/WashBackdrop/WashBackdrop.svelte';

	/**
	 * Блок «про игру» сразу под хероу: что это за игра, почему она ручная
	 * и какой у неё посыл — в век генеративных картинок мы всё равно
	 * ценим вещи, сделанные человеческими руками.
	 */

	const photos = [
		{
			src: `${base}/images/dobble/baikal/story-tin-stones.webp`,
			alt: 'Банка «Добрый Доббль Байкал» с эпоксидной крышкой на байкальских камешках',
			width: 1100,
			height: 1100
		},
		{
			src: `${base}/images/dobble/baikal/story-tin-pebbles.webp`,
			alt: 'Второй выпуск игры: та же банка, другая крышка — минералы и песок под слоем смолы',
			width: 1100,
			height: 1100
		}
	];

	const facts = [
		'57 рисунков от руки',
		'Каждая крышка собрана вручную',
		'Эпоксидка, минералы и песок с берегов Байкала'
	];
</script>

<section class="story container" aria-labelledby="story-title">
	<WashBackdrop opacity={0.75} />

	<div class="story__text">
		<p class="story__kicker">Ручная работа</p>
		<h2 class="story__title" id="story-title">
			Игра, которую нарисовал художник и собрали руками
		</h2>

		<p class="story__lead">
			«Добрый Доббль «Байкал»» — настольная игра на внимание и скорость. На круглых карточках
			живут 57 символов, которые вы правда встретите, приехав к Байкалу: нерпа и омуль, лиственница
			на скале, шаманский бубен, ольхонский ветер. Каждый рисунок сделан художником — здесь нет ни
			одного сгенерированного кадра.
		</p>

		<p class="story__lead">
			Баночку, в которой живёт игра, мы разработали и напечатали специально для этого выпуска.
			Крышки собираем по одной, и почти каждая отличается от соседней: свой узор, свой набор
			камешков, своя волна. Сверху — слой эпоксидной смолы с минералами Байкала и песком с его
			берегов: гранат, лазурит, нефрит, чароит, галька с пляжей ББТ.
		</p>

		<ul class="story__facts">
			{#each facts as fact (fact)}
				<li class="story__fact">{fact}</li>
			{/each}
		</ul>

		<blockquote class="story__quote">
			<p>
				В век, когда картинку можно сгенерировать за секунду, мы продолжаем рисовать, шлифовать
				и заливать смолу руками — и дарим людям именно это: вещь, которую сделал человек.
			</p>
		</blockquote>
	</div>

	<div class="story__media">
		<figure class="story__frame story__frame_main">
			<img
				src={photos[0].src}
				alt={photos[0].alt}
				width={photos[0].width}
				height={photos[0].height}
				loading="lazy"
				decoding="async"
			/>
		</figure>
		<figure class="story__frame story__frame_extra">
			<img
				src={photos[1].src}
				alt={photos[1].alt}
				width={photos[1].width}
				height={photos[1].height}
				loading="lazy"
				decoding="async"
			/>
		</figure>
	</div>
</section>

<style>
	.story {
		position: relative;
		isolation: isolate;
		display: grid;
		gap: clamp(1.5rem, 4vw, 3.5rem);
		align-items: center;
		padding-block: clamp(2rem, 5vw, 4rem);
	}

	.story__text {
		display: grid;
		gap: var(--space-md);
		justify-items: start;
		max-width: 40rem;
	}

	.story__kicker {
		margin: 0;
		color: var(--color-primary);
		font-size: 0.6875rem;
		font-weight: var(--font-weight-bold);
		letter-spacing: 0.14em;
		text-transform: uppercase;
	}

	.story__title {
		margin: 0;
		font-family: var(--font-display);
		font-size: clamp(1.5rem, 3.4vw, 2.4rem);
		font-weight: var(--font-weight-black);
		line-height: 1.15;
		text-wrap: balance;
	}

	.story__lead {
		margin: 0;
		color: var(--color-text-muted);
		font-size: var(--font-size-sm);
		line-height: 1.7;
		text-wrap: pretty;
	}

	.story__facts {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem;
		margin: 0;
		padding: 0;
		list-style: none;
	}

	.story__fact {
		padding: 0.4rem 0.75rem;
		border: 1px solid color-mix(in srgb, var(--color-primary) 22%, transparent);
		border-radius: 999px;
		background: color-mix(in srgb, #ffffff 72%, transparent);
		font-size: 0.75rem;
		font-weight: var(--font-weight-bold);
		letter-spacing: 0.01em;
	}

	.story__quote {
		margin: 0;
		padding: var(--space-md) var(--space-lg);
		border-left: 3px solid var(--color-primary);
		border-radius: 0 var(--radius-lg) var(--radius-lg) 0;
		background: color-mix(in srgb, #ffffff 78%, transparent);
	}

	.story__quote p {
		margin: 0;
		font-family: var(--font-display);
		font-size: var(--font-size-md);
		font-weight: var(--font-weight-bold);
		line-height: 1.45;
		text-wrap: pretty;
	}

	/* ---- Фото: основной кадр и меньший поверх него, как в макете ---- */
	.story__media {
		position: relative;
		display: grid;
	}

	.story__frame {
		margin: 0;
		overflow: hidden;
		border-radius: var(--radius-lg);
		background: #fff;
		box-shadow: var(--shadow-md);
	}

	.story__frame img {
		display: block;
		width: 100%;
		height: auto;
		aspect-ratio: 1 / 1;
		object-fit: cover;
	}

	.story__frame_main {
		width: min(100%, 30rem);
	}

	.story__frame_extra {
		position: absolute;
		right: 0;
		bottom: -8%;
		width: min(46%, 13rem);
		border: 4px solid #fff;
		box-shadow: var(--shadow-sm);
	}

	@media (min-width: 900px) {
		.story {
			grid-template-columns: 1.05fr 1fr;
			padding-block: clamp(3rem, 6vw, 5rem);
		}

		.story__media {
			justify-items: center;
		}
	}

	@media (max-width: 899px) {
		.story__frame_extra {
			bottom: -12%;
			width: min(40%, 10rem);
		}

		.story__media {
			padding-bottom: 3rem;
		}
	}
</style>

<script>
	/**
	 * @typedef {Object} HeroAction
	 * @property {string} label - Текст кнопки
	 * @property {string} href - Адрес кнопки
	 */

	/**
	 * @typedef {Object} Props
	 * @property {string} [backgroundImage] - Адрес фонового изображения
	 * @property {string} title - Заголовок баннера
	 * @property {string} [titleImage] - Изображение вместо видимого заголовка
	 * @property {string} [titleAlt] - Альтернативный текст изображения заголовка
	 * @property {string} [subtitle] - Подзаголовок под изображением
	 * @property {string} [tagline] - Короткий текст под заголовком
	 * @property {HeroAction} [action] - Кнопка призыва к действию
	 * @property {'default'|'compact'} [size] - Высота баннера
	 * @property {import('svelte').Snippet} [children] - Дополнительное содержимое под заголовком
	 */

	/** @type {Props} */
	let {
		backgroundImage = '',
		title,
		titleImage = '',
		titleAlt = '',
		subtitle = '',
		tagline = '',
		action = null,
		size = 'default',
		children
	} = $props();

	// Фон задаём прямо в inline-стиле: url() в CSS-переменной резолвится от файла стилей,
	// из-за чего относительный путь к картинке уходил в 404 (/_app/immutable/assets/...).
	const heroBackground = $derived(
		backgroundImage
			? `url("${backgroundImage}"), var(--gradient-dark, var(--hero-gradient-dark))`
			: 'var(--gradient-dark, var(--hero-gradient-dark))'
	);
</script>

<section
	class="hero"
	class:hero_compact={size === 'compact'}
	aria-labelledby="hero-title"
	style:background-image={heroBackground}
>
	<div class="hero__overlay"></div>
	<div class="hero__content">
		{#if titleImage}
			<div class="hero__image-wrapper">
				<img class="hero__image" src={titleImage} alt={titleAlt} />
				{#if subtitle}
					<h2 class="hero__subtitle">{subtitle}</h2>
				{/if}
			</div>
		{/if}
		<h1 id="hero-title" class="hero__title" class:u-visually-hidden={Boolean(titleImage)}>{title}</h1>
		{#if tagline}
			<p class="hero__tagline">{tagline}</p>
		{/if}
		{#if action}
			<a class="hero__action" href={action.href}>{action.label}</a>
		{/if}
		{@render children?.()}
	</div>
</section>

<style>
	.hero {
		--hero-gradient-dark: linear-gradient(160deg, #c8421b 0%, #b8391a 60%, #a83616 100%);

		position: relative;
		display: grid;
		/* Высота hero задаётся здесь и только здесь: ровно 70% высоты экрана,
		   чтобы под ним сразу было видно начало тела страницы. */
		height: 70vh;
		min-height: 24rem;
		/* Слой изображения лежит поверх градиента и перекрывает его, как только файл
		   загрузился. Пока картинка грузится или недоступна, виден тёмный градиент —
		   белые надписи прозрачного хедера читаются на нём контрастно. */
		background-color: #b8391a;
		background-position: center;
		background-size: cover;
		background-repeat: no-repeat;
		isolation: isolate;
	}

	.hero_compact {
		height: 46vh;
		min-height: 18rem;
	}

	.hero__overlay {
		position: absolute;
		inset: 0;
		z-index: -1;
		/* Тёмним теплым цветом, а не чистым чёрным: так картинка остаётся живой,
		   а белые надписи хедера и hero читаются контрастно. */
		background: linear-gradient(
			180deg,
			rgba(43, 22, 12, 0.55) 0%,
			rgba(43, 22, 12, 0.18) 38%,
			rgba(43, 22, 12, 0.55) 100%
		);
	}

	.hero__content {
		display: flex;
		flex-direction: column;
		justify-content: flex-end;
		align-items: center;
		gap: var(--space-sm);
		min-height: 0;
		padding: var(--space-lg) var(--space-md) var(--space-lg);
		text-align: center;
	}

	.hero__image-wrapper {
		display: grid;
		gap: 0.25rem;
		justify-items: center;
		margin-top: auto;
	}

	.hero__image {
		/* Высота картинки-логотипа привязана к высоте экрана: так hero остаётся
		   ровно 70vh на любом мониторе и не «разъезжается» вниз. */
		height: clamp(88px, 17vh, 190px);
		width: auto;
		max-width: min(90vw, 620px);
		object-fit: contain;
	}

	.hero__subtitle {
		margin: 0;
		color: var(--color-on-primary);
		font-family: var(--font-display);
		font-size: clamp(1.5rem, 3vw, 2.25rem);
		font-weight: var(--font-weight-black);
		line-height: 1.1;
		text-shadow: 0 12px 36px rgb(0 0 0 / 0.45);
	}

	.hero__title {
		max-width: 18ch;
		color: var(--color-on-primary);
		font-family: var(--font-display);
		font-size: var(--font-size-2xl);
		font-weight: var(--font-weight-black);
		line-height: 1.02;
		text-shadow: 0 18px 48px rgb(0 0 0 / 0.38);
		margin-top: auto;
	}

	.hero__tagline {
		max-width: 46ch;
		margin: 0;
		color: var(--color-on-primary);
		font-size: clamp(1rem, 1.6vw, 1.15rem);
		font-weight: 500;
		line-height: 1.5;
		text-wrap: balance;
		text-shadow: 0 8px 28px rgb(0 0 0 / 0.55);
		opacity: 0.94;
	}

	.hero__action {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		padding: 0.7rem 1.5rem;
		border: 1px solid rgb(255 255 255 / 0.55);
		border-radius: var(--radius-pill);
		background: rgb(255 255 255 / 0.1);
		backdrop-filter: blur(6px);
		color: var(--color-on-primary);
		font-family: var(--font-display);
		font-size: var(--font-size-sm);
		font-weight: var(--font-weight-bold);
		line-height: 1;
		text-decoration: none;
		transition:
			background-color var(--duration-fast),
			border-color var(--duration-fast),
			color var(--duration-fast),
			transform var(--duration-fast);
	}

	.hero__action:hover {
		border-color: transparent;
		background: var(--color-on-primary);
		color: var(--color-primary-strong);
		transform: translateY(-1px);
	}
</style>

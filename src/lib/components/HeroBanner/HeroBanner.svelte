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
		--hero-gradient-dark: linear-gradient(160deg, #4f7b8d 0%, #45707f 55%, #39626f 100%);

		position: relative;
		display: grid;
		min-height: min(70vh, 640px);
		/* Слой изображения лежит поверх градиента и перекрывает его, как только файл
		   загрузился. Пока картинка грузится или недоступна, виден тёмный градиент —
		   белые надписи прозрачного хедера читаются на нём контрастно. */
		background-color: #45707f;
		background-position: center;
		background-size: cover;
		background-repeat: no-repeat;
		isolation: isolate;
	}

	.hero_compact {
		min-height: min(46vh, 420px);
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
		gap: var(--space-md);
		padding: calc(var(--space-xl) + 2rem) var(--space-md) var(--space-xl);
		text-align: center;
	}

	.hero__image-wrapper {
		display: grid;
		gap: 0.25rem;
		justify-items: center;
		margin-top: auto;
	}

	.hero__image {
		width: min(90vw, 560px);
		height: auto;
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

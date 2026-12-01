<script>
	import { pullDirection } from 'babrs-ui';

	/**
	 * Карусель фотографий товара: стрелки, миниатюры, свайп и клавиши со стрелками.
	 *
	 * @typedef {Object} Props
	 * @property {Array<{src: string, alt: string}>} images
	 * @property {string} [caption]
	 * @property {string} [label] - aria-label карусели
	 * @property {boolean} [hero] - На узких экранах разворачивать фото на всю высоту экрана
	 */

	/** @type {Props} */
	let { images = [], caption = '', label = 'Фотографии товара', hero = false } = $props();

	let active = $state(0);

	const total = $derived(images.length);
	const current = $derived(images[active] ?? images[0]);

	/** @param {number} step */
	function move(step) {
		if (total < 2) return;
		active = (active + step + total) % total;
	}

	/** @param {KeyboardEvent} event */
	function onKeydown(event) {
		if (event.key === 'ArrowRight') {
			event.preventDefault();
			move(1);
		}
		if (event.key === 'ArrowLeft') {
			event.preventDefault();
			move(-1);
		}
	}

	/** @param {{ direction: string, axis: string }} gesture */
	function handleGesture({ direction, axis }) {
		if (axis !== 'x') return;
		move(direction === 'left' ? 1 : -1);
	}
</script>

<figure class="gallery" class:gallery_hero={hero} aria-label={label} role="group" onkeydown={onKeydown}>
	<div
		class="gallery__stage"
		{@attach pullDirection({ onswipe: handleGesture, threshold: 36, preventScroll: false, touchAction: 'pan-y' })}
	>
		<img
			class="gallery__image"
			src={current.src}
			alt={current.alt}
			loading="eager"
			decoding="async"
			width="900"
			height="1200"
		/>

		{#if total > 1}
			<button class="gallery__nav gallery__nav_prev" type="button" aria-label="Предыдущее фото" onclick={() => move(-1)}>
				<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
					<path d="M15 5 8 12l7 7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
				</svg>
			</button>
			<button class="gallery__nav gallery__nav_next" type="button" aria-label="Следующее фото" onclick={() => move(1)}>
				<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
					<path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
				</svg>
			</button>
			<p class="gallery__counter" aria-live="polite">{active + 1} / {total}</p>
		{/if}
	</div>

	{#if total > 1}
		<div class="gallery__thumbs" role="tablist" aria-label="Все фотографии">
			{#each images as image, index (image.src)}
				<button
					class="gallery__thumb"
					class:gallery__thumb_active={index === active}
					type="button"
					role="tab"
					aria-selected={index === active}
					aria-label={image.alt}
					onclick={() => (active = index)}
				>
					<img src={image.src} alt="" aria-hidden="true" loading="lazy" decoding="async" />
				</button>
			{/each}
		</div>
	{/if}

	{#if caption}
		<figcaption class="gallery__caption">{caption}</figcaption>
	{/if}
</figure>

<style>
	.gallery {
		display: grid;
		gap: var(--space-sm);
		margin: 0;
	}

	.gallery__stage {
		position: relative;
		overflow: hidden;
		border: 1px solid var(--color-border);
		border-radius: var(--radius-xl);
		background: var(--color-bg-alt);
		touch-action: pan-y;
	}

	/* Все фотографии товара сведены к вертикальному кадру 3:4 — сетка и миниатюры не «прыгают». */
	.gallery__image {
		display: block;
		width: 100%;
		/* height в разметке нужен как подсказка для браузера, но размер задаёт кадр 3:4. */
		height: auto;
		aspect-ratio: 3 / 4;
		object-fit: cover;
	}

	/* Стрелки листания: без подложки и рамки, только полупрозрачный шеврон. */
	.gallery__nav {
		position: absolute;
		top: 50%;
		transform: translateY(-50%);
		display: grid;
		place-items: center;
		width: 3rem;
		height: 3rem;
		padding: 0;
		border: 0;
		border-radius: 50%;
		background: none;
		color: var(--color-text);
		opacity: 0.45;
		cursor: pointer;
		transition: opacity var(--duration-fast, 120ms);
	}

	.gallery__nav svg {
		width: 2rem;
		height: 2rem;
		filter: drop-shadow(0 1px 2px rgb(0 0 0 / 0.18));
	}

	.gallery__nav:hover,
	.gallery__nav:focus-visible {
		opacity: 0.9;
	}

	.gallery__nav:focus-visible {
		outline: 2px solid currentColor;
		outline-offset: -4px;
	}

	.gallery__nav_prev {
		left: 0.15rem;
	}

	.gallery__nav_next {
		right: 0.15rem;
	}

	.gallery__counter {
		position: absolute;
		right: var(--space-sm);
		bottom: var(--space-sm);
		margin: 0;
		padding: 0.2rem 0.55rem;
		border-radius: var(--radius-pill);
		background: color-mix(in srgb, var(--color-text) 45%, transparent);
		color: #fff;
		font-size: var(--font-size-xs);
		font-weight: var(--font-weight-bold);
		backdrop-filter: blur(4px);
	}

	/* Миниатюры: квадратные, без подложки и рамки вокруг изображения. */
	.gallery__thumbs {
		display: grid;
		grid-template-columns: repeat(4, minmax(0, 1fr));
		gap: 0.4rem;
	}

	.gallery__thumb {
		padding: 0;
		overflow: hidden;
		border: 0;
		border-radius: var(--radius-md);
		background: none;
		cursor: pointer;
		opacity: 0.55;
		transition: opacity var(--duration-fast, 120ms);
	}

	.gallery__thumb img {
		display: block;
		width: 100%;
		aspect-ratio: 1 / 1;
		object-fit: cover;
	}

	.gallery__thumb:hover,
	.gallery__thumb:focus-visible {
		opacity: 0.85;
	}

	/* Активная миниатюра — обводка кольцом, сетка не сдвигается. */
	.gallery__thumb_active {
		opacity: 1;
		box-shadow: 0 0 0 2px var(--color-primary);
	}

	.gallery__caption {
		color: var(--color-text-muted);
		font-size: var(--font-size-xs);
		text-align: center;
	}

	@media (max-width: 640px) {
		.gallery__nav {
			width: 2.5rem;
			height: 2.5rem;
		}

		.gallery__nav svg {
			width: 1.75rem;
			height: 1.75rem;
		}
	}

	/* Мобильный hero: фото товара уходит под прозрачную шапку и занимает весь экран. */
	@media (max-width: 767px) {
		.gallery_hero {
			position: relative;
			/* Фото и миниатюры живут в одной grid-ячейке: миниатюры ложатся поверх кадра,
			   а подпись остаётся в собственной строке и не перекрывается. */
			display: grid;
			grid-template-columns: minmax(0, 1fr);
			gap: 0;
		}

		/* Главное фото на всю ширину, пропорция 3:4 — без обрезки под экран. */
		.gallery_hero .gallery__stage {
			grid-area: 1 / 1;
			border: 0;
			border-radius: 0;
			background: var(--color-text);
			height: auto;
			aspect-ratio: 3 / 4;
		}

		.gallery_hero .gallery__image {
			height: 100%;
			aspect-ratio: 3 / 4;
			object-fit: cover;
			object-position: center;
		}

		/* Затемнение под шапкой: белые надписи остаются читаемыми на светлых кадрах. */
		.gallery_hero .gallery__stage::before {
			content: '';
			position: absolute;
			inset: 0 0 auto;
			z-index: 1;
			height: 10rem;
			background: linear-gradient(to bottom, rgb(8 20 26 / 0.55), transparent);
			pointer-events: none;
		}

		/* Миниатюры прижаты к низу кадра (та же grid-ячейка), без подложки — только тень. */
		.gallery_hero .gallery__thumbs {
			grid-area: 1 / 1;
			align-self: end;
			justify-self: center;
			z-index: 2;
			width: 100%;
			max-width: 100%;
			margin-block-end: var(--space-md);
			padding-inline: var(--page-pad, 1rem);
			grid-template-columns: repeat(4, minmax(0, 3.25rem));
			justify-content: center;
			border: 0;
			background: none;
			backdrop-filter: none;
		}

		.gallery_hero .gallery__thumb {
			border-radius: var(--radius-sm, 0.35rem);
			opacity: 0.7;
			filter: drop-shadow(0 2px 6px rgb(0 0 0 / 0.45));
		}

		.gallery_hero .gallery__thumb_active {
			opacity: 1;
		}

		.gallery_hero .gallery__thumb_active {
			box-shadow: 0 0 0 2px #fff;
		}

		/* Подпись под кадром: своя строка, воздух по краям, читаемый размер. */
		.gallery_hero .gallery__caption {
			grid-area: 2 / 1;
			padding: var(--space-sm) var(--page-pad, 1rem) 0;
			color: var(--color-text-muted);
			font-size: var(--font-size-sm);
			line-height: 1.45;
			text-align: center;
		}

		.gallery_hero .gallery__nav {
			z-index: 2;
			color: #fff;
			opacity: 0.6;
		}

		.gallery_hero .gallery__nav:hover,
		.gallery_hero .gallery__nav:focus-visible {
			opacity: 1;
		}

		/* На весь экран счётчик не нужен: миниатюры и так показывают, где мы. */
		.gallery_hero .gallery__counter {
			display: none;
		}
	}
</style>

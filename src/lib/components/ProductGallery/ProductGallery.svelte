<script>
	/**
	 * Карусель фотографий товара: стрелки, миниатюры, свайп и клавиши со стрелками.
	 * Тап по фото открывает полноэкранный просмотр на чёрном фоне с подписью снизу.
	 *
	 * @typedef {Object} GalleryImage
	 * @property {string} src
	 * @property {string} alt
	 * @property {string} [caption] - Подпись именно к этому кадру
	 *
	 * @typedef {Object} Props
	 * @property {Array<GalleryImage>} images
	 * @property {string} [caption] - Запасная подпись, если у кадра своей нет
	 * @property {string} [label] - aria-label карусели
	 * @property {boolean} [hero] - На узких экранах развернуть фото на всю высоту экрана
	 */

	/** @type {Props} */
	let { images = [], caption = '', label = 'Фотографии товара', hero = false } = $props();

	/** Порог горизонтального свайпа и предел для тапа (в пикселях) и время тапа (мс). */
	const SWIPE_DISTANCE = 40;
	const TAP_SLOP = 10;
	const TAP_TIME = 350;

	let active = $state(0);
	let lightboxOpen = $state(false);
	/** @type {HTMLElement | null} */
	let zoomButton = $state(null);
	/** @type {HTMLButtonElement | null} */
	let lightboxClose = $state(null);

	const total = $derived(images.length);
	const current = $derived(images[active] ?? images[0]);
	const currentCaption = $derived(current?.caption || caption);

	/** @param {number} step */
	function move(step) {
		if (total < 2) return;
		active = (active + step + total) % total;
	}

	function openLightbox() {
		if (total === 0) return;
		lightboxOpen = true;
	}

	function closeLightbox() {
		lightboxOpen = false;
		zoomButton?.focus({ preventScroll: true });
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

	/**
	 * Жесты указателя. Свайп (смещение по горизонтали) листает фото,
	 * короткое касание без смещения считается тапом. Нажатия на кнопки и ссылки
	 * жестами не считаются, поэтому стрелки и миниатюры работают как обычно.
	 * @type {{ id: number, x: number, y: number, t: number } | null}
	 */
	let gesture = null;

	/** @param {PointerEvent} event */
	function pointerDown(event) {
		if (event.pointerType === 'mouse' && event.button !== 0) return;
		if (/** @type {Element} */ (event.target).closest('button, a')) {
			gesture = null;
			return;
		}
		gesture = { id: event.pointerId, x: event.clientX, y: event.clientY, t: performance.now() };
	}

	/**
	 * @param {PointerEvent} event
	 * @param {(event: PointerEvent) => void} [ontap]
	 */
	function pointerEnd(event, ontap) {
		if (!gesture || gesture.id !== event.pointerId) return;
		const dx = event.clientX - gesture.x;
		const dy = event.clientY - gesture.y;
		const dt = performance.now() - gesture.t;
		gesture = null;

		if (Math.abs(dx) >= SWIPE_DISTANCE && Math.abs(dx) > Math.abs(dy)) {
			move(dx < 0 ? 1 : -1);
			return;
		}
		if (ontap && Math.abs(dx) <= TAP_SLOP && Math.abs(dy) <= TAP_SLOP && dt <= TAP_TIME) {
			ontap(event);
		}
	}

	function pointerCancel() {
		gesture = null;
	}

	/** Блокируем прокрутку страницы и слушаем клавиши, пока открыт просмотр. */
	$effect(() => {
		if (!lightboxOpen) return;

		const previousOverflow = document.body.style.overflow;
		document.body.style.overflow = 'hidden';
		lightboxClose?.focus({ preventScroll: true });

		/** @param {KeyboardEvent} event */
		const onKey = (event) => {
			if (event.key === 'Escape') closeLightbox();
			if (event.key === 'ArrowRight') move(1);
			if (event.key === 'ArrowLeft') move(-1);
		};
		window.addEventListener('keydown', onKey);

		return () => {
			document.body.style.overflow = previousOverflow;
			window.removeEventListener('keydown', onKey);
		};
	});

	/** Переносим просмотр в конец body: фиксированное окно не должно зависеть от трансформов секций. @param {HTMLElement} node */
	function portal(node) {
		document.body.append(node);
		return {
			destroy() {
				node.remove();
			}
		};
	}
</script>

<figure class="gallery" class:gallery_hero={hero} aria-label={label} role="group" onkeydown={onKeydown}>
	<div
		class="gallery__stage"
		onpointerdown={pointerDown}
		onpointerup={(event) => pointerEnd(event, openLightbox)}
		onpointercancel={pointerCancel}
		onpointerleave={pointerCancel}
	>
		{#key active}
			<img
				class="gallery__image"
				src={current.src}
				alt={current.alt}
				loading="eager"
				decoding="async"
				draggable="false"
				width="900"
				height="1200"
			/>
		{/key}

		<button
			class="gallery__zoom"
			type="button"
			aria-label="Открыть фото на весь экран"
			bind:this={zoomButton}
			onclick={openLightbox}
		>
			<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
				<path
					d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"
					fill="none"
					stroke="currentColor"
					stroke-width="2"
					stroke-linecap="round"
					stroke-linejoin="round"
				/>
			</svg>
		</button>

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

	{#if currentCaption}
		{#key active}
			<figcaption class="gallery__caption">{currentCaption}</figcaption>
		{/key}
	{/if}
</figure>

{#if lightboxOpen && total > 0}
	<div use:portal class="lightbox" role="dialog" aria-modal="true" aria-label="Просмотр фото: {current.alt}">
		<div class="lightbox__top">
			<p class="lightbox__counter" aria-live="polite">{active + 1} / {total}</p>
			<button class="lightbox__close" type="button" aria-label="Закрыть просмотр" bind:this={lightboxClose} onclick={closeLightbox}>
				<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
					<path d="M6 6l12 12M18 6 6 18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
				</svg>
			</button>
		</div>

		<!-- Область фото: свайп листает кадры, тап по пустому месту закрывает просмотр, тап по самому фото ничего не делает. -->
		<div
			class="lightbox__media"
			onpointerdown={pointerDown}
			onpointerup={(event) =>
				pointerEnd(event, (tap) => {
					if (!/** @type {Element} */ (tap.target).closest('.lightbox__image')) closeLightbox();
				})}
			onpointercancel={pointerCancel}
			onpointerleave={pointerCancel}
		>
			{#key active}
				<img class="lightbox__image" src={current.src} alt={current.alt} decoding="async" draggable="false" />
			{/key}

			{#if total > 1}
				<button class="lightbox__nav lightbox__nav_prev" type="button" aria-label="Предыдущее фото" onclick={() => move(-1)}>
					<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
						<path d="M15 5 8 12l7 7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
					</svg>
				</button>
				<button class="lightbox__nav lightbox__nav_next" type="button" aria-label="Следующее фото" onclick={() => move(1)}>
					<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
						<path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
					</svg>
				</button>
			{/if}
		</div>

		{#if currentCaption}
			{#key active}
				<p class="lightbox__caption">{currentCaption}</p>
			{/key}
		{/if}
	</div>
{/if}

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
		animation: caption-in var(--duration-base, 240ms) var(--easing-standard, ease-out) both;
	}

	/* Кнопка «на весь экран» — внизу слева, чтобы не уходить под прозрачную шапку на мобильном. */
	.gallery__zoom {
		position: absolute;
		left: var(--space-sm);
		bottom: var(--space-sm);
		z-index: 3;
		display: grid;
		place-items: center;
		width: 2.25rem;
		height: 2.25rem;
		padding: 0;
		border: 0;
		border-radius: 50%;
		background: color-mix(in srgb, var(--color-text) 45%, transparent);
		color: #fff;
		cursor: zoom-in;
		backdrop-filter: blur(4px);
	}

	.gallery__zoom svg {
		width: 1.15rem;
		height: 1.15rem;
	}

	.gallery__zoom:focus-visible {
		outline: 2px solid #fff;
		outline-offset: 2px;
	}

	.gallery__image {
		animation: image-in var(--duration-base, 240ms) var(--easing-standard, ease-out) both;
		cursor: zoom-in;
	}

	/* Полноэкранный просмотр: чёрный фон, фото по центру, подпись снизу. */
	.lightbox {
		position: fixed;
		inset: 0;
		z-index: 1000;
		display: grid;
		grid-template-rows: auto minmax(0, 1fr) auto;
		background: #000;
		color: #fff;
		overscroll-behavior: contain;
		animation: fade-in 200ms ease-out both;
	}

	.lightbox__top {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: var(--space-sm);
		padding: calc(var(--space-sm) + env(safe-area-inset-top, 0px)) var(--space-md) var(--space-sm);
	}

	.lightbox__counter {
		margin: 0;
		color: rgb(255 255 255 / 0.8);
		font-size: var(--font-size-sm);
		font-weight: var(--font-weight-bold);
		font-variant-numeric: tabular-nums;
	}

	.lightbox__close {
		display: grid;
		place-items: center;
		width: 2.75rem;
		height: 2.75rem;
		padding: 0;
		border: 0;
		border-radius: 50%;
		background: rgb(255 255 255 / 0.12);
		color: #fff;
		cursor: pointer;
	}

	.lightbox__close svg {
		width: 1.5rem;
		height: 1.5rem;
	}

	.lightbox__close:focus-visible,
	.lightbox__nav:focus-visible {
		outline: 2px solid #fff;
		outline-offset: 2px;
	}

	/* Область фото: pan-y оставляет вертикальный скролл странице, а горизонталь забирает свайп. */
	.lightbox__media {
		position: relative;
		min-height: 0;
		overflow: hidden;
		touch-action: pan-y;
		user-select: none;
		-webkit-user-select: none;
	}

	.lightbox__image {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		object-fit: contain;
		-webkit-user-drag: none;
		animation: image-in var(--duration-base, 240ms) var(--easing-standard, ease-out) both;
	}

	.lightbox__nav {
		position: absolute;
		top: 50%;
		z-index: 1;
		display: grid;
		place-items: center;
		width: 2.75rem;
		height: 2.75rem;
		padding: 0;
		border: 0;
		border-radius: 50%;
		background: rgb(255 255 255 / 0.12);
		color: #fff;
		transform: translateY(-50%);
		cursor: pointer;
	}

	.lightbox__nav svg {
		width: 1.6rem;
		height: 1.6rem;
	}

	.lightbox__nav_prev {
		left: var(--space-sm);
	}

	.lightbox__nav_next {
		right: var(--space-sm);
	}

	.lightbox__caption {
		margin: 0;
		padding: var(--space-md) var(--space-lg) calc(var(--space-lg) + env(safe-area-inset-bottom, 0px));
		color: rgb(255 255 255 / 0.9);
		font-size: var(--font-size-sm);
		line-height: 1.5;
		text-align: center;
		text-wrap: balance;
		animation: caption-in var(--duration-base, 240ms) var(--easing-standard, ease-out) both;
	}

	@keyframes caption-in {
		from {
			opacity: 0;
			transform: translateY(4px);
		}
	}

	@keyframes image-in {
		from {
			opacity: 0.35;
		}
	}

	@keyframes fade-in {
		from {
			opacity: 0;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.gallery__caption,
		.gallery__image,
		.lightbox,
		.lightbox__image,
		.lightbox__caption {
			animation: none;
		}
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

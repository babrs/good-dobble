<script>
	/**
	 * Карусель фотографий товара: стрелки, миниатюры, свайп и клавиши со стрелками.
	 *
	 * @typedef {Object} Props
	 * @property {Array<{src: string, alt: string}>} images
	 * @property {string} [caption]
	 * @property {string} [label] - aria-label карусели
	 */

	/** @type {Props} */
	let { images = [], caption = '', label = 'Фотографии товара' } = $props();

	let active = $state(0);
	let touchStartX = $state(0);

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

	/** @param {TouchEvent} event */
	function onTouchStart(event) {
		touchStartX = event.touches[0].clientX;
	}

	/** @param {TouchEvent} event */
	function onTouchEnd(event) {
		const delta = event.changedTouches[0].clientX - touchStartX;
		if (Math.abs(delta) < 48) return;
		move(delta < 0 ? 1 : -1);
	}
</script>

<figure
	class="gallery"
	aria-label={label}
	role="group"
	onkeydown={onKeydown}
	ontouchstart={onTouchStart}
	ontouchend={onTouchEnd}
>
	<div class="gallery__stage">
		<img
			class="gallery__image"
			src={current.src}
			alt={current.alt}
			loading="eager"
			decoding="async"
			width="720"
			height="720"
		/>

		{#if total > 1}
			<button class="gallery__nav gallery__nav_prev" type="button" aria-label="Предыдущее фото" onclick={() => move(-1)}>
				‹
			</button>
			<button class="gallery__nav gallery__nav_next" type="button" aria-label="Следующее фото" onclick={() => move(1)}>
				›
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

	.gallery__image {
		display: block;
		width: 100%;
		aspect-ratio: 1 / 1;
		object-fit: cover;
	}

	.gallery__nav {
		position: absolute;
		top: 50%;
		transform: translateY(-50%);
		width: 2.75rem;
		height: 2.75rem;
		border: 1px solid var(--color-border);
		border-radius: 50%;
		background: color-mix(in srgb, var(--color-surface) 88%, transparent);
		color: var(--color-text);
		font-size: 1.5rem;
		line-height: 1;
		cursor: pointer;
		backdrop-filter: blur(6px);
		transition:
			background var(--duration-fast, 120ms),
			color var(--duration-fast, 120ms);
	}

	.gallery__nav:hover {
		background: var(--color-surface);
		color: var(--color-primary);
	}

	.gallery__nav_prev {
		left: var(--space-sm);
	}

	.gallery__nav_next {
		right: var(--space-sm);
	}

	.gallery__counter {
		position: absolute;
		right: var(--space-sm);
		bottom: var(--space-sm);
		margin: 0;
		padding: 0.25rem 0.6rem;
		border-radius: var(--radius-pill);
		background: color-mix(in srgb, var(--color-text) 70%, transparent);
		color: #fff;
		font-size: var(--font-size-xs);
		font-weight: var(--font-weight-bold);
	}

	.gallery__thumbs {
		display: grid;
		grid-template-columns: repeat(4, minmax(0, 1fr));
		gap: 0.4rem;
	}

	.gallery__thumb {
		padding: 0;
		overflow: hidden;
		border: 2px solid transparent;
		border-radius: var(--radius-md);
		background: none;
		cursor: pointer;
		opacity: 0.6;
		transition:
			opacity var(--duration-fast, 120ms),
			border-color var(--duration-fast, 120ms);
	}

	.gallery__thumb img {
		display: block;
		width: 100%;
		aspect-ratio: 1 / 1;
		object-fit: cover;
	}

	.gallery__thumb:hover,
	.gallery__thumb_active {
		opacity: 1;
	}

	.gallery__thumb_active {
		border-color: var(--color-primary);
	}

	.gallery__caption {
		color: var(--color-text-muted);
		font-size: var(--font-size-xs);
		text-align: center;
	}

	@media (max-width: 640px) {
		.gallery__nav {
			width: 2.25rem;
			height: 2.25rem;
			font-size: 1.25rem;
		}
	}
</style>

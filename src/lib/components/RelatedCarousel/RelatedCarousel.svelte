<script>
	/**
	 * Карусель карточек: в центре одна карточка, по краям видны соседние.
	 * Листается свайпом (нативный горизонтальный скролл со снапом), стрелками и клавиатурой.
	 *
	 * @typedef {Object} Item
	 * @property {string} slug
	 * @property {string} href
	 * @property {string} cover
	 * @property {string} alt
	 * @property {string} name
	 * @property {string} price
	 *
	 * @typedef {Object} Props
	 * @property {Array<Item>} items
	 * @property {string} [label]
	 */

	/** @type {Props} */
	let { items = [], label = 'Карусель' } = $props();

	/** @type {HTMLDivElement | undefined} */
	let track = $state();

	let current = $state(0);

	/** Карточки карусели в порядке разметки. */
	const slides = () => (track ? Array.from(track.querySelectorAll('.carousel__slide')) : []);

	/** Шаг прокрутки — ширина карточки с учётом зазора. */
	function step() {
		if (!track) return 0;
		const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
		const width = slides()[0]?.getBoundingClientRect().width ?? 0;
		return width + gap;
	}

	/** @param {number} direction */
	function scrollByCards(direction) {
		if (!track) return;
		track.scrollBy({ left: step() * direction, behavior: 'smooth' });
	}

	/** Подсветка карточки, которая стоит в центре карусели. */
	function updateActive() {
		if (!track) return;
		const middle = track.scrollLeft + track.clientWidth / 2;
		let best = 0;
		let bestDistance = Number.POSITIVE_INFINITY;
		slides().forEach((slide, index) => {
			const center = slide.offsetLeft + slide.offsetWidth / 2;
			const distance = Math.abs(center - middle);
			if (distance < bestDistance) {
				bestDistance = distance;
				best = index;
			}
		});
		current = best;
	}

	/** @param {KeyboardEvent} event */
	function onKeydown(event) {
		if (event.key === 'ArrowRight') {
			event.preventDefault();
			scrollByCards(1);
		}
		if (event.key === 'ArrowLeft') {
			event.preventDefault();
			scrollByCards(-1);
		}
	}
</script>

<div class="carousel" aria-label={label} role="group">
	<button
		class="carousel__nav carousel__nav_prev"
		type="button"
		aria-label="Предыдущие выпуски"
		disabled={current === 0}
		onclick={() => scrollByCards(-1)}
	>
		<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
			<path d="M15 5 8 12l7 7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
		</svg>
	</button>

	<div
		class="carousel__track"
		bind:this={track}
		onscroll={updateActive}
		onkeydown={onKeydown}
>
		{#each items as item, index (item.slug)}
			<a
				class="carousel__slide"
				class:carousel__slide_active={index === current}
				href={item.href}
				aria-label={item.name}
			>
				<img
					class="carousel__image"
					src={item.cover}
					alt={item.alt}
					loading="lazy"
					decoding="async"
					width="900"
					height="1200"
				/>
				<span class="carousel__name">{item.name}</span>
				<span class="carousel__price">{item.price}</span>
			</a>
		{/each}
	</div>

	<button
		class="carousel__nav carousel__nav_next"
		type="button"
		aria-label="Следующие выпуски"
		disabled={current >= items.length - 1}
		onclick={() => scrollByCards(1)}
	>
		<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
			<path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
		</svg>
	</button>
</div>

<style>
	.carousel {
		position: relative;
		/* Не даём длинной ленте распирать родительскую сетку по min-content. */
		min-width: 0;
	}

	/* Горизонтальная лента со снапом: карточка в центре, соседние выглядывают по краям. */
	.carousel__track {
		min-width: 0;
		/* Ширина карточки в абсолютных единицах: процентный flex-basis считается
		   от content-box трека и не совпадает с отступом центрирования. */
		--slide-width: min(67vw, 17rem);
		display: flex;
		gap: var(--space-md);
		overflow-x: auto;
		scroll-snap-type: x mandatory;
		scroll-behavior: smooth;
		scrollbar-width: none;
		overscroll-behavior-x: contain;
		/* Боковые отступы = половина свободного места, поэтому и крайние карточки встают в центр. */
		padding-inline: calc(50% - var(--slide-width) / 2);
		padding-block: 0.25rem 0.75rem;
	}

	.carousel__track::-webkit-scrollbar {
		display: none;
	}

	.carousel__slide {
		display: grid;
		gap: 0.35rem;
		flex: 0 0 var(--slide-width);
		scroll-snap-align: center;
		padding: var(--space-sm);
		border: 1px solid var(--color-border);
		border-radius: var(--radius-lg);
		background: var(--color-surface);
		color: inherit;
		text-decoration: none;
		opacity: 0.6;
		transform: scale(0.94);
		transition:
			opacity var(--duration-normal),
			transform var(--duration-normal),
			box-shadow var(--duration-normal);
	}

	.carousel__slide_active {
		opacity: 1;
		transform: none;
		box-shadow: var(--shadow-sm);
	}

	.carousel__slide:hover {
		opacity: 1;
	}

	.carousel__image {
		display: block;
		width: 100%;
		height: auto;
		aspect-ratio: 3 / 4;
		object-fit: cover;
		border-radius: var(--radius-md);
	}

	.carousel__name {
		font-family: var(--font-display);
		font-size: var(--font-size-md);
		font-weight: var(--font-weight-bold);
	}

	.carousel__price {
		color: var(--color-text-muted);
		font-size: var(--font-size-sm);
	}

	/* Стрелки — как в галерее товара: без подложки, полупрозрачные. */
	.carousel__nav {
		display: none;
		position: absolute;
		top: 50%;
		z-index: 2;
		place-items: center;
		width: 2.75rem;
		height: 2.75rem;
		padding: 0;
		border: 0;
		border-radius: 50%;
		background: none;
		color: var(--color-text);
		opacity: 0.4;
		cursor: pointer;
		transform: translateY(-50%);
		transition: opacity var(--duration-fast, 120ms);
	}

	.carousel__nav svg {
		width: 2rem;
		height: 2rem;
	}

	.carousel__nav:hover:not(:disabled),
	.carousel__nav:focus-visible {
		opacity: 0.85;
	}

	.carousel__nav:disabled {
		opacity: 0.15;
		cursor: default;
	}

	.carousel__nav_prev {
		left: -0.5rem;
	}

	.carousel__nav_next {
		right: -0.5rem;
	}

	@media (min-width: 768px) {
		.carousel__track {
			--slide-width: 20rem;
		}

		.carousel__nav {
			display: grid;
		}
	}

</style>

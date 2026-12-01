<script>
	/**
	 * Карусель карточек: в центре одна карточка, по краям видны соседние.
	 * Листается свайпом (нативный горизонтальный скролл со снапом), стрелками и клавиатурой.
	 *
	 * Масштаб и прозрачность каждой карточки считаются непрерывно от расстояния до центра
	 * и передаются в CSS через переменную `--t` (1 — карточка в центре, 0 — на краю).
	 * Так увеличение идёт плавно за пальцем/колесом, без ступенчатого переключения класса.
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

			/* Плавный прогресс: 1 в центре, 0 — на расстоянии ~шага прокрутки. */
			const reach = Math.max(slide.offsetWidth * 0.9, 1);
			const t = Math.min(1, Math.max(0, 1 - distance / reach));
			slide.style.setProperty('--t', t.toFixed(3));
		});

		if (best !== current) current = best;
	}

	/* Скролл приходит пачками — пересчитываем не чаще одного раза на кадр. */
	let frame = 0;
	function onScroll() {
		if (frame) return;
		frame = requestAnimationFrame(() => {
			frame = 0;
			updateActive();
		});
	}

	$effect(() => {
		if (!track) return;
		/* Зависимость от количества карточек: пересчитать после смены списка. */
		void items.length;

		updateActive();
		const observer = new ResizeObserver(() => updateActive());
		observer.observe(track);

		return () => {
			observer.disconnect();
			if (frame) cancelAnimationFrame(frame);
		};
	});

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
		onscroll={onScroll}
		onkeydown={onKeydown}
	>
		{#each items as item, index (item.slug)}
			<a
				class="carousel__slide"
				class:carousel__slide_active={index === current}
				href={item.href}
				aria-label="{item.name}, {item.price}"
			>
				<img
					class="carousel__image"
					src={item.cover}
					alt={item.alt}
					loading="lazy"
					decoding="async"
					width="800"
					height="800"
				/>
				<span class="carousel__body">
					<span class="carousel__name">{item.name}</span>
					<span class="carousel__price">{item.price}</span>
				</span>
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
	/* Регистрируем переменную прогресса как число: тогда CSS умеет её анимировать,
	   и масштаб карточки перестраивается между кадрами плавно, а не ступенькой. */
	@property --t {
		syntax: "<number>";
		inherits: false;
		initial-value: 0;
	}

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
		--slide-width: min(62vw, 15.5rem);
		--slide-gap: 0.75rem;
		display: flex;
		gap: var(--slide-gap);
		overflow-x: auto;
		scroll-snap-type: x mandatory;
		scroll-behavior: smooth;
		scrollbar-width: none;
		overscroll-behavior-x: contain;
		-webkit-overflow-scrolling: touch;
		/* Боковые отступы = половина свободного места, поэтому и крайние карточки встают в центр. */
		padding-inline: calc(50% - var(--slide-width) / 2);
		padding-block: 0.4rem 1rem;
	}

	.carousel__track::-webkit-scrollbar {
		display: none;
	}

	.carousel__slide {
		/* 1 — карточка в центре, 0 — ушла на край. Значение пишет скрипт. */
		--t: 0;
		display: grid;
		flex: 0 0 var(--slide-width);
		scroll-snap-align: center;
		overflow: hidden;
		border: 1px solid var(--color-border);
		border-radius: var(--radius-lg);
		background: var(--color-surface);
		color: inherit;
		text-decoration: none;
		/* Непрерывное масштабирование вместо ступенчатого переключения класса. */
		opacity: calc(0.55 + 0.45 * var(--t));
		transform: scale(calc(0.9 + 0.1 * var(--t)));
		transform-origin: center center;
		will-change: transform, opacity;
		box-shadow: 0 0 0 rgb(11 60 93 / 0);
		/* Непрерывные значения `--t` сглаживаем переходом: даже если снап докидывает
		   позицию за один кадр, карточка доезжает до нужного масштаба анимацией. */
		transition:
			--t var(--duration-fast, 160ms) linear,
			box-shadow var(--duration-base, 240ms) ease-out;
	}

	.carousel__slide_active {
		box-shadow: 0 10px 22px rgb(11 60 93 / 0.12);
	}

	/* Квадратный кроп: в исходных обложках сверху и снизу запечены градиентные полосы,
	   квадрат их отрезает и в кадре остаётся сам товар. */
	.carousel__image {
		display: block;
		width: 100%;
		height: auto;
		aspect-ratio: 1 / 1;
		object-fit: cover;
		object-position: center;
		background: var(--color-bg-alt);
	}

	.carousel__body {
		display: grid;
		align-content: start;
		gap: 0.15rem;
		padding: 0.5rem 0.6rem 0.65rem;
	}

	.carousel__name {
		display: -webkit-box;
		overflow: hidden;
		min-height: 2.5em;
		font-family: var(--font-display);
		font-size: var(--font-size-sm);
		font-weight: var(--font-weight-bold);
		line-height: 1.25;
		/* Не больше двух строк: длинные названия не рвут высоту карточки. */
		-webkit-box-orient: vertical;
		-webkit-line-clamp: 2;
	}

	.carousel__price {
		color: var(--color-text-muted);
		font-size: var(--font-size-sm);
	}

	/* Стрелки — как в галерее товара: без подложки, полупрозрачные. На телефоне не нужны. */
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
		transition: opacity var(--duration-fast, 160ms);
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
			--slide-width: 18rem;
			--slide-gap: var(--space-md);
		}

		.carousel__nav {
			display: grid;
		}

		.carousel__name {
			font-size: var(--font-size-md);
		}
	}

	/* Уважаем настройку «меньше движения»: карточки просто не масштабируются. */
	@media (prefers-reduced-motion: reduce) {
		.carousel__track {
			scroll-behavior: auto;
		}

		.carousel__slide {
			opacity: 1;
			transform: none;
		}
	}
</style>

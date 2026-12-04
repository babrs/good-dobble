/**
 * Общая механика горизонтальных каруселей карточек.
 *
 * Карусель — это лента со `scroll-snap-type: x mandatory` и центрирующим снапом:
 * активная карточка стоит в центре, соседние выглядывают по краям.
 * Прогресс каждой карточки пишется в CSS-переменную `--t`
 * (1 — карточка в центре, 0 — ушла на край), поэтому масштаб и прозрачность
 * меняются плавно за пальцем или колесом, а не ступенькой по классу.
 *
 * Механика живёт здесь, чтобы карусель на главной и карусели «других выпусков»
 * на страницах товаров вели себя одинаково и не дублировали код.
 */

/** Карточка карусели. */
const SLIDE_SELECTOR = '.carousel__slide';

/**
 * @param {HTMLElement} track
 * @returns {Array<HTMLElement>}
 */
export function carouselSlides(track) {
	return Array.from(track.querySelectorAll(SLIDE_SELECTOR));
}

/**
 * Шаг прокрутки: ширина карточки плюс зазор между карточками.
 * @param {HTMLElement} track
 */
export function carouselStep(track) {
	const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
	const width = carouselSlides(track)[0]?.getBoundingClientRect().width ?? 0;
	return width + gap;
}

/**
 * Сдвинуть ленту на одну карточку.
 * @param {HTMLElement} track
 * @param {number} direction 1 — вперёд, -1 — назад
 */
export function scrollCarousel(track, direction) {
	track.scrollBy({ left: carouselStep(track) * direction, behavior: 'smooth' });
}

/**
 * Центр карточки в координатах содержимого ленты.
 * Считаем через getBoundingClientRect, чтобы результат не зависел от того,
 * какой элемент оказался offsetParent.
 * @param {HTMLElement} track
 * @param {HTMLElement} slide
 */
function slideCenter(track, slide) {
	const trackRect = track.getBoundingClientRect();
	const rect = slide.getBoundingClientRect();
	return rect.left - trackRect.left + track.scrollLeft + rect.width / 2;
}

/**
 * Пересчитывает `--t` у всех карточек и возвращает индекс центральной.
 * @param {HTMLElement} track
 */
export function syncCarousel(track) {
	const slides = carouselSlides(track);
	if (!slides.length) return 0;

	const middle = track.scrollLeft + track.clientWidth / 2;
	let active = 0;
	let bestDistance = Number.POSITIVE_INFINITY;

	slides.forEach((slide, index) => {
		const distance = Math.abs(slideCenter(track, slide) - middle);

		if (distance < bestDistance) {
			bestDistance = distance;
			active = index;
		}

		/* Плавный прогресс: 1 в центре, 0 — на расстоянии ~шага прокрутки. */
		const reach = Math.max(slide.offsetWidth * 0.9, 1);
		const t = Math.min(1, Math.max(0, 1 - distance / reach));
		slide.style.setProperty('--t', t.toFixed(3));
	});

	return active;
}

/**
 * Обёртка над `centerSnap` в виде Svelte-attachment: `{@attach centerSnapAttach(opts)}`.
 * Опции лучше держать в стабильном объекте, иначе каждое пересоздание
 * выражения будет перезапускать наблюдение.
 *
 * @param {{ onactive?: (index: number) => void, keyboard?: boolean }} [options]
 * @returns {(node: HTMLElement) => () => void}
 */
export function centerSnapAttach(options = {}) {
	return (node) => centerSnap(node, options).destroy;
}

/**
 * Svelte-action: держит карусель в синхроне со скроллом и изменением размера
 * и сообщает наружу индекс центральной карточки (для стрелок).
 *
 * @param {HTMLElement} node
 * @param {{ onactive?: (index: number) => void, keyboard?: boolean }} [options]
 */
export function centerSnap(node, options = {}) {
	/** @type {((index: number) => void) | undefined} */
	let onactive = options.onactive;
	const keyboard = options.keyboard ?? true;
	let frame = 0;

	const report = () => {
		const active = syncCarousel(node);
		onactive?.(active);
	};

	const schedule = () => {
		if (frame) return;
		frame = requestAnimationFrame(() => {
			frame = 0;
			report();
		});
	};

	/** @param {KeyboardEvent} event */
	const onKeydown = (event) => {
		if (event.key === 'ArrowRight') {
			event.preventDefault();
			scrollCarousel(node, 1);
		}
		if (event.key === 'ArrowLeft') {
			event.preventDefault();
			scrollCarousel(node, -1);
		}
	};

	node.addEventListener('scroll', schedule, { passive: true });
	if (keyboard) node.addEventListener('keydown', onKeydown);

	const observer = new ResizeObserver(schedule);
	observer.observe(node);

	/* Первый замер — после раскладки, когда карточки уже получили ширину. */
	requestAnimationFrame(report);

	return {
		/** @param {{ onactive?: (index: number) => void, keyboard?: boolean }} [next] */
		update(next = {}) {
			onactive = next.onactive;
		},
		destroy() {
			node.removeEventListener('scroll', schedule);
			if (keyboard) node.removeEventListener('keydown', onKeydown);
			observer.disconnect();
			cancelAnimationFrame(frame);
		}
	};
}

<script>
	import Carousel from '$lib/components/Carousel/Carousel.svelte';

	/**
	 * Карусель «другие выпуски» внизу страницы товара.
	 * Вся механика — в общем компоненте Carousel и модуле `$lib/carousel`.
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
</script>

<Carousel {items} {label} slideWidth="min(62vw, 15.5rem)" gap="0.75rem">
	{#snippet slide(item)}
		<a class="card" href={item.href} aria-label="{item.name}, {item.price}">
			<img
				class="card__image"
				src={item.cover}
				alt={item.alt}
				loading="lazy"
				decoding="async"
				width="800"
				height="800"
			/>
			<span class="card__body">
				<span class="card__name">{item.name}</span>
				<span class="card__price">{item.price}</span>
			</span>
		</a>
	{/snippet}
</Carousel>

<style>
	.card {
		display: grid;
		align-content: start;
		overflow: hidden;
		height: 100%;
		border: 1px solid var(--color-border);
		border-radius: var(--radius-lg);
		background: var(--color-surface);
		color: inherit;
		text-decoration: none;
		box-shadow: 0 0 0 rgb(11 60 93 / 0);
		transition: box-shadow var(--duration-base, 240ms) ease-out;
	}

	:global(.carousel__slide_active) .card {
		box-shadow: 0 10px 22px rgb(11 60 93 / 0.12);
	}

	/* Квадратный кроп: в исходных обложках сверху и снизу запечены
	   градиентные полосы, квадрат их отрезает и в кадре остаётся сам товар. */
	.card__image {
		display: block;
		width: 100%;
		height: auto;
		aspect-ratio: 1 / 1;
		object-fit: cover;
		object-position: center;
		background: var(--color-bg-alt);
	}

	.card__body {
		display: grid;
		align-content: start;
		gap: 0.15rem;
		padding: 0.5rem 0.6rem 0.65rem;
	}

	.card__name {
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

	.card__price {
		color: var(--color-text-muted);
		font-size: var(--font-size-sm);
	}

	@media (min-width: 768px) {
		.card__name {
			font-size: var(--font-size-md);
		}
	}
</style>

<script>
	import { base } from '$app/paths';

	/**
	 * Акварельная подложка страницы: бесшовный тайл поверх мягкого градиента.
	 *
	 * Тайл собран скриптом `scripts/make-watercolor-tile.py` и лежит с альфа-каналом,
	 * поэтому спокойно ложится на любой градиент и не перекрывает текст.
	 * Родитель должен быть `position: relative` (обычно `isolation: isolate`).
	 *
	 * @typedef {Object} Props
	 * @property {number} [opacity] - Плотность краски
	 * @property {string} [gradient] - Градиент под тайлом
	 * @property {string} [tileSize] - Размер одного тайла
	 */

	/** @type {Props} */
	let {
		opacity = 1,
		gradient = 'linear-gradient(180deg, #fcf9f3 0%, #eef4f9 52%, #fbf6ef 100%)',
		tileSize = 'min(44rem, 86vw)'
	} = $props();

	const pattern = $derived(`url("${base}/images/dobble/baikal/watercolor-tile.webp")`);
</script>

<div
	class="wash"
	aria-hidden="true"
	style:opacity
	style:background-image="{pattern}, {gradient}"
	style:background-size="{tileSize} auto, cover"
></div>

<style>
	/* Слой уходит под контент секции: `z-index: -1` внутри изолированного контекста
	   родителя, поэтому текст и карточки остаются читаемыми поверх краски. */
	.wash {
		position: absolute;
		inset: calc(-1 * var(--space-md, 1rem)) calc(-1 * var(--wash-bleed, 2rem));
		z-index: -1;
		background-repeat: repeat, no-repeat;
		background-position: top center, center;
		pointer-events: none;
		/* Края тайла растворяем, чтобы паттерн не обрывался линией по границе секции. */
		mask-image: linear-gradient(180deg, transparent 0%, #000 12%, #000 88%, transparent 100%);
	}
</style>

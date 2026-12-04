<script>
	import { CardGrid, WashBackdrop } from '$lib/components';
	import SymbolPreview from './__components/SymbolPreview/index.js';
	import SymbolModal from './__components/SymbolModal/index.js';

	let { data } = $props();
	const game = $derived(data.game);

	let openIndex = $state(null);

	/** Время последнего свайпа: клик, прилетевший следом за жестом, не должен перебивать выбор. */
	let swipeAt = $state(0);

	const total = $derived(game.symbols.length);

	/** @param {number} index */
	function open(index) {
		if (Date.now() - swipeAt < 400) return;
		openIndex = index;
	}

	/** @param {number} index @param {'left' | 'right'} direction */
	function swipe(index, direction) {
		swipeAt = Date.now();
		const step = direction === 'left' ? 1 : -1;
		openIndex = (index + step + total) % total;
	}
</script>

<section class="container section" aria-labelledby="symbols-title">
	<WashBackdrop opacity={0.9} />

	<div class="section__head">
		<h1 class="section__title" id="symbols-title">Символы игры</h1>
		<p class="section__lead">
			57 символов с поверхности Байкала — каждый символ это одна карточка колоды. Нажмите на
			карточку, чтобы открыть описание. Стрелками и свайпом можно листать колоду.
		</p>
	</div>

	<CardGrid items={game.symbols} label="Символы игры Добрый Доббль «Байкал»" onopen={open}>
		{#snippet item(symbol, index)}
			<SymbolPreview {symbol} onswipe={(direction) => swipe(index, direction)} />
		{/snippet}
	</CardGrid>
</section>

{#if openIndex !== null}
	<SymbolModal symbols={game.symbols} index={openIndex} onchange={(next) => (openIndex = next)} onclose={() => (openIndex = null)} />
{/if}

<style>
	.section {
		display: grid;
		gap: var(--space-lg);
		padding-block: var(--space-xl) var(--space-xl);
	}

	.section__head {
		display: grid;
		gap: var(--space-xs);
		justify-items: start;
		text-align: left;
	}

	.section__title {
		margin: 0;
		font-family: var(--font-display);
		font-size: clamp(1.75rem, 3.5vw, 2.5rem);
		font-weight: var(--font-weight-black);
	}

	.section__lead {
		max-width: 60ch;
		margin: 0;
		color: var(--color-text-muted);
		font-size: var(--font-size-sm);
		line-height: 1.6;
		text-wrap: pretty;
	}
</style>

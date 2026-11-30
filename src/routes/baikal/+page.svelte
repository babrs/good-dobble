<script>
	import { base } from '$app/paths';
	import { CardGrid } from '$lib/components';
	import SymbolPreview from './__components/SymbolPreview/index.js';
	import SymbolModal from './__components/SymbolModal/index.js';

	let { data } = $props();
	const game = $derived(data.game);

	let openIndex = $state(null);
</script>

<header class="page-head container">
	<p class="page-head__eyebrow">Добрый Доббль «Байкал»</p>
	<h1 class="page-head__title">Символы игры</h1>
	<p class="page-head__lead">57 символов с поверхности Байкала. Каждый символ — одна карточка колоды.</p>
</header>

<section class="container section" aria-labelledby="symbols-title">
	<h2 class="section__title" id="symbols-title">Символы игры</h2>
	<p class="section__lead">Нажмите на карточку, чтобы открыть описание символа. Стрелками и свайпом можно листать колоду.</p>

	<CardGrid items={game.symbols} label="Символы игры Добрый Доббль «Байкал»" onopen={(index) => (openIndex = index)}>
		{#snippet item(symbol)}
			<SymbolPreview {symbol} />
		{/snippet}
	</CardGrid>
</section>

{#if openIndex !== null}
	<SymbolModal symbols={game.symbols} index={openIndex} onchange={(next) => (openIndex = next)} onclose={() => (openIndex = null)} />
{/if}

<style>
	.hero-menu {
		display: flex;
		flex-wrap: wrap;
		justify-content: center;
		align-items: center;
		gap: var(--space-lg);
		margin-top: auto;
		padding-top: var(--space-md);
	}

	.hero-menu__item {
		display: inline-flex;
		align-items: center;
		color: rgba(255, 255, 255, 0.85);
		font-family: var(--font-display);
		font-size: var(--font-size-md);
		font-weight: 400;
		text-decoration: none;
		padding-bottom: 4px;
		border-bottom: 3px solid transparent;
		transition: color var(--duration-fast), border-color var(--duration-fast);
	}

	.hero-menu__item:hover,
	.hero-menu__item_active {
		color: #fff;
		border-bottom-color: #fff;
	}

	.section {
		display: grid;
		gap: var(--space-lg);
		padding-block: var(--space-lg) var(--space-xl);
	}

	.page-head {
		display: grid;
		gap: var(--space-sm);
		padding-block: var(--space-xl) var(--space-md);
		text-align: center;
	}

	.page-head__eyebrow {
		color: var(--color-text-muted);
		font-size: var(--font-size-sm);
		letter-spacing: 0.08em;
		text-transform: uppercase;
	}

	.page-head__title {
		font-family: var(--font-display);
		font-size: clamp(2rem, 4vw, 3rem);
		color: #0b3c5d;
	}

	.page-head__lead {
		max-width: 60ch;
		margin-inline: auto;
		color: var(--color-text-muted);
	}
</style>

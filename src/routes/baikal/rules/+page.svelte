<script>
	import { base } from '$app/paths';

	let { data } = $props();
	const rules = $derived(data.rules);
</script>

<header class="page-head container">
	<p class="page-head__eyebrow">Добрый Доббль «Байкал»</p>
	<h1 class="page-head__title">Правила игры</h1>
	<p class="page-head__lead">Как играть в Добрый Доббль «Байкал»: цель, ход игры и четыре мини-игры.</p>
</header>

<section class="container section" aria-labelledby="rules-title">
	<h2 class="section__title" id="rules-title">Как играть</h2>
	<ol class="rules">
		{#each rules.rules as rule (rule.title)}
			<li class="rule">
				<h3 class="rule__title">{rule.title}</h3>
				<div class="rule__text">{@html rule.text}</div>
			</li>
		{/each}
	</ol>
</section>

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

	.rules {
		display: grid;
		gap: var(--space-md);
		max-width: 760px;
		padding-left: 0;
		list-style: none;
		counter-reset: rule;
	}

	.rule {
		display: grid;
		gap: var(--space-sm);
		padding: var(--space-lg);
		border: 1px solid var(--color-border);
		border-radius: var(--radius-lg);
		background: var(--color-surface);
	}

	.rule__title {
		font-size: var(--font-size-lg);
	}

	.rule__text {
		color: var(--color-text-muted);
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

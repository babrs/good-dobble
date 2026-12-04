<script>
	let { data } = $props();
	const rules = $derived(data.rules);
</script>

<section class="container section" aria-labelledby="rules-title">
	<div class="section__head">
		<h1 class="section__title" id="rules-title">Правила игры</h1>
		<p class="section__lead">
			Как играть в Добрый Доббль «Байкал»: цель, ход игры и пять мини-игр на той же колоде.
		</p>
	</div>

	<ol class="rules">
		{#each rules.rules as rule (rule.title)}
			<li class="rule">
				<h2 class="rule__title">{rule.title}</h2>
				<div class="rule__text">{@html rule.text}</div>
			</li>
		{/each}
	</ol>
</section>

<style>
	.section {
		position: relative;
		isolation: isolate;
		display: grid;
		gap: var(--space-lg);
		padding-block: var(--space-xl) var(--space-xl);
	}

	.section__head {
		display: grid;
		gap: var(--space-xs);
		justify-items: start;
		width: min(100%, 760px);
		margin-inline: auto;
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
	}

	.rules {
		display: grid;
		gap: var(--space-md);
		max-width: 760px;
		margin-inline: auto;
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
		/* Полупрозрачная карточка: акварельный тайл мягко просвечивает из-под неё. */
		background: color-mix(in srgb, var(--color-surface) 88%, transparent);
		backdrop-filter: blur(2px);
	}

	.rule__title {
		margin: 0;
		font-size: var(--font-size-lg);
	}

	.rule__text {
		color: var(--color-text-muted);
	}
</style>

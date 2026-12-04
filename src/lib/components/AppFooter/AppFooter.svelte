<script>
	import Logo from '../Logo/Logo.svelte';

	/**
	 * @typedef {Object} Link
	 * @property {string} href - Ссылка
	 * @property {string} label - Текст ссылки
	 * @property {boolean} [external] - Внешняя ссылка
	 */

	/**
	 * @typedef {Object} Props
	 * @property {string} title - Название сайта/бренда
	 * @property {string | string[]} [tagline] - Слоган: всегда одна строка под названием (массив склеивается через пробел)
	 * @property {Array<Link>} [links] - Ссылки футера
	 * @property {string} [note] - Примечание
	 */

	/** @type {Props} */
	let { title, tagline, links = [], note } = $props();

	/** Слоган всегда выводится одной строкой: массив склеивается через пробел. */
	const taglineLine = $derived(
		Array.isArray(tagline) ? tagline.filter(Boolean).join(' ') : (tagline ?? '')
	);
</script>

<footer class="app-footer">
	<div class="container app-footer__inner">
		<div class="app-footer__brand">
			<span class="app-footer__logo"><Logo size={30} badge/></span>
			<p class="app-footer__brand-text">
				<span class="app-footer__title">{title}</span>
				{#if taglineLine}
					<span class="app-footer__tagline">{taglineLine}</span>
				{/if}
			</p>
		</div>

		{#if links.length > 0}
			<nav class="app-footer__nav" aria-label="Ссылки в подвале">
				{#each links as link (link.href)}
					<a
						class="app-footer__link"
						href={link.href}
						target={link.external ? '_blank' : undefined}
						rel={link.external ? 'noopener noreferrer' : undefined}
					>
						{link.label}
					</a>
				{/each}
			</nav>
		{/if}

		{#if note}
			<p class="app-footer__note">{note}</p>
		{/if}
	</div>
</footer>

<style>
	.app-footer {
		flex-shrink: 0;
		border-top: 1px solid var(--color-border);
		background: var(--color-surface);
		padding-block: var(--space-lg);
	}

	.app-footer__inner {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: var(--space-sm);
		text-align: center;
	}

	/* Логотип слева от названия, название и слоган — двумя строками. */
	.app-footer__brand {
		display: flex;
		align-items: center;
		justify-content: center;
		gap: var(--space-sm);
	}

	.app-footer__logo {
		display: flex;
		color: var(--color-primary);
	}

	.app-footer__brand-text {
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		gap: 2px;
		margin: 0;
		line-height: 1.15;
	}

	.app-footer__title {
		font-family: var(--font-display);
		font-size: var(--font-size-md);
		font-weight: var(--font-weight-bold);
		letter-spacing: var(--tracking-display);
	}

	.app-footer__tagline {
		display: block;
		color: var(--color-text-muted);
		font-size: var(--font-size-xs);
		letter-spacing: 0.02em;
		/* Слоган — всегда одна строка под названием. */
		white-space: nowrap;
	}

	.app-footer__nav {
		display: flex;
		flex-wrap: wrap;
		justify-content: center;
		gap: var(--space-sm) var(--space-md);
	}

	.app-footer__link {
		color: var(--color-text);
		font-size: var(--font-size-sm);
		text-decoration: none;
		transition: color var(--duration-fast);
	}

	.app-footer__link:hover {
		color: var(--color-primary);
	}

	.app-footer__note {
		margin: 0;
		color: var(--color-text-muted);
		font-size: var(--font-size-2xs);
	}

	/* Широкие экраны: подвал укладывается в одну строку и становится компактнее. */
	@media (min-width: 768px) {
		.app-footer {
			padding-block: var(--space-md);
		}

		.app-footer__inner {
			flex-direction: row;
			align-items: center;
			justify-content: space-between;
			gap: var(--space-lg);
			text-align: left;
		}

		.app-footer__brand {
			justify-content: flex-start;
			white-space: nowrap;
		}

		.app-footer__nav {
			flex-wrap: nowrap;
			justify-content: flex-end;
			gap: var(--space-md);
		}

		.app-footer__link {
			font-size: var(--font-size-sm);
			white-space: nowrap;
		}
	}
</style>

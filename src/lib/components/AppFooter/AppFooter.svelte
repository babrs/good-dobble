<script>
	/**
	 * @typedef {Object} Link
	 * @property {string} href - Ссылка
	 * @property {string} label - Текст ссылки
	 * @property {boolean} [external] - Внешняя ссылка
	 */

	/**
	 * @typedef {Object} Props
	 * @property {string} title - Название сайта/бренда
	 * @property {string} [tagline] - Слоган
	 * @property {Array<Link>} [links] - Ссылки футера
	 * @property {string} [note] - Примечание
	 */

	/** @type {Props} */
	let { title, tagline, links = [], note } = $props();
</script>

<footer class="app-footer">
	<div class="container app-footer__inner">
		<p class="app-footer__brand">
			<span class="app-footer__title">{title}</span>
			{#if tagline}
				<span class="app-footer__tagline">{tagline}</span>
			{/if}
		</p>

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
		padding-block: var(--space-md);
	}

	.app-footer__inner {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: var(--space-sm);
		text-align: center;
	}

	.app-footer__brand {
		display: flex;
		flex-wrap: wrap;
		align-items: baseline;
		justify-content: center;
		gap: var(--space-2xs);
		margin: 0;
	}

	.app-footer__title {
		font-family: var(--font-display);
		font-size: var(--font-size-sm);
		font-weight: var(--font-weight-bold);
		letter-spacing: var(--tracking-display);
	}

	.app-footer__tagline {
		color: var(--color-text-muted);
		font-size: var(--font-size-2xs);
	}

	.app-footer__tagline::before {
		content: '· ';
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
			padding-block: var(--space-sm);
		}

		.app-footer__inner {
			flex-direction: row;
			align-items: center;
			justify-content: space-between;
			gap: var(--space-lg);
			text-align: left;
		}

		.app-footer__brand {
			flex-wrap: nowrap;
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

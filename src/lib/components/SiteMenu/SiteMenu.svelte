<script>
	import { outsideClick } from '$lib/attachments';

	/**
	 * Единое меню разделов сайта.
	 * Используется и в шапке, и в hero-секции — набор пунктов приходит
	 * из одного источника (buildSiteNav), поэтому меню всегда одинаковое.
	 *
	 * @typedef {Object} MenuItem
	 * @property {string} [href]
	 * @property {string} label
	 * @property {boolean} [current]
	 * @property {Object} [popover]
	 *
	 * @typedef {Object} Props
	 * @property {Array<MenuItem>} items
	 * @property {'hero'|'inline'} [variant] - Оформление под тёмный hero или обычный фон
	 * @property {string} [label] - aria-label навигации
	 */

	/** @type {Props} */
	let { items = [], variant = 'inline', label = 'Разделы сайта' } = $props();

	/** @type {string|null} */
	let openLabel = $state(null);

	/** @param {KeyboardEvent} event */
	function onKeydown(event) {
		if (event.key === 'Escape') openLabel = null;
	}
</script>

<svelte:window onkeydown={onKeydown} />

<nav class="site-menu site-menu_{variant}" aria-label={label}>
	{#each items as item (item.key ?? item.label)}
		{#if item.popover}
			<div class="site-menu__popover-wrap" {@attach outsideClick(() => (openLabel = null))}>
				<button
					class="site-menu__item site-menu__trigger"
					class:site-menu__item_current={openLabel === item.label || item.current}
					class:site-menu__item_open={openLabel === item.label}
					type="button"
					aria-haspopup="dialog"
					aria-expanded={openLabel === item.label}
					onclick={() => (openLabel = openLabel === item.label ? null : item.label)}
				>
					{item.label}
					<span class="site-menu__caret" class:site-menu__caret_open={openLabel === item.label} aria-hidden="true"></span>
				</button>

				{#if openLabel === item.label}
					<div class="site-menu__popover" role="dialog" aria-label={item.label}>
						<p class="site-menu__popover-title">{item.popover.title}</p>
						{#if item.popover.note}
							<p class="site-menu__popover-note">{item.popover.note}</p>
						{/if}
						<ul class="site-menu__popover-list">
							{#each item.popover.links as link (link.href)}
								<li>
									<a
										class="site-menu__popover-link"
										href={link.href}
										target={link.external ? '_blank' : undefined}
										rel={link.external ? 'noopener noreferrer' : undefined}
										onclick={() => (openLabel = null)}
									>
										<span class="site-menu__popover-label">{link.label}</span>
										<span class="site-menu__popover-value">{link.value}</span>
									</a>
								</li>
							{/each}
						</ul>
						{#if item.popover.footer}
							<p class="site-menu__popover-footer">{item.popover.footer}</p>
						{/if}
					</div>
				{/if}
			</div>
		{:else}
			<a
				class="site-menu__item"
				class:site-menu__item_current={item.current}
				href={item.href}
				aria-current={item.current ? 'page' : undefined}
			>
				{item.label}
			</a>
		{/if}
	{/each}
</nav>

<style>
	.site-menu {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: var(--space-lg, 1.5rem);
	}

	.site-menu_hero {
		justify-content: center;
		gap: var(--space-lg, 1.5rem);
		margin-top: auto;
		padding-top: var(--space-md, 1rem);
	}

	.site-menu__item {
		display: inline-flex;
		align-items: center;
		gap: 0.35rem;
		padding: 0 0 4px;
		border: 0;
		border-bottom: 3px solid transparent;
		background: none;
		color: var(--color-text);
		font-family: var(--font-display);
		font-size: var(--font-size-md, 1rem);
		font-weight: 400;
		text-decoration: none;
		cursor: pointer;
		transition:
			color var(--duration-fast, 120ms),
			border-color var(--duration-fast, 120ms);
	}

	.site-menu__item:hover,
	.site-menu__item_current {
		border-bottom-color: currentColor;
	}

	.site-menu_hero .site-menu__item {
		color: rgba(255, 255, 255, 0.85);
	}

	.site-menu_hero .site-menu__item:hover,
	.site-menu_hero .site-menu__item_current {
		color: #fff;
		border-bottom-color: #fff;
	}

	.site-menu__caret {
		width: 0;
		height: 0;
		border-left: 4px solid transparent;
		border-right: 4px solid transparent;
		border-top: 5px solid currentColor;
		transition: transform var(--duration-fast, 120ms);
	}

	.site-menu__caret_open {
		transform: rotate(180deg);
	}

	.site-menu__popover-wrap {
		position: relative;
	}

	.site-menu__popover {
		position: absolute;
		top: calc(100% + 0.6rem);
		left: 50%;
		transform: translateX(-50%);
		z-index: 40;
		display: grid;
		gap: 0.5rem;
		width: min(20rem, calc(100vw - 2rem));
		padding: var(--space-md, 1rem);
		border: 1px solid var(--color-border);
		border-radius: var(--radius-lg, 16px);
		background: var(--color-surface);
		box-shadow: var(--shadow-md, 0 12px 32px rgba(0, 0, 0, 0.18));
		text-align: left;
	}

	.site-menu__popover-title {
		margin: 0;
		font-family: var(--font-display);
		font-size: var(--font-size-sm, 0.9rem);
		font-weight: var(--font-weight-bold, 700);
		color: var(--color-text);
	}

	.site-menu__popover-note,
	.site-menu__popover-footer {
		margin: 0;
		color: var(--color-text-muted);
		font-size: var(--font-size-xs, 0.78rem);
		line-height: 1.45;
	}

	.site-menu__popover-list {
		display: grid;
		gap: 0.35rem;
		margin: 0;
		padding: 0;
		list-style: none;
	}

	.site-menu__popover-link {
		display: flex;
		justify-content: space-between;
		gap: 0.75rem;
		padding: 0.5rem 0.6rem;
		border-radius: var(--radius-md, 10px);
		color: var(--color-text);
		font-size: var(--font-size-sm, 0.9rem);
		text-decoration: none;
		transition: background var(--duration-fast, 120ms);
	}

	.site-menu__popover-link:hover {
		background: var(--color-bg-alt);
	}

	.site-menu__popover-value {
		color: var(--color-primary);
		font-weight: var(--font-weight-bold, 700);
		white-space: nowrap;
	}

	@media (max-width: 640px) {
		.site-menu_hero {
			gap: var(--space-md, 1rem);
		}

		.site-menu__item {
			font-size: var(--font-size-sm, 0.9rem);
		}
	}
</style>

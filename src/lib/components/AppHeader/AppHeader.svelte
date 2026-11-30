<script>
	import { outsideClick, smartSticky } from '$lib/attachments';
	import { Logo } from '$lib/components';
	import { base } from '$app/paths';
	import { page } from '$app/state';

	/**
	 * @typedef {Object} ContactLink
	 * @property {string} label - Подпись канала связи
	 * @property {string} value - Адрес/ник для отображения
	 * @property {string} href - Ссылка (t.me, mailto, tel)
	 * @property {boolean} [external] - Внешняя ссылка
	 */

	/**
	 * @typedef {Object} NavPopover
	 * @property {string} title - Заголовок поповера
	 * @property {string} [note] - Пояснение под заголовком
	 * @property {Array<ContactLink>} links - Каналы связи
	 * @property {string} [footer] - Примечание внизу
	 */

	/**
	 * @typedef {Object} NavItem
	 * @property {string} [href] - Ссылка
	 * @property {string} label - Текст ссылки
	 * @property {boolean} [current] - Текущая страница
	 * @property {NavPopover} [popover] - Пункт-поповер вместо ссылки
	 */

	/**
	 * @typedef {Object} Props
	 * @property {string} brand - Название бренда
	 * @property {string} [tagline] - Подзаголовок
	 * @property {string} homeHref - Ссылка на главную
	 * @property {Array<NavItem>} navItems - Пункты меню
	 */

	/** @type {Props} */
	let { brand = 'Babr Games', tagline, homeHref, navItems = [] } = $props();

	let menuOpen = $state(false);
	/** @type {string|null} */
	let popoverOpen = $state(null);
	let isFixed = $state(false);
	let isRevealed = $state(false);
	let isSolid = $state(false);
	let headerHeight = $state(72);

	const currentPath = $derived(page.url.pathname);

	function toggleMenu() {
		menuOpen = !menuOpen;
		closePopover();
	}

	function closeMenu() {
		menuOpen = false;
		closePopover();
	}

	/** @param {string} label */
	function togglePopover(label) {
		popoverOpen = popoverOpen === label ? null : label;
	}

	function closePopover() {
		popoverOpen = null;
	}

	/** @param {KeyboardEvent} event */
	function onKeydown(event) {
		if (event.key !== 'Escape') return;
		closePopover();
		closeMenu();
	}
</script>

<svelte:window onkeydown={onKeydown} />

<header
	bind:clientHeight={headerHeight}
	class="app-header"
	class:app-header_fixed={isFixed}
	class:app-header_revealed={isRevealed}
	data-solid={isSolid || undefined}
	style:--header-height="{headerHeight}px"
	{@attach smartSticky({
		side: 'top',
		offset: headerHeight + 300,
		threshold: 15,
		onPassOffset: () => {
			// 1. Шапка полностью ушла за верхний край — переводим в fixed и закрываем меню
			isFixed = true;
			isRevealed = false;
			closeMenu();
		},
		onReveal: () => {
			// 2. Скролл вверх — выдвигаем шапку и включаем плотный фон ([data-solid])
			isRevealed = true;
			isSolid = true;
		},
		onRehide: () => {
			// 3. Снова скролл вниз — прячем шапку и закрываем меню
			isRevealed = false;
			closeMenu();
		},
		onReset: () => {
			// 4. Вернулись в самый верх страницы — возвращаем прозрачность и исходное положение
			isFixed = false;
			isRevealed = false;
			isSolid = false;
		}
	})}
>
	<div class="container app-header__inner">
		<a class="app-header__brand" href={homeHref} onclick={closeMenu}>
			<Logo />
			<div class="app-header__titles">
				<span class="app-header__title">{brand}</span>
				{#if tagline}<span class="app-header__tagline">{tagline}</span>{/if}
			</div>
		</a>

		<button
			class="app-header__burger"
			type="button"
			aria-label={menuOpen ? 'Закрыть меню' : 'Открыть меню'}
			aria-expanded={menuOpen}
			onclick={toggleMenu}
		>
			<span class="app-header__burger-line" class:app-header__burger-line_open={menuOpen}></span>
			<span class="app-header__burger-line" class:app-header__burger-line_open={menuOpen}></span>
			<span class="app-header__burger-line" class:app-header__burger-line_open={menuOpen}></span>
		</button>

		<nav
			class="app-header__nav"
			class:app-header__nav_open={menuOpen}
			aria-label="Основная навигация"
			{@attach outsideClick(closeMenu, { ignore: '.app-header__burger' })}
		>
			{#each navItems as item (item.href ?? item.label)}
				{#if item.popover}
					<div
						class="app-header__popover-wrap"
						{@attach outsideClick(closePopover, { ignore: '.app-header__popover-trigger' })}
					>
						<button
							class="app-header__link app-header__popover-trigger"
							class:app-header__link_current={popoverOpen === item.label}
							type="button"
							aria-haspopup="dialog"
							aria-expanded={popoverOpen === item.label}
							onclick={() => togglePopover(item.label)}
						>
							{item.label}
							<span
								class="app-header__caret"
								class:app-header__caret_open={popoverOpen === item.label}
								aria-hidden="true"
							></span>
						</button>

						{#if popoverOpen === item.label}
							<div class="app-header__popover" role="dialog" aria-label={item.label}>
								<p class="app-header__popover-title">{item.popover.title}</p>
								{#if item.popover.note}
									<p class="app-header__popover-note">{item.popover.note}</p>
								{/if}
								<ul class="app-header__popover-list">
									{#each item.popover.links as link (link.href)}
										<li>
											<a
												class="app-header__popover-link"
												href={link.href}
												target={link.external ? '_blank' : undefined}
												rel={link.external ? 'noopener noreferrer' : undefined}
												onclick={closePopover}
											>
												<span class="app-header__popover-label">{link.label}</span>
												<span class="app-header__popover-value">{link.value}</span>
											</a>
										</li>
									{/each}
								</ul>
								{#if item.popover.footer}
									<p class="app-header__popover-footer">{item.popover.footer}</p>
								{/if}
							</div>
						{/if}
					</div>
				{:else}
					<a
						class="app-header__link"
						class:app-header__link_current={item.current}
						href={item.href}
						aria-current={item.current ? 'page' : undefined}
						onclick={closeMenu}
					>
						{item.label}
					</a>
				{/if}
			{/each}
		</nav>
	</div>
</header>

<!-- svelte-ignore a11y_no_static_element_interactions -->
<!-- svelte-ignore a11y_click_events_have_key_events -->
<div
	class="app-header__overlay"
	class:app-header__overlay_open={menuOpen}
	onclick={closeMenu}
></div>

<nav
	class="app-header__mob-drawer"
	class:app-header__mob-drawer_open={menuOpen}
	aria-label="Мобильная навигация"
>
	<div class="app-header__nav-inner">
		{#each navItems as item (item.href ?? item.label)}
			<div class="app-header__nav-item-group">
				{#if item.popover}
					<p class="app-header__drawer-title">{item.label}</p>
					{#if item.popover.note}
						<p class="app-header__drawer-note">{item.popover.note}</p>
					{/if}
					<div class="app-header__contacts">
						{#each item.popover.links as link (link.href)}
							<a
								class="app-header__contact"
								href={link.href}
								target={link.external ? '_blank' : undefined}
								rel={link.external ? 'noopener noreferrer' : undefined}
								onclick={closeMenu}
							>
								<span class="app-header__contact-label">{link.label}</span>
								<span class="app-header__contact-value">{link.value}</span>
							</a>
						{/each}
					</div>
					{#if item.popover.footer}
						<p class="app-header__drawer-note">{item.popover.footer}</p>
					{/if}
				{:else}
				<a
					class="app-header__link"
					class:app-header__link_current={item.current}
					href={item.href}
					aria-current={item.current ? 'page' : undefined}
					onclick={closeMenu}
				>
					{item.label}
				</a>

				{#if item.href?.includes('/baikal')}
					<div class="app-header__subnav">
						<a
							class="app-header__sublink"
							class:app-header__sublink_current={currentPath === `${base}/baikal/` || currentPath === `${base}/dobble`}
							href="{base}/baikal/"
							onclick={closeMenu}
						>
							Символы
						</a>
						<a
							class="app-header__sublink"
							class:app-header__sublink_current={currentPath.startsWith(`${base}/baikal/rules`)}
							href="{base}/baikal/rules/"
							onclick={closeMenu}
						>
							Правила
						</a>
					</div>
				{/if}
				{/if}
			</div>
		{/each}
	</div>
</nav>

<style>
	.app-header {
		/* В самом верху страницы прокручивается вместе с контентом поверх Hero */
		position: absolute;
		top: 0;
		left: 0;
		right: 0;
		z-index: var(--z-header, 100);
		border-bottom: 1px solid transparent;
		background: transparent;
		color: var(--color-on-hero, #fff);
		transition:
			background-color 350ms cubic-bezier(0.22, 1, 0.36, 1),
			border-color 350ms cubic-bezier(0.22, 1, 0.36, 1),
			color 350ms cubic-bezier(0.22, 1, 0.36, 1),
			box-shadow 350ms cubic-bezier(0.22, 1, 0.36, 1);
	}

	/* После прохождения offset шапка фиксируется за пределами верхнего края */
	.app-header_fixed {
		position: fixed;
		top: calc(var(--header-height) * -1);
		transform: translate3d(0, 0, 0);
		transition:
			transform 350ms cubic-bezier(0.22, 1, 0.36, 1),
			background-color 350ms cubic-bezier(0.22, 1, 0.36, 1),
			border-color 350ms cubic-bezier(0.22, 1, 0.36, 1),
			color 350ms cubic-bezier(0.22, 1, 0.36, 1),
			box-shadow 350ms cubic-bezier(0.22, 1, 0.36, 1);
	}

	/* При скролле вверх плавно выезжает на высоту шапки */
	.app-header_fixed.app-header_revealed {
		transform: translate3d(0, var(--header-height), 0);
	}

	.app-header :global(svg) {
		color: #ffffff;
		transition: color 350ms cubic-bezier(0.22, 1, 0.36, 1);
	}

	.app-header:global([data-solid]) :global(svg) {
		color: var(--color-primary);
	}

	.app-header:global([data-solid]) {
		border-bottom-color: var(--color-border);
		background: color-mix(in srgb, var(--color-surface) 92%, transparent);
		backdrop-filter: blur(12px);
		color: var(--color-text);
		box-shadow: var(--shadow-sm);
	}

	.app-header__inner {
		display: flex;
		align-items: center;
		justify-content: space-between;
		min-height: 4.5rem;
		gap: var(--space-md);
	}

	.app-header__brand {
		display: flex;
		align-items: center;
		gap: var(--space-sm);
		color: inherit;
		text-decoration: none;
	}

	.app-header__titles {
		display: flex;
		flex-direction: column;
		gap: 0.1rem;
	}

	.app-header__title {
		font-family: var(--font-display);
		font-size: var(--font-size-md);
		font-weight: var(--font-weight-bold);
		letter-spacing: -0.03em;
		line-height: 1.2;
	}

	.app-header__tagline {
		opacity: 0.8;
		font-size: var(--font-size-xs);
		line-height: 1.2;
	}

	.app-header__burger {
		display: none;
		flex-direction: column;
		justify-content: space-between;
		width: 20px;
		height: 14px;
		padding: 0;
		border: 0;
		background: transparent;
		color: inherit;
		cursor: pointer;
		z-index: 110;
	}

	.app-header__burger-line {
		display: block;
		width: 100%;
		height: 2px;
		border-radius: var(--radius-pill);
		background: currentColor;
		transition: transform var(--duration-fast), opacity var(--duration-fast);
	}

	.app-header__burger-line_open:nth-child(1) {
		transform: translateY(6px) rotate(45deg);
	}

	.app-header__burger-line_open:nth-child(2) {
		opacity: 0;
	}

	.app-header__burger-line_open:nth-child(3) {
		transform: translateY(-6px) rotate(-45deg);
	}

	.app-header__nav {
		display: flex;
		align-items: center;
		gap: var(--space-sm);
	}

	.app-header__link {
		padding: 0.5rem 0.85rem;
		border-radius: var(--radius-pill);
		color: inherit;
		opacity: 0.85;
		font-size: var(--font-size-sm);
		font-weight: var(--font-weight-bold);
		text-decoration: none;
		transition:
			opacity var(--duration-fast),
			background-color var(--duration-fast),
			color var(--duration-fast);
	}

	.app-header__link:hover,
	.app-header__link_current {
		opacity: 1;
		background: rgb(255 255 255 / 0.18);
	}

	.app-header:global([data-solid]) .app-header__link:hover,
	.app-header:global([data-solid]) .app-header__link_current {
		color: var(--color-primary);
		background: var(--color-primary-glow);
	}

	/* ---------- Поповер «Контакты» ---------- */

	.app-header__popover-wrap {
		position: relative;
		display: flex;
		align-items: center;
	}

	.app-header__popover-trigger {
		display: inline-flex;
		align-items: center;
		gap: 0.4rem;
		border: 0;
		background: transparent;
		color: inherit;
		font-family: inherit;
		cursor: pointer;
	}

	.app-header__caret {
		width: 0;
		height: 0;
		border-left: 4px solid transparent;
		border-right: 4px solid transparent;
		border-top: 5px solid currentColor;
		opacity: 0.7;
		transition: transform var(--duration-fast);
	}

	.app-header__caret_open {
		transform: rotate(180deg);
	}

	.app-header__popover {
		position: absolute;
		top: calc(100% + 0.6rem);
		right: 0;
		z-index: 120;
		display: grid;
		gap: var(--space-sm);
		width: min(21rem, calc(100vw - 2rem));
		padding: var(--space-md);
		border: 1px solid var(--color-border);
		border-radius: var(--radius-lg);
		background: var(--color-surface);
		color: var(--color-text);
		box-shadow: var(--shadow-lg);
		text-align: left;
		animation: popover-in 180ms cubic-bezier(0.22, 1, 0.36, 1);
	}

	@keyframes popover-in {
		from {
			opacity: 0;
			transform: translate3d(0, -6px, 0);
		}

		to {
			opacity: 1;
			transform: translate3d(0, 0, 0);
		}
	}

	.app-header__popover-title {
		margin: 0;
		font-family: var(--font-display);
		font-size: var(--font-size-md);
		font-weight: var(--font-weight-bold);
		line-height: 1.2;
	}

	.app-header__popover-note,
	.app-header__popover-footer {
		margin: 0;
		color: var(--color-text-muted);
		font-size: var(--font-size-xs);
		line-height: 1.45;
	}

	.app-header__popover-list {
		display: grid;
		gap: 0.25rem;
		margin: 0;
		padding: 0;
		list-style: none;
	}

	.app-header__popover-link {
		display: flex;
		flex-direction: column;
		gap: 0.1rem;
		padding: 0.55rem 0.7rem;
		border-radius: var(--radius-sm);
		color: var(--color-text);
		text-decoration: none;
		transition: background-color var(--duration-fast), color var(--duration-fast);
	}

	.app-header__popover-link:hover {
		background: var(--color-primary-glow);
		color: var(--color-primary);
	}

	.app-header__popover-label {
		color: var(--color-text-muted);
		font-size: var(--font-size-xs);
		font-weight: var(--font-weight-bold);
		letter-spacing: 0.06em;
		text-transform: uppercase;
	}

	.app-header__popover-value {
		font-size: var(--font-size-sm);
		font-weight: var(--font-weight-bold);
	}

	.app-header__drawer-title {
		margin: 0;
		color: var(--color-text-muted);
		font-size: var(--font-size-xs);
		font-weight: var(--font-weight-bold);
		letter-spacing: 0.08em;
		text-transform: uppercase;
	}

	.app-header__drawer-note {
		margin: 0;
		color: var(--color-text-muted);
		font-size: var(--font-size-xs);
		line-height: 1.45;
	}

	.app-header__contacts {
		display: grid;
		gap: 0.25rem;
	}

	.app-header__contact {
		display: flex;
		flex-direction: column;
		gap: 0.1rem;
		padding: 0.6rem 0.75rem;
		border: 1px solid var(--color-border);
		border-radius: var(--radius-md);
		color: var(--color-text);
		text-decoration: none;
	}

	.app-header__contact-label {
		color: var(--color-text-muted);
		font-size: var(--font-size-xs);
		font-weight: var(--font-weight-bold);
		letter-spacing: 0.06em;
		text-transform: uppercase;
	}

	.app-header__contact-value {
		font-size: var(--font-size-sm);
		font-weight: var(--font-weight-bold);
	}

	.app-header__overlay {
		display: none;
	}

	.app-header__mob-drawer {
		display: none;
	}

	@media (max-width: 640px) {
		.app-header__nav {
			display: none;
		}

		.app-header__burger {
			display: flex;
		}

		.app-header__overlay {
			position: fixed;
			inset: 0;
			display: block;
			background: rgba(0, 0, 0, 0.5);
			backdrop-filter: blur(2px);
			opacity: 0;
			visibility: hidden;
			transition: opacity 300ms ease, visibility 300ms ease;
			z-index: 104;
		}

		.app-header__overlay_open {
			opacity: 1;
			visibility: visible;
		}

		.app-header__mob-drawer {
			position: fixed;
			top: 0;
			right: 0;
			bottom: 0;
			width: min(80vw, 300px);
			display: flex;
			flex-direction: column;
			padding: calc(var(--space-xl) + 2rem) var(--space-lg) var(--space-xl);
			background: var(--color-surface);
			color: var(--color-text);
			box-shadow: -8px 0 32px rgba(0, 0, 0, 0.25);
			transform: translateX(100%);
			visibility: hidden;
			transition: transform 300ms cubic-bezier(0.22, 1, 0.36, 1), visibility 300ms ease;
			z-index: 105;
			overflow-y: auto;
		}

		.app-header__mob-drawer_open {
			transform: translateX(0);
			visibility: visible;
		}

		.app-header__nav-inner {
			display: grid;
			gap: var(--space-md);
			width: 100%;
		}

		.app-header__nav-item-group {
			display: grid;
			gap: var(--space-xs);
		}

		.app-header__link {
			display: block;
			padding: 0.75rem 1rem;
			border-radius: var(--radius-md);
			font-size: var(--font-size-md);
		}

		.app-header__link:hover,
		.app-header__link_current {
			background: var(--color-primary-glow);
			color: var(--color-primary);
		}

		.app-header__subnav {
			display: grid;
			gap: 0.2rem;
			padding-left: 1rem;
			border-left: 2px solid var(--color-border);
			margin-left: 0.5rem;
		}

		.app-header__sublink {
			padding: 0.5rem 0.75rem;
			border-radius: var(--radius-sm);
			color: var(--color-text-muted);
			font-size: var(--font-size-sm);
			font-weight: 500;
			text-decoration: none;
			transition: color var(--duration-fast), background var(--duration-fast);
		}

		.app-header__sublink:hover,
		.app-header__sublink_current {
			color: var(--color-primary);
			background: var(--color-primary-glow);
		}
	}
</style>

<script>
	import 'babrs-ui/styles';
	import { base } from '$app/paths';
	import { page } from '$app/state';
	import { AppHeader, AppFooter, SeoHead } from '$lib/components';
	import { buildSiteNav, markActive } from '$lib/content/siteNav/index.js';

	let { children } = $props();

	const brand = 'Бабр Игры';
	const tagline = 'настолки из сибири';

	const path = $derived(page.url.pathname);
	const navItems = $derived(markActive(buildSiteNav(base), path, base));
	const seo = $derived(page.data?.seo ?? null);
	/** Страницы с hero-блоком сами дают тёмный фон под прозрачным хедером. */
	const hasHero = $derived(page.data?.hasHero === true);
</script>

<svelte:head>
	<link rel="icon" href="{base}/favicon.svg" type="image/svg+xml" />
	<meta name="theme-color" content="#0b3c5d" />
	<meta name="robots" content="index, follow" />
</svelte:head>

<SeoHead {seo} />

<!-- Обёртка на всю высоту экрана: подвал прилипает к низу, даже если контента мало. -->
<div class="site">
	{#if !hasHero}
		<!-- Плашка на высоту хедера: прозрачный хедер получает тёмную подложку,
		     и белые надписи остаются контрастными. Позже сюда встанет фоновое
		     изображение — слой изображения перекроет градиент. -->
		<div class="site__header-plate" aria-hidden="true"></div>
	{/if}

	<AppHeader {brand} {tagline} homeHref="{base}/" {navItems} />

	<main class="site__main" class:site__main_below-plate={!hasHero}>
		{@render children()}
	</main>

	<AppFooter
		title={brand}
		{tagline}
		links={[
			{ href: `${base}/#catalog`, label: 'Каталог' },
			{ href: `${base}/baikal/`, label: 'Символы' },
			{ href: `${base}/baikal/rules/`, label: 'Правила игры' },
			{ href: 'https://t.me/babr_games', label: 'Telegram', external: true }
		]}
	/>
</div>

<style>
	:global(:root) {
		/* Высота прозрачного хедера — по ней режется плашка и отступ контента. */
		--header-height: 4.5rem;
		/* Общая тёплая градиент-подложка: тёмная настолько, чтобы белый текст хедера
		   оставался контрастным (≥ 4.5:1), но в терракотовой гамме акцента сайта. */
		--gradient-dark: linear-gradient(160deg, #56879a 0%, #4a7c8a 55%, #3f6c7a 100%);
	}

	.site {
		position: relative;
		display: flex;
		flex-direction: column;
		min-height: 100vh;
		min-height: 100dvh;
	}

	.site__header-plate {
		position: absolute;
		top: 0;
		right: 0;
		left: 0;
		height: var(--header-height);
		background-color: #8a5738;
		/* Пустое место под будущий фон страницы: `--plate-image`. */
		background-image: var(--plate-image, none), var(--gradient-dark);
		background-position: center, center;
		background-size: cover, cover;
		background-repeat: no-repeat, no-repeat;
		pointer-events: none;
	}

	.site__main {
		flex: 1 0 auto;
		width: 100%;
	}

	.site__main_below-plate {
		padding-top: var(--header-height);
	}
</style>

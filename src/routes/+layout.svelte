<script>
	import 'babrs-ui/styles';
	import { base } from '$app/paths';
	import { page } from '$app/state';
	import { AppHeader, AppFooter, SeoHead } from '$lib/components';
	import { buildSiteNav, markActive } from '$lib/content/siteNav/index.js';

	let { children } = $props();

	const brand = 'Добрый Доббль';
	const tagline = 'настольная игра с берегов Байкал';

	const path = $derived(page.url.pathname);
	const navItems = $derived(markActive(buildSiteNav(base), path, base));
	const seo = $derived(page.data?.seo ?? null);
	/** Страницы с hero-блоком сами дают тёмный фон под прозрачным хедером. */
	const hasHero = $derived(page.data?.hasHero === true);
	/** Страницы, где на телефоне контент начинается с фото на всю высоту экрана под прозрачной шапкой. */
	const mobileHero = $derived(page.data?.mobileHero === true);
</script>

<svelte:head>
	<link rel="icon" href="{base}/favicon.svg" type="image/svg+xml" />
	<link rel="apple-touch-icon" href="{base}/apple-touch-icon.png" />
	<link rel="mask-icon" href="{base}/favicon.svg" color="#FF4800" />
	<meta name="theme-color" content="#FF4800" />
	<meta name="robots" content="index, follow" />
</svelte:head>

<SeoHead {seo} />

<!-- Обёртка на всю высоту экрана: подвал прилипает к низу, даже если контента мало. -->
<div class="site" class:site_mobile-hero={mobileHero}>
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
		tagline={tagline}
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
		/* Общая тёплая градиент-подложка в терракотовой гамме сайта: достаточно глубокая,
		   чтобы белый текст хедера оставался контрастным (≥ 5.3:1 по WCAG AA). */
		--gradient-dark: linear-gradient(160deg, #c8421b 0%, #b8391a 60%, #a83616 100%);
	}

	.site {
		position: relative;
		display: flex;
		flex-direction: column;
		min-height: 100vh;
		min-height: 100dvh;
		/* Акварельная подложка и декоративные кадры выходят за поля контейнера:
		   подрезаем по горизонтали, чтобы не появлялся горизонтальный скролл. */
		overflow-x: clip;
	}

	.site__header-plate {
		position: absolute;
		top: 0;
		right: 0;
		left: 0;
		height: var(--header-height);
		background-color: #c8421b;
		/* Пустое место под будущий фон страницы: `--plate-image`.
		   Градиент: слева тёплый терракот (под белый логотип и название),
		   к правому краю — светлые персиковые тона с мягким бликом. */
		background-image:
			var(--plate-image, none),
			linear-gradient(105deg, #b8330e 0%, #d95221 55%, #e8722e 100%);

		background-position: center, center, center;
		background-size: cover, cover, cover;
		background-repeat: no-repeat, no-repeat, no-repeat;
		pointer-events: none;
	}

	.site__main {
		flex: 1 0 auto;
		width: 100%;
	}

	.site__main_below-plate {
		padding-top: var(--header-height);
	}

	/* Мобильный hero: плашка под шапкой не нужна — её роль играет само фото. */
	@media (max-width: 767px) {
		.site_mobile-hero .site__header-plate {
			display: none;
		}

		.site_mobile-hero .site__main_below-plate {
			padding-top: 0;
		}
	}
</style>

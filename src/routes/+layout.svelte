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
</script>

<svelte:head>
	<link rel="icon" href="{base}/favicon.svg" type="image/svg+xml" />
	<meta name="theme-color" content="#0b3c5d" />
	<meta name="robots" content="index, follow" />
</svelte:head>

<SeoHead {seo} />

<AppHeader {brand} {tagline} homeHref="{base}/" {navItems} />

<main>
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

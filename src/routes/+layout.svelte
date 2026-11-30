<script>
	import 'babrs-ui/styles';
	import { base } from '$app/paths';
	import { page } from '$app/state';
	import { AppHeader } from '$lib/components';
	import { AppFooter } from '$lib/components';
	import { contacts } from '$lib/content';

	let { children } = $props();

	const brand = 'Бабр Игры';
	const tagline = 'настолки из сибири';

	const path = $derived(page.url.pathname);
	const navItems = $derived([
		{ href: `${base}/`, label: 'Главная', current: path === `${base}/` },
		{
			href: `${base}/baikal/`,
			label: 'Добрый Доббль',
			current: path.startsWith(`${base}/baikal`)
		},
		{ label: 'Контакты', popover: contacts }
	]);
</script>

<svelte:head>
	<link rel="icon" href="{base}/favicon.svg" type="image/svg+xml" />
</svelte:head>

<AppHeader {brand} {tagline} homeHref="{base}/" {navItems} />

<main>
	{@render children()}
</main>

<AppFooter
	title={brand}
	{tagline}
	links={[
		{ href: `${base}/baikal/`, label: 'Добрый Доббль' },
		{ href: `${base}/baikal/rules/`, label: 'Правила игры' },
		{ href: `${base}/product/dobble-baikal/`, label: 'Купить' },
		{ href: 'https://t.me/babr_games', label: 'Telegram', external: true }
	]}
/>

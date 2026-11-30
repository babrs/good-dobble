<script>
	import 'babrs-ui/styles';
	import { base } from '$app/paths';
	import { page } from '$app/state';
	import { AppHeader } from '$lib/components';
	import { AppFooter } from '$lib/components';

	let { children } = $props();

	const brand = 'Бабр Игры';
	const tagline = 'настолки из сибири';

	const path = $derived(page.url.pathname);
	const navItems = $derived([
		{ href: `${base}/`, label: 'Главная', current: path === `${base}/` },
		{ href: `${base}/dobble/`, label: 'Добрый Доббль', current: path.startsWith(`${base}/dobble`) }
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
		{ href: `${base}/dobble/`, label: 'Добрый Доббль' }
	]}
/>

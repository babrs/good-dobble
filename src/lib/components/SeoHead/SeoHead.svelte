<script>
	/**
	 * @typedef {Object} Props
	 * @property {Object|null} [seo] - Объект из buildSeo(): title, description, keywords, url, image, jsonLd
	 */

	/** @type {Props} */
	let { seo = null } = $props();

	const jsonLd = $derived(
		seo?.jsonLd?.length ? JSON.stringify(seo.jsonLd.length === 1 ? seo.jsonLd[0] : seo.jsonLd) : ''
	);
</script>

<svelte:head>
	{#if seo}
		<title>{seo.title}</title>
		<meta name="description" content={seo.description} />
		{#if seo.keywords?.length}
			<meta name="keywords" content={seo.keywords.join(', ')} />
		{/if}
		<link rel="canonical" href={seo.url} />

		<meta property="og:type" content={seo.type} />
		<meta property="og:site_name" content={seo.siteName} />
		<meta property="og:locale" content={seo.locale} />
		<meta property="og:title" content={seo.title} />
		<meta property="og:description" content={seo.description} />
		<meta property="og:url" content={seo.url} />
		<meta property="og:image" content={seo.image} />

		<meta name="twitter:card" content="summary_large_image" />
		<meta name="twitter:title" content={seo.title} />
		<meta name="twitter:description" content={seo.description} />
		<meta name="twitter:image" content={seo.image} />

		{#if jsonLd}
			<script type="application/ld+json">{@html jsonLd}</script>
		{/if}
	{/if}
</svelte:head>

<script>
	import HeroBanner from '$lib/components/HeroBanner/index.js';
	import SiteMenu from '$lib/components/SiteMenu/SiteMenu.svelte';

	/**
	 * Единственная hero-секция сайта: одинаковый фон, одинаковый заголовок
	 * и одинаковое меню разделов на всех страницах, где она используется.
	 *
	 * @typedef {Object} Props
	 * @property {string} backgroundImage
	 * @property {string} [titleImage]
	 * @property {string} [titleAlt]
	 * @property {string} title
	 * @property {string} [subtitle]
	 * @property {Array<Object>} items - Пункты меню из buildSiteNav()
	 * @property {'default'|'compact'} [size]
	 */

	/** @type {Props} */
	let {
		backgroundImage,
		titleImage = '',
		titleAlt = '',
		title,
		subtitle = '',
		items = [],
		size = 'default'
	} = $props();
</script>

<HeroBanner {backgroundImage} {titleImage} {titleAlt} {title} {subtitle} {size}>
	<SiteMenu {items} variant="hero" label="Разделы сайта" />
</HeroBanner>

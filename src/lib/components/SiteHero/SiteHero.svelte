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
	 * @property {string} [tagline] - Короткий текст под заголовком
	 * @property {{ label: string, href: string }} [action] - Кнопка призыва к действию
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
		tagline = '',
		action = null,
		items = [],
		size = 'default'
	} = $props();
</script>

<HeroBanner {backgroundImage} {titleImage} {titleAlt} {title} {subtitle} {tagline} {action} {size} />

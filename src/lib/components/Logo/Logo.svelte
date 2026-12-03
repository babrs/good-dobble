<script>
	/**
	 * @typedef {Object} Props
	 * @property {number} [size] - Ширина знака, px
	 * @property {boolean} [badge] - Плашка-сквиркл с фоном акцентного цвета и сердцем-вырезом
	 * @property {string} [class] - Дополнительные классы
	 */

	/** @type {Props} */
	let { size = 36, badge = false, class: className = '' } = $props();

	// Сердце из logo.svg (viewBox 0 0 50 50), визуальная рамка — 9 12.5 32.5 27
	const HEART =
		'M39.6758 14.8682C36.1719 11.3173 32.4673 11.7513 28.0498 16.228C24.2632 20.0639 24.2182 20.0699 22.5859 16.9819C20.4091 12.8597 12.8229 12.7329 10.6831 16.7827C7.51098 22.7913 8.85284 29.0656 14.4561 34.4214C17.3782 37.2139 21.095 39.4999 22.7139 39.5C33.8433 39.5 46.2314 21.5102 39.6758 14.8682Z';
	const SQUIRCLE =
		'M37.5 0C44.4036 0 50 5.59644 50 12.5V37.5C50 44.4036 44.4036 50 37.5 50H12.5C5.59644 50 0 44.4036 0 37.5V12.5C0 5.59644 5.59644 0 12.5 0H37.5Z';
</script>

{#if badge}
	<svg
		class={className}
		width={size}
		height={size}
		viewBox="0 0 50 50"
		fill="none"
		xmlns="http://www.w3.org/2000/svg"
		aria-hidden="true"
	>
		<path d={SQUIRCLE} fill="currentColor" />
		<path d={HEART} fill="#ffffff" />
	</svg>
{:else}
	<svg
		class={className}
		width={size}
		height={Math.round(size * 0.831)}
		viewBox="9 12.5 32.5 27"
		fill="none"
		xmlns="http://www.w3.org/2000/svg"
		aria-hidden="true"
	>
		<path d={HEART} fill="currentColor" />
	</svg>
{/if}

<style>
	svg {
		display: block;
		flex-shrink: 0;
	}
</style>

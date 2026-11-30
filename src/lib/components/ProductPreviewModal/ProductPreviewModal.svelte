<script>
	import { base } from '$app/paths';
	import { pullDirection } from 'babrs-ui';
	import { formatPrice, productBadges } from '$lib/content/baikalProducts/index.js';

	/**
	 * Модальное окно быстрого просмотра товара на главной.
	 * Внутри — фотографии, короткое описание, цена и кнопка «Подробнее»,
	 * которая ведёт на страницу товара.
	 *
	 * @typedef {Object} Props
	 * @property {Object} product
	 * @property {() => void} onclose
	 */

	/** @type {Props} */
	let { product, onclose } = $props();

	let dialog = $state(/** @type {HTMLElement|null} */ (null));
	let active = $state(0);
	/** @type {HTMLElement|null} */
	let previousFocus = null;

	const href = $derived(`${base}/product/${product.slug}/`);
	const price = $derived(formatPrice(product));
	const badgeText = $derived(product.badge ? productBadges[product.badge] : '');

	$effect(() => {
		previousFocus = /** @type {HTMLElement|null} */ (document.activeElement);
		const scrollbar = window.innerWidth - document.documentElement.clientWidth;
		document.body.style.overflow = 'hidden';
		if (scrollbar > 0) document.body.style.paddingRight = `${scrollbar}px`;

		dialog?.focus();

		return () => {
			document.body.style.overflow = '';
			document.body.style.paddingRight = '';
			previousFocus?.focus?.();
		};
	});

	/** @param {KeyboardEvent} event */
	function onKeydown(event) {
		if (event.key === 'Escape') {
			event.stopPropagation();
			onclose();
			return;
		}
		if (event.key !== 'Tab' || !dialog) return;

		const focusable = [...dialog.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])')];
		if (!focusable.length) return;

		const first = focusable[0];
		const last = focusable[focusable.length - 1];
		if (!event.shiftKey && document.activeElement === last) {
			event.preventDefault();
			first.focus();
		}
		if (event.shiftKey && document.activeElement === first) {
			event.preventDefault();
			last.focus();
		}
	}

	/** @param {number} index */
	function select(index) {
		active = index;
	}

	/** @param {{ direction: string, axis: string }} gesture */
	function handleGesture({ direction, axis }) {
		if (axis !== 'x' || product.gallery.length < 2) return;
		const step = direction === 'left' ? 1 : -1;
		active = (active + step + product.gallery.length) % product.gallery.length;
	}
</script>

<svelte:window onkeydown={onKeydown} />

<div
	class="preview"
	role="dialog"
	aria-modal="true"
	aria-labelledby="preview-title"
	bind:this={dialog}
	tabindex="-1"
	style:--preview-accent={product.accent}
>
	<!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_static_element_interactions -->
	<div class="preview__backdrop" onclick={onclose}></div>

	<div class="preview__panel">
		<button class="preview__close" type="button" aria-label="Закрыть предпросмотр" onclick={onclose}>
			×
		</button>

		<div
			class="preview__media"
			{@attach pullDirection({ onswipe: handleGesture, threshold: 36, preventScroll: false, touchAction: 'pan-y' })}
		>
			<img
				class="preview__image"
				src="{base}/{product.gallery[active].src}"
				alt={product.gallery[active].alt}
				decoding="async"
			/>
			<div class="preview__thumbs" role="tablist" aria-label="Фотографии товара">
				{#each product.gallery as image, index (image.src)}
					<button
						class="preview__thumb"
						class:preview__thumb_active={index === active}
						type="button"
						role="tab"
						aria-selected={index === active}
						aria-label={image.alt}
						onclick={() => select(index)}
					>
						<img src="{base}/{image.src}" alt="" aria-hidden="true" loading="lazy" decoding="async" />
					</button>
				{/each}
			</div>
		</div>

		<div class="preview__body">
			{#if badgeText}
				<p class="preview__badge">{badgeText}</p>
			{/if}
			<p class="preview__mineral">{product.mineral}</p>
			<h2 class="preview__title" id="preview-title">{product.name}</h2>
			<p class="preview__desc">{product.description}</p>

			<ul class="preview__highlights">
				{#each product.highlights as highlight (highlight)}
					<li class="preview__highlight">{highlight}</li>
				{/each}
			</ul>

			<div class="preview__price-row">
				<span class="preview__price">{price}</span>
				<span class="preview__stock">В наличии, ручная сборка</span>
			</div>

			<div class="preview__actions">
				<a class="button button_primary" href={href} onclick={onclose}>Подробнее о товаре</a>
				<button class="button button_outline" type="button" onclick={onclose}>Закрыть</button>
			</div>

			<p class="preview__hint">Доставка по России, по Иркутску — самовывоз.</p>
		</div>
	</div>
</div>

<style>
	.preview {
		position: fixed;
		inset: 0;
		z-index: 200;
		display: grid;
		place-items: center;
		padding: var(--space-md);
		outline: none;
	}

	.preview__backdrop {
		position: absolute;
		inset: 0;
		background: color-mix(in srgb, #061018 72%, transparent);
		backdrop-filter: blur(4px);
		animation: preview-fade var(--duration-normal, 200ms) ease-out;
	}

	.preview__panel {
		position: relative;
		z-index: 1;
		display: grid;
		grid-template-columns: minmax(0, 0.95fr) minmax(0, 1fr);
		gap: var(--space-lg);
		width: min(60rem, 100%);
		max-height: min(88vh, 44rem);
		overflow: auto;
		padding: var(--space-lg);
		border-radius: var(--radius-xl);
		background: var(--color-surface);
		box-shadow: var(--shadow-lg, 0 24px 60px rgba(0, 0, 0, 0.35));
		animation: preview-rise var(--duration-normal, 200ms) ease-out;
	}

	.preview__close {
		position: absolute;
		top: var(--space-sm);
		right: var(--space-sm);
		z-index: 2;
		width: 2.25rem;
		height: 2.25rem;
		border: 1px solid var(--color-border);
		border-radius: 50%;
		background: var(--color-surface);
		color: var(--color-text);
		font-size: 1.25rem;
		line-height: 1;
		cursor: pointer;
	}

	.preview__close:hover {
		background: var(--color-bg-alt);
	}

	.preview__media {
		display: grid;
		gap: var(--space-sm);
		align-content: start;
	}

	.preview__image {
		width: 100%;
		height: auto;
		aspect-ratio: 2 / 3;
		object-fit: cover;
		border-radius: var(--radius-lg);
		background: var(--color-bg-alt);
	}

	.preview__thumbs {
		display: grid;
		grid-template-columns: repeat(4, minmax(0, 1fr));
		gap: 0.4rem;
	}

	.preview__thumb {
		padding: 0;
		overflow: hidden;
		border: 2px solid transparent;
		border-radius: var(--radius-md);
		background: none;
		cursor: pointer;
		opacity: 0.65;
		transition:
			opacity var(--duration-fast, 120ms),
			border-color var(--duration-fast, 120ms);
	}

	.preview__thumb img {
		display: block;
		width: 100%;
		aspect-ratio: 2 / 3;
		object-fit: cover;
	}

	.preview__thumb:hover {
		opacity: 1;
	}

	.preview__thumb_active {
		opacity: 1;
		border-color: var(--preview-accent, var(--color-primary));
	}

	.preview__body {
		display: grid;
		gap: var(--space-sm);
		align-content: start;
		padding-right: 2rem;
	}

	.preview__badge {
		justify-self: start;
		margin: 0;
		padding: 0.25rem 0.65rem;
		border-radius: var(--radius-pill);
		background: var(--preview-accent, var(--color-primary));
		color: #fff;
		font-size: var(--font-size-xs);
		font-weight: var(--font-weight-bold);
		letter-spacing: 0.04em;
		text-transform: uppercase;
	}

	.preview__mineral {
		margin: 0;
		color: var(--color-primary);
		font-size: var(--font-size-xs);
		font-weight: var(--font-weight-bold);
		letter-spacing: 0.08em;
		text-transform: uppercase;
	}

	.preview__title {
		margin: 0;
		font-family: var(--font-display);
		font-size: var(--font-size-xl);
		font-weight: var(--font-weight-black);
		line-height: 1.15;
	}

	.preview__desc {
		margin: 0;
		color: var(--color-text-muted);
		font-size: var(--font-size-sm);
		line-height: 1.6;
	}

	.preview__highlights {
		display: grid;
		gap: 0.4rem;
		margin: 0;
		padding: 0;
		list-style: none;
	}

	.preview__highlight {
		position: relative;
		padding-left: 1.4rem;
		font-size: var(--font-size-sm);
		line-height: 1.5;
	}

	.preview__highlight::before {
		content: '';
		position: absolute;
		left: 0;
		top: 0.55em;
		width: 7px;
		height: 7px;
		border-radius: 50%;
		background: var(--preview-accent, var(--color-primary));
	}

	.preview__price-row {
		display: flex;
		flex-wrap: wrap;
		align-items: baseline;
		gap: var(--space-sm);
	}

	.preview__price {
		font-family: var(--font-display);
		font-size: var(--font-size-xl);
		font-weight: var(--font-weight-black);
	}

	.preview__stock {
		color: var(--color-text-muted);
		font-size: var(--font-size-sm);
	}

	.preview__actions {
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-sm);
	}

	.preview__hint {
		margin: 0;
		color: var(--color-text-muted);
		font-size: var(--font-size-xs);
	}

	@keyframes preview-fade {
		from {
			opacity: 0;
		}
		to {
			opacity: 1;
		}
	}

	@keyframes preview-rise {
		from {
			opacity: 0;
			transform: translateY(12px);
		}
		to {
			opacity: 1;
			transform: translateY(0);
		}
	}

	@media (max-width: 900px) {
		.preview__panel {
			grid-template-columns: minmax(0, 1fr);
			max-height: 92vh;
			padding: var(--space-md);
		}

		.preview__body {
			padding-right: 0;
		}
	}
</style>

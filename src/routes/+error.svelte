<script>
	import { page } from '$app/state';
	import { base } from '$app/paths';

	const isNotFound = $derived(page.status === 404);
	const heading = $derived(isNotFound ? 'Страница не найдена' : 'Что-то пошло не так');
	const message = $derived(
		page.error?.message && !isNotFound
			? page.error.message
			: isNotFound
				? 'Похоже, ссылка устарела или страница переехала.'
				: 'Мы уже разбираемся. Попробуйте обновить страницу через минуту.'
	);
</script>

<svelte:head>
	<title>{heading} | Добрый Доббль</title>
	<meta name="robots" content="noindex, follow" />
</svelte:head>

<section class="error-page">
	<div class="container error-page__inner">
		<p class="error-page__code">{page.status}</p>
		<h1 class="error-page__title">{heading}</h1>
		<p class="error-page__text">{message}</p>
		<div class="error-page__actions">
			<a class="button button_primary button_md" href="{base}/">На главную</a>
			<a class="button button_outline button_md" href="{base}/#catalog">К каталогу</a>
		</div>
	</div>
</section>

<style>
	.error-page {
		padding-block: var(--space-2xl);
	}

	.error-page__inner {
		display: grid;
		justify-items: center;
		gap: var(--space-sm);
		text-align: center;
	}

	.error-page__code {
		margin: 0;
		font-family: var(--font-display);
		font-size: var(--font-size-h2);
		font-weight: var(--font-weight-black);
		color: var(--color-text-muted);
		letter-spacing: var(--tracking-display);
	}

	.error-page__title {
		margin: 0;
		font-size: var(--font-size-h3);
	}

	.error-page__text {
		margin: 0;
		max-width: 46ch;
		color: var(--color-text-muted);
	}

	.error-page__actions {
		display: flex;
		flex-wrap: wrap;
		justify-content: center;
		gap: var(--space-sm);
		margin-top: var(--space-md);
	}
</style>

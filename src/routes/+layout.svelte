<script>
	import '$lib/css/global.css';
	import { base } from '$app/paths';
</script>

<header class="app-header">
	<div class="container">
		<a href="{base}/" class="logo">
			<span class="logo-icon">🌊</span>
			<span class="logo-text">Добрый Доббль</span>
		</a>
		<nav class="nav">
			<a href="{base}/">Главная</a>
			<a href="{base}/#products">Товары</a>
		</nav>
	</div>
</header>

<main>
	<slot />
</main>

<footer class="app-footer">
	<div class="container">
		<div class="footer-content">
			<div class="footer-section">
				<h3>Добрый Доббль</h3>
				<p>Экологичная игра с байкальскими минералами</p>
			</div>
			<div class="footer-section">
				<h3>Контакты</h3>
				<p>📧 info@dobble.local</p>
				<p>📱 +7 (XXX) XXX-XX-XX</p>
			</div>
			<div class="footer-section">
				<h3>О проекте</h3>
				<p>Каждая баночка содержит настоящие байкальские минералы, заключённые в эпоксидную смолу.</p>
			</div>
		</div>
		<div class="footer-bottom">
			<p>&copy; 2026 Добрый Доббль. Все права защищены.</p>
		</div>
	</div>
</footer>

<style>
	:global(body) {
		margin: 0;
		padding: 0;
	}

	.app-header {
		background: var(--color-primary);
		color: white;
		padding: 1rem 0;
		box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
	}

	.app-header :global(.container) {
		display: flex;
		justify-content: space-between;
		align-items: center;
	}

	.logo {
		display: flex;
		align-items: center;
		gap: 0.5rem;
		font-size: 1.3rem;
		font-weight: 600;
		color: white;
		text-decoration: none;
	}

	.logo-icon {
		font-size: 1.5rem;
	}

	.nav {
		display: flex;
		gap: 2rem;
	}

	.nav a {
		color: white;
		text-decoration: none;
		transition: opacity 0.2s;
	}

	.nav a:hover {
		opacity: 0.8;
	}

	main {
		min-height: calc(100vh - 240px);
	}

	.app-footer {
		background: var(--color-surface-raised);
		color: var(--color-text);
		padding: 3rem 0 1rem;
		margin-top: 4rem;
		border-top: 1px solid var(--color-border);
	}

	.footer-content {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
		gap: 2rem;
		margin-bottom: 2rem;
	}

	.footer-section h3 {
		margin: 0 0 1rem 0;
		color: var(--color-primary);
		font-size: 1rem;
	}

	.footer-section p {
		margin: 0.5rem 0;
		color: var(--color-text-muted);
		font-size: 0.95rem;
		line-height: 1.6;
	}

	.footer-bottom {
		text-align: center;
		padding-top: 2rem;
		border-top: 1px solid var(--color-border);
		color: var(--color-text-muted);
		font-size: 0.9rem;
	}

	.footer-bottom p {
		margin: 0;
	}

	:global(.container) {
		max-width: 1200px;
		margin: 0 auto;
		padding: 0 2rem;
	}

	@media (max-width: 768px) {
		.nav {
			gap: 1rem;
			font-size: 0.9rem;
		}

		.logo-text {
			display: none;
		}

		.footer-content {
			grid-template-columns: 1fr;
		}
	}
</style>

<script>
	import { base } from '$app/paths';

	let products = [
		{
			id: 1,
			name: 'Добрый Доббль',
			price: 2500,
			image: '/images/dobble-1.jpg',
			mineral: 'Гранат',
			description: 'Игра с байкальскими минералами'
		},
		{
			id: 2,
			name: 'Добрый Доббль',
			price: 2500,
			image: '/images/dobble-2.jpg',
			mineral: 'Гранат',
			description: 'Игра с байкальскими минералами'
		},
		{
			id: 3,
			name: 'Добрый Доббль',
			price: 2500,
			image: '/images/dobble-3.jpg',
			mineral: 'Гранат',
			description: 'Игра с байкальскими минералами'
		}
	];
</script>

<div class="container">
	<header class="hero">
		<h1>Добрый Доббль</h1>
		<p>Экологичная игра с байкальскими минералами</p>
	</header>

	<section class="products" id="products">
		<div class="grid">
			{#each products as product (product.id)}
				<a href="{base}/product/{product.id}" class="card">
					<div class="image-placeholder">
						<img src="{base}{product.image}" alt={product.name} />
					</div>
					<div class="card-content">
						<h2>{product.name}</h2>
						<p class="mineral">Минерал: {product.mineral}</p>
						<p class="price">{product.price} ₽</p>
					</div>
				</a>
			{/each}
		</div>
	</section>
</div>

<style>
	.container {
		max-width: 1200px;
		margin: 0 auto;
		padding: 2rem;
	}

	.hero {
		text-align: center;
		margin-bottom: 4rem;
	}

	.hero h1 {
		font-size: 2.5rem;
		margin: 0 0 1rem 0;
		color: var(--color-primary);
	}

	.hero p {
		font-size: 1.1rem;
		color: var(--color-text-muted);
	}

	.products {
		margin-bottom: 2rem;
	}

	.grid {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
		gap: 2rem;
	}

	.card {
		display: flex;
		flex-direction: column;
		border: 1px solid var(--color-border);
		border-radius: 8px;
		overflow: hidden;
		text-decoration: none;
		color: inherit;
		transition: transform 0.2s, box-shadow 0.2s;
		background: var(--color-surface);
	}

	.card:hover {
		transform: translateY(-2px);
		box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
	}

	.image-placeholder {
		width: 100%;
		height: 280px;
		background: var(--color-surface-raised);
		display: flex;
		align-items: center;
		justify-content: center;
		color: var(--color-text-muted);
		font-size: 0.9rem;
		overflow: hidden;
	}

	.image-placeholder img {
		width: 100%;
		height: 100%;
		object-fit: cover;
	}

	.card-content {
		padding: 1.5rem;
		flex-grow: 1;
		display: flex;
		flex-direction: column;
	}

	.card-content h2 {
		margin: 0 0 0.5rem 0;
		font-size: 1.1rem;
	}

	.mineral {
		font-size: 0.9rem;
		color: var(--color-text-muted);
		margin: 0.5rem 0;
	}

	.price {
		font-size: 1.3rem;
		font-weight: 600;
		color: var(--color-primary);
		margin-top: auto;
	}

	@media (max-width: 768px) {
		.hero h1 {
			font-size: 2rem;
		}

		.grid {
			grid-template-columns: 1fr;
		}
	}
</style>

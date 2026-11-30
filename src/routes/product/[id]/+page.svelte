<script>
	import { page } from '$app/stores';
	import { base } from '$app/paths';

	// Product data with variations
	const products = {
		1: {
			name: 'Добрый Доббль',
			price: 2500,
			mineral: 'Гранат (гранатовый песок)',
			description: 'Уникальная игра с настоящими байкальскими минералами, заключёнными в эпоксидной смоле. Каждая крышка неповторима благодаря ручной работе и естественным вариациям минерального наполнения.',
			features: [
				'Компактный размер: удобно брать с собой',
				'Экологичная упаковка',
				'Оригинальный геймплей для компании',
				'Настоящие байкальские минералы на крышке'
			],
			capInfo: {
				title: 'Информация о крышке',
				description: 'Крышка игры "Добрый Доббль" — это не просто закрытие коробки, это произведение искусства. Каждая крышка уникальна и содержит различные байкальские минералы.',
				minerals: [
					{
						name: 'Гранат (гранатовый песок)',
						description: 'Красно-коричневый или бурый природный песок из кристаллов граната. Обладает высокой твёрдостью и используется в промышленности.',
						location: 'Встречается в различных местах Байкала'
					}
				],
				process: 'Минералы тщательно отбираются, промываются и укладываются в специальную форму. Затем используется эпоксидная смола, которая обеспечивает прозрачность и долговечность. Волнистый узор на крышке воспроизводит волны озера Байкал.',
				note: 'Благодаря ручной работе каждая крышка уникальна. Вариации в цвете, распределении минералов и оттенков смолы — это норма и добавляют коллекционную ценность.'
			}
		}
	};

	const product = products[$page.params.id] || products[1];

	let hoveredRegion = null;

	const baikalRegions = [
		{ id: 'north', name: 'Северный Байкал', coords: [54.0, 113.5] },
		{ id: 'central', name: 'Центральный Байкал', coords: [53.5, 104.0] },
		{ id: 'south', name: 'Южный Байкал', coords: [51.9, 104.1] }
	];
</script>

<div class="product-container">
	<div class="breadcrumb">
		<a href="{base}/">Главная</a>
		<span>/</span>
		<span>Товар</span>
	</div>

	<div class="product-grid">
		<div class="product-image">
			<div class="image-placeholder">
				<img src="{base}/images/dobble-1.jpg" alt={product.name} />
			</div>
		</div>

		<div class="product-info">
			<h1>{product.name}</h1>
			<p class="price">{product.price} ₽</p>

			<div class="mineral-tag">
				<span>{product.mineral}</span>
			</div>

			<p class="description">{product.description}</p>

			<div class="features">
				<h3>Особенности</h3>
				<ul>
					{#each product.features as feature}
						<li>{feature}</li>
					{/each}
				</ul>
			</div>

			<button class="add-to-cart">Добавить в корзину</button>
		</div>
	</div>

	<section class="cap-info">
		<h2>{product.capInfo.title}</h2>
		<p>{product.capInfo.description}</p>

		<div class="minerals-section">
			<h3>Байкальские минералы на крышке</h3>
			{#each product.capInfo.minerals as mineral}
				<div class="mineral-card">
					<h4>{mineral.name}</h4>
					<p>{mineral.description}</p>
					<p class="location">📍 {mineral.location}</p>
				</div>
			{/each}
		</div>

		<div class="process-section">
			<h3>Процесс создания</h3>
			<p>{product.capInfo.process}</p>
			<p class="note">💡 {product.capInfo.note}</p>
		</div>
	</section>

	<section class="baikal-map">
		<h2>Озеро Байкал — источник материалов</h2>
		<p>Все минералы добываются из экологически чистых районов озера Байкал.</p>

		<div class="map-container">
			<svg viewBox="0 0 400 600" class="baikal-svg">
				<!-- Simplified Baikal outline -->
				<path
					d="M 200 50 Q 250 100 260 150 Q 270 200 265 250 Q 260 300 250 350 Q 240 400 220 450 Q 210 500 200 550 Q 190 500 180 450 Q 160 400 150 350 Q 140 300 135 250 Q 130 200 140 150 Q 150 100 200 50"
					fill="none"
					stroke="var(--color-primary)"
					stroke-width="3"
				/>

				<!-- Regions -->
				{#each baikalRegions as region}
					<g
						on:mouseenter={() => (hoveredRegion = region.id)}
						on:mouseleave={() => (hoveredRegion = null)}
						class="region"
						class:active={hoveredRegion === region.id}
					>
						<circle cx={region.coords[0]} cy={region.coords[1]} r="25" />
						<text x={region.coords[0]} y={region.coords[1]} text-anchor="middle" dominant-baseline="middle">
							{#if hoveredRegion === region.id}
								{region.name}
							{:else}
								{region.name.split(' ')[0]}
							{/if}
						</text>
					</g>
				{/each}
			</svg>
		</div>

		<div class="regions-info">
			{#each baikalRegions as region}
				<div class="region-info" class:active={hoveredRegion === region.id}>
					<h4>{region.name}</h4>
					<p>Экологически чистый район с богатыми месторождениями байкальских минералов.</p>
				</div>
			{/each}
		</div>
	</section>
</div>

<style>
	.product-container {
		max-width: 1200px;
		margin: 0 auto;
		padding: 2rem;
	}

	.breadcrumb {
		display: flex;
		gap: 0.5rem;
		margin-bottom: 2rem;
		color: var(--color-text-muted);
		font-size: 0.95rem;
	}

	.breadcrumb a {
		color: var(--color-primary);
	}

	.product-grid {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 3rem;
		margin-bottom: 4rem;
	}

	.product-image {
		display: flex;
		flex-direction: column;
	}

	.image-placeholder {
		width: 100%;
		aspect-ratio: 1;
		background: var(--color-surface-raised);
		border-radius: 8px;
		display: flex;
		align-items: center;
		justify-content: center;
		color: var(--color-text-muted);
		font-size: 0.95rem;
		overflow: hidden;
		margin-bottom: 1rem;
	}

	.image-placeholder img {
		width: 100%;
		height: 100%;
		object-fit: cover;
	}

	.product-info h1 {
		font-size: 2rem;
		margin-bottom: 0.5rem;
		color: var(--color-primary);
	}

	.price {
		font-size: 1.8rem;
		font-weight: 600;
		color: var(--color-primary);
		margin-bottom: 1rem;
	}

	.mineral-tag {
		display: inline-block;
		background: var(--color-primary);
		color: white;
		padding: 0.5rem 1rem;
		border-radius: 20px;
		font-size: 0.9rem;
		margin-bottom: 1rem;
	}

	.description {
		color: var(--color-text-muted);
		line-height: 1.6;
		margin-bottom: 1.5rem;
	}

	.features {
		margin-bottom: 2rem;
	}

	.features h3 {
		font-size: 1.1rem;
		margin-bottom: 1rem;
	}

	.features ul {
		list-style: none;
		padding: 0;
		margin: 0;
	}

	.features li {
		padding: 0.5rem 0;
		padding-left: 1.5rem;
		position: relative;
	}

	.features li::before {
		content: '✓';
		position: absolute;
		left: 0;
		color: var(--color-primary);
		font-weight: bold;
	}

	.add-to-cart {
		width: 100%;
		padding: 1rem;
		font-size: 1rem;
		font-weight: 600;
	}

	.cap-info {
		background: var(--color-surface-raised);
		padding: 2rem;
		border-radius: 8px;
		margin-bottom: 4rem;
	}

	.cap-info h2 {
		font-size: 1.5rem;
		margin-bottom: 1rem;
		color: var(--color-primary);
	}

	.cap-info > p {
		color: var(--color-text-muted);
		margin-bottom: 2rem;
		line-height: 1.6;
	}

	.minerals-section {
		margin-bottom: 2rem;
	}

	.minerals-section h3 {
		font-size: 1.1rem;
		margin-bottom: 1rem;
	}

	.mineral-card {
		background: var(--color-surface);
		padding: 1rem;
		border-radius: 6px;
		margin-bottom: 1rem;
		border-left: 3px solid var(--color-primary);
	}

	.mineral-card h4 {
		margin: 0 0 0.5rem 0;
		font-size: 1rem;
	}

	.mineral-card p {
		margin: 0.25rem 0;
		color: var(--color-text-muted);
		font-size: 0.95rem;
	}

	.location {
		margin-top: 0.5rem;
	}

	.process-section {
		margin-top: 2rem;
	}

	.process-section h3 {
		font-size: 1.1rem;
		margin-bottom: 1rem;
	}

	.process-section p {
		color: var(--color-text-muted);
		line-height: 1.6;
		margin-bottom: 1rem;
	}

	.note {
		background: var(--color-surface);
		padding: 1rem;
		border-radius: 6px;
		border-left: 3px solid var(--color-primary);
		margin-top: 1rem;
	}

	.baikal-map {
		margin-bottom: 2rem;
	}

	.baikal-map h2 {
		font-size: 1.5rem;
		margin-bottom: 0.5rem;
		color: var(--color-primary);
	}

	.baikal-map > p {
		color: var(--color-text-muted);
		margin-bottom: 2rem;
	}

	.map-container {
		background: var(--color-surface-raised);
		padding: 2rem;
		border-radius: 8px;
		margin-bottom: 2rem;
	}

	.baikal-svg {
		width: 100%;
		max-width: 400px;
		margin: 0 auto;
		display: block;
	}

	.region {
		cursor: pointer;
		transition: opacity 0.2s;
	}

	.region circle {
		fill: var(--color-primary);
		opacity: 0.6;
		transition: opacity 0.2s;
	}

	.region text {
		fill: white;
		font-size: 12px;
		font-weight: 600;
		pointer-events: none;
	}

	.region:hover circle {
		opacity: 0.9;
	}

	.region.active circle {
		opacity: 0.9;
	}

	.regions-info {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
		gap: 1rem;
	}

	.region-info {
		background: var(--color-surface);
		padding: 1rem;
		border-radius: 6px;
		border-left: 3px solid transparent;
		transition: border-color 0.2s;
	}

	.region-info.active {
		border-left-color: var(--color-primary);
		background: var(--color-surface-raised);
	}

	.region-info h4 {
		margin: 0 0 0.5rem 0;
		font-size: 1rem;
	}

	.region-info p {
		margin: 0;
		color: var(--color-text-muted);
		font-size: 0.95rem;
	}

	@media (max-width: 768px) {
		.product-grid {
			grid-template-columns: 1fr;
			gap: 2rem;
		}

		.product-info h1 {
			font-size: 1.5rem;
		}

		.price {
			font-size: 1.5rem;
		}

		.cap-info {
			padding: 1.5rem;
		}

		.regions-info {
			grid-template-columns: 1fr;
		}
	}
</style>

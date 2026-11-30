/** Каналы связи проекта. Используются в поповере «Контакты» и на странице товара. */
const contacts = {
	title: 'Контакты',
	note: 'Заказы, оптовые запросы и вопросы по играм.',
	links: [
		{
			label: 'Telegram',
			value: '@babr_games',
			href: 'https://t.me/babr_games',
			external: true
		},
		{ label: 'Почта', value: 'hello@babr.games', href: 'mailto:hello@babr.games' }
	],
	footer: 'Отвечаем по будням, 10:00–19:00 (Иркутск). Доставка по России.'
};

export default contacts;

import contacts from '../contacts/index.js';

/**
 * Единый список пунктов меню сайта.
 * Один и тот же модуль питает меню в шапке и меню в hero-секции,
 * поэтому набор ссылок и подписи всегда совпадают.
 */
export function buildSiteNav(base = '') {
  return [
    { key: 'catalog', label: 'Каталог', href: `${base}/#catalog` },
    { key: 'symbols', label: 'Символы', href: `${base}/baikal/` },
    { key: 'rules', label: 'Правила', href: `${base}/baikal/rules/` },
    { key: 'contacts', label: 'Контакты', popover: contacts }
  ];
}

/**
 * Помечает текущий раздел: возвращает копию списка с полем current.
 * @param {Array<Record<string, any>>} items
 * @param {string} pathname
 * @param {string} base
 */
export function markActive(items, pathname, base = '') {
  const home = `${base}/`;
  const root = base || '/';

  return items.map((item) => {
    if (!item.key) return item;

    let current = false;
    if (item.key === 'catalog') {
      current = pathname === home || pathname === root || pathname.startsWith(`${base}/product`);
    }
    if (item.key === 'symbols') {
      current = pathname.startsWith(`${base}/baikal/`) && !pathname.startsWith(`${base}/baikal/rules`);
    }
    if (item.key === 'rules') {
      current = pathname.startsWith(`${base}/baikal/rules`);
    }

    return { ...item, current };
  });
}

export default buildSiteNav;

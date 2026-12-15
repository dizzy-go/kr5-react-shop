export const categories = {
  audio: { title: 'Аудио', description: 'Наушники и портативные колонки' },
  wearables: { title: 'Носимые устройства', description: 'Смарт-часы и фитнес-браслеты' },
  accessories: { title: 'Аксессуары', description: 'Клавиатуры, мыши и зарядки' },
};

export const promoCodes = { TECHNOVA10: 10, START5: 5 };
export const emptyCart = { items: [], promoCode: '' };

const rubles = new Intl.NumberFormat('ru-RU', {
  style: 'currency',
  currency: 'RUB',
  maximumFractionDigits: 0,
});

export function money(value) {
  return rubles.format(value);
}

export function productPrice(product) {
  return Math.round(product.price * (1 - (product.discountPercent ?? 0) / 100));
}

export function imageUrl(path) {
  return `${import.meta.env.BASE_URL}${path}`;
}

export function categoryTitle(category) {
  return categories[category]?.title ?? category;
}

export function filterProducts(products, { query, category, sort }) {
  const search = query.trim().toLocaleLowerCase('ru');
  const matches = products.filter((product) =>
    product.title.toLocaleLowerCase('ru').includes(search) &&
    (!category || product.category === category)
  );

  if (sort === 'price-asc') matches.sort((a, b) => productPrice(a) - productPrice(b));
  if (sort === 'price-desc') matches.sort((a, b) => productPrice(b) - productPrice(a));
  if (sort === 'title') matches.sort((a, b) => a.title.localeCompare(b.title, 'ru'));
  if (sort === 'rating') matches.sort((a, b) => b.rating - a.rating);
  return matches;
}

export function normalizeCart(value) {
  const items = (Array.isArray(value?.items) ? value.items : []).filter((line) =>
    Number.isSafeInteger(line?.id) && Number.isSafeInteger(line.quantity) && line.quantity > 0
  );
  const code = value?.promoCode;
  return { items, promoCode: items.length && Object.hasOwn(promoCodes, code) ? code : '' };
}

export function changeQuantity(cart, id, amount) {
  const line = cart.items.find((item) => item.id === id);
  const quantity = (line?.quantity ?? 0) + amount;
  const items = line
    ? cart.items.map((item) => item.id === id ? { id, quantity } : item).filter((item) => item.quantity > 0)
    : [...cart.items, { id, quantity }].filter((item) => item.quantity > 0);
  return { items, promoCode: items.length ? cart.promoCode : '' };
}

export function getCartSummary(cart, products) {
  const lines = cart.items.flatMap(({ id, quantity }) => {
    const product = products.find((item) => item.id === id && item.isAvailable);
    return product ? [{ product, quantity, total: productPrice(product) * quantity }] : [];
  });
  const subtotal = lines.reduce((sum, line) => sum + line.total, 0);
  const percent = promoCodes[cart.promoCode] ?? 0;
  const discount = Math.round(subtotal * percent / 100);
  return { lines, subtotal, discount, total: subtotal - discount };
}

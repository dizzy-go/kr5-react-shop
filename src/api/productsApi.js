const productsUrl = `${import.meta.env.BASE_URL}products.json`;

export async function getProducts(signal) {
  const response = await fetch(productsUrl, { signal });
  if (!response.ok) throw new Error(`HTTP ${response.status}`);

  const products = await response.json();
  if (!Array.isArray(products) || !products.every((product) =>
    Number.isSafeInteger(product?.id) &&
    typeof product.title === 'string' &&
    typeof product.category === 'string' &&
    Number.isFinite(product.price) &&
    typeof product.isAvailable === 'boolean'
  )) {
    throw new Error('Некорректный формат каталога');
  }
  return products;
}

export async function getProductById(productId, signal) {
  if (!/^\d+$/.test(productId)) return null;
  const products = await getProducts(signal);
  return products.find((product) => product.id === Number(productId)) ?? null;
}

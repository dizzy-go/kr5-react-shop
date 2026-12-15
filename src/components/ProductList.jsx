import ProductCard from './ProductCard';

export default function ProductList({ products, favorites, toggleFavorite, addProduct }) {
  return <div className="product-grid">
    {products.map((product) => <ProductCard key={product.id} product={product}
      active={favorites.includes(product.id)} onToggle={toggleFavorite} onAdd={addProduct} />)}
  </div>;
}

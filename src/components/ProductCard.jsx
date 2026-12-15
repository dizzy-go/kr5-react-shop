import { Heart, Plus } from 'lucide-react';
import { Link } from 'react-router-dom';
import { categoryTitle, imageUrl, money, productPrice } from '../utils/shop';

export function Price({ product }) {
  const price = productPrice(product);
  return <span className="price"><strong>{money(price)}</strong>
    {price < product.price && <del>{money(product.price)}</del>}
  </span>;
}

export function FavoriteButton({ product, active, onToggle, className = '' }) {
  return <button type="button" className={`icon-button favorite ${className}`} aria-pressed={active}
    aria-label={`Избранное: ${product.title}`} title={active ? 'Убрать из избранного' : 'Добавить в избранное'}
    onClick={() => onToggle(product.id)}><Heart size={19} fill={active ? 'currentColor' : 'none'} /></button>;
}

export default function ProductCard({ product, active, onToggle, onAdd }) {
  return (
    <article className="product-card">
      <div className="product-media">
        <Link to={`/catalog/${product.id}`} aria-label={product.title}>
          <img src={imageUrl(product.image)} alt="" loading="lazy" width="360" height="240" />
        </Link>
        {product.badgeText && <span className="tag product-tag">{product.badgeText}</span>}
        <FavoriteButton product={product} active={active} onToggle={onToggle} className="card-favorite" />
      </div>
      <div className="product-body">
        <div className="product-meta"><span>{categoryTitle(product.category)}</span><span aria-label={`Рейтинг ${product.rating}`}>★ {product.rating}</span></div>
        <h3><Link to={`/catalog/${product.id}`}>{product.title}</Link></h3>
        <p>{product.description}</p>
        <span className={product.isAvailable ? 'stock' : 'stock stock-off'}>{product.isAvailable ? 'В наличии' : 'Нет в наличии'}</span>
        <div className="product-end">
          <Price product={product} />
          <button type="button" className="icon-button add-button" disabled={!product.isAvailable}
            aria-label={`В корзину: ${product.title}`} onClick={() => onAdd(product)} title="В корзину"><Plus size={19} /></button>
        </div>
      </div>
    </article>
  );
}

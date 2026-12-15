import { useCallback, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getProductById } from '../api/productsApi';
import { PageHeading } from '../components/Layout';
import { FavoriteButton, Price } from '../components/ProductCard';
import { CatalogState, EmptyState } from '../components/Status';
import { useRequest } from '../hooks/useRequest';
import { categoryTitle, imageUrl } from '../utils/shop';

const specsLabels = {
  type: 'Тип',
  connection: 'Подключение',
  battery: 'Питание и автономность',
  anc: 'Особенности',
  weight: 'Вес',
};

function ProductDetails({ product, addProduct, favorites, toggleFavorite }) {
  const [count, setCount] = useState(0);

  return <>
    <PageHeading title={product.title} />
    <div className="detail-grid">
      <div className="detail-media"><img src={imageUrl(product.image)} alt={product.title} width="560" height="420" /></div>
      <section className="detail-body" aria-label="Информация о товаре">
        <div className="product-meta"><Link to={`/category/${product.category}`}>{categoryTitle(product.category)}</Link>
          <span aria-label={`Рейтинг ${product.rating}`}>★ {product.rating}</span></div>
        <Price product={product} />
        <span className={product.isAvailable ? 'stock' : 'stock stock-off'}>{product.isAvailable ? 'В наличии' : 'Нет в наличии'}</span>
        <p>{product.description}</p>
        <div className="button-row">
          <button className="button button-primary" type="button" disabled={!product.isAvailable} onClick={() => {
            addProduct(product);
            setCount((current) => current + 1);
          }}>В корзину</button>
          <Link className="button button-secondary" to={`/order?product=${product.id}`}>Оставить заявку</Link>
          <FavoriteButton product={product} active={favorites.includes(product.id)} onToggle={toggleFavorite} />
        </div>
        <p className="visually-hidden" role="status">{count > 0 && `Добавлено в корзину: ${count}`}</p>
        {product.specs && <div className="specs"><h2>Характеристики</h2><dl>
          {Object.entries(specsLabels).filter(([id]) => product.specs[id]).map(([id, label]) =>
            <div key={id}><dt>{label}</dt><dd>{product.specs[id]}</dd></div>)}
        </dl></div>}
      </section>
    </div>
    <Link className="back-link" to="/catalog">Вернуться в каталог</Link>
  </>;
}

export default function ProductPage(actions) {
  const { productId } = useParams();
  const load = useCallback((signal) => getProductById(productId, signal), [productId]);
  const request = useRequest(load);

  if (request.loading || request.error) return <><PageHeading title="Товар" /><CatalogState request={request} /></>;
  if (!request.data) return <>
    <PageHeading title="Товар не найден" />
    <EmptyState title="Этого товара нет в каталоге"
      action={<Link className="button button-primary" to="/catalog">Вернуться в каталог</Link>} />
  </>;
  return <ProductDetails key={request.data.id} product={request.data} {...actions} />;
}

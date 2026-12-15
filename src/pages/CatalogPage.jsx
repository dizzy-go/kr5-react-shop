import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import CatalogControls, { initialFilters } from '../components/CatalogControls';
import { PageHeading } from '../components/Layout';
import ProductList from '../components/ProductList';
import { CatalogState, EmptyState } from '../components/Status';
import { categories, filterProducts } from '../utils/shop';
import NotFoundPage from './NotFoundPage';

export default function CatalogPage({ catalog, onlyFavorites = false, ...actions }) {
  const { categoryId } = useParams();
  const [filters, setFilters] = useState(initialFilters);
  const [added, setAdded] = useState('');
  if (categoryId && !Object.hasOwn(categories, categoryId)) return <NotFoundPage />;

  const title = onlyFavorites ? 'Избранное' : categories[categoryId]?.title ?? 'Каталог';
  const products = catalog.data ?? [];
  const available = onlyFavorites ? products.filter((product) => actions.favorites.includes(product.id)) : products;
  const matches = filterProducts(available, { ...filters, category: categoryId ?? filters.category });

  function onAdd(product) {
    actions.addProduct(product);
    setAdded(`${product.title} добавлен в корзину.`);
  }

  return <>
    <PageHeading title={title}>{categoryId && <p>{categories[categoryId].description}</p>}</PageHeading>
    <CatalogState request={catalog}>
      {available.length > 0 ? <>
        <CatalogControls filters={filters} fixedCategory={Boolean(categoryId)}
          onChange={(field, value) => setFilters((current) => ({ ...current, [field]: value }))} />
        <div className="results-row"><p role="status">Найдено: {matches.length}</p>
          <button type="button" className="text-button" onClick={() => setFilters(initialFilters)}>Сбросить фильтры</button></div>
        {matches.length > 0 ? <ProductList products={matches} {...actions} addProduct={onAdd} /> :
          <EmptyState title="Товары не найдены">Измените запрос или сбросьте фильтры.</EmptyState>}
      </> : <EmptyState title={onlyFavorites ? 'Избранное пока пусто' : 'Каталог пока пуст'}
        action={onlyFavorites && <Link className="button button-primary" to="/catalog">Открыть каталог</Link>}>
        {onlyFavorites ? 'Нажимайте на сердце, чтобы сохранить товар.' : 'Товары появятся здесь после обновления каталога.'}
      </EmptyState>}
    </CatalogState>
    <p className="visually-hidden" role="status">{added}</p>
  </>;
}

import { Cable, Headphones, Watch } from 'lucide-react';
import { Link } from 'react-router-dom';
import { HomeTitle } from '../components/Layout';
import ProductList from '../components/ProductList';
import { CatalogState, EmptyState } from '../components/Status';
import { categories, imageUrl } from '../utils/shop';

const categoryIcons = { audio: Headphones, wearables: Watch, accessories: Cable };

export default function HomePage({ catalog, ...actions }) {
  return <>
    <HomeTitle />
    <section className="hero">
      <div className="hero-content">
        <h1>Техника для<br />вашего ритма</h1>
        <p>Наушники, смарт-часы и аксессуары для работы, тренировок и отдыха.</p>
        <Link to="/catalog" className="button hero-button">Открыть каталог</Link>
      </div>
      <div className="hero-visual">
        <div className="hero-ring" aria-hidden="true" />
        <img src={imageUrl('images/naushniki.jpg')} alt="Наушники SonicWave Pro" width="620" height="480" />
        <Link to="/catalog/1" className="hero-product"><Headphones size={18} /> SonicWave Pro</Link>
      </div>
    </section>
    <section className="home-section" aria-labelledby="categories-title">
      <div className="section-top"><h2 id="categories-title">Категории</h2></div>
      <div className="category-grid">
        {Object.entries(categories).map(([id, category]) => {
          const Icon = categoryIcons[id];
          return <Link to={`/category/${id}`} className={`category-card category-${id}`} key={id}>
            <span className="category-icon"><Icon size={22} /></span>
            <span><strong>{category.title}</strong><small>{category.description}</small></span>
          </Link>;
        })}
      </div>
    </section>
    <section className="home-section" aria-labelledby="featured-title">
      <div className="section-top"><h2 id="featured-title">Популярные товары</h2><Link to="/catalog">Весь каталог</Link></div>
      <CatalogState request={catalog}>
        {catalog.data?.length ? <ProductList products={catalog.data.slice(0, 3)} {...actions} /> :
          <EmptyState title="Каталог пока пуст" />}
      </CatalogState>
    </section>
  </>;
}

import { lazy, Suspense, useEffect, useMemo } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import { getProducts } from './api/productsApi';
import { Footer, Header } from './components/Layout';
import { CatalogState } from './components/Status';
import { usePersistentState } from './hooks/usePersistentState';
import { useRequest } from './hooks/useRequest';
import { changeQuantity, emptyCart, getCartSummary, normalizeCart } from './utils/shop';
import HomePage from './pages/HomePage';
import NotFoundPage from './pages/NotFoundPage';

const CatalogPage = lazy(() => import('./pages/CatalogPage'));
const ProductPage = lazy(() => import('./pages/ProductPage'));
const CartPage = lazy(() => import('./pages/CartPage'));
const OrderPage = lazy(() => import('./pages/OrderPage'));

export default function App() {
  const { pathname } = useLocation();
  const catalog = useRequest(getProducts);
  const products = catalog.data ?? [];
  const [cart, setCart] = usePersistentState('technova_kr5_cart', emptyCart, normalizeCart);
  const [favorites, setFavorites] = usePersistentState('technova_kr5_favorites', [], (value) =>
    Array.isArray(value) ? [...new Set(value.filter(Number.isSafeInteger))] : []
  );
  const [mode, setMode] = usePersistentState('technova_kr5_theme', 'light', (value) =>
    value === 'dark' ? 'dark' : 'light'
  );
  const theme = useMemo(() => createTheme({
    palette: { mode, primary: { main: mode === 'dark' ? '#a9a1ff' : '#4338e5' } },
    shape: { borderRadius: 12 },
    typography: { fontFamily: 'inherit' },
  }), [mode]);

  useEffect(() => {
    document.documentElement.dataset.theme = mode;
  }, [mode]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  const addProduct = (product) => {
    if (product.isAvailable) setCart((current) => changeQuantity(current, product.id, 1));
  };
  const toggleFavorite = (id) => {
    setFavorites((current) => current.includes(id) ? current.filter((value) => value !== id) : [...current, id]);
  };
  const summary = getCartSummary(cart, products);
  const count = cart.items.reduce((sum, item) => sum + item.quantity, 0);
  const productActions = { addProduct, toggleFavorite, favorites };

  return (
    <ThemeProvider theme={theme}>
      <a className="skip" href="#main" onClick={(event) => {
        event.preventDefault();
        document.getElementById('main').focus();
      }}>К основному содержимому</a>
      <Header count={count} favoriteCount={favorites.length} mode={mode}
        onTheme={() => setMode((current) => current === 'light' ? 'dark' : 'light')} />
      <main id="main" className="container main" tabIndex={-1}>
        <Suspense fallback={<CatalogState request={{ loading: true }} />}>
          <Routes>
            <Route path="/" element={<HomePage catalog={catalog} {...productActions} />} />
            <Route path="/catalog" element={<CatalogPage key="catalog" catalog={catalog} {...productActions} />} />
            <Route path="/catalog/:productId" element={<ProductPage {...productActions} />} />
            <Route path="/category/:categoryId" element={<CatalogPage key={pathname} catalog={catalog} {...productActions} />} />
            <Route path="/favorites" element={<CatalogPage key="favorites" catalog={catalog} onlyFavorites {...productActions} />} />
            <Route path="/cart" element={<CartPage catalog={catalog} cart={cart} setCart={setCart} summary={summary} />} />
            <Route path="/order" element={<OrderPage catalog={catalog} products={products} cart={cart} summary={summary} />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
    </ThemeProvider>
  );
}

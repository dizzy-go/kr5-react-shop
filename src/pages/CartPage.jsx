import { useState } from 'react';
import { Alert, TextField } from '@mui/material';
import { Minus, Plus, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PageHeading } from '../components/Layout';
import OrderSummary from '../components/OrderSummary';
import { CatalogState, EmptyState } from '../components/Status';
import { changeQuantity, emptyCart, imageUrl, money, productPrice, promoCodes } from '../utils/shop';

function PromoForm({ promoCode, onApply }) {
  const [code, setCode] = useState(promoCode);
  const [error, setError] = useState('');

  return <form className="promo-form" onSubmit={(event) => {
    event.preventDefault();
    const normalized = code.trim().toUpperCase();
    if (normalized && !Object.hasOwn(promoCodes, normalized)) {
      setError('Промокод не найден.');
      return;
    }
    onApply(normalized);
    setCode(normalized);
    setError('');
  }}>
    <TextField fullWidth size="small" label="Промокод" value={code} error={Boolean(error)}
      helperText={error || 'Например, TECHNOVA10'} onChange={(event) => {
        setCode(event.target.value);
        setError('');
      }} />
    <div className="button-row">
      <button className="button button-secondary button-small" type="submit">Применить</button>
      {promoCode && <button className="text-button" type="button" onClick={() => {
        setCode('');
        setError('');
        onApply('');
      }}>Сбросить</button>}
    </div>
  </form>;
}

export default function CartPage({ catalog, cart, setCart, summary }) {
  function updateQuantity(id, amount) {
    setCart((current) => changeQuantity(current, id, amount));
  }

  return <>
    <PageHeading title="Корзина" />
    <CatalogState request={catalog}>
      {cart.items.length > summary.lines.length && <Alert severity="warning" className="cart-notice">
        Некоторые сохранённые позиции сейчас недоступны. Они исключены из суммы заказа.
      </Alert>}
      {summary.lines.length > 0 ? <div className="checkout-grid">
        <section className="cart-list panel" aria-label="Товары в корзине">
          <div className="panel-heading"><h2>Выбранные товары</h2>
            <button type="button" className="text-button" onClick={() => setCart(emptyCart)}>Очистить корзину</button></div>
          <ul>{summary.lines.map(({ product, quantity, total }) => <li className="cart-item" key={product.id}>
            <Link to={`/catalog/${product.id}`} className="cart-image">
              <img src={imageUrl(product.image)} alt="" width="96" height="80" />
              <span className="visually-hidden">{product.title}</span>
            </Link>
            <div className="cart-product"><Link to={`/catalog/${product.id}`}>{product.title}</Link><span>{money(productPrice(product))} за шт.</span></div>
            <div className="quantity">
              <button type="button" className="icon-button" aria-label={`Уменьшить количество: ${product.title}`}
                onClick={() => updateQuantity(product.id, -1)}><Minus size={16} /></button>
              <span>{quantity}</span>
              <button type="button" className="icon-button" aria-label={`Увеличить количество: ${product.title}`}
                onClick={() => updateQuantity(product.id, 1)}><Plus size={16} /></button>
            </div>
            <strong className="line-total">{money(total)}</strong>
            <button type="button" className="icon-button remove-button" aria-label={`Удалить: ${product.title}`}
              onClick={() => updateQuantity(product.id, -quantity)}><Trash2 size={17} /></button>
          </li>)}</ul>
          <Link className="back-link" to="/catalog">Продолжить покупки</Link>
        </section>
        <OrderSummary summary={summary} promoCode={cart.promoCode}>
          <PromoForm promoCode={cart.promoCode} onApply={(code) => setCart((current) => ({ ...current, promoCode: code }))} />
          <Link className="button button-primary full-button" to="/order?from=cart">Оформить заявку</Link>
        </OrderSummary>
      </div> : <EmptyState title="Корзина пока пустая"
        action={<Link className="button button-primary" to="/catalog">Открыть каталог</Link>}>
        Добавьте товары, чтобы увидеть расчёт заказа.
      </EmptyState>}
    </CatalogState>
  </>;
}

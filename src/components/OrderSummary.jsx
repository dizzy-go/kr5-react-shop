import { money } from '../utils/shop';

export default function OrderSummary({ summary, promoCode, children, showItems = false }) {
  return <section className="summary panel" aria-label="Итог заказа">
    <h2>Итог заказа</h2>
    {showItems && <ul className="summary-items">
      {summary.lines.map(({ product, quantity, total }) =>
        <li key={product.id}><span>{product.title} × {quantity}</span><strong>{money(total)}</strong></li>)}
    </ul>}
    <dl>
      <div><dt>Товары</dt><dd>{money(summary.subtotal)}</dd></div>
      {summary.discount > 0 && <div className="summary-discount"><dt>Скидка {promoCode}</dt><dd>−{money(summary.discount)}</dd></div>}
      <div className="summary-total"><dt>Итого</dt><dd>{money(summary.total)}</dd></div>
    </dl>
    {children}
  </section>;
}

import Alert from '@mui/material/Alert';
import Skeleton from '@mui/material/Skeleton';
import { PackageOpen } from 'lucide-react';

export function EmptyState({ title, children, action }) {
  return (
    <div className="empty-state">
      <span className="empty-icon"><PackageOpen size={27} /></span>
      <h2>{title}</h2>
      {children && <p>{children}</p>}
      {action}
    </div>
  );
}

export function CatalogState({ request, children }) {
  if (request.loading) {
    return <div className="product-grid" role="status" aria-label="Загрузка каталога">
      {[1, 2, 3].map((id) => <Skeleton className="product-skeleton" key={id} variant="rounded" height={290} />)}
    </div>;
  }
  if (request.error) {
    return <Alert severity="error" action={<button className="button button-secondary button-small"
      type="button" onClick={request.retry}>Повторить</button>}>
      Не удалось загрузить товары. Попробуйте ещё раз.
    </Alert>;
  }
  return children;
}

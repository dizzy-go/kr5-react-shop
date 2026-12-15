import { Link } from 'react-router-dom';
import { PageHeading } from '../components/Layout';
import { EmptyState } from '../components/Status';

export default function NotFoundPage() {
  return <>
    <PageHeading title="Страница не найдена" />
    <EmptyState title="Ошибка 404" action={<Link className="button button-primary" to="/catalog">Перейти в каталог</Link>}>
      Проверьте адрес или выберите товар в каталоге.
    </EmptyState>
  </>;
}

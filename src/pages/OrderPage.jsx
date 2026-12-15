import { useEffect, useRef, useState } from 'react';
import { Alert, Checkbox, CircularProgress, FormControlLabel } from '@mui/material';
import { Link, useLocation, useSearchParams } from 'react-router-dom';
import FormField from '../components/FormField';
import { PageHeading } from '../components/Layout';
import OrderSummary from '../components/OrderSummary';
import { usePersistentState } from '../hooks/usePersistentState';
import { emptyForm, formatPhone, normalizePhone, normalizeTopic, validateOrder } from '../utils/formValidation';

function OrderForm({ catalog, products, cart, summary, initialTopic }) {
  const [draftTopic, setDraftTopic] = usePersistentState('technova_kr5_order_topic', '', normalizeTopic);
  const [form, setForm] = useState(() => ({ ...emptyForm, topic: initialTopic || draftTopic }));
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');
  const timeout = useRef(null);
  const topics = [
    { value: 'general', title: 'Общий вопрос' },
    ...(summary.lines.length ? [{ value: 'cart', title: 'Товары из корзины' }] : []),
    ...products.map((product) => ({ value: `product:${product.id}`, title: product.title })),
  ];
  const selectedTopic = topics.some((topic) => topic.value === form.topic) ? form.topic : '';
  const sending = status === 'sending';

  useEffect(() => {
    setDraftTopic(form.topic);
  }, [form.topic, setDraftTopic]);

  useEffect(() => () => window.clearTimeout(timeout.current), []);

  function change(field, value) {
    setForm((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: '' }));
    setStatus('idle');
  }

  function reset() {
    setForm(emptyForm);
    setErrors({});
    setStatus('idle');
  }

  function submit(event) {
    event.preventDefault();
    if (sending) return;

    const validation = validateOrder(form, topics);
    setErrors(validation);
    const firstError = Object.keys(validation)[0];
    if (firstError) {
      event.currentTarget.elements.namedItem(firstError)?.focus();
      return;
    }

    setStatus('sending');
    timeout.current = window.setTimeout(() => {
      reset();
      setStatus('success');
    }, 350);
  }

  const field = (name, label, props) => <FormField name={name} label={label} error={errors[name]}
    form={name === 'topic' ? { ...form, topic: selectedTopic } : form} onChange={change} {...props} />;

  return <div className="checkout-grid">
    <section className="panel form-panel" aria-label="Форма заявки">
      <h2>Данные для заявки</h2>
      <p className="muted">Укажите контакты и тему. Это учебная заявка, данные обрабатываются в браузере.</p>
      {catalog.error && <Alert severity="warning" action={<button type="button" className="text-button" onClick={catalog.retry}>Повторить</button>}>
        Список товаров недоступен. Можно выбрать общую тему.
      </Alert>}
      <form noValidate onSubmit={submit}>
        <fieldset disabled={sending}>
          <div className="form-grid">
            {field('name', 'Имя', { autoComplete: 'given-name', required: true })}
            {field('email', 'E-mail', { autoComplete: 'email', type: 'email', required: true })}
            {field('phone', 'Телефон', {
              autoComplete: 'tel', type: 'tel', placeholder: '+7 (900) 123-45-67', required: true,
              onBlur: () => {
                const digits = normalizePhone(form.phone);
                if (digits) change('phone', formatPhone(digits));
              },
            })}
            {field('topic', 'Товар или тема', {
              required: true, select: true, slotProps: { select: { native: true }, inputLabel: { shrink: true } },
              children: [<option key="" value="">Выберите тему</option>,
                ...topics.map((topic) => <option key={topic.value} value={topic.value}>{topic.title}</option>)],
            })}
            <div className="form-wide">{field('comment', 'Комментарий', {
              multiline: true, rows: 4, slotProps: { htmlInput: { maxLength: 500 } },
            })}</div>
            <div className="form-wide">
              <FormControlLabel label="Согласен на обработку данных для учебной заявки"
                control={<Checkbox name="agreement" checked={form.agreement} onChange={(event) => change('agreement', event.target.checked)}
                  slotProps={{ input: { 'aria-invalid': Boolean(errors.agreement), 'aria-describedby': errors.agreement ? 'agreement-error' : undefined } }} />} />
              {errors.agreement && <p className="field-error" id="agreement-error">{errors.agreement}</p>}
            </div>
          </div>
          <div className="button-row form-actions">
            <button type="submit" className="button button-primary" disabled={sending}>
              {sending && <CircularProgress size={16} color="inherit" />}{sending ? 'Подготовка…' : 'Подготовить заявку'}
            </button>
            <button type="button" className="button button-secondary" onClick={reset}>Очистить форму</button>
          </div>
        </fieldset>
      </form>
      {status === 'success' && <Alert severity="success" role="status">Заявка подготовлена. Данные не отправлялись на сервер.</Alert>}
    </section>
    {form.topic === 'cart' && summary.lines.length > 0 ?
      <OrderSummary summary={summary} promoCode={cart.promoCode} showItems><Link to="/cart">Изменить корзину</Link></OrderSummary> :
      <aside className="panel order-note"><h2>Черновик заявки</h2><p>Браузер запоминает выбранную тему. Имя, телефон, e-mail и комментарий хранятся только в открытой форме.</p></aside>}
  </div>;
}

export default function OrderPage(props) {
  const [query] = useSearchParams();
  const location = useLocation();
  const product = query.get('product');
  const initialTopic = product ? normalizeTopic(`product:${product}`) : query.get('from') === 'cart' ? 'cart' : '';

  return <>
    <PageHeading title="Оформление заявки" />
    <OrderForm key={location.search} initialTopic={initialTopic} {...props} />
  </>;
}

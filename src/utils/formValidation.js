export const emptyForm = {
  name: '',
  email: '',
  phone: '',
  topic: '',
  comment: '',
  agreement: false,
};

const allowedTopics = ['general', 'cart'];

export function normalizeTopic(value) {
  return typeof value === 'string' && (allowedTopics.includes(value) || /^product:\d+$/.test(value))
    ? value
    : '';
}

export function normalizePhone(raw) {
  const phone = raw.trim();
  if (!/^\+?[0-9\s()-]+$/.test(phone)) return '';

  const digits = phone.replace(/\D/g, '');
  if (phone.startsWith('+')) return /^7\d{10}$/.test(digits) ? digits.slice(1) : '';
  if (/^\d{10}$/.test(digits)) return digits;
  return /^[78]\d{10}$/.test(digits) ? digits.slice(1) : '';
}

export function formatPhone(digits) {
  return `+7 (${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6, 8)}-${digits.slice(8)}`;
}

export function validateOrder(form, topics) {
  const errors = {};
  if (form.name.trim().length < 2) errors.name = 'Введите имя, минимум 2 символа.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) errors.email = 'Введите корректный e-mail.';
  if (!normalizePhone(form.phone)) errors.phone = 'Введите российский номер из 10 цифр или номер с +7 / 8.';
  if (!topics.some((topic) => topic.value === form.topic)) errors.topic = 'Выберите товар или тему заявки.';
  if (!form.agreement) errors.agreement = 'Подтвердите согласие на обработку данных.';
  return errors;
}

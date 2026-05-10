import { useState } from 'react';
import { subscribeNewsletter } from '../lib/api';

const initialState = {
  firstName: '',
  email: '',
};

const NewsletterForm = ({ stacked = false }) => {
  const [form, setForm] = useState(initialState);
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setIsSubmitting(true);
    setMessage('');

    try {
      const response = await subscribeNewsletter(form);
      setMessage(response.message);
      setForm(initialState);
    } catch (error) {
      setMessage(error.message);
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form className={`gap-4 ${stacked ? 'grid' : 'grid md:grid-cols-[1fr_1.2fr_auto]'}`} onSubmit={handleSubmit}>
      <input
        type="text"
        value={form.firstName}
        onChange={(event) => setForm((current) => ({ ...current, firstName: event.target.value }))}
        className="field-input"
        placeholder="称呼"
      />
      <input
        type="email"
        required
        value={form.email}
        onChange={(event) => setForm((current) => ({ ...current, email: event.target.value }))}
        className="field-input"
        placeholder="邮箱地址"
      />
      <button type="submit" className="btn-primary" disabled={isSubmitting}>
        {isSubmitting ? '提交中...' : '加入 DAO Circle'}
      </button>
      {message ? <p className="md:col-span-full text-sm text-brand-wood/70">{message}</p> : null}
    </form>
  );
};

export default NewsletterForm;

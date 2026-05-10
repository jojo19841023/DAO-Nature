import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import PageHero from '../components/PageHero';
import { useCart } from '../context/CartContext';
import { createOrder } from '../lib/api';
import { formatCurrency } from '../lib/format';

const initialCustomer = {
  fullName: '',
  email: '',
  phone: '',
  country: 'Malaysia',
  city: '',
  addressLine1: '',
  addressLine2: '',
  postalCode: '',
};

const CheckoutPage = () => {
  const { items, subtotal, clearCart } = useCart();
  const navigate = useNavigate();
  const [customer, setCustomer] = useState(initialCustomer);
  const [notes, setNotes] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const shippingFee = subtotal >= 2000 ? 0 : 120;
  const total = subtotal + shippingFee;

  async function handleSubmit(event) {
    event.preventDefault();
    setIsSubmitting(true);
    setMessage('');

    try {
      const response = await createOrder({
        customer,
        notes,
        items: items.map((item) => ({ slug: item.slug, quantity: item.quantity })),
      });
      clearCart();
      navigate(`/order/${response.orderNumber}`);
    } catch (error) {
      setMessage(error.message);
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div>
      <PageHero
        eyebrow="CHECKOUT"
        title="正式下单"
        description="这一页已经连到后端订单接口，提交后会写入本地持久化数据。"
        image="/assets/earth.png"
      />
      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-10 lg:grid-cols-[1fr_0.75fr]">
          <form className="grid gap-5" onSubmit={handleSubmit}>
            <div className="grid gap-5 md:grid-cols-2">
              <input className="field-input" placeholder="收货人姓名" value={customer.fullName} onChange={(event) => setCustomer((current) => ({ ...current, fullName: event.target.value }))} />
              <input className="field-input" type="email" placeholder="邮箱" value={customer.email} onChange={(event) => setCustomer((current) => ({ ...current, email: event.target.value }))} />
              <input className="field-input" placeholder="电话" value={customer.phone} onChange={(event) => setCustomer((current) => ({ ...current, phone: event.target.value }))} />
              <input className="field-input" placeholder="国家" value={customer.country} onChange={(event) => setCustomer((current) => ({ ...current, country: event.target.value }))} />
              <input className="field-input" placeholder="城市" value={customer.city} onChange={(event) => setCustomer((current) => ({ ...current, city: event.target.value }))} />
              <input className="field-input" placeholder="邮编" value={customer.postalCode} onChange={(event) => setCustomer((current) => ({ ...current, postalCode: event.target.value }))} />
            </div>
            <input className="field-input" placeholder="地址 1" value={customer.addressLine1} onChange={(event) => setCustomer((current) => ({ ...current, addressLine1: event.target.value }))} />
            <input className="field-input" placeholder="地址 2" value={customer.addressLine2} onChange={(event) => setCustomer((current) => ({ ...current, addressLine2: event.target.value }))} />
            <textarea className="field-input min-h-32" placeholder="订单备注" value={notes} onChange={(event) => setNotes(event.target.value)} />
            <button type="submit" className="btn-primary" disabled={isSubmitting || items.length === 0}>
              {isSubmitting ? '提交中...' : '确认下单'}
            </button>
            {message ? <p className="text-sm text-brand-sage">{message}</p> : null}
          </form>

          <aside className="rounded-sm border border-brand-sand bg-brand-linen/40 p-8">
            <p className="eyebrow mb-4">ORDER SUMMARY</p>
            <div className="space-y-4">
              {items.map((item) => (
                <div key={item.slug} className="flex justify-between gap-6 text-sm text-brand-wood/75">
                  <span>{item.name} × {item.quantity}</span>
                  <span>{formatCurrency(item.price * item.quantity)}</span>
                </div>
              ))}
            </div>
            <div className="mt-8 space-y-3 border-t border-brand-sand pt-6 text-sm">
              <div className="flex justify-between"><span>小计</span><span>{formatCurrency(subtotal)}</span></div>
              <div className="flex justify-between"><span>配送</span><span>{shippingFee === 0 ? '免运费' : formatCurrency(shippingFee)}</span></div>
              <div className="flex justify-between text-base font-medium"><span>总计</span><span>{formatCurrency(total)}</span></div>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
};

export default CheckoutPage;

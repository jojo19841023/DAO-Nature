import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import LoadingBlock from '../components/LoadingBlock';
import PageHero from '../components/PageHero';
import { getOrder } from '../lib/api';
import { formatCurrency } from '../lib/format';

const OrderConfirmationPage = () => {
  const { orderNumber } = useParams();
  const [order, setOrder] = useState(null);

  useEffect(() => {
    getOrder(orderNumber).then(setOrder);
  }, [orderNumber]);

  if (!order) {
    return <LoadingBlock title="正在获取订单确认..." />;
  }

  return (
    <div>
      <PageHero
        eyebrow="ORDER CONFIRMED"
        title={`订单 ${order.orderNumber}`}
        description="前后端闭环已经形成: 订单已写入后端持久化数据，可用于后续接支付、邮件或后台管理。"
        image="/assets/hero.png"
      />
      <section className="mx-auto max-w-5xl px-6 py-16">
        <div className="rounded-sm border border-brand-sand bg-brand-linen/40 p-8">
          <p className="text-lg text-brand-wood/75">收货人: {order.customer.fullName}</p>
          <p className="mt-2 text-brand-wood/65">{order.customer.country} · {order.customer.city} · {order.customer.addressLine1}</p>
          <div className="mt-8 space-y-4">
            {order.items.map((item) => (
              <div key={item.slug} className="flex justify-between text-sm text-brand-wood/75">
                <span>{item.name} × {item.quantity}</span>
                <span>{formatCurrency(item.subtotal)}</span>
              </div>
            ))}
          </div>
          <div className="mt-8 border-t border-brand-sand pt-6">
            <div className="flex justify-between text-base font-medium">
              <span>订单总计</span>
              <span>{formatCurrency(order.total)}</span>
            </div>
          </div>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link to="/shop" className="btn-primary">继续逛逛</Link>
            <Link to="/journal" className="btn-outline">阅读 DAO Journal</Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default OrderConfirmationPage;

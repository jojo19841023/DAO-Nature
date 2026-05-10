import { Link } from 'react-router-dom';
import PageHero from '../components/PageHero';
import { useCart } from '../context/CartContext';
import { formatCurrency } from '../lib/format';

const CartPage = () => {
  const { items, subtotal, updateQuantity, removeItem } = useCart();

  return (
    <div>
      <PageHero
        eyebrow="SHOPPING BAG"
        title="购物袋"
        description="这里已经接上真实商品数据与数量更新逻辑，可直接进入结账。"
        image="/assets/metal.png"
      />
      <section className="mx-auto max-w-7xl px-6 py-16">
        {items.length === 0 ? (
          <div className="rounded-sm border border-brand-sand bg-brand-linen/50 p-10">
            <p className="text-lg text-brand-wood/70">购物袋还是空的，去挑一件适合此刻状态的器物吧。</p>
            <Link to="/shop" className="btn-primary mt-6 inline-flex">进入商城</Link>
          </div>
        ) : (
          <div className="grid gap-10 lg:grid-cols-[1.4fr_0.6fr]">
            <div className="space-y-6">
              {items.map((item) => (
                <article key={item.slug} className="grid gap-5 rounded-sm border border-brand-sand p-5 md:grid-cols-[160px_1fr_auto]">
                  <img src={item.coverImage} alt={item.name} className="aspect-square w-full rounded-sm object-cover" />
                  <div>
                    <h2 className="text-2xl font-serif italic text-brand-wood">{item.name}</h2>
                    <p className="mt-3 text-brand-wood/60">{formatCurrency(item.price)}</p>
                  </div>
                  <div className="flex flex-col items-start gap-3 md:items-end">
                    <input
                      type="number"
                      min="1"
                      className="field-input w-24"
                      value={item.quantity}
                      onChange={(event) => updateQuantity(item.slug, Number(event.target.value))}
                    />
                    <button className="text-sm text-brand-sage" onClick={() => removeItem(item.slug)}>
                      移除
                    </button>
                  </div>
                </article>
              ))}
            </div>
            <aside className="rounded-sm border border-brand-sand bg-brand-linen/40 p-8">
              <p className="eyebrow mb-4">ORDER SUMMARY</p>
              <div className="flex justify-between text-base text-brand-wood/80">
                <span>小计</span>
                <span>{formatCurrency(subtotal)}</span>
              </div>
              <p className="mt-4 text-sm leading-7 text-brand-wood/55">满 ¥2,000 包邮；未满则结账时加收 ¥120 配送费。</p>
              <Link to="/checkout" className="btn-primary mt-8 inline-flex w-full justify-center">
                进入结账
              </Link>
            </aside>
          </div>
        )}
      </section>
    </div>
  );
};

export default CartPage;

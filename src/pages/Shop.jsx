import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import LoadingBlock from '../components/LoadingBlock';
import PageHero from '../components/PageHero';
import ProductCard from '../components/ProductCard';
import { getProducts } from '../lib/api';

const filters = [
  { label: '全部', value: '' },
  { label: '水', value: 'water' },
  { label: '木', value: 'wood' },
  { label: '火', value: 'fire' },
  { label: '土', value: 'earth' },
  { label: '金', value: 'metal' },
];

const Shop = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState(null);
  const [query, setQuery] = useState(searchParams.get('q') || '');
  const element = searchParams.get('element') || '';

  useEffect(() => {
    let cancelled = false;

    getProducts({ element, q: searchParams.get('q') || '' }).then((data) => {
      if (!cancelled) {
        setProducts(data);
      }
    });

    return () => {
      cancelled = true;
    };
  }, [element, searchParams]);

  const title = useMemo(() => {
    const active = filters.find((item) => item.value === element);
    return active && active.label !== '全部' ? `${active.label}元素器物` : '能量器物商城';
  }, [element]);

  if (!products) {
    return <LoadingBlock title="正在整理商城内容..." />;
  }

  return (
    <div>
      <PageHero
        eyebrow="ENERGY OBJECTS"
        title={title}
        description="从静态原型升级为可浏览、可筛选、可下单的正式商品页。"
        image="/assets/earth.png"
      />

      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-5 md:grid-cols-[1fr_auto] md:items-end">
          <form
            onSubmit={(event) => {
              event.preventDefault();
              const next = new URLSearchParams(searchParams);
              if (query) next.set('q', query);
              else next.delete('q');
              setSearchParams(next);
            }}
            className="grid gap-4 md:grid-cols-[1fr_auto]"
          >
            <input
              className="field-input"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="搜索珍珠、玛瑙、沉香..."
            />
            <button className="btn-outline" type="submit">搜索</button>
          </form>

          <div className="flex flex-wrap gap-2">
            {filters.map((filter) => (
              <button
                key={filter.value}
                className={`rounded-full px-4 py-2 text-sm transition ${
                  element === filter.value
                    ? 'bg-brand-wood text-brand-pearl'
                    : 'bg-brand-linen text-brand-wood'
                }`}
                onClick={() => {
                  const next = new URLSearchParams(searchParams);
                  if (filter.value) next.set('element', filter.value);
                  else next.delete('element');
                  setSearchParams(next);
                }}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-14 grid gap-10 md:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
};

export default Shop;

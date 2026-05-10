import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import LoadingBlock from '../components/LoadingBlock';
import ProductCard from '../components/ProductCard';
import { useCart } from '../context/CartContext';
import { getProduct, getProducts } from '../lib/api';
import { formatCurrency } from '../lib/format';

const ProductDetail = () => {
  const { slug } = useParams();
  const { addItem } = useCart();
  const [product, setProduct] = useState(null);
  const [recommended, setRecommended] = useState([]);
  const [message, setMessage] = useState('');

  useEffect(() => {
    async function load() {
      const productData = await getProduct(slug);
      setProduct(productData);
      const related = await getProducts({ collection: productData.collection, limit: 4 });
      setRecommended(related.filter((item) => item.slug !== productData.slug).slice(0, 3));
    }

    load();
  }, [slug]);

  if (!product) {
    return <LoadingBlock title="正在打开器物详情..." />;
  }

  return (
    <div className="px-6 py-16">
      <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <div className="overflow-hidden rounded-sm bg-brand-linen">
            <img src={product.coverImage} alt={product.name} className="h-full w-full object-cover" />
          </div>
          <div className="mt-5 grid grid-cols-2 gap-4">
            {product.gallery.map((image) => (
              <div key={image} className="aspect-square overflow-hidden rounded-sm bg-brand-linen">
                <img src={image} alt={product.name} className="h-full w-full object-cover" />
              </div>
            ))}
          </div>
        </div>

        <div className="lg:sticky lg:top-32 lg:self-start">
          <p className="eyebrow">{product.element} · {product.category}</p>
          <h1 className="mt-3 text-4xl font-serif italic text-brand-wood md:text-5xl">{product.name}</h1>
          <p className="mt-4 text-lg leading-8 text-brand-wood/70">{product.subtitle}</p>
          <p className="mt-6 text-2xl italic text-brand-wood">{formatCurrency(product.price, product.currency)}</p>

          <div className="mt-10 grid gap-6 border-y border-brand-sand py-10">
            <div>
              <p className="eyebrow mb-2">女性状态</p>
              <p className="text-base text-brand-wood/80">{product.state}</p>
            </div>
            <div>
              <p className="eyebrow mb-2">材质说明</p>
              <p className="text-base text-brand-wood/80">{product.material}</p>
            </div>
            <div>
              <p className="eyebrow mb-2">适合场景</p>
              <p className="text-base text-brand-wood/80">{product.scenario}</p>
            </div>
            <div>
              <p className="eyebrow mb-2">搭配建议</p>
              <p className="text-base text-brand-wood/80">{product.pairing}</p>
            </div>
          </div>

          <div className="mt-8 space-y-4">
            <blockquote className="border-l border-brand-sage pl-5 text-lg font-serif italic leading-8 text-brand-wood/80">
              {product.emotion}
            </blockquote>
            <p className="text-base leading-8 text-brand-wood/70">{product.story}</p>
          </div>

          <div className="mt-10 flex flex-col gap-4">
            <button
              className="btn-primary"
              onClick={() => {
                addItem(product, 1);
                setMessage('已加入购物袋。');
              }}
            >
              加入购物袋
            </button>
            <Link to="/checkout" className="btn-outline text-center">
              直接结账
            </Link>
            {message ? <p className="text-sm text-brand-sage">{message}</p> : null}
          </div>
        </div>
      </div>

      <section className="mx-auto mt-24 max-w-7xl">
        <div className="mb-10 flex items-end justify-between">
          <div>
            <p className="eyebrow mb-3">YOU MAY ALSO LIKE</p>
            <h2 className="text-3xl font-serif italic text-brand-wood">同系列推荐</h2>
          </div>
          <Link to="/shop" className="eyebrow text-brand-wood hover:text-brand-sage">回到商城</Link>
        </div>
        <div className="grid gap-8 md:grid-cols-3">
          {recommended.map((item) => (
            <ProductCard key={item.slug} product={item} compact />
          ))}
        </div>
      </section>
    </div>
  );
};

export default ProductDetail;

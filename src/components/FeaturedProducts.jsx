import { Link } from 'react-router-dom';
import ProductCard from './ProductCard';
import SectionHeading from './SectionHeading';

const FeaturedProducts = ({ products = [] }) => {
  return (
    <section className="bg-brand-linen px-6 py-28">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="SELECTED OBJECTS"
            title="精选能量器物"
            description="已经带上价格、状态与实际场景的产品卡片，让浏览和下单都更接近正式运营状态。"
          />
          <Link to="/shop" className="eyebrow text-brand-wood hover:text-brand-sage">
            查看全部商品
          </Link>
        </div>

        <div className="mt-16 grid gap-10 md:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;

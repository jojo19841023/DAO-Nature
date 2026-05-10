import { Link } from 'react-router-dom';
import { formatCurrency } from '../lib/format';

const ProductCard = ({ product, compact = false }) => {
  return (
    <article className="group">
      <Link to={`/shop/${product.slug}`} className="block">
        <div className={`overflow-hidden rounded-sm bg-brand-linen ${compact ? 'aspect-[4/5]' : 'aspect-square'}`}>
          <img
            src={product.coverImage}
            alt={product.name}
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        </div>
        <div className="mt-6 space-y-2">
          <p className="eyebrow">{product.element}</p>
          <h3 className="text-xl text-brand-wood">{product.name}</h3>
          <p className="text-sm leading-7 text-brand-wood/60">{product.shortDescription}</p>
          <p className="text-base italic text-brand-wood/80">
            {formatCurrency(product.price, product.currency)}
          </p>
        </div>
      </Link>
    </article>
  );
};

export default ProductCard;

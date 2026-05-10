import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import LoadingBlock from '../components/LoadingBlock';
import PageHero from '../components/PageHero';
import ProductCard from '../components/ProductCard';
import { getCollections, getProducts } from '../lib/api';

const CollectionPage = () => {
  const { slug } = useParams();
  const [collection, setCollection] = useState(null);
  const [products, setProducts] = useState([]);

  useEffect(() => {
    Promise.all([getCollections(), getProducts({ collection: slug })]).then(([collections, productData]) => {
      setCollection(collections.find((item) => item.slug === slug));
      setProducts(productData);
    });
  }, [slug]);

  if (!collection) {
    return <LoadingBlock title="正在打开系列页面..." />;
  }

  return (
    <div>
      <PageHero
        eyebrow={collection.name}
        title={collection.title}
        description={collection.description}
        image={collection.image}
      />
      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
};

export default CollectionPage;

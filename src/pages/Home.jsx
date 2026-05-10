import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Hero from '../components/Hero';
import FiveElements from '../components/FiveElements';
import FeaturedProducts from '../components/FeaturedProducts';
import SectionHeading from '../components/SectionHeading';
import LoadingBlock from '../components/LoadingBlock';
import { getArticles, getProducts, getSite } from '../lib/api';
import { formatDate } from '../lib/format';

const Home = () => {
  const [site, setSite] = useState(null);
  const [products, setProducts] = useState([]);
  const [articles, setArticles] = useState([]);

  useEffect(() => {
    Promise.all([getSite(), getProducts({ featured: true, limit: 6 }), getArticles({ limit: 3 })]).then(
      ([siteData, productData, articleData]) => {
        setSite(siteData);
        setProducts(productData);
        setArticles(articleData);
      }
    );
  }, []);

  if (!site) {
    return <LoadingBlock title="正在打开 DAO 的品牌首页..." />;
  }

  return (
    <div>
      <Hero hero={site.hero} />

      <section className="px-6 py-24">
        <div className="mx-auto max-w-4xl text-center">
          <p className="eyebrow mb-4">OUR BELIEF</p>
          <blockquote className="text-3xl font-serif italic leading-relaxed text-brand-wood md:text-5xl">
            我们相信，饰品不是装饰，而是女性日常能量的器物。
          </blockquote>
        </div>
      </section>

      <FiveElements />
      <FeaturedProducts products={products} />

      <section className="bg-[#E2DFD9] px-6 py-28">
        <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-2 md:items-center">
          <div className="overflow-hidden rounded-sm">
            <img src="/assets/metal.png" alt="Mother and Daughter" className="h-full w-full object-cover" />
          </div>
          <div>
            <SectionHeading
              eyebrow="MOTHER & DAUGHTER"
              title="母女守护系列"
              description="把可以佩戴的守护感，做成适合送给母亲、女儿和未来自己的礼物。"
            />
            <Link to="/collections/mother-daughter" className="btn-outline mt-10 inline-flex">
              进入系列
            </Link>
          </div>
        </div>
      </section>

      <section className="px-6 py-28">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="DAO JOURNAL"
            title="品牌杂志"
            description="关于珍珠、棉麻、热带慢生活与女性能量的内容区，也已经接上真实文章数据。"
            align="center"
          />
          <div className="mt-16 grid gap-10 md:grid-cols-3">
            {articles.map((article) => (
              <Link key={article.slug} to={`/journal/${article.slug}`} className="group block">
                <div className="aspect-[4/3] overflow-hidden rounded-sm bg-brand-linen">
                  <img
                    src={article.coverImage}
                    alt={article.title}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="mt-6">
                  <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.24em] text-brand-sage">
                    <span>{article.category}</span>
                    <span>{formatDate(article.publishedAt)}</span>
                  </div>
                  <h3 className="mt-3 text-2xl font-serif italic text-brand-wood">{article.title}</h3>
                  <p className="mt-3 text-base leading-7 text-brand-wood/65">{article.excerpt}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;

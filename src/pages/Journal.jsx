import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import LoadingBlock from '../components/LoadingBlock';
import PageHero from '../components/PageHero';
import { getArticles } from '../lib/api';
import { formatDate } from '../lib/format';

const Journal = () => {
  const [articles, setArticles] = useState([]);

  useEffect(() => {
    getArticles().then(setArticles);
  }, []);

  if (articles.length === 0) {
    return <LoadingBlock title="正在翻开 DAO Journal..." />;
  }

  return (
    <div>
      <PageHero
        eyebrow="DAO JOURNAL"
        title="品牌杂志"
        description="把品牌故事、热带生活和女性审美经验，沉淀成可持续更新的内容入口。"
        image="/assets/hero.png"
      />
      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-12 md:grid-cols-2">
          {articles.map((article) => (
            <Link key={article.slug} to={`/journal/${article.slug}`} className="group grid gap-6 md:grid-cols-[0.95fr_1.05fr]">
              <div className="overflow-hidden rounded-sm bg-brand-linen">
                <img src={article.coverImage} alt={article.title} className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
              </div>
              <div className="self-center">
                <p className="eyebrow mb-4">{article.category}</p>
                <h2 className="text-3xl font-serif italic text-brand-wood">{article.title}</h2>
                <p className="mt-4 text-base leading-8 text-brand-wood/70">{article.excerpt}</p>
                <p className="mt-5 text-sm text-brand-wood/45">{formatDate(article.publishedAt)} · {article.readingTime}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Journal;

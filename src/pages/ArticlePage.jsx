import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import LoadingBlock from '../components/LoadingBlock';
import { getArticle } from '../lib/api';
import { formatDate } from '../lib/format';

const ArticlePage = () => {
  const { slug } = useParams();
  const [article, setArticle] = useState(null);

  useEffect(() => {
    getArticle(slug).then(setArticle);
  }, [slug]);

  if (!article) {
    return <LoadingBlock title="正在打开文章..." />;
  }

  return (
    <article className="mx-auto max-w-4xl px-6 py-16">
      <p className="eyebrow mb-4">{article.category}</p>
      <h1 className="text-4xl font-serif italic leading-tight text-brand-wood md:text-6xl">{article.title}</h1>
      <p className="mt-5 text-sm text-brand-wood/45">{formatDate(article.publishedAt)} · {article.readingTime}</p>
      <div className="mt-10 overflow-hidden rounded-sm bg-brand-linen">
        <img src={article.coverImage} alt={article.title} className="h-full w-full object-cover" />
      </div>
      <div className="prose-area mt-12">
        {article.body.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
    </article>
  );
};

export default ArticlePage;

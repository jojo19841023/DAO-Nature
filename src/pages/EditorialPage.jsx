import { useEffect, useState } from 'react';
import LoadingBlock from '../components/LoadingBlock';
import PageHero from '../components/PageHero';
import { getPage } from '../lib/api';

const EditorialPage = ({ slug }) => {
  const [page, setPage] = useState(null);

  useEffect(() => {
    getPage(slug).then(setPage);
  }, [slug]);

  if (!page) {
    return <LoadingBlock title="正在打开页面..." />;
  }

  return (
    <div>
      <PageHero eyebrow={page.eyebrow} title={page.title} description={page.intro} image="/assets/wood.png" />
      <section className="mx-auto grid max-w-5xl gap-12 px-6 py-16">
        {page.sections.map((section) => (
          <div key={section.heading} className="rounded-sm border border-brand-sand bg-brand-linen/40 p-8">
            <h2 className="text-3xl font-serif italic text-brand-wood">{section.heading}</h2>
            <p className="mt-4 text-base leading-8 text-brand-wood/70">{section.content}</p>
          </div>
        ))}
      </section>
    </div>
  );
};

export default EditorialPage;

const PageHero = ({ eyebrow, title, description, image }) => {
  return (
    <section className="relative overflow-hidden bg-brand-linen">
      <div className="absolute inset-0">
        <img src={image} alt={title} className="h-full w-full object-cover opacity-25" />
      </div>
      <div className="relative mx-auto max-w-7xl px-6 py-28 md:py-36">
        <div className="max-w-3xl">
          <p className="eyebrow mb-5">{eyebrow}</p>
          <h1 className="text-5xl md:text-7xl font-serif italic text-brand-wood">{title}</h1>
          <p className="mt-6 text-lg leading-8 text-brand-wood/70">{description}</p>
        </div>
      </div>
    </section>
  );
};

export default PageHero;

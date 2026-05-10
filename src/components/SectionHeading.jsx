const SectionHeading = ({ eyebrow, title, description, align = 'left' }) => {
  const textAlign = align === 'center' ? 'text-center mx-auto' : '';

  return (
    <div className={`max-w-3xl ${textAlign}`}>
      {eyebrow ? <p className="eyebrow mb-4">{eyebrow}</p> : null}
      <h2 className="text-4xl md:text-5xl font-serif text-brand-wood italic">{title}</h2>
      {description ? (
        <p className="mt-6 text-base md:text-lg leading-8 text-brand-wood/70">{description}</p>
      ) : null}
    </div>
  );
};

export default SectionHeading;

import { Link } from 'react-router-dom';

const Hero = ({ hero }) => {
  const titleParts = hero.title.includes('，') ? hero.title.split('，') : [hero.title];

  return (
    <section className="relative min-h-[82vh] overflow-hidden">
      <div className="absolute inset-0">
        <img src={hero.image} alt={hero.title} className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(28,22,18,0.62),rgba(28,22,18,0.16))]" />
      </div>

      <div className="relative mx-auto flex min-h-[82vh] max-w-7xl items-center px-6 py-20 md:py-24">
        <div className="max-w-[900px]">
          <p className="text-xs uppercase tracking-[0.5em] text-brand-pearl/85">{hero.eyebrow}</p>
          <h1 className="mt-6 max-w-[10ch] text-[clamp(3.8rem,7.4vw,6.8rem)] font-serif font-medium leading-[0.98] tracking-[-0.03em] text-brand-pearl [text-wrap:balance] md:max-w-[12ch]">
            {titleParts.map((part, index) => (
              <span key={part}>
                {part.trim()}
                {index < titleParts.length - 1 ? '，' : null}
                {index < titleParts.length - 1 ? <br /> : null}
              </span>
            ))}
          </h1>
          <p className="mt-8 max-w-3xl text-lg leading-8 text-brand-pearl/80 md:text-[1.15rem]">
            {hero.description}
          </p>
          <div className="mt-10 flex flex-col gap-4 md:flex-row">
            <Link to={hero.primaryCta.href} className="rounded-sm bg-brand-pearl px-8 py-4 text-sm tracking-[0.2em] text-brand-wood transition hover:bg-brand-sand">
              {hero.primaryCta.label}
            </Link>
            <Link to={hero.secondaryCta.href} className="rounded-sm border border-brand-pearl/80 px-8 py-4 text-sm tracking-[0.2em] text-brand-pearl transition hover:bg-brand-pearl hover:text-brand-wood">
              {hero.secondaryCta.label}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

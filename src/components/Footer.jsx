import { Link } from 'react-router-dom';
import NewsletterForm from './NewsletterForm';

const Footer = () => {
  return (
    <footer className="border-t border-brand-sand bg-brand-pearl px-6 py-20">
      <div className="mx-auto grid max-w-7xl gap-16 lg:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="eyebrow mb-4">DAO CIRCLE</p>
          <h2 className="text-4xl font-serif italic text-brand-wood">让器物进入真实生活</h2>
          <p className="mt-5 max-w-xl text-base leading-8 text-brand-wood/70">
            加入邮件清单，接收新品预告、母女守护系列更新，以及关于热带慢生活与女性审美的长文内容。
          </p>
          <div className="mt-8">
            <NewsletterForm stacked />
          </div>
        </div>

        <div className="space-y-4 text-sm text-brand-wood/70">
          <p className="eyebrow">Navigate</p>
          <Link to="/shop" className="block hover:text-brand-sage">能量器物</Link>
          <Link to="/collections/mother-daughter" className="block hover:text-brand-sage">母女守护</Link>
          <Link to="/journal" className="block hover:text-brand-sage">DAO Journal</Link>
          <Link to="/about" className="block hover:text-brand-sage">关于 DAO</Link>
        </div>

        <div className="space-y-4 text-sm text-brand-wood/70">
          <p className="eyebrow">Support</p>
          <p>hello@dao-nature.com</p>
          <p>+60 12-888 2188</p>
          <p>订单确认后 2-4 个工作日发货</p>
          <p>满 ¥2,000 包邮</p>
        </div>
      </div>

      <div className="mx-auto mt-16 flex max-w-7xl flex-col gap-3 border-t border-brand-sand pt-8 text-[11px] uppercase tracking-[0.24em] text-brand-wood/40 md:flex-row md:items-center md:justify-between">
        <p>© 2026 DAO · 她的自然之道</p>
        <p>Brand Site · Commerce MVP · Full Stack Loop</p>
      </div>
    </footer>
  );
};

export default Footer;

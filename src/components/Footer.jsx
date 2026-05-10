import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-brand-pearl py-24 px-6 border-t border-brand-sand">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-24">
          <div className="space-y-6">
            <h3 className="text-2xl font-serif tracking-[0.2em]">DAO</h3>
            <p className="text-sm text-brand-wood/60 leading-relaxed max-w-xs">
              面向现代女性的自然能量器物品牌。回归自然，觉知身体，拥抱软实力。
            </p>
            <div className="flex gap-5 text-brand-wood/40 text-xs tracking-[0.2em]">
              <span className="hover:text-brand-sage cursor-pointer transition-colors">INSTAGRAM</span>
              <span className="hover:text-brand-sage cursor-pointer transition-colors">WECHAT</span>
              <span className="hover:text-brand-sage cursor-pointer transition-colors">X</span>
            </div>
          </div>

          <div>
            <h4 className="text-xs tracking-[0.2em] font-medium mb-8">SHOP</h4>
            <ul className="space-y-4 text-sm text-brand-wood/60">
              <li className="hover:text-brand-sage cursor-pointer transition-colors">All Energy Objects</li>
              <li className="hover:text-brand-sage cursor-pointer transition-colors">The Five Elements</li>
              <li className="hover:text-brand-sage cursor-pointer transition-colors">Mother & Daughter</li>
              <li className="hover:text-brand-sage cursor-pointer transition-colors">New Arrivals</li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs tracking-[0.2em] font-medium mb-8">DISCOVER</h4>
            <ul className="space-y-4 text-sm text-brand-wood/60">
              <li className="hover:text-brand-sage cursor-pointer transition-colors">Brand Story</li>
              <li className="hover:text-brand-sage cursor-pointer transition-colors">DAO Journal</li>
              <li className="hover:text-brand-sage cursor-pointer transition-colors">Daily Rituals</li>
              <li className="hover:text-brand-sage cursor-pointer transition-colors">Sustainability</li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs tracking-[0.2em] font-medium mb-8">CUSTOMER CARE</h4>
            <ul className="space-y-4 text-sm text-brand-wood/60">
              <li className="hover:text-brand-sage cursor-pointer transition-colors">Contact Us</li>
              <li className="hover:text-brand-sage cursor-pointer transition-colors">Shipping & Returns</li>
              <li className="hover:text-brand-sage cursor-pointer transition-colors">Care Guide</li>
              <li className="hover:text-brand-sage cursor-pointer transition-colors">FAQ</li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-brand-sand text-[10px] tracking-[0.2em] text-brand-wood/40 uppercase">
          <p>© 2026 DAO · 她的自然之道. ALL RIGHTS RESERVED.</p>
          <div className="flex gap-8 mt-4 md:mt-0">
            <span>Privacy Policy</span>
            <span>Terms of Service</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

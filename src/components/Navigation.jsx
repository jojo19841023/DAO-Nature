import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, ShoppingBag, X } from 'lucide-react';
import { useCart } from '../context/CartContext';

const links = [
  { label: '首页', to: '/' },
  { label: '能量器物', to: '/shop' },
  { label: 'Daily DAO', to: '/daily' },
  { label: '母女守护', to: '/collections/mother-daughter' },
  { label: 'DAO Journal', to: '/journal' },
  { label: '关于 DAO', to: '/about' },
];

const Navigation = () => {
  const [open, setOpen] = useState(false);
  const { itemCount } = useCart();

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-brand-sand/70 bg-brand-pearl/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
        <button className="lg:hidden" onClick={() => setOpen(true)} aria-label="Open menu">
          <Menu className="h-5 w-5 text-brand-wood" />
        </button>

        <nav className="hidden items-center gap-8 lg:flex">
          {links.slice(0, 3).map((link) => (
            <NavLink key={link.to} to={link.to} className="nav-link">
              {link.label}
            </NavLink>
          ))}
        </nav>

        <Link to="/" className="text-center text-2xl font-serif tracking-[0.35em] text-brand-wood">
          DAO
        </Link>

        <div className="flex items-center gap-5">
          <nav className="hidden items-center gap-8 lg:flex">
            {links.slice(3).map((link) => (
              <NavLink key={link.to} to={link.to} className="nav-link">
                {link.label}
              </NavLink>
            ))}
          </nav>
          <Link to="/cart" className="relative inline-flex items-center gap-2 text-sm tracking-[0.2em] text-brand-wood">
            <ShoppingBag className="h-4 w-4" />
            <span className="hidden md:inline">BAG</span>
            <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-brand-wood px-1 text-[10px] text-brand-pearl">
              {itemCount}
            </span>
          </Link>
        </div>
      </div>

      <div className={`fixed inset-0 z-50 bg-brand-pearl px-8 py-8 transition-transform duration-500 lg:hidden ${open ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex items-center justify-between">
          <span className="text-2xl font-serif tracking-[0.3em]">DAO</span>
          <button onClick={() => setOpen(false)} aria-label="Close menu">
            <X className="h-5 w-5 text-brand-wood" />
          </button>
        </div>
        <div className="mt-16 grid gap-8">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className="text-2xl font-serif italic text-brand-wood"
              onClick={() => setOpen(false)}
            >
              {link.label}
            </NavLink>
          ))}
          <Link to="/cart" className="text-lg text-brand-wood/70" onClick={() => setOpen(false)}>
            购物袋 · {itemCount}
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Navigation;

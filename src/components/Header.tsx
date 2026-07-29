import { useState, useEffect } from 'react';
import { Menu, X, Cog } from 'lucide-react';
import { COMPANY, type PageId } from '@/lib/constants';

interface HeaderProps {
  current: PageId;
  onNavigate: (page: PageId) => void;
}

const NAV_ITEMS: { id: PageId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'services', label: 'Services' },
  { id: 'contact', label: 'Contact Us' },
  { id: 'query', label: 'Query' },
];

export default function Header({ current, onNavigate }: HeaderProps) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const go = (page: PageId) => {
    onNavigate(page);
    setOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-primary-600/95 backdrop-blur-md shadow-lg shadow-primary-900/30'
          : 'bg-transparent'
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">
          <button
            onClick={() => go('home')}
            className="flex items-center gap-3 group"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-gradient-to-br from-primary-600 to-steel-600 shadow-lg shadow-primary-900/30 group-hover:scale-105 transition-transform">
              <Cog className="h-6 w-6 text-accent-500" />
            </div>
            <div className="text-left">
              <div className="text-lg font-bold tracking-tight text-white leading-none font-heading">
                ZETA
              </div>
              <div className="text-[10px] font-medium tracking-[0.2em] text-accent-500 uppercase">
                Industrial Solutions
              </div>
            </div>
          </button>

          <nav className="hidden md:flex items-center gap-1">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                onClick={() => go(item.id)}
                className={`relative px-4 py-2 text-sm font-medium rounded-md transition-colors ${
                  current === item.id
                    ? 'text-accent-500'
                    : 'text-slate-200 hover:text-white'
                }`}
              >
                {item.label}
                {current === item.id && (
                  <span className="absolute bottom-0 left-1/2 -translate-x-1/2 h-0.5 w-6 rounded-full bg-accent-500" />
                )}
              </button>
            ))}
            <button
              onClick={() => go('query')}
              className="ml-3 rounded-lg bg-accent-500 px-5 py-2 text-sm font-semibold text-white shadow-lg shadow-accent-600/20 hover:bg-accent-600 transition-colors"
            >
              Get a Quote
            </button>
          </nav>

          <button
            className="md:hidden text-white p-2"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden bg-primary-700/98 backdrop-blur-md border-t border-primary-800">
          <div className="px-4 py-4 space-y-1">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                onClick={() => go(item.id)}
                className={`block w-full text-left px-4 py-3 rounded-md text-sm font-medium transition-colors ${
                  current === item.id
                    ? 'bg-primary-800 text-accent-500'
                    : 'text-slate-200 hover:bg-primary-800 hover:text-white'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}

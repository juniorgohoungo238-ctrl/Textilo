import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import type { PageRoute } from '../types/textilo';

interface HeaderProps {
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute) => void;
}

export function Header({ currentRoute, onNavigate }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navigateAndClose = (route: PageRoute) => {
    onNavigate(route);
    setMobileMenuOpen(false);
  };

  const navItems: Array<{ label: string; route: PageRoute; isActive: boolean }> = [
    {
      label: 'Accueil',
      route: { type: 'home' },
      isActive: currentRoute.type === 'home',
    },
    {
      label: 'Outils',
      route: { type: 'tools', toolId: 'compteur' },
      isActive: currentRoute.type === 'tools',
    },
    {
      label: 'Guide',
      route: { type: 'guide' },
      isActive: currentRoute.type === 'guide',
    },
    {
      label: 'FAQ',
      route: { type: 'faq' },
      isActive: currentRoute.type === 'faq',
    },
    {
      label: 'Contact',
      route: { type: 'contact' },
      isActive: currentRoute.type === 'contact',
    },
  ];

  return (
    <header className="sticky top-0 z-40 bg-[#F8F9FF]/90 backdrop-blur-md border-b border-[#151B3D]/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        <a
          href="#/"
          onClick={(e) => {
            e.preventDefault();
            navigateAndClose({ type: 'home' });
          }}
          className="inline-flex items-center gap-2.5 text-lg font-extrabold tracking-tight text-[#151B3D] whitespace-nowrap shrink-0"
        >
          <svg
            width="28"
            height="28"
            viewBox="0 0 32 32"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            className="shrink-0"
          >
            <defs>
              <linearGradient id="textilo-logo-grad" x1="0" y1="0" x2="32" y2="32" gradientUnits="userSpaceOnUse">
                <stop stopColor="#4361EE" />
                <stop offset="1" stopColor="#7209B7" />
              </linearGradient>
            </defs>
            <rect width="32" height="32" rx="8" fill="url(#textilo-logo-grad)" />
            <path d="M8.5 10H23.5V13.2H17.6V23H14.4V13.2H8.5V10Z" fill="#FFFFFF" />
            <rect x="20" y="19.5" width="3.5" height="3.5" rx="1" fill="#4CC9F0" />
          </svg>
          <span>TEXTILO</span>
        </a>

        <nav aria-label="Navigation principale" className="hidden md:flex items-center gap-7">
          {navItems.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() => navigateAndClose(item.route)}
              className={`text-sm font-medium whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors cursor-pointer ${
                item.isActive
                  ? 'text-[#4361EE] border-[#4361EE]'
                  : 'text-[#151B3D]/75 border-transparent hover:text-[#151B3D] hover:border-[#151B3D]/20'
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => navigateAndClose({ type: 'tools', toolId: 'compteur' })}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-[#4361EE] to-[#7209B7] hover:opacity-95 transition-opacity whitespace-nowrap shrink-0 cursor-pointer"
          >
            Accéder aux outils
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl border border-[#151B3D]/15 bg-white text-[#151B3D] cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[#151B3D]/10 bg-white px-4 py-4 space-y-2">
          {navItems.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() => navigateAndClose(item.route)}
              className={`block w-full text-left px-3.5 py-3 rounded-xl text-sm font-semibold transition-colors cursor-pointer ${
                item.isActive
                  ? 'bg-[#4361EE]/10 text-[#4361EE]'
                  : 'text-[#151B3D] hover:bg-[#F8F9FF]'
              }`}
            >
              {item.label}
            </button>
          ))}
          <button
            type="button"
            onClick={() => navigateAndClose({ type: 'tools', toolId: 'compteur' })}
            className="w-full mt-2 px-4 py-3 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-[#4361EE] to-[#7209B7] cursor-pointer"
          >
            Accéder aux outils
          </button>
        </div>
      )}
    </header>
  );
}

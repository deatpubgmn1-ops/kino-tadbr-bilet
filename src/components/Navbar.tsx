import { useState } from 'react';
import { Menu, X } from 'lucide-react';

export type AppRoute =
  | { page: 'home' }
  | { page: 'events' }
  | { page: 'event-details'; eventId: string }
  | { page: 'checkout' }
  | { page: 'dashboard'; tab?: 'bookings' | 'favorites' | 'profile' }
  | { page: 'organizer'; organizerId: string };

interface NavbarProps {
  currentPage: AppRoute['page'];
  dashboardTab?: 'bookings' | 'favorites' | 'profile';
  onNavigate: (route: AppRoute) => void;
}

export function Navbar({ currentPage, dashboardTab, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (route: AppRoute) => {
    setMobileOpen(false);
    onNavigate(route);
  };

  const isFavoritesActive = currentPage === 'dashboard' && dashboardTab === 'favorites';

  return (
    <header className="sticky top-0 z-40 bg-[#050811]/90 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-element Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleNav({ page: 'home' })}
          className="font-display text-xl font-bold tracking-tight text-white hover:text-violet-300 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 rounded"
        >
          EVENTLY
        </button>

        {/* Zone 2: 4 concise single-line navigation links */}
        <nav
          aria-label="Asosiy menyu"
          className="hidden md:flex items-center gap-7 text-sm font-medium"
        >
          <button
            type="button"
            onClick={() => handleNav({ page: 'home' })}
            className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 ${
              currentPage === 'home'
                ? 'border-violet-500 text-white'
                : 'border-transparent text-slate-300 hover:text-white'
            }`}
          >
            Bosh sahifa
          </button>

          <button
            type="button"
            onClick={() => handleNav({ page: 'events' })}
            className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 ${
              currentPage === 'events' || currentPage === 'event-details'
                ? 'border-violet-500 text-white'
                : 'border-transparent text-slate-300 hover:text-white'
            }`}
          >
            Tadbirlar
          </button>

          <button
            type="button"
            onClick={() => handleNav({ page: 'organizer', organizerId: 'org-01' })}
            className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 ${
              currentPage === 'organizer'
                ? 'border-violet-500 text-white'
                : 'border-transparent text-slate-300 hover:text-white'
            }`}
          >
            Tashkilotchilar
          </button>

          <button
            type="button"
            onClick={() => handleNav({ page: 'dashboard', tab: 'favorites' })}
            className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 ${
              isFavoritesActive
                ? 'border-violet-500 text-white'
                : 'border-transparent text-slate-300 hover:text-white'
            }`}
          >
            Saralanganlar
          </button>
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleNav({ page: 'dashboard', tab: 'bookings' })}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 rounded-lg bg-violet-600 hover:bg-violet-500 text-xs sm:text-sm font-medium text-white transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
          >
            Shaxsiy kabinet
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden w-11 h-11 inline-flex items-center justify-center rounded-lg border border-white/10 text-slate-200 hover:bg-white/5"
            aria-label={mobileOpen ? 'Menyuni yopish' : 'Menyuni ochish'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-white/10 bg-[#070B16] px-4 py-4 space-y-2">
          <button
            type="button"
            onClick={() => handleNav({ page: 'home' })}
            className="block w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium text-slate-200 hover:bg-white/5"
          >
            Bosh sahifa
          </button>
          <button
            type="button"
            onClick={() => handleNav({ page: 'events' })}
            className="block w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium text-slate-200 hover:bg-white/5"
          >
            Tadbirlar katalogi
          </button>
          <button
            type="button"
            onClick={() => handleNav({ page: 'organizer', organizerId: 'org-01' })}
            className="block w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium text-slate-200 hover:bg-white/5"
          >
            Tashkilotchilar
          </button>
          <button
            type="button"
            onClick={() => handleNav({ page: 'dashboard', tab: 'favorites' })}
            className="block w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium text-slate-200 hover:bg-white/5"
          >
            Saralanganlar
          </button>
          <button
            type="button"
            onClick={() => handleNav({ page: 'dashboard', tab: 'bookings' })}
            className="block w-full text-center px-4 py-2.5 rounded-lg bg-violet-600 text-sm font-medium text-white mt-2"
          >
            Shaxsiy kabinet
          </button>
        </div>
      )}
    </header>
  );
}

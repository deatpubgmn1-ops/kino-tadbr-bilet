import { useMemo, useState } from 'react';
import { Search, Calendar as CalendarIcon, RotateCcw } from 'lucide-react';
import { EVENT_CATEGORIES, EventCategory, EventItem } from '../types/event';
import { CITIES } from '../data/events';
import { getOrganizerById } from '../data/organizers';
import { EventCard } from '../components/EventCard';
import { getMinPriceUzs, isSameMonth, isWithinDays } from '../utils/formatters';

export type DateFilterMode = 'all' | 'week' | 'this_month' | 'next_month' | 'custom';
export type SortMode = 'date_asc' | 'price_asc' | 'price_desc';

interface CatalogPageProps {
  events: EventItem[];
  searchQuery: string;
  onSearchChange: (q: string) => void;
  selectedCategory: EventCategory | 'Barchasi';
  onCategoryChange: (cat: EventCategory | 'Barchasi') => void;
  isFavorite: (id: string) => boolean;
  onToggleFavorite: (id: string) => void;
  onOpenEvent: (eventId: string) => void;
}

const PAGE_SIZE = 18;

export function CatalogPage({
  events,
  searchQuery,
  onSearchChange,
  selectedCategory,
  onCategoryChange,
  isFavorite,
  onToggleFavorite,
  onOpenEvent,
}: CatalogPageProps) {
  const [dateFilter, setDateFilter] = useState<DateFilterMode>('all');
  const [customFrom, setCustomFrom] = useState('');
  const [customTo, setCustomTo] = useState('');
  const [selectedCity, setSelectedCity] = useState<string>('Barchasi');
  const [sortBy, setSortBy] = useState<SortMode>('date_asc');
  const [page, setPage] = useState(1);

  const filteredEvents = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const matched = events.filter((event) => {
      if (selectedCategory !== 'Barchasi' && event.category !== selectedCategory) {
        return false;
      }

      if (selectedCity !== 'Barchasi' && event.city !== selectedCity) {
        return false;
      }

      if (dateFilter === 'week' && !isWithinDays(event.date, 7)) {
        return false;
      } else if (dateFilter === 'this_month' && !isSameMonth(event.date, 0)) {
        return false;
      } else if (dateFilter === 'next_month' && !isSameMonth(event.date, 1)) {
        return false;
      } else if (dateFilter === 'custom') {
        if (customFrom && event.date < customFrom) return false;
        if (customTo && event.date > customTo) return false;
      }

      if (q) {
        const org = getOrganizerById(event.organizerId);
        const haystack = `${event.title} ${event.venue} ${event.city} ${event.category} ${event.description} ${org.name}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }

      return true;
    });

    return [...matched].sort((a, b) => {
      if (sortBy === 'price_asc') {
        return getMinPriceUzs(a.ticketTiers) - getMinPriceUzs(b.ticketTiers);
      }
      if (sortBy === 'price_desc') {
        return getMinPriceUzs(b.ticketTiers) - getMinPriceUzs(a.ticketTiers);
      }
      return a.date.localeCompare(b.date);
    });
  }, [
    events,
    searchQuery,
    selectedCategory,
    selectedCity,
    dateFilter,
    customFrom,
    customTo,
    sortBy,
  ]);

  const totalPages = Math.max(1, Math.ceil(filteredEvents.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const paginatedEvents = filteredEvents.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE
  );

  const resetAllFilters = () => {
    onSearchChange('');
    onCategoryChange('Barchasi');
    setDateFilter('all');
    setCustomFrom('');
    setCustomTo('');
    setSelectedCity('Barchasi');
    setSortBy('date_asc');
    setPage(1);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Page Title */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-white/10 pb-6">
        <div>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-white">
            Tadbirlar katalogi
          </h1>
          <p className="text-sm text-slate-400 mt-1.5">
            O‘zbekiston bo‘ylab {events.length} ta noyob tadbir · Sana, yo‘nalish va shahar
            bo‘yicha saralash
          </p>
        </div>
        <div className="text-sm text-slate-300 tabular-nums">
          Topildi: <span className="font-semibold text-white">{filteredEvents.length}</span> ta
          tadbir
        </div>
      </div>

      {/* Filter & Search Panel */}
      <div className="bg-[#0B1020] border border-white/10 rounded-xl p-4 sm:p-5 space-y-5">
        {/* Top Row: Search, City, Sort */}
        <div className="grid grid-cols-1 md:grid-cols-[1fr_200px_210px] gap-3">
          <div className="relative flex items-center bg-[#060913] border border-white/10 rounded-lg px-3.5 focus-within:border-violet-500 transition-colors">
            <Search className="w-4 h-4 text-slate-400 shrink-0 mr-2.5" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                onSearchChange(e.target.value);
                setPage(1);
              }}
              placeholder="Tadbir nomi, shahar, joy yoki tashkilotchi bo‘yicha qidirish..."
              aria-label="Katalog bo‘yicha qidirish"
              className="w-full bg-transparent py-2.5 text-sm text-white placeholder:text-slate-500 focus:outline-none"
            />
          </div>

          <select
            value={selectedCity}
            onChange={(e) => {
              setSelectedCity(e.target.value);
              setPage(1);
            }}
            aria-label="Shahar bo‘yicha filtr"
            className="bg-[#060913] border border-white/10 rounded-lg px-3.5 py-2.5 text-sm text-slate-200 focus:outline-none focus:border-violet-500"
          >
            <option value="Barchasi">Barcha shaharlar</option>
            {CITIES.map((city) => (
              <option key={city} value={city}>
                {city}
              </option>
            ))}
          </select>

          <select
            value={sortBy}
            onChange={(e) => {
              setSortBy(e.target.value as SortMode);
              setPage(1);
            }}
            aria-label="Saralash tartibi"
            className="bg-[#060913] border border-white/10 rounded-lg px-3.5 py-2.5 text-sm text-slate-200 focus:outline-none focus:border-violet-500"
          >
            <option value="date_asc">Yaqin sanalar bo‘yicha</option>
            <option value="price_asc">Avval arzonroq narxlar</option>
            <option value="price_desc">Avval yuqori narxlar</option>
          </select>
        </div>

        {/* Date Filter Segmented Row */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pt-3 border-t border-white/10">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 mr-1">
              <CalendarIcon className="w-3.5 h-3.5" />
              <span>Sana:</span>
            </span>
            {(
              [
                { id: 'all', label: 'Barcha sanalar' },
                { id: 'week', label: 'Yaqin 7 kun' },
                { id: 'this_month', label: 'Shu oy (Dekabr)' },
                { id: 'next_month', label: 'Kelgusi oy (Yanvar)' },
                { id: 'custom', label: 'Oraliq tanlash' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => {
                  setDateFilter(opt.id);
                  setPage(1);
                }}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  dateFilter === opt.id
                    ? 'bg-violet-600 text-white'
                    : 'bg-[#060913] border border-white/10 text-slate-300 hover:text-white hover:border-white/25'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={resetAllFilters}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 hover:text-white transition-colors self-start lg:self-auto whitespace-nowrap shrink-0"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Filtrlarni tozalash</span>
          </button>
        </div>

        {/* Custom Date Range Inputs */}
        {dateFilter === 'custom' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 max-w-md">
            <div>
              <label className="block text-xs text-slate-400 mb-1">Boshlanish sanasi</label>
              <input
                type="date"
                value={customFrom}
                onChange={(e) => {
                  setCustomFrom(e.target.value);
                  setPage(1);
                }}
                className="w-full bg-[#060913] border border-white/15 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-violet-500"
              />
            </div>
            <div>
              <label className="block text-xs text-slate-400 mb-1">Tugash sanasi</label>
              <input
                type="date"
                value={customTo}
                onChange={(e) => {
                  setCustomTo(e.target.value);
                  setPage(1);
                }}
                className="w-full bg-[#060913] border border-white/15 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-violet-500"
              />
            </div>
          </div>
        )}

        {/* Category Interactive Tabs */}
        <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-white/10">
          <button
            type="button"
            onClick={() => {
              onCategoryChange('Barchasi');
              setPage(1);
            }}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
              selectedCategory === 'Barchasi'
                ? 'bg-white text-[#050811]'
                : 'bg-[#060913] border border-white/10 text-slate-300 hover:text-white'
            }`}
          >
            Barchasi ({events.length})
          </button>
          {EVENT_CATEGORIES.map((category) => {
            const count = events.filter((e) => e.category === category).length;
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => {
                  onCategoryChange(category);
                  setPage(1);
                }}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-white text-[#050811]'
                    : 'bg-[#060913] border border-white/10 text-slate-300 hover:text-white'
                }`}
              >
                {category} ({count})
              </button>
            );
          })}
        </div>
      </div>

      {/* Results Grid or Empty State */}
      {paginatedEvents.length === 0 ? (
        <div className="bg-[#0B1020] border border-white/10 rounded-xl p-12 text-center space-y-4">
          <h2 className="font-display text-xl font-semibold text-white">
            Sizning so‘rovingiz bo‘yicha tadbirlar topilmadi
          </h2>
          <p className="text-sm text-slate-400 max-w-md mx-auto">
            Qidiruv so‘zini o‘zgartirib ko‘ring yoki sana va yo‘nalish filtrlarini tozalang.
          </p>
          <button
            type="button"
            onClick={resetAllFilters}
            className="px-5 py-2.5 rounded-lg bg-violet-600 hover:bg-violet-500 text-sm font-medium text-white transition-colors"
          >
            Barcha tadbirlarni ko‘rsatish
          </button>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {paginatedEvents.map((event) => (
              <EventCard
                key={event.id}
                event={event}
                isFavorite={isFavorite(event.id)}
                onToggleFavorite={onToggleFavorite}
                onOpenEvent={onOpenEvent}
              />
            ))}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-white/10">
              <span className="text-xs text-slate-400 tabular-nums">
                Sahifa {safePage} / {totalPages} · Jami {filteredEvents.length} ta tadbir
              </span>

              <div className="flex items-center gap-1.5 flex-wrap">
                <button
                  type="button"
                  disabled={safePage === 1}
                  onClick={() => {
                    setPage((p) => Math.max(1, p - 1));
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="px-3.5 py-2 rounded-lg border border-white/10 bg-[#0B1020] text-xs font-medium text-slate-200 disabled:opacity-40 hover:border-violet-500/50 transition-colors"
                >
                  Oldingi
                </button>

                {Array.from({ length: totalPages }, (_, idx) => idx + 1).map((pageNum) => (
                  <button
                    key={pageNum}
                    type="button"
                    onClick={() => {
                      setPage(pageNum);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className={`w-9 h-9 rounded-lg text-xs font-medium tabular-nums transition-colors ${
                      pageNum === safePage
                        ? 'bg-violet-600 text-white'
                        : 'bg-[#0B1020] border border-white/10 text-slate-300 hover:text-white'
                    }`}
                  >
                    {pageNum}
                  </button>
                ))}

                <button
                  type="button"
                  disabled={safePage === totalPages}
                  onClick={() => {
                    setPage((p) => Math.min(totalPages, p + 1));
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="px-3.5 py-2 rounded-lg border border-white/10 bg-[#0B1020] text-xs font-medium text-slate-200 disabled:opacity-40 hover:border-violet-500/50 transition-colors"
                >
                  Keyingi
                </button>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}

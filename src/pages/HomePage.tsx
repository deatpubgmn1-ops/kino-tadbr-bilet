import { useState } from 'react';
import { Search, ArrowRight, Building2, ShieldCheck } from 'lucide-react';
import { EVENT_CATEGORIES, EventCategory, EventItem } from '../types/event';
import { ORGANIZERS } from '../data/organizers';
import { EventCard } from '../components/EventCard';
import { EventImage } from '../components/EventImage';
import { formatUzDate, formatUzs, getMinPriceUzs } from '../utils/formatters';
import { AppRoute } from '../components/Navbar';

interface HomePageProps {
  events: EventItem[];
  isFavorite: (id: string) => boolean;
  onToggleFavorite: (id: string) => void;
  onNavigate: (route: AppRoute) => void;
  onSearchToCatalog: (query: string, category: EventCategory | 'Barchasi') => void;
}

export function HomePage({
  events,
  isFavorite,
  onToggleFavorite,
  onNavigate,
  onSearchToCatalog,
}: HomePageProps) {
  const [heroSearch, setHeroSearch] = useState('');
  const [heroCategory, setHeroCategory] = useState<EventCategory | 'Barchasi'>('Barchasi');

  const spotlightEvents = events.filter((e) => e.featured).slice(0, 3);
  const [activeSpotlightIdx, setActiveSpotlightIdx] = useState(0);
  const activeHeroEvent = spotlightEvents[activeSpotlightIdx] || events[0];

  const featuredGrid = events.filter((e) => e.featured).slice(0, 6);

  const categoryCounts = EVENT_CATEGORIES.reduce<Record<string, number>>((acc, cat) => {
    acc[cat] = events.filter((e) => e.category === cat).length;
    return acc;
  }, {});

  const handleHeroSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearchToCatalog(heroSearch, heroCategory);
  };

  return (
    <div className="space-y-20">
      {/* 1. CINEMATIC HERO BANNER */}
      <section className="relative min-h-[580px] lg:min-h-[640px] flex items-end overflow-hidden border-b border-white/10">
        {/* Background Photography */}
        <div className="absolute inset-0 bg-[#050811]">
          <EventImage
            src={activeHeroEvent.image}
            alt={activeHeroEvent.title}
            focusClass={activeHeroEvent.imageFocus || 'object-center'}
            className="transition-opacity duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#050811] via-[#050811]/75 to-[#050811]/35" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#050811]/95 via-[#050811]/60 to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <div className="max-w-3xl space-y-6">
            <p className="text-xs sm:text-sm font-medium text-violet-300 tracking-wide">
              O‘zbekiston tadbirlar platformasi · 110+ jonli tadbir
            </p>

            <h1
              className="font-display font-bold text-white leading-[1.08] tracking-tight"
              style={{
                fontSize: 'clamp(2.25rem, 4.2vw, 3.75rem)',
                textWrap: 'balance',
              }}
            >
              Unutilmas konsertlar, festivallar va madaniy oqshomlarni kashf eting
            </h1>

            <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
              Toshkentdan Samarqand va Xivagacha — eng sara sahna dasturlari, biznes
              konferensiyalar, sport bellashuvlari hamda chiptalarni qulay demo bron qilish.
            </p>

            {/* Integrated Search & Filter Bar */}
            <form
              onSubmit={handleHeroSubmit}
              className="bg-[#0B1020]/90 backdrop-blur-md border border-white/15 rounded-xl p-2 sm:p-2.5 flex flex-col md:flex-row items-stretch md:items-center gap-2.5 shadow-2xl"
            >
              <div className="flex-1 flex items-center gap-2.5 px-3">
                <Search className="w-4 h-4 text-slate-400 shrink-0" />
                <input
                  type="text"
                  value={heroSearch}
                  onChange={(e) => setHeroSearch(e.target.value)}
                  placeholder="Tadbir nomi, shahar yoki sahna nomi..."
                  aria-label="Tadbir qidirish"
                  className="w-full bg-transparent py-2.5 text-sm text-white placeholder:text-slate-400 focus:outline-none"
                />
              </div>

              <div className="h-px md:h-7 md:w-px bg-white/10" />

              <div className="px-2 md:w-56">
                <select
                  value={heroCategory}
                  onChange={(e) => setHeroCategory(e.target.value as EventCategory | 'Barchasi')}
                  aria-label="Yo‘nalishni tanlash"
                  className="w-full bg-transparent py-2.5 text-sm text-slate-200 focus:outline-none cursor-pointer"
                >
                  <option value="Barchasi" className="bg-[#0B1020] text-white">
                    Barcha yo‘nalishlar
                  </option>
                  {EVENT_CATEGORIES.map((cat) => (
                    <option key={cat} value={cat} className="bg-[#0B1020] text-white">
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              <button
                type="submit"
                className="px-6 py-3 rounded-lg bg-violet-600 hover:bg-violet-500 text-sm font-semibold text-white transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
              >
                Tadbirlarni izlash
              </button>
            </form>
          </div>

          {/* Spotlight Switcher Row */}
          <div className="mt-10 pt-6 border-t border-white/10 grid grid-cols-1 md:grid-cols-3 gap-4">
            {spotlightEvents.map((item, idx) => {
              const active = idx === activeSpotlightIdx;
              return (
                <div
                  key={item.id}
                  className={`rounded-lg p-3.5 border transition-colors duration-150 flex items-center justify-between gap-4 ${
                    active
                      ? 'bg-white/10 border-violet-500/60'
                      : 'bg-[#080C18]/70 border-white/10 hover:border-white/25'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setActiveSpotlightIdx(idx)}
                    className="text-left min-w-0 flex-1 focus-visible:outline-none"
                  >
                    <span className="block text-[11px] text-violet-300 font-medium truncate">
                      {item.category} · {formatUzDate(item.date)}
                    </span>
                    <span className="block text-sm font-semibold text-white truncate mt-0.5">
                      {item.title}
                    </span>
                    <span className="block text-xs text-slate-400 truncate mt-0.5">
                      {item.city} · {formatUzs(getMinPriceUzs(item.ticketTiers))} dan
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate({ page: 'event-details', eventId: item.id })}
                    className="px-3 py-1.5 rounded-md bg-white/10 hover:bg-violet-600 text-xs font-medium text-white transition-colors whitespace-nowrap shrink-0"
                  >
                    Ochish
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 2. KATEGORIYALAR BO‘YICHA TEZ O‘TISH */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
              Yo‘nalishlar bo‘yicha kashf eting
            </h2>
            <p className="text-sm text-slate-400 mt-1">
              10 ta asosiy yo‘nalishda 110 ta saralangan tadbir
            </p>
          </div>
          <button
            type="button"
            onClick={() => onSearchToCatalog('', 'Barchasi')}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-violet-400 hover:text-violet-300 transition-colors whitespace-nowrap shrink-0"
          >
            <span>To‘liq katalogga o‘tish</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {EVENT_CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => onSearchToCatalog('', category)}
              className="group text-left p-4 rounded-xl bg-[#0B1020] border border-white/10 hover:border-violet-500/50 hover:bg-[#10172D] transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500"
            >
              <span className="block text-sm font-semibold text-white group-hover:text-violet-300 transition-colors truncate">
                {category}
              </span>
              <span className="block text-xs text-slate-400 mt-1 tabular-nums">
                {categoryCounts[category]} ta tadbir
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* 3. TANLANGAN TADBIRLAR GRIDI */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
              Yaqinlashib kelayotgan asosiy tadbirlar
            </h2>
            <p className="text-sm text-slate-400 mt-1">
              Eng yuqori qiziqishga ega konsert, teatr, biznes va sport oqshomlari
            </p>
          </div>

          <button
            type="button"
            onClick={() => onNavigate({ page: 'events' })}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-white/15 bg-white/5 hover:bg-white/10 text-sm font-medium text-white transition-colors whitespace-nowrap shrink-0"
          >
            <span>Barcha {events.length} ta tadbir</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredGrid.map((event) => (
            <EventCard
              key={event.id}
              event={event}
              isFavorite={isFavorite(event.id)}
              onToggleFavorite={onToggleFavorite}
              onOpenEvent={(eventId) => onNavigate({ page: 'event-details', eventId })}
            />
          ))}
        </div>
      </section>

      {/* 4. HAMKOR TASHKILOTCHILAR VA PLATFORMANING QULAYLIKLARI */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
              Yetakchi tadbir tashkilotchilari
            </h2>
            <p className="text-sm text-slate-400 mt-1">
              Har bir tashkilotchi profili va ularning kelgusi tadbirlari jadvali bilan tanishing
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {ORGANIZERS.slice(0, 4).map((org) => {
            const count = events.filter((e) => e.organizerId === org.id).length;
            return (
              <button
                key={org.id}
                type="button"
                onClick={() => onNavigate({ page: 'organizer', organizerId: org.id })}
                className="text-left p-5 rounded-xl bg-[#0B1020] border border-white/10 hover:border-violet-500/45 transition-all duration-150 flex flex-col justify-between gap-4"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <div className="w-11 h-11 rounded-lg bg-violet-600/20 border border-violet-500/30 flex items-center justify-center font-display font-bold text-sm text-violet-300">
                      {org.shortCode}
                    </div>
                    <span className="inline-flex items-center gap-1 text-xs text-slate-400">
                      <ShieldCheck className="w-3.5 h-3.5 text-violet-400" />
                      <span>{org.city}</span>
                    </span>
                  </div>
                  <h3 className="font-display text-base font-semibold text-white leading-snug mb-1.5">
                    {org.name}
                  </h3>
                  <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">
                    {org.bio}
                  </p>
                </div>

                <div className="pt-3 border-t border-white/10 flex items-center justify-between text-xs text-slate-300">
                  <span className="inline-flex items-center gap-1.5">
                    <Building2 className="w-3.5 h-3.5 text-slate-400" />
                    <span>{org.specialty}</span>
                  </span>
                  <span className="font-mono text-violet-300 tabular-nums">{count} tadbir</span>
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}

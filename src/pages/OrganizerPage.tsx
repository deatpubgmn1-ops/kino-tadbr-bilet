import { ShieldCheck, Globe, Mail, Phone, MapPin } from 'lucide-react';
import { EventItem, OrganizerProfile } from '../types/event';
import { ORGANIZERS } from '../data/organizers';
import { EventCard } from '../components/EventCard';
import { AppRoute } from '../components/Navbar';

interface OrganizerPageProps {
  organizer: OrganizerProfile;
  events: EventItem[];
  isFavorite: (id: string) => boolean;
  onToggleFavorite: (id: string) => void;
  onNavigate: (route: AppRoute) => void;
}

export function OrganizerPage({
  organizer,
  events,
  isFavorite,
  onToggleFavorite,
  onNavigate,
}: OrganizerPageProps) {
  const organizerEvents = events.filter((e) => e.organizerId === organizer.id);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      {/* Organizer Switcher */}
      <div className="space-y-3">
        <span className="block text-xs font-medium text-slate-400">
          Tashkilotchini tanlash (12 ta hamkor)
        </span>
        <div className="flex flex-wrap gap-2">
          {ORGANIZERS.map((item) => {
            const active = item.id === organizer.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate({ page: 'organizer', organizerId: item.id })}
                className={`px-3.5 py-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap ${
                  active
                    ? 'bg-violet-600 text-white'
                    : 'bg-[#0B1020] border border-white/10 text-slate-300 hover:text-white hover:border-white/25'
                }`}
              >
                {item.name}
              </button>
            );
          })}
        </div>
      </div>

      {/* Organizer Profile Card */}
      <section className="bg-[#0B1020] border border-white/10 rounded-2xl p-6 sm:p-8 lg:p-10">
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-8">
          <div className="flex flex-col sm:flex-row items-start gap-6 max-w-3xl">
            <div className="w-16 h-16 rounded-2xl bg-violet-600/20 border border-violet-500/40 flex items-center justify-center font-display text-2xl font-bold text-violet-300 shrink-0">
              {organizer.shortCode}
            </div>
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-300">
                <span className="inline-flex items-center gap-1 text-violet-300 font-medium">
                  <ShieldCheck className="w-4 h-4" />
                  <span>{organizer.verifiedLabel}</span>
                </span>
                <span aria-hidden="true">·</span>
                <span>Asosiy yo‘nalish: {organizer.specialty}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{organizer.foundedYear}-yildan beri</span>
              </div>

              <h1 className="font-display text-2xl sm:text-3xl font-bold text-white">
                {organizer.name}
              </h1>

              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                {organizer.bio}
              </p>
            </div>
          </div>

          {/* Contact & Key Stats */}
          <div className="bg-[#060913] border border-white/10 rounded-xl p-5 space-y-3 lg:w-80 shrink-0 text-sm">
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <span className="text-xs text-slate-400">Faol tadbirlar soni</span>
              <span className="font-mono text-lg font-bold text-violet-300 tabular-nums">
                {organizerEvents.length} ta
              </span>
            </div>
            <div className="flex items-center gap-2.5 text-xs text-slate-300">
              <MapPin className="w-4 h-4 text-slate-400 shrink-0" />
              <span>{organizer.city}, O‘zbekiston</span>
            </div>
            <div className="flex items-center gap-2.5 text-xs text-slate-300">
              <Phone className="w-4 h-4 text-slate-400 shrink-0" />
              <span className="tabular-nums">{organizer.contactPhone}</span>
            </div>
            <div className="flex items-center gap-2.5 text-xs text-slate-300">
              <Mail className="w-4 h-4 text-slate-400 shrink-0" />
              <span>{organizer.contactEmail}</span>
            </div>
            <div className="flex items-center gap-2.5 text-xs text-slate-300">
              <Globe className="w-4 h-4 text-slate-400 shrink-0" />
              <span>{organizer.website}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Events by Organizer */}
      <section className="space-y-6">
        <div className="flex items-baseline justify-between gap-4">
          <h2 className="font-display text-2xl font-bold text-white">
            Tashkilotchi tadbirlari ({organizerEvents.length})
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {organizerEvents.map((event) => (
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
    </div>
  );
}

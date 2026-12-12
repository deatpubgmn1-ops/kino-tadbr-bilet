import { useState, useEffect } from 'react';
import {
  ArrowLeft,
  Calendar,
  Clock,
  MapPin,
  Heart,
  Minus,
  Plus,
  ShieldCheck,
  Check,
  AlertCircle,
} from 'lucide-react';
import { EventItem, CheckoutSelection } from '../types/event';
import { getOrganizerById } from '../data/organizers';
import { EventImage } from '../components/EventImage';
import { EventCard } from '../components/EventCard';
import { formatUzDate, formatUzs, getUzWeekday } from '../utils/formatters';
import { AppRoute } from '../components/Navbar';

interface EventDetailsPageProps {
  event: EventItem;
  relatedEvents: EventItem[];
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
  onProceedToCheckout: (selection: CheckoutSelection) => void;
  onNavigate: (route: AppRoute) => void;
}

export function EventDetailsPage({
  event,
  relatedEvents,
  isFavorite,
  onToggleFavorite,
  onProceedToCheckout,
  onNavigate,
}: EventDetailsPageProps) {
  const [selectedTierId, setSelectedTierId] = useState(event.ticketTiers[0].id);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    setSelectedTierId(event.ticketTiers[0].id);
    setQuantity(1);
  }, [event]);

  const organizer = getOrganizerById(event.organizerId);
  const selectedTier =
    event.ticketTiers.find((t) => t.id === selectedTierId) || event.ticketTiers[0];
  const totalUzs = selectedTier.priceUzs * quantity;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12">
      {/* Breadcrumb Navigation */}
      <button
        type="button"
        onClick={() => onNavigate({ page: 'events' })}
        className="inline-flex items-center gap-2 text-sm text-slate-300 hover:text-white transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Tadbirlar katalogiga qaytish</span>
      </button>

      {/* Cinematic Event Banner */}
      <div className="relative rounded-2xl overflow-hidden border border-white/10 bg-[#0B1020]">
        <div className="aspect-[16/9] max-h-[460px] w-full relative">
          <EventImage
            src={event.image}
            alt={event.title}
            focusClass={event.imageFocus || 'object-center'}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#050811] via-[#050811]/65 to-transparent" />
        </div>

        <div className="relative md:absolute md:inset-x-0 md:bottom-0 p-6 sm:p-8 lg:p-10 bg-[#050811]/95 md:bg-transparent">
          <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-slate-300 mb-3">
            <span className="text-violet-400 font-semibold">{event.category}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">
              {getUzWeekday(event.date)}, {formatUzDate(event.date)} · {event.time}
            </span>
            <span aria-hidden="true">·</span>
            <span>Davomiyligi: {event.duration}</span>
            <span aria-hidden="true">·</span>
            <span>Yosh chegarasi: {event.ageLimit}</span>
          </div>

          <h1
            className="font-display font-bold text-white leading-tight max-w-4xl"
            style={{
              fontSize: 'clamp(1.75rem, 3.5vw, 3rem)',
              textWrap: 'balance',
            }}
          >
            {event.title}
          </h1>
        </div>
      </div>

      {/* Main 2-Column Content & Ticket Selection */}
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_400px] gap-10 items-start">
        {/* Left Details Column */}
        <div className="space-y-8">
          {/* Quick Logistics Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-5 rounded-xl bg-[#0B1020] border border-white/10">
            <div className="flex items-start gap-3">
              <Calendar className="w-5 h-5 text-violet-400 shrink-0 mt-0.5" />
              <div>
                <span className="block text-xs text-slate-400">Sana</span>
                <span className="text-sm font-semibold text-white tabular-nums">
                  {formatUzDate(event.date)}
                </span>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Clock className="w-5 h-5 text-violet-400 shrink-0 mt-0.5" />
              <div>
                <span className="block text-xs text-slate-400">Boshlanish vaqti</span>
                <span className="text-sm font-semibold text-white tabular-nums">
                  {event.time} ({event.duration})
                </span>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-violet-400 shrink-0 mt-0.5" />
              <div>
                <span className="block text-xs text-slate-400">Manzil</span>
                <span className="text-sm font-semibold text-white">{event.venue}</span>
                <span className="block text-xs text-slate-400 mt-0.5">
                  {event.city}, {event.location}
                </span>
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="space-y-3">
            <h2 className="font-display text-xl font-semibold text-white">
              Tadbir haqida batafsil
            </h2>
            <p className="text-slate-300 leading-relaxed text-base">{event.description}</p>
          </div>

          {/* Highlights */}
          <div className="space-y-3 pt-4 border-t border-white/10">
            <h2 className="font-display text-xl font-semibold text-white">
              Dastur va asosiy jihatlar
            </h2>
            <ul className="space-y-2.5">
              {event.highlights.map((item) => (
                <li key={item} className="flex items-center gap-3 text-sm text-slate-200">
                  <Check className="w-4 h-4 text-violet-400 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Organizer Card */}
          <div className="pt-4 border-t border-white/10 space-y-3">
            <h2 className="font-display text-xl font-semibold text-white">
              Tashkilotchi profili
            </h2>
            <div className="p-5 rounded-xl bg-[#0B1020] border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-violet-600/20 border border-violet-500/35 flex items-center justify-center font-display font-bold text-violet-300 shrink-0">
                  {organizer.shortCode}
                </div>
                <div>
                  <div className="flex items-center gap-2 text-xs text-violet-300 mb-1">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>{organizer.verifiedLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-slate-400">{organizer.city}</span>
                  </div>
                  <h3 className="font-display text-base font-semibold text-white">
                    {organizer.name}
                  </h3>
                  <p className="text-xs text-slate-400 mt-1 line-clamp-2 max-w-xl">
                    {organizer.bio}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() =>
                  onNavigate({ page: 'organizer', organizerId: organizer.id })
                }
                className="px-4 py-2.5 rounded-lg border border-white/15 bg-white/5 hover:bg-white/10 text-xs font-medium text-white transition-colors whitespace-nowrap shrink-0"
              >
                Profilni ko‘rish
              </button>
            </div>
          </div>
        </div>

        {/* Right Sticky Ticket Selection Module */}
        <aside className="lg:sticky lg:top-24 bg-[#0B1020] border border-white/15 rounded-xl p-6 space-y-6">
          <div className="flex items-center justify-between gap-3 pb-4 border-b border-white/10">
            <div>
              <h2 className="font-display text-lg font-semibold text-white">
                Chipta toifasini tanlang
              </h2>
              <p className="text-xs text-slate-400 mt-0.5">Narxlar O‘zbekiston so‘mida (UZS)</p>
            </div>

            <button
              type="button"
              onClick={() => onToggleFavorite(event.id)}
              aria-label={
                isFavorite ? 'Saralanganlardan olib tashlash' : 'Saralanganlarga saqlash'
              }
              aria-pressed={isFavorite}
              className={`w-11 h-11 rounded-lg border flex items-center justify-center transition-colors shrink-0 ${
                isFavorite
                  ? 'bg-violet-600 border-violet-400 text-white'
                  : 'bg-[#060913] border-white/15 text-slate-300 hover:border-violet-400'
              }`}
            >
              <Heart className={`w-4 h-4 ${isFavorite ? 'fill-current' : ''}`} />
            </button>
          </div>

          {/* Ticket Tiers */}
          <div className="space-y-2.5">
            {event.ticketTiers.map((tier) => {
              const active = tier.id === selectedTier.id;
              return (
                <button
                  key={tier.id}
                  type="button"
                  onClick={() => setSelectedTierId(tier.id)}
                  className={`w-full text-left p-3.5 rounded-xl border transition-all duration-150 ${
                    active
                      ? 'bg-violet-600/15 border-violet-500'
                      : 'bg-[#060913] border-white/10 hover:border-white/25'
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-sm font-semibold text-white">{tier.name}</span>
                    <span className="font-mono text-sm font-semibold text-violet-300 tabular-nums">
                      {formatUzs(tier.priceUzs)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-2 mt-1.5 text-xs text-slate-400">
                    <span>{tier.perks}</span>
                    <span className="tabular-nums shrink-0">
                      {tier.availableCount} ta joy (demo)
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Quantity Stepper */}
          <div className="flex items-center justify-between py-3 border-y border-white/10">
            <span className="text-sm text-slate-200 font-medium">Chiptalar soni</span>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="Soni kamaytirish"
                className="w-9 h-9 rounded-lg border border-white/15 bg-[#060913] hover:bg-white/10 flex items-center justify-center text-white transition-colors"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="font-mono text-base font-semibold text-white w-6 text-center tabular-nums">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                aria-label="Soni oshirish"
                className="w-9 h-9 rounded-lg border border-white/15 bg-[#060913] hover:bg-white/10 flex items-center justify-center text-white transition-colors"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Total & CTA */}
          <div className="space-y-4">
            <div className="flex items-baseline justify-between">
              <span className="text-sm text-slate-400">Umumiy hisob (demo)</span>
              <span className="font-mono text-xl font-bold text-white tabular-nums">
                {formatUzs(totalUzs)}
              </span>
            </div>

            <button
              type="button"
              onClick={() =>
                onProceedToCheckout({
                  eventId: event.id,
                  tierId: selectedTier.id,
                  quantity,
                })
              }
              className="w-full py-3.5 px-5 rounded-xl bg-violet-600 hover:bg-violet-500 text-sm font-semibold text-white transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
            >
              Demo bron qilishga o‘tish
            </button>

            <div className="flex items-start gap-2 text-xs text-slate-400 leading-relaxed">
              <AlertCircle className="w-4 h-4 text-violet-400 shrink-0 mt-0.5" />
              <span>
                Namoyish rejimi: haqiqiy to‘lov o‘tkazilmaydi va rasmiy chipta berilmaydi.
              </span>
            </div>
          </div>
        </aside>
      </div>

      {/* Related Events */}
      {relatedEvents.length > 0 && (
        <section className="pt-8 border-t border-white/10 space-y-6">
          <h2 className="font-display text-2xl font-bold text-white">
            Shu yo‘nalishdagi boshqa tadbirlar
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedEvents.map((item) => (
              <EventCard
                key={item.id}
                event={item}
                isFavorite={false}
                onToggleFavorite={onToggleFavorite}
                onOpenEvent={(eventId) => onNavigate({ page: 'event-details', eventId })}
              />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

import { Heart, ArrowUpRight, MapPin } from 'lucide-react';
import { EventItem } from '../types/event';
import { formatUzShortDate, formatUzs, getMinPriceUzs } from '../utils/formatters';
import { EventImage } from './EventImage';

interface EventCardProps {
  event: EventItem;
  isFavorite: boolean;
  onToggleFavorite: (eventId: string) => void;
  onOpenEvent: (eventId: string) => void;
}

export function EventCard({
  event,
  isFavorite,
  onToggleFavorite,
  onOpenEvent,
}: EventCardProps) {
  const minPrice = getMinPriceUzs(event.ticketTiers);

  return (
    <article
      className="group relative flex flex-col bg-[#0B1020] border border-white/10 rounded-xl overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:border-violet-500/45"
    >
      {/* 4:3 Photography Lead */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#060913]">
        <button
          type="button"
          onClick={() => onOpenEvent(event.id)}
          className="block w-full h-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500"
          aria-label={`${event.title} tafsilotlarini ko‘rish`}
        >
          <EventImage
            src={event.image}
            alt={event.title}
            focusClass={event.imageFocus || 'object-center'}
            className="transition-transform duration-300 group-hover:scale-[1.03]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B1020] via-[#0B1020]/20 to-transparent opacity-85" />
        </button>

        {/* Favorite Toggle Button (44px target) */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onToggleFavorite(event.id);
          }}
          aria-label={
            isFavorite
              ? `${event.title} ni saralanganlardan olib tashlash`
              : `${event.title} ni saralanganlarga qo‘shish`
          }
          aria-pressed={isFavorite}
          className={`absolute top-3 right-3 w-11 h-11 rounded-lg flex items-center justify-center border transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 ${
            isFavorite
              ? 'bg-violet-600 border-violet-400/60 text-white'
              : 'bg-[#050811]/75 border-white/15 text-slate-200 hover:bg-[#0B1020] hover:border-violet-400/50'
          }`}
        >
          <Heart className={`w-4 h-4 ${isFavorite ? 'fill-current' : ''}`} />
        </button>
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-5">
        {/* Zero-pill unboxed metadata with typographic separators */}
        <div className="flex items-center gap-2 text-xs text-slate-400 mb-2 truncate">
          <span className="text-violet-400 font-medium truncate">{event.category}</span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums whitespace-nowrap shrink-0">
            {formatUzShortDate(event.date)}, {event.time}
          </span>
          <span aria-hidden="true">·</span>
          <span className="truncate">{event.city}</span>
        </div>

        <h3 className="font-display text-lg font-semibold text-white leading-snug mb-2 line-clamp-2">
          <button
            type="button"
            onClick={() => onOpenEvent(event.id)}
            className="text-left hover:text-violet-300 transition-colors focus-visible:outline-none focus-visible:underline"
          >
            {event.title}
          </button>
        </h3>

        <div className="flex items-center gap-1.5 text-xs text-slate-400 mb-4 truncate">
          <MapPin className="w-3.5 h-3.5 text-slate-500 shrink-0" />
          <span className="truncate">{event.venue}</span>
        </div>

        {/* Price & Action Footer */}
        <div className="mt-auto pt-3.5 border-t border-white/10 flex items-center justify-between gap-3">
          <div>
            <span className="block text-[11px] text-slate-400">Boshlang‘ich narx</span>
            <span className="font-mono text-sm font-semibold text-white tabular-nums">
              {formatUzs(minPrice)}
            </span>
          </div>

          <button
            type="button"
            onClick={() => onOpenEvent(event.id)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white/5 hover:bg-violet-600 text-xs font-medium text-slate-100 hover:text-white border border-white/10 hover:border-violet-500 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
          >
            <span>Batafsil</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </article>
  );
}

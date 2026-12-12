import { useState } from 'react';
import { QrCode, Trash2, Heart, User, Ticket, AlertTriangle, Check } from 'lucide-react';
import { DemoBooking, DemoUserProfile, EventItem } from '../types/event';
import { EventCard } from '../components/EventCard';
import { DemoQrTicket } from '../components/DemoQrTicket';
import { formatUzDate, formatUzs } from '../utils/formatters';
import { AppRoute } from '../components/Navbar';

interface DashboardPageProps {
  activeTab: 'bookings' | 'favorites' | 'profile';
  onTabChange: (tab: 'bookings' | 'favorites' | 'profile') => void;
  bookings: DemoBooking[];
  favoriteEvents: EventItem[];
  profile: DemoUserProfile;
  onRemoveBooking: (id: string) => void;
  onToggleFavorite: (id: string) => void;
  onUpdateProfile: (next: DemoUserProfile) => void;
  onNavigate: (route: AppRoute) => void;
}

export function DashboardPage({
  activeTab,
  onTabChange,
  bookings,
  favoriteEvents,
  profile,
  onRemoveBooking,
  onToggleFavorite,
  onUpdateProfile,
  onNavigate,
}: DashboardPageProps) {
  const [expandedQrId, setExpandedQrId] = useState<string | null>(
    bookings[0]?.id || null
  );
  const [formProfile, setFormProfile] = useState<DemoUserProfile>(profile);
  const [profileSaved, setProfileSaved] = useState(false);

  const handleProfileSave = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateProfile(formProfile);
    setProfileSaved(true);
    setTimeout(() => setProfileSaved(false), 2000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-white/10 pb-6">
        <div>
          <p className="text-xs text-violet-400 font-medium mb-1">
            Shaxsiy kabinet · Namoyish muhiti
          </p>
          <h1 className="font-display text-3xl font-bold text-white">
            Xush kelibsiz, {profile.fullName}
          </h1>
        </div>

        {/* Interactive Tab Controls */}
        <div className="flex flex-wrap items-center gap-2 bg-[#0B1020] border border-white/10 p-1.5 rounded-xl">
          <button
            type="button"
            onClick={() => onTabChange('bookings')}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap ${
              activeTab === 'bookings'
                ? 'bg-violet-600 text-white'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            <Ticket className="w-3.5 h-3.5" />
            <span>Demo bronlar ({bookings.length})</span>
          </button>

          <button
            type="button"
            onClick={() => onTabChange('favorites')}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap ${
              activeTab === 'favorites'
                ? 'bg-violet-600 text-white'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            <Heart className="w-3.5 h-3.5" />
            <span>Saralanganlar ({favoriteEvents.length})</span>
          </button>

          <button
            type="button"
            onClick={() => onTabChange('profile')}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap ${
              activeTab === 'profile'
                ? 'bg-violet-600 text-white'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            <User className="w-3.5 h-3.5" />
            <span>Profil</span>
          </button>
        </div>
      </div>

      {/* Tab 1: Demo Booking History & QR Ticket Visuals */}
      {activeTab === 'bookings' && (
        <div className="space-y-6">
          <div className="rounded-xl bg-violet-950/35 border border-violet-500/25 p-4 flex items-start gap-3">
            <AlertTriangle className="w-4 h-4 text-violet-300 shrink-0 mt-0.5" />
            <p className="text-xs sm:text-sm text-violet-100 leading-relaxed">
              Bu bo‘limdagi barcha bronlar va QR chiptalar faqat namoyish (demo) maqsadida
              brauzeringiz xotirasida saqlanadi. Haqiqiy chipta xaridi yoki to‘lov tizimi
              ulanmagan.
            </p>
          </div>

          {bookings.length === 0 ? (
            <div className="bg-[#0B1020] border border-white/10 rounded-xl p-12 text-center space-y-4">
              <h2 className="font-display text-xl font-semibold text-white">
                Demo bronlar tarixi hozircha bo‘sh
              </h2>
              <p className="text-sm text-slate-400 max-w-md mx-auto">
                Tadbirlar katalogidan istalgan tadbirni tanlab, demo bron qilish va QR
                chipta ko‘rinishini sinab ko‘rishingiz mumkin.
              </p>
              <button
                type="button"
                onClick={() => onNavigate({ page: 'events' })}
                className="px-5 py-2.5 rounded-lg bg-violet-600 hover:bg-violet-500 text-sm font-medium text-white transition-colors"
              >
                Tadbirlarni ko‘rish
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {bookings.map((booking) => {
                const isExpanded = expandedQrId === booking.id;
                return (
                  <div
                    key={booking.id}
                    className="bg-[#0B1020] border border-white/10 rounded-xl overflow-hidden"
                  >
                    <div className="p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                      <div className="space-y-1.5 min-w-0">
                        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
                          <span className="font-mono text-violet-400 font-semibold tabular-nums">
                            {booking.referenceCode}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>Namoyish broni</span>
                          <span aria-hidden="true">·</span>
                          <span className="tabular-nums">
                            {formatUzDate(booking.eventDate)}, {booking.eventTime}
                          </span>
                        </div>
                        <h3 className="font-display text-lg font-semibold text-white">
                          <button
                            type="button"
                            onClick={() =>
                              onNavigate({ page: 'event-details', eventId: booking.eventId })
                            }
                            className="text-left hover:text-violet-300 transition-colors"
                          >
                            {booking.eventTitle}
                          </button>
                        </h3>
                        <p className="text-xs text-slate-400">
                          {booking.eventCity}, {booking.eventVenue} · {booking.tierName} ×{' '}
                          {booking.quantity} dona ·{' '}
                          <span className="font-mono text-slate-200 tabular-nums">
                            {formatUzs(booking.totalUzs)}
                          </span>
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                        <button
                          type="button"
                          onClick={() =>
                            setExpandedQrId(isExpanded ? null : booking.id)
                          }
                          className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap ${
                            isExpanded
                              ? 'bg-violet-600 text-white'
                              : 'bg-white/5 hover:bg-white/10 border border-white/10 text-slate-100'
                          }`}
                        >
                          <QrCode className="w-4 h-4" />
                          <span>
                            {isExpanded ? 'QR chiptani yashirish' : 'QR chipta namoyishi'}
                          </span>
                        </button>

                        <button
                          type="button"
                          onClick={() => onRemoveBooking(booking.id)}
                          aria-label={`${booking.referenceCode} demo bronini o‘chirish`}
                          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-white/10 text-xs text-slate-400 hover:text-rose-300 hover:border-rose-500/40 transition-colors whitespace-nowrap"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>O‘chirish</span>
                        </button>
                      </div>
                    </div>

                    {isExpanded && (
                      <div className="px-5 pb-5">
                        <DemoQrTicket booking={booking} />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* Tab 2: Favorite Events */}
      {activeTab === 'favorites' && (
        <div className="space-y-6">
          {favoriteEvents.length === 0 ? (
            <div className="bg-[#0B1020] border border-white/10 rounded-xl p-12 text-center space-y-4">
              <h2 className="font-display text-xl font-semibold text-white">
                Saralangan tadbirlar ro‘yxati bo‘sh
              </h2>
              <p className="text-sm text-slate-400 max-w-md mx-auto">
                O‘zingizga yoqqan tadbirlarni yurakcha tugmasi orqali saqlab qo‘ying — ular
                shu yerda ko‘rinadi.
              </p>
              <button
                type="button"
                onClick={() => onNavigate({ page: 'events' })}
                className="px-5 py-2.5 rounded-lg bg-violet-600 hover:bg-violet-500 text-sm font-medium text-white transition-colors"
              >
                Tadbirlar katalogiga o‘tish
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {favoriteEvents.map((event) => (
                <EventCard
                  key={event.id}
                  event={event}
                  isFavorite={true}
                  onToggleFavorite={onToggleFavorite}
                  onOpenEvent={(eventId) =>
                    onNavigate({ page: 'event-details', eventId })
                  }
                />
              ))}
            </div>
          )}
        </div>
      )}

      {/* Tab 3: Demo Profile Settings */}
      {activeTab === 'profile' && (
        <form
          onSubmit={handleProfileSave}
          className="max-w-2xl bg-[#0B1020] border border-white/10 rounded-xl p-6 sm:p-8 space-y-5"
        >
          <div>
            <h2 className="font-display text-xl font-semibold text-white">
              Foydalanuvchi profili (Demo)
            </h2>
            <p className="text-xs text-slate-400 mt-1">
              Bu ma’lumotlar keyingi demo bronlarda avtomatik to‘ldirish uchun ishlatiladi
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <label className="block text-xs text-slate-300 mb-1.5">To‘liq ism-sharif</label>
              <input
                type="text"
                value={formProfile.fullName}
                onChange={(e) =>
                  setFormProfile((p) => ({ ...p, fullName: e.target.value }))
                }
                className="w-full bg-[#060913] border border-white/15 rounded-lg px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-violet-500"
              />
            </div>
            <div>
              <label className="block text-xs text-slate-300 mb-1.5">Telefon raqam</label>
              <input
                type="tel"
                value={formProfile.phone}
                onChange={(e) =>
                  setFormProfile((p) => ({ ...p, phone: e.target.value }))
                }
                className="w-full bg-[#060913] border border-white/15 rounded-lg px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-violet-500"
              />
            </div>
            <div>
              <label className="block text-xs text-slate-300 mb-1.5">Elektron pochta</label>
              <input
                type="email"
                value={formProfile.email}
                onChange={(e) =>
                  setFormProfile((p) => ({ ...p, email: e.target.value }))
                }
                className="w-full bg-[#060913] border border-white/15 rounded-lg px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-violet-500"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs text-slate-300 mb-1.5">Shahar</label>
              <input
                type="text"
                value={formProfile.city}
                onChange={(e) =>
                  setFormProfile((p) => ({ ...p, city: e.target.value }))
                }
                className="w-full bg-[#060913] border border-white/15 rounded-lg px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-violet-500"
              />
            </div>
          </div>

          <div className="flex items-center gap-4 pt-2">
            <button
              type="submit"
              className="px-5 py-2.5 rounded-lg bg-violet-600 hover:bg-violet-500 text-sm font-medium text-white transition-colors"
            >
              Saqlash
            </button>
            {profileSaved && (
              <span className="inline-flex items-center gap-1.5 text-xs text-violet-300">
                <Check className="w-4 h-4" />
                <span>Ma’lumotlar saqlandi</span>
              </span>
            )}
          </div>
        </form>
      )}
    </div>
  );
}

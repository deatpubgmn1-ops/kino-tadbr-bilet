import { useState } from 'react';
import { ArrowLeft, AlertTriangle, CheckCircle2, Minus, Plus } from 'lucide-react';
import {
  CheckoutSelection,
  DemoBooking,
  DemoUserProfile,
  EventItem,
} from '../types/event';
import { formatUzDate, formatUzs } from '../utils/formatters';
import { EventImage } from '../components/EventImage';
import { DemoQrTicket } from '../components/DemoQrTicket';
import { AppRoute } from '../components/Navbar';

interface CheckoutPageProps {
  event: EventItem | undefined;
  selection: CheckoutSelection | null;
  profile: DemoUserProfile;
  onUpdateSelection: (next: CheckoutSelection) => void;
  onConfirmDemoBooking: (
    booking: Omit<DemoBooking, 'id' | 'referenceCode' | 'createdAt' | 'isDemo'>
  ) => DemoBooking;
  onNavigate: (route: AppRoute) => void;
}

const DEMO_PAYMENT_METHODS = [
  'Payme (Demo)',
  'Click (Demo)',
  'Uzcard / Humo (Demo)',
];

export function CheckoutPage({
  event,
  selection,
  profile,
  onUpdateSelection,
  onConfirmDemoBooking,
  onNavigate,
}: CheckoutPageProps) {
  const [fullName, setFullName] = useState(profile.fullName);
  const [phone, setPhone] = useState(profile.phone);
  const [email, setEmail] = useState(profile.email);
  const [paymentMethod, setPaymentMethod] = useState(DEMO_PAYMENT_METHODS[0]);
  const [demoAcknowledged, setDemoAcknowledged] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [completedBooking, setCompletedBooking] = useState<DemoBooking | null>(null);

  if (!event || !selection) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-16 text-center space-y-5">
        <h1 className="font-display text-2xl font-bold text-white">
          Tanlangan tadbir topilmadi
        </h1>
        <p className="text-sm text-slate-400">
          Demo bron qilishni boshlash uchun avval tadbirlar katalogidan biror tadbir va
          chipta toifasini tanlang.
        </p>
        <button
          type="button"
          onClick={() => onNavigate({ page: 'events' })}
          className="px-5 py-2.5 rounded-lg bg-violet-600 hover:bg-violet-500 text-sm font-medium text-white transition-colors"
        >
          Tadbirlar katalogiga o‘tish
        </button>
      </div>
    );
  }

  const tier =
    event.ticketTiers.find((t) => t.id === selection.tierId) || event.ticketTiers[0];
  const totalUzs = tier.priceUzs * selection.quantity;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (!fullName.trim() || fullName.trim().length < 3) {
      setErrorMessage('Iltimos, to‘liq ism-sharifingizni kiriting.');
      return;
    }
    if (!phone.trim() || phone.trim().length < 9) {
      setErrorMessage('Iltimos, amaldagi telefon raqamingizni kiriting.');
      return;
    }
    if (!email.trim() || !email.includes('@')) {
      setErrorMessage('Iltimos, to‘g‘ri elektron pochta manzilini kiriting.');
      return;
    }
    if (!demoAcknowledged) {
      setErrorMessage(
        'Davom etish uchun ushbu jarayon faqat demo namoyish ekanligini tasdiqlang.'
      );
      return;
    }

    const created = onConfirmDemoBooking({
      eventId: event.id,
      eventTitle: event.title,
      eventDate: event.date,
      eventTime: event.time,
      eventVenue: event.venue,
      eventCity: event.city,
      eventImage: event.image,
      tierId: tier.id,
      tierName: tier.name,
      unitPriceUzs: tier.priceUzs,
      quantity: selection.quantity,
      totalUzs,
      buyerName: fullName.trim(),
      buyerPhone: phone.trim(),
      buyerEmail: email.trim(),
      paymentMethod,
    });

    setCompletedBooking(created);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (completedBooking) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
        <div className="bg-[#0B1020] border border-violet-500/40 rounded-xl p-6 flex items-start gap-4">
          <CheckCircle2 className="w-6 h-6 text-violet-400 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <h1 className="font-display text-2xl font-bold text-white">
              Demo bron yaratildi (namoyish)
            </h1>
            <p className="text-sm text-slate-300 leading-relaxed">
              Sizning sinov broningiz shaxsiy kabinetingizdagi demo tarixga saqlandi. Haqiqiy
              to‘lov o‘tkazilmagan va ushbu chipta tadbirga kirish huquqini bermaydi.
            </p>
          </div>
        </div>

        <DemoQrTicket booking={completedBooking} />

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => onNavigate({ page: 'dashboard', tab: 'bookings' })}
            className="px-5 py-3 rounded-xl bg-violet-600 hover:bg-violet-500 text-sm font-semibold text-white transition-colors"
          >
            Shaxsiy kabinetda ko‘rish
          </button>
          <button
            type="button"
            onClick={() => onNavigate({ page: 'events' })}
            className="px-5 py-3 rounded-xl border border-white/15 bg-white/5 hover:bg-white/10 text-sm font-medium text-white transition-colors"
          >
            Boshqa tadbirlarni ko‘rish
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <button
        type="button"
        onClick={() => onNavigate({ page: 'event-details', eventId: event.id })}
        className="inline-flex items-center gap-2 text-sm text-slate-300 hover:text-white transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Tadbir sahifasiga qaytish</span>
      </button>

      {/* Mandatory Demo Banner */}
      <div className="rounded-xl bg-violet-950/45 border border-violet-500/35 p-4 sm:p-5 flex items-start gap-3">
        <AlertTriangle className="w-5 h-5 text-violet-300 shrink-0 mt-0.5" />
        <div className="text-sm text-violet-100 leading-relaxed">
          <span className="font-semibold">Muhim eslatma — Namoyish rejimi:</span> EVENTLY
          platformasida hozircha haqiqiy to‘lov va chipta berish tizimi ulanmagan. Quyidagi
          forma orqali kiritilgan ma’lumotlar faqat demo bron tarixi va vizual QR chipta
          namunasini sinab ko‘rish uchun brauzeringizda saqlanadi.
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-8 items-start">
        {/* Booking Form */}
        <form
          onSubmit={handleSubmit}
          className="bg-[#0B1020] border border-white/10 rounded-xl p-6 sm:p-8 space-y-6"
        >
          <div>
            <h1 className="font-display text-2xl font-bold text-white">
              Demo bron ma’lumotlari
            </h1>
            <p className="text-sm text-slate-400 mt-1">
              Chipta namunasini shakllantirish uchun aloqa ma’lumotlarini kiriting
            </p>
          </div>

          {errorMessage && (
            <div className="p-3.5 rounded-lg bg-rose-950/60 border border-rose-500/40 text-xs sm:text-sm text-rose-200">
              {errorMessage}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <label htmlFor="buyer-name" className="block text-xs font-medium text-slate-300 mb-1.5">
                To‘liq ism-sharif
              </label>
              <input
                id="buyer-name"
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Masalan: Azizbek Karimov"
                className="w-full bg-[#060913] border border-white/15 rounded-lg px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-violet-500"
              />
            </div>

            <div>
              <label htmlFor="buyer-phone" className="block text-xs font-medium text-slate-300 mb-1.5">
                Telefon raqam
              </label>
              <input
                id="buyer-phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+998 90 123 45 67"
                className="w-full bg-[#060913] border border-white/15 rounded-lg px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-violet-500"
              />
            </div>

            <div>
              <label htmlFor="buyer-email" className="block text-xs font-medium text-slate-300 mb-1.5">
                Elektron pochta
              </label>
              <input
                id="buyer-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="email@misol.uz"
                className="w-full bg-[#060913] border border-white/15 rounded-lg px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-violet-500"
              />
            </div>
          </div>

          {/* Demo Payment Method */}
          <div className="space-y-3 pt-2 border-t border-white/10">
            <span className="block text-xs font-medium text-slate-300">
              To‘lov usuli (namoyish tanlovi)
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {DEMO_PAYMENT_METHODS.map((method) => (
                <button
                  key={method}
                  type="button"
                  onClick={() => setPaymentMethod(method)}
                  className={`px-3.5 py-2.5 rounded-lg border text-xs font-medium text-left transition-colors ${
                    paymentMethod === method
                      ? 'bg-violet-600/20 border-violet-500 text-white'
                      : 'bg-[#060913] border-white/10 text-slate-300 hover:border-white/25'
                  }`}
                >
                  {method}
                </button>
              ))}
            </div>
          </div>

          {/* Demo Confirmation Checkbox */}
          <label className="flex items-start gap-3 p-3.5 rounded-lg bg-[#060913] border border-white/10 cursor-pointer">
            <input
              type="checkbox"
              checked={demoAcknowledged}
              onChange={(e) => setDemoAcknowledged(e.target.checked)}
              className="mt-1 accent-violet-600 w-4 h-4 shrink-0"
            />
            <span className="text-xs text-slate-300 leading-relaxed">
              Ushbu bron faqat platforma imkoniyatlarini namoyish etish uchun ekanligini,
              haqiqiy to‘lov amalga oshirilmasligini va haqiqiy tadbir chiptasi berilmasligini
              tasdiqlayman.
            </span>
          </label>

          <button
            type="submit"
            className="w-full py-3.5 px-6 rounded-xl bg-violet-600 hover:bg-violet-500 text-sm font-semibold text-white transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
          >
            Demo bronni tasdiqlash ({formatUzs(totalUzs)})
          </button>
        </form>

        {/* Order Summary Sidebar */}
        <aside className="bg-[#0B1020] border border-white/10 rounded-xl p-6 space-y-5">
          <h2 className="font-display text-lg font-semibold text-white">
            Buyurtma xulosasi (Demo)
          </h2>

          <div className="flex gap-3.5 pb-4 border-b border-white/10">
            <div className="w-20 h-20 rounded-lg overflow-hidden shrink-0 bg-[#060913]">
              <EventImage src={event.image} alt={event.title} />
            </div>
            <div className="min-w-0">
              <span className="block text-[11px] text-violet-400 font-medium">
                {event.category}
              </span>
              <h3 className="text-sm font-semibold text-white line-clamp-2 mt-0.5">
                {event.title}
              </h3>
              <span className="block text-xs text-slate-400 mt-1">
                {formatUzDate(event.date)} · {event.time}
              </span>
            </div>
          </div>

          {/* Tier Switcher */}
          <div>
            <label htmlFor="checkout-tier" className="block text-xs text-slate-400 mb-1.5">
              Chipta toifasi
            </label>
            <select
              id="checkout-tier"
              value={tier.id}
              onChange={(e) =>
                onUpdateSelection({ ...selection, tierId: e.target.value })
              }
              className="w-full bg-[#060913] border border-white/15 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-violet-500"
            >
              {event.ticketTiers.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.name} — {formatUzs(t.priceUzs)}
                </option>
              ))}
            </select>
          </div>

          {/* Quantity Adjust */}
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-400">Chiptalar soni</span>
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() =>
                  onUpdateSelection({
                    ...selection,
                    quantity: Math.max(1, selection.quantity - 1),
                  })
                }
                aria-label="Kamaytirish"
                className="w-8 h-8 rounded-lg border border-white/15 bg-[#060913] flex items-center justify-center text-white hover:bg-white/10"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <span className="font-mono text-sm font-semibold text-white tabular-nums w-5 text-center">
                {selection.quantity}
              </span>
              <button
                type="button"
                onClick={() =>
                  onUpdateSelection({
                    ...selection,
                    quantity: Math.min(10, selection.quantity + 1),
                  })
                }
                aria-label="Ko‘paytirish"
                className="w-8 h-8 rounded-lg border border-white/15 bg-[#060913] flex items-center justify-center text-white hover:bg-white/10"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <div className="pt-4 border-t border-white/10 space-y-2 text-sm">
            <div className="flex justify-between text-slate-400">
              <span>1 ta chipta narxi</span>
              <span className="font-mono tabular-nums">{formatUzs(tier.priceUzs)}</span>
            </div>
            <div className="flex justify-between text-slate-400">
              <span>Xizmat haqi (demo)</span>
              <span className="font-mono tabular-nums">0 so‘m</span>
            </div>
            <div className="flex justify-between text-white font-semibold pt-2 border-t border-white/10">
              <span>Jami (demo)</span>
              <span className="font-mono text-lg tabular-nums">{formatUzs(totalUzs)}</span>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}

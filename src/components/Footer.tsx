import { AppRoute } from './Navbar';

interface FooterProps {
  onNavigate: (route: AppRoute) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="border-t border-white/10 bg-[#03050A] mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pb-10 border-b border-white/10">
          <div className="space-y-3">
            <span className="font-display text-lg font-bold tracking-tight text-white block">
              EVENTLY
            </span>
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              O‘zbekiston bo‘ylab konsertlar, festivallar, teatr, biznes konferensiyalar va
              madaniy tadbirlarni kashf etish platformasi.
            </p>
          </div>

          <div className="space-y-3">
            <h4 className="text-sm font-semibold text-white">Bo‘limlar</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'home' })}
                  className="hover:text-white transition-colors"
                >
                  Bosh sahifa
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'events' })}
                  className="hover:text-white transition-colors"
                >
                  Barcha tadbirlar (110+)
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'organizer', organizerId: 'org-01' })}
                  className="hover:text-white transition-colors"
                >
                  Tashkilotchilar
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'dashboard', tab: 'bookings' })}
                  className="hover:text-white transition-colors"
                >
                  Shaxsiy kabinet va QR namoyish
                </button>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="text-sm font-semibold text-white">Namoyish rejimi haqida</h4>
            <p className="text-sm text-slate-400 leading-relaxed">
              Ushbu platforma interaktiv namoyish (demo) shaklida ishlaydi. Chipta bronlari
              va QR kodlar faqat ko‘rgazma maqsadida mahalliy brauzerda saqlanadi; haqiqiy
              to‘lov yoki chipta sotuvi amalga oshirilmaydi.
            </p>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-500">
          <span>© 2026 EVENTLY. Barcha huquqlar himoyalangan.</span>
          <span>Toshkent · Samarqand · Buxoro · Farg‘ona · Nukus · Namangan · Xiva</span>
        </div>
      </div>
    </footer>
  );
}

import { useMemo, useState } from 'react';
import { Copy, Check, Printer, AlertTriangle } from 'lucide-react';
import { DemoBooking } from '../types/event';
import { formatUzDate, formatUzs } from '../utils/formatters';

interface DemoQrTicketProps {
  booking: DemoBooking;
  compact?: boolean;
}

function generateQrMatrix(seed: string, size = 21): boolean[][] {
  let hash = 2166136261;
  for (let i = 0; i < seed.length; i += 1) {
    hash ^= seed.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }

  const matrix: boolean[][] = Array.from({ length: size }, () =>
    Array.from({ length: size }, () => false)
  );

  const drawFinder = (r0: number, c0: number) => {
    for (let r = 0; r < 7; r += 1) {
      for (let c = 0; c < 7; c += 1) {
        const isBorder = r === 0 || r === 6 || c === 0 || c === 6;
        const isCenter = r >= 2 && r <= 4 && c >= 2 && c <= 4;
        matrix[r0 + r][c0 + c] = isBorder || isCenter;
      }
    }
  };

  drawFinder(0, 0);
  drawFinder(0, size - 7);
  drawFinder(size - 7, 0);

  for (let r = 0; r < size; r += 1) {
    for (let c = 0; c < size; c += 1) {
      const inTopLeft = r < 8 && c < 8;
      const inTopRight = r < 8 && c >= size - 8;
      const inBottomLeft = r >= size - 8 && c < 8;
      if (inTopLeft || inTopRight || inBottomLeft) continue;

      hash ^= (r * 31 + c * 17) & 0xff;
      hash = Math.imul(hash, 16777619);
      matrix[r][c] = (hash >>> 0) % 100 < 48;
    }
  }

  return matrix;
}

export function DemoQrTicket({ booking, compact = false }: DemoQrTicketProps) {
  const [copied, setCopied] = useState(false);

  const qrMatrix = useMemo(
    () => generateQrMatrix(`${booking.referenceCode}-${booking.eventId}-${booking.tierId}`),
    [booking.referenceCode, booking.eventId, booking.tierId]
  );

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(booking.referenceCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="bg-[#0B1020] border border-white/15 rounded-xl overflow-hidden">
      {/* Mandatory Demo Disclaimer Header */}
      <div className="px-5 py-3 bg-violet-950/50 border-b border-violet-500/25 flex items-start gap-2.5">
        <AlertTriangle className="w-4 h-4 text-violet-300 shrink-0 mt-0.5" />
        <p className="text-xs text-violet-100 leading-relaxed">
          <span className="font-semibold">Namoyish QR chiptasi:</span> Haqiqiy to‘lov va
          chipta tizimi ulanmagan. Ushbu chipta faqat vizual namoyish uchun yaratilgan bo‘lib,
          tadbirga kirish huquqini bermaydi.
        </p>
      </div>

      <div className={`p-5 sm:p-6 grid gap-6 ${compact ? 'grid-cols-1' : 'grid-cols-1 md:grid-cols-[1fr_200px]'} items-center`}>
        {/* Ticket Metadata */}
        <div className="space-y-4 min-w-0">
          <div>
            <p className="text-xs text-violet-400 font-medium mb-1">
              Demo bron raqami · {booking.paymentMethod}
            </p>
            <h3 className="font-display text-xl font-semibold text-white leading-snug">
              {booking.eventTitle}
            </h3>
          </div>

          <div className="grid grid-cols-2 gap-x-6 gap-y-3 text-sm pt-2 border-t border-white/10">
            <div>
              <span className="block text-xs text-slate-400">Sana va vaqt</span>
              <span className="text-slate-100 font-medium tabular-nums">
                {formatUzDate(booking.eventDate)} · {booking.eventTime}
              </span>
            </div>
            <div>
              <span className="block text-xs text-slate-400">Shahar va joy</span>
              <span className="text-slate-100 font-medium truncate block">
                {booking.eventCity}, {booking.eventVenue}
              </span>
            </div>
            <div>
              <span className="block text-xs text-slate-400">Chipta toifasi</span>
              <span className="text-slate-100 font-medium">
                {booking.tierName} × {booking.quantity} dona
              </span>
            </div>
            <div>
              <span className="block text-xs text-slate-400">Jami summa (demo)</span>
              <span className="font-mono text-white font-semibold tabular-nums">
                {formatUzs(booking.totalUzs)}
              </span>
            </div>
            <div>
              <span className="block text-xs text-slate-400">Bron egasi</span>
              <span className="text-slate-100">{booking.buyerName}</span>
            </div>
            <div>
              <span className="block text-xs text-slate-400">Kod</span>
              <span className="font-mono text-violet-300 font-semibold tabular-nums">
                {booking.referenceCode}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 pt-2">
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-medium text-slate-200 transition-colors whitespace-nowrap"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-violet-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Nusxa olindi' : 'Kodni nusxalash'}</span>
            </button>

            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-medium text-slate-200 transition-colors whitespace-nowrap"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Chop etish</span>
            </button>
          </div>
        </div>

        {/* Visual QR Code Demo SVG */}
        <div className="flex flex-col items-center justify-center bg-[#060913] border border-white/10 rounded-xl p-4 mx-auto w-full max-w-[200px]">
          <div className="bg-white p-2.5 rounded-lg">
            <svg
              viewBox="0 0 21 21"
              className="w-32 h-32 block"
              role="img"
              aria-label={`Namoyish QR kodi ${booking.referenceCode}`}
            >
              <rect width="21" height="21" fill="#FFFFFF" />
              {qrMatrix.map((row, rIdx) =>
                row.map((active, cIdx) =>
                  active ? (
                    <rect
                      key={`${rIdx}-${cIdx}`}
                      x={cIdx}
                      y={rIdx}
                      width="1"
                      height="1"
                      fill="#050811"
                    />
                  ) : null
                )
              )}
            </svg>
          </div>
          <span className="mt-2.5 font-mono text-[11px] text-slate-400 tracking-wider tabular-nums">
            {booking.referenceCode}
          </span>
          <span className="text-[11px] text-violet-400 mt-0.5">
            Vizual demo namuna
          </span>
        </div>
      </div>
    </div>
  );
}

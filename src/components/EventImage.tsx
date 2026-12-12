import { useState } from 'react';
import { Calendar } from 'lucide-react';

interface EventImageProps {
  src: string;
  alt: string;
  className?: string;
  focusClass?: string;
}

export function EventImage({
  src,
  alt,
  className = '',
  focusClass = 'object-center',
}: EventImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#0d1428] via-[#13112b] to-[#070b16] text-slate-300 p-4 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Calendar className="w-7 h-7 text-violet-400 mb-2" strokeWidth={1.5} />
        <span className="text-xs text-slate-300 font-medium line-clamp-2 max-w-[20ch]">
          {alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={`w-full h-full object-cover ${focusClass} ${className}`}
      loading="lazy"
    />
  );
}

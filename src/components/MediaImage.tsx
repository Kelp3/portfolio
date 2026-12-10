import { Code2 } from 'lucide-react';
import { useState } from 'react';

interface MediaImageProps {
  src?: string;
  alt: string;
  title?: string;
  className?: string;
  aspectClass?: string;
  imgClassName?: string;
  loading?: 'eager' | 'lazy';
}

export function MediaImage({
  src,
  alt,
  title,
  className = '',
  aspectClass = 'aspect-[4/3]',
  imgClassName = '',
  loading = 'lazy',
}: MediaImageProps) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        className={`${aspectClass} w-full relative overflow-hidden bg-gradient-to-br from-[#121826] via-[#0B0F19] to-[#0E172A] flex flex-col items-center justify-center p-6 text-center ${className}`}
      >
        <div className="w-11 h-11 rounded-xl border border-white/10 bg-white/[0.04] flex items-center justify-center mb-3">
          <Code2 className="w-5 h-5 text-[#60A5FA]" />
        </div>
        {title && (
          <p className="font-display text-sm font-medium text-slate-300 max-w-[240px] line-clamp-2">
            {title}
          </p>
        )}
      </div>
    );
  }

  return (
    <div className={`${aspectClass} w-full relative overflow-hidden bg-[#0B0F19] ${className}`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        loading={loading}
        onError={() => setFailed(true)}
        className={`w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03] ${imgClassName}`}
      />
    </div>
  );
}

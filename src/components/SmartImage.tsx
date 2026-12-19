import React, { useState } from 'react';
import { Layers } from 'lucide-react';

interface SmartImageProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'lazy' | 'eager';
  fallbackTitle?: string;
  fallbackClassName?: string;
  draggable?: boolean;
}

export function SmartImage({
  src,
  alt,
  className = '',
  loading = 'lazy',
  fallbackTitle,
  fallbackClassName = '',
  draggable = false,
}: SmartImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#191B20] via-[#121317] to-[#232730] text-[#BBCCD7]/70 p-4 text-center select-none ${fallbackClassName || className}`}
      >
        <Layers className="w-7 h-7 mb-2 opacity-60" strokeWidth={1.5} />
        {fallbackTitle ? (
          <span className="text-xs font-medium tracking-wide uppercase opacity-80 max-w-[85%] truncate">
            {fallbackTitle}
          </span>
        ) : (
          <span className="text-xs font-light tracking-wide opacity-60 max-w-[85%] truncate">
            {alt}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      draggable={draggable}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}

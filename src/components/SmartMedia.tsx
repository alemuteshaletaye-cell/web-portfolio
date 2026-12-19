import React, { useEffect, useRef, useState } from 'react';
import { Play } from 'lucide-react';
import { SmartImage } from './SmartImage';

export function isVideoSource(src: string): boolean {
  if (!src) return false;
  if (src.startsWith('data:video/')) return true;
  return /\.(mp4|webm|mov|m4v|ogv)(\?.*)?$/i.test(src);
}

interface SmartMediaProps {
  src: string;
  alt: string;
  poster?: string;
  className?: string;
  loading?: 'lazy' | 'eager';
  preload?: 'none' | 'metadata' | 'auto';
  fallbackTitle?: string;
  fallbackClassName?: string;
  controls?: boolean;
  showVideoBadge?: boolean;
  autoPlay?: boolean;
}

export function SmartMedia({
  src,
  alt,
  poster,
  className = '',
  loading = 'lazy',
  preload = 'metadata',
  fallbackTitle,
  fallbackClassName = '',
  controls = false,
  showVideoBadge = false,
  autoPlay = true,
}: SmartMediaProps) {
  const isVideo = isVideoSource(src);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoError, setVideoError] = useState(false);

  useEffect(() => {
    setVideoError(false);
  }, [src]);

  useEffect(() => {
    if (!isVideo || !autoPlay || videoError) return;
    const videoEl = videoRef.current;
    if (!videoEl) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion && !controls) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            videoEl.play().catch(() => {
              // Autoplay blocked by browser policy; first frame/poster remains visible
            });
          } else {
            videoEl.pause();
          }
        });
      },
      { threshold: 0.15 }
    );

    observer.observe(videoEl);
    return () => observer.disconnect();
  }, [isVideo, autoPlay, controls, videoError]);

  if (!isVideo || videoError) {
    return (
      <SmartImage
        src={videoError && poster ? poster : src}
        alt={alt}
        loading={loading}
        fallbackTitle={fallbackTitle}
        fallbackClassName={fallbackClassName}
        className={className}
      />
    );
  }

  return (
    <div className={`relative h-full w-full ${controls ? 'bg-black' : ''}`}>
      <video
        ref={videoRef}
        src={src}
        poster={poster}
        muted={!controls}
        loop
        playsInline
        controls={controls}
        preload={preload}
        aria-label={alt}
        onError={() => setVideoError(true)}
        className={className}
      />
      {showVideoBadge && !controls ? (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-3 bottom-3 flex h-9 w-9 items-center justify-center rounded-full bg-[#0C0C0C]/75 backdrop-blur-md border border-[#D7E2EA]/40 text-[#D7E2EA]"
        >
          <Play className="h-4 w-4 fill-current ml-0.5" />
        </span>
      ) : null}
    </div>
  );
}

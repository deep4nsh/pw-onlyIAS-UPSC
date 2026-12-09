import {
  useEffect,
  useRef,
  useState,
  type ImgHTMLAttributes,
  type ReactNode,
} from 'react';
import { Play } from 'lucide-react';

interface SkeletonImageProps
  extends Omit<ImgHTMLAttributes<HTMLImageElement>, 'onLoad' | 'onError'> {
  wrapperClassName?: string;
  eager?: boolean;
  fallback?: ReactNode;
  onErrorFallback?: () => void;
}

/**
 * Image component that displays an animated shimmer skeleton until the image
 * finishes loading, preventing blank spaces on slow connections.
 */
export function SkeletonImage({
  src,
  alt,
  className = '',
  wrapperClassName = 'h-full w-full',
  eager = false,
  fallback,
  onErrorFallback,
  ...rest
}: SkeletonImageProps) {
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
    const el = imgRef.current;
    if (el && el.complete && el.naturalWidth > 0) {
      setLoaded(true);
    } else {
      setLoaded(false);
    }
  }, [src]);

  if (failed && fallback) {
    return <>{fallback}</>;
  }

  return (
    <div className={`relative overflow-hidden ${wrapperClassName}`}>
      {!loaded && !failed && (
        <div
          aria-hidden="true"
          className="skeleton-shimmer absolute inset-0 z-0"
        />
      )}
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        fetchPriority={eager ? 'high' : 'auto'}
        onLoad={() => setLoaded(true)}
        onError={() => {
          setFailed(true);
          onErrorFallback?.();
        }}
        className={`relative z-10 transition-opacity duration-300 ${
          loaded ? 'opacity-100' : 'opacity-0'
        } ${className}`}
        {...rest}
      />
    </div>
  );
}

interface SkeletonYouTubeEmbedProps {
  embedKey: string;
  src: string;
  title: string;
}

/**
 * YouTube iframe wrapper that keeps an animated 16:9 video skeleton visible
 * until the embedded player finishes loading.
 */
export function SkeletonYouTubeEmbed({
  embedKey,
  src,
  title,
}: SkeletonYouTubeEmbedProps) {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setLoaded(false);
  }, [src, embedKey]);

  return (
    <div className="relative h-full w-full overflow-hidden bg-[#0b0d12]">
      {!loaded && (
        <div
          aria-hidden="true"
          className="skeleton-shimmer absolute inset-0 z-10 flex flex-col items-center justify-center gap-3"
        >
          <div className="flex h-14 w-14 items-center justify-center rounded-full border border-[#5A4BDA]/50 bg-[#5A4BDA]/25 text-white shadow-[0_0_24px_rgba(90,75,218,0.35)]">
            <Play className="ml-0.5 h-6 w-6 fill-white/80 text-white" />
          </div>
          <span className="rounded-full border border-zinc-800 bg-black/70 px-3 py-1 font-mono-tech text-[11px] tracking-wider text-zinc-400 uppercase">
            Loading Video Player...
          </span>
        </div>
      )}
      <iframe
        key={embedKey}
        src={src}
        title={title}
        onLoad={() => setLoaded(true)}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowFullScreen
        className={`relative z-0 h-full w-full transition-opacity duration-300 ${
          loaded ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </div>
  );
}

/**
 * Route-level fallback skeleton shown while lazy-loaded page chunks download.
 */
export function PageSkeleton() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-14 lg:px-8">
      <div className="space-y-4">
        <div className="skeleton-shimmer h-6 w-48 rounded-full" />
        <div className="skeleton-shimmer h-10 w-3/4 max-w-xl rounded-xl sm:h-12" />
        <div className="skeleton-shimmer h-4 w-full max-w-2xl rounded-lg" />
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-12">
        <div className="skeleton-shimmer aspect-video rounded-2xl lg:col-span-8" />
        <div className="space-y-3 rounded-2xl border border-zinc-800/80 bg-[#111318] p-5 lg:col-span-4">
          <div className="skeleton-shimmer h-5 w-32 rounded-md" />
          <div className="skeleton-shimmer h-12 w-full rounded-xl" />
          <div className="skeleton-shimmer h-12 w-full rounded-xl" />
          <div className="skeleton-shimmer h-12 w-full rounded-xl" />
        </div>
      </div>

      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {[0, 1, 2].map((idx) => (
          <div
            key={idx}
            className="overflow-hidden rounded-2xl border border-zinc-800/80 bg-[#111318]"
          >
            <div className="skeleton-shimmer aspect-video w-full" />
            <div className="space-y-2.5 p-4">
              <div className="skeleton-shimmer h-4 w-24 rounded-full" />
              <div className="skeleton-shimmer h-5 w-4/5 rounded-md" />
              <div className="skeleton-shimmer h-4 w-2/3 rounded-md" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

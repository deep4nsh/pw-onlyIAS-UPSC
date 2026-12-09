import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  Quote,
  Trophy,
  Youtube,
} from 'lucide-react';
import {
  UPSC_CELEBRATION_SLIDES,
  UPSC_OFFICIAL_VIDEOS,
  UPSC_RANKERS_SORTED,
  UPSC_STORIES,
} from '../data/upscData';
import type { UpscCategory, UpscRanker } from '../types/upsc';
import { SectionHeader } from '../components/EngineeringGraphics';
import { ConfettiCannons } from '../components/ConfettiCannons';
import { SkeletonImage, SkeletonYouTubeEmbed } from '../components/Skeleton';
import { AutoSlidingRow } from '../components/AutoSlidingRow';

const RANKER_CATEGORY_FILTERS: { id: UpscCategory; label: string }[] = [
  { id: 'ALL', label: 'All Toppers' },
  { id: 'POLITY', label: 'Polity' },
  { id: 'ECONOMY', label: 'Economy' },
  { id: 'GEOGRAPHY', label: 'Geography' },
  { id: 'CURRENT', label: 'Current Affairs' },
];

function getInitials(name: string): string {
  const parts = name.replace(/\(Mock\)/gi, '').trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

function RankerAvatar({ ranker }: { ranker: UpscRanker }) {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#5A4BDA]/20 via-zinc-950 to-black text-zinc-200">
      <span className="font-display text-3xl font-bold tracking-tight text-white">
        {getInitials(ranker.name)}
      </span>
      <span className="mt-1 font-mono-tech text-[10px] tracking-widest text-zinc-500 uppercase">
        MOCK TOPPER · {ranker.medium}
      </span>
    </div>
  );
}

export function ResultsPage() {
  const [selectedCat, setSelectedCat] = useState<UpscCategory>('ALL');
  const [slideIdx, setSlideIdx] = useState(0);
  const [carouselPaused, setCarouselPaused] = useState(false);

  const [slideshowPlaying, setSlideshowPlaying] = useState(true);
  const [slideshowHover, setSlideshowHover] = useState(false);
  const trackRef = useRef<HTMLDivElement | null>(null);

  const [selectedVideoId, setSelectedVideoId] = useState<string>(
    UPSC_OFFICIAL_VIDEOS[0].id
  );
  const [shouldAutoplay, setShouldAutoplay] = useState(false);
  const playerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (carouselPaused) return;
    const timer = window.setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % UPSC_CELEBRATION_SLIDES.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [carouselPaused]);

  const filteredRankers = useMemo(() => UPSC_RANKERS_SORTED, []);

  useEffect(() => {
    if (!slideshowPlaying || slideshowHover) return;
    const el = trackRef.current;
    if (!el) return;

    const timer = window.setInterval(() => {
      const maxScroll = el.scrollWidth - el.clientWidth;
      if (maxScroll <= 0) return;
      if (el.scrollLeft >= maxScroll - 8) {
        el.scrollTo({ left: 0, behavior: 'smooth' });
      } else {
        el.scrollBy({ left: 260, behavior: 'smooth' });
      }
    }, 2600);

    return () => window.clearInterval(timer);
  }, [slideshowPlaying, slideshowHover, filteredRankers.length]);

  const scrollTrackBy = (delta: number) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: delta, behavior: 'smooth' });
  };

  const filteredVideos = useMemo(() => {
    if (selectedCat === 'ALL') return UPSC_OFFICIAL_VIDEOS;
    const matches = UPSC_OFFICIAL_VIDEOS.filter((v) => v.category === selectedCat);
    return matches.length > 0 ? matches : UPSC_OFFICIAL_VIDEOS;
  }, [selectedCat]);

  const filteredStories = useMemo(() => {
    if (selectedCat === 'ALL') return UPSC_STORIES;
    const matches = UPSC_STORIES.filter((s) => s.category === selectedCat);
    return matches.length > 0 ? matches : UPSC_STORIES;
  }, [selectedCat]);

  const activeVideo = useMemo(
    () => filteredVideos.find((v) => v.id === selectedVideoId) ?? filteredVideos[0],
    [filteredVideos, selectedVideoId]
  );

  const handleSelectVideo = (videoId: string) => {
    setSelectedVideoId(videoId);
    setShouldAutoplay(true);
    playerRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-black text-white">
      <ConfettiCannons />

      <section className="border-b border-zinc-800 bg-engineering-grid">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
          <div className="mx-auto max-w-4xl text-center">
            <h1 className="font-display text-3xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Past Results &amp; Rankers Showcase
            </h1>
          </div>
        </div>
      </section>

      {/* 1. MOCK CELEBRATION CAROUSEL */}
      <section className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 sm:pt-10 lg:px-8">
        <SectionHeader title="Result Celebrations & Felicitation" />

        <div
          className="relative overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-950"
          onMouseEnter={() => setCarouselPaused(true)}
          onMouseLeave={() => setCarouselPaused(false)}
          onTouchStart={() => setCarouselPaused(true)}
          onTouchEnd={() => setCarouselPaused(false)}
        >
          <div
            className="flex transition-transform duration-700 ease-out"
            style={{ transform: `translateX(-${slideIdx * 100}%)` }}
          >
            {UPSC_CELEBRATION_SLIDES.map((slide) => (
              <div
                key={slide.id}
                className={`relative flex h-[230px] w-full shrink-0 flex-col justify-end bg-gradient-to-br ${slide.accentFrom} ${slide.accentTo} p-5 sm:h-[360px] sm:p-10`}
              >
                <span className="inline-block w-fit rounded-full bg-[#FBDE47] px-3 py-1 font-mono-tech text-[10px] font-bold tracking-wider text-[#1B2124] uppercase">
                  {slide.badge}
                </span>
                <h2 className="mt-2.5 max-w-3xl font-display text-xl font-bold text-white sm:text-3xl lg:text-4xl">
                  {slide.title}
                </h2>
                <p className="mt-1.5 max-w-2xl text-xs text-zinc-300 sm:text-base">
                  {slide.subtitle}
                </p>
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={() =>
              setSlideIdx(
                (prev) =>
                  (prev - 1 + UPSC_CELEBRATION_SLIDES.length) %
                  UPSC_CELEBRATION_SLIDES.length
              )
            }
            aria-label="Previous celebration slide"
            className="absolute top-1/2 left-3 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/75 text-white backdrop-blur transition-colors hover:border-[#5A4BDA] hover:bg-[#5A4BDA] sm:left-4 sm:h-11 sm:w-11"
          >
            <ChevronLeft className="h-4 w-4 sm:h-5 sm:w-5" />
          </button>
          <button
            type="button"
            onClick={() =>
              setSlideIdx((prev) => (prev + 1) % UPSC_CELEBRATION_SLIDES.length)
            }
            aria-label="Next celebration slide"
            className="absolute top-1/2 right-3 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/75 text-white backdrop-blur transition-colors hover:border-[#5A4BDA] hover:bg-[#5A4BDA] sm:right-4 sm:h-11 sm:w-11"
          >
            <ChevronRight className="h-4 w-4 sm:h-5 sm:w-5" />
          </button>

          <div className="mt-3 flex justify-center gap-1.5 pb-4 sm:mt-0 sm:pb-5">
            {UPSC_CELEBRATION_SLIDES.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setSlideIdx(idx)}
                aria-label={`Slide ${idx + 1}`}
                className={`h-2 rounded-full transition-all ${
                  idx === slideIdx ? 'w-7 bg-[#5A4BDA]' : 'w-2 bg-zinc-700 hover:bg-zinc-500'
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 2. MOCK TOPPERS HORIZONTAL SLIDESHOW */}
      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
        <SectionHeader title={`UPSC CSE Toppers (${filteredRankers.length} Sample Cards)`} />

        <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <AutoSlidingRow
            speed={30}
            scrollStep={220}
            className="min-w-0 flex-1"
            trackClassName="gap-2"
            ariaLabel="UPSC subject filters"
          >
            {RANKER_CATEGORY_FILTERS.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCat(cat.id)}
                className={`min-h-[38px] shrink-0 whitespace-nowrap rounded-full border px-3.5 py-1.5 font-mono-tech text-xs font-medium transition-all ${
                  selectedCat === cat.id
                    ? 'border-[#5A4BDA] bg-[#5A4BDA] text-white shadow-[0_4px_14px_rgba(90,75,218,0.3)]'
                    : 'border-zinc-800 bg-[#1B2124]/60 text-zinc-400 hover:border-[#5A4BDA]/50 hover:text-[#D2CCFF]'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </AutoSlidingRow>

          <div className="flex w-full shrink-0 items-center justify-between gap-2 sm:w-auto sm:justify-end">
            <button
              type="button"
              onClick={() => setSlideshowPlaying((p) => !p)}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-zinc-800 bg-[#1B2124]/60 px-3.5 py-1.5 font-mono-tech text-xs text-zinc-300 transition-colors hover:border-[#5A4BDA] hover:text-[#D2CCFF]"
            >
              {slideshowPlaying ? (
                <>
                  <Pause className="h-3.5 w-3.5 shrink-0" />
                  Pause Slide
                </>
              ) : (
                <>
                  <Play className="h-3.5 w-3.5 shrink-0" />
                  Play Slide
                </>
              )}
            </button>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollTrackBy(-320)}
                aria-label="Scroll rankers left"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-zinc-800 bg-zinc-950 text-zinc-300 hover:border-[#5A4BDA] hover:text-white"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollTrackBy(320)}
                aria-label="Scroll rankers right"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-zinc-800 bg-zinc-950 text-zinc-300 hover:border-[#5A4BDA] hover:text-white"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        <div
          ref={trackRef}
          onMouseEnter={() => setSlideshowHover(true)}
          onMouseLeave={() => setSlideshowHover(false)}
          onTouchStart={() => setSlideshowHover(true)}
          onTouchEnd={() => setSlideshowHover(false)}
          className="-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 no-scrollbar sm:mx-0 sm:px-0"
        >
          {filteredRankers.map((ranker) => (
            <div
              key={ranker.id}
              className="group w-[225px] shrink-0 snap-start overflow-hidden rounded-2xl border border-zinc-800/90 bg-[#111318] transition-colors hover:border-[#5A4BDA]/60 sm:w-[245px]"
            >
              <div className="relative aspect-[4/4.4] w-full overflow-hidden border-b border-zinc-800 bg-zinc-950">
                <RankerAvatar ranker={ranker} />
                <div className="absolute top-2.5 left-2.5 flex items-center gap-1 rounded-full bg-[#FBDE47] px-2.5 py-0.5 font-mono-tech text-[11px] font-bold text-[#1B2124] shadow">
                  <Trophy className="h-3 w-3" />
                  AIR {ranker.rank}
                </div>
                <span className="absolute top-2.5 right-2.5 rounded-full border border-zinc-700 bg-black/80 px-2.5 py-0.5 font-mono-tech text-[10px] font-semibold text-white backdrop-blur-sm">
                  {ranker.medium}
                </span>
              </div>

              <div className="p-4">
                <h3 className="truncate font-display text-sm font-bold text-white sm:text-base">
                  {ranker.name}
                </h3>
                <p className="mt-1 truncate font-mono-tech text-[11px] text-zinc-400">
                  {ranker.batch}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. OFFICIAL PW ONLYIAS VIDEOS */}
      <section className="border-t border-zinc-800 bg-zinc-950/40">
        <div ref={playerRef} className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
          <SectionHeader title="PW OnlyIAS Sessions & Strategy" />

          {activeVideo && (
            <div className="-mx-4 mb-6 overflow-hidden border-y border-zinc-800 bg-zinc-950 sm:mx-0 sm:rounded-2xl sm:border">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-800 bg-black px-4 py-2.5 font-mono-tech text-[11px]">
                <div className="flex min-w-0 items-center gap-2 text-zinc-300">
                  <Youtube className="h-4 w-4 shrink-0 text-white" />
                  <span className="truncate">
                    {activeVideo.channelName} · {activeVideo.tag}
                  </span>
                </div>
                <a
                  href={`https://www.youtube.com/watch?v=${activeVideo.youtubeVideoId}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center gap-1 text-zinc-400 hover:text-white"
                >
                  Open on YouTube <ArrowUpRight className="h-3 w-3" />
                </a>
              </div>

              <div className="grid lg:grid-cols-12">
                <div className="aspect-video w-full bg-black lg:col-span-8">
                  <SkeletonYouTubeEmbed
                    embedKey={activeVideo.id}
                    src={`https://www.youtube.com/embed/${activeVideo.youtubeVideoId}?rel=0&modestbranding=1${
                      shouldAutoplay ? '&autoplay=1' : ''
                    }`}
                    title={activeVideo.title}
                  />
                </div>

                <div className="flex flex-col justify-between border-t border-zinc-800 p-4 sm:p-6 lg:col-span-4 lg:border-t-0 lg:border-l">
                  <div>
                    <span className="inline-block rounded-full border border-[#5A4BDA]/40 bg-[#5A4BDA]/15 px-3 py-0.5 font-mono-tech text-[10px] font-semibold text-[#D2CCFF]">
                      {activeVideo.year} · {activeVideo.tag}
                    </span>
                    <h3 className="mt-3 font-display text-lg font-bold text-white sm:text-xl">
                      {activeVideo.title}
                    </h3>
                    <p className="mt-2.5 text-xs leading-relaxed text-zinc-400 sm:text-sm">
                      {activeVideo.description}
                    </p>
                  </div>

                  <div className="mt-5 border-t border-zinc-800/80 pt-3.5 font-mono-tech text-[11px] text-zinc-500">
                    Tap any video below to switch playback
                  </div>
                </div>
              </div>
            </div>
          )}

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {filteredVideos.map((video) => {
              const isSelected = video.id === activeVideo?.id;
              return (
                <button
                  key={video.id}
                  type="button"
                  onClick={() => handleSelectVideo(video.id)}
                  className={`group overflow-hidden rounded-2xl border text-left transition-all ${
                    isSelected
                      ? 'border-[#5A4BDA] bg-[#111318] shadow-[0_8px_24px_rgba(90,75,218,0.22)]'
                      : 'border-zinc-800/90 bg-[#111318] hover:border-[#5A4BDA]/50'
                  }`}
                >
                  <div className="relative aspect-video w-full overflow-hidden border-b border-zinc-800 bg-black">
                    <SkeletonImage
                      src={`https://i.ytimg.com/vi/${video.youtubeVideoId}/hqdefault.jpg`}
                      alt={video.title}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />
                    <div
                      className={`absolute right-2.5 bottom-2.5 flex h-8 w-8 items-center justify-center rounded-full shadow-lg ${
                        isSelected
                          ? 'bg-[#5A4BDA] text-white'
                          : 'bg-black/80 text-white group-hover:bg-[#5A4BDA]'
                      }`}
                    >
                      <Play className="ml-0.5 h-3.5 w-3.5 fill-current" />
                    </div>
                  </div>
                  <div className="p-3.5 sm:p-4">
                    <h4 className="line-clamp-2 font-display text-sm font-bold leading-snug text-white">
                      {video.title}
                    </h4>
                    <div className="mt-2 flex items-center justify-between font-mono-tech text-[11px] text-zinc-400">
                      <span className="truncate">{video.channelName}</span>
                      {isSelected && <span className="shrink-0 text-white">● PLAYING</span>}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. STUDENT STORIES */}
      <section className="border-t border-zinc-800 bg-zinc-950/60">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
          <SectionHeader title="Why Aspirants Trust PW OnlyIAS" />

          <AutoSlidingRow
            speed={34}
            scrollStep={440}
            trackClassName="gap-4 sm:gap-5 items-stretch"
            ariaLabel="Aspirant testimonials"
          >
            {filteredStories.map((story) => (
              <div
                key={story.id}
                className="flex w-[86vw] shrink-0 flex-col justify-between rounded-2xl border border-zinc-800 bg-black p-5 sm:w-[420px] sm:p-6 lg:w-[460px]"
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <span className="inline-block rounded-full border border-[#5A4BDA]/40 bg-[#5A4BDA]/15 px-3 py-0.5 font-mono-tech text-[11px] text-[#D2CCFF]">
                        {story.highlight}
                      </span>
                      <h3 className="mt-3 font-display text-lg font-bold text-white">
                        {story.studentName}
                      </h3>
                      <p className="font-mono-tech text-xs text-zinc-400">
                        {story.credential}
                      </p>
                    </div>
                    <Quote className="h-6 w-6 shrink-0 text-zinc-700" />
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-zinc-300">
                    {story.message}
                  </p>
                </div>

                <div className="mt-5 border-t border-zinc-900 pt-3 font-mono-tech text-[11px] text-zinc-500">
                  {story.batchUsed}
                </div>
              </div>
            ))}
          </AutoSlidingRow>

          <div className="mt-10 flex flex-col items-start justify-between gap-5 rounded-2xl border border-zinc-800 bg-black p-5 sm:mt-12 sm:flex-row sm:items-center sm:gap-6 sm:p-8">
            <div>
              <h3 className="font-display text-xl font-bold text-white sm:text-2xl">
                Ready to write your own LBSNAA story?
              </h3>
              <p className="mt-1 text-sm text-zinc-400">
                Start watching PW OnlyIAS lectures or book a free 1-on-1 counseling roadmap.
              </p>
            </div>
            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap">
              <Link
                to="/playlists"
                className="inline-flex min-h-[44px] w-full items-center justify-center rounded-full border border-[#5A4BDA]/40 bg-[#1B2124] px-6 py-3 text-sm font-semibold text-[#D2CCFF] hover:border-[#5A4BDA] hover:text-white sm:w-auto"
              >
                Explore Lectures
              </Link>
              <Link
                to="/start"
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-full bg-[#5A4BDA] px-6 py-3 text-sm font-semibold text-white shadow-[0_6px_20px_rgba(90,75,218,0.35)] hover:bg-[#4938C8] sm:w-auto"
              >
                Get Free Counseling
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

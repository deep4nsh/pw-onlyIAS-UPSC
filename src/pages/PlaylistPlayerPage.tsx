import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  FileText,
  Layers,
  ListVideo,
  Play,
  RefreshCw,
  User,
} from 'lucide-react';
import { UPSC_PLAYLISTS } from '../data/upscData';
import type { VideoItem } from '../types/upsc';
import {
  fetchPlaylistFromYouTubeAPI,
  parseChaptersFromDescription,
  parseTopicFromTitle,
} from '../utils/youtubeParser';
import { trackViewContent } from '../lib/metaPixel';
import { SkeletonYouTubeEmbed } from '../components/Skeleton';

const YT_API_KEY = import.meta.env.VITE_YOUTUBE_API_KEY as string | undefined;
const COMPLETED_STORAGE_KEY = 'pw_gate_completed_videos';

function getCleanSummary(description: string): string {
  return description
    .split(/\r?\n/)
    .filter((line) => !/^\s*\[?\d{1,2}:\d{2}/.test(line))
    .join(' ')
    .trim();
}

export function PlaylistPlayerPage() {
  const { playlistId } = useParams<{ playlistId?: string }>();
  const [searchParams, setSearchParams] = useSearchParams();
  const playerTopRef = useRef<HTMLDivElement | null>(null);

  const activePlaylist = useMemo(() => {
    return UPSC_PLAYLISTS.find((p) => p.id === playlistId) ?? UPSC_PLAYLISTS[0];
  }, [playlistId]);

  const [liveVideos, setLiveVideos] = useState<VideoItem[] | null>(null);
  const [syncing, setSyncing] = useState(false);
  const [shouldAutoplay, setShouldAutoplay] = useState(false);
  const [completedIds, setCompletedIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(COMPLETED_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as string[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    let cancelled = false;
    setLiveVideos(null);

    if (YT_API_KEY && activePlaylist.youtubePlaylistId) {
      setSyncing(true);
      fetchPlaylistFromYouTubeAPI(activePlaylist.youtubePlaylistId, YT_API_KEY).then(
        (items) => {
          if (cancelled) return;
          if (items && items.length > 0) {
            setLiveVideos(items);
          }
          setSyncing(false);
        }
      );
    }

    return () => {
      cancelled = true;
    };
  }, [activePlaylist.id, activePlaylist.youtubePlaylistId]);

  const videos = liveVideos ?? activePlaylist.videos;
  const videoParam = searchParams.get('video');
  const startParam = parseInt(searchParams.get('t') || '0', 10) || 0;

  const activeIndex = useMemo(() => {
    const idx = videos.findIndex((v) => v.id === videoParam);
    return idx >= 0 ? idx : 0;
  }, [videos, videoParam]);

  const activeVideo = videos[activeIndex] ?? videos[0];

  const parsedMeta = useMemo(
    () => parseTopicFromTitle(activeVideo?.title ?? ''),
    [activeVideo?.title]
  );

  const chapters = useMemo(
    () => parseChaptersFromDescription(activeVideo?.description ?? ''),
    [activeVideo?.description]
  );

  const activeChapter = useMemo(() => {
    if (!chapters.length) return null;
    let current = chapters[0];
    for (const ch of chapters) {
      if (startParam >= ch.seconds) current = ch;
    }
    return current;
  }, [chapters, startParam]);

  const cleanSummary = useMemo(
    () => getCleanSummary(activeVideo?.description ?? ''),
    [activeVideo?.description]
  );

  useEffect(() => {
    if (!activeVideo) return;
    trackViewContent({
      content_name: activeVideo.title,
      content_category: activePlaylist.category,
      content_ids: [activeVideo.youtubeVideoId],
    });
  }, [activeVideo, activePlaylist.category]);

  const selectVideo = (videoId: string, startSeconds = 0) => {
    setShouldAutoplay(true);
    const next = new URLSearchParams(searchParams);
    next.set('video', videoId);
    if (startSeconds > 0) {
      next.set('t', String(startSeconds));
    } else {
      next.delete('t');
    }
    setSearchParams(next);
    playerTopRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const toggleCompleted = (videoId: string) => {
    setCompletedIds((prev) => {
      const next = prev.includes(videoId)
        ? prev.filter((id) => id !== videoId)
        : [...prev, videoId];
      try {
        localStorage.setItem(COMPLETED_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore storage errors
      }
      return next;
    });
  };

  const prevVideo = activeIndex > 0 ? videos[activeIndex - 1] : null;
  const nextVideo = activeIndex < videos.length - 1 ? videos[activeIndex + 1] : null;
  const completedCount = videos.filter((v) => completedIds.includes(v.id)).length;

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-black text-white">
      {/* Top Breadcrumb + Playlist Switcher Strip */}
      <div className="overflow-hidden border-b border-zinc-800 bg-zinc-950/80">
        <div className="mx-auto max-w-7xl px-4 py-3 sm:px-6 sm:py-4 lg:px-8">
          <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2 sm:mb-3">
            <Link
              to="/"
              className="inline-flex min-h-[32px] items-center gap-1.5 font-mono-tech text-xs text-zinc-400 hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to All Playlists &amp; Chapters
            </Link>
            <div className="flex items-center gap-3 font-mono-tech text-[11px] text-zinc-400">
              <span>
                PROGRESS: {completedCount}/{videos.length} COMPLETED
              </span>
              {syncing && (
                <span className="inline-flex items-center gap-1.5 text-zinc-300">
                  <RefreshCw className="h-3 w-3 animate-spin" />
                  Syncing…
                </span>
              )}
            </div>
          </div>

          <div className="flex w-full gap-2 overflow-x-auto pb-1 no-scrollbar">
            {UPSC_PLAYLISTS.map((pl) => {
              const isSelected = pl.id === activePlaylist.id;
              return (
                <Link
                  key={pl.id}
                  to={`/playlists/${pl.id}`}
                  className={`shrink-0 rounded-full border px-4 py-2 text-xs font-medium transition-all ${
                    isSelected
                      ? 'border-[#5A4BDA] bg-[#5A4BDA] text-white shadow-[0_4px_14px_rgba(90,75,218,0.3)]'
                      : 'border-zinc-800 bg-[#1B2124]/60 text-zinc-400 hover:border-[#5A4BDA]/50 hover:text-[#D2CCFF]'
                  }`}
                >
                  <span className="mr-1.5 font-mono-tech font-bold">[{pl.category}]</span>
                  {pl.subject}
                </Link>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main Player + Playlist Sidebar */}
      <div ref={playerTopRef} className="mx-auto max-w-7xl px-0 pt-0 pb-8 sm:px-6 sm:py-8 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-12 lg:gap-8">
          {/* LEFT: YouTube Video Player + Parsed Chapters */}
          <div className="min-w-0 lg:col-span-8">
            <div className="overflow-hidden border-y border-zinc-800 bg-zinc-950 shadow-2xl sm:rounded-2xl sm:border">
              {/* Now Playing Banner */}
              {activeVideo && (
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-800 bg-black px-3 py-2 font-mono-tech text-[11px] sm:px-4 sm:py-2.5">
                  <div className="flex min-w-0 items-center gap-2 text-zinc-300">
                    <span className="h-2 w-2 shrink-0 rounded-full bg-[#5A4BDA]" />
                    <span className="truncate">
                      LECTURE {activeIndex + 1} OF {videos.length}
                      {activeChapter ? ` · CHAPTER: ${activeChapter.title}` : ''}
                    </span>
                  </div>
                  {startParam > 0 && (
                    <span className="shrink-0 rounded bg-zinc-900 px-2 py-0.5 text-zinc-300">
                      Started at {activeChapter?.timeLabel ?? `${startParam}s`}
                    </span>
                  )}
                </div>
              )}

              <div className="aspect-video w-full bg-black">
                {activeVideo ? (
                  <SkeletonYouTubeEmbed
                    embedKey={`${activeVideo.youtubeVideoId}-${startParam}-${shouldAutoplay}`}
                    src={`https://www.youtube.com/embed/${activeVideo.youtubeVideoId}?start=${startParam}&autoplay=${
                      shouldAutoplay ? 1 : 0
                    }&rel=0&modestbranding=1`}
                    title={activeVideo.title}
                  />
                ) : (
                  <div className="skeleton-shimmer h-full w-full" />
                )}
              </div>

              {/* Prev / Next + Mark Complete Bar */}
              {activeVideo && (
                <div className="flex flex-col gap-2.5 border-t border-zinc-800 bg-black/80 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-3">
                  <div className="grid grid-cols-2 gap-2 sm:flex sm:items-center">
                    <button
                      type="button"
                      disabled={!prevVideo}
                      onClick={() => prevVideo && selectVideo(prevVideo.id, 0)}
                      className="inline-flex min-h-[40px] items-center justify-center gap-1 rounded-full border border-zinc-800 bg-[#1B2124]/60 px-4 py-1.5 text-xs font-medium text-zinc-300 transition-colors hover:border-[#5A4BDA] hover:text-[#D2CCFF] disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      <ChevronLeft className="h-3.5 w-3.5" />
                      Previous
                    </button>
                    <button
                      type="button"
                      disabled={!nextVideo}
                      onClick={() => nextVideo && selectVideo(nextVideo.id, 0)}
                      className="inline-flex min-h-[40px] items-center justify-center gap-1 rounded-full border border-zinc-800 bg-[#1B2124]/60 px-4 py-1.5 text-xs font-medium text-zinc-300 transition-colors hover:border-[#5A4BDA] hover:text-[#D2CCFF] disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      Next Lecture
                      <ChevronRight className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => toggleCompleted(activeVideo.id)}
                    className={`inline-flex min-h-[40px] w-full items-center justify-center gap-1.5 rounded-full border px-4 py-1.5 text-xs font-semibold transition-all sm:w-auto ${
                      completedIds.includes(activeVideo.id)
                        ? 'border-[#5A4BDA] bg-[#5A4BDA] text-white shadow-[0_4px_14px_rgba(90,75,218,0.3)]'
                        : 'border-[#5A4BDA]/40 bg-[#1B2124] text-[#D2CCFF] hover:border-[#5A4BDA] hover:text-white'
                    }`}
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    {completedIds.includes(activeVideo.id)
                      ? 'Completed'
                      : 'Mark Lecture Complete'}
                  </button>
                </div>
              )}

              {/* Active Video Info & Chapters */}
              {activeVideo && (
                <div className="border-t border-zinc-800 p-4 sm:p-6">
                  <div className="flex flex-wrap items-center gap-2 font-mono-tech text-xs">
                    <span className="rounded-full bg-[#5A4BDA] px-2.5 py-0.5 font-bold text-white">
                      {activePlaylist.category}
                    </span>
                    {parsedMeta.lectureCode && (
                      <span className="rounded border border-zinc-700 px-2 py-0.5 text-zinc-300">
                        {parsedMeta.lectureCode}
                      </span>
                    )}
                    <span className="text-zinc-400">{activePlaylist.channelName}</span>
                  </div>

                  <h1 className="mt-3 font-display text-lg font-bold leading-snug text-white sm:text-2xl">
                    {activeVideo.title}
                  </h1>

                  <div className="mt-3 flex flex-wrap items-center gap-5 text-xs text-zinc-400">
                    <span className="flex items-center gap-1.5">
                      <User className="h-3.5 w-3.5" />
                      {activeVideo.instructor}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5" />
                      {activeVideo.duration}
                    </span>
                    <span>{activeVideo.views}</span>
                  </div>

                  {cleanSummary && (
                    <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-zinc-800/80 bg-black/50 p-3.5 text-xs leading-relaxed text-zinc-300">
                      <FileText className="mt-0.5 h-4 w-4 shrink-0 text-zinc-500" />
                      <p>{cleanSummary}</p>
                    </div>
                  )}

                  {/* Extracted Chapters */}
                  <div className="mt-5 rounded-xl border border-zinc-800 bg-black p-4">
                    <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2 font-mono-tech text-xs font-semibold text-white uppercase">
                        <Layers className="h-4 w-4" />
                        Chapters in This Lecture ({chapters.length})
                      </div>
                      <span className="font-mono-tech text-[11px] text-zinc-500">
                        Tap any chapter to jump to that timestamp
                      </span>
                    </div>

                    {chapters.length > 0 ? (
                      <div className="grid gap-2 sm:grid-cols-2">
                        {chapters.map((ch) => {
                          const isCurrent = activeChapter?.timeLabel === ch.timeLabel;
                          return (
                            <button
                              key={`${ch.timeLabel}-${ch.title}`}
                              type="button"
                              onClick={() => selectVideo(activeVideo.id, ch.seconds)}
                              className={`flex w-full min-w-0 items-center gap-3 rounded-xl border px-3 py-2.5 text-left text-xs transition-all ${
                                isCurrent
                                  ? 'border-[#5A4BDA] bg-[#5A4BDA]/15 text-white'
                                  : 'border-zinc-800/80 bg-[#111318] text-zinc-300 hover:border-[#5A4BDA]/50 hover:text-white'
                              }`}
                            >
                              <span className="shrink-0 rounded bg-zinc-800 px-1.5 py-0.5 font-mono-tech text-[11px] text-white">
                                {ch.timeLabel}
                              </span>
                              <span className="min-w-0 flex-1 line-clamp-2">{ch.title}</span>
                            </button>
                          );
                        })}
                      </div>
                    ) : (
                      <p className="text-xs text-zinc-500">
                        No timestamps found in this video description.
                      </p>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* RIGHT: Playlist Video Queue + Lead CTA */}
          <aside className="min-w-0 px-4 sm:px-0 lg:col-span-4">
            <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-4 sm:p-5 lg:sticky lg:top-20">
              <div className="mb-4 flex items-center justify-between border-b border-zinc-800 pb-3">
                <div className="flex items-center gap-2">
                  <ListVideo className="h-4 w-4 text-white" />
                  <h2 className="font-display text-base font-bold text-white">
                    Playlist Videos ({videos.length})
                  </h2>
                </div>
                <span className="font-mono-tech text-[11px] text-zinc-400">
                  {activePlaylist.totalHours}
                </span>
              </div>

              <div className="max-h-[380px] space-y-2.5 overflow-y-auto pr-1 sm:max-h-[520px]">
                {videos.map((video, index) => {
                  const isActive = video.id === activeVideo?.id;
                  const isDone = completedIds.includes(video.id);
                  const meta = parseTopicFromTitle(video.title);
                  const chCount = parseChaptersFromDescription(video.description).length;

                  return (
                    <button
                      key={video.id}
                      type="button"
                      onClick={() => selectVideo(video.id, 0)}
                      className={`flex w-full items-start gap-3 rounded-xl border p-3 text-left transition-all ${
                        isActive
                          ? 'border-[#5A4BDA] bg-[#5A4BDA]/15'
                          : 'border-zinc-800/80 bg-black hover:border-[#5A4BDA]/50'
                      }`}
                    >
                      <div
                        className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg font-mono-tech text-xs font-bold ${
                          isActive
                            ? 'bg-[#5A4BDA] text-white'
                            : isDone
                            ? 'border border-[#5A4BDA]/50 bg-[#5A4BDA]/20 text-[#D2CCFF]'
                            : 'bg-zinc-900 text-zinc-400'
                        }`}
                      >
                        {isActive ? (
                          <Play className="h-3.5 w-3.5 fill-white" />
                        ) : isDone ? (
                          <CheckCircle2 className="h-3.5 w-3.5" />
                        ) : (
                          index + 1
                        )}
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="line-clamp-2 text-sm font-medium text-white">
                          {meta.topic}
                        </div>
                        <div className="mt-1.5 flex items-center gap-2 font-mono-tech text-[11px] text-zinc-500">
                          <span>{video.duration}</span>
                          <span>•</span>
                          <span>{chCount} chapters</span>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="mt-6 rounded-xl border border-zinc-800 bg-black p-4">
                <div className="font-mono-tech text-[11px] text-zinc-400 uppercase">
                  PW ONLYIAS MENTORSHIP
                </div>
                <p className="mt-1 text-sm font-semibold text-white">
                  Need a Sankalp, Prahar, or Titan batch roadmap?
                </p>
                <Link
                  to="/start"
                  className="mt-3 inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-[#5A4BDA] px-4 py-2.5 text-xs font-semibold text-white shadow-[0_4px_16px_rgba(90,75,218,0.3)] hover:bg-[#4938C8]"
                >
                  Get Free UPSC Roadmap
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}

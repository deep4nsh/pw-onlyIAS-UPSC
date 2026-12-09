import type { ParsedChapter, ParsedTitleMeta, VideoItem } from '../types/upsc';

/**
 * Converts a timestamp string like "12:34" or "1:05:20" into total seconds.
 */
export function timestampToSeconds(ts: string): number {
  const parts = ts.split(':').map((n) => parseInt(n, 10));
  if (parts.some((n) => Number.isNaN(n))) return 0;
  if (parts.length === 3) {
    return parts[0] * 3600 + parts[1] * 60 + parts[2];
  }
  if (parts.length === 2) {
    return parts[0] * 60 + parts[1];
  }
  return 0;
}

/**
 * Extracts structured chapters from a YouTube video description.
 * Supports formats like:
 * - "00:00 Introduction"
 * - "12:45 - Array Memory Layout"
 * - "[01:10:05] Practice PYQs"
 */
export function parseChaptersFromDescription(description: string): ParsedChapter[] {
  const lines = description.split(/\r?\n/);
  const chapters: ParsedChapter[] = [];
  const regex = /^\s*\[?(\d{1,2}:\d{2}(?::\d{2})?)\]?\s*[-–—:|]?\s*(.+)$/;

  for (const line of lines) {
    const match = line.match(regex);
    if (!match) continue;
    const timeLabel = match[1].trim();
    const title = match[2].trim();
    if (!title || title.length < 2) continue;

    chapters.push({
      timeLabel,
      seconds: timestampToSeconds(timeLabel),
      title,
    });
  }

  return chapters;
}

/**
 * Parses GATE Wallah style YouTube video titles into structured metadata.
 * Example: "Data Structures & Programming 01 : Array | GATE 2026 One Shot Series"
 */
export function parseTopicFromTitle(title: string): ParsedTitleMeta {
  const [leftPart, rightPart] = title.split('|').map((s) => s.trim());
  const colonSplit = (leftPart || title).split(':').map((s) => s.trim());

  if (colonSplit.length >= 2) {
    const prefix = colonSplit[0];
    const topic = colonSplit.slice(1).join(': ').trim();
    const numMatch = prefix.match(/(\d+|L-?\d+)$/i);
    const lectureCode = numMatch ? `L-${numMatch[1].replace(/^L-?/i, '').padStart(2, '0')}` : undefined;
    const subject = numMatch ? prefix.slice(0, numMatch.index).trim() : prefix;

    return {
      lectureCode,
      subject: subject || undefined,
      topic: topic || title,
      series: rightPart || undefined,
    };
  }

  return {
    topic: leftPart || title,
    series: rightPart || undefined,
  };
}

/**
 * Optional live YouTube Data API v3 sync for a playlist ID when VITE_YOUTUBE_API_KEY is set.
 * Falls back gracefully if no key or network error occurs.
 */
export async function fetchPlaylistFromYouTubeAPI(
  youtubePlaylistId: string,
  apiKey: string
): Promise<VideoItem[] | null> {
  if (!apiKey || !youtubePlaylistId) return null;

  try {
    const listUrl = `https://www.googleapis.com/youtube/v3/playlistItems?part=snippet,contentDetails&maxResults=25&playlistId=${encodeURIComponent(
      youtubePlaylistId
    )}&key=${encodeURIComponent(apiKey)}`;

    const res = await fetch(listUrl);
    if (!res.ok) return null;
    const data = await res.json();
    const items = data?.items ?? [];

    return items
      .filter((item: any) => item?.snippet?.resourceId?.videoId)
      .map((item: any, idx: number) => ({
        id: `yt-${item.snippet.resourceId.videoId}-${idx}`,
        youtubeVideoId: item.snippet.resourceId.videoId,
        title: item.snippet.title || 'GATE Wallah Lecture',
        description: item.snippet.description || '',
        duration: 'Live YT',
        instructor: item.snippet.videoOwnerChannelTitle || 'GATE Wallah Faculty',
        views: 'YouTube',
        publishedAt: item.snippet.publishedAt?.slice(0, 10) || '2026',
      }));
  } catch {
    return null;
  }
}

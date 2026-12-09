export type UpscCategory =
  | 'ALL'
  | 'POLITY'
  | 'ECONOMY'
  | 'HISTORY'
  | 'GEOGRAPHY'
  | 'ENVIRONMENT'
  | 'SCITECH'
  | 'CSAT'
  | 'CURRENT'
  | 'ETHICS'
  | 'ESSAY'
  | 'OPTIONAL';

export type UpscMedium = 'Hinglish' | 'English' | 'Hindi' | 'Optional + GS';

export interface ParsedChapter {
  timeLabel: string;
  seconds: number;
  title: string;
}

export interface ParsedTitleMeta {
  lectureCode?: string;
  subject?: string;
  topic: string;
  series?: string;
}

export interface VideoItem {
  id: string;
  youtubeVideoId: string;
  title: string;
  description: string;
  duration: string;
  instructor: string;
  views: string;
  publishedAt: string;
  chapters?: ParsedChapter[];
}

export interface Playlist {
  id: string;
  youtubePlaylistId: string;
  category: Exclude<UpscCategory, 'ALL'>;
  subject: string;
  title: string;
  tagline: string;
  channelName: string;
  instructor: string;
  totalHours: string;
  level: 'Foundation' | 'Daily Analysis' | 'PYQ Series' | 'Maha Revision';
  videos: VideoItem[];
}

export interface UpscRanker {
  id: string;
  name: string;
  rank: number;
  batch: string;
  medium: string;
  year: string;
  photoUrl?: string;
}

export interface CelebrationSlide {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  accentFrom: string;
  accentTo: string;
  imageUrl?: string;
}

export interface AppreciationStory {
  id: string;
  studentName: string;
  credential: string;
  category: Exclude<UpscCategory, 'ALL'>;
  batchUsed: string;
  message: string;
  highlight: string;
}

export interface OfficialResultVideo {
  id: string;
  youtubeVideoId: string;
  title: string;
  category: UpscCategory;
  year: '2026' | '2025' | '2024';
  tag: 'Editorial' | 'Current Affairs' | 'Strategy' | 'Subject Class';
  channelName: string;
  description: string;
}

export interface FacultyMember {
  id: string;
  name: string;
  badge: string;
  photoUrl?: string;
  credentials: string[];
}

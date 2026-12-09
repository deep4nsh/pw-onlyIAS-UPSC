import type {
  AppreciationStory,
  CelebrationSlide,
  FacultyMember,
  OfficialResultVideo,
  Playlist,
  UpscRanker,
} from '../types/upsc';

export const UPSC_PLAYLISTS: Playlist[] = [
  {
    id: 'upsc-editorial-discussion',
    youtubePlaylistId: 'UCh4f3NyOzqGwZfwTSX78QfQ',
    category: 'CURRENT',
    subject: 'Daily Editorial Discussion',
    title: 'PW OnlyIAS Editorial Discussion | December 2026 Current Affairs',
    tagline: 'Daily The Hindu & Indian Express editorial breakdowns for GS Mains & Prelims.',
    channelName: 'PW OnlyIAS',
    instructor: 'Sumit Rewri Sir',
    totalHours: '1.0 hrs',
    level: 'Daily Analysis',
    videos: [
      {
        id: 'ed-01',
        youtubeVideoId: 'etYQJcQpAKg',
        title: '9 December, 2026 | Editorial Discussion | Evening Courts, Indian Cities, Peace 20 Plan',
        duration: '27:40',
        instructor: 'Sumit Rewri Sir',
        views: '1.3K views',
        publishedAt: '2026-12-09',
        description: `Daily Editorial Discussion for UPSC CSE Prelims & Mains by PW OnlyIAS.
00:00 Key Headlines & Prelims Context
07:15 Evening Courts & Judicial Pendency (GS-2)
16:40 Urban Governance & Indian Cities (GS-1/GS-3)
22:30 India's Peace 20 Plan & International Relations`,
      },
      {
        id: 'ed-02',
        youtubeVideoId: 'UkP4iRcELRc',
        title: '8 December, 2026 | Editorial Discussion | Child Justice, Swachh Survekshan',
        duration: '30:05',
        instructor: 'Sumit Rewri Sir',
        views: '17.8K views',
        publishedAt: '2026-12-08',
        description: `Comprehensive editorial analysis covering GS-2 Governance and GS-3 Social Justice.
00:00 Child Justice Framework & Juvenile Issues
11:20 Odisha Hooch Tragedy & Regulatory Lessons
21:00 Swachh Survekshan & Urban Waste Management`,
      },
    ],
  },
  {
    id: 'upsc-the-hindu-analysis',
    youtubePlaylistId: 'UCAidhU356a0ej2MtFEylvBA',
    category: 'CURRENT',
    subject: 'The Hindu Newspaper Analysis',
    title: 'The Hindu Daily News Analysis | Rishav Sharma Sir | December 2026',
    tagline: 'Structured daily newspaper analysis mapped to UPSC GS Papers I, II, III & IV.',
    channelName: 'OnlyIAS Extended',
    instructor: 'Rishav Sharma Sir',
    totalHours: '1.0 hrs',
    level: 'Daily Analysis',
    videos: [
      {
        id: 'th-01',
        youtubeVideoId: '4cWlmYDICfs',
        title: 'The Hindu News Paper Analysis | 9th December 2026 | Rishav Sharma Sir',
        duration: '24:36',
        instructor: 'Rishav Sharma Sir',
        views: '4.4K views',
        publishedAt: '2026-12-09',
        description: `Daily The Hindu Newspaper Analysis for UPSC CSE 2027/2028 by Rishav Sharma Sir.
00:00 Front Page & National Policy Briefs
08:45 Economy & Governance News Mapping
17:20 Prelims Fact-Check & Practice Question`,
      },
      {
        id: 'th-02',
        youtubeVideoId: 'fYwfyIpfCjA',
        title: 'The Hindu News Paper Analysis | 8th December 2026 | Rishav Sharma Sir',
        duration: '21:17',
        instructor: 'Rishav Sharma Sir',
        views: '10.2K views',
        publishedAt: '2026-12-08',
        description: `Daily The Hindu Newspaper Analysis with Mains answer-writing pointers.
00:00 Key Policy & Constitutional Updates
09:30 Environment & Science Highlights
16:40 Mains Answer Practice Prompt`,
      },
    ],
  },
  {
    id: 'upsc-weekly-current-affairs',
    youtubePlaylistId: 'UC9fQuR3XRALjaIZtKGSNJcQ',
    category: 'CURRENT',
    subject: 'Weekly Current Affairs (English)',
    title: 'Weekly Current Affairs | PW OnlyIAS English | Nikhil Sir',
    tagline: 'Complete weekly consolidation of PIB, The Hindu, Indian Express & Economic issues.',
    channelName: 'PW OnlyIAS English',
    instructor: 'Nikhil Sir',
    totalHours: '3.5 hrs',
    level: 'Maha Revision',
    videos: [
      {
        id: 'wc-01',
        youtubeVideoId: 'EupN23cOX6A',
        title: '28th Nov - 4th Dec 2026 : Weekly Current Affairs by Nikhil Sir',
        duration: '3:27:30',
        instructor: 'Nikhil Sir',
        views: '24.9K views',
        publishedAt: '2026-12-05',
        description: `Complete Weekly Current Affairs Marathon for UPSC CSE English Medium.
00:00 Polity & Governance Weekly Digest
54:20 Economy, RBI & Fiscal Policy Updates
01:48:10 International Relations & Summits
02:42:00 Environment, Species & Science News`,
      },
    ],
  },
  {
    id: 'upsc-indian-geography',
    youtubePlaylistId: 'UCmrP-DYdZuThp8AO9lnnwNw',
    category: 'GEOGRAPHY',
    subject: 'Indian Geography',
    title: 'Complete Indian Geography | Population & Resources | UPSC Free Series',
    tagline: 'Concept-first Indian Geography with NCERT integration and Prelims mapping.',
    channelName: 'OnlyIAS हिंदी माध्यम',
    instructor: 'PW OnlyIAS Geography Team',
    totalHours: '1.5 hrs',
    level: 'Foundation',
    videos: [
      {
        id: 'geo-01',
        youtubeVideoId: '8nHK-HZDj00',
        title: 'Complete Indian Geography - India: Population Geography | UPSC Free Series',
        duration: '1:32:36',
        instructor: 'PW OnlyIAS Geography Team',
        views: '7.2K views',
        publishedAt: '2026-12-09',
        description: `Indian Population Geography for UPSC CSE Prelims & Mains.
00:00 Demographic Transition & Census Trends
28:15 Population Density & Regional Distribution
58:40 Migration Patterns & Urbanization Issues`,
      },
    ],
  },
  {
    id: 'upsc-polity-pyq',
    youtubePlaylistId: 'UCmrP-DYdZuThp8AO9lnnwNw-polity',
    category: 'POLITY',
    subject: 'Indian Polity',
    title: 'Indian Polity PYQ Mastery | How UPSC Frames Polity Questions | Adarsh Sir',
    tagline: 'Decode UPSC Prelims & Mains Polity traps using Previous Year Questions.',
    channelName: 'OnlyIAS हिंदी माध्यम',
    instructor: 'Adarsh Sir',
    totalHours: '1.0 hrs',
    level: 'PYQ Series',
    videos: [
      {
        id: 'pol-01',
        youtubeVideoId: 'Am3xU-srCn0',
        title: 'UPSC कैसे पूछता है Polity से सवाल? PYQs से समझो पूरा Game! | Adarsh Sir',
        duration: '52:10',
        instructor: 'Adarsh Sir',
        views: '5.5K views',
        publishedAt: '2026-12-08',
        description: `Polity PYQ Decoding Session by Adarsh Sir for UPSC CSE.
00:00 Trend Analysis of UPSC Polity Questions
15:30 Constitutional Articles & Elimination Traps
34:20 Parliament, Executive & Judiciary PYQs`,
      },
    ],
  },
];

export const UPSC_RANKERS_SORTED: UpscRanker[] = [
  { id: 'upsc-r1', name: 'Aarav Mishra (Mock)', rank: 4, batch: 'Sankalp + IGP', medium: 'English', year: '2025' },
  { id: 'upsc-r2', name: 'Ananya Verma (Mock)', rank: 11, batch: 'Prahar Batch', medium: 'Hinglish', year: '2025' },
  { id: 'upsc-r3', name: 'Rohan Deshmukh (Mock)', rank: 19, batch: 'Titan English', medium: 'English', year: '2025' },
  { id: 'upsc-r4', name: 'Sneha Nair (Mock)', rank: 27, batch: 'Sankalp Foundation', medium: 'English', year: '2025' },
  { id: 'upsc-r5', name: 'Siddharth Tiwari (Mock)', rank: 38, batch: 'Sankalp Hindi', medium: 'Hindi', year: '2025' },
  { id: 'upsc-r6', name: 'Meera Kulkarni (Mock)', rank: 45, batch: 'Prahar + Test Series', medium: 'Hinglish', year: '2025' },
  { id: 'upsc-r7', name: 'Kabir Sharma (Mock)', rank: 63, batch: 'Titan + IGP', medium: 'English', year: '2025' },
  { id: 'upsc-r8', name: 'Divya Chauhan (Mock)', rank: 89, batch: 'Sankalp Batch', medium: 'Hindi', year: '2025' },
];

export const UPSC_CELEBRATION_SLIDES: CelebrationSlide[] = [
  {
    id: 'upsc-cel-1',
    badge: 'MOCK CELEBRATION ASSET · REPLACE WITH REAL PHOTO',
    title: 'PW OnlyIAS UPSC Toppers Felicitation Ceremony',
    subtitle: 'Celebrating All India Rankers from Sankalp, Prahar, Titan & Interview Guidance Programme (IGP).',
    accentFrom: 'from-[#5A4BDA]/35',
    accentTo: 'to-[#1B2124]',
  },
  {
    id: 'upsc-cel-2',
    badge: 'MOCK TOPPER STAGE · REPLACE WITH REAL PHOTO',
    title: 'LBSNAA & Central Services Bound Rankers',
    subtitle: 'Mock visual placeholder — add your official PW OnlyIAS result celebration photos in public/assets/celeb/.',
    accentFrom: 'from-[#FBDE47]/20',
    accentTo: 'to-[#111318]',
  },
  {
    id: 'upsc-cel-3',
    badge: 'MOCK MENTORS & RANKERS · REPLACE WITH REAL PHOTO',
    title: '1-on-1 Mentorship & Mains Answer Evaluation Impact',
    subtitle: 'Consistent Prelims, Mains & Interview conversions across English, Hinglish, and Hindi mediums.',
    accentFrom: 'from-[#D2CCFF]/20',
    accentTo: 'to-[#111318]',
  },
];

export const UPSC_STORIES: AppreciationStory[] = [
  {
    id: 'upsc-st-1',
    studentName: 'Aarav Mishra (Sample)',
    credential: 'AIR 4 · UPSC CSE · English Medium',
    category: 'POLITY',
    batchUsed: 'Sankalp Foundation + Interview Guidance Programme',
    message:
      'Daily answer evaluation and Udaan Prelims revision booklets kept my preparation structured from day one without drowning in scattered sources.',
    highlight: 'Top-5 AIR · 1st Attempt',
  },
  {
    id: 'upsc-st-2',
    studentName: 'Ananya Verma (Sample)',
    credential: 'AIR 11 · UPSC CSE · Hinglish',
    category: 'CURRENT',
    batchUsed: 'Prahar Integrated Batch + Current Wallah',
    message:
      'Linking daily The Hindu editorials directly to GS-2 and GS-3 Mains frameworks transformed how I wrote 10-marker and 15-marker answers.',
    highlight: 'GS Mains Score Boost',
  },
  {
    id: 'upsc-st-3',
    studentName: 'Rohan Deshmukh (Sample)',
    credential: 'AIR 19 · UPSC CSE · Working Professional',
    category: 'ECONOMY',
    batchUsed: 'Titan English Batch + Prelims Test Series',
    message:
      'Recorded backup lectures, crisp PDF class notes, and weekend mock tests let me stay consistent alongside a full-time job.',
    highlight: 'Cracked While Working',
  },
  {
    id: 'upsc-st-4',
    studentName: 'Siddharth Tiwari (Sample)',
    credential: 'AIR 38 · UPSC CSE · Hindi Medium',
    category: 'GEOGRAPHY',
    batchUsed: 'Sankalp Hindi Medium + Prahar Booklets',
    message:
      'High-quality Hindi medium content, NCERT foundation, and dedicated mentor calls bridged every gap in my Mains strategy.',
    highlight: 'Hindi Medium Topper',
  },
];

export const UPSC_OFFICIAL_VIDEOS: OfficialResultVideo[] = [
  {
    id: 'upsc-vid-1',
    youtubeVideoId: 'EupN23cOX6A',
    title: '28th Nov - 4th Dec 2026 : Weekly Current Affairs by Nikhil Sir',
    category: 'CURRENT',
    year: '2026',
    tag: 'Current Affairs',
    channelName: 'PW OnlyIAS English',
    description: 'Comprehensive weekly current affairs marathon for UPSC CSE 2027/2028 aspirants.',
  },
  {
    id: 'upsc-vid-2',
    youtubeVideoId: 'etYQJcQpAKg',
    title: '9 December, 2026 | Editorial Discussion | Evening Courts & Urban Cities',
    category: 'CURRENT',
    year: '2026',
    tag: 'Editorial',
    channelName: 'PW OnlyIAS',
    description: 'Daily editorial breakdown mapped to GS-1, GS-2, and GS-3 UPSC Mains syllabus.',
  },
  {
    id: 'upsc-vid-3',
    youtubeVideoId: 'Am3xU-srCn0',
    title: 'UPSC कैसे पूछता है Polity से सवाल? PYQs से समझो पूरा Game! | Adarsh Sir',
    category: 'POLITY',
    year: '2026',
    tag: 'Subject Class',
    channelName: 'OnlyIAS हिंदी माध्यम',
    description: 'Decode UPSC Polity PYQ patterns and statement-elimination techniques.',
  },
  {
    id: 'upsc-vid-4',
    youtubeVideoId: '8nHK-HZDj00',
    title: 'Complete Indian Geography - India: Population Geography | UPSC Free Series',
    category: 'GEOGRAPHY',
    year: '2026',
    tag: 'Subject Class',
    channelName: 'OnlyIAS हिंदी माध्यम',
    description: 'Complete NCERT-aligned Indian Population Geography lecture for Prelims & Mains.',
  },
];

export const UPSC_FACULTY: FacultyMember[] = [
  {
    id: 'fac-sumit',
    name: 'Sumit Rewri Sir',
    badge: 'EDITORIAL & GS MENTOR',
    credentials: [
      'Renowned UPSC CSE Editorial & Current Affairs educator',
      'Mentored lakhs of UPSC aspirants across Prelims & Mains',
      'Known for linking daily news directly to GS Mains answers',
    ],
  },
  {
    id: 'fac-nikhil',
    name: 'Nikhil Sir',
    badge: 'ENGLISH MEDIUM FACULTY',
    credentials: [
      'Weekly Current Affairs & GS mentor on PW OnlyIAS English',
      'Specializes in Economy, Polity & International Relations synthesis',
      'Structured Prelims + Mains issue-based coverage',
    ],
  },
  {
    id: 'fac-rishav',
    name: 'Rishav Sharma Sir',
    badge: 'THE HINDU ANALYST',
    credentials: [
      'Daily The Hindu Newspaper Analysis educator on OnlyIAS Extended',
      'Focuses on Prelims fact-checks & Mains answer pointers',
      'Consistent daily current affairs guidance',
    ],
  },
  {
    id: 'fac-adarsh',
    name: 'Adarsh Sir',
    badge: 'POLITY & PYQ SPECIALIST',
    credentials: [
      'Indian Polity & Constitutional Governance mentor',
      'Expert in decoding UPSC Prelims & Mains PYQ traps',
      'Guides Hindi & Hinglish medium aspirants',
    ],
  },
  {
    id: 'fac-jj',
    name: 'JJ Sir',
    badge: 'HINDI MEDIUM MENTOR',
    credentials: [
      'Daily The Hindu Analysis in Hindi on OnlyIAS हिंदी माध्यम',
      'Simplifies complex editorial & policy topics for Hindi medium',
      'Focused on Mains answer enrichment & current examples',
    ],
  },
];

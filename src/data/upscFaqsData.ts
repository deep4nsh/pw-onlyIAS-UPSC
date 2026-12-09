export type FaqCategory =
  | 'All'
  | 'Batches & Plans'
  | 'Study Material'
  | 'Mains & Answer Writing'
  | 'Exam & Eligibility'
  | 'App & Access';

export interface GateFaqItem {
  id: string;
  category: Exclude<FaqCategory, 'All'>;
  question: string;
  answer: string;
  links?: { label: string; href: string; external?: boolean }[];
}

export const FAQ_CATEGORIES: FaqCategory[] = [
  'All',
  'Batches & Plans',
  'Study Material',
  'Mains & Answer Writing',
  'Exam & Eligibility',
  'App & Access',
];

export const UPSC_FAQS: GateFaqItem[] = [
  {
    id: 'faq-sankalp-prahar-titan',
    category: 'Batches & Plans',
    question: 'What is the difference between Sankalp, Prahar, and Titan batches?',
    answer:
      'Sankalp is a comprehensive 2-year foundation batch built for college students and early-stage aspirants targeting UPSC CSE 2028/2029. Prahar is an intensive 1-year batch designed for aspirants aiming at the upcoming attempt with fast-paced Prelims + Mains coverage. Titan is our dedicated English-medium foundation program covering complete GS, CSAT, and current affairs.',
    links: [{ label: 'Book Batch Counseling', href: '/start' }],
  },
  {
    id: 'faq-udaan-prahar-books',
    category: 'Study Material',
    question: 'What are Udaan, Prahar, and Current Wallah?',
    answer:
      'Udaan is PW OnlyIAS’s crisp Prelims quick-revision booklet series covering static + current topics. Prahar is the Mains-focused revision compendium with structured GS pointers, data, and diagrams. Current Wallah is our monthly current affairs magazine integrating PIB, The Hindu, and Indian Express.',
  },
  {
    id: 'faq-mains-evaluation',
    category: 'Mains & Answer Writing',
    question: 'Does PW OnlyIAS provide Mains answer evaluation and mentorship?',
    answer:
      'Yes. Flagship PW OnlyIAS batches include daily Mains answer-writing prompts, model answers, structured evaluation with mentor feedback, and access to 1-on-1 mentorship plus our Interview Guidance Programme (IGP) for DAF and mock interviews.',
  },
  {
    id: 'faq-medium-options',
    category: 'Batches & Plans',
    question: 'Which mediums are available in PW OnlyIAS batches?',
    answer:
      'PW OnlyIAS offers dedicated batches across Hinglish, pure English (Titan), and pure Hindi medium, along with popular Optional subjects such as PSIR, Sociology, Geography, Anthropology, and Hindi Literature.',
  },
  {
    id: 'faq-upsc-eligibility',
    category: 'Exam & Eligibility',
    question: 'Who is eligible to appear for the UPSC Civil Services Exam (CSE)?',
    answer:
      'Any graduate (or final-year student awaiting results) aged between 21 and 32 years (with category-based age relaxations as per UPSC norms) from a recognized university can appear for UPSC CSE Prelims.',
  },
  {
    id: 'faq-pw-app',
    category: 'App & Access',
    question: 'How do I access PW OnlyIAS classes, notes, and test series?',
    answer:
      'All live and recorded batch lectures, PDF class notes, DPPs, Udaan/Prahar modules, and Prelims + Mains Test Series sync seamlessly across the pw.live web portal and the official Physics Wallah app on Android and iOS.',
    links: [
      {
        label: 'PW Android App',
        href: 'https://play.google.com/store/apps/details?id=xyz.penpencil.physicswala',
        external: true,
      },
      {
        label: 'PW iOS App',
        href: 'https://apps.apple.com/in/app/pw-indias-learning-platform/id1641443555',
        external: true,
      },
    ],
  },
];

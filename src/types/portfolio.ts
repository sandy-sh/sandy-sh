export type ProjectCategory =
  | '3D Art'
  | 'Web Development'
  | 'Game Development'
  | 'Experiments';

export type ProjectStatus =
  | 'Completed'
  | 'In Progress'
  | 'Learning Project'
  | 'Experiment'
  | 'Placeholder / Upcoming'
  | 'Concept / Upcoming';

export interface ProjectLink {
  label: string;
  url?: string;
  isPlaceholder?: boolean;
  note?: string;
}

export interface ProjectMediaItem {
  id: string;
  src?: string;
  alt: string;
  caption: string;
  placeholderLabel: string;
  aspect?: '16-10' | '16-9' | '4-3';
}

export interface ProjectItem {
  id: string;
  slug: string;
  indexNumber: string;
  title: string;
  shortDescription: string;
  primaryCategory: ProjectCategory;
  categories: ProjectCategory[];
  tags: string[];
  tools: string[];
  status: ProjectStatus;
  featured: boolean;
  isPlaceholderWork?: boolean;
  coverMedia: ProjectMediaItem;
  relatedArticleSlugs?: string[];
  caseStudy: {
    overview?: string;
    goal?: string;
    role?: string;
    toolsSummary?: string[];
    process?: { stage: string; detail: string }[];
    challenges?: string[];
    result?: string;
    gallery?: ProjectMediaItem[];
    links?: ProjectLink[];
  };
}

export type JournalCategory =
  | '3D Art'
  | 'Technical Art'
  | 'System Design'
  | 'Gameplay Systems'
  | 'Web Development'
  | 'Project Devlog';

export type ArticleStatus = 'draft' | 'published';

export type CalloutTone = 'Technical Note' | 'Decision' | 'Lesson Learned';

export type ContentBlock =
  | {
      id: string;
      type: 'paragraph';
      text: string;
    }
  | {
      id: string;
      type: 'heading';
      level: 2 | 3;
      text: string;
    }
  | {
      id: string;
      type: 'list';
      ordered: boolean;
      items: string[];
    }
  | {
      id: string;
      type: 'quote';
      text: string;
      attribution?: string;
    }
  | {
      id: string;
      type: 'code';
      language: string;
      filename?: string;
      code: string;
    }
  | {
      id: string;
      type: 'callout';
      tone: CalloutTone;
      text: string;
    }
  | {
      id: string;
      type: 'image';
      src: string;
      alt: string;
      caption?: string;
      credit?: string;
      placeholderLabel?: string;
    }
  | {
      id: string;
      type: 'gallery';
      items: {
        id: string;
        src: string;
        alt: string;
        caption?: string;
        placeholderLabel?: string;
      }[];
    }
  | {
      id: string;
      type: 'comparison';
      beforeSrc: string;
      beforeLabel: string;
      afterSrc: string;
      afterLabel: string;
      caption?: string;
    };

export interface JournalArticle {
  id: string;
  slug: string;
  title: string;
  subtitle?: string;
  excerpt: string;
  category: JournalCategory;
  tags: string[];
  status: ArticleStatus;
  publishedAt: string; // ISO date YYYY-MM-DD
  updatedAt: string;   // ISO timestamp
  isSample?: boolean;
  coverImage?: {
    src: string;
    alt: string;
    caption?: string;
    placeholderLabel?: string;
  };
  relatedProjectSlugs?: string[];
  blocks: ContentBlock[];
}

import type { JournalArticle } from '../types/portfolio';

export const SAMPLE_ARTICLES: JournalArticle[] = [
  {
    id: 'sample-book-scraper',
    slug: 'building-a-book-scraper-from-html-to-structured-data',
    title: 'Building a Book Scraper: From HTML to Structured Data',
    subtitle: 'Notes on separating DOM extraction from runtime validation with Cheerio and Zod.',
    excerpt:
      'A walkthrough of how I structured a small Node.js scraper so messy HTML attributes are cleaned and checked with Zod before anything downstream touches them.',
    category: 'Web Development',
    tags: ['JavaScript', 'Node.js', 'Cheerio', 'Zod'],
    status: 'published',
    publishedAt: '2026-11-18',
    updatedAt: '2026-11-18T10:00:00Z',
    isSample: true,
    coverImage: {
      src: '',
      alt: 'Placeholder visual for the HTML-to-JSON scraper pipeline diagram',
      caption: 'Sample cover placeholder — replace with a pipeline diagram or terminal capture.',
      placeholderLabel: 'Sample Article Cover — Scraper Pipeline',
    },
    relatedProjectSlugs: ['book-scraper-llm-enrichment'],
    blocks: [
      {
        id: 'bs-1',
        type: 'callout',
        tone: 'Technical Note',
        text: 'Sample article: written to demonstrate the Journal article layout and technical documentation format while keeping project claims grounded.',
      },
      {
        id: 'bs-2',
        type: 'heading',
        level: 2,
        text: 'Why Separate Extraction from Validation',
      },
      {
        id: 'bs-3',
        type: 'paragraph',
        text: 'When scraping book listings from an HTML page, it is tempting to grab text directly from selectors and immediately write objects to a file. In practice, one missing price badge or extra line break inside a title tag breaks downstream assumptions.',
      },
      {
        id: 'bs-4',
        type: 'paragraph',
        text: 'Splitting the pipeline into two explicit stages—**raw DOM extraction** with Cheerio and **schema validation** with Zod—makes failures obvious instead of silent.',
      },
      {
        id: 'bs-5',
        type: 'heading',
        level: 2,
        text: 'Defining a Minimal Book Schema',
      },
      {
        id: 'bs-6',
        type: 'paragraph',
        text: 'Before worrying about enrichment or storage, I wrote down the smallest shape a valid book record should have:',
      },
      {
        id: 'bs-7',
        type: 'code',
        language: 'javascript',
        filename: 'schema/book.js',
        code: `import { z } from 'zod';

export const BookRecordSchema = z.object({
  title: z.string().trim().min(1),
  author: z.string().trim().default('Unknown'),
  priceText: z.string().trim().optional(),
  sourceUrl: z.string().url(),
});`,
      },
      {
        id: 'bs-8',
        type: 'heading',
        level: 2,
        text: 'Handling Partial Records Calmly',
      },
      {
        id: 'bs-9',
        type: 'list',
        ordered: false,
        items: [
          'Use `safeParse()` instead of `parse()` inside loops so one malformed card does not crash the entire batch.',
          'Log which selector returned an empty string alongside the source URL for quick inspection.',
          'Keep raw HTML text snapshots nearby during testing so selectors can be refined without hitting the target site repeatedly.',
        ],
      },
      {
        id: 'bs-10',
        type: 'image',
        src: '',
        alt: 'Placeholder diagram showing HTML Card -> Cheerio Extractor -> Zod safeParse -> Validated Record',
        caption: 'Replace with an exported diagram or annotated screenshot of the parser output.',
        placeholderLabel: 'Inline Image Placeholder — Parser Flow',
      },
      {
        id: 'bs-11',
        type: 'callout',
        tone: 'Lesson Learned',
        text: 'Treating scraped HTML as untrusted external data early saved a lot of debugging time later when adding LLM enrichment on top.',
      },
    ],
  },
  {
    id: 'sample-llm-enrichment',
    slug: 'adding-llm-enrichment-to-a-data-pipeline',
    title: 'Adding LLM Enrichment to a Data Pipeline',
    subtitle: 'Experimenting with structured AI outputs through OpenRouter without trusting raw responses.',
    excerpt:
      'Lessons from testing an LLM API as an optional enrichment step—focusing on schema boundaries, predictable fallbacks, and keeping original scraped data intact.',
    category: 'System Design',
    tags: ['OpenRouter', 'Zod', 'LLM', 'Data Pipeline'],
    status: 'published',
    publishedAt: '2026-11-24',
    updatedAt: '2026-11-24T14:30:00Z',
    isSample: true,
    coverImage: {
      src: '',
      alt: 'Placeholder visual for structured LLM enrichment flow',
      caption: 'Sample cover placeholder — replace with API flow diagram.',
      placeholderLabel: 'Sample Article Cover — LLM Enrichment',
    },
    relatedProjectSlugs: ['book-scraper-llm-enrichment'],
    blocks: [
      {
        id: 'le-1',
        type: 'callout',
        tone: 'Technical Note',
        text: 'Sample article: demonstrates code blocks, decisions, and table-of-contents navigation in the public Journal.',
      },
      {
        id: 'le-2',
        type: 'heading',
        level: 2,
        text: 'Keeping Source Data Separate from AI Output',
      },
      {
        id: 'le-3',
        type: 'paragraph',
        text: 'One useful rule when experimenting with LLM enrichment is never overwriting the original scraped fields. If a book record starts with a verified title and description from the source page, any AI-generated tags or short summaries belong in a clearly separate `enrichment` field.',
      },
      {
        id: 'le-4',
        type: 'quote',
        text: 'If enrichment fails, times out, or returns invalid JSON, the base dataset should still remain completely usable.',
      },
      {
        id: 'le-5',
        type: 'heading',
        level: 2,
        text: 'Validating the Model Response',
      },
      {
        id: 'le-6',
        type: 'paragraph',
        text: 'Even when requesting JSON output from an OpenRouter model endpoint, extra markdown fences or slightly renamed keys can appear. Running the parsed payload through Zod acts as a gatekeeper:',
      },
      {
        id: 'le-7',
        type: 'code',
        language: 'javascript',
        filename: 'enrich/validateEnrichment.js',
        code: `import { z } from 'zod';

const EnrichmentSchema = z.object({
  themes: z.array(z.string()).max(5),
  shortSummary: z.string().min(10).max(280),
  confidenceNote: z.string().optional(),
});

export function parseEnrichmentPayload(rawJsonText) {
  const parsed = JSON.parse(rawJsonText);
  return EnrichmentSchema.safeParse(parsed);
}`,
      },
      {
        id: 'le-8',
        type: 'heading',
        level: 3,
        text: 'What Remains to Improve',
      },
      {
        id: 'le-9',
        type: 'callout',
        tone: 'Decision',
        text: 'Next iterations will focus on moving enrichment into a background job queue so slow API calls do not block normal HTTP requests.',
      },
    ],
  },
  {
    id: 'sample-3d-prop',
    slug: 'documenting-a-3d-prop-from-blockout-to-final-texture',
    title: 'Documenting a 3D Prop: From Blockout to Final Texture',
    subtitle: 'A visual breakdown layout prepared for Blender modeling, UV unwrapping, and Substance 3D Painter passes.',
    excerpt:
      'A sample breakdown structure designed for image-rich 3D process notes—covering silhouette blockout, UV packing, baking, and PBR material passes once real artwork is ready.',
    category: '3D Art',
    tags: ['Blender', 'Substance 3D Painter', 'PBR', 'Breakdown'],
    status: 'published',
    publishedAt: '2026-12-01',
    updatedAt: '2026-12-01T09:15:00Z',
    isSample: true,
    coverImage: {
      src: '',
      alt: 'Placeholder cover for upcoming 3D prop breakdown',
      caption: 'Artwork placeholder — replace with final Blender or Substance 3D Painter render.',
      placeholderLabel: 'Artwork Placeholder — Replace With 3D Render',
    },
    relatedProjectSlugs: ['3d-prop-pbr-artwork'],
    blocks: [
      {
        id: 'dp-1',
        type: 'callout',
        tone: 'Technical Note',
        text: 'Sample layout entry: no fabricated renders are shown here. Use the editor to replace these placeholders with real Blender and Substance 3D Painter screenshots as your prop progresses.',
      },
      {
        id: 'dp-2',
        type: 'heading',
        level: 2,
        text: '01 / Reference & Primary Blockout',
      },
      {
        id: 'dp-3',
        type: 'paragraph',
        text: 'Before adding bevels or surface details, checking proportions in a plain clay viewport makes silhouette errors easy to spot. This section is meant to hold side-by-side reference notes and early Blender blockout captures.',
      },
      {
        id: 'dp-4',
        type: 'image',
        src: '',
        alt: 'Placeholder for Blender blockout viewport screenshot',
        caption: 'Figure 01 — Replace with Blender blockout / silhouette viewport capture.',
        credit: 'Viewport capture (Placeholder)',
        placeholderLabel: 'Replace With Blender Blockout Capture',
      },
      {
        id: 'dp-5',
        type: 'heading',
        level: 2,
        text: '02 / UVs, Baking & PBR Texturing',
      },
      {
        id: 'dp-6',
        type: 'paragraph',
        text: 'Once topology and UV seams are settled, baking mesh maps (Normal, Ambient Occlusion, Curvature) sets up Substance 3D Painter masks and smart materials to respond cleanly to edges and crevices.',
      },
      {
        id: 'dp-7',
        type: 'gallery',
        items: [
          {
            id: 'dp-g-1',
            src: '',
            alt: 'Placeholder for UV layout screenshot',
            caption: 'UV Island Packing (Placeholder)',
            placeholderLabel: 'Replace With UV Layout',
          },
          {
            id: 'dp-g-2',
            src: '',
            alt: 'Placeholder for Substance Painter mask stack',
            caption: 'Mask & Roughness Pass (Placeholder)',
            placeholderLabel: 'Replace With Mask Pass',
          },
        ],
      },
      {
        id: 'dp-8',
        type: 'heading',
        level: 2,
        text: '03 / Clay vs Textured Comparison',
      },
      {
        id: 'dp-9',
        type: 'paragraph',
        text: 'Below is an interactive before/after comparison component ready for comparing a wireframe/clay render against the final Substance 3D Painter material pass.',
      },
      {
        id: 'dp-10',
        type: 'comparison',
        beforeSrc: '',
        beforeLabel: 'Before: Clay / Blockout (Placeholder)',
        afterSrc: '',
        afterLabel: 'After: PBR Texture Pass (Placeholder)',
        caption: 'Drag the slider to compare two stages once real renders are uploaded.',
      },
    ],
  },
  {
    id: 'sample-draft-bg-jobs',
    slug: 'notes-on-decoupling-background-tasks',
    title: 'Notes on Decoupling Background Tasks (Working Draft)',
    subtitle: 'Rough notes from experimenting with SQLite-backed job states.',
    excerpt:
      'Unfinished working draft stored only inside the private editor workspace to demonstrate Draft vs Published visibility.',
    category: 'Project Devlog',
    tags: ['Node.js', 'SQLite', 'Draft'],
    status: 'draft',
    publishedAt: '2026-12-05',
    updatedAt: '2026-12-05T16:40:00Z',
    isSample: true,
    relatedProjectSlugs: ['background-job-processing-experiment'],
    blocks: [
      {
        id: 'dr-1',
        type: 'paragraph',
        text: 'This is an unpublished draft visible only in the Writing Workspace. It should never appear on the public Journal page or public article routes while its status is set to Draft.',
      },
      {
        id: 'dr-2',
        type: 'heading',
        level: 2,
        text: 'Open Questions',
      },
      {
        id: 'dr-3',
        type: 'list',
        ordered: false,
        items: [
          'What happens if the Node process restarts mid-job?',
          'How should retry limits be represented cleanly in the SQLite table?',
        ],
      },
    ],
  },
];

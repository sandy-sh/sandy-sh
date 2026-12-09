import type { ProjectItem } from '../types/portfolio';

export const PROJECTS: ProjectItem[] = [
  {
    id: 'proj-book-scraper',
    slug: 'book-scraper-llm-enrichment',
    indexNumber: '01',
    title: 'Book Scraper & LLM Enrichment',
    shortDescription:
      'A learning project that collects book data from a website, validates structured records with Zod, and experiments with enriching entries through an LLM API.',
    primaryCategory: 'Web Development',
    categories: ['Web Development', 'Experiments'],
    tags: ['WEB DEVELOPMENT', 'AI', 'DATA PIPELINE'],
    tools: ['JavaScript', 'Node.js', 'Cheerio', 'Zod', 'OpenRouter API'],
    status: 'Learning Project',
    featured: true,
    coverMedia: {
      id: 'cover-book-scraper',
      alt: 'Placeholder frame for Book Scraper & LLM Enrichment data flow diagram or terminal output',
      caption: 'Pipeline overview placeholder — replace with real CLI or JSON output screenshot',
      placeholderLabel: 'Artwork / Screenshot Placeholder — Data Pipeline Diagram',
      aspect: '16-10',
    },
    relatedArticleSlugs: [
      'building-a-book-scraper-from-html-to-structured-data',
      'adding-llm-enrichment-to-a-data-pipeline',
    ],
    caseStudy: {
      overview:
        'This project explores how raw, inconsistently formatted HTML from web pages can be parsed into predictable JSON records, validated at runtime, and optionally enriched with structured metadata from an LLM API.',
      goal:
        'Practice writing resilient scraping scripts in Node.js while learning how to treat LLM responses as untrusted input that must pass strict schema validation before being stored.',
      role: 'Solo developer — designed the scraping script, Zod schemas, prompt format, and error-handling flow.',
      toolsSummary: [
        'Node.js & JavaScript for fetching and orchestrating the pipeline',
        'Cheerio for CSS-selector HTML parsing',
        'Zod for runtime schema validation and type-safe parsing',
        'OpenRouter API for experimenting with structured JSON enrichment',
      ],
      process: [
        {
          stage: '01 / HTML Inspection & Extraction',
          detail:
            'Inspected target DOM structures and wrote Cheerio selectors to pull book titles, authors, prices, and raw description strings.',
        },
        {
          stage: '02 / Normalization & Zod Validation',
          detail:
            'Separated raw extraction from cleaning logic so missing fields, whitespace noise, and malformed values are caught immediately by Zod schemas.',
        },
        {
          stage: '03 / Structured LLM Enrichment',
          detail:
            'Tested sending cleaned book records to an LLM via OpenRouter to generate structured summaries or topic tags, then validated the response against a strict output schema.',
        },
      ],
      challenges: [
        'HTML layouts often contain inconsistent nested tags or missing attributes, requiring defensive fallback parsing.',
        'LLM outputs can occasionally drift from expected JSON shapes, making retry/validation handling essential.',
      ],
      result:
        'A working learning pipeline that demonstrates the end-to-end flow from HTML parsing to validated JSON enrichment. Still evolving as I test better retry patterns and local storage options.',
      gallery: [
        {
          id: 'bs-gal-1',
          alt: 'Placeholder for Cheerio extraction script screenshot',
          caption: 'Replace with screenshot of extracted JSON output or terminal logs',
          placeholderLabel: 'Placeholder — Extraction Output Screenshot',
          aspect: '16-10',
        },
        {
          id: 'bs-gal-2',
          alt: 'Placeholder for Zod validation schema diagram',
          caption: 'Replace with schema validation flow diagram',
          placeholderLabel: 'Placeholder — Zod Schema Diagram',
          aspect: '16-10',
        },
      ],
      links: [
        {
          label: 'Source Repository (Placeholder — Add GitHub URL)',
          isPlaceholder: true,
          note: 'Update src/data/projects.ts with your repository URL when public.',
        },
      ],
    },
  },
  {
    id: 'proj-background-jobs',
    slug: 'background-job-processing-experiment',
    indexNumber: '02',
    title: 'Background Job Processing Experiment',
    shortDescription:
      'An experiment exploring how long-running tasks can be queued and processed separately from a regular HTTP request-response cycle.',
    primaryCategory: 'Web Development',
    categories: ['Web Development', 'Experiments'],
    tags: ['WEB DEVELOPMENT', 'EXPERIMENT', 'BACKEND'],
    tools: ['JavaScript', 'Node.js', 'Express', 'SQLite'],
    status: 'Experiment',
    featured: true,
    coverMedia: {
      id: 'cover-bg-jobs',
      alt: 'Placeholder diagram showing HTTP request triggering an asynchronous background job worker',
      caption: 'System architecture placeholder — replace with real sequence diagram or logs',
      placeholderLabel: 'Diagram Placeholder — Request vs Worker Flow',
      aspect: '16-10',
    },
    relatedArticleSlugs: [],
    caseStudy: {
      overview:
        'A small backend learning experiment built to understand why slow work—such as scraping batches or external API calls—should be decoupled from Express HTTP handlers.',
      goal:
        'Learn the mechanics of returning an immediate acknowledgment to a client, recording job state (queued, running, completed, failed) in SQLite, and polling or inspecting job progress.',
      role: 'Solo developer — implemented the Express endpoints, job state table, and worker loop experiment.',
      toolsSummary: [
        'Express for HTTP trigger and status-check routes',
        'SQLite for persisting basic job records and status transitions',
        'Node.js for running the background task processor',
      ],
      process: [
        {
          stage: '01 / Defining Job States',
          detail:
            'Modeled a minimal SQLite table tracking job ID, payload, status, timestamps, and error notes.',
        },
        {
          stage: '02 / Decoupled Execution',
          detail:
            'Built an endpoint that enqueues a task and immediately responds with a job ID, while a separate worker function picks up pending items.',
        },
      ],
      challenges: [
        'Handling failures cleanly without leaving jobs stuck in a "running" state indefinitely.',
        'Understanding the limits of a single-process SQLite prototype versus dedicated queue infrastructure.',
      ],
      result:
        'Helped clarify the core mental model behind asynchronous job processing and state tracking. Kept intentionally small as a learning sandbox rather than a production queue system.',
      links: [
        {
          label: 'Source Repository (Placeholder — Add GitHub URL)',
          isPlaceholder: true,
          note: 'Update src/data/projects.ts when ready to share code.',
        },
      ],
    },
  },
  {
    id: 'proj-3d-prop',
    slug: '3d-prop-pbr-artwork',
    indexNumber: '03',
    title: '3D Prop / PBR Artwork',
    shortDescription:
      'A dedicated showcase slot for an upcoming 3D prop modeled in Blender and textured using masks and smart materials in Substance 3D Painter.',
    primaryCategory: '3D Art',
    categories: ['3D Art'],
    tags: ['3D ART', 'PBR TEXTURING', 'UPCOMING'],
    tools: ['Blender', 'Substance 3D Painter', 'UV Unwrapping'],
    status: 'Placeholder / Upcoming',
    featured: true,
    isPlaceholderWork: true,
    coverMedia: {
      id: 'cover-3d-prop',
      alt: 'Artwork placeholder for upcoming 3D prop render from Blender and Substance 3D Painter',
      caption: 'Artwork placeholder — replace with clay render, wireframe, or final PBR shot',
      placeholderLabel: 'Artwork Placeholder — Replace With Project Render',
      aspect: '16-10',
    },
    relatedArticleSlugs: ['documenting-a-3d-prop-from-blockout-to-final-texture'],
    caseStudy: {
      overview:
        'This entry is reserved for my next documented 3D prop piece. No renders are attached yet—this page structure is prepared so the asset can be presented cleanly once modeling, UVs, baking, and PBR texturing are complete.',
      goal:
        'Practice taking a single focused prop from initial silhouette blockout to clean UVs, normal/AO bakes, and grounded surface wear in Substance 3D Painter.',
      toolsSummary: [
        'Blender for blockout, sub-d / hard-surface modeling, and UV packing',
        'Substance 3D Painter for mesh map baking, mask layering, and PBR materials',
      ],
      process: [
        {
          stage: '01 / Reference & Blockout (Planned)',
          detail: 'Establish real-world proportions and primary silhouette shapes in Blender.',
        },
        {
          stage: '02 / UVs & Baking (Planned)',
          detail: 'Unwrap seams cleanly, pack UV islands, and bake normal/curvature/AO maps.',
        },
        {
          stage: '03 / PBR Texturing & Lighting (Planned)',
          detail: 'Build layered material roughness and edge wear before setting up final viewport renders.',
        },
      ],
      gallery: [
        {
          id: 'prop-gal-1',
          alt: 'Placeholder slot for Blender clay or wireframe viewport capture',
          caption: 'Slot 01 — Replace with Blender wireframe / clay render',
          placeholderLabel: 'Replace With Blender Wireframe',
          aspect: '4-3',
        },
        {
          id: 'prop-gal-2',
          alt: 'Placeholder slot for Substance 3D Painter texture breakdown',
          caption: 'Slot 02 — Replace with Substance Painter basecolor / roughness pass',
          placeholderLabel: 'Replace With PBR Texture Pass',
          aspect: '4-3',
        },
      ],
      links: [
        {
          label: 'ArtStation Post (Placeholder — Upcoming)',
          isPlaceholder: true,
          note: 'Link will be added once the final renders are published.',
        },
      ],
    },
  },
  {
    id: 'proj-gameplay-system',
    slug: 'gameplay-system-experiment',
    indexNumber: '04',
    title: 'Gameplay System Experiment',
    shortDescription:
      'A space reserved to document a focused gameplay mechanic or interactive system—covering state design, implementation, and iteration notes.',
    primaryCategory: 'Game Development',
    categories: ['Game Development', 'Experiments'],
    tags: ['GAME DEVELOPMENT', 'SYSTEMS', 'CONCEPT'],
    tools: ['Gameplay Logic', 'State Design', 'Interactive Prototyping'],
    status: 'Concept / Upcoming',
    featured: true,
    isPlaceholderWork: true,
    coverMedia: {
      id: 'cover-gameplay',
      alt: 'Placeholder frame for an upcoming gameplay system state diagram or prototype capture',
      caption: 'Prototype placeholder — replace with gameplay capture or state machine diagram',
      placeholderLabel: 'Artwork / Capture Placeholder — Gameplay Prototype',
      aspect: '16-10',
    },
    caseStudy: {
      overview:
        'A future case-study slot for documenting a small, self-contained gameplay system—such as an interaction prompt controller, inventory state model, or simple player movement feel test.',
      goal:
        'Explore how clear state transitions, predictable input handling, and visual feedback make a small mechanic feel responsive and readable.',
      process: [
        {
          stage: '01 / Mechanic Scope (Planned)',
          detail: 'Define one small mechanic with clear rules and edge cases rather than a full game scope.',
        },
        {
          stage: '02 / Prototype & Playtest Notes (Planned)',
          detail: 'Build a minimal test scene, observe what feels stiff or unclear, and document adjustments.',
        },
      ],
      links: [
        {
          label: 'Prototype Build / Repo (Placeholder — Upcoming)',
          isPlaceholder: true,
          note: 'Will be linked once an interactive prototype is ready to share.',
        },
      ],
    },
  },
];

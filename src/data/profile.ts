export interface SkillEntry {
  name: string;
  level: string;
  note: string;
}

export interface SkillGroup {
  id: string;
  title: string;
  index: string;
  items: SkillEntry[];
}

export const OWNER_PROFILE = {
  wordmark: 'SANDY SYARIF',
  fullName: 'Sandy Syarif Hartanto',
  roleLabel: 'Independent Creator / Developer',
  location: 'Pasuruan, East Java, Indonesia',
  positioningLine:
    'I build things at the intersection of 3D art, code, and interactive experiences.',
  shortIntro:
    'I am an emerging multidisciplinary creator and developer learning how 3D asset craft, practical software engineering, and gameplay systems fit together.',
  aboutSummary:
    'Based in Pasuruan, East Java, Indonesia, I spend my time building practical web tools, learning 3D asset pipelines in Blender and Substance 3D Painter, and exploring how interactive systems are structured under the hood. Rather than claiming mastery, I treat every project and journal entry as a way to think clearly, test ideas, and improve through steady iteration.',
  contact: {
    email: 'your-email@example.com',
    socials: [
      {
        name: 'GitHub',
        handle: 'github.com/your-username (Placeholder)',
        url: '',
        isPlaceholder: true,
      },
      {
        name: 'ArtStation',
        handle: 'artstation.com/your-username (Placeholder)',
        url: '',
        isPlaceholder: true,
      },
      {
        name: 'LinkedIn',
        handle: 'linkedin.com/in/your-username (Placeholder)',
        url: '',
        isPlaceholder: true,
      },
    ],
  },
  skillGroups: [
    {
      id: '3d-art',
      index: '01',
      title: '3D Art',
      items: [
        {
          name: 'Blender',
          level: 'Foundational',
          note: 'Basic hard-surface modeling, UV unwrapping, and node-based materials.',
        },
        {
          name: 'Substance 3D Painter',
          level: 'Learning / Practicing',
          note: 'PBR texturing using masks, generators, and smart materials.',
        },
        {
          name: 'ZBrush',
          level: 'Beginner',
          note: 'Early exploration of digital sculpting workflows and form study.',
        },
      ],
    },
    {
      id: 'development',
      index: '02',
      title: 'Development',
      items: [
        {
          name: 'JavaScript & Node.js',
          level: 'Learning / Practicing',
          note: 'Building practical scripts, data pipelines, and web application logic.',
        },
        {
          name: 'Express',
          level: 'Foundational',
          note: 'Creating straightforward REST APIs and request-handling routes.',
        },
        {
          name: 'SQLite',
          level: 'Basic',
          note: 'Schema setup and basic local database queries for small tools.',
        },
        {
          name: 'Zod',
          level: 'Practical',
          note: 'Runtime schema validation for scraped data and structured payloads.',
        },
        {
          name: 'OpenRouter / LLM APIs',
          level: 'Experimental',
          note: 'Testing structured AI output and validation-first enrichment flows.',
        },
      ],
    },
    {
      id: 'tools-workflow',
      index: '03',
      title: 'Tools & Workflow',
      items: [
        {
          name: 'Technical Documentation',
          level: 'Ongoing Habit',
          note: 'Writing breakdowns of workflows, edge cases, and debugging notes.',
        },
        {
          name: 'Git & Local Tooling',
          level: 'Foundational',
          note: 'Version control, local testing, and organizing modular project files.',
        },
        {
          name: 'Pipeline Thinking',
          level: 'Developing',
          note: 'Connecting visual asset preparation with clean data and interactive code.',
        },
      ],
    },
  ] as SkillGroup[],
  currentlyExploring: [
    'Improving 3D modeling, clean UV layouts, and PBR texturing workflows',
    'Building practical web applications, scrapers, and structured APIs',
    'Exploring game development fundamentals and small gameplay systems',
    'Experimenting with reliable AI integrations using schema validation',
  ],
  workingPrinciples: [
    {
      index: '01',
      title: 'Learn by building',
      description:
        'Small, concrete projects teach far more than passive tutorials—especially when things break.',
    },
    {
      index: '02',
      title: 'Document the process',
      description:
        'Writing down decisions, failed attempts, and fixes helps sharpen independent thinking.',
    },
    {
      index: '03',
      title: 'Iterate and improve',
      description:
        'First versions exist to test assumptions; clarity and quality come from deliberate passes.',
    },
    {
      index: '04',
      title: 'Value clarity and usability',
      description:
        'Whether designing a UI or organizing an asset folder, straightforward structure beats ornament.',
    },
  ],
};

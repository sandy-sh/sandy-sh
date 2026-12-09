# Antigravity Prompt — Personal Portfolio Website Prototype

> Copy the prompt below into Google Antigravity. It is written to guide the agent through designing and building a polished, responsive portfolio prototype—not merely producing a static mockup.

---

## ROLE

Act as a senior product designer and frontend engineer. Design and build a personal portfolio website for a creative technologist who is developing skills across **3D art, web development, and game development**.

The result should feel like a carefully art-directed personal website: memorable, professional, visually rich, easy to navigate, and practical to maintain as the portfolio grows.

Do not make the site look like a generic SaaS landing page, a standard developer template, or an over-decorated gaming website.

## 1. ABOUT THE OWNER

Use the following information as the foundation for the site's content and visual direction.

- Name: **Sandy Syarif Hartanto**
- Location: **Pasuruan, East Java, Indonesia**
- Current creative/technical interests:
  - 3D asset creation and PBR texturing
  - Web development and practical software projects
  - Game development and gameplay systems
  - Learning how design, code, and visual craft can work together
- Tools and skills that can be mentioned accurately:
  - Blender: basic modeling, UVs, and materials
  - Substance 3D Painter: texturing with masks and smart materials
  - ZBrush: beginner-level experience
  - JavaScript and Node.js: learning and building practical projects
  - Express: building APIs
  - SQLite: basic database work
  - Zod: schema validation
  - OpenRouter / LLM API integration: experimenting with structured AI output
- Important positioning: Sandy is an emerging multidisciplinary creator/developer. Do not describe him as a senior, expert, or specialist with years of professional 3D or software-development experience.
- Writing tone: thoughtful, curious, practical, and quietly confident. Avoid exaggerated claims and generic phrases such as “passionate visionary” or “world-class creator.”

Possible short positioning line:

**“I build things at the intersection of 3D art, code, and interactive experiences.”**

You may refine this line if you find a stronger one that remains truthful.

## 2. ART DIRECTION — CHOOSE AND APPLY THIS VISUAL CONCEPT

Create a **“Digital Craft / Technical Editorial”** aesthetic.

The site should combine the feeling of:
- An independent 3D artist's portfolio
- A well-designed creative developer's journal
- A modern editorial publication documenting how things are made

### Visual characteristics

- Use a deep charcoal / near-black foundation for the main experience, balanced with warm off-white text.
- Use one restrained accent color, such as acid lime or muted electric orange, for links, labels, active states, and small highlights.
- Use generous spacing, strong typography, clear hierarchy, and deliberate alignment.
- Combine large editorial headings with compact technical metadata.
- Use subtle grid lines, fine borders, small index numbers, and restrained motion to create a crafted, technical feel.
- Let project artwork and process images provide most of the visual impact.
- Use a consistent image treatment and intentional aspect ratios.
- Keep body text highly readable. Do not sacrifice usability for visual effects.

### Avoid

- Generic purple/blue gradient SaaS styling.
- Excessive glassmorphism, glowing borders, and neon effects.
- Too many floating cards or rounded pill elements.
- Constant animations, scroll-jacking, or cursor effects that interfere with usability.
- Huge empty hero areas that push useful content too far down.
- Fake 3D renders or fabricated screenshots presented as Sandy's real work.

The site should look excellent even before real portfolio images are added. Use tasteful placeholders with clear labels such as “Artwork placeholder” or “Replace with project render.” Never imply placeholder artwork is an actual completed project by Sandy.

## 3. SITE STRUCTURE AND NAVIGATION

Build a responsive multi-section portfolio with these primary navigation items:

1. **Home**
2. **Projects**
3. **Journal** (the blog)
4. **About**
5. **Contact**

The navigation should be simple and consistent. On desktop, use a refined horizontal navigation. On mobile, use an accessible menu that is easy to operate.

Include a small wordmark or typographic logo using “SANDY” or “SANDY SYARIF”. Make it feel like a personal identity, not a company logo.

## 4. HOME PAGE

Create a strong first impression without making the page feel like a sales funnel.

### Hero section

Include:
- A small introductory label, for example: `INDEPENDENT CREATOR / DEVELOPER`
- A prominent headline introducing Sandy's intersection of 3D art, code, and interactive experiences.
- A short paragraph explaining that he enjoys creating visual assets and building practical digital experiences while continuing to learn.
- Two clear calls to action:
  - `Explore Projects`
  - `Read the Journal`
- A visual feature area for a large 3D artwork/render. Use a clearly marked placeholder if no real image is available.

The hero should communicate the owner's identity and interests within a few seconds.

### Selected projects

Show 3–4 featured project cards. Each card should include:
- Project thumbnail or image placeholder
- Project title
- Short, specific description
- Category tags (e.g. `3D ART`, `WEB DEVELOPMENT`, `GAME DEVELOPMENT`, `AI`)
- Project status where relevant (`Completed`, `In Progress`, or `Experiment`)
- A link or button such as `View Project` / `Read Case Study`

Make the whole card feel clickable, but keep the action obvious and accessible.

### Recent journal entries

Show 2–3 recent articles with:
- Cover image
- Title
- Short excerpt
- Category
- Publication date or clearly marked sample date
- Reading-time estimate

Add a link to view all journal entries.

### About preview

Include a short introduction and a link to the full About section.

### Contact call-to-action

End the home page with a clear invitation to discuss a project, collaboration, or opportunity. Include an email placeholder until the real email address is supplied.

## 5. PROJECTS PAGE

This is one of the most important parts of the site.

Create a project gallery using a responsive card grid. Each project card must contain:

- Thumbnail / cover image
- Project title
- Concise description
- Project type or category
- Tools / technologies used
- Status label
- A clear action button or link

### Filtering

Add working category filters, for example:
- All
- 3D Art
- Web Development
- Game Development
- Experiments

The filters must actually update the displayed cards. Include a sensible empty state if a category has no projects.

### Project detail / case study

When a project card is opened, show a dedicated project detail page or a well-structured detail view.

Support these sections where relevant:
1. Overview — what the project is
2. Goal / Problem — what I wanted to solve or explore
3. My Role — what I personally worked on
4. Tools & Technologies
5. Process — key stages of development
6. Challenges — problems encountered and how I approached them
7. Result — what works, what was learned, and what could improve
8. Gallery — screenshots, renders, diagrams, or videos
9. Links — live demo, source code, ArtStation, or related article

Do not force every project to have every section. The layout should adapt to the content.

If an external project link is unavailable, show a clearly labeled placeholder link rather than inventing a URL.

## 6. JOURNAL / BLOG — INDEPENDENT WRITING PHILOSOPHY

The Journal is one of the central parts of this portfolio. It is not merely a place to publish finished work. Its purpose is to help Sandy develop the ability to think through, document, and clearly explain his own creative and technical work.

The core philosophy is **Independent Writing**:
- Sandy decides what to write, how to structure it, and how to explain it.
- Do not force a questionnaire, guided-writing template, or mandatory sequence of prompts.
- Do not make the editor feel like a form that must be completed field by field.
- The writing experience should encourage independent thought rather than train the author to depend on prompts or AI-generated prose.
- Articles may be rough, short, long, incomplete, exploratory, or reflective. Do not imply that only polished success stories belong here.

The Journal can cover:
- 3D art breakdowns and workflows
- Modeling, UVs, baking, PBR texturing, lighting, and rendering
- Technical art and design decisions
- System design and software architecture
- Gameplay systems and mechanics
- Web development and API projects
- Experiments, debugging, failed attempts, lessons learned, and work in progress

Use this article as inspiration for image-rich process documentation, not as a layout to copy:
https://gamesartist.co.uk/cliffside-beach/

### Journal listing page

Include:
- A clear Journal heading and a short introduction explaining that this is a record of experiments, processes, and lessons learned.
- Article cards with cover images, title, excerpt, category, date, and reading-time estimate.
- Category filters such as 3D Art, Technical Art, System Design, Gameplay Systems, Web Development, and Project Devlog.
- Optional search field if it can be implemented cleanly.
- Clear visual distinction between published articles and any draft/demo content visible only in the admin workspace. Never expose drafts publicly.

### Public article detail page

Create a polished long-form reading experience with:
- Article title and optional subtitle
- Category, date, and reading-time metadata
- Large cover image
- Optional table of contents for long articles
- Comfortable reading width and readable typography
- Clear heading hierarchy
- Inline images between paragraphs
- Image captions and optional credits / alt text
- Image galleries and before/after comparisons
- Code blocks with syntax highlighting when relevant
- Callout blocks for technical notes, decisions, or lessons learned
- Previous / next article navigation
- Related projects or related articles

Do not force every article to use the same structure. The article should remain flexible enough for a short reflection, a long 3D breakdown, or a technical development log.

### Independent Writing Editor (private admin workspace)

Create a private writing workspace that feels like a calm, distraction-light editor—not a guided questionnaire.

The editor should provide:
- A free-form title field.
- A rich-text or block-based writing canvas where the author can start writing immediately.
- Basic formatting: paragraphs, headings, bold, italic, ordered/unordered lists, quotes, links, and code blocks.
- Ability to insert images anywhere within the article, not only in a separate gallery at the bottom.
- Image captions, alt text, and optional credit fields.
- Ability to add, reorder, and remove content blocks or images.
- Optional cover image, excerpt, category, tags, and publication date as article metadata. Keep metadata secondary to the writing canvas.
- Draft, preview, publish, unpublish, and delete actions.
- Autosave or a clear save indicator, plus a way to recover unsaved work where feasible.
- A preview that closely matches the public article page.
- A list of existing articles with status labels (Draft / Published), edit action, and search or filtering if useful.

Do not make guided questions the default editor experience. If optional writing aids are included, they must be dismissible and never interrupt or constrain free writing.

### Writing development, not writing replacement

An optional **AI Writing Feedback** feature may be included as a secondary tool, but it must follow these rules:
- It is opt-in and never automatically changes the article.
- Its default behavior is to review and give feedback, not rewrite the user's text.
- Feedback may cover clarity, structure, missing explanations, grammar, and readability.
- Prefer specific observations and suggestions over generic praise.
- It may ask useful follow-up questions in a separate feedback panel, but must not turn the editor into a mandatory guided-writing form.
- If a rewrite or polishing action is offered, require an explicit user action and show the proposed revision separately so the author can accept, reject, or copy it.
- Preserve the author's original text and meaning. Never silently replace it.
- Do not fake AI functionality. If no real AI provider/API is configured, show the feature as unavailable or leave it out of the working prototype. Never claim a review was performed when it was not.

### Writing Progress (optional, non-judgmental)

A simple private writing-progress area may help Sandy review his development over time. It can show factual activity such as number of drafts, published articles, and writing dates. Do not assign arbitrary writing scores, grade the author's ability, or pressure him to publish frequently. If comparison or reflection tools are included, let the author compare older and newer writing voluntarily.

### Content authoring and maintainability

Inspect the existing stack before choosing an implementation. The desired end experience is that Sandy can write and manage articles through the private editor rather than manually editing source files for every post.

For the first prototype:
- Build the editor and article-management workflow with a clean content model that supports rich text / ordered content blocks and inline images.
- Use local persistence only if the project has no backend yet, and clearly label it as prototype storage. Explain that browser-local drafts do not automatically sync across devices and are not a secure production CMS.
- Keep the content layer behind a repository/service abstraction so a real database or headless CMS can be connected later without redesigning the public Journal.
- Do not add a full CMS, authentication system, database, or backend unless the existing project already has one or the implementation is explicitly requested. Do not imply that a frontend-only prototype securely protects admin routes or publishes content globally.
- If the current stack already includes a backend and database, propose the smallest suitable persistent implementation and explain any security implications before adding authentication or publishing functionality.

A full production CMS is not required for this first prototype. The priority is to design the correct Independent Writing experience and make the prototype's storage limitations explicit.

## 7. ABOUT PAGE / SECTION

Create an About page that feels personal but professional.

Suggested content:
- A short introduction to Sandy.
- His interest in both visual creation and software development.
- A skills section grouped into:
  - 3D Art
  - Development
  - Tools & Workflow
- A “Currently Exploring” section, which can mention:
  - Improving 3D modeling, UV, and PBR texturing workflow
  - Building practical web applications and APIs
  - Exploring game development and gameplay systems
  - Experimenting with AI integrations
- A simple process / working principles section:
  - Learn by building
  - Document the process
  - Iterate and improve
  - Value clarity and usability

Use honest skill labels. Do not invent years of experience, qualifications, client work, awards, or completed projects.

## 8. CONTACT

Create a clean contact section/page containing:
- A short invitation to get in touch.
- Email address placeholder: `your-email@example.com`
- Links placeholders for:
  - GitHub
  - ArtStation
  - LinkedIn
- Optional contact form UI.

If there is no backend, make the form clearly a prototype. Do not show a fake “Message sent successfully” state. Either implement a real supported mailto action or clearly explain that form submission is not connected yet.

## 9. INITIAL SAMPLE CONTENT

Populate the prototype with realistic sample entries based on the owner's actual learning and project context. Treat these as editable starter content, not claims that every project is finished.

Suggested project entries:

### A. Book Scraper & LLM Enrichment
- Category: Web Development / AI
- Description: A learning project that collects book data from a website, validates structured data, and experiments with enriching records through an LLM API.
- Possible technologies: JavaScript, Node.js, Cheerio, Zod, OpenRouter API.
- Status: In Progress / Learning Project.
- Case-study angle: scraping, data validation, schema design, LLM output handling, and testing.

### B. Background Job Processing Experiment
- Category: Web Development
- Description: An experiment exploring how background jobs can be triggered and processed separately from a regular HTTP request.
- Status: In Progress / Experiment.
- Do not claim production readiness or advanced distributed-systems experience.

### C. 3D Prop / PBR Artwork
- Category: 3D Art
- Description: A space to showcase a prop modeled and textured through a Blender and Substance Painter workflow.
- Status: Placeholder / Upcoming until real artwork is added.
- Do not invent the actual prop, final render, or completed result.

### D. Gameplay System Experiment
- Category: Game Development
- Description: A space to document a small gameplay mechanic or system, including its design, implementation, and iteration.
- Status: Concept / Upcoming until real work is added.
- Do not claim a finished game.

Add 2–3 sample journal articles that demonstrate the article layout. Clearly mark sample content as draft/demo content where appropriate. Example titles:
- “Building a Book Scraper: From HTML to Structured Data”
- “Adding LLM Enrichment to a Data Pipeline”
- “Documenting a 3D Prop: From Blockout to Final Texture”

The sample article content should be useful enough to demonstrate the layout, but must not invent specific results, performance metrics, or artwork that the owner has not supplied.

## 10. INTERACTION AND UX REQUIREMENTS

Implement and test these interactions:

- Navigation links work.
- Project cards open the correct project detail view/page.
- Project category filters work.
- Journal cards open the correct article.
- Journal category filters work.
- Search works if included.
- Table-of-contents links scroll to the correct article sections.
- Mobile navigation opens and closes correctly.
- External links have appropriate behavior.
- Hover, focus, and active states are visually clear.
- All controls are keyboard accessible.
- Images have useful alt text.
- Respect reduced-motion preferences.

For the private Journal workspace, also verify:
- The author can start writing immediately without completing a guided form.
- Formatting controls work.
- Images can be inserted between text blocks and reordered.
- Drafts can be saved and reopened.
- Preview reflects the actual article content.
- Publishing and unpublishing correctly affect public visibility in the prototype's stated storage model.
- Draft articles never appear in public Journal listings or public routes.
- The UI clearly communicates whether content is saved and where it is stored.
- If storage is local-only, show a clear prototype notice and do not imply cross-device sync or secure authentication.
- AI feedback, if present, is opt-in, non-destructive, and never pretends to work without a configured provider.

Use subtle transitions only where they improve feedback. Do not let animation delay navigation or reading.

## 11. RESPONSIVE DESIGN

The site must work well on:
- Mobile phones
- Tablets
- Desktop screens
- Wide desktop screens

Pay particular attention to:
- Navigation on small screens
- Project card layout
- Article reading width
- Image sizing and galleries
- Typography scaling
- Spacing and touch target sizes

Do not simply shrink the desktop layout. Recompose sections appropriately for mobile.

## 12. TECHNICAL IMPLEMENTATION

Before coding:
1. Inspect the existing workspace and identify its framework, package manager, and current structure.
2. Reuse the existing stack if it is already suitable.
3. If the workspace is empty, choose a straightforward modern frontend stack such as React + Vite.
4. Avoid unnecessary dependencies and avoid building a backend for this prototype.

Implementation principles:
- Use reusable components.
- Keep project and article content in separate data/content files.
- Use clear component and file names.
- Keep styling consistent through design tokens / CSS variables.
- Use semantic HTML.
- Handle missing images gracefully.
- Avoid broken links and console errors.
- Do not put all content and logic into one giant component.
- Do not add features that are only decorative and do not work.

If using React, keep the implementation approachable and maintainable. Prefer a simple routing solution appropriate to the existing project.

## 13. QUALITY CHECK BEFORE FINISHING

After implementation:

1. Run the development server and check the site in a browser.
2. Inspect the home, projects, project detail, journal listing, article detail, About, and Contact views.
3. Test every navigation item, filter, card, and interactive control.
4. Check mobile and desktop layouts.
5. Check for missing images, broken routes, overflow, and console errors.
6. Verify that sample content is clearly distinguishable from real completed work.
7. Fix issues before reporting completion.

Do not stop after creating a static homepage. Build the core pages and interactions described above.

## 14. FINAL HANDOFF

When finished, provide:
- A short summary of what was built.
- The main routes/pages.
- The location of the project and article content files.
- Instructions for adding a new project.
- Instructions for creating, editing, previewing, and publishing a Journal article through the editor.
- Explain exactly where Journal drafts are stored, whether they persist across devices, and what is required before real public publishing is possible.
- Instructions for adding article images and captions.
- Any placeholders that Sandy must replace (email, social links, artwork, project URLs).
- Any features that remain prototype-only or are not connected to a backend.

**Priority order:** visual quality and clear identity → Projects experience → image-rich Journal experience → responsive behavior → maintainable content structure → secondary polish.

Build this as a strong first version that can grow alongside Sandy's skills and future projects.

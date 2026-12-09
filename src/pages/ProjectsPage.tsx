import { useMemo, useState } from 'react';
import { PROJECTS } from '../data/projects';
import type { ProjectCategory } from '../types/portfolio';
import { ProjectCard } from '../components/ProjectCard';

type FilterOption = 'All' | ProjectCategory;

const FILTER_OPTIONS: FilterOption[] = [
  'All',
  '3D Art',
  'Web Development',
  'Game Development',
  'Experiments',
];

export function ProjectsPage() {
  const [selectedCategory, setSelectedCategory] = useState<FilterOption>('All');

  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'All') return PROJECTS;
    return PROJECTS.filter((project) =>
      project.categories.includes(selectedCategory)
    );
  }, [selectedCategory]);

  return (
    <>
      <section className="page-intro">
        <div className="container">
          <span className="index-tag">02 / Projects</span>
          <h1>Projects &amp; Case Studies</h1>
          <p className="page-intro-lead">
            A mix of active web development learning projects, technical experiments,
            and reserved slots for upcoming 3D prop and gameplay work. Status labels
            reflect current progress honestly.
          </p>
        </div>
      </section>

      <section className="section-block">
        <div className="container">
          <div className="filter-bar">
            <div className="filter-pills" role="group" aria-label="Filter projects by category">
              {FILTER_OPTIONS.map((category) => (
                <button
                  key={category}
                  type="button"
                  className={`filter-btn ${selectedCategory === category ? 'active' : ''}`}
                  aria-pressed={selectedCategory === category}
                  onClick={() => setSelectedCategory(category)}
                >
                  {category}
                </button>
              ))}
            </div>
            <span className="mono-label">
              Showing {filteredProjects.length} of {PROJECTS.length} entries
            </span>
          </div>

          {filteredProjects.length > 0 ? (
            <div className="projects-grid">
              {filteredProjects.map((project) => (
                <ProjectCard key={project.id} project={project} showTools />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <h3>No projects in &ldquo;{selectedCategory}&rdquo; yet</h3>
              <p>
                Nothing has been published under this category yet. Select another
                filter to view current learning projects and upcoming slots.
              </p>
              <div style={{ marginTop: '1.25rem' }}>
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() => setSelectedCategory('All')}
                >
                  Show all projects
                </button>
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}

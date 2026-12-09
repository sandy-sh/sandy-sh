import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import type { ProjectItem, ProjectStatus } from '../types/portfolio';
import { VisualFrame } from './VisualFrame';

function getStatusBadgeClass(status: ProjectStatus): string {
  if (status === 'Completed') return 'status-badge status-badge--live';
  if (status === 'In Progress' || status === 'Learning Project' || status === 'Experiment') {
    return 'status-badge status-badge--wip';
  }
  return 'status-badge status-badge--draft';
}

export function ProjectCard({
  project,
  showTools = false,
}: {
  project: ProjectItem;
  showTools?: boolean;
}) {
  return (
    <article className="project-card">
      <div className="project-card-media">
        <VisualFrame
          src={project.coverMedia.src}
          alt={project.coverMedia.alt}
          placeholderLabel={project.coverMedia.placeholderLabel}
          frameTitle={`PRJ-${project.indexNumber} // ${project.primaryCategory.toUpperCase()}`}
          aspect={project.coverMedia.aspect ?? '16-10'}
        />
      </div>

      <div className="project-card-body">
        <div className="project-card-top">
          <span className="mono-label">
            {project.indexNumber} / {project.primaryCategory}
          </span>
          <span className={getStatusBadgeClass(project.status)}>{project.status}</span>
        </div>

        <h3 className="project-card-title">
          <Link to={`/projects/${project.slug}`} className="project-card-link">
            {project.title}
          </Link>
        </h3>

        <p className="project-card-desc">{project.shortDescription}</p>

        <div className="project-card-tags">
          {showTools
            ? project.tools.map((tool) => (
                <span key={tool} className="meta-tag">
                  {tool}
                </span>
              ))
            : project.tags.map((tag) => (
                <span key={tag} className="meta-tag">
                  {tag}
                </span>
              ))}
        </div>

        <div className="project-card-footer">
          <span>Read Case Study</span>
          <ArrowUpRight size={15} aria-hidden="true" />
        </div>
      </div>
    </article>
  );
}

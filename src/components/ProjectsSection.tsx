import { useState } from 'react';
import { ArrowUpRight, ExternalLink } from 'lucide-react';
import { GithubIcon } from './BrandIcons';
import { PROJECTS, Project } from '../data/portfolio';

interface ProjectsSectionProps {
  onSelectProject: (p: Project) => void;
}

const FILTERS: { id: 'all' | Project['category']; label: string }[] = [
  { id: 'all', label: 'All Work' },
  { id: 'media', label: 'Audio & Media' },
  { id: 'fullstack', label: 'Full-Stack' },
  { id: 'utility', label: 'Utilities' },
];

export default function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const [filter, setFilter] = useState<'all' | Project['category']>('all');

  const visible = filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  return (
    <section id="projects" className="section">
      <div className="section-header">
        <div>
          <p className="eyebrow">Selected Work</p>
          <h2 className="section-title">Shipped Productions</h2>
        </div>
        <div className="filter-bar" role="tablist" aria-label="Filter projects">
          {FILTERS.map((f) => (
            <button
              key={f.id}
              type="button"
              role="tab"
              aria-selected={filter === f.id}
              className={`filter-btn ${filter === f.id ? 'active' : ''}`}
              onClick={() => setFilter(f.id)}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      <div className="projects-grid">
        {visible.map((project, idx) => (
          <article
            key={project.id}
            className={`project-card ${filter === 'all' && idx === 0 ? 'featured-wide' : ''}`}
            onClick={() => onSelectProject(project)}
          >
            <div className="project-thumb">
              <img src={project.image} alt={`${project.title} preview`} loading="lazy" />
              <div className="project-thumb-overlay" />
              <div className="project-badges">
                <span className="badge-cat">{project.categoryLabel}</span>
                <span className="badge-year">{project.year}</span>
              </div>
            </div>

            <div className="project-body">
              <h3 className="project-title">{project.title}</h3>
              <p className="project-sub">{project.subtitle}</p>
              <p className="project-summary">{project.summary}</p>

              <div className="project-tags">
                {project.tags.map((tag) => (
                  <span key={tag} className="tag">{tag}</span>
                ))}
              </div>

              <div className="project-footer">
                <span className="project-cta">
                  <span>View Case Study</span>
                  <ArrowUpRight size={15} />
                </span>
                <div className="project-ext-links" onClick={(e) => e.stopPropagation()}>
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="icon-circle-link"
                      aria-label={`${project.title} GitHub repository`}
                    >
                      <GithubIcon size={15} />
                    </a>
                  )}
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="icon-circle-link"
                      aria-label={`${project.title} live demo`}
                    >
                      <ExternalLink size={15} />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

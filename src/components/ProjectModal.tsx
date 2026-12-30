import { useEffect, useState } from 'react';
import { ExternalLink, X } from 'lucide-react';
import { GithubIcon } from './BrandIcons';
import { Project } from '../data/portfolio';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

type TabKey = 'overview' | 'technical' | 'metrics' | 'docs';

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  const [tab, setTab] = useState<TabKey>('overview');

  useEffect(() => {
    setTab('overview');
  }, [project]);

  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-label={project.title}>
      <div className="modal-dialog" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="modal-close" onClick={onClose} aria-label="Close modal">
          <X size={18} />
        </button>

        <div className="modal-hero">
          <img src={project.image} alt={project.title} />
          <div className="project-thumb-overlay" />
        </div>

        <div className="modal-content">
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-start', gap: 16 }}>
            <div>
              <p className="eyebrow" style={{ marginBottom: 8 }}>{project.categoryLabel} · {project.year}</p>
              <h2 className="section-title" style={{ fontSize: 'clamp(1.9rem, 3.5vw, 2.8rem)' }}>{project.title}</h2>
              <p style={{ color: 'var(--gold)', fontFamily: 'var(--font-mono)', fontSize: '0.86rem', marginTop: 4 }}>{project.subtitle}</p>
            </div>
            <div style={{ display: 'flex', gap: 10 }}>
              {project.githubUrl && (
                <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="btn btn-glass" style={{ padding: '10px 18px', fontSize: '0.84rem' }}>
                  <GithubIcon size={15} />
                  <span>GitHub</span>
                </a>
              )}
              {project.liveUrl && (
                <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="btn btn-crimson" style={{ padding: '10px 18px', fontSize: '0.84rem' }}>
                  <ExternalLink size={15} />
                  <span>Live Demo</span>
                </a>
              )}
            </div>
          </div>

          <div className="project-tags" style={{ marginTop: 18 }}>
            {project.techStack.map((tech) => (
              <span key={tech} className="tag">{tech}</span>
            ))}
          </div>

          <div className="modal-tabs" role="tablist">
            {(['overview', 'technical', 'metrics', 'docs'] as TabKey[]).map((key) => (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={tab === key}
                className={`modal-tab ${tab === key ? 'active' : ''}`}
                onClick={() => setTab(key)}
              >
                {key.charAt(0).toUpperCase() + key.slice(1)}
              </button>
            ))}
          </div>

          {tab === 'overview' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
              <p style={{ color: 'var(--text-muted)', lineHeight: 1.7 }}>{project.description}</p>
              <div>
                <h3 className="skill-group-title">Key Features</h3>
                <ul style={{ paddingLeft: 18, color: 'rgba(245,246,248,0.88)', display: 'grid', gap: 8 }}>
                  {project.features.map((f) => <li key={f}>{f}</li>)}
                </ul>
              </div>
              <div>
                <h3 className="skill-group-title">Challenges &amp; Solutions</h3>
                <ul style={{ paddingLeft: 18, color: 'var(--text-muted)', display: 'grid', gap: 8 }}>
                  {project.challenges.map((c) => <li key={c}>{c}</li>)}
                </ul>
              </div>
            </div>
          )}

          {tab === 'technical' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
              <div>
                <h3 className="skill-group-title">Implementation Approach</h3>
                <p style={{ color: 'var(--text-muted)', lineHeight: 1.7 }}>{project.implementation.approach}</p>
              </div>
              <div>
                <h3 className="skill-group-title">Architecture</h3>
                <p style={{ color: 'rgba(245,246,248,0.88)', padding: '14px 18px', borderRadius: 12, background: 'rgba(255,255,255,0.04)', border: '1px solid var(--border)' }}>
                  {project.architecture}
                </p>
              </div>
              <div>
                <h3 className="skill-group-title">Technology Choices</h3>
                <div style={{ display: 'grid', gap: 10 }}>
                  {project.implementation.technologies.map((tech) => (
                    <div key={tech.name} style={{ padding: '12px 16px', borderRadius: 12, background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border)' }}>
                      <strong style={{ color: '#fff', display: 'block', marginBottom: 2 }}>{tech.name}</strong>
                      <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>{tech.reason}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {tab === 'metrics' && (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))', gap: 16 }}>
              {project.metrics.map((m) => (
                <div key={m.label} style={{ padding: 20, borderRadius: 16, background: 'rgba(255,255,255,0.04)', border: '1px solid var(--border)' }}>
                  <div className="stat-value" style={{ fontSize: '2.2rem' }}>{m.value}</div>
                  <div style={{ fontWeight: 600, color: '#fff', marginTop: 4 }}>{m.label}</div>
                  {m.description && <div style={{ color: 'var(--text-dim)', fontSize: '0.82rem', marginTop: 4 }}>{m.description}</div>}
                </div>
              ))}
            </div>
          )}

          {tab === 'docs' && (
            <div style={{ display: 'grid', gap: 16 }}>
              <div style={{ padding: 18, borderRadius: 14, background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border)' }}>
                <h3 className="skill-group-title">Local Setup</h3>
                <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.86rem', color: 'rgba(245,246,248,0.88)' }}>{project.docs.setup}</p>
              </div>
              <div style={{ padding: 18, borderRadius: 14, background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border)' }}>
                <h3 className="skill-group-title">Usage</h3>
                <p style={{ color: 'var(--text-muted)' }}>{project.docs.usage}</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

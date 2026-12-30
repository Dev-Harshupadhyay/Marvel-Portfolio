import { useEffect, useState } from 'react';
import { ArrowUpRight, RotateCcw, Search, X } from 'lucide-react';
import { PROFILE, PROJECTS, Project } from '../data/portfolio';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onReplay: () => void;
  onSelectProject: (p: Project) => void;
}

interface CmdEntry {
  id: string;
  label: string;
  hint: string;
  action: () => void;
}

export default function CommandPalette({
  open,
  onClose,
  onReplay,
  onSelectProject,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (!open) {
      setQuery('');
      return;
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const entries: CmdEntry[] = [
    {
      id: 'replay',
      label: 'Replay Cinematic Intro',
      hint: 'Shortcut: R',
      action: () => {
        onClose();
        onReplay();
      },
    },
    { id: 'projects', label: 'Jump to Projects', hint: 'Section', action: () => { onClose(); document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' }); } },
    { id: 'about', label: 'Jump to About & Skills', hint: 'Section', action: () => { onClose(); document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' }); } },
    { id: 'contact', label: 'Jump to Contact', hint: 'Section', action: () => { onClose(); document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }); } },
    { id: 'resume', label: 'Open Resume', hint: 'External', action: () => { onClose(); window.open(PROFILE.resumeUrl, '_blank'); } },
    { id: 'github', label: 'Open GitHub Profile', hint: 'Dev-Harshupadhyay', action: () => { onClose(); window.open(PROFILE.githubUrl, '_blank'); } },
    { id: 'linkedin', label: 'Open LinkedIn Profile', hint: 'External', action: () => { onClose(); window.open(PROFILE.linkedinUrl, '_blank'); } },
    ...PROJECTS.map((p) => ({
      id: `proj-${p.id}`,
      label: `Project: ${p.title}`,
      hint: p.categoryLabel,
      action: () => {
        onClose();
        onSelectProject(p);
      },
    })),
  ];

  const q = query.trim().toLowerCase();
  const filtered = q
    ? entries.filter((e) => e.label.toLowerCase().includes(q) || e.hint.toLowerCase().includes(q))
    : entries;

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-label="Command palette">
      <div className="cmd-dialog" onClick={(e) => e.stopPropagation()}>
        <div className="cmd-input-wrap">
          <Search size={17} color="rgba(255,255,255,0.5)" />
          <input
            autoFocus
            className="cmd-input"
            placeholder="Search projects, jump to sections, replay intro..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button type="button" onClick={onClose} style={{ background: 'none', border: 'none', color: 'rgba(255,255,255,0.6)', cursor: 'pointer' }}>
            <X size={17} />
          </button>
        </div>

        <div className="cmd-list">
          {filtered.length === 0 && (
            <p style={{ padding: '18px 14px', color: 'var(--text-dim)', fontSize: '0.88rem' }}>
              No matching commands found.
            </p>
          )}
          {filtered.map((item) => (
            <button key={item.id} type="button" className="cmd-item" onClick={item.action}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
                {item.id === 'replay' ? <RotateCcw size={14} color="#f5a623" /> : <ArrowUpRight size={14} color="#ef232d" />}
                <span>{item.label}</span>
              </span>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.74rem', color: 'var(--text-dim)' }}>
                {item.hint}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

import { useEffect, useState } from 'react';
import { ArrowUpRight, Command, RotateCcw } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

interface NavbarProps {
  visible: boolean;
  onReplay: () => void;
  onOpenCmd: () => void;
}

export default function Navbar({ visible, onReplay, onOpenCmd }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 56);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`navbar ${visible ? 'visible' : ''} ${scrolled ? 'scrolled' : ''}`}>
      <a href="#hero" className="nav-brand" aria-label="Harsh Upadhyay Home">
        <span className="nav-plate-logo">HARSH</span>
        <span className="nav-brand-sub">.dev</span>
      </a>

      <nav className="nav-links" aria-label="Primary navigation">
        <a href="#projects" className="nav-link">Projects</a>
        <a href="#about" className="nav-link">About</a>
        <a href="#services" className="nav-link">Services</a>
        <a href="#faq" className="nav-link">FAQ</a>
        <a href="#contact" className="nav-link">Contact</a>
      </nav>

      <div className="nav-actions">
        <button type="button" onClick={onReplay} className="nav-icon-btn" title="Replay film intro (R)">
          <RotateCcw size={13} />
          <span>Intro</span>
          <kbd>R</kbd>
        </button>
        <button type="button" onClick={onOpenCmd} className="nav-icon-btn" title="Open Command Palette (Ctrl+K)">
          <Command size={13} />
          <kbd>Ctrl+K</kbd>
        </button>
        <a
          href={PROFILE.tallyUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-crimson"
          style={{ padding: '8px 18px', fontSize: '0.84rem' }}
        >
          <span>Let&apos;s talk</span>
          <ArrowUpRight size={14} />
        </a>
      </div>
    </header>
  );
}

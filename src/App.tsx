import { useCallback, useEffect, useState } from 'react';
import CinematicIntro from './cinema/CinematicIntro';
import Navbar from './components/Navbar';
import ProjectsSection from './components/ProjectsSection';
import ProjectModal from './components/ProjectModal';
import CommandPalette from './components/CommandPalette';
import {
  AboutSection,
  ContactSection,
  FaqSection,
  Footer,
  StatsStrip,
} from './components/PortfolioSections';
import { Project } from './data/portfolio';

export default function App() {
  const [replayTrigger, setReplayTrigger] = useState(0);
  const [introSettled, setIntroSettled] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [cmdOpen, setCmdOpen] = useState(false);

  const handleReplay = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    setIntroSettled(false);
    setReplayTrigger((n) => n + 1);
  }, []);

  // Global keyboard shortcuts: R to replay film intro, Ctrl/Cmd+K for Command Palette
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const typing =
        target?.tagName === 'INPUT' ||
        target?.tagName === 'TEXTAREA' ||
        target?.isContentEditable;

      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCmdOpen((prev) => !prev);
        return;
      }

      if (!typing && !selectedProject && !cmdOpen && (e.key === 'r' || e.key === 'R')) {
        handleReplay();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [handleReplay, selectedProject, cmdOpen]);

  return (
    <div className="app-shell">
      <Navbar
        visible={introSettled}
        onReplay={handleReplay}
        onOpenCmd={() => setCmdOpen(true)}
      />

      <main>
        <CinematicIntro
          replayTrigger={replayTrigger}
          onIntroStateChange={setIntroSettled}
        />

        <StatsStrip />
        <ProjectsSection onSelectProject={setSelectedProject} />
        <AboutSection />
        <FaqSection />
        <ContactSection />
      </main>

      <Footer onReplay={handleReplay} />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      <CommandPalette
        open={cmdOpen}
        onClose={() => setCmdOpen(false)}
        onReplay={handleReplay}
        onSelectProject={setSelectedProject}
      />
    </div>
  );
}

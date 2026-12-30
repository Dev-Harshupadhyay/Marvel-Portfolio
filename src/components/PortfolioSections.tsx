import { useState } from 'react';
import {
  ArrowUpRight,
  Download,
  Mail,
  MapPin,
  Plus,
  RotateCcw,
  Send,
} from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './BrandIcons';
import { FAQS, GITHUB_STATS, PROFILE, SERVICES, SKILLS } from '../data/portfolio';

export function StatsStrip() {
  return (
    <div className="stats-band" aria-label="2026 GitHub Activity Numbers">
      <div className="stats-grid">
        {GITHUB_STATS.map((item) => (
          <div key={item.label} className="stat-item">
            <div className="stat-value">{item.value}</div>
            <div className="stat-label">{item.label}</div>
            <div className="stat-sub">{item.sub}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function AboutSection() {
  return (
    <section id="about" className="section">
      <div className="section-header">
        <div>
          <p className="eyebrow">Behind The Screen</p>
          <h2 className="section-title">About Harsh</h2>
        </div>
        <p className="section-desc">
          Building practical web software from first principles — one real deployed URL at a time.
        </p>
      </div>

      <div className="about-grid">
        <div className="about-copy">
          {PROFILE.bioParagraphs.map((para, i) => (
            <p key={i}>{para}</p>
          ))}

          <div className="about-portrait-card">
            <img src="/assets/profile.webp" alt="Harsh Upadhyay portrait" />
            <div>
              <strong style={{ color: '#fff', fontSize: '1.05rem', display: 'block' }}>
                {PROFILE.name}
              </strong>
              <span style={{ color: 'var(--gold)', fontFamily: 'var(--font-mono)', fontSize: '0.78rem', display: 'block', marginTop: 2 }}>
                {PROFILE.education} · {PROFILE.location}
              </span>
              <span style={{ color: 'var(--text-dim)', fontSize: '0.82rem', display: 'block', marginTop: 4 }}>
                {PROFILE.signature}
              </span>
            </div>
          </div>
        </div>

        <div className="skills-panel">
          <div>
            <h3 className="skill-group-title">Software &amp; Full-Stack Stack</h3>
            <div className="skill-chips">
              {SKILLS.fullstack.map((s) => (
                <span key={s} className="skill-chip">{s}</span>
              ))}
            </div>
          </div>
          <div>
            <h3 className="skill-group-title">Currently Exploring</h3>
            <div className="skill-chips">
              {SKILLS.learning.map((s) => (
                <span key={s} className="skill-chip">{s}</span>
              ))}
            </div>
          </div>
          <div>
            <h3 className="skill-group-title">Shipping &amp; Ecosystem</h3>
            <div className="skill-chips">
              {SKILLS.tools.map((s) => (
                <span key={s} className="skill-chip">{s}</span>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div id="services" className="services-list">
        <div style={{ paddingBottom: 18 }}>
          <p className="eyebrow">Capabilities</p>
          <h3 className="section-title" style={{ fontSize: 'clamp(1.8rem, 3.2vw, 2.7rem)' }}>
            What I Build
          </h3>
        </div>
        {SERVICES.map((srv) => (
          <div key={srv.number} className="service-row">
            <span className="service-num">{srv.number}</span>
            <h4 className="service-title">{srv.title}</h4>
            <p className="service-desc">{srv.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function FaqSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section id="faq" className="section">
      <div className="section-header" style={{ justifyContent: 'center', textAlign: 'center' }}>
        <div>
          <p className="eyebrow" style={{ justifyContent: 'center' }}>Questions &amp; Answers</p>
          <h2 className="section-title">FAQ</h2>
        </div>
      </div>

      <div className="faq-list">
        {FAQS.map((item, idx) => {
          const isOpen = openIdx === idx;
          return (
            <div key={item.question} className={`faq-item ${isOpen ? 'open' : ''}`}>
              <button
                type="button"
                className="faq-trigger"
                aria-expanded={isOpen}
                onClick={() => setOpenIdx(isOpen ? null : idx)}
              >
                <span>{item.question}</span>
                <span className="faq-plus">
                  <Plus size={16} />
                </span>
              </button>
              <div className="faq-body">
                <p>{item.answer}</p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export function ContactSection() {
  return (
    <section id="contact" className="section">
      <div className="contact-card">
        <div>
          <p className="eyebrow">Get In Touch</p>
          <h2 className="section-title" style={{ marginBottom: 16 }}>Let&apos;s Build Something Real</h2>
          <p style={{ color: 'var(--text-muted)', maxWidth: 480, fontSize: '1rem', marginBottom: 28 }}>
            Open to internships, freelance web apps, music/media platforms, and ambitious collaborations. Drop a message and I&apos;ll reply within 24 hours.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
            <a href={PROFILE.tallyUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
              <span>Start a Conversation</span>
              <ArrowUpRight size={17} />
            </a>
            <a href={PROFILE.resumeUrl} target="_blank" rel="noopener noreferrer" className="btn btn-glass">
              <Download size={16} />
              <span>Resume</span>
            </a>
          </div>
        </div>

        <div className="contact-details">
          <a href={`mailto:${PROFILE.email}`} className="contact-row">
            <span className="contact-row-icon"><Mail size={19} /></span>
            <div>
              <span style={{ fontSize: '0.76rem', fontFamily: 'var(--font-mono)', color: 'var(--text-dim)', display: 'block' }}>EMAIL</span>
              <strong style={{ color: '#fff' }}>{PROFILE.email}</strong>
            </div>
          </a>
          <div className="contact-row">
            <span className="contact-row-icon"><MapPin size={19} /></span>
            <div>
              <span style={{ fontSize: '0.76rem', fontFamily: 'var(--font-mono)', color: 'var(--text-dim)', display: 'block' }}>LOCATION</span>
              <strong style={{ color: '#fff' }}>{PROFILE.location}</strong>
            </div>
          </div>
          <a href={PROFILE.telegramBotUrl} target="_blank" rel="noopener noreferrer" className="contact-row">
            <span className="contact-row-icon"><Send size={19} /></span>
            <div>
              <span style={{ fontSize: '0.76rem', fontFamily: 'var(--font-mono)', color: 'var(--text-dim)', display: 'block' }}>TELEGRAM BOT</span>
              <strong style={{ color: '#fff' }}>@TIMEPASSQ_BOT</strong>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}

export function Footer({ onReplay }: { onReplay: () => void }) {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <span className="nav-plate-logo">HARSH</span>
          <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
            Full-Stack Web Developer · Faridabad, India
          </span>
        </div>

        <div className="footer-social">
          <button type="button" onClick={onReplay} className="nav-icon-btn">
            <RotateCcw size={13} />
            <span>Replay Intro</span>
          </button>
          <a href={PROFILE.githubUrl} target="_blank" rel="noopener noreferrer" className="icon-circle-link" aria-label="GitHub">
            <GithubIcon size={16} />
          </a>
          <a href={PROFILE.linkedinUrl} target="_blank" rel="noopener noreferrer" className="icon-circle-link" aria-label="LinkedIn">
            <LinkedinIcon size={16} />
          </a>
          <a href={`mailto:${PROFILE.email}`} className="icon-circle-link" aria-label="Email">
            <Mail size={16} />
          </a>
        </div>
      </div>

      <div className="footer-bottom">
        <span>© 2026 {PROFILE.name}. All rights reserved.</span>
        <span>{PROFILE.signature}</span>
        <span>Made with craft in Faridabad · Press <kbd style={{ fontFamily: 'var(--font-mono)' }}>R</kbd> to replay film</span>
      </div>
    </footer>
  );
}

import { PROFILE } from '../data/portfolioData';

export function Footer() {
  return (
    <footer className="bg-light-inverse-surface border-t border-dark-outline-variant text-light-inverse-on-surface py-6">
      <div className="max-w-7xl mx-auto px-5 sm:px-gutter-lg flex flex-col sm:flex-row items-center justify-between gap-3">
        <p className="font-mono text-mono-sm text-light-inverse-on-surface/80">
          © 2026 {PROFILE.name} · {PROFILE.location}
        </p>
        <div className="flex items-center gap-5 font-mono text-mono-sm text-light-inverse-on-surface/80">
          <a href="#projects" className="hover:text-light-inverse-on-surface transition-colors">
            Projects
          </a>
          <a href="#skills" className="hover:text-light-inverse-on-surface transition-colors">
            Skills
          </a>
          <a href="#background" className="hover:text-light-inverse-on-surface transition-colors">
            Credentials
          </a>
          <a href="#hero" className="hover:text-light-inverse-on-surface transition-colors">
            Back to top
          </a>
        </div>
      </div>
    </footer>
  );
}

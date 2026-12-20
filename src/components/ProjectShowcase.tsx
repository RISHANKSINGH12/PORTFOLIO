import {
  Activity,
  ArrowUpRight,
  BellRing,
  Check,
  CheckCircle2,
  CloudCog,
  Copy,
  HeartPulse,
  KeyRound,
  Lock,
  MonitorCheck,
  RefreshCw,
  RotateCcw,
  ScanText,
  SearchCheck,
  ShieldCheck,
  Smartphone,
  Stethoscope,
  Waves,
} from 'lucide-react';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { KeyboardEvent } from 'react';
import {
  PROJECTS,
  STACK_FILTERS,
  type ProjectIconName,
  type StackFilter,
} from '../data/portfolioData';
import { useClipboardCopy, useMagneticHandlers } from '../hooks/useMotionEffects';

function ProjectIcon({
  name,
  className,
}: {
  name: ProjectIconName;
  className?: string;
}) {
  switch (name) {
    case 'lock':
      return <Lock className={className} aria-hidden="true" />;
    case 'stream':
      return <Waves className={className} aria-hidden="true" />;
    case 'monitoring':
      return <MonitorCheck className={className} aria-hidden="true" />;
    case 'cloud-sync':
      return <CloudCog className={className} aria-hidden="true" />;
    case 'shield-check':
      return <ShieldCheck className={className} aria-hidden="true" />;
    case 'key-round':
      return <KeyRound className={className} aria-hidden="true" />;
    case 'scan-text':
      return <ScanText className={className} aria-hidden="true" />;
    case 'activity':
      return <Activity className={className} aria-hidden="true" />;
    case 'search-check':
      return <SearchCheck className={className} aria-hidden="true" />;
    case 'rotate-ccw':
      return <RotateCcw className={className} aria-hidden="true" />;
    case 'heart-pulse':
      return <HeartPulse className={className} aria-hidden="true" />;
    case 'bell-ring':
      return <BellRing className={className} aria-hidden="true" />;
    case 'smartphone':
      return <Smartphone className={className} aria-hidden="true" />;
    case 'refresh-cw':
      return <RefreshCw className={className} aria-hidden="true" />;
    case 'stethoscope':
      return <Stethoscope className={className} aria-hidden="true" />;
  }
}

export function ProjectShowcase() {
  const [activeFilter, setActiveFilter] = useState<StackFilter>('all');
  const [selectedId, setSelectedId] = useState<string>(PROJECTS[0].id);
  const [displayedId, setDisplayedId] = useState<string>(PROJECTS[0].id);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const transitionTimerRef = useRef<number | null>(null);
  const magnetic = useMagneticHandlers(6, 4);
  const { copiedKey, copy } = useClipboardCopy();

  const visibleProjects = useMemo(() => {
    if (activeFilter === 'all') return PROJECTS;
    return PROJECTS.filter((project) => project.stackFilters.includes(activeFilter));
  }, [activeFilter]);

  const selectProject = useCallback(
    (nextId: string) => {
      if (nextId === selectedId && nextId === displayedId) return;
      setSelectedId(nextId);
      setIsTransitioning(true);
      if (transitionTimerRef.current) {
        window.clearTimeout(transitionTimerRef.current);
      }
      transitionTimerRef.current = window.setTimeout(() => {
        setDisplayedId(nextId);
        setIsTransitioning(false);
      }, 120);
    },
    [displayedId, selectedId]
  );

  useEffect(() => {
    return () => {
      if (transitionTimerRef.current) {
        window.clearTimeout(transitionTimerRef.current);
      }
    };
  }, []);

  const handleFilterChange = (filter: StackFilter) => {
    setActiveFilter(filter);
    const matching =
      filter === 'all'
        ? PROJECTS
        : PROJECTS.filter((project) => project.stackFilters.includes(filter));
    if (matching.length > 0 && !matching.some((p) => p.id === selectedId)) {
      selectProject(matching[0].id);
    }
  };

  const handleListboxKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (visibleProjects.length === 0) return;
    const currentIndex = visibleProjects.findIndex((p) => p.id === selectedId);
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      const next = visibleProjects[(currentIndex + 1) % visibleProjects.length];
      selectProject(next.id);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      const prev =
        visibleProjects[(currentIndex - 1 + visibleProjects.length) % visibleProjects.length];
      selectProject(prev.id);
    }
  };

  const activeProject =
    PROJECTS.find((project) => project.id === displayedId) ?? visibleProjects[0] ?? PROJECTS[0];

  return (
    <section
      id="projects"
      className="max-w-7xl mx-auto px-5 sm:px-gutter-lg py-16 lg:py-20"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
        <div className="flex flex-col gap-2">
          <span className="font-mono text-mono-sm text-light-secondary">
            Software &amp; Cloud Architecture
          </span>
          <h2 className="font-headline text-headline-lg text-light-on-surface text-balance">
            Interactive System Showcase
          </h2>
        </div>
        <p className="font-body text-body-md text-light-on-surface-variant max-w-md">
          Filter by stack to inspect production-oriented software engineering, AWS infrastructure
          patterns, and deployment pipelines.
        </p>
      </div>

      {/* Dynamic Tech Stack Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
        <div
          className="inline-flex flex-wrap items-center gap-1 p-1.5 rounded-lg bg-light-surface-container border border-light-outline-variant"
          role="group"
          aria-label="Filter projects by tech stack"
        >
          {STACK_FILTERS.map((filter) => {
            const isActive = activeFilter === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => handleFilterChange(filter.id)}
                className={`px-3.5 py-2 rounded font-body text-label-md transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary ${
                  isActive
                    ? 'bg-light-primary text-light-on-primary'
                    : 'text-light-on-surface-variant hover:text-light-on-surface hover:bg-light-surface-container-low'
                }`}
              >
                {filter.label}
              </button>
            );
          })}
        </div>
        <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
          Showing {visibleProjects.length} of {PROJECTS.length} systems
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Pane: Selectable Project List */}
        <div
          className="lg:col-span-5 flex flex-col gap-4"
          role="listbox"
          aria-label="Featured projects"
          onKeyDown={handleListboxKeyDown}
        >
          {visibleProjects.map((project) => {
            const isSelected = selectedId === project.id;
            const accentText =
              project.accent === 'secondary' ? 'text-light-secondary' : 'text-light-primary';

            return (
              <button
                key={project.id}
                type="button"
                role="option"
                aria-selected={isSelected}
                onClick={() => selectProject(project.id)}
                onMouseMove={magnetic.onMouseMove}
                onMouseLeave={magnetic.onMouseLeave}
                className={`magnetic-card text-left p-5 sm:p-6 rounded-lg flex flex-col gap-2.5 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary ${
                  isSelected
                    ? 'bg-light-surface-container-lowest border-2 border-light-primary'
                    : 'bg-light-surface-container-low border border-light-outline-variant hover:border-light-primary'
                }`}
              >
                <div className="flex items-center justify-between gap-3">
                  <span
                    className={`font-mono text-[11px] font-bold ${
                      isSelected ? 'text-light-primary' : 'text-light-on-surface-variant'
                    }`}
                  >
                    {project.categoryLabel}
                  </span>
                  <ProjectIcon
                    name={project.icon}
                    className={`w-4 h-4 shrink-0 ${
                      isSelected ? 'text-light-primary' : 'text-light-on-surface-variant'
                    }`}
                  />
                </div>

                <h3 className="font-headline text-headline-sm text-light-on-surface">
                  {project.shortTitle}
                </h3>

                <p className="font-body text-body-sm text-light-on-surface-variant">
                  {project.summary}
                </p>

                {project.cardBullets && (
                  <ul className="flex flex-col gap-1.5 pt-1 font-body text-body-sm text-light-on-surface-variant">
                    {project.cardBullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2">
                        <Check
                          className={`w-4 h-4 shrink-0 mt-0.5 ${accentText}`}
                          aria-hidden="true"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}

                <p className="font-mono text-[11px] text-light-on-surface-variant pt-1">
                  {project.cardTags.join(' · ')}
                </p>
              </button>
            );
          })}
        </div>

        {/* Right Pane: Live Architecture & Metrics Inspector */}
        <div
          className="lg:col-span-7 lg:sticky lg:top-24 parallax-layer"
          data-parallax-speed="0.015"
        >
          <article
            id="project-inspector-panel"
            style={{ opacity: isTransitioning ? 0.35 : 1 }}
            className="p-6 sm:p-8 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant flex flex-col gap-6 transition-opacity duration-150"
          >
            <header className="flex flex-wrap items-start justify-between gap-4 pb-5 border-b border-light-outline-variant">
              <div className="flex flex-col gap-1.5">
                <span className="font-mono text-mono-sm text-light-secondary">
                  {activeProject.inspectorTag}
                </span>
                <h3 className="font-headline text-headline-md text-light-on-surface text-balance">
                  {activeProject.fullTitle}
                </h3>
              </div>
              <a
                href={activeProject.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded bg-light-primary text-light-on-primary font-body text-label-lg transition-transform duration-150 hover:-translate-y-0.5 hover:bg-light-primary-container whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              >
                <span>View on GitHub</span>
                <ArrowUpRight
                  className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </header>

            {/* Dark Terminal Telemetry Readout */}
            <div className="px-4 py-3 rounded bg-light-inverse-surface text-light-inverse-on-surface border border-dark-outline-variant flex flex-wrap items-center justify-between gap-3 font-mono text-mono-sm">
              <div className="flex items-center gap-2 min-w-0">
                <span className="text-light-inverse-primary shrink-0">$</span>
                <span className="opacity-95 truncate">{activeProject.cliCommand}</span>
              </div>
              <div className="flex items-center gap-3 shrink-0">
                <span className="text-light-inverse-primary tabular-nums text-[11px]">
                  {activeProject.statusText}
                </span>
                <button
                  type="button"
                  onClick={() => copy(`cli-${activeProject.id}`, activeProject.cliCommand)}
                  aria-label="Copy command"
                  className="inline-flex items-center gap-1 px-2 py-1 rounded bg-dark-surface-container-high text-light-inverse-on-surface hover:text-light-inverse-primary transition-colors text-[11px] whitespace-nowrap focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-inverse-primary"
                >
                  {copiedKey === `cli-${activeProject.id}` ? (
                    <>
                      <Check className="w-3 h-3 text-dark-secondary" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3 h-3" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Interactive Architecture Pipeline Visual */}
            <div className="p-4 sm:p-5 rounded-lg bg-light-surface-container-low border border-light-outline-variant">
              <p className="font-mono text-[11px] text-light-on-surface-variant mb-3">
                Data &amp; Control Flow
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-stretch">
                {activeProject.pipeline.map((step, index) => (
                  <div
                    key={step.title}
                    className="p-3.5 rounded bg-light-surface-container-lowest border border-light-outline-variant flex items-center gap-3"
                  >
                    <ProjectIcon
                      name={step.icon}
                      className={`w-5 h-5 shrink-0 ${
                        index === 1 && activeProject.accent === 'primary'
                          ? 'text-light-secondary'
                          : 'text-light-primary'
                      }`}
                    />
                    <div className="min-w-0">
                      <p className="font-body text-label-md text-light-on-surface truncate">
                        {step.title}
                      </p>
                      <p className="font-mono text-[11px] text-light-on-surface-variant truncate">
                        {step.subtitle}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Engineering Decisions */}
            <div className="flex flex-col gap-3">
              <p className="font-mono text-[11px] text-light-on-surface-variant">
                Key Engineering Decisions
              </p>
              <ul className="flex flex-col gap-2.5 font-body text-body-md text-light-on-surface-variant">
                {activeProject.decisions.map((decision) => (
                  <li key={decision} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="w-4 h-4 text-light-primary shrink-0 mt-1"
                      aria-hidden="true"
                    />
                    <span>{decision}</span>
                  </li>
                ))}
              </ul>
            </div>

            <footer className="pt-4 border-t border-light-outline-variant flex flex-wrap items-center justify-between gap-3">
              <p className="font-mono text-mono-sm text-light-on-surface">
                {activeProject.stack.join(' · ')}
              </p>
            </footer>
          </article>
        </div>
      </div>
    </section>
  );
}

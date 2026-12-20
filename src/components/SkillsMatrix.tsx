import { useMemo, useState } from 'react';
import {
  SKILLS,
  SKILL_DOMAINS,
  SKILL_LEVELS,
  type SkillDomain,
} from '../data/portfolioData';
import { useMagneticHandlers } from '../hooks/useMotionEffects';

export function SkillsMatrix() {
  const [activeDomain, setActiveDomain] = useState<SkillDomain>('all');
  const [minLevel, setMinLevel] = useState<number>(0);

  const magnetic = useMagneticHandlers(6, 5);

  const filteredSkills = useMemo(() => {
    return SKILLS.filter((skill) => {
      const domainMatch = activeDomain === 'all' || skill.domain === activeDomain;
      const levelMatch = skill.proficiency >= minLevel;
      return domainMatch && levelMatch;
    });
  }, [activeDomain, minLevel]);

  const resetFilters = () => {
    setActiveDomain('all');
    setMinLevel(0);
  };

  return (
    <section
      id="skills"
      className="bg-light-surface-container-low border-y border-light-outline-variant py-16 lg:py-20"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-gutter-lg flex flex-col gap-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="flex flex-col gap-2">
            <span className="font-mono text-mono-sm text-light-secondary">
              Technical Capabilities
            </span>
            <h2 className="font-headline text-headline-lg text-light-on-surface text-balance">
              Skills &amp; Architecture Matrix
            </h2>
          </div>
          <p className="font-body text-body-md text-light-on-surface-variant max-w-md">
            Filter by engineering domain or proficiency threshold to evaluate stack depth across
            production prototypes.
          </p>
        </div>

        {/* Dual Filter Controls: Domain + Proficiency */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 p-4 sm:p-5 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="font-mono text-[11px] text-light-on-surface-variant mr-1">
              Domain:
            </span>
            <div
              className="inline-flex flex-wrap gap-1.5"
              role="group"
              aria-label="Filter skills by domain"
            >
              {SKILL_DOMAINS.map((domain) => {
                const isActive = activeDomain === domain.id;
                return (
                  <button
                    key={domain.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setActiveDomain(domain.id)}
                    className={`px-3 py-1.5 rounded font-body text-label-md transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary ${
                      isActive
                        ? 'bg-light-primary text-light-on-primary'
                        : 'bg-light-surface-container text-light-on-surface-variant hover:text-light-on-surface'
                    }`}
                  >
                    {domain.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between lg:justify-end gap-3">
            <div
              className="flex flex-wrap items-center gap-1.5"
              role="group"
              aria-label="Filter skills by proficiency"
            >
              <span className="font-mono text-[11px] text-light-on-surface-variant mr-1">
                Level:
              </span>
              {SKILL_LEVELS.map((level) => {
                const isActive = minLevel === level.value;
                return (
                  <button
                    key={level.value}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setMinLevel(level.value)}
                    className={`px-3 py-1.5 rounded font-mono text-mono-sm tabular-nums transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-secondary ${
                      isActive
                        ? 'bg-light-secondary text-light-on-secondary'
                        : 'bg-light-surface-container text-light-on-surface-variant hover:text-light-on-surface'
                    }`}
                  >
                    {level.label}
                  </button>
                );
              })}
            </div>
            <span className="font-mono text-mono-sm text-light-primary tabular-nums pl-2 whitespace-nowrap">
              {filteredSkills.length} / {SKILLS.length}
            </span>
          </div>
        </div>

        {/* Unified Interactive Skills Grid */}
        {filteredSkills.length === 0 ? (
          <div className="p-10 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant text-center flex flex-col items-center gap-3">
            <p className="font-body text-body-md text-light-on-surface-variant">
              No skills match the selected domain and proficiency threshold.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="px-4 py-2 rounded bg-light-primary text-light-on-primary font-body text-label-md hover:bg-light-primary-container transition-colors"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredSkills.map((skill) => {
              const isSecondary = skill.accent === 'secondary';
              return (
                <article
                  key={skill.id}
                  onMouseMove={magnetic.onMouseMove}
                  onMouseLeave={magnetic.onMouseLeave}
                  className="magnetic-card p-5 sm:p-6 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant hover:border-light-primary flex flex-col gap-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`font-mono text-[11px] font-bold ${
                        isSecondary ? 'text-light-secondary' : 'text-light-primary'
                      }`}
                    >
                      {skill.categoryLabel}
                    </span>
                    <span
                      className={`font-mono text-mono-sm tabular-nums font-bold ${
                        isSecondary ? 'text-light-secondary' : 'text-light-primary'
                      }`}
                    >
                      {skill.proficiency}%
                    </span>
                  </div>
                  <h3 className="font-body text-title-md text-light-on-surface">{skill.name}</h3>
                  <div
                    className="h-2 rounded-full bg-light-surface-container-high overflow-hidden"
                    role="progressbar"
                    aria-valuenow={skill.proficiency}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-label={`${skill.name} proficiency`}
                  >
                    <div
                      className={`skill-bar-fill h-full rounded-full ${
                        isSecondary ? 'bg-light-secondary' : 'bg-light-primary'
                      }`}
                      style={{ transform: `scaleX(${skill.proficiency / 100})` }}
                    />
                  </div>
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    {skill.description}
                  </p>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}

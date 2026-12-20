import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { useMagneticHandlers } from '../hooks/useMotionEffects';
import { TelemetryTerminal } from './TelemetryTerminal';

export function HeroSection() {
  const primaryMagnetic = useMagneticHandlers(8, 6);
  const secondaryMagnetic = useMagneticHandlers(8, 6);

  return (
    <section
      id="hero"
      className="relative max-w-7xl mx-auto px-5 sm:px-gutter-lg pt-10 pb-16 lg:pt-20 lg:pb-20"
    >
      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
        {/* Left Column: Editorial Intro & Primary CTAs */}
        <div
          className="lg:col-span-7 flex flex-col justify-center gap-6 parallax-layer"
          data-parallax-speed="0.02"
        >
          <p className="hero-stagger-1 font-mono text-mono-sm text-light-on-surface-variant flex flex-wrap items-center gap-x-2.5 gap-y-1">
            <span className="text-light-secondary font-bold">{PROFILE.availability}</span>
            <span aria-hidden="true" className="text-light-outline">
              ·
            </span>
            <span className="text-light-primary tabular-nums">{PROFILE.credentialsSummary}</span>
          </p>

          <h1 className="hero-stagger-2 font-headline text-display-lg text-light-on-surface text-balance">
            Engineering{' '}
            <span className="text-light-primary underline decoration-light-outline-variant decoration-2 underline-offset-8">
              Resilient
            </span>{' '}
            Cloud &amp;{' '}
            <span className="text-light-secondary whitespace-nowrap underline decoration-light-outline-variant decoration-2 underline-offset-8">
              Real-Time
            </span>{' '}
            Systems.
          </h1>

          <p className="hero-stagger-3 font-body text-body-lg text-light-on-surface-variant max-w-prose">
            I’m <span className="font-semibold text-light-on-surface">{PROFILE.name}</span>—a
            Software Development &amp; AWS Cloud Architecture engineer specializing in Java,
            Spring Boot, Apache Kafka, and automated deployment pipelines. I design fault-tolerant
            cloud infrastructure, secure backend services, and low-latency streaming systems.
          </p>

          <div className="hero-stagger-4 flex flex-wrap items-center gap-4 pt-2">
            <a
              href="#projects"
              onMouseMove={primaryMagnetic.onMouseMove}
              onMouseLeave={primaryMagnetic.onMouseLeave}
              className="magnetic-card group inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded bg-light-primary text-light-on-primary font-body text-label-lg hover:bg-light-primary-container whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
            >
              <span>Inspect Selected Systems</span>
              <ArrowRight
                className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              onMouseMove={secondaryMagnetic.onMouseMove}
              onMouseLeave={secondaryMagnetic.onMouseLeave}
              className="magnetic-card inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant font-body text-label-lg hover:border-light-primary hover:text-light-primary whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
            >
              <span>LinkedIn Profile</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Right Column: Interactive Telemetry Terminal */}
        <aside
          className="lg:col-span-5 hero-stagger-4 parallax-layer flex flex-col"
          data-parallax-speed="-0.03"
        >
          <TelemetryTerminal />
        </aside>
      </div>
    </section>
  );
}

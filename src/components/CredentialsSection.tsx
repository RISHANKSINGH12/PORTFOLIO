import { BadgeCheck, Check, CloudCheck, Copy, Database, GraduationCap, Trophy } from 'lucide-react';
import {
  CERTIFICATIONS,
  EDUCATION,
  HACKATHONS,
  type CertificationItem,
} from '../data/portfolioData';
import { useClipboardCopy } from '../hooks/useMotionEffects';

function CertIcon({ icon, className }: { icon: CertificationItem['icon']; className: string }) {
  switch (icon) {
    case 'cloud':
      return <CloudCheck className={className} aria-hidden="true" />;
    case 'badge-check':
      return <BadgeCheck className={className} aria-hidden="true" />;
    case 'database':
      return <Database className={className} aria-hidden="true" />;
  }
}

export function CredentialsSection() {
  const { copiedKey, copy } = useClipboardCopy();

  return (
    <section
      id="background"
      className="max-w-7xl mx-auto px-5 sm:px-gutter-lg py-16 lg:py-20"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
        {/* Left Column: Verified Certifications */}
        <div className="lg:col-span-6 flex flex-col gap-6">
          <div className="flex flex-col gap-1.5">
            <span className="font-mono text-mono-sm text-light-secondary">
              AWS &amp; Cloud Architecture
            </span>
            <h2 className="font-headline text-headline-lg text-light-on-surface text-balance">
              Cloud &amp; Engineering Credentials
            </h2>
          </div>

          <div className="flex flex-col gap-4">
            {CERTIFICATIONS.map((cert) => {
              const isSecondary = cert.accent === 'secondary';
              const isCopied = copiedKey === cert.id;
              return (
                <article
                  key={cert.id}
                  className="p-5 sm:p-6 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant transition-all duration-150 hover:-translate-y-0.5 hover:border-light-primary flex flex-col gap-3"
                >
                  <header className="flex items-start justify-between gap-4">
                    <div className="flex flex-col gap-1">
                      <h3 className="font-body text-title-lg text-light-on-surface">
                        {cert.title}
                      </h3>
                      <p
                        className={`font-mono text-mono-sm tabular-nums ${
                          isSecondary ? 'text-light-secondary' : 'text-light-primary'
                        }`}
                      >
                        {cert.issuerLine}
                      </p>
                    </div>
                    <CertIcon
                      icon={cert.icon}
                      className={`w-5 h-5 shrink-0 mt-1 ${
                        isSecondary ? 'text-light-secondary' : 'text-light-primary'
                      }`}
                    />
                  </header>

                  {cert.description && (
                    <p className="font-body text-body-md text-light-on-surface-variant">
                      {cert.description}
                    </p>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-light-outline-variant">
                    <span className="font-mono text-[12px] text-light-on-surface-variant tabular-nums break-all">
                      {cert.credentialLabel}: {cert.credentialId}
                    </span>
                    <button
                      type="button"
                      onClick={() => copy(cert.id, cert.credentialId)}
                      className="inline-flex items-center gap-1.5 font-body text-label-md text-light-primary hover:underline whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary rounded-sm"
                    >
                      {isCopied ? (
                        <>
                          <Check className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Copy ID</span>
                        </>
                      )}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* Right Column: Education & Hackathons */}
        <div className="lg:col-span-6 flex flex-col gap-6">
          <div className="flex flex-col gap-1.5">
            <span className="font-mono text-mono-sm text-light-secondary">
              Academic &amp; Rapid Build
            </span>
            <h2 className="font-headline text-headline-lg text-light-on-surface text-balance">
              Education &amp; Hackathons
            </h2>
          </div>

          {/* Education Card */}
          <div className="p-5 sm:p-6 rounded-lg bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] font-bold text-light-primary">Education</span>
              <GraduationCap className="w-5 h-5 text-light-primary" aria-hidden="true" />
            </div>
            <div className="flex flex-col gap-1.5">
              <h3 className="font-body text-title-lg text-light-on-surface">{EDUCATION.degree}</h3>
              <p className="font-body text-body-md text-light-on-surface-variant">
                {EDUCATION.institution}
              </p>
              <p className="font-mono text-mono-sm text-light-on-surface tabular-nums pt-1">
                <span>{EDUCATION.graduation}</span>
                <span aria-hidden="true" className="mx-2 text-light-outline">
                  ·
                </span>
                <span>{EDUCATION.cgpa}</span>
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-light-outline-variant">
              {EDUCATION.schools.map((school) => (
                <div key={school.label}>
                  <p className="font-body text-label-md text-light-on-surface">{school.label}</p>
                  <p className="font-mono text-[12px] text-light-on-surface-variant tabular-nums mt-0.5">
                    {school.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Hackathons Card */}
          <div className="p-5 sm:p-6 rounded-lg bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] font-bold text-light-secondary">
                Hackathons
              </span>
              <Trophy className="w-5 h-5 text-light-secondary" aria-hidden="true" />
            </div>

            <div className="flex flex-col gap-4">
              {HACKATHONS.map((hack, idx) => (
                <div
                  key={hack.id}
                  className={
                    idx > 0 ? 'pt-4 border-t border-light-outline-variant flex flex-col gap-1' : 'flex flex-col gap-1'
                  }
                >
                  <h3 className="font-body text-title-md text-light-on-surface">{hack.title}</h3>
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    {hack.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

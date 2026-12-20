import { STACK_MARQUEE_ITEMS } from '../data/portfolioData';

export function StackMarquee() {
  return (
    <div
      className="border-y border-light-outline-variant bg-light-surface-container-low overflow-hidden py-4"
      aria-label="Core engineering stack"
    >
      <div className="marquee-track flex items-center gap-8">
        {[...STACK_MARQUEE_ITEMS, ...STACK_MARQUEE_ITEMS].map((item, idx) => (
          <div key={`${item}-${idx}`} className="flex items-center gap-8 shrink-0">
            <span className="font-mono text-mono-md text-light-on-surface whitespace-nowrap">
              {item}
            </span>
            <span className="text-light-secondary font-mono text-mono-md" aria-hidden="true">
              ·
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

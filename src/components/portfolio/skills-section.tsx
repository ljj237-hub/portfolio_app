import { skillCategories } from "@/lib/content/portfolio-data";
import { ScrollReveal } from "@/components/portfolio/scroll-reveal";

const accentBars = [
  "from-[color-mix(in_oklab,var(--accent)_55%,var(--foreground))]",
  "from-[color-mix(in_oklab,var(--accent)_40%,var(--muted))]",
  "from-[color-mix(in_oklab,var(--accent)_30%,var(--surface-elevated))]",
];

export function SkillsSection() {
  return (
    <section id="skills" className="border-b border-[var(--border)]">
      <ScrollReveal className="mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
        <p className="font-mono text-[0.65rem] uppercase tracking-[0.24em] text-[var(--muted)] sm:text-xs sm:tracking-[0.28em]">
          Skills
        </p>
        <h2 className="mt-3 text-[clamp(1.5rem,3vw+0.75rem,2.25rem)] font-semibold tracking-tight">
          기술 스택
        </h2>
        <div className="mt-10 grid gap-10 sm:mt-12 sm:gap-12 md:grid-cols-3">
          {skillCategories.map((cat, ci) => (
            <div key={cat.id}>
              <h3 className="font-mono text-xs uppercase tracking-wider text-[var(--muted)] sm:text-sm">
                {cat.label}
              </h3>
              <ul className="mt-5 space-y-5 sm:mt-6">
                {cat.items.map((item, ii) => {
                  const barClass = accentBars[(ci + ii) % accentBars.length];
                  return (
                    <li key={item.name}>
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className="text-base font-medium leading-snug text-[var(--foreground)] sm:text-sm"
                          title={item.hint}
                        >
                          {item.name}
                        </span>
                        <span className="shrink-0 font-mono text-xs text-[var(--muted)]">
                          {item.level}%
                        </span>
                      </div>
                      <div
                        className="mt-2 h-2 w-full overflow-hidden rounded-full bg-[var(--surface-elevated)] sm:h-1.5"
                        role="presentation"
                      >
                        <div
                          className={`h-full rounded-full bg-gradient-to-r ${barClass} to-transparent`}
                          style={{ width: `${item.level}%` }}
                        />
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </ScrollReveal>
    </section>
  );
}

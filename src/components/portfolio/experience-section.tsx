import { experienceItems } from "@/lib/content/portfolio-data";
import { ScrollReveal } from "@/components/portfolio/scroll-reveal";

export function ExperienceSection() {
  return (
    <section id="experience" className="border-b border-[var(--border)]">
      <ScrollReveal className="mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
        <p className="font-mono text-[0.65rem] uppercase tracking-[0.24em] text-[var(--muted)] sm:text-xs sm:tracking-[0.28em]">
          Experience
        </p>
        <h2 className="mt-3 text-[clamp(1.5rem,3vw+0.75rem,2.25rem)] font-semibold tracking-tight">
          경력
        </h2>
        <ol className="relative mt-10 space-y-10 border-l border-[var(--border)] pl-6 sm:mt-12 sm:space-y-12 sm:pl-8">
          {experienceItems.map((item) => (
            <li key={`${item.company}-${item.period}`} className="relative">
              <span
                className="absolute -left-[calc(0.25rem+1px)] top-2 h-2 w-2 -translate-x-1/2 rounded-full bg-[var(--foreground)] ring-4 ring-[var(--background)]"
                aria-hidden
              />
              <p className="font-mono text-[0.7rem] text-[var(--muted)] sm:text-xs">
                {item.period}
              </p>
              <h3 className="mt-1 text-lg font-semibold leading-snug sm:text-xl">
                {item.company}
              </h3>
              <p className="mt-0.5 text-base text-[var(--muted)] sm:text-sm">
                {item.role}
              </p>
              <ul className="mt-4 list-disc space-y-1.5 pl-4 text-[0.9375rem] leading-[1.65] text-[var(--muted)] sm:text-sm sm:leading-relaxed">
                {item.highlights.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </ScrollReveal>
    </section>
  );
}

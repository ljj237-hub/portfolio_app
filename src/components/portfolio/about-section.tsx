import { aboutContent } from "@/lib/content/portfolio-data";
import { ScrollReveal } from "@/components/portfolio/scroll-reveal";

export function AboutSection() {
  return (
    <section
      id="about"
      className="border-b border-[var(--border)] bg-[var(--surface)]"
    >
      <ScrollReveal className="mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
        <p className="font-mono text-[0.65rem] uppercase tracking-[0.24em] text-[var(--muted)] sm:text-xs sm:tracking-[0.28em]">
          About Me
        </p>
        <h2 className="mt-3 text-[clamp(1.5rem,3vw+0.75rem,2.25rem)] font-semibold tracking-tight">
          소개
        </h2>
        <p className="mt-6 max-w-2xl whitespace-pre-line text-base leading-[1.75] text-[var(--muted)] sm:text-[1.05rem]">
          {aboutContent.body}
        </p>
        <p className="mt-6 text-base font-medium leading-snug text-[var(--foreground)] sm:text-sm">
          {aboutContent.careerSummary}
        </p>
        <ul className="mt-8 flex flex-wrap gap-2" aria-label="핵심 키워드">
          {aboutContent.keywords.map((kw) => (
            <li
              key={kw}
              className="rounded-full border border-[var(--border)] bg-[var(--background)] px-3 py-1.5 text-xs font-medium leading-tight text-[var(--foreground)] sm:py-1"
            >
              {kw}
            </li>
          ))}
        </ul>
      </ScrollReveal>
    </section>
  );
}

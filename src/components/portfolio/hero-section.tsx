import { heroContent } from "@/lib/content/portfolio-data";

export function HeroSection() {
  return (
    <section
      id="hero"
      className="relative overflow-hidden border-b border-[var(--border)]"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_90%_70%_at_50%_-25%,color-mix(in_oklab,var(--accent)_20%,transparent),transparent)]" />
      <div className="relative mx-auto flex max-w-5xl flex-col gap-8 px-4 py-16 sm:gap-10 sm:px-6 sm:py-24 lg:px-8 lg:py-32">
        <div className="max-w-2xl space-y-5 sm:space-y-6">
          <p className="font-mono text-[0.65rem] uppercase tracking-[0.24em] text-[var(--muted)] sm:text-xs sm:tracking-[0.28em]">
            {heroContent.role}
          </p>
          <h1 className="text-balance font-semibold tracking-tight text-[clamp(1.875rem,6vw+0.25rem,3.75rem)] leading-[1.12]">
            {heroContent.name}
          </h1>
          <p className="max-w-xl text-base leading-[1.7] text-[var(--muted)] sm:text-lg sm:leading-relaxed md:text-xl">
            {heroContent.tagline}
          </p>
        </div>
        <div className="flex w-full flex-col gap-3 sm:max-w-none sm:flex-row sm:items-center">
          <a
            href="#projects"
            className="inline-flex min-h-12 w-full items-center justify-center rounded-full bg-[var(--foreground)] px-7 text-base font-medium text-[var(--background)] transition-opacity hover:opacity-90 sm:w-auto sm:text-sm"
          >
            프로젝트 보기
          </a>
          <a
            href="#contact"
            className="inline-flex min-h-12 w-full items-center justify-center rounded-full border border-[var(--border)] bg-transparent px-7 text-base font-medium text-[var(--foreground)] transition-colors hover:bg-[var(--surface-elevated)] sm:w-auto sm:text-sm"
          >
            연락하기
          </a>
        </div>
      </div>
    </section>
  );
}

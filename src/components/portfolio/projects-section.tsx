import { projects } from "@/lib/content/portfolio-data";
import { ProjectCard } from "@/components/portfolio/project-card";
import { ScrollReveal } from "@/components/portfolio/scroll-reveal";

export function ProjectsSection() {
  return (
    <section
      id="projects"
      className="border-b border-[var(--border)] bg-[var(--surface)]"
    >
      <ScrollReveal className="mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
        <p className="font-mono text-[0.65rem] uppercase tracking-[0.24em] text-[var(--muted)] sm:text-xs sm:tracking-[0.28em]">
          Projects
        </p>
        <h2 className="mt-3 text-[clamp(1.5rem,3vw+0.75rem,2.25rem)] font-semibold tracking-tight">
          프로젝트
        </h2>
        <div className="mt-10 grid gap-6 sm:mt-12 sm:gap-8 md:grid-cols-2">
          {projects.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </div>
      </ScrollReveal>
    </section>
  );
}

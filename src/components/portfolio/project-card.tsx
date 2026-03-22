import Image from "next/image";
import type { Project } from "@/lib/types/portfolio";

const gradientClasses = [
  "from-zinc-700 via-zinc-600 to-zinc-800",
  "from-neutral-700 via-stone-600 to-neutral-800",
  "from-slate-700 via-slate-600 to-slate-800",
];

interface ProjectCardProps {
  project: Project;
  index: number;
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  const grad = gradientClasses[index % gradientClasses.length];
  const hasImage = Boolean(project.imageUrl?.trim());

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] transition-shadow hover:shadow-lg hover:shadow-black/5 dark:hover:shadow-black/40">
      <div className="relative aspect-[16/10] overflow-hidden bg-[var(--surface-elevated)]">
        {hasImage ? (
          <Image
            src={project.imageUrl}
            alt=""
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            sizes="(max-width: 768px) 100vw, 50vw"
            loading="lazy"
          />
        ) : (
          <div
            className={`absolute inset-0 bg-gradient-to-br ${grad} opacity-90`}
            aria-hidden
          />
        )}
        <div className="absolute inset-0 bg-[var(--foreground)] opacity-0 transition-opacity duration-300 group-hover:opacity-[0.08]" />
      </div>
      <div className="flex flex-1 flex-col gap-3 p-4 sm:gap-3 sm:p-6">
        <h3 className="text-lg font-semibold leading-snug tracking-tight sm:text-xl">
          {project.title}
        </h3>
        <p className="flex-1 text-[0.9375rem] leading-[1.65] text-[var(--muted)] sm:text-sm sm:leading-relaxed">
          {project.description}
        </p>
        <ul className="flex flex-wrap gap-1.5" aria-label="기술 스택">
          {project.techStack.map((t) => (
            <li
              key={t}
              className="rounded-md bg-[var(--surface-elevated)] px-2 py-1 font-mono text-[11px] uppercase leading-tight tracking-wide text-[var(--muted)] sm:text-[10px]"
            >
              {t}
            </li>
          ))}
        </ul>
        <div className="flex flex-wrap gap-4 pt-1">
          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-11 text-base font-medium text-[var(--foreground)] underline-offset-4 hover:underline sm:min-h-0 sm:text-sm"
            >
              Live
            </a>
          ) : null}
          {project.githubUrl ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-11 text-base font-medium text-[var(--muted)] underline-offset-4 hover:text-[var(--foreground)] hover:underline sm:min-h-0 sm:text-sm"
            >
              GitHub
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
}

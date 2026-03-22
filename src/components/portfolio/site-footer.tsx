import { footerContent } from "@/lib/content/portfolio-data";

export function SiteFooter() {
  return (
    <footer className="border-t border-[var(--border)] bg-[var(--background)] pb-[env(safe-area-inset-bottom,0)]">
      <div className="mx-auto flex max-w-5xl flex-col gap-6 px-4 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-6 sm:py-12 lg:px-8">
        <p className="text-sm leading-relaxed text-[var(--muted)] sm:text-xs">
          {footerContent.copyright}
        </p>
        <nav aria-label="푸터 링크" className="flex flex-wrap gap-6 sm:gap-8">
          {footerContent.links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="inline-flex min-h-11 items-center text-sm font-medium text-[var(--muted)] underline-offset-4 hover:text-[var(--foreground)] hover:underline sm:min-h-0 sm:text-xs"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}

import { contactContent } from "@/lib/content/portfolio-data";
import { ContactForm } from "@/components/portfolio/contact-form";
import { ScrollReveal } from "@/components/portfolio/scroll-reveal";

export function ContactSection() {
  return (
    <section
      id="contact"
      className="border-b border-[var(--border)] bg-[var(--surface)]"
    >
      <ScrollReveal className="mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
        <p className="font-mono text-[0.65rem] uppercase tracking-[0.24em] text-[var(--muted)] sm:text-xs sm:tracking-[0.28em]">
          Contact
        </p>
        <h2 className="mt-3 text-[clamp(1.5rem,3vw+0.75rem,2.25rem)] font-semibold tracking-tight">
          연락처
        </h2>
        <p className="mt-4 max-w-2xl text-base leading-[1.7] text-[var(--muted)] sm:text-sm sm:leading-relaxed">
          협업·채용 문의는 아래 이메일 또는 폼으로 연락 주세요. 폼 제출 시
          기본 메일 클라이언트가 열립니다.
        </p>
        <p className="mt-6">
          <a
            href={`mailto:${contactContent.email}`}
            className="inline-flex min-h-11 items-center font-mono text-base font-medium text-[var(--foreground)] underline-offset-4 hover:underline sm:min-h-0 sm:text-sm"
          >
            {contactContent.email}
          </a>
        </p>
        <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-3">
          {contactContent.socials.map((s) => (
            <li key={s.href}>
              <a
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center text-base font-medium text-[var(--muted)] underline-offset-4 hover:text-[var(--foreground)] hover:underline sm:min-h-0 sm:text-sm"
              >
                {s.label}
              </a>
            </li>
          ))}
        </ul>
        <ContactForm email={contactContent.email} />
      </ScrollReveal>
    </section>
  );
}

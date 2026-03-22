"use client";

import { useCallback, useEffect, useId, useState } from "react";

const navItems = [
  { id: "hero", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
] as const;

export function SiteHeader() {
  const [activeId, setActiveId] = useState<string>("hero");
  const [mobileOpen, setMobileOpen] = useState(false);
  const menuId = useId();

  const scrollToId = useCallback((id: string) => {
    const el = document.getElementById(id);
    el?.scrollIntoView({ behavior: "smooth", block: "start" });
    setMobileOpen(false);
  }, []);

  useEffect(() => {
    const sectionEls = navItems
      .map((n) => document.getElementById(n.id))
      .filter(Boolean) as HTMLElement[];

    if (sectionEls.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) setActiveId(visible[0].target.id);
      },
      {
        rootMargin: "-32% 0px -48% 0px",
        threshold: [0, 0.1, 0.25, 0.5],
      },
    );

    for (const el of sectionEls) observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [mobileOpen]);

  const navButtonClass = (isActive: boolean) =>
    `min-h-11 min-w-[2.75rem] rounded-full px-3 py-2.5 text-sm transition-colors md:min-h-9 md:min-w-0 md:px-2.5 md:py-1.5 md:text-xs lg:text-sm ${
      isActive
        ? "bg-[var(--foreground)] text-[var(--background)]"
        : "text-[var(--muted)] hover:bg-[var(--surface-elevated)] hover:text-[var(--foreground)]"
    }`;

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--border)] bg-[color-mix(in_oklab,var(--background)_92%,transparent)] pt-[env(safe-area-inset-top,0)] backdrop-blur-md supports-[backdrop-filter]:bg-[color-mix(in_oklab,var(--background)_78%,transparent)]">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={() => scrollToId("hero")}
          className="min-h-11 shrink-0 font-mono text-[0.7rem] uppercase tracking-[0.2em] text-[var(--muted)] transition-colors hover:text-[var(--foreground)] sm:text-xs"
        >
          Portfolio
        </button>

        {/* 데스크톱·태블릿: 가로 네비 */}
        <nav
          className="hidden items-center justify-end gap-1 md:flex md:gap-2"
          aria-label="주요 섹션"
        >
          {navItems.map((item) => {
            const isActive = activeId === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToId(item.id)}
                className={navButtonClass(isActive)}
                aria-current={isActive ? "true" : undefined}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* 모바일: 동일 링크를 햄버거 패널로 */}
        <button
          type="button"
          className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface)] text-[var(--foreground)] md:hidden"
          onClick={() => setMobileOpen((o) => !o)}
          aria-expanded={mobileOpen}
          aria-controls={menuId}
          aria-label={mobileOpen ? "메뉴 닫기" : "메뉴 열기"}
        >
          {mobileOpen ? (
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden
            >
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          ) : (
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden
            >
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          )}
        </button>
      </div>

      {mobileOpen ? (
        <div
          id={menuId}
          className="fixed inset-x-0 bottom-0 top-[calc(3.5rem+env(safe-area-inset-top,0px))] z-40 overflow-y-auto border-t border-[var(--border)] bg-[var(--background)] px-4 py-4 pb-[max(1rem,env(safe-area-inset-bottom))] shadow-lg md:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="섹션 이동"
        >
          <nav className="mx-auto flex max-w-5xl flex-col gap-1" aria-label="주요 섹션">
            {navItems.map((item) => {
              const isActive = activeId === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToId(item.id)}
                  className={`${navButtonClass(isActive)} w-full text-left`}
                  aria-current={isActive ? "true" : undefined}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>
        </div>
      ) : null}
    </header>
  );
}

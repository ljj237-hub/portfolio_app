"use client";

import { useState, type FormEvent } from "react";

interface ContactFormProps {
  email: string;
}

function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

export function ContactForm({ email }: ContactFormProps) {
  const [name, setName] = useState("");
  const [from, setFrom] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);

    if (!name.trim()) {
      setError("이름을 입력해 주세요.");
      return;
    }
    if (!isValidEmail(from)) {
      setError("올바른 이메일 주소를 입력해 주세요.");
      return;
    }
    if (!message.trim() || message.trim().length < 8) {
      setError("메시지는 8자 이상 입력해 주세요.");
      return;
    }

    const subject = encodeURIComponent(`[Portfolio] ${name.trim()}`);
    const body = encodeURIComponent(
      `${message.trim()}\n\n---\n보낸 사람: ${from.trim()}`,
    );
    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
    setSent(true);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mt-8 grid gap-5 sm:grid-cols-2 sm:gap-4"
      noValidate
    >
      <label className="flex flex-col gap-2 sm:col-span-1">
        <span className="text-xs font-medium uppercase tracking-wider text-[var(--muted)]">
          이름
        </span>
        <input
          name="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          autoComplete="name"
          className="min-h-12 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-3 text-base text-[var(--foreground)] outline-none ring-[var(--ring)] transition-shadow placeholder:text-[var(--muted)] focus:ring-2 sm:min-h-11 sm:py-2.5 sm:text-sm"
          placeholder="이재중"
        />
      </label>
      <label className="flex flex-col gap-2 sm:col-span-1">
        <span className="text-xs font-medium uppercase tracking-wider text-[var(--muted)]">
          이메일
        </span>
        <input
          name="email"
          type="email"
          value={from}
          onChange={(e) => setFrom(e.target.value)}
          autoComplete="email"
          className="min-h-12 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-3 text-base text-[var(--foreground)] outline-none ring-[var(--ring)] transition-shadow placeholder:text-[var(--muted)] focus:ring-2 sm:min-h-11 sm:py-2.5 sm:text-sm"
          placeholder="you@example.com"
        />
      </label>
      <label className="flex flex-col gap-2 sm:col-span-2">
        <span className="text-xs font-medium uppercase tracking-wider text-[var(--muted)]">
          메시지
        </span>
        <textarea
          name="message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          rows={5}
          className="min-h-[10rem] resize-y rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-3 text-base leading-relaxed text-[var(--foreground)] outline-none ring-[var(--ring)] transition-shadow placeholder:text-[var(--muted)] focus:ring-2 sm:text-sm"
          placeholder="프로젝트 협업이나 문의 내용을 적어 주세요."
        />
      </label>

      {error ? (
        <p
          className="sm:col-span-2 text-base font-medium text-red-700 dark:text-red-300 sm:text-sm"
          role="alert"
        >
          {error}
        </p>
      ) : null}
      {sent && !error ? (
        <p className="sm:col-span-2 text-base leading-relaxed text-[var(--muted)] sm:text-sm">
          메일 앱이 열리면 전송을 완료해 주세요. 서버 연동 시에는 이 부분을 API
          호출로 바꿀 수 있습니다.
        </p>
      ) : null}

      <div className="sm:col-span-2">
        <button
          type="submit"
          className="min-h-12 w-full rounded-full bg-[var(--foreground)] px-8 py-3 text-base font-medium text-[var(--background)] transition-opacity hover:opacity-90 sm:w-auto sm:min-h-11 sm:px-6 sm:py-2.5 sm:text-sm"
        >
          메일로 보내기
        </button>
      </div>
    </form>
  );
}

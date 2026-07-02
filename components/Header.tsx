import Link from "next/link";

export default function Header() {
  return (
    <header className="sticky top-0 z-10 border-b border-line bg-paper/90 backdrop-blur-sm">
      <div className="mx-auto flex max-w-3xl items-baseline justify-between px-6 py-5">
        <Link href="/" className="group flex items-baseline gap-2">
          <span className="font-display text-xl font-semibold tracking-tight text-ink">
            실험 노트
          </span>
          <span className="font-mono text-[11px] text-ink-muted transition-colors group-hover:text-accent">
            /ai-journal
          </span>
        </Link>
        <nav className="font-mono text-[13px] text-ink-muted">
          <Link href="/about" className="transition-colors hover:text-accent">
            소개
          </Link>
        </nav>
      </div>
    </header>
  );
}

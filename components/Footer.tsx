export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-3xl flex-col gap-1 px-6 py-10 text-[13px] text-ink-muted sm:flex-row sm:items-center sm:justify-between">
        <p className="font-mono">© {new Date().getFullYear()} 실험 노트</p>
        <p>AI로 작업하며 남긴 과정과 결과물</p>
      </div>
    </footer>
  );
}

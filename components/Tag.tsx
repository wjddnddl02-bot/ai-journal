interface TagProps {
  label: string;
}

export default function Tag({ label }: TagProps) {
  return (
    <span className="rounded-full bg-accent-soft px-2.5 py-0.5 font-mono text-[11px] tracking-tight text-accent-strong">
      {label}
    </span>
  );
}

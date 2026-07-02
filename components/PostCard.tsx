import Link from "next/link";
import type { PostMeta } from "@/lib/posts";
import { formatDate } from "@/lib/date";
import Tag from "@/components/Tag";

interface PostCardProps {
  post: PostMeta;
  index: number;
  featured?: boolean;
}

export default function PostCard({ post, index, featured = false }: PostCardProps) {
  const order = String(index + 1).padStart(2, "0");

  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group grid grid-cols-[auto_1fr] gap-5 border-b border-line py-8 first:pt-0 last:border-b-0 sm:gap-8"
    >
      <span className="pt-1 font-mono text-xs text-ink-muted/70 sm:pt-2">
        {order}
      </span>
      <div className="min-w-0">
        <h2
          className={
            featured
              ? "font-display text-2xl font-semibold leading-tight tracking-tight text-ink transition-colors group-hover:text-accent sm:text-3xl"
              : "font-display text-xl font-semibold leading-tight tracking-tight text-ink transition-colors group-hover:text-accent"
          }
        >
          {post.title}
        </h2>
        <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-ink-muted">
          {post.summary}
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <span className="font-mono text-xs text-ink-muted/80">
            {formatDate(post.date)} · {post.readingMinutes}분 읽기
          </span>
          <div className="flex flex-wrap gap-1.5">
            {post.tags.map((tag) => (
              <Tag key={tag} label={tag} />
            ))}
          </div>
        </div>
      </div>
    </Link>
  );
}

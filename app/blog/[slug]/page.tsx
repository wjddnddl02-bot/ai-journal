import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getAllSlugs, getPostBySlug } from "@/lib/posts";
import { formatDate } from "@/lib/date";
import Tag from "@/components/Tag";

interface PostPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams(): { slug: string }[] {
  return getAllSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PostPageProps): Promise<Metadata> {
  const { slug } = await params;
  try {
    const post = await getPostBySlug(slug);
    return { title: `${post.title} — 실험 노트`, description: post.summary };
  } catch {
    return { title: "찾을 수 없음 — 실험 노트" };
  }
}

export default async function PostPage({ params }: PostPageProps) {
  const { slug } = await params;

  let post;
  try {
    post = await getPostBySlug(slug);
  } catch {
    notFound();
  }

  return (
    <article className="mx-auto max-w-2xl px-6 pt-14 pb-24 sm:pt-20">
      <Link
        href="/"
        className="font-mono text-xs text-ink-muted transition-colors hover:text-accent"
      >
        ← 전체 글
      </Link>

      <header className="mt-8 border-b border-line pb-8">
        <div className="flex flex-wrap gap-1.5">
          {post.tags.map((tag) => (
            <Tag key={tag} label={tag} />
          ))}
        </div>
        <h1 className="mt-4 font-display text-3xl font-semibold leading-tight tracking-tight text-ink sm:text-4xl">
          {post.title}
        </h1>
        <p className="mt-4 font-mono text-xs text-ink-muted">
          {formatDate(post.date)} · {post.readingMinutes}분 읽기
        </p>
      </header>

      <div
        className="prose-post mt-10"
        dangerouslySetInnerHTML={{ __html: post.contentHtml }}
      />
    </article>
  );
}

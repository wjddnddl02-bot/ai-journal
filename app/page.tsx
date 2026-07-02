import { getAllPosts } from "@/lib/posts";
import PostCard from "@/components/PostCard";

export default function Home() {
  const posts = getAllPosts();

  return (
    <div className="mx-auto max-w-3xl px-6">
      <section className="pt-16 pb-14 sm:pt-24 sm:pb-20">
        <p className="font-mono text-xs tracking-widest text-accent">
          WORKING NOTES
        </p>
        <h1 className="mt-4 font-display text-4xl font-semibold leading-[1.1] tracking-tight text-ink sm:text-5xl">
          AI로 작업하며 남긴
          <br />
          시행착오와 결과물
        </h1>
        <p className="mt-6 max-w-lg text-[15px] leading-relaxed text-ink-muted">
          완성된 결과만 보여주는 대신, 그 결과에 도달하기까지 무엇이
          실패했고 무엇을 바꿨는지를 기록합니다.
        </p>
      </section>

      <section className="pb-24">
        {posts.map((post, index) => (
          <PostCard key={post.slug} post={post} index={index} featured={index === 0} />
        ))}
      </section>
    </div>
  );
}

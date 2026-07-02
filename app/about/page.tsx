import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "소개 — 실험 노트",
  description: "이 블로그를 쓰는 이유",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-2xl px-6 pt-14 pb-24 sm:pt-20">
      <p className="font-mono text-xs tracking-widest text-accent">ABOUT</p>
      <h1 className="mt-4 font-display text-3xl font-semibold leading-tight tracking-tight text-ink sm:text-4xl">
        완성된 결과보다, 그 과정을 남기는 곳
      </h1>
      <div className="prose-post mt-8">
        <p>
          AI 도구로 무언가를 만들다 보면 결과물보다 그 사이의 실패와 방향 전환에서
          더 많은 것을 배울 때가 많습니다. 이 블로그는 그 과정 — 무엇을 시도했고,
          무엇이 왜 틀렸는지, 어떻게 고쳤는지 — 을 있는 그대로 기록하는 공간입니다.
        </p>
        <p>
          완벽하게 정리된 튜토리얼보다는, 실제로 겪은 시행착오에 가까운 글을
          지향합니다.
        </p>
      </div>
    </div>
  );
}

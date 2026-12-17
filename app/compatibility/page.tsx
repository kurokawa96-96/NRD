import Link from "next/link";
import { listCompatibility, compatibilityNames } from "../lib/compatibility";

export default function CompatibilityIntroPage() {
  const pairs = listCompatibility();
  return (
    <div className="min-h-screen bg-canvas py-16 sm:py-24">
      <div className="max-w-xl mx-auto px-6">
        <div className="text-center">
          <div className="font-body text-[11px] font-semibold text-ink-tertiary tracking-[0.24em] mb-4">COMPATIBILITY</div>
          <h1 className="font-display text-3xl font-semibold text-ink-primary tracking-wide leading-relaxed">タイプ同士の関わり方</h1>
          <div className="w-8 h-px bg-line mx-auto my-6" />
          <p className="font-body text-sm text-ink-secondary leading-8">相性の良し悪しを決めるものではありません。報酬回路の違いから、双方の報酬や負荷、関係性を理解するための視点です。</p>
        </div>
        <section className="mt-12">
          <h2 className="font-display text-lg font-semibold text-ink-primary">組み合わせを選ぶ</h2>
          <p className="mt-3 text-sm text-ink-secondary leading-7">現在閲覧できる組み合わせ（{pairs.length} / 21組）</p>
          <div className="mt-5 space-y-3">
            {pairs.map(pair => (
              <Link key={pair.id} href={`/compatibility/${pair.id}`} className="flex items-center justify-between gap-3 rounded border border-line bg-surface p-4 text-sm font-semibold text-ink-primary hover:underline focus-visible:outline focus-visible:outline-2">
                <span>{pair.types.map(id => compatibilityNames[id]).join(" × ")}</span>
                <span aria-hidden="true">›</span>
              </Link>
            ))}
          </div>
          {pairs.length < 21 && <p className="mt-6 text-xs text-ink-secondary leading-7">残りの組み合わせは順次追加予定です。</p>}
        </section>
      </div>
    </div>
  );
}

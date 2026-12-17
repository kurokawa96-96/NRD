import Link from "next/link";
import { notFound } from "next/navigation";
import { getCompatibility, sections, compatibilityNames } from "../../lib/compatibility";

export default function Page({ params }: { params: { type: string } }) {
  const pair = getCompatibility(params.type);
  if (!pair) notFound();
  const [a,b] = pair.types;
  return (
    <main className="min-h-screen bg-canvas py-16 sm:py-24">
      <div className="max-w-3xl mx-auto px-5 sm:px-6">
        <Link href="/compatibility" className="text-sm text-ink-secondary">← 相性ページへ</Link>
        <p className="mt-8 text-[11px] tracking-[0.24em] text-ink-tertiary">COMPATIBILITY</p>
        <h1 className="mt-3 font-display text-2xl sm:text-3xl font-semibold text-ink-primary">{compatibilityNames[a]} × {compatibilityNames[b]}</h1>
        <p className="mt-4 text-sm leading-7 text-ink-secondary">相性の優劣を示すものではありません。双方の報酬と負荷を理解するための理論的な分析です。</p>
        <div className="mt-8 space-y-3">
          {sections.map(([key,label],index) => (
            <details key={key} className="group rounded border border-line bg-surface">
              <summary className="flex cursor-pointer list-none items-center gap-3 p-4 text-ink-primary font-semibold focus-visible:outline focus-visible:outline-2 [&::-webkit-details-marker]:hidden">
                <span className="text-xs text-ink-tertiary">{String(index+1).padStart(2,"0")}</span>
                <span className="flex-1">{label}</span>
                <span aria-hidden="true" className="transition-transform group-open:rotate-180">⌄</span>
              </summary>
              <div className="grid gap-5 border-t border-line p-4 sm:grid-cols-2 sm:p-6">
                {pair.types.map((id,i) => (
                  <section key={id} className={i ? "border-t border-line pt-5 sm:border-t-0 sm:border-l sm:pt-0 sm:pl-5" : ""}>
                    <h2 className="text-sm font-semibold text-ink-primary">{compatibilityNames[id]}から見た{compatibilityNames[id === a ? b : a]}</h2>
                    <p className="mt-3 whitespace-pre-wrap text-sm leading-8 text-ink-secondary">{pair.perspectives[id]?.[key]}</p>
                  </section>
                ))}
              </div>
            </details>
          ))}
        </div>
        {pair.note && <p className="mt-6 text-sm leading-7 text-ink-secondary">補足：{pair.note}</p>}
      </div>
    </main>
  );
}

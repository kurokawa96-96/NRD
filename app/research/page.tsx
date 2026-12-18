import type { Metadata } from "next";
import Link from "next/link";
import { color, font, radius } from "../tokens";
import { researchCategories } from "./categories";

export const metadata: Metadata = {
  title: "研究資料室 | NRD",
  description: "NRDの独自研究と仮説を収録する研究資料室。",
};

export default function ResearchPage() {
  return (
    <main className="min-h-[65vh] px-6 py-16 sm:py-24" style={{ background: color.background }}>
      <div className="mx-auto max-w-2xl">
        <header className="mb-12 text-center">
          <p className="mb-4 text-[11px] font-semibold tracking-[0.24em]" style={{ color: color.textSecondary, fontFamily: font.body }}>
            RESEARCH LIBRARY
          </p>
          <h1 className="text-3xl font-semibold tracking-wide" style={{ color: color.textPrimary, fontFamily: font.display }}>
            研究資料室
          </h1>
          <div className="mx-auto my-6 h-px w-8" style={{ background: color.border }} />
          <p className="text-sm leading-8" style={{ color: color.textSecondary, fontFamily: font.body }}>
            NRDの理論的な考察と、これから検証していく仮説を収録します。
          </p>
        </header>

        <div className="grid gap-4 sm:grid-cols-2">
          {researchCategories.map((category) => (
            <Link
              key={category.id}
              href={`/research/${category.id}`}
              className="group flex min-h-[176px] flex-col border border-solid border-[#E5E7EB] p-6 transition-colors hover:border-[#1F6F54] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1F6F54]"
              style={{ background: color.surface, borderRadius: radius.md }}
            >
              <p className="mb-3 text-[10px] font-semibold tracking-[0.16em]" style={{ color: color.textSecondary, fontFamily: font.body }}>
                {category.label}
              </p>
              <h2 className="mb-3 text-lg font-semibold" style={{ color: color.textPrimary, fontFamily: font.display }}>
                {category.title}
              </h2>
              <p className="flex-1 text-sm leading-7" style={{ color: color.textSecondary, fontFamily: font.body }}>
                {category.description}
              </p>
              <span className="mt-4 self-end text-sm transition-transform group-hover:translate-x-1" style={{ color: color.emerald }} aria-hidden="true">
                →
              </span>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}

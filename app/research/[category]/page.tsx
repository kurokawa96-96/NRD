import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { color, font, radius } from "../../tokens";
import { researchCategories } from "../categories";

type PageProps = { params: { category: string } };

export function generateStaticParams() {
  return researchCategories.map(({ id }) => ({ category: id }));
}

export const dynamicParams = false;

export function generateMetadata({ params }: PageProps): Metadata {
  const category = researchCategories.find(({ id }) => id === params.category);
  return category
    ? { title: `${category.title} | 研究資料室 | NRD`, description: category.description }
    : { title: "研究資料室 | NRD" };
}

export default function ResearchCategoryPage({ params }: PageProps) {
  const category = researchCategories.find(({ id }) => id === params.category);
  if (!category) notFound();

  return (
    <main className="min-h-[65vh] px-6 py-16 sm:py-24" style={{ background: color.background }}>
      <div className="mx-auto max-w-2xl">
        <Link href="/research" className="inline-block text-sm hover:underline" style={{ color: color.emerald, fontFamily: font.body }}>
          ← 研究資料室へ戻る
        </Link>
        <header className="mb-10 mt-8">
          <h1 className="mb-4 text-3xl font-semibold" style={{ color: color.textPrimary, fontFamily: font.display }}>
            {category.title}
          </h1>
          <p className="text-sm leading-8" style={{ color: color.textSecondary, fontFamily: font.body }}>
            {category.description}
          </p>
        </header>
        <div className="border border-solid border-[#E5E7EB] p-8 text-center" style={{ background: color.surface, borderRadius: radius.md }}>
          <p className="text-sm leading-7" style={{ color: color.textSecondary, fontFamily: font.body }}>
            公開資料は準備中です。
          </p>
        </div>
      </div>
    </main>
  );
}

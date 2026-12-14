import Link from "next/link";
import type { AnchorHTMLAttributes, ReactNode } from "react";
import { isAffiliateUrl } from "@/lib/affiliate";

/** 記事・ページの冒頭に出す PR 表示。本文と同じ大きさで、見落とされない位置に置く */
export function PrNotice() {
  return (
    <div
      role="note"
      className="mb-6 rounded-lg border border-amber-300 bg-amber-50 px-4 py-3 text-sm text-gray-800 leading-relaxed"
    >
      <span className="mr-2 inline-block rounded bg-amber-500 px-1.5 py-0.5 text-xs font-bold text-white align-middle">
        PR
      </span>
      この記事には広告(アフィリエイトリンク)が含まれます。リンク先で申し込みなどがあると、当サイトに紹介料が入ることがあります。紹介料の有無で記事の内容や評価は変えていません。
      <Link href="/ad-policy" className="ml-1 text-orange-700 underline">
        広告の扱いについて
      </Link>
    </div>
  );
}

/** リンクの直後に付ける小さな PR ラベル */
export function PrBadge() {
  return (
    <span className="ml-1 inline-block rounded border border-amber-400 px-1 text-[0.7rem] font-bold leading-tight text-amber-700 align-middle">
      PR
    </span>
  );
}

/** ツールや資格ページなど TSX で書くページ用の広告リンク */
export function AffiliateLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <>
      <a href={href} target="_blank" rel="sponsored nofollow noopener" className="text-orange-700 underline">
        {children}
      </a>
      <PrBadge />
    </>
  );
}

/** Markdown記事のリンク。広告リンクだけ rel="sponsored" と PR ラベルを付ける */
export function MdxLink(props: AnchorHTMLAttributes<HTMLAnchorElement>) {
  const { href, children, ...rest } = props;
  if (isAffiliateUrl(href)) {
    return (
      <>
        <a {...rest} href={href} target="_blank" rel="sponsored nofollow noopener">
          {children}
        </a>
        <PrBadge />
      </>
    );
  }
  return (
    <a {...rest} href={href}>
      {children}
    </a>
  );
}

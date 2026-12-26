import type { Metadata } from "next";
import Link from "next/link";
import { getAllPosts, CATEGORY_LABELS, CATEGORY_COLORS } from "@/lib/posts";
import HeroCarousel from "@/components/HeroCarousel";
import SectionBanner from "@/components/SectionBanner";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const CATEGORY_THUMBS = {
  factory: { icon: "🏭", gradient: "from-blue-100 to-blue-200" },
  construction: { icon: "🏗️", gradient: "from-orange-100 to-orange-200" },
  civil: { icon: "🚧", gradient: "from-green-100 to-green-200" },
  driver: { icon: "🚚", gradient: "from-teal-100 to-teal-200" },
  market: { icon: "📈", gradient: "from-purple-100 to-purple-200" },
} as const;

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString("ja-JP", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default function HomePage() {
  const allPosts = getAllPosts();
  const latestPosts = allPosts.slice(0, 7);

  return (
    <>
      <h1 className="sr-only">
        工場・建設・土木 転職ナビ｜現場仕事の転職情報サイト
      </h1>

      {/* Hero */}
      <HeroCarousel />

      {/* 履歴書作成CTA */}
      <section className="max-w-5xl mx-auto px-4 pt-8">
        <Link
          href="/rirekisho"
          className="group flex flex-col sm:flex-row items-start sm:items-center gap-4 rounded-2xl bg-gradient-to-r from-orange-500 to-amber-500 p-6 sm:p-7 shadow-md hover:shadow-lg hover:from-orange-600 hover:to-amber-600 transition-all"
        >
          <div className="text-5xl drop-shadow-sm">📝</div>
          <div className="min-w-0 flex-1">
            <div className="inline-block bg-white/20 text-white text-[11px] font-bold px-2 py-0.5 rounded-full mb-1.5">
              無料・登録不要
            </div>
            <h2 className="font-bold text-xl sm:text-2xl text-white mb-1">
              履歴書かんたん作成ツール
            </h2>
            <p className="text-sm text-orange-50 leading-relaxed">
              質問に答えていくだけで履歴書が完成。学歴・職歴の年月は自動計算、志望動機も選択式で自動作成。そのまま印刷・PDF保存できます。
            </p>
          </div>
          <span className="shrink-0 bg-white text-orange-600 font-bold text-sm px-5 py-2.5 rounded-full shadow group-hover:scale-105 transition-transform">
            作ってみる →
          </span>
        </Link>
      </section>

      {/* 手取り計算CTA */}
      <section className="max-w-5xl mx-auto px-4 pt-4">
        <Link
          href="/tedori"
          className="group flex flex-col sm:flex-row items-start sm:items-center gap-4 rounded-2xl border-2 border-emerald-200 bg-gradient-to-r from-emerald-50 to-white p-5 sm:p-6 hover:border-emerald-400 hover:shadow-md transition-all"
        >
          <div className="text-4xl">💴</div>
          <div className="min-w-0 flex-1">
            <div className="inline-block bg-emerald-600 text-white text-[11px] font-bold px-2 py-0.5 rounded-full mb-1.5">
              新ツール・2026年度対応
            </div>
            <h2 className="font-bold text-lg sm:text-xl text-gray-900 mb-1">
              現場の手取り計算ツール
            </h2>
            <p className="text-sm text-gray-600 leading-relaxed">
              日給と出勤日数を入れるだけで手取りがわかる。残業・夜勤・雨で休んだ日・一人親方との比較にも対応。
            </p>
          </div>
          <span className="shrink-0 text-sm font-semibold text-emerald-700 group-hover:text-emerald-800">
            計算してみる →
          </span>
        </Link>
      </section>

      {/* 季節の特集(時期が過ぎたら差し替え) */}
      <section className="max-w-5xl mx-auto px-4 pt-6">
        <Link
          href="/blog/market/december-junbi-tokushu-2026"
          className="group flex flex-col sm:flex-row items-start sm:items-center gap-4 rounded-2xl border-2 border-sky-200 bg-gradient-to-r from-sky-50 to-white p-5 sm:p-6 hover:border-sky-400 hover:shadow-md transition-all"
        >
          <div className="text-4xl">❄️</div>
          <div className="min-w-0 flex-1">
            <div className="inline-block bg-sky-600 text-white text-[11px] font-bold px-2 py-0.5 rounded-full mb-1.5">
              特集
            </div>
            <h2 className="font-bold text-lg sm:text-xl text-gray-900 mb-1">
              12月・年末年始特集2026
            </h2>
            <p className="text-sm text-gray-600 leading-relaxed">
              年末年始の休み、正月に出勤した日の割増、日給制の1月の給料、短期バイトの探し方と税金まで。冬の現場の安全・年末調整・1月からの転職準備と、12月〜3月の日付カレンダー付き。
            </p>
          </div>
          <span className="shrink-0 text-sm font-semibold text-sky-700 group-hover:text-sky-800">
            特集を見る →
          </span>
        </Link>
      </section>

      {/* Guide banners */}
      <section className="max-w-5xl mx-auto px-4 pt-10 grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Link
          href="/shikaku"
          className="group flex items-start gap-4 bg-white rounded-xl border-2 border-orange-200 p-6 hover:border-orange-400 hover:shadow-md transition-all"
        >
          <div className="text-4xl">🎓</div>
          <div className="min-w-0">
            <h2 className="font-bold text-lg text-gray-900 mb-1">
              職種別・必要資格まとめ
            </h2>
            <p className="text-sm text-gray-600 leading-relaxed mb-2">
              全職種の「最初に取る資格→ステップアップ資格」を一覧で整理した保存版。
            </p>
            <span className="text-sm font-semibold text-orange-600 group-hover:text-orange-700">
              資格ガイドを見る →
            </span>
          </div>
        </Link>
        <Link
          href="/nenshu"
          className="group flex items-start gap-4 bg-white rounded-xl border-2 border-orange-200 p-6 hover:border-orange-400 hover:shadow-md transition-all"
        >
          <div className="text-4xl">💰</div>
          <div className="min-w-0">
            <h2 className="font-bold text-lg text-gray-900 mb-1">
              スキル・資格別の年収まとめ
            </h2>
            <p className="text-sm text-gray-600 leading-relaxed mb-2">
              職種別の平均年収ランキングと資格手当の相場を実データで整理。
            </p>
            <span className="text-sm font-semibold text-orange-600 group-hover:text-orange-700">
              年収ガイドを見る →
            </span>
          </div>
        </Link>
      </section>

      {/* Category cards */}
      <section className="max-w-5xl mx-auto px-4 py-12">
        <SectionBanner
          image="/images/sections/section-category.jpg"
          position="50% 70%"
          title="カテゴリーから探す"
          sub="工場・建設業・土木・ドライバー・転職市場の5つの分野から記事を探せます"
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4">
          {(
            [
              {
                cat: "factory" as const,
                icon: "🏭",
                desc: "ライン作業・機械オペレーター・品質管理など工場勤務の転職情報",
              },
              {
                cat: "construction" as const,
                icon: "🏗️",
                desc: "施工管理・大工・電気工事など建設業界への転職ガイド",
              },
              {
                cat: "civil" as const,
                icon: "🚧",
                desc: "道路・橋梁・トンネルなど土木工事の仕事と転職情報",
              },
              {
                cat: "driver" as const,
                icon: "🚚",
                desc: "トラック・配送の年収、大型免許、働き方の転職情報",
              },
              {
                cat: "market" as const,
                icon: "📈",
                desc: "求人倍率・賃金・地域別動向など転職市場の最新レポート",
              },
            ] as const
          ).map(({ cat, icon, desc }, i) => {
            const { bg, text, border } = CATEGORY_COLORS[cat];
            return (
              <Link
                key={cat}
                href={`/categories/${cat}`}
                className={`group bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-md transition-shadow ${
                  i < 3 ? "lg:col-span-2" : i === 3 ? "lg:col-span-3" : "sm:col-span-2 lg:col-span-3"
                }`}
              >
                <div
                  className={`flex items-center gap-2.5 px-5 py-3 border-b ${bg} ${border}`}
                >
                  <span className="text-2xl">{icon}</span>
                  <h3 className={`font-bold text-lg ${text}`}>
                    {CATEGORY_LABELS[cat]}
                  </h3>
                </div>
                <div className="p-5">
                  <p className="text-sm text-gray-600 leading-relaxed">{desc}</p>
                  <div className="mt-4 text-sm font-medium text-orange-600 group-hover:text-orange-700">
                    記事を見る →
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Latest posts */}
      <section className="max-w-5xl mx-auto px-4 pb-16">
        <SectionBanner
          image="/images/sections/section-latest.jpg"
          position="50% 75%"
          title="最新記事"
          sub="統計の発表や制度の変更、季節の話題を毎週お届けしています"
        />
        {latestPosts.length === 0 ? (
          <p className="text-gray-500 text-center py-12">
            記事がまだありません。
          </p>
        ) : (
          <>
            <div className="space-y-4">
              {latestPosts.map((post) => {
                const thumb = CATEGORY_THUMBS[post.category];
                const colors = CATEGORY_COLORS[post.category];
                return (
                  <Link
                    key={`${post.category}-${post.slug}`}
                    href={`/blog/${post.category}/${post.slug}`}
                    className="group flex items-center gap-4 p-4 bg-white rounded-xl border border-gray-200 hover:border-orange-300 hover:shadow-md transition-all"
                  >
                    {post.coverImage ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={post.coverImage}
                        alt=""
                        className="w-24 h-16 sm:w-28 sm:h-[72px] flex-shrink-0 rounded-lg object-cover"
                        loading="lazy"
                      />
                    ) : (
                      <div
                        className={`w-24 h-16 sm:w-28 sm:h-[72px] flex-shrink-0 rounded-lg bg-gradient-to-br ${thumb.gradient} flex items-center justify-center text-3xl sm:text-4xl`}
                        aria-hidden
                      >
                        {thumb.icon}
                      </div>
                    )}
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 mb-1.5">
                        <span
                          className={`text-xs px-2 py-0.5 rounded border ${colors.bg} ${colors.text} ${colors.border}`}
                        >
                          {CATEGORY_LABELS[post.category]}
                        </span>
                        <time className="text-xs text-gray-400">
                          {formatDate(post.date)}
                        </time>
                      </div>
                      <h3 className="font-semibold text-gray-900 leading-snug group-hover:text-orange-700 transition-colors">
                        {post.title}
                      </h3>
                    </div>
                  </Link>
                );
              })}
            </div>
            <div className="mt-8 text-center">
              <Link
                href="/blog"
                className="inline-flex items-center px-6 py-2.5 bg-gradient-to-b from-orange-500 to-orange-600 text-white font-semibold rounded-full text-sm hover:from-orange-600 hover:to-orange-700 transition-all shadow-sm"
              >
                過去記事を見る →
              </Link>
            </div>
          </>
        )}
      </section>
    </>
  );
}

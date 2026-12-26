import Link from "next/link";
import { CATEGORY_LABELS } from "@/lib/posts";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 mt-16">
      <div className="max-w-5xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="text-2xl">🏗️</span>
              <div>
                <div className="font-bold text-white text-base leading-tight">
                  工場・建設・土木
                </div>
                <div className="text-xs text-orange-400 leading-tight">転職ナビ</div>
              </div>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed">
              工場・建設業・土木・ドライバーへの転職を考えている方向けの情報ブログです。
            </p>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-3 text-sm">カテゴリー</h3>
            <ul className="space-y-2">
              {(["factory", "construction", "civil", "driver", "market"] as const).map((cat) => (
                <li key={cat}>
                  <Link
                    href={`/categories/${cat}`}
                    className="text-sm text-gray-400 hover:text-orange-400 transition-colors"
                  >
                    {CATEGORY_LABELS[cat]}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-3 text-sm">リンク</h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/"
                  className="text-sm text-gray-400 hover:text-orange-400 transition-colors"
                >
                  ホーム
                </Link>
              </li>
              <li>
                <Link
                  href="/blog"
                  className="text-sm text-gray-400 hover:text-orange-400 transition-colors"
                >
                  記事一覧
                </Link>
              </li>
              <li>
                <Link
                  href="/tedori"
                  className="text-sm text-gray-400 hover:text-orange-400 transition-colors"
                >
                  手取り計算ツール
                </Link>
              </li>
              <li>
                <Link
                  href="/rirekisho"
                  className="text-sm text-gray-400 hover:text-orange-400 transition-colors"
                >
                  履歴書かんたん作成
                </Link>
              </li>
              <li>
                <Link
                  href="/shikaku"
                  className="text-sm text-gray-400 hover:text-orange-400 transition-colors"
                >
                  資格ガイド
                </Link>
              </li>
              <li>
                <Link
                  href="/nenshu"
                  className="text-sm text-gray-400 hover:text-orange-400 transition-colors"
                >
                  年収ガイド
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-sm text-gray-400 hover:text-orange-400 transition-colors"
                >
                  お問い合わせ
                </Link>
              </li>
              <li>
                <Link
                  href="/privacy"
                  className="text-sm text-gray-400 hover:text-orange-400 transition-colors"
                >
                  プライバシーポリシー
                </Link>
              </li>
              <li>
                <Link
                  href="/ad-policy"
                  className="text-sm text-gray-400 hover:text-orange-400 transition-colors"
                >
                  広告の扱いについて
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-6 text-center">
          <p className="text-xs text-gray-500">
            © {new Date().getFullYear()} 工場・建設・土木 転職ナビ. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

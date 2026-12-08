import Link from "next/link";
import { AMOUNT_PAGES, amountLabel } from "@/lib/tedori";

export function TedoriSources() {
  return (
    <section className="mt-10 rounded-xl border border-gray-200 bg-gray-50 p-5 text-xs text-gray-600 leading-relaxed">
      <h2 className="text-sm font-bold text-gray-800 mb-2">計算に使った料率と出典(2026年12月時点)</h2>
      <ul className="list-disc pl-5 space-y-1">
        <li>
          健康保険・介護保険・子ども・子育て支援金:{" "}
          <a className="text-orange-700 underline" href="https://www.kyoukaikenpo.or.jp/about/business/insurance_rate/rate_prefectures/r08" target="_blank" rel="noopener noreferrer">
            協会けんぽ「令和8年度 都道府県単位保険料率」
          </a>
          (令和8年3月分〜。全国平均9.90%、介護保険1.62%、子ども・子育て支援金0.23%は令和8年4月分〜)
        </li>
        <li>
          厚生年金: 18.3%(労使折半)。
          <a className="text-orange-700 underline" href="https://www.nenkin.go.jp/service/kokunen/hokenryo/hokenryo.html" target="_blank" rel="noopener noreferrer">
            国民年金保険料は日本年金機構
          </a>
          の令和8年度額(月17,920円)
        </li>
        <li>
          雇用保険:{" "}
          <a className="text-orange-700 underline" href="https://jsite.mhlw.go.jp/yamanashi-roudoukyoku/koyouhoken_R8.html" target="_blank" rel="noopener noreferrer">
            厚生労働省(山梨労働局)「令和8年度 雇用保険料率のご案内」
          </a>
          (労働者負担 一般0.5%、建設0.6%)
        </li>
        <li>
          所得税:{" "}
          <a className="text-orange-700 underline" href="https://www.mof.go.jp/tax_policy/tax_reform/outline/fy2026/08taikou_01.htm" target="_blank" rel="noopener noreferrer">
            財務省「令和8年度税制改正の大綱」
          </a>
          (令和8年分の基礎控除62万円+特例加算、給与所得控除の最低保障額69万円+特例5万円)。毎月の源泉徴収税額表の改正は2027年1月からなので、2026年中の天引き額とはずれ、年末調整で調整されます
        </li>
        <li>住民税: 所得割10%・均等割5,000円(森林環境税1,000円を含む)。非課税になる所得の基準は1級地のもので計算しています</li>
        <li>国民健康保険: 市区町村で料率が大きく違うため、所得割10%・均等割1人5万円(40〜64歳は介護分として所得割2%・均等割1.6万円を加算)、上限92万円(介護分17万円)と置いた概算です。低所得の軽減は入れていません</li>
      </ul>
      <p className="mt-2">結果は目安です。正確な金額は給与明細・会社・市区町村・税務署で確認してください。</p>
    </section>
  );
}

export function AmountLinks({ current }: { current?: number }) {
  return (
    <section className="mt-10">
      <h2 className="text-lg font-bold text-gray-900 mb-3">日給別の手取り早見ページ</h2>
      <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
        {AMOUNT_PAGES.map((n) => (
          <Link
            key={n}
            href={`/tedori/nikkyu-${n}`}
            className={`text-center text-sm rounded-lg border px-2 py-2 transition-colors ${
              n === current ? "bg-orange-500 border-orange-500 text-white font-bold" : "bg-white border-gray-200 text-gray-700 hover:border-orange-400 hover:text-orange-700"
            }`}
          >
            日給{amountLabel(n)}
          </Link>
        ))}
      </div>
      <p className="mt-3 text-sm">
        <Link href="/tedori/hitorioyakata" className="text-orange-700 underline font-semibold">
          一人親方の手取りと、会社員との比較はこちら →
        </Link>
      </p>
    </section>
  );
}

export function Faq({ items }: { items: { q: string; a: React.ReactNode }[] }) {
  return (
    <section className="mt-10">
      <h2 className="text-xl font-bold text-gray-900 mb-4">よくある質問</h2>
      <div className="space-y-3">
        {items.map((it) => (
          <details key={it.q} className="group rounded-xl border border-gray-200 bg-white p-4 open:shadow-sm">
            <summary className="cursor-pointer font-semibold text-gray-900 list-none flex justify-between gap-3">
              <span>Q. {it.q}</span>
              <span className="text-orange-500 group-open:rotate-180 transition-transform">▼</span>
            </summary>
            <div className="mt-3 text-sm text-gray-700 leading-relaxed">{it.a}</div>
          </details>
        ))}
      </div>
    </section>
  );
}

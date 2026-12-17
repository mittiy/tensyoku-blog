import type { Metadata } from "next";
import Link from "next/link";
import TedoriApp from "@/components/TedoriApp";
import { TedoriSources, AmountLinks, Faq } from "@/components/TedoriParts";
import { AMOUNT_PAGES, DEFAULT_EMPLOYEE, amountLabel, calcEmployee, yen, man } from "@/lib/tedori";

export const metadata: Metadata = {
  alternates: { canonical: "/tedori" },
  title: "現場の手取り計算ツール｜日給×出勤日数で手取りがすぐわかる【2026年度】",
  description:
    "日給と出勤日数を入れるだけで、社会保険料・雇用保険・所得税・住民税を引いた手取りを計算。残業・夜勤・休日出勤の割増、雨で休んだときの減り方、一人親方との比較にも対応。2026年度(令和8年度)の料率で計算する無料ツールです。",
};

export default function TedoriPage() {
  const quick = AMOUNT_PAGES.filter((n) => n % 2000 === 0 || n === 13000 || n === 15000 || n === 25000).map((n) => ({
    n,
    r: calcEmployee({ ...DEFAULT_EMPLOYEE, dailyWage: n }),
  }));

  return (
    <>
      <section className="bg-gradient-to-br from-orange-500 to-amber-600 text-white">
        <div className="max-w-5xl mx-auto px-4 py-9 sm:py-12">
          <p className="text-orange-100 text-sm font-medium mb-2">無料・登録不要/2026年度の料率に対応</p>
          <h1 className="text-2xl sm:text-4xl font-bold leading-tight mb-3">💴 現場の手取り計算ツール</h1>
          <p className="text-orange-50 leading-relaxed max-w-3xl">
            日給と出勤日数を入れるだけで、手取りがすぐわかります。月給からの計算が多い手取り計算サイトと違い、<b>日給制・雨で休んだ日・残業や夜勤の割増</b>まで入れられる、現場で働く人向けの計算ツールです。
          </p>
        </div>
      </section>

      <div className="max-w-5xl mx-auto px-4 py-8">
        <TedoriApp />

        <section className="mt-10">
          <h2 className="text-xl font-bold text-gray-900 mb-2">日給別 手取りの早見表(月22日出勤)</h2>
          <p className="text-sm text-gray-600 mb-3">
            条件: 39歳以下・扶養なし・社会保険あり・健康保険は全国平均・建設業の雇用保険・残業なし。金額を押すと出勤日数別の詳しい表が見られます。
          </p>
          <div className="overflow-x-auto rounded-xl border border-gray-200">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 text-gray-700">
                <tr>
                  <th className="px-3 py-2 text-left">日給</th>
                  <th className="px-3 py-2 text-right">総支給(月)</th>
                  <th className="px-3 py-2 text-right">手取り(月)</th>
                  <th className="px-3 py-2 text-right">手取り(年)</th>
                </tr>
              </thead>
              <tbody>
                {quick.map(({ n, r }) => (
                  <tr key={n} className="border-t border-gray-100">
                    <td className="px-3 py-2">
                      <Link href={`/tedori/nikkyu-${n}`} className="text-orange-700 underline font-semibold">
                        {amountLabel(n)}
                      </Link>
                    </td>
                    <td className="px-3 py-2 text-right tabular-nums">{yen(r.gross)}</td>
                    <td className="px-3 py-2 text-right tabular-nums font-bold">{yen(r.net)}</td>
                    <td className="px-3 py-2 text-right tabular-nums">約{man(r.netAnnual)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="mt-10 space-y-4 text-gray-800 leading-relaxed">
          <h2 className="text-xl font-bold text-gray-900">日給の手取りは、総支給のだいたい8割</h2>
          <p>
            会社の社会保険に入っている場合、日給×出勤日数で出した総支給から、健康保険・厚生年金・雇用保険・所得税・住民税が引かれます。日給1万〜2万円の範囲なら、手取りは<b>総支給の78〜81%</b>くらいに収まります。
          </p>
          <h3 className="text-lg font-bold text-gray-900">「日給制」と「日給月給制」の違い</h3>
          <div className="overflow-x-auto rounded-xl border border-gray-200">
            <table className="w-full text-sm">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-3 py-2 text-left"></th>
                  <th className="px-3 py-2 text-left">日給制</th>
                  <th className="px-3 py-2 text-left">日給月給制</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-gray-100">
                  <td className="px-3 py-2 font-semibold">給料の決まり方</td>
                  <td className="px-3 py-2">日給×出勤した日数</td>
                  <td className="px-3 py-2">月給が決まっていて、休んだ日の分を引く</td>
                </tr>
                <tr className="border-t border-gray-100">
                  <td className="px-3 py-2 font-semibold">雨で現場が休み</td>
                  <td className="px-3 py-2">その日の分は出ない(会社都合の休業なら休業手当の対象になることも)</td>
                  <td className="px-3 py-2">会社の決まりによる。引かれないことが多い</td>
                </tr>
                <tr className="border-t border-gray-100">
                  <td className="px-3 py-2 font-semibold">多い職場</td>
                  <td className="px-3 py-2">建設・土木の職人、日雇い</td>
                  <td className="px-3 py-2">工場、中小の建設会社</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            日給制は、出勤日が少ない月(年末年始・お盆・梅雨・台風の時期)に手取りが大きく減ります。このツールの「月の出勤日数」を減らすと、どれだけ減るか確認できます。
          </p>

          <h3 className="text-lg font-bold text-gray-900">2026年度に変わったこと</h3>
          <ul className="list-disc pl-5 space-y-1.5">
            <li>
              <b>子ども・子育て支援金</b>が2026年4月分から健康保険料に上乗せされました(協会けんぽで0.23%、本人負担はその半分)。日給1万3千円・月22日なら月300円ほどです
            </li>
            <li>
              <b>雇用保険料</b>が下がりました。本人負担は建設業0.65%→0.6%、一般の事業0.55%→0.5%
            </li>
            <li>
              <b>所得税</b>は、2026年分から基礎控除と給与所得控除が引き上げられ、所得税がかかり始める年収が178万円になりました。毎月の天引きに反映されるのは2027年1月からなので、2026年分の差は年末調整で戻ってきます
            </li>
          </ul>
          <p>
            年末調整のしくみは<Link href="/blog/market/nenmatsu-chosei-2026" className="text-orange-700 underline">年末調整の記事</Link>、年収の相場は<Link href="/nenshu" className="text-orange-700 underline">年収ガイド</Link>でまとめています。
          </p>
        </section>

        <Faq
          items={[
            {
              q: "日給1万円で月22日働くと、手取りはいくら?",
              a: (
                <>
                  社会保険ありで39歳以下・扶養なしなら、総支給22万円に対して手取りは約{yen(calcEmployee({ ...DEFAULT_EMPLOYEE, dailyWage: 10000 }).net)}です。詳しくは
                  <Link href="/tedori/nikkyu-10000" className="text-orange-700 underline">日給1万円の手取りページ</Link>へ。
                </>
              ),
            },
            {
              q: "給与明細の金額とずれるのはなぜ?",
              a: "社会保険料は毎月の給料ではなく、4〜6月の給料の平均などで決まる「標準報酬月額」で計算されるためです。また所得税の毎月の天引きは税額表で決まり、1年分の過不足は年末調整で精算されます。このツールは1年を通して見たときの目安です。",
            },
            {
              q: "社会保険に入っていない現場だと手取りは増える?",
              a: "その月の手取りは増えるように見えますが、国民健康保険と国民年金(月17,920円)を自分で払う必要があります。「くわしく」の社会保険を「入っていない」に切り替えると、その場合の目安が出ます。将来の年金も厚生年金の分がなくなります。",
            },
            {
              q: "一人親方になると手取りは増えますか?",
              a: (
                <>
                  日当が上がっても、経費・国保・国民年金・税金を自分で払うので、同じ日当なら雇われた方が多く残ることがほとんどです。ツールの「一人親方と比べる」タブか、
                  <Link href="/tedori/hitorioyakata" className="text-orange-700 underline">一人親方の手取りページ</Link>で、会社員と同じ手取りになる日当を確認できます。
                </>
              ),
            },
          ]}
        />

        <AmountLinks />
        <TedoriSources />
      </div>
    </>
  );
}

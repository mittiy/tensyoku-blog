import type { Metadata } from "next";
import Link from "next/link";
import TedoriApp from "@/components/TedoriApp";
import { TedoriSources, AmountLinks, Faq } from "@/components/TedoriParts";
import {
  DEFAULT_EMPLOYEE,
  DEFAULT_OYAKATA,
  calcEmployee,
  calcOyakata,
  breakEvenOyakataDaily,
  yen,
  man,
} from "@/lib/tedori";

export const metadata: Metadata = {
  alternates: { canonical: "/tedori/hitorioyakata" },
  title: "一人親方の手取り計算｜会社員と比べて日当いくら必要?【2026年度】",
  description:
    "一人親方の日当・稼働日数・経費から、国保・国民年金・所得税・住民税・個人事業税を引いた手取りを計算。同じ日当で雇われた場合との差と、会社員と同じ手取りになる日当もわかります。月の売上30万〜100万円の手取り早見表つき。",
};

const DAILY = [15000, 18000, 20000, 23000, 25000, 30000];
const MONTHLY_SALES = [300000, 400000, 500000, 600000, 800000, 1000000];

export default function HitorioyakataTedoriPage() {
  const compare = DAILY.map((d) => {
    const o = calcOyakata({ ...DEFAULT_OYAKATA, dailyWage: d });
    const e = calcEmployee({ ...DEFAULT_EMPLOYEE, dailyWage: d });
    return { d, o, e };
  });
  const bySales = MONTHLY_SALES.map((s) => {
    const o = calcOyakata({ ...DEFAULT_OYAKATA, dailyWage: s / 22, expenses: Math.round(s * 0.1) });
    return { s, o };
  });
  const e15 = calcEmployee({ ...DEFAULT_EMPLOYEE, dailyWage: 15000 });
  const be15 = breakEvenOyakataDaily(e15.netAnnual, DEFAULT_OYAKATA);
  const s50 = bySales.find((x) => x.s === 500000)!.o;

  return (
    <>
      <section className="bg-gradient-to-br from-orange-500 to-amber-600 text-white">
        <div className="max-w-5xl mx-auto px-4 py-9 sm:py-12">
          <p className="text-orange-100 text-sm font-medium mb-2">
            <Link href="/tedori" className="underline">現場の手取り計算</Link> › 一人親方
          </p>
          <h1 className="text-2xl sm:text-4xl font-bold leading-tight mb-3">🧰 一人親方の手取り計算【2026年度】</h1>
          <p className="text-orange-50 leading-relaxed max-w-3xl">
            日当・稼働日数・経費を入れると、国保・国民年金・税金を引いた手取りと、<b>同じ日当で雇われた場合との差</b>、<b>会社員と同じ手取りになる日当</b>がわかります。
          </p>
        </div>
      </section>

      <div className="max-w-5xl mx-auto px-4 py-8">
        <div className="rounded-2xl border-2 border-orange-200 bg-orange-50 p-5 sm:p-6 mb-8">
          <div className="text-sm font-bold text-orange-700 mb-2">結論</div>
          <p className="text-gray-900 leading-relaxed">
            日給1万5千円の会社員(月22日・社会保険あり)と同じ手取りを一人親方で残すには、日当<b className="text-orange-700 text-xl">{yen(be15)}</b>以上が目安です(経費月4万円・青色申告65万円・国保の場合)。
            「独立すると日当が2〜3割上がる」と言われますが、<b>上がった分のほとんどは国保・国民年金・税金・経費で消えます</b>。
          </p>
        </div>

        <TedoriApp initialTab="oyakata" />

        <section className="mt-10">
          <h2 className="text-xl font-bold text-gray-900 mb-2">同じ日当なら、一人親方と雇われるのはどちらが残る?</h2>
          <p className="text-sm text-gray-600 mb-3">
            条件: 月22日・39歳以下・扶養なし。一人親方は経費月4万円・青色申告65万円・市町村国保(概算)・個人事業税あり・インボイス登録なし。会社員は社会保険あり・建設業。
          </p>
          <div className="overflow-x-auto rounded-xl border border-gray-200">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 text-gray-700">
                <tr>
                  <th className="px-3 py-2 text-left">日当</th>
                  <th className="px-3 py-2 text-right">一人親方の手取り(年)</th>
                  <th className="px-3 py-2 text-right">雇われた場合(年)</th>
                  <th className="px-3 py-2 text-right">差</th>
                </tr>
              </thead>
              <tbody>
                {compare.map(({ d, o, e }) => (
                  <tr key={d} className="border-t border-gray-100">
                    <td className="px-3 py-2 font-semibold">{yen(d)}</td>
                    <td className="px-3 py-2 text-right tabular-nums">約{man(o.netAnnual)}</td>
                    <td className="px-3 py-2 text-right tabular-nums">約{man(e.netAnnual)}</td>
                    <td className={`px-3 py-2 text-right tabular-nums font-semibold ${o.netAnnual >= e.netAnnual ? "text-emerald-700" : "text-red-600"}`}>
                      {o.netAnnual >= e.netAnnual ? "一人親方 +" : "雇用 +"}
                      {man(Math.abs(o.netAnnual - e.netAnnual))}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm text-gray-700 mt-3 leading-relaxed">
            同じ日当なら、雇われた方が手取りは多く残ります。会社が社会保険料の半分を負担し、経費もかからないからです。一人親方が得になるのは、<b>雇われていたときより日当が十分に上がった場合</b>だけです。
          </p>
        </section>

        <section className="mt-10">
          <h2 className="text-xl font-bold text-gray-900 mb-2">月の売上別 一人親方の手取り早見表</h2>
          <p className="text-sm text-gray-600 mb-3">
            条件: 経費は売上の10%、青色申告65万円・市町村国保(概算)・39歳以下・扶養なし・インボイス登録なし。
          </p>
          <div className="overflow-x-auto rounded-xl border border-gray-200">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 text-gray-700">
                <tr>
                  <th className="px-3 py-2 text-left">月の売上</th>
                  <th className="px-3 py-2 text-right">国保+年金(年)</th>
                  <th className="px-3 py-2 text-right">税金(年)</th>
                  <th className="px-3 py-2 text-right">手取り(月平均)</th>
                  <th className="px-3 py-2 text-right">手取り(年)</th>
                </tr>
              </thead>
              <tbody>
                {bySales.map(({ s, o }) => (
                  <tr key={s} className="border-t border-gray-100">
                    <td className="px-3 py-2 font-semibold">{man(s)}</td>
                    <td className="px-3 py-2 text-right tabular-nums text-red-600">−{man(o.kenko + o.nenkin)}</td>
                    <td className="px-3 py-2 text-right tabular-nums text-red-600">−{man(o.incomeTax + o.residentTax + o.jigyozei)}</td>
                    <td className="px-3 py-2 text-right tabular-nums font-bold">{yen(o.net)}</td>
                    <td className="px-3 py-2 text-right tabular-nums">約{man(o.netAnnual)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm text-gray-700 mt-3 leading-relaxed">
            たとえば月の売上50万円なら、手取りは月平均<b>約{yen(s50.net)}</b>です。売上が年1,000万円を超えると、2年後から消費税の納税義務が出ます。インボイス登録している人の「2割特例」は2026年分までの経過措置なので、2027年分からの負担増にも備えておきましょう。
          </p>
        </section>

        <section className="mt-10 space-y-3 text-gray-800 leading-relaxed">
          <h2 className="text-xl font-bold text-gray-900">一人親方が自分で払うもの</h2>
          <ul className="list-disc pl-5 space-y-1.5">
            <li><b>国民健康保険</b>(または建設国保などの組合): 会社員なら半分は会社持ち。市区町村で金額が大きく違うので、正確な額は役所の試算で確認を</li>
            <li><b>国民年金</b>: 2026年度は月17,920円。厚生年金の上乗せがないので、将来の年金は少なくなる</li>
            <li><b>所得税・住民税</b>: 確定申告で払う。青色申告にすると最大65万円の控除がある</li>
            <li><b>個人事業税</b>: 業種によるが、所得290万円を超えた分に5%など</li>
            <li><b>労災保険の特別加入</b>: 現場に入る条件になっていることが多い。保険料は社会保険料控除の対象</li>
          </ul>
          <p>
            独立の判断と準備は<Link href="/blog/construction/hitorioyakata-guide" className="text-orange-700 underline">一人親方と正社員どっちが得?</Link>、年末にやることは<Link href="/blog/construction/hitorioyakata-nenmatsu-junbi-2026" className="text-orange-700 underline">一人親方の年末準備</Link>にまとめています。
          </p>
        </section>

        <Faq
          items={[
            {
              q: "一人親方で月50万円稼ぐと手取りはいくら?",
              a: `売上が月50万円(経費は売上の10%、青色申告・国保・39歳以下・扶養なし)なら、手取りは月平均で約${yen(s50.net)}、年間で約${man(s50.netAnnual)}です。経費が多い人や40歳以上の人はもっと少なくなります。`,
            },
            {
              q: "建設国保と市町村の国保、どちらが安い?",
              a: "所得が多い人ほど、所得に関係なく決まる建設国保などの組合の方が安くなりやすいです。ただし組合ごとに保険料も加入条件も違います。ツールで「建設国保など」を選び、加入先の月額を入れて比べてください。",
            },
            {
              q: "このツールの国保の金額が実際と違います",
              a: "国民健康保険料は市区町村ごとに料率が違い、低所得の人には軽減もあります。このツールは平均的な料率で置いた概算です。正確な金額は市区町村の試算ページや窓口で確認してください。",
            },
          ]}
        />

        <AmountLinks />
        <TedoriSources />
      </div>
    </>
  );
}

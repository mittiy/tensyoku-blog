import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import TedoriApp from "@/components/TedoriApp";
import { TedoriSources, AmountLinks, Faq } from "@/components/TedoriParts";
import {
  AMOUNT_PAGES,
  DEFAULT_EMPLOYEE,
  DEFAULT_OYAKATA,
  amountLabel,
  calcEmployee,
  calcOyakata,
  breakEvenOyakataDaily,
  yen,
  man,
} from "@/lib/tedori";

type Props = { params: Promise<{ amount: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return AMOUNT_PAGES.map((n) => ({ amount: `nikkyu-${n}` }));
}

function parse(amount: string): number | null {
  const m = /^nikkyu-(\d+)$/.exec(amount);
  if (!m) return null;
  const n = Number(m[1]);
  return AMOUNT_PAGES.includes(n) ? n : null;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const n = parse((await params).amount);
  if (!n) return {};
  const r = calcEmployee({ ...DEFAULT_EMPLOYEE, dailyWage: n });
  const label = amountLabel(n);
  return {
    alternates: { canonical: `/tedori/${(await params).amount}` },
    title: `日給${label}の手取りはいくら?月15〜26日の早見表【2026年度】`,
    description: `日給${label}で月22日働くと総支給${yen(r.gross)}、手取りは約${yen(r.net)}(年間 約${man(r.netAnnual)})。出勤日数別の手取り早見表、残業・夜勤の単価、雨で休んだときの減り方、一人親方との比較まで2026年度の料率で計算しています。`,
  };
}

const DAYS = [15, 18, 20, 22, 24, 26];

export default async function AmountPage({ params }: Props) {
  const n = parse((await params).amount);
  if (!n) notFound();
  const label = amountLabel(n);
  const base = { ...DEFAULT_EMPLOYEE, dailyWage: n };
  const r22 = calcEmployee(base);
  const rows = DAYS.map((d) => ({ d, r: calcEmployee({ ...base, days: d }) }));
  const r40 = calcEmployee({ ...base, age: "40to64" });
  const rDep = calcEmployee({ ...base, dependents: 1 });
  const rOt = calcEmployee({ ...base, overtimeHours: 20 });
  const rNight = calcEmployee({ ...base, nightHours: 7 * 22 });
  const rRain = calcEmployee({ ...base, days: 20 });
  const rGeneral = calcEmployee({ ...base, industry: "general" });
  const oya = calcOyakata({ ...DEFAULT_OYAKATA, dailyWage: n });
  const breakEven = breakEvenOyakataDaily(r22.netAnnual, DEFAULT_OYAKATA);
  const annualGross = n * 22 * 12;
  const idx = AMOUNT_PAGES.indexOf(n);
  const prev = AMOUNT_PAGES[idx - 1];
  const next = AMOUNT_PAGES[idx + 1];

  return (
    <>
      <section className="bg-gradient-to-br from-orange-500 to-amber-600 text-white">
        <div className="max-w-5xl mx-auto px-4 py-9 sm:py-11">
          <p className="text-orange-100 text-sm font-medium mb-2">
            <Link href="/tedori" className="underline">現場の手取り計算</Link> › 日給別の手取り
          </p>
          <h1 className="text-2xl sm:text-4xl font-bold leading-tight">日給{label}の手取りはいくら?【2026年度】</h1>
        </div>
      </section>

      <div className="max-w-5xl mx-auto px-4 py-8">
        <div className="rounded-2xl border-2 border-orange-200 bg-orange-50 p-5 sm:p-6">
          <div className="text-sm font-bold text-orange-700 mb-2">結論</div>
          <p className="text-gray-900 leading-relaxed">
            日給{label}で<b>月22日</b>働くと、総支給は<b>{yen(r22.gross)}</b>、手取りは<b className="text-orange-700 text-xl">約{yen(r22.net)}</b>です。
            年収にすると約{man(annualGross)}、1年の手取りは<b>約{man(r22.netAnnual)}</b>。手取りは総支給の約{Math.round((r22.net / r22.gross) * 100)}%です。
          </p>
          <p className="text-xs text-gray-500 mt-2">
            条件: 39歳以下・扶養なし・会社の社会保険あり・健康保険は全国平均(9.90%)・建設業の雇用保険・残業なし・賞与なし
          </p>
        </div>

        <section className="mt-8">
          <h2 className="text-xl font-bold text-gray-900 mb-3">出勤日数別 日給{label}の手取り早見表</h2>
          <div className="overflow-x-auto rounded-xl border border-gray-200">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 text-gray-700">
                <tr>
                  <th className="px-3 py-2 text-left">出勤日数</th>
                  <th className="px-3 py-2 text-right">総支給</th>
                  <th className="px-3 py-2 text-right">社会保険料</th>
                  <th className="px-3 py-2 text-right">所得税・住民税</th>
                  <th className="px-3 py-2 text-right">手取り</th>
                </tr>
              </thead>
              <tbody>
                {rows.map(({ d, r }) => (
                  <tr key={d} className={`border-t border-gray-100 ${d === 22 ? "bg-orange-50/60" : ""}`}>
                    <td className="px-3 py-2 font-semibold">{d}日</td>
                    <td className="px-3 py-2 text-right tabular-nums">{yen(r.gross)}</td>
                    <td className="px-3 py-2 text-right tabular-nums text-red-600">−{yen(r.socialTotal)}</td>
                    <td className="px-3 py-2 text-right tabular-nums text-red-600">−{yen(r.incomeTax + r.residentTax)}</td>
                    <td className="px-3 py-2 text-right tabular-nums font-bold">{yen(r.net)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm text-gray-600 mt-2">
            日給制では、雨や現場の切れ目で出勤が月22日→20日に減ると、手取りは<b>{yen(r22.net - rRain.net)}</b>減ります(月{yen(rRain.net)})。
          </p>
        </section>

        <section className="mt-8">
          <h2 className="text-xl font-bold text-gray-900 mb-3">22日出勤のときの内訳</h2>
          <div className="overflow-x-auto rounded-xl border border-gray-200">
            <table className="w-full text-sm">
              <tbody>
                {(
                  [
                    ["総支給", r22.gross, false],
                    ["健康保険", r22.health, true],
                    ["子ども・子育て支援金", r22.kodomo, true],
                    ["厚生年金", r22.pension, true],
                    ["雇用保険(建設業0.6%)", r22.koyo, true],
                    ["所得税(年税額÷12)", r22.incomeTax, true],
                    ["住民税", r22.residentTax, true],
                    ["手取り", r22.net, false],
                  ] as const
                ).map(([k, v, minus]) => (
                  <tr key={k} className="border-t border-gray-100 first:border-t-0">
                    <td className={`px-3 py-2 ${minus ? "text-gray-600" : "font-bold"}`}>{k}</td>
                    <td className={`px-3 py-2 text-right tabular-nums ${minus ? "text-red-600" : "font-bold"}`}>
                      {minus ? "−" : ""}
                      {yen(v)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm text-gray-600 mt-2">
            工場など建設業以外の会社なら雇用保険料が0.5%になり、手取りは{yen(rGeneral.net)}です。
          </p>
        </section>

        <section className="mt-8">
          <h2 className="text-xl font-bold text-gray-900 mb-3">条件が変わると手取りはどうなる?</h2>
          <div className="overflow-x-auto rounded-xl border border-gray-200">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 text-gray-700">
                <tr>
                  <th className="px-3 py-2 text-left">条件(月22日)</th>
                  <th className="px-3 py-2 text-right">手取り(月)</th>
                  <th className="px-3 py-2 text-right">差</th>
                </tr>
              </thead>
              <tbody>
                {(
                  [
                    ["残業を月20時間(1.25倍)", rOt],
                    ["夜勤で毎日7時間が深夜(+25%)", rNight],
                    ["40歳以上(介護保険料が加わる)", r40],
                    ["扶養している家族が1人", rDep],
                  ] as const
                ).map(([k, r]) => (
                  <tr key={k} className="border-t border-gray-100">
                    <td className="px-3 py-2">{k}</td>
                    <td className="px-3 py-2 text-right tabular-nums font-semibold">{yen(r.net)}</td>
                    <td className={`px-3 py-2 text-right tabular-nums ${r.net >= r22.net ? "text-emerald-700" : "text-red-600"}`}>
                      {r.net >= r22.net ? "+" : "−"}
                      {yen(Math.abs(r.net - r22.net))}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm text-gray-600 mt-2">
            1日8時間なら、割増の基になる時給は{yen(r22.hourly)}。残業1時間は{yen(r22.hourly * 1.25)}、深夜の残業1時間は{yen(r22.hourly * 1.5)}です。
          </p>
        </section>

        <section className="mt-8">
          <h2 className="text-xl font-bold text-gray-900 mb-3">日当{label}の一人親方だと?</h2>
          <p className="text-gray-800 leading-relaxed">
            同じ日当{label}・月22日で一人親方として働くと、経費月4万円・青色申告・国民健康保険で計算した1年の手取りは<b>約{man(oya.netAnnual)}</b>(月平均{yen(oya.net)})。
            雇われた場合(約{man(r22.netAnnual)})より{oya.netAnnual >= r22.netAnnual ? "多く" : "少なく"}なり、その差は約{man(Math.abs(r22.netAnnual - oya.netAnnual))}です。
            会社員の日給{label}と同じ手取りを一人親方で残すには、日当<b>{yen(breakEven)}</b>以上が目安になります。
          </p>
          <p className="text-sm mt-2">
            <Link href="/tedori/hitorioyakata" className="text-orange-700 underline font-semibold">一人親方の手取りを詳しく比べる →</Link>
            ・<Link href="/blog/construction/hitorioyakata-guide" className="text-orange-700 underline">一人親方と正社員どっちが得?</Link>
          </p>
        </section>

        <section className="mt-10">
          <h2 className="text-xl font-bold text-gray-900 mb-3">自分の条件で計算する</h2>
          <TedoriApp initialDaily={n} />
        </section>

        <Faq
          items={[
            {
              q: `日給${label}は年収いくらになりますか?`,
              a: `月22日・12か月なら年収(総支給)は約${man(annualGross)}、月20日なら約${man(n * 20 * 12)}、月25日なら約${man(n * 25 * 12)}です。賞与がある会社はこれに上乗せされます。`,
            },
            {
              q: `日給${label}の日給月給制だと、手取りは変わりますか?`,
              a: "同じ総支給なら、天引きされる金額の計算は同じです。違うのは休んだ日の扱いで、日給制は出勤日数で給料が決まり、日給月給制は月給から欠勤した日の分を引く形です。雨で現場が休みの日を欠勤扱いにするかは会社の決まりによります。",
            },
            {
              q: "社会保険に入っていない場合はどうなりますか?",
              a: `国民健康保険と国民年金(2026年度は月17,920円)を自分で払います。下の計算ツールで「残業・夜勤…を入れる」を開き、社会保険を「入っていない」にすると目安が出ます。`,
            },
          ]}
        />

        <nav className="mt-8 flex justify-between text-sm">
          {prev ? (
            <Link href={`/tedori/nikkyu-${prev}`} className="text-orange-700 underline">← 日給{amountLabel(prev)}の手取り</Link>
          ) : <span />}
          {next ? (
            <Link href={`/tedori/nikkyu-${next}`} className="text-orange-700 underline">日給{amountLabel(next)}の手取り →</Link>
          ) : <span />}
        </nav>

        <AmountLinks current={n} />
        <TedoriSources />
      </div>
    </>
  );
}

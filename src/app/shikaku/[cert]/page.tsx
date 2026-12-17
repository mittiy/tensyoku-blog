import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CERTS, CHECKED_AT, INCOME_TYPES, getCert, minFee, type Cert } from "@/lib/shikaku";
import { allowanceNetGain, yen } from "@/lib/tedori";
import { Faq } from "@/components/TedoriParts";
import { TypeBadges, JobBars, CheapWays } from "@/components/ShikakuParts";

type Props = { params: Promise<{ cert: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return CERTS.map((c) => ({ cert: c.slug }));
}

function titleOf(c: Cert) {
  if (c.courses) return `${c.shortName}の資格は何日で取れる?費用・取り方と年収への効き方【2026年】`;
  return `${c.shortName}の受験資格・費用・合格率と年収への効き方【2026年】`;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const c = getCert((await params).cert);
  if (!c) return {};
  const fee = minFee(c);
  return {
    alternates: { canonical: `/shikaku/${c.slug}` },
    title: titleOf(c),
    description: `${c.name}の取り方を整理。${c.hours ? `講習は${c.hours}` : c.exam?.who ?? ""}${c.courses ? `、受講料は${c.courses[0].fee.toLocaleString()}円(教習機関の例)${fee && fee < c.courses[0].fee ? `、免許などがあれば${fee.toLocaleString()}円のコースも` : ""}` : ""}。できる仕事、資格手当の目安、関係する職種の平均年収(公的統計)、安く取る方法まで。`,
  };
}

export default async function CertPage({ params }: Props) {
  const c = getCert((await params).cert);
  if (!c) notFound();
  const fee = minFee(c);
  const gain = c.allowanceMonthly > 0 ? allowanceNetGain(c.allowanceMonthly) : 0;
  const nexts = c.next.map((s) => getCert(s)).filter(Boolean) as Cert[];
  const jobsSorted = [...c.jobs].sort((a, b) => a.income - b.income);
  const related = CERTS.filter((x) => x.slug !== c.slug && x.fields.some((f) => c.fields.includes(f)) && !c.next.includes(x.slug)).slice(0, 6);

  return (
    <>
      <section className="bg-gradient-to-br from-orange-500 to-orange-700 text-white">
        <div className="max-w-5xl mx-auto px-4 py-9 sm:py-11">
          <p className="text-orange-200 text-sm font-medium mb-2">
            <Link href="/shikaku" className="underline">資格ガイド</Link> › {c.kind}
          </p>
          <h1 className="text-2xl sm:text-4xl font-bold leading-tight mb-3">{c.name}</h1>
          <p className="text-orange-50 leading-relaxed max-w-3xl">{c.lead}</p>
        </div>
      </section>

      <div className="max-w-5xl mx-auto px-4 py-8">
        {/* 結論 */}
        <div className="rounded-2xl border-2 border-orange-200 bg-orange-50 p-5 sm:p-6">
          <div className="text-sm font-bold text-orange-700 mb-3">ひと目でわかる{c.shortName}</div>
          <dl className="grid sm:grid-cols-2 gap-x-6 gap-y-3 text-sm">
            {c.hours && (
              <div>
                <dt className="text-gray-500">講習の時間</dt>
                <dd className="font-semibold text-gray-900">{c.hours}</dd>
              </div>
            )}
            {c.courses && (
              <div>
                <dt className="text-gray-500">受講料(教習機関の例、税込)</dt>
                <dd className="font-semibold text-gray-900">
                  {yen(c.courses[0].fee)}(受講資格なしのコース)
                  {fee && fee < c.courses[0].fee && <span className="block text-sm font-normal text-gray-600">免許・資格があれば{yen(fee)}のコースも</span>}
                </dd>
              </div>
            )}
            {c.exam && (
              <>
                <div>
                  <dt className="text-gray-500">受験の条件</dt>
                  <dd className="font-semibold text-gray-900">{c.exam.who}</dd>
                </div>
                <div>
                  <dt className="text-gray-500">受験料</dt>
                  <dd className="font-semibold text-gray-900">{c.exam.fee}</dd>
                </div>
                {c.exam.pass && (
                  <div>
                    <dt className="text-gray-500">合格率</dt>
                    <dd className="font-semibold text-gray-900">{c.exam.pass}</dd>
                  </div>
                )}
              </>
            )}
            <div>
              <dt className="text-gray-500">資格手当の目安</dt>
              <dd className="font-semibold text-gray-900">{c.allowance}</dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="text-gray-500 mb-1">年収への効き方</dt>
              <dd>
                <TypeBadges types={c.types} />
              </dd>
            </div>
          </dl>
        </div>

        <section className="mt-10">
          <h2 className="text-xl font-bold text-gray-900 mb-3">{c.shortName}でできること</h2>
          <p className="text-gray-800 leading-relaxed mb-3">{c.law}</p>
          <ul className="space-y-1.5">
            {c.canDo.map((x) => (
              <li key={x} className="flex gap-2 text-gray-800">
                <span className="text-orange-500">✔</span>
                {x}
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-10">
          <h2 className="text-xl font-bold text-gray-900 mb-3">取り方と費用</h2>
          {c.courses && (
            <>
              <p className="text-sm text-gray-600 mb-3">
                持っている免許や資格によって、受けるコースと時間が変わります。受講料は{c.courseUrl ? <a href={c.courseUrl} target="_blank" rel="noopener noreferrer" className="text-orange-700 underline">コベルコ教習所 市川教習センター</a> : "教習機関"}の例(税込・テキスト代込み、{CHECKED_AT}時点)で、教習機関や地域で違います。
              </p>
              <div className="space-y-2 sm:space-y-0 sm:overflow-x-auto sm:rounded-xl sm:border sm:border-gray-200">
                <table className="hidden sm:table w-full text-sm">
                  <thead className="bg-gray-50 text-gray-700">
                    <tr>
                      <th className="px-3 py-2 text-left">コース</th>
                      <th className="px-3 py-2 text-left">受けられる人</th>
                      <th className="px-3 py-2 text-right whitespace-nowrap">時間・日数</th>
                      <th className="px-3 py-2 text-right">受講料</th>
                    </tr>
                  </thead>
                  <tbody>
                    {c.courses.map((x) => (
                      <tr key={x.name} className="border-t border-gray-100">
                        <td className="px-3 py-2 font-semibold whitespace-nowrap">{x.name}</td>
                        <td className="px-3 py-2 text-gray-700">{x.who}</td>
                        <td className="px-3 py-2 text-right whitespace-nowrap">{x.hours}・{x.days}</td>
                        <td className="px-3 py-2 text-right font-bold tabular-nums">{yen(x.fee)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {c.courses.map((x) => (
                  <div key={x.name} className="sm:hidden rounded-xl border border-gray-200 bg-white p-3.5">
                    <div className="flex justify-between items-baseline">
                      <span className="font-bold text-gray-900">{x.name}</span>
                      <span className="font-bold tabular-nums">{yen(x.fee)}</span>
                    </div>
                    <div className="text-xs text-gray-500 mt-0.5">{x.hours}・{x.days}</div>
                    <div className="text-sm text-gray-700 mt-1.5">{x.who}</div>
                  </div>
                ))}
              </div>
            </>
          )}
          {c.exam && (
            <div className="rounded-xl border border-gray-200 bg-white divide-y divide-gray-100 text-sm">
              {(
                [
                  ["受験の条件", c.exam.who],
                  ["試験の時期", c.exam.when],
                  ["受験料", c.exam.fee],
                  ...(c.exam.pass ? [["合格率", c.exam.pass]] : []),
                ] as [string, string][]
              ).map(([k, v]) => (
                <div key={k} className="grid sm:grid-cols-[8rem_1fr] gap-1 px-4 py-3">
                  <div className="font-semibold text-gray-600">{k}</div>
                  <div className="text-gray-900">{v}</div>
                </div>
              ))}
            </div>
          )}
          {c.tips.length > 0 && (
            <ul className="mt-4 space-y-2">
              {c.tips.map((t) => (
                <li key={t} className="flex gap-2 text-sm text-gray-800 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2.5">
                  <span>💡</span>
                  {t}
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="mt-10">
          <h2 className="text-xl font-bold text-gray-900 mb-3">{c.shortName}と年収の関係</h2>
          <div className="grid sm:grid-cols-2 gap-3 mb-5">
            {c.types.map((t) => (
              <div key={t} className="rounded-xl border border-emerald-200 bg-emerald-50 p-4">
                <div className="font-bold text-emerald-800">
                  {INCOME_TYPES[t].icon} {INCOME_TYPES[t].label}
                </div>
                <div className="text-sm text-emerald-900 mt-1">{INCOME_TYPES[t].desc}</div>
              </div>
            ))}
          </div>
          <p className="text-gray-800 leading-relaxed">{c.incomeNote}</p>

          {gain > 0 && (
            <div className="mt-4 rounded-xl bg-white border border-gray-200 p-4 text-sm text-gray-800 leading-relaxed">
              <b>資格手当を年収に直すと</b>: 手当が月{yen(c.allowanceMonthly)}なら年{yen(c.allowanceMonthly * 12)}。税金と社会保険料を引いた手取りでは、年およそ<b className="text-orange-700">{yen(gain)}</b>増えます(日給1万〜2万円・月22日の会社員で平均した目安)。
              <Link href="/tedori" className="ml-1 text-orange-700 underline">自分の条件で手取りを計算する →</Link>
            </div>
          )}

          <h3 className="text-base font-bold text-gray-900 mt-6 mb-3">{c.shortName}で目指せる職種の平均年収</h3>
          <JobBars items={jobsSorted.map((job) => ({ job }))} />
        </section>

        {nexts.length > 0 && (
          <section className="mt-10">
            <h2 className="text-xl font-bold text-gray-900 mb-3">次に取るとよい資格</h2>
            {c.nextNote && <p className="text-gray-800 mb-3">{c.nextNote}</p>}
            <div className="grid sm:grid-cols-3 gap-3">
              {nexts.map((n) => (
                <Link key={n.slug} href={`/shikaku/${n.slug}`} className="rounded-xl border border-gray-200 bg-white p-4 hover:border-orange-400 hover:shadow-sm transition-all">
                  <div className="text-xs text-gray-500">{n.kind}</div>
                  <div className="font-bold text-gray-900">{n.shortName}</div>
                  <div className="mt-2">
                    <TypeBadges types={n.types} size="xs" />
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

        <section className="mt-10">
          <h2 className="text-xl font-bold text-gray-900 mb-3">費用を安くする方法</h2>
          <CheapWays />
        </section>

        <section className="mt-10">
          <h2 className="text-xl font-bold text-gray-900 mb-3">関連する記事</h2>
          <ul className="space-y-1.5">
            {c.articles.map((a) => (
              <li key={a.href}>
                <Link href={a.href} className="text-orange-700 underline">{a.label}</Link>
              </li>
            ))}
            <li>
              <Link href="/nenshu" className="text-orange-700 underline">スキル・資格別の年収まとめ</Link>
            </li>
          </ul>
        </section>

        <Faq items={c.faq} />

        <section className="mt-10">
          <h2 className="text-lg font-bold text-gray-900 mb-3">ほかの資格</h2>
          <div className="flex flex-wrap gap-2">
            {related.map((r) => (
              <Link key={r.slug} href={`/shikaku/${r.slug}`} className="text-sm rounded-full border border-gray-200 bg-white px-3 py-1.5 text-gray-700 hover:border-orange-400 hover:text-orange-700">
                {r.shortName}
              </Link>
            ))}
            <Link href="/shikaku" className="text-sm rounded-full bg-orange-500 px-3 py-1.5 text-white font-semibold hover:bg-orange-600">
              資格一覧へ
            </Link>
          </div>
        </section>

        <section className="mt-10 rounded-xl border border-gray-200 bg-gray-50 p-5 text-xs text-gray-600 leading-relaxed">
          <h2 className="text-sm font-bold text-gray-800 mb-2">出典({CHECKED_AT}時点)</h2>
          <ul className="list-disc pl-5 space-y-1">
            {c.sources.map((s) => (
              <li key={s.url}>
                <a href={s.url} target="_blank" rel="noopener noreferrer" className="text-orange-700 underline">{s.label}</a>
              </li>
            ))}
            <li>
              職種の平均年収: job tag(厚生労働省 職業情報提供サイト)の各職業ページ「賃金(年収)」(令和7年賃金構造基本統計調査を加工)
            </li>
          </ul>
          <p className="mt-2">資格手当の目安は求人でよく見られる幅で、会社によって大きく違います。受講料・受験料は改定されることがあるので、申込前に各機関で確認してください。</p>
        </section>
      </div>
    </>
  );
}

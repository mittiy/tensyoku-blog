"use client";

import { useMemo, useState } from "react";
import {
  PREFS,
  DEFAULT_EMPLOYEE,
  DEFAULT_OYAKATA,
  calcEmployee,
  calcOyakata,
  breakEvenOyakataDaily,
  yen,
  man,
  type EmployeeInput,
  type OyakataInput,
  type AgeGroup,
} from "@/lib/tedori";

type Tab = "employee" | "oyakata";

const WAGE_CHIPS = [10000, 12000, 13000, 15000, 18000, 20000, 25000];
const OYAKATA_CHIPS = [15000, 18000, 20000, 23000, 25000, 30000];

/* ---------- 入力部品 ---------- */

function NumberField({
  label,
  value,
  onChange,
  step = 1000,
  min = 0,
  max = 1000000,
  unit = "円",
  hint,
}: {
  label: string;
  value: number;
  onChange: (v: number) => void;
  step?: number;
  min?: number;
  max?: number;
  unit?: string;
  hint?: string;
}) {
  const clamp = (v: number) => Math.min(max, Math.max(min, v));
  return (
    <label className="block">
      <span className="block text-sm font-semibold text-gray-800 mb-1">{label}</span>
      <div className="flex items-center gap-1.5">
        <button
          type="button"
          onClick={() => onChange(clamp(value - step))}
          className="w-10 h-11 shrink-0 rounded-lg border border-gray-300 bg-white text-lg font-bold text-gray-600 hover:bg-gray-50"
          aria-label={`${label}を減らす`}
        >
          −
        </button>
        <div className="relative flex-1">
          <input
            type="number"
            inputMode="numeric"
            value={Number.isFinite(value) ? value : 0}
            min={min}
            max={max}
            step={step}
            onChange={(e) => onChange(clamp(Number(e.target.value) || 0))}
            className="w-full h-11 rounded-lg border border-gray-300 px-3 pr-10 text-right text-lg font-bold text-gray-900 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-200"
          />
          <span className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-gray-500">{unit}</span>
        </div>
        <button
          type="button"
          onClick={() => onChange(clamp(value + step))}
          className="w-10 h-11 shrink-0 rounded-lg border border-gray-300 bg-white text-lg font-bold text-gray-600 hover:bg-gray-50"
          aria-label={`${label}を増やす`}
        >
          ＋
        </button>
      </div>
      {hint && <span className="block text-xs text-gray-500 mt-1">{hint}</span>}
    </label>
  );
}

function Chips({ values, current, onPick, fmt }: { values: number[]; current: number; onPick: (v: number) => void; fmt: (v: number) => string }) {
  return (
    <div className="flex flex-wrap gap-1.5 mt-2">
      {values.map((v) => (
        <button
          key={v}
          type="button"
          onClick={() => onPick(v)}
          className={`px-2.5 py-1 rounded-full text-xs font-semibold border transition-colors ${
            current === v ? "bg-orange-500 text-white border-orange-500" : "bg-white text-gray-600 border-gray-300 hover:border-orange-400"
          }`}
        >
          {fmt(v)}
        </button>
      ))}
    </div>
  );
}

function Select<T extends string>({ label, value, onChange, options }: { label: string; value: T; onChange: (v: T) => void; options: { value: T; label: string }[] }) {
  return (
    <label className="block">
      <span className="block text-sm font-semibold text-gray-800 mb-1">{label}</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value as T)}
        className="w-full h-11 rounded-lg border border-gray-300 bg-white px-3 text-sm text-gray-900 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-200"
      >
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </label>
  );
}

const AGE_OPTIONS: { value: AgeGroup; label: string }[] = [
  { value: "under40", label: "39歳以下" },
  { value: "40to64", label: "40〜64歳(介護保険あり)" },
  { value: "over65", label: "65歳以上" },
];

const DEP_OPTIONS = [0, 1, 2, 3, 4].map((n) => ({ value: String(n), label: n === 0 ? "いない" : `${n}人` }));

function Row({ label, value, minus = false, strong = false, sub }: { label: string; value: number; minus?: boolean; strong?: boolean; sub?: string }) {
  if (!strong && value === 0) return null;
  return (
    <div className={`flex items-baseline justify-between py-1.5 ${strong ? "border-t border-gray-200 mt-1 pt-2.5" : ""}`}>
      <span className={`text-sm ${strong ? "font-bold text-gray-900" : "text-gray-600"}`}>
        {label}
        {sub && <span className="ml-1 text-[11px] text-gray-400">{sub}</span>}
      </span>
      <span className={`tabular-nums ${strong ? "text-lg font-bold text-gray-900" : minus ? "text-sm text-red-600" : "text-sm text-gray-800"}`}>
        {minus ? "−" : ""}
        {yen(value)}
      </span>
    </div>
  );
}

/* ---------- 本体 ---------- */

export default function TedoriApp({ initialTab = "employee", initialDaily }: { initialTab?: Tab; initialDaily?: number }) {
  const [tab, setTab] = useState<Tab>(initialTab);
  const [emp, setEmp] = useState<EmployeeInput>({ ...DEFAULT_EMPLOYEE, ...(initialDaily ? { dailyWage: initialDaily } : {}) });
  const [oya, setOya] = useState<OyakataInput>({ ...DEFAULT_OYAKATA, ...(initialDaily && initialTab === "oyakata" ? { dailyWage: initialDaily } : {}) });
  const [showDetail, setShowDetail] = useState(false);

  const setE = <K extends keyof EmployeeInput>(k: K, v: EmployeeInput[K]) => setEmp((p) => ({ ...p, [k]: v }));
  const setO = <K extends keyof OyakataInput>(k: K, v: OyakataInput[K]) => setOya((p) => ({ ...p, [k]: v }));

  const er = useMemo(() => calcEmployee(emp), [emp]);
  const or = useMemo(() => calcOyakata(oya), [oya]);
  // 比較用: 一人親方と同じ日当・日数で、会社に雇われた場合(社会保険あり・建設業)
  const compareEmp = useMemo(
    () => calcEmployee({ ...DEFAULT_EMPLOYEE, pref: emp.pref, dailyWage: oya.dailyWage, days: oya.days, age: oya.age, dependents: oya.dependents }),
    [oya, emp.pref],
  );
  const breakEven = useMemo(() => breakEvenOyakataDaily(compareEmp.netAnnual, oya), [compareEmp.netAnnual, oya]);

  const rainLoss = useMemo(() => {
    if (emp.days < 3) return 0;
    return er.net - calcEmployee({ ...emp, days: emp.days - 2 }).net;
  }, [emp, er.net]);

  const netRate = er.gross > 0 ? Math.round((er.net / er.gross) * 1000) / 10 : 0;

  return (
    <div className="rounded-2xl border border-gray-200 bg-white shadow-sm overflow-hidden">
      {/* タブ */}
      <div className="grid grid-cols-2 border-b border-gray-200 bg-gray-50" role="tablist">
        {(
          [
            ["employee", "👷 日給で雇われて働く"],
            ["oyakata", "🧰 一人親方と比べる"],
          ] as const
        ).map(([t, label]) => (
          <button
            key={t}
            type="button"
            role="tab"
            aria-selected={tab === t}
            onClick={() => setTab(t)}
            className={`py-3.5 text-sm sm:text-base font-bold transition-colors ${
              tab === t ? "bg-white text-orange-600 border-b-2 border-orange-500" : "text-gray-500 hover:text-gray-700"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {tab === "employee" ? (
        <div className="grid md:grid-cols-2 gap-0">
          {/* 入力 */}
          <div className="p-5 sm:p-6 space-y-5 md:border-r border-gray-100">
            <div>
              <NumberField label="日給" value={emp.dailyWage} onChange={(v) => setE("dailyWage", v)} step={500} max={100000} />
              <Chips values={WAGE_CHIPS} current={emp.dailyWage} onPick={(v) => setE("dailyWage", v)} fmt={(v) => `${(v / 10000).toLocaleString()}万`} />
            </div>
            <div>
              <NumberField label="月の出勤日数" value={emp.days} onChange={(v) => setE("days", v)} step={1} max={31} unit="日" hint="雨で休みになった日は引いて入力。週休2日なら20〜22日、週休1日なら25〜26日が目安" />
              <Chips values={[18, 20, 22, 24, 26]} current={emp.days} onPick={(v) => setE("days", v)} fmt={(v) => `${v}日`} />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <Select label="年齢" value={emp.age} onChange={(v) => setE("age", v)} options={AGE_OPTIONS} />
              <Select label="扶養している家族" value={String(emp.dependents)} onChange={(v) => setE("dependents", Number(v))} options={DEP_OPTIONS} />
            </div>

            <button
              type="button"
              onClick={() => setShowDetail((s) => !s)}
              className="w-full text-left text-sm font-semibold text-orange-700 bg-orange-50 border border-orange-200 rounded-lg px-4 py-2.5 hover:bg-orange-100"
            >
              {showDetail ? "▲" : "▼"} 残業・夜勤・資格手当・都道府県などを入れる
            </button>

            {showDetail && (
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <NumberField label="月の残業" value={emp.overtimeHours} onChange={(v) => setE("overtimeHours", v)} step={1} max={200} unit="時間" hint="1.25倍で計算" />
                  <NumberField label="月の深夜(22〜5時)" value={emp.nightHours} onChange={(v) => setE("nightHours", v)} step={1} max={300} unit="時間" hint="夜勤の割増分(+25%)" />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <NumberField label="法定休日の出勤" value={emp.holidayDays} onChange={(v) => setE("holidayDays", v)} step={1} max={10} unit="日" hint="1.35倍で計算" />
                  <NumberField label="1日の所定労働" value={emp.hoursPerDay} onChange={(v) => setE("hoursPerDay", v)} step={0.5} min={1} max={12} unit="時間" hint="割増の時給計算に使う" />
                </div>
                <NumberField label="資格手当などの手当(月)" value={emp.allowance ?? 0} onChange={(v) => setE("allowance", v)} step={1000} max={300000} hint="資格手当・職長手当など。税金と社会保険料がかかる手当" />
                <NumberField label="通勤手当(月)" value={emp.commute} onChange={(v) => setE("commute", v)} step={1000} max={150000} hint="所得税はかからないが、社会保険料と雇用保険料の計算には入る" />
                <div className="grid grid-cols-2 gap-3">
                  <Select
                    label="都道府県(健康保険料率)"
                    value={emp.pref}
                    onChange={(v) => setE("pref", v)}
                    options={[{ value: "全国平均", label: "全国平均(9.90%)" }, ...PREFS.map((p) => ({ value: p, label: p }))]}
                  />
                  <Select
                    label="業種(雇用保険料率)"
                    value={emp.industry}
                    onChange={(v) => setE("industry", v)}
                    options={[
                      { value: "construction", label: "建設業(0.6%)" },
                      { value: "general", label: "工場など一般(0.5%)" },
                    ]}
                  />
                </div>
                <Select
                  label="社会保険"
                  value={emp.shaho ? "yes" : "no"}
                  onChange={(v) => setE("shaho", v === "yes")}
                  options={[
                    { value: "yes", label: "会社の社会保険(健保・厚生年金)に入っている" },
                    { value: "no", label: "入っていない(国保・国民年金を自分で払う)" },
                  ]}
                />
              </div>
            )}

            {/* スマホ: 入力中も手取りが見えるように */}
            <div className="md:hidden sticky bottom-3 z-10">
              <div className="flex items-center justify-between rounded-full bg-gray-900/90 text-white px-5 py-2.5 shadow-lg backdrop-blur">
                <span className="text-xs">手取り(月)</span>
                <span className="text-lg font-bold tabular-nums">{yen(er.net)}</span>
              </div>
            </div>
          </div>

          {/* 結果 */}
          <div className="p-5 sm:p-6 bg-orange-50/40">
            <div className="rounded-xl bg-gradient-to-br from-orange-500 to-amber-500 text-white p-5 shadow">
              <div className="text-sm font-semibold text-orange-50">1か月の手取り(目安)</div>
              <div className="text-4xl sm:text-5xl font-extrabold tabular-nums tracking-tight mt-1">{yen(er.net)}</div>
              <div className="text-sm text-orange-50 mt-2">
                総支給 {yen(er.gross)} の約{netRate}%/年間の手取り 約{man(er.netAnnual)}
              </div>
            </div>

            <div className="mt-4 rounded-xl bg-white border border-gray-200 px-4 py-2">
              <Row label="日給×出勤日数" value={er.base} />
              <Row label="残業代" value={er.overtime} />
              <Row label="深夜割増" value={er.night} />
              <Row label="休日出勤" value={er.holiday} />
              <Row label="資格手当など" value={er.allowance} />
              <Row label="通勤手当" value={emp.commute} />
              <Row label="総支給" value={er.gross} strong />
              <Row label={emp.shaho ? "健康保険" : "国民健康保険(概算)"} value={er.health} minus />
              <Row label="介護保険" value={er.kaigo} minus />
              <Row label="子ども・子育て支援金" value={er.kodomo} minus />
              <Row label={emp.shaho ? "厚生年金" : "国民年金"} value={er.pension} minus />
              <Row label="雇用保険" value={er.koyo} minus />
              <Row label="所得税" value={er.incomeTax} minus sub="年税額÷12" />
              <Row label="住民税" value={er.residentTax} minus sub="前年も同じ収入と仮定" />
              <Row label="手取り" value={er.net} strong />
            </div>

            <ul className="mt-4 space-y-2 text-sm text-gray-700">
              <li className="flex gap-2">
                <span>⏱️</span>
                <span>
                  割増の基になる時給は <b>{yen(er.hourly)}</b>。残業1時間で <b>{yen(er.hourly * 1.25)}</b>、深夜の残業なら <b>{yen(er.hourly * 1.5)}</b>
                </span>
              </li>
              {rainLoss > 0 && (
                <li className="flex gap-2">
                  <span>☔</span>
                  <span>
                    雨などで2日休みになると、手取りは約 <b>{yen(rainLoss)}</b> 減ります(日給制の場合)
                  </span>
                </li>
              )}
            </ul>
          </div>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 gap-0">
          {/* 入力 */}
          <div className="p-5 sm:p-6 space-y-5 md:border-r border-gray-100">
            <div>
              <NumberField label="日当(請求する金額)" value={oya.dailyWage} onChange={(v) => setO("dailyWage", v)} step={500} max={150000} />
              <Chips values={OYAKATA_CHIPS} current={oya.dailyWage} onPick={(v) => setO("dailyWage", v)} fmt={(v) => `${(v / 10000).toLocaleString()}万`} />
            </div>
            <NumberField label="月の稼働日数" value={oya.days} onChange={(v) => setO("days", v)} step={1} max={31} unit="日" />
            <NumberField label="月の経費" value={oya.expenses} onChange={(v) => setO("expenses", v)} step={5000} max={1000000} hint="車・ガソリン・駐車場・道具・作業着・携帯代など。常用(手間請け)なら月3〜6万円が多い" />
            <div className="grid grid-cols-2 gap-3">
              <Select
                label="確定申告"
                value={oya.blue}
                onChange={(v) => setO("blue", v)}
                options={[
                  { value: "blue65", label: "青色(65万控除)" },
                  { value: "blue10", label: "青色(10万控除)" },
                  { value: "white", label: "白色" },
                ]}
              />
              <Select
                label="健康保険"
                value={oya.kenkoMode}
                onChange={(v) => setO("kenkoMode", v)}
                options={[
                  { value: "kokuho", label: "国保(概算)" },
                  { value: "kumiai", label: "建設国保など" },
                ]}
              />
            </div>
            {oya.kenkoMode === "kumiai" && (
              <NumberField label="建設国保などの月額" value={oya.kumiaiMonthly} onChange={(v) => setO("kumiaiMonthly", v)} step={1000} max={200000} hint="組合・家族の人数で変わります。加入先の保険料表で確認を" />
            )}
            <div className="grid grid-cols-2 gap-3">
              <Select label="年齢" value={oya.age} onChange={(v) => setO("age", v)} options={AGE_OPTIONS} />
              <Select label="扶養している家族" value={String(oya.dependents)} onChange={(v) => setO("dependents", Number(v))} options={DEP_OPTIONS} />
            </div>
            <NumberField label="労災保険の特別加入(年額)" value={oya.rousaiAnnual} onChange={(v) => setO("rousaiAnnual", v)} step={5000} max={500000} hint="加入団体の会費とは別。社会保険料控除として計算します" />
            <div className="space-y-2 text-sm">
              <label className="flex items-start gap-2">
                <input type="checkbox" checked={oya.invoice} onChange={(e) => setO("invoice", e.target.checked)} className="mt-1 accent-orange-500" />
                <span>インボイス登録している(消費税を納める。2割特例で計算)</span>
              </label>
              <label className="flex items-start gap-2">
                <input type="checkbox" checked={oya.jigyozei} onChange={(e) => setO("jigyozei", e.target.checked)} className="mt-1 accent-orange-500" />
                <span>個人事業税を計算に入れる(所得290万円を超えた分に5%)</span>
              </label>
            </div>

            <div className="md:hidden sticky bottom-3 z-10">
              <div className="flex items-center justify-between rounded-full bg-gray-900/90 text-white px-5 py-2.5 shadow-lg backdrop-blur">
                <span className="text-xs">一人親方の手取り(年)</span>
                <span className="text-lg font-bold tabular-nums">{man(or.netAnnual)}</span>
              </div>
            </div>
          </div>

          {/* 結果 */}
          <div className="p-5 sm:p-6 bg-orange-50/40">
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-xl bg-gradient-to-br from-orange-500 to-amber-500 text-white p-4 shadow">
                <div className="text-xs font-semibold text-orange-50">一人親方の手取り</div>
                <div className="text-xl sm:text-3xl whitespace-nowrap font-extrabold tabular-nums mt-1">{man(or.netAnnual)}</div>
                <div className="text-xs text-orange-50 mt-1">月平均 {yen(or.net)}</div>
              </div>
              <div className="rounded-xl bg-white border-2 border-gray-200 p-4">
                <div className="text-xs font-semibold text-gray-500">同じ日当で雇われたら</div>
                <div className="text-xl sm:text-3xl whitespace-nowrap font-extrabold tabular-nums text-gray-900 mt-1">{man(compareEmp.netAnnual)}</div>
                <div className="text-xs text-gray-500 mt-1">月平均 {yen(compareEmp.net)}</div>
              </div>
            </div>
            <p className="mt-3 text-sm text-gray-800">
              {or.netAnnual >= compareEmp.netAnnual ? (
                <>
                  一人親方の方が年 <b className="text-orange-600">{man(or.netAnnual - compareEmp.netAnnual)}</b> 多く残ります。
                </>
              ) : (
                <>
                  雇われた方が年 <b className="text-orange-600">{man(compareEmp.netAnnual - or.netAnnual)}</b> 多く残ります。
                </>
              )}
              <br />
              会社員と同じ手取りにするには、一人親方の日当は <b>{yen(breakEven)}</b> 以上が必要です(この条件の場合)。
            </p>

            <div className="mt-4 rounded-xl bg-white border border-gray-200 px-4 py-2">
              <Row label="売上(年)" value={or.sales} sub={`日当×${oya.days}日×12か月`} />
              <Row label="経費" value={or.expenses} minus />
              <Row label="消費税(2割特例)" value={or.shohizei} minus />
              <Row label={oya.kenkoMode === "kokuho" ? "国民健康保険(概算)" : "建設国保など"} value={or.kenko} minus />
              <Row label="国民年金" value={or.nenkin} minus />
              <Row label="労災の特別加入" value={or.rousai} minus />
              <Row label="所得税" value={or.incomeTax} minus />
              <Row label="住民税" value={or.residentTax} minus />
              <Row label="個人事業税" value={or.jigyozei} minus />
              <Row label="手取り(年)" value={or.netAnnual} strong />
            </div>

            <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-gray-700 leading-relaxed">
              <div className="font-bold text-amber-800 mb-1">⚠️ 手取りの差だけで決めないで</div>
              雇われると、会社が社会保険料の半分を払い、将来の<b>厚生年金</b>が上乗せされます。<b>有給休暇・労災保険・雇用保険(失業手当)</b>もあります。一人親方は国民年金だけになり、けがや仕事が切れたときの備えを自分で用意する必要があります。
            </div>
          </div>
        </div>
      )}

      <div className="border-t border-gray-100 bg-gray-50 px-5 py-3 text-xs text-gray-500 leading-relaxed">
        2026年度(令和8年度)の料率で計算した目安です。所得税は令和8年分の年税額を12で割り、住民税は前年も同じ収入だったと仮定しています。賞与は含みません。社会保険料は毎月の総支給から等級を当てはめた概算で、実際は4〜6月の平均などで決まります。
      </div>
    </div>
  );
}

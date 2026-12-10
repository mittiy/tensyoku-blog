// 現場の手取り計算(日給制の会社員 / 一人親方)
// 料率は2026年度(令和8年度)のもの。出典はページ下部に明記している。
// あくまで目安の計算で、実際の天引き額は会社・市区町村・算定時期によって変わる。

/* ---------- 料率(2026年度) ---------- */

// 協会けんぽ 令和8年度 都道府県別 健康保険料率(%、労使合計。令和8年3月分〜)
export const PREF_HEALTH_RATES: Record<string, number> = {
  北海道: 10.28, 青森県: 9.85, 岩手県: 9.51, 宮城県: 10.1, 秋田県: 10.01, 山形県: 9.75, 福島県: 9.5,
  茨城県: 9.52, 栃木県: 9.82, 群馬県: 9.68, 埼玉県: 9.67, 千葉県: 9.73, 東京都: 9.85, 神奈川県: 9.92,
  新潟県: 9.21, 富山県: 9.59, 石川県: 9.7, 福井県: 9.71, 山梨県: 9.55, 長野県: 9.63, 岐阜県: 9.8,
  静岡県: 9.61, 愛知県: 9.93, 三重県: 9.77, 滋賀県: 9.88, 京都府: 9.89, 大阪府: 10.13, 兵庫県: 10.12,
  奈良県: 9.91, 和歌山県: 10.06, 鳥取県: 9.86, 島根県: 9.94, 岡山県: 10.05, 広島県: 9.78, 山口県: 10.15,
  徳島県: 10.24, 香川県: 10.02, 愛媛県: 9.98, 高知県: 10.05, 福岡県: 10.11, 佐賀県: 10.55, 長崎県: 10.06,
  熊本県: 10.08, 大分県: 10.08, 宮崎県: 9.77, 鹿児島県: 10.13, 沖縄県: 9.44,
};
export const PREFS = Object.keys(PREF_HEALTH_RATES);
export const NATIONAL_AVG_HEALTH_RATE = 9.9; // 全国平均

export const KAIGO_RATE = 1.62; // 介護保険料率(40〜64歳、労使合計)
export const KODOMO_RATE = 0.23; // 子ども・子育て支援金率(令和8年4月分〜、労使合計)
export const PENSION_RATE = 18.3; // 厚生年金(労使合計)
export const KOYO_RATE_WORKER = { construction: 0.6, general: 0.5 } as const; // 雇用保険 労働者負担(%)
export const KOKUMIN_NENKIN_MONTHLY = 17920; // 国民年金 令和8年度

// 国民健康保険の概算モデル(市区町村で差が大きいため、平均的な水準で置いた仮定)
export const KOKUHO_MODEL = {
  incomeRate: 0.1, // 所得割(医療分+支援分+子ども・子育て支援金)
  perPerson: 50000, // 均等割(1人あたり年額)
  kaigoIncomeRate: 0.02, // 介護分 所得割(40〜64歳)
  kaigoPerPerson: 16000, // 介護分 均等割
  cap: 920000, // 上限(介護分を除く)
  kaigoCap: 170000,
};

/* ---------- 標準報酬月額 ---------- */

// 健康保険の等級(標準報酬月額と、その等級になる報酬月額の上限)
const HEALTH_GRADES: [number, number][] = [
  [58000, 63000], [68000, 73000], [78000, 83000], [88000, 93000], [98000, 101000], [104000, 107000],
  [110000, 114000], [118000, 122000], [126000, 130000], [134000, 138000], [142000, 146000], [150000, 155000],
  [160000, 165000], [170000, 175000], [180000, 185000], [190000, 195000], [200000, 210000], [220000, 230000],
  [240000, 250000], [260000, 270000], [280000, 290000], [300000, 310000], [320000, 330000], [340000, 350000],
  [360000, 370000], [380000, 395000], [410000, 425000], [440000, 455000], [470000, 485000], [500000, 515000],
  [530000, 545000], [560000, 575000], [590000, 605000], [620000, 635000], [650000, 665000], [680000, 695000],
  [710000, 730000], [750000, 770000], [790000, 810000], [830000, 855000], [880000, 905000], [930000, 955000],
  [980000, 1005000], [1030000, 1055000], [1090000, 1115000], [1150000, 1175000], [1210000, 1235000],
  [1270000, 1295000], [1330000, 1355000], [1390000, Infinity],
];

export function healthStandard(pay: number): number {
  for (const [std, upper] of HEALTH_GRADES) if (pay < upper) return std;
  return 1390000;
}

export function pensionStandard(pay: number): number {
  return Math.min(650000, Math.max(88000, healthStandard(pay)));
}

/* ---------- 税 ---------- */

// 給与所得控除(所得税・令和8年分。最低保障額69万円+特例5万円=74万円)
export function kyuyoKojoIncomeTax(income: number): number {
  if (income <= 2200000) return Math.min(income, 740000);
  return kyuyoKojoBase(income);
}

// 給与所得控除(住民税・令和8年度分=2025年の収入にかかる分。最低保障額65万円)
export function kyuyoKojoResident(income: number): number {
  if (income <= 1900000) return Math.min(income, 650000);
  return kyuyoKojoBase(income);
}

function kyuyoKojoBase(income: number): number {
  if (income <= 3600000) return income * 0.3 + 80000;
  if (income <= 6600000) return income * 0.2 + 440000;
  if (income <= 8500000) return income * 0.1 + 1100000;
  return 1950000;
}

// 基礎控除(所得税・令和8年分。本則62万円+特例加算)
export function kisoKojoIncomeTax(totalIncome: number): number {
  if (totalIncome <= 4890000) return 1040000;
  if (totalIncome <= 6550000) return 670000;
  if (totalIncome <= 23500000) return 620000;
  if (totalIncome <= 24000000) return 480000;
  if (totalIncome <= 24500000) return 320000;
  if (totalIncome <= 25000000) return 160000;
  return 0;
}

// 所得税(復興特別所得税2.1%込み、年額)
export function incomeTaxAnnual(taxable: number): number {
  const t = Math.max(0, Math.floor(taxable / 1000) * 1000);
  let tax: number;
  if (t <= 1950000) tax = t * 0.05;
  else if (t <= 3300000) tax = t * 0.1 - 97500;
  else if (t <= 6950000) tax = t * 0.2 - 427500;
  else if (t <= 9000000) tax = t * 0.23 - 636000;
  else if (t <= 18000000) tax = t * 0.33 - 1536000;
  else if (t <= 40000000) tax = t * 0.4 - 2796000;
  else tax = t * 0.45 - 4796000;
  return Math.floor((tax * 1.021) / 100) * 100;
}

// 住民税(年額。所得割10%+均等割5,000円(森林環境税込み)。非課税ラインは1級地の基準)
export function residentTaxAnnual(totalIncome: number, socialIns: number, dependents: number): number {
  const exemptLine = dependents > 0 ? 350000 * (dependents + 1) + 310000 : 450000;
  if (totalIncome <= exemptLine) return 0;
  const taxable = Math.max(0, totalIncome - socialIns - 430000 - 330000 * dependents);
  const shotokuwari = Math.max(0, Math.floor(taxable / 1000) * 1000 * 0.1 - (taxable > 0 ? 2500 : 0));
  return Math.floor(shotokuwari / 100) * 100 + 5000;
}

/* ---------- 会社員(日給制) ---------- */

export type AgeGroup = "under40" | "40to64" | "over65";
export type Industry = "construction" | "general";

export type EmployeeInput = {
  dailyWage: number; // 日給
  days: number; // 月の出勤日数
  hoursPerDay: number; // 1日の所定労働時間
  overtimeHours: number; // 月の残業時間(1.25倍)
  nightHours: number; // 月の深夜時間(22〜5時。+0.25倍)
  holidayDays: number; // 月の法定休日出勤(1.35倍)
  commute: number; // 月の通勤手当(非課税)
  allowance?: number; // 資格手当などの手当(月、課税)
  pref: string; // 都道府県("全国平均"可)
  age: AgeGroup;
  industry: Industry;
  dependents: number; // 扶養親族(配偶者・16歳以上)
  shaho: boolean; // 会社の社会保険に加入しているか
};

export type EmployeeResult = {
  hourly: number;
  base: number;
  overtime: number;
  night: number;
  holiday: number;
  allowance: number;
  gross: number; // 総支給(通勤手当込み)
  health: number;
  kaigo: number;
  kodomo: number;
  pension: number;
  koyo: number;
  socialTotal: number;
  incomeTax: number;
  residentTax: number;
  net: number; // 手取り(月)
  netAnnual: number;
  grossAnnual: number;
};

export const DEFAULT_EMPLOYEE: EmployeeInput = {
  dailyWage: 13000,
  days: 22,
  hoursPerDay: 8,
  overtimeHours: 0,
  nightHours: 0,
  holidayDays: 0,
  commute: 0,
  pref: "全国平均",
  age: "under40",
  industry: "construction",
  dependents: 0,
  shaho: true,
};

function healthRate(pref: string): number {
  return PREF_HEALTH_RATES[pref] ?? NATIONAL_AVG_HEALTH_RATE;
}

// 被保険者負担分の端数処理(50銭以下切り捨て、50銭超切り上げ)
function half(x: number): number {
  return Math.ceil(x - 0.5);
}

export function calcEmployee(i: EmployeeInput): EmployeeResult {
  const hourly = i.dailyWage / Math.max(1, i.hoursPerDay);
  const base = i.dailyWage * i.days;
  const overtime = Math.round(hourly * 1.25 * i.overtimeHours);
  const night = Math.round(hourly * 0.25 * i.nightHours);
  const holiday = Math.round(i.dailyWage * 1.35 * i.holidayDays);
  const allowance = i.allowance ?? 0;
  const taxablePay = base + overtime + night + holiday + allowance;
  const gross = taxablePay + i.commute;

  let health = 0, kaigo = 0, kodomo = 0, pension = 0, socialTotal: number;
  const koyo = Math.round((gross * KOYO_RATE_WORKER[i.industry]) / 100);

  let residentSocialAnnual: number;
  if (i.shaho) {
    const hs = healthStandard(gross);
    health = half((hs * healthRate(i.pref)) / 200);
    kaigo = i.age === "40to64" ? half((hs * KAIGO_RATE) / 200) : 0;
    kodomo = half((hs * KODOMO_RATE) / 200);
    pension = half((pensionStandard(gross) * PENSION_RATE) / 200);
    socialTotal = health + kaigo + kodomo + pension + koyo;
    residentSocialAnnual = socialTotal * 12;
  } else {
    // 社会保険に入っていない場合は国保+国民年金(自分で納める)
    const annualPay = taxablePay * 12;
    const totalIncome = Math.max(0, annualPay - kyuyoKojoResident(annualPay));
    const kokuho = kokuhoAnnual(totalIncome, i.age, i.dependents);
    const nenkin = i.age === "over65" ? 0 : KOKUMIN_NENKIN_MONTHLY * 12;
    health = Math.round(kokuho / 12);
    pension = Math.round(nenkin / 12);
    socialTotal = health + pension + koyo;
    residentSocialAnnual = socialTotal * 12;
  }

  const annualTaxable = taxablePay * 12;
  // 所得税(令和8年分の年税額を12で割った目安)
  const kyuyoShotoku = Math.max(0, annualTaxable - kyuyoKojoIncomeTax(annualTaxable));
  const itTaxable = kyuyoShotoku - socialTotal * 12 - kisoKojoIncomeTax(kyuyoShotoku) - 380000 * i.dependents;
  const incomeTax = Math.round(incomeTaxAnnual(itTaxable) / 12);
  // 住民税(前年も同じ収入だったと仮定)
  const residentIncome = Math.max(0, annualTaxable - kyuyoKojoResident(annualTaxable));
  const residentTax = Math.round(residentTaxAnnual(residentIncome, residentSocialAnnual, i.dependents) / 12);

  const net = gross - socialTotal - incomeTax - residentTax;
  return {
    hourly, base, overtime, night, holiday, allowance, gross,
    health, kaigo, kodomo, pension, koyo, socialTotal,
    incomeTax, residentTax, net,
    netAnnual: net * 12,
    grossAnnual: gross * 12,
  };
}

/* ---------- 一人親方 ---------- */

export type BlueMode = "blue65" | "blue10" | "white";

export type OyakataInput = {
  dailyWage: number; // 日当(請求額)
  days: number; // 月の稼働日数
  expenses: number; // 月の経費(車・燃料・道具・通信など)
  blue: BlueMode;
  kenkoMode: "kokuho" | "kumiai"; // 市町村国保(概算) / 建設国保など
  kumiaiMonthly: number; // 建設国保などの月額(家族分込み)
  rousaiAnnual: number; // 労災保険の特別加入の保険料(年額)
  invoice: boolean; // インボイス登録(消費税を納める。2割特例で計算)
  jigyozei: boolean; // 個人事業税の対象
  age: AgeGroup;
  dependents: number;
};

export const DEFAULT_OYAKATA: OyakataInput = {
  dailyWage: 20000,
  days: 22,
  expenses: 40000,
  blue: "blue65",
  kenkoMode: "kokuho",
  kumiaiMonthly: 20000,
  rousaiAnnual: 0,
  invoice: false,
  jigyozei: true,
  age: "under40",
  dependents: 0,
};

export function kokuhoAnnual(totalIncome: number, age: AgeGroup, dependents: number): number {
  const m = KOKUHO_MODEL;
  const base = Math.max(0, totalIncome - 430000);
  const people = 1 + dependents;
  const main = Math.min(m.cap, base * m.incomeRate + m.perPerson * people);
  const kaigo = age === "40to64" ? Math.min(m.kaigoCap, base * m.kaigoIncomeRate + m.kaigoPerPerson) : 0;
  return Math.round(main + kaigo);
}

export type OyakataResult = {
  sales: number; // 年間売上
  expenses: number;
  blueDeduction: number;
  income: number; // 事業所得
  kenko: number;
  nenkin: number;
  rousai: number;
  incomeTax: number;
  residentTax: number;
  jigyozei: number;
  shohizei: number;
  netAnnual: number;
  net: number; // 月平均
};

export function calcOyakata(i: OyakataInput): OyakataResult {
  const sales = i.dailyWage * i.days * 12;
  const expenses = i.expenses * 12;
  const shohizei = i.invoice ? Math.floor(((sales / 1.1) * 0.1 * 0.2) / 100) * 100 : 0;
  const preBlue = Math.max(0, sales - expenses - shohizei);
  const blueDeduction = Math.min(preBlue, i.blue === "blue65" ? 650000 : i.blue === "blue10" ? 100000 : 0);
  const income = preBlue - blueDeduction;

  const kenko = i.kenkoMode === "kokuho" ? kokuhoAnnual(income, i.age, i.dependents) : i.kumiaiMonthly * 12;
  const nenkin = i.age === "over65" ? 0 : KOKUMIN_NENKIN_MONTHLY * 12;
  const rousai = i.rousaiAnnual;
  const social = kenko + nenkin + rousai; // 労災の特別加入保険料も社会保険料控除

  const itTaxable = income - social - kisoKojoIncomeTax(income) - 380000 * i.dependents;
  const incomeTax = incomeTaxAnnual(itTaxable);
  const residentTax = residentTaxAnnual(income, social, i.dependents);
  // 個人事業税(第1種事業5%、事業主控除290万円。青色申告特別控除は適用されない)
  const jigyozei = i.jigyozei ? Math.floor(Math.max(0, preBlue - 2900000) * 0.05 / 100) * 100 : 0;

  const netAnnual = sales - expenses - shohizei - kenko - nenkin - rousai - incomeTax - residentTax - jigyozei;
  return {
    sales, expenses, blueDeduction, income, kenko, nenkin, rousai,
    incomeTax, residentTax, jigyozei, shohizei,
    netAnnual, net: Math.round(netAnnual / 12),
  };
}

// 一人親方で、会社員の年間手取りと同じになる日当(二分探索)
export function breakEvenOyakataDaily(targetNetAnnual: number, base: OyakataInput): number {
  let lo = 0, hi = 200000;
  for (let k = 0; k < 40; k++) {
    const mid = (lo + hi) / 2;
    if (calcOyakata({ ...base, dailyWage: mid }).netAnnual < targetNetAnnual) lo = mid;
    else hi = mid;
  }
  return Math.ceil(hi / 100) * 100;
}

export const yen = (n: number) => `${Math.round(n).toLocaleString("ja-JP")}円`;
export const man = (n: number) => `${(Math.round(n / 1000) / 10).toLocaleString("ja-JP")}万円`;

// 金額別ページの対象(日給8,000円〜25,000円)
export const AMOUNT_PAGES = Array.from({ length: 18 }, (_, k) => 8000 + k * 1000);
export const amountLabel = (n: number) => `${n.toLocaleString("ja-JP")}円`;

// 手当が月X円増えたときの、年間の手取りの増え方の目安。
// 社会保険料は等級で段差があり、基準の給料しだいで増え方がぶれるため、日給1万〜2万円(月22日)の会社員で平均した値を返す
export function allowanceNetGain(monthly: number, base: Partial<EmployeeInput> = {}): number {
  let sum = 0, n = 0;
  for (let w = 10000; w <= 20000; w += 250) {
    const b = { ...DEFAULT_EMPLOYEE, ...base, dailyWage: w };
    sum += calcEmployee({ ...b, allowance: monthly }).netAnnual - calcEmployee(b).netAnnual;
    n++;
  }
  return Math.round(sum / n / 100) * 100;
}

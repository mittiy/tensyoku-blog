import Link from "next/link";
import { CERT_KEYWORDS, INCOME_TYPES, jobUrl, type IncomeType, type Job } from "@/lib/shikaku";

export function TypeBadges({ types, size = "sm" }: { types: IncomeType[]; size?: "sm" | "xs" }) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {types.map((t) => (
        <span
          key={t}
          className={`inline-flex items-center gap-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 font-semibold ${
            size === "xs" ? "text-[11px] px-2 py-0.5" : "text-xs px-2.5 py-1"
          }`}
          title={INCOME_TYPES[t].desc}
        >
          <span aria-hidden>{INCOME_TYPES[t].icon}</span>
          {INCOME_TYPES[t].label}
        </span>
      ))}
    </div>
  );
}

// 職種の平均年収を横棒で並べる(job tag)
export function JobBars({ items, max = 750 }: { items: { job: Job; label?: string; href?: string }[]; max?: number }) {
  return (
    <div className="space-y-2.5">
      {items.map(({ job, label, href }) => (
        <div key={job.id + (label ?? "")}>
          <div className="flex items-baseline justify-between gap-2 text-sm">
            <span className="font-semibold text-gray-900">
              <a href={jobUrl(job.id)} target="_blank" rel="noopener noreferrer" className="hover:text-orange-700 hover:underline">
                {job.name}
              </a>
              {label &&
                (href ? (
                  <Link href={href} className="ml-2 text-xs font-medium text-orange-700 underline">
                    {label}
                  </Link>
                ) : (
                  <span className="ml-2 text-xs font-medium text-gray-500">{label}</span>
                ))}
            </span>
            <span className="tabular-nums font-bold text-gray-900 whitespace-nowrap">{job.income.toFixed(1)}万円</span>
          </div>
          <div className="mt-1 h-3 rounded-full bg-gray-100 overflow-hidden">
            <div className="h-full rounded-full bg-gradient-to-r from-orange-400 to-amber-500" style={{ width: `${Math.min(100, (job.income / max) * 100)}%` }} />
          </div>
        </div>
      ))}
      <p className="text-[11px] text-gray-500 leading-relaxed">
        年収はjob tag(厚生労働省 職業情報提供サイト)の「賃金(年収)」で、令和7年賃金構造基本統計調査を加工した、その職種で働く人全体の平均です。資格を持っている人だけの年収ではありません。
      </p>
    </div>
  );
}

export function CheapWays() {
  return (
    <div className="grid sm:grid-cols-3 gap-3 text-sm">
      <div className="rounded-xl border border-gray-200 bg-white p-4">
        <div className="font-bold text-gray-900 mb-1">🏢 会社に負担してもらう</div>
        <p className="text-gray-600 leading-relaxed">
          現場系の資格は、入社後に会社負担で取らせる会社が多くあります。求人票の「資格取得支援」「資格取得費用 全額負担」を確認しましょう。
        </p>
      </div>
      <div className="rounded-xl border border-gray-200 bg-white p-4">
        <div className="font-bold text-gray-900 mb-1">🎓 教育訓練給付金</div>
        <p className="text-gray-600 leading-relaxed">
          雇用保険に一定期間入っていた人は、国の指定講座なら受講料の20%(上限10万円)が戻ります。技能講習にも対象のコースがあります。対象かどうかは
          <a href="https://www.kyufu.mhlw.go.jp/kensaku/" target="_blank" rel="noopener noreferrer" className="text-orange-700 underline">
            厚生労働省の講座検索
          </a>
          で確認できます。
        </p>
      </div>
      <div className="rounded-xl border border-gray-200 bg-white p-4">
        <div className="font-bold text-gray-900 mb-1">🆓 無料の職業訓練</div>
        <p className="text-gray-600 leading-relaxed">
          建設業に就きたい人向けに、技能講習などをまとめて無料で取れる国の訓練があります(
          <a href="https://kensetsu-welcome.mhlw.go.jp/" target="_blank" rel="noopener noreferrer" className="text-orange-700 underline">
            建設業ウェルカム
          </a>
          )。ハローワークの公的職業訓練も受講料は無料です。
        </p>
      </div>
    </div>
  );
}

// 文中の資格名を個別ページへのリンクにする

export function CertText({ text }: { text: string }) {
  const parts: React.ReactNode[] = [];
  let rest = text;
  let k = 0;
  while (rest.length) {
    let hit: { i: number; kw: string; slug: string } | null = null;
    for (const [kw, slug] of CERT_KEYWORDS) {
      const i = rest.indexOf(kw);
      if (i >= 0 && (!hit || i < hit.i || (i === hit.i && kw.length > hit.kw.length))) hit = { i, kw, slug };
    }
    if (!hit) {
      parts.push(rest);
      break;
    }
    if (hit.i > 0) parts.push(rest.slice(0, hit.i));
    if (!hit.slug) {
      parts.push(hit.kw);
      rest = rest.slice(hit.i + hit.kw.length);
      continue;
    }
    parts.push(
      <Link key={k++} href={`/shikaku/${hit.slug}`} className="text-orange-700 underline decoration-orange-300 underline-offset-2 hover:decoration-orange-600">
        {hit.kw}
      </Link>,
    );
    rest = rest.slice(hit.i + hit.kw.length);
  }
  return <>{parts}</>;
}

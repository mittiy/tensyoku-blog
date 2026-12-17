import type { Metadata } from "next";
import Link from "next/link";
import { CERTS, CHECKED_AT, INCOME_TYPES, LADDERS, type IncomeType } from "@/lib/shikaku";
import { allowanceNetGain, yen } from "@/lib/tedori";
import { CertText, CheapWays, JobBars, TypeBadges } from "@/components/ShikakuParts";
import { Faq } from "@/components/TedoriParts";

export const metadata: Metadata = {
  alternates: { canonical: "/shikaku" },
  title: "工場・建設・土木の資格一覧｜職種別に最初に取る資格と費用・年収への効き方【2026年】",
  description:
    "工場・製造業・建設・土木の資格を職種別に一覧で整理。最初に取る資格とステップアップ資格、講習の日数・受講料(2026年)、資格手当の目安、資格で目指せる職種の平均年収(公的統計)までまとめた保存版ガイドです。",
};

type JobRow = {
  job: string;
  first: string;
  stepUp: string;
  articleHref?: string;
  articleLabel?: string;
};

type FieldSection = {
  id: string;
  icon: string;
  label: string;
  color: { text: string; bg: string; border: string };
  note: string;
  rows: JobRow[];
};

const SECTIONS: FieldSection[] = [
  {
    id: "factory",
    icon: "🏭",
    label: "工場・製造業",
    color: { text: "text-blue-800", bg: "bg-blue-50", border: "border-blue-200" },
    note: "工場は「講習数日で取れる資格」で任される仕事が広がり、国家資格で管理側に進める世界です。",
    rows: [
      {
        job: "ライン作業・製造スタッフ",
        first: "フォークリフト運転技能講習",
        stepUp: "玉掛け／機械保全技能士3級",
        articleHref: "/blog/factory/job-beginners-guide",
        articleLabel: "工場転職完全ガイド",
      },
      {
        job: "機械オペレーター",
        first: "フォークリフト／クレーン系講習",
        stepUp: "機械保全技能士2級／電気工事士",
        articleHref: "/blog/factory/useful-certifications",
        articleLabel: "工場で役立つ資格ランキング",
      },
      {
        job: "品質管理・品質保証",
        first: "QC検定3級",
        stepUp: "QC検定2級／ISO9001内部監査員",
        articleHref: "/blog/factory/quality-control-career",
        articleLabel: "品質管理への転職ガイド",
      },
      {
        job: "食品工場スタッフ",
        first: "食品衛生責任者（1日講習）",
        stepUp: "HACCP研修／食品表示検定",
        articleHref: "/blog/factory/food-factory-career",
        articleLabel: "食品工場への転職ガイド",
      },
      {
        job: "化学・塗装・燃料取扱い",
        first: "危険物取扱者 乙種4類",
        stepUp: "危険物取扱者 甲種／衛生管理者",
        articleHref: "/blog/factory/useful-certifications",
        articleLabel: "工場で役立つ資格ランキング",
      },
      {
        job: "設備保全・機械保全",
        first: "機械保全技能士3級",
        stepUp: "機械保全技能士2級／第二種電気工事士",
        articleHref: "/blog/factory/maintenance-career",
        articleLabel: "設備保全への転職ガイド",
      },
      {
        job: "半導体工場スタッフ",
        first: "資格不要（入社後に取得）",
        stepUp: "機械保全技能士／危険物取扱者 乙4",
        articleHref: "/blog/factory/semiconductor-career",
        articleLabel: "半導体工場への転職ガイド",
      },
      {
        job: "期間工",
        first: "資格不要（体力と出勤率が評価軸）",
        stepUp: "フォークリフト／QC検定（正社員登用に有利）",
        articleHref: "/blog/factory/kikanko-guide",
        articleLabel: "期間工完全ガイド",
      },
      {
        job: "溶接工",
        first: "アーク溶接特別教育（2〜3日）",
        stepUp: "溶接技能者評価試験（JIS検定）基本級→専門級",
        articleHref: "/blog/factory/yosetsu-career",
        articleLabel: "溶接工への転職ガイド",
      },
      {
        job: "フォークリフト・構内物流",
        first: "フォークリフト運転技能講習（最大4〜5日）",
        stepUp: "玉掛け／はい作業主任者",
        articleHref: "/blog/factory/forklift-career",
        articleLabel: "フォークリフトの仕事完全ガイド",
      },
      {
        job: "検査・検品",
        first: "資格不要（入社後OJT）",
        stepUp: "QC検定3級→2級",
        articleHref: "/blog/factory/kensa-kenpin-career",
        articleLabel: "検査・検品の仕事ガイド",
      },
      {
        job: "生産管理",
        first: "資格不要（現場経験+Excel）",
        stepUp: "QC検定2級／ビジネス・キャリア検定（生産管理）",
        articleHref: "/blog/factory/seisan-kanri-career",
        articleLabel: "生産管理への転職ガイド",
      },
      {
        job: "プラントオペレーター",
        first: "危険物取扱者 乙4",
        stepUp: "危険物 甲種／高圧ガス製造保安責任者",
        articleHref: "/blog/factory/plant-career",
        articleLabel: "プラント・化学工場で働く",
      },
      {
        job: "機械加工・マシニング",
        first: "資格不要（入社後OJT）",
        stepUp: "機械加工技能士3級→2級→1級",
        articleHref: "/blog/factory/kikai-kako-career",
        articleLabel: "機械加工への転職ガイド",
      },
      {
        job: "プレス加工オペレーター",
        first: "資格不要（入社後に特別教育）",
        stepUp: "金属プレス加工技能士／プレス機械作業主任者",
        articleHref: "/blog/factory/press-kakou-career",
        articleLabel: "プレス加工オペレーターへの転職ガイド",
      },
      {
        job: "射出成形オペレーター",
        first: "資格不要（入社後OJT）",
        stepUp: "プラスチック成形技能士（射出成形作業）",
        articleHref: "/blog/factory/shashutsu-seikei-career",
        articleLabel: "射出成形オペレーターへの転職ガイド",
      },
      {
        job: "板金工（工場板金）",
        first: "資格不要（入社後OJT）／アーク溶接特別教育",
        stepUp: "工場板金技能士／鉄工技能士（製缶作業）",
        articleHref: "/blog/factory/bankin-career",
        articleLabel: "板金工（工場板金）への転職ガイド",
      },
      {
        job: "鋳造工（鋳物・ダイカスト）",
        first: "玉掛け技能講習／フォークリフト運転技能講習",
        stepUp: "鋳造技能士・ダイカスト技能士（2級→1級）",
        articleHref: "/blog/factory/chuzo-career",
        articleLabel: "鋳造工（鋳物工場）への転職ガイド",
      },
      {
        job: "金型工（金型職人）",
        first: "玉掛け技能講習／クレーンの運転の特別教育",
        stepUp: "金型製作技能士（2級→1級）",
        articleHref: "/blog/factory/kanagata-career",
        articleLabel: "金型工（金型職人）への転職ガイド",
      },
      {
        job: "造船技能者（溶接・艤装）",
        first: "アーク溶接等の特別教育／玉掛け技能講習",
        stepUp: "溶接士技量資格（日本海事協会）／クレーン・デリック運転士",
        articleHref: "/blog/factory/zousen-career",
        articleLabel: "造船の仕事（造船技能者）への転職ガイド",
      },
      {
        job: "めっき工（表面処理）",
        first: "不要（入社後に3級めっき技能士）",
        stepUp: "1級・特級めっき技能士／特定化学物質作業主任者／有機溶剤作業主任者／公害防止管理者（水質）",
        articleHref: "/blog/factory/mekki-career",
        articleLabel: "めっき工への転職ガイド",
      },
    ],
  },
  {
    id: "construction",
    icon: "🏗️",
    label: "建設業",
    color: {
      text: "text-orange-800",
      bg: "bg-orange-50",
      border: "border-orange-200",
    },
    note: "職人系は技能士、管理側は施工管理技士が軸。資格手当が月給に直結しやすい業界です。",
    rows: [
      {
        job: "とび職",
        first: "玉掛け／フルハーネス特別教育",
        stepUp: "足場の組立て等作業主任者／とび技能士",
        articleHref: "/blog/construction/tobi-career",
        articleLabel: "とび職への転職ガイド",
      },
      {
        job: "大工",
        first: "丸のこ等取扱い特別教育",
        stepUp: "建築大工技能士／2級建築施工管理技士",
        articleHref: "/blog/construction/carpenter-career",
        articleLabel: "大工への転職ガイド",
      },
      {
        job: "電気工事士",
        first: "第二種電気工事士",
        stepUp: "第一種電気工事士／電気工事施工管理技士",
        articleHref: "/blog/construction/electrician-career",
        articleLabel: "電気工事士への転職ガイド",
      },
      {
        job: "配管工",
        first: "配管技能士3級",
        stepUp: "管工事施工管理技士／給水装置工事主任技術者",
        articleHref: "/blog/construction/plumber-career",
        articleLabel: "配管工への転職ガイド",
      },
      {
        job: "施工管理（現場監督）",
        first: "2級施工管理技士（第一次検定）",
        stepUp: "1級施工管理技士",
        articleHref: "/blog/construction/site-manager-career",
        articleLabel: "施工管理技士への転職ガイド",
      },
      {
        job: "左官",
        first: "左官技能士3級",
        stepUp: "1級左官技能士／登録左官基幹技能者",
        articleHref: "/blog/construction/sakan-career",
        articleLabel: "左官職人への転職ガイド",
      },
      {
        job: "塗装工",
        first: "有機溶剤作業主任者（2日講習）",
        stepUp: "塗装技能士2級→1級",
        articleHref: "/blog/construction/tosou-career",
        articleLabel: "塗装工への転職ガイド",
      },
      {
        job: "造園職人",
        first: "造園技能士3級",
        stepUp: "造園技能士2級→1級／造園施工管理技士",
        articleHref: "/blog/construction/zoen-career",
        articleLabel: "造園職人への転職ガイド",
      },
      {
        job: "内装仕上げ",
        first: "資格不要（ボード貼りから）",
        stepUp: "内装仕上げ施工技能士2級→1級",
        articleHref: "/blog/construction/naiso-career",
        articleLabel: "内装仕上げ職人への転職ガイド",
      },
      {
        job: "型枠大工",
        first: "玉掛け／丸のこ等取扱い特別教育",
        stepUp: "型枠施工技能士2級→1級",
        articleHref: "/blog/construction/katawaku-daiku-career",
        articleLabel: "型枠大工への転職ガイド",
      },
      {
        job: "ビル設備管理（ビルメン）",
        first: "第二種電気工事士／危険物乙4",
        stepUp: "ビルメン4点セット→建築物環境衛生管理技術者",
        articleHref: "/blog/construction/building-mente-career",
        articleLabel: "ビル設備管理への転職ガイド",
      },
      {
        job: "屋根職人（板金・瓦）",
        first: "フルハーネス／足場の組立て等特別教育",
        stepUp: "建築板金技能士2級→1級／かわらぶき技能士",
        articleHref: "/blog/construction/yane-shokunin-career",
        articleLabel: "屋根職人への転職ガイド",
      },
      {
        job: "防水工",
        first: "フルハーネス／有機溶剤作業主任者",
        stepUp: "防水施工技能士2級→1級",
        articleHref: "/blog/construction/bousui-career",
        articleLabel: "防水工への転職ガイド",
      },
      {
        job: "外構・エクステリア",
        first: "小型車両系建設機械（特別教育）",
        stepUp: "ブロック建築技能士2級→1級／エクステリアプランナー",
        articleHref: "/blog/construction/gaikou-career",
        articleLabel: "外構・エクステリア職人への転職ガイド",
      },
      {
        job: "リフォーム職人（多能工）",
        first: "資格不要（クロス・床から）",
        stepUp: "第二種電気工事士／各技能士で幅を拡大",
        articleHref: "/blog/construction/reform-shokunin-career",
        articleLabel: "リフォーム職人への転職ガイド",
      },
      {
        job: "空調・ダクト設備工",
        first: "第二種電気工事士",
        stepUp: "冷媒フロン類取扱技術者／管工事施工管理技士",
        articleHref: "/blog/construction/kucho-setsubi-career",
        articleLabel: "空調・ダクト設備工への転職ガイド",
      },
      {
        job: "エレベーター据付・保守",
        first: "フルハーネス特別教育／第二種電気工事士",
        stepUp: "昇降機等検査員",
        articleHref: "/blog/construction/elevator-career",
        articleLabel: "エレベーター据付・保守の仕事ガイド",
      },
      {
        job: "消防設備の点検・工事",
        first: "消防設備士 乙種6類・乙種4類",
        stepUp: "消防設備士 甲種／消防設備点検資格者",
        articleHref: "/blog/construction/shobo-setsubi-career",
        articleLabel: "消防設備の仕事への転職ガイド",
      },
      {
        job: "ガラス・サッシ施工",
        first: "玉掛け技能講習／フルハーネス特別教育",
        stepUp: "ガラス施工技能士・サッシ施工技能士",
        articleHref: "/blog/construction/glass-sash-career",
        articleLabel: "ガラス・サッシ施工の仕事への転職ガイド",
      },
      {
        job: "シーリング工",
        first: "フルハーネス特別教育／ロープ高所作業の特別教育",
        stepUp: "防水施工技能士（シーリング防水工事作業）",
        articleHref: "/blog/construction/sealing-career",
        articleLabel: "シーリング工への転職ガイド",
      },
    ],
  },
  {
    id: "civil",
    icon: "🚧",
    label: "土木",
    color: {
      text: "text-green-800",
      bg: "bg-green-50",
      border: "border-green-200",
    },
    note: "重機・車両系の資格が入り口。現場経験+土木施工管理技士で管理側への道が開けます。",
    rows: [
      {
        job: "土木作業員",
        first: "玉掛け／車両系建設機械運転技能講習",
        stepUp: "2級土木施工管理技士",
        articleHref: "/blog/civil/doboku-beginners-guide",
        articleLabel: "未経験から土木作業員になるには",
      },
      {
        job: "重機オペレーター",
        first: "車両系建設機械運転技能講習",
        stepUp: "移動式クレーン運転士／不整地運搬車",
        articleHref: "/blog/civil/heavy-equipment-operator",
        articleLabel: "重機オペレーターへの転職ガイド",
      },
      {
        job: "ダンプ運転手",
        first: "中型免許（4t）",
        stepUp: "大型免許（10t）／けん引免許",
        articleHref: "/blog/civil/dump-truck-driver",
        articleLabel: "ダンプ運転手への転職ガイド",
      },
      {
        job: "測量士",
        first: "測量士補",
        stepUp: "測量士／土地家屋調査士",
        articleHref: "/blog/civil/surveyor-career",
        articleLabel: "測量士・測量士補への転職ガイド",
      },
      {
        job: "インフラ点検・維持補修",
        first: "2級土木施工管理技士",
        stepUp: "コンクリート診断士／ドローン国家資格",
        articleHref: "/blog/civil/infra-maintenance",
        articleLabel: "インフラメンテナンス業界への転職",
      },
      {
        job: "舗装工",
        first: "締固め用機械特別教育／車両系建設機械",
        stepUp: "舗装施工管理技術者／2級土木施工管理技士",
        articleHref: "/blog/civil/paving-worker",
        articleLabel: "舗装工への転職ガイド",
      },
      {
        job: "解体工",
        first: "車両系建設機械（解体用）",
        stepUp: "石綿作業主任者／解体工事施工技士",
        articleHref: "/blog/civil/demolition-worker",
        articleLabel: "解体工への転職ガイド",
      },
      {
        job: "トンネル坑内作業",
        first: "車両系建設機械運転技能講習",
        stepUp: "ずい道等掘削等作業主任者／発破技士",
        articleHref: "/blog/civil/tunnel-worker",
        articleLabel: "トンネル工事の仕事ガイド",
      },
      {
        job: "鉄筋工",
        first: "玉掛け技能講習",
        stepUp: "鉄筋施工技能士／登録鉄筋基幹技能者",
        articleHref: "/blog/civil/tekkin-career",
        articleLabel: "鉄筋工への転職ガイド",
      },
      {
        job: "クレーンオペレーター",
        first: "玉掛け＋小型移動式クレーン",
        stepUp: "移動式クレーン運転士免許（5t以上）",
        articleHref: "/blog/civil/crane-operator",
        articleLabel: "クレーンオペレーターへの転職ガイド",
      },
      {
        job: "上下水道工事",
        first: "玉掛け／車両系建設機械",
        stepUp: "給水装置工事主任技術者／土木施工管理技士",
        articleHref: "/blog/civil/jogesuido-career",
        articleLabel: "上下水道工事の仕事ガイド",
      },
      {
        job: "交通誘導警備員",
        first: "新任教育（法定研修・約3〜4日）",
        stepUp: "交通誘導警備業務検定2級→1級",
        articleHref: "/blog/civil/koutsu-yudo-keibi",
        articleLabel: "交通誘導警備員の仕事ガイド",
      },
      {
        job: "橋梁工事",
        first: "玉掛け／高所作業車運転技能講習",
        stepUp: "PC技士／橋梁点検士／土木施工管理技士",
        articleHref: "/blog/civil/kyoryo-koji-career",
        articleLabel: "橋梁工事の仕事ガイド",
      },
      {
        job: "法面工",
        first: "ロープ高所作業特別教育／玉掛け",
        stepUp: "法面施工技能士／2級土木施工管理技士",
        articleHref: "/blog/civil/norimen-koji-career",
        articleLabel: "法面工の仕事ガイド",
      },
      {
        job: "河川・護岸工事",
        first: "玉掛け／車両系建設機械",
        stepUp: "移動式クレーン／2級土木施工管理技士",
        articleHref: "/blog/civil/kasen-gogan-career",
        articleLabel: "河川・護岸工事の仕事ガイド",
      },
      {
        job: "除雪オペレーター",
        first: "車両系建設機械（整地等）／大型特殊免許",
        stepUp: "除雪機械の技術講習／2級土木施工管理技士",
        articleHref: "/blog/civil/josetsu-operator",
        articleLabel: "除雪オペレーターの仕事ガイド",
      },
      {
        job: "杭打ち・基礎工事",
        first: "玉掛け／移動式クレーン",
        stepUp: "車両系建設機械（基礎工事用）／土木施工管理技士",
        articleHref: "/blog/civil/kui-kiso-career",
        articleLabel: "杭打ち・基礎工事の仕事ガイド",
      },
      {
        job: "港湾工事・潜水士",
        first: "潜水士（学科試験のみ）",
        stepUp: "港湾潜水技士／土木施工管理技士",
        articleHref: "/blog/civil/kowan-sensui-career",
        articleLabel: "港湾工事・潜水士の仕事ガイド",
      },
      {
        job: "鉄道の保線作業員",
        first: "資格不要（入社後に社内教育）",
        stepUp: "軌道工事管理者などの社内資格／土木施工管理技士",
        articleHref: "/blog/civil/tetsudo-hosen-career",
        articleLabel: "鉄道の保線作業員への転職ガイド",
      },
      {
        job: "送電線工事（ラインマン）",
        first: "フルハーネス特別教育／玉掛け技能講習",
        stepUp: "小型移動式クレーン／電気工事施工管理技士",
        articleHref: "/blog/civil/soudensen-career",
        articleLabel: "送電線工事（ラインマン）への転職ガイド",
      },
      {
        job: "地質調査・ボーリングオペレーター",
        first: "ボーリングマシンの運転の特別教育／玉掛け技能講習",
        stepUp: "地質調査技士（現場調査部門）／さく井技能士",
        articleHref: "/blog/civil/chishitsu-boring-career",
        articleLabel: "地質調査・ボーリングオペレーターへの転職ガイド",
      },
    ],
  },
];


const TOC = [
  ["#nenshu", "資格と年収の関係"],
  ["#factory", "工場・製造業"],
  ["#construction", "建設業"],
  ["#civil", "土木"],
  ["#kobetsu", "資格別の詳しいページ"],
  ["#hiyou", "講習の日数と費用"],
  ["#faq", "よくある質問"],
] as const;

export default function ShikakuPage() {
  const gain10k = allowanceNetGain(10000);
  const courseCerts = CERTS.filter((c) => c.courses && c.courses.length);

  return (
    <>
      {/* Page hero */}
      <section className="bg-gradient-to-br from-orange-500 to-orange-700 text-white">
        <div className="max-w-5xl mx-auto px-4 py-10 sm:py-14">
          <p className="text-orange-200 text-sm font-medium mb-2">保存版・{CHECKED_AT}更新</p>
          <h1 className="text-3xl sm:text-4xl font-bold leading-tight mb-4">🎓 工場・建設・土木の資格一覧</h1>
          <p className="text-orange-100 max-w-2xl leading-relaxed">
            職種ごとに、最初に取る資格とステップアップ資格を一覧にしました。講習の日数・受講料、資格手当の目安、資格で目指せる職種の平均年収(公的統計)もまとめています。
          </p>
          <nav className="mt-6 flex flex-wrap gap-2" aria-label="目次">
            {TOC.map(([href, label]) => (
              <a key={href} href={href} className="text-xs sm:text-sm rounded-full bg-white/15 hover:bg-white/25 px-3 py-1.5 font-semibold">
                {label}
              </a>
            ))}
          </nav>
        </div>
      </section>

      <div className="max-w-5xl mx-auto px-4 py-10 space-y-14">
        {/* 資格と年収の関係 */}
        <section id="nenshu" className="scroll-mt-20">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">💴 資格と年収の関係</h2>
          <div className="rounded-2xl border-2 border-orange-200 bg-orange-50 p-5 sm:p-6">
            <div className="text-sm font-bold text-orange-700 mb-2">結論</div>
            <ol className="space-y-2.5 text-gray-900 leading-relaxed list-decimal pl-5">
              <li>
                <b>資格手当そのものは月数千円〜1万円台が中心</b>です。月1万円の手当でも、税金と社会保険料を引いた手取りは年<b>約{yen(gain10k)}</b>の増加です(日給1万〜2万円・月22日の会社員で平均した目安)。
              </li>
              <li>
                <b>年収を大きく変えるのは、資格で「就ける職種・立場」が変わること</b>です。公的統計では、建設・土木作業員の平均435.2万円に対して土木施工管理技術者は625.0万円(約190万円の差)、検査工の460.5万円に対して生産・品質管理技術者は703.9万円(約243万円の差)です。
              </li>
              <li>
                だから資格は「手当がいくらか」より<b>「その資格で次にどの職種・立場に行けるか」</b>で選ぶのが近道です。
              </li>
            </ol>
          </div>

          <h3 className="text-lg font-bold text-gray-900 mt-8 mb-3">資格が年収につながる4つの型</h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {(Object.keys(INCOME_TYPES) as IncomeType[]).map((t) => (
              <div key={t} className="rounded-xl border border-emerald-200 bg-emerald-50 p-4">
                <div className="font-bold text-emerald-800">
                  {INCOME_TYPES[t].icon} {INCOME_TYPES[t].label}
                </div>
                <p className="text-sm text-emerald-900 mt-1">{INCOME_TYPES[t].desc}</p>
                <p className="text-xs text-emerald-700 mt-2">
                  例: {CERTS.filter((c) => c.types[0] === t).slice(0, 3).map((c) => c.shortName).join("・")}
                </p>
              </div>
            ))}
          </div>

          <h3 className="text-lg font-bold text-gray-900 mt-8 mb-1">職種の平均年収と、その入口になる資格</h3>
          <p className="text-sm text-gray-600 mb-4">資格名を押すと、取り方・費用・手当の目安が見られます。</p>
          <div className="grid md:grid-cols-2 gap-6">
            {LADDERS.map((l) => (
              <div key={l.title} className="rounded-2xl border border-gray-200 bg-white p-5">
                <div className="font-bold text-gray-900 mb-4">{l.title}</div>
                <JobBars items={l.steps.map((s) => ({ job: s.job, label: s.cert, href: s.slug ? `/shikaku/${s.slug}` : undefined }))} />
              </div>
            ))}
          </div>
          <p className="text-sm text-gray-700 mt-4">
            職種別の年収ランキングは<Link href="/nenshu" className="text-orange-700 underline">年収ガイド</Link>、資格手当を入れた手取りは<Link href="/tedori" className="text-orange-700 underline">手取り計算ツール</Link>で確認できます。
          </p>
        </section>

        {/* Field sections */}
        {SECTIONS.map((section) => (
          <section key={section.id} id={section.id} className="scroll-mt-20">
            <div className="flex items-center gap-3 mb-3">
              <span className="text-3xl">{section.icon}</span>
              <h2 className={`text-2xl font-bold ${section.color.text}`}>{section.label}の資格一覧</h2>
            </div>
            <p className="text-gray-600 text-sm mb-4">{section.note}</p>
            {section.id === "factory" && (
              <p className="text-sm mb-4 rounded-lg bg-blue-50 border border-blue-200 px-4 py-2.5 text-blue-900">
                工場の資格を「役立つ順」に知りたい人は、
                <Link href="/blog/factory/useful-certifications" className="underline font-semibold">工場・製造業で役立つ資格ランキング</Link>
                へ。
              </p>
            )}
            {/* PC: 表 */}
            <div className={`hidden sm:block overflow-x-auto rounded-xl border ${section.color.border}`}>
              <table className="w-full text-sm">
                <thead>
                  <tr className={`${section.color.bg} text-left`}>
                    <th className="px-4 py-3 font-semibold text-gray-800">職種</th>
                    <th className="px-4 py-3 font-semibold text-gray-800">最初に取る資格</th>
                    <th className="px-4 py-3 font-semibold text-gray-800">ステップアップ資格</th>
                    <th className="px-4 py-3 font-semibold text-gray-800">詳しい記事</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 bg-white">
                  {section.rows.map((row) => (
                    <tr key={row.job}>
                      <td className="px-4 py-3 font-medium text-gray-900">{row.job}</td>
                      <td className="px-4 py-3 text-gray-700"><CertText text={row.first} /></td>
                      <td className="px-4 py-3 text-gray-700"><CertText text={row.stepUp} /></td>
                      <td className="px-4 py-3">
                        {row.articleHref ? (
                          <Link href={row.articleHref} className="text-orange-600 hover:text-orange-700 font-medium">
                            {row.articleLabel} →
                          </Link>
                        ) : (
                          <span className="text-gray-400">—</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {/* スマホ: カード */}
            <div className="sm:hidden space-y-2.5">
              {section.rows.map((row) => (
                <div key={row.job} className={`rounded-xl border ${section.color.border} bg-white p-4`}>
                  <div className="font-bold text-gray-900 mb-2">{row.job}</div>
                  <div className="text-sm text-gray-700">
                    <span className={`inline-block text-[11px] font-bold rounded px-1.5 py-0.5 mr-1.5 ${section.color.bg} ${section.color.text}`}>最初</span>
                    <CertText text={row.first} />
                  </div>
                  <div className="text-sm text-gray-700 mt-1.5">
                    <span className="inline-block text-[11px] font-bold rounded px-1.5 py-0.5 mr-1.5 bg-gray-100 text-gray-600">次に</span>
                    <CertText text={row.stepUp} />
                  </div>
                  {row.articleHref && (
                    <Link href={row.articleHref} className="block mt-2 text-sm text-orange-600 font-medium">
                      {row.articleLabel} →
                    </Link>
                  )}
                </div>
              ))}
            </div>
          </section>
        ))}

        {/* 資格別の詳しいページ */}
        <section id="kobetsu" className="scroll-mt-20">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">📚 資格別の詳しいページ</h2>
          <p className="text-gray-600 text-sm mb-4">取り方・費用・受験資格・手当の目安・目指せる職種の年収を資格ごとにまとめています。</p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {CERTS.map((c) => {
              return (
                <Link key={c.slug} href={`/shikaku/${c.slug}`} className="group rounded-xl border border-gray-200 bg-white p-4 hover:border-orange-400 hover:shadow-md transition-all">
                  <div className="text-[11px] text-gray-500">{c.kind}</div>
                  <div className="font-bold text-gray-900 group-hover:text-orange-700">{c.shortName}</div>
                  <div className="text-xs text-gray-600 mt-1">
                    {c.courses ? `${c.courses[0].days}・${c.courses[0].fee.toLocaleString()}円` : c.exam?.pass ? `合格率 ${c.exam.pass.replace(/^.*?(\d+(?:\.\d+)?%).*$/, "$1")}` : "試験あり"}
                  </div>
                  <div className="mt-2">
                    <TypeBadges types={c.types} size="xs" />
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        {/* 講習の日数と費用 */}
        <section id="hiyou" className="scroll-mt-20">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">💰 講習で取れる資格の日数と費用</h2>
          <p className="text-gray-600 text-sm mb-4">
            数日の講習で取れて、会社が費用を出してくれることも多い資格です。受講料はコベルコ教習所 市川教習センターの「受講資格なし」のコースの例(税込・テキスト代込み、{CHECKED_AT}時点)。持っている免許で短く・安くなるコースがあります。
          </p>
          <div className="overflow-x-auto rounded-xl border border-gray-200">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-50 text-left">
                  <th className="px-3 sm:px-4 py-3 font-semibold text-gray-800">資格</th>
                  <th className="px-3 sm:px-4 py-3 font-semibold text-gray-800 whitespace-nowrap">日数</th>
                  <th className="px-3 sm:px-4 py-3 font-semibold text-gray-800 text-right whitespace-nowrap">受講料</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 bg-white">
                {courseCerts.map((c) => (
                  <tr key={c.slug}>
                    <td className="px-3 sm:px-4 py-3">
                      <Link href={`/shikaku/${c.slug}`} className="font-semibold text-orange-700 underline">
                        {c.shortName}
                      </Link>
                      <span className="hidden sm:inline text-xs text-gray-500 ml-2">{c.kind}</span>
                    </td>
                    <td className="px-3 sm:px-4 py-3 text-gray-700 whitespace-nowrap">{c.courses![0].days}({c.courses![0].hours})</td>
                    <td className="px-3 sm:px-4 py-3 text-right tabular-nums font-semibold whitespace-nowrap">{yen(c.courses![0].fee)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <h3 className="text-lg font-bold text-gray-900 mt-8 mb-3">費用を安くする方法</h3>
          <CheapWays />
        </section>

        {/* Roadmap CTA */}
        <section className="bg-orange-50 border border-orange-200 rounded-xl p-6 sm:p-8">
          <h2 className="text-xl font-bold text-gray-900 mb-2">どの順番で取ればいい?</h2>
          <p className="text-gray-700 text-sm leading-relaxed mb-4">
            「講習系 → 技能士 → 施工管理技士」の順に積み上げるのが基本です。建設業の取得順は、こちらの記事で詳しく解説しています。
          </p>
          <Link
            href="/blog/construction/certification-roadmap"
            className="inline-flex items-center px-5 py-2.5 bg-gradient-to-b from-orange-500 to-orange-600 text-white font-semibold rounded-full text-sm hover:from-orange-600 hover:to-orange-700 transition-all shadow-sm"
          >
            建設業の資格取得ロードマップを読む →
          </Link>
        </section>

        <div id="faq" className="scroll-mt-20">
          <Faq
            items={[
              {
                q: "工場で働くなら、最初に取る資格は何がいい?",
                a: "まずはフォークリフト運転技能講習です。普通自動車免許があれば4日・31時間で取れ、工場や倉庫の求人で一番よく求められます。設備保全に進みたいなら、実務経験なしで受けられる機械保全技能士3級もおすすめです。",
              },
              {
                q: "建設・土木で未経験が最初に取る資格は?",
                a: "高所の現場に入るためのフルハーネス特別教育と足場の特別教育(どちらも1日)、次に資材の荷揚げで毎日使う玉掛け技能講習(3日)です。会社で取らせてくれることも多いので、入社前に確認しましょう。",
              },
              {
                q: "資格を取ると年収はいくら上がりますか?",
                a: `資格手当は月数千円〜1万円台が中心で、月1万円なら手取りで年約${yen(gain10k)}の増加です。年収を大きく上げるのは、資格で職種や立場が変わるときで、作業員から施工管理になると平均で200万円前後の差があります。`,
              },
              {
                q: "資格の費用は自分で払うもの?",
                a: "現場系の資格は会社負担で取らせる会社が多くあります。自分で払う場合も、教育訓練給付金で受講料の20%が戻る講座や、無料の職業訓練があります。",
              },
            ]}
          />
        </div>

        <section className="rounded-xl border border-gray-200 bg-gray-50 p-5 text-xs text-gray-600 leading-relaxed">
          <h2 className="text-sm font-bold text-gray-800 mb-2">出典({CHECKED_AT}時点)</h2>
          <ul className="list-disc pl-5 space-y-1">
            <li>
              職種の平均年収:{" "}
              <a href="https://shigoto.mhlw.go.jp/" target="_blank" rel="noopener noreferrer" className="text-orange-700 underline">
                job tag(厚生労働省 職業情報提供サイト)
              </a>
              の各職業の「賃金(年収)」(令和7年賃金構造基本統計調査を加工)。その職種で働く人全体の平均で、資格の有無で分けた数字ではありません
            </li>
            <li>
              講習の時間:{" "}
              <a href="https://kensetsu-welcome.mhlw.go.jp/license/" target="_blank" rel="noopener noreferrer" className="text-orange-700 underline">
                厚生労働省「建設業ウェルカム」資格を調べる
              </a>
            </li>
            <li>
              受講料:{" "}
              <a href="https://www.kobelco-kyoshu.com/licenses/list" target="_blank" rel="noopener noreferrer" className="text-orange-700 underline">
                コベルコ教習所
              </a>
              (市川教習センター)の各講習の案内
            </li>
            <li>資格手当の目安は求人でよく見られる幅で、会社によって大きく違います</li>
          </ul>
        </section>
      </div>
    </>
  );
}

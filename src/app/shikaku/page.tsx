import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "職種別・必要資格まとめ【総集編】",
  description:
    "工場・建設業・土木の職種別に、最初に取るべき資格からステップアップ資格までを一覧で整理。講習系資格の費用・期間の目安も掲載した保存版ガイドです。",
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

const COURSE_CERTS = [
  { name: "フルハーネス特別教育", days: "1日", cost: "約1万円", use: "高所作業全般（実質必須）" },
  { name: "玉掛け技能講習", days: "3日", cost: "約2.5万円", use: "クレーン荷掛け。現場系の定番" },
  { name: "小型移動式クレーン", days: "3日", cost: "約3万円", use: "ユニック車の操作" },
  { name: "フォークリフト運転技能講習", days: "最大5日", cost: "約4万円", use: "工場・倉庫・資材置き場" },
  { name: "車両系建設機械運転技能講習", days: "最大5日", cost: "約4.5万円", use: "バックホウ等の重機運転" },
  { name: "食品衛生責任者", days: "1日", cost: "約1万円", use: "食品工場・飲食関係" },
];

export default function ShikakuPage() {
  return (
    <>
      {/* Page hero */}
      <section className="bg-gradient-to-br from-orange-500 to-orange-700 text-white">
        <div className="max-w-5xl mx-auto px-4 py-10 sm:py-14">
          <p className="text-orange-200 text-sm font-medium mb-2">保存版・総集編</p>
          <h1 className="text-3xl sm:text-4xl font-bold leading-tight mb-4">
            🎓 職種別・必要資格まとめ
          </h1>
          <p className="text-orange-100 max-w-2xl leading-relaxed">
            工場・建設業・土木は「資格がそのまま仕事と年収につながる」業界です。職種ごとに、最初に取るべき資格とステップアップ資格を一覧にまとめました。
          </p>
        </div>
      </section>

      <div className="max-w-5xl mx-auto px-4 py-10 space-y-12">
        {/* Field sections */}
        {SECTIONS.map((section) => (
          <section key={section.id} id={section.id}>
            <div className="flex items-center gap-3 mb-3">
              <span className="text-3xl">{section.icon}</span>
              <h2 className={`text-2xl font-bold ${section.color.text}`}>
                {section.label}
              </h2>
            </div>
            <p className="text-gray-600 text-sm mb-4">{section.note}</p>
            <div
              className={`overflow-x-auto rounded-xl border ${section.color.border}`}
            >
              <table className="w-full text-sm min-w-[640px]">
                <thead>
                  <tr className={`${section.color.bg} text-left`}>
                    <th className="px-4 py-3 font-semibold text-gray-800">職種</th>
                    <th className="px-4 py-3 font-semibold text-gray-800">
                      最初に取る資格
                    </th>
                    <th className="px-4 py-3 font-semibold text-gray-800">
                      ステップアップ資格
                    </th>
                    <th className="px-4 py-3 font-semibold text-gray-800">
                      詳しい記事
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 bg-white">
                  {section.rows.map((row) => (
                    <tr key={row.job}>
                      <td className="px-4 py-3 font-medium text-gray-900 whitespace-nowrap">
                        {row.job}
                      </td>
                      <td className="px-4 py-3 text-gray-700">{row.first}</td>
                      <td className="px-4 py-3 text-gray-700">{row.stepUp}</td>
                      <td className="px-4 py-3">
                        {row.articleHref ? (
                          <Link
                            href={row.articleHref}
                            className="text-orange-600 hover:text-orange-700 font-medium whitespace-nowrap"
                          >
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
          </section>
        ))}

        {/* Course certs cost table */}
        <section>
          <h2 className="text-2xl font-bold text-gray-900 mb-3">
            💰 まず取れる講習系資格の費用・期間
          </h2>
          <p className="text-gray-600 text-sm mb-4">
            数日の講習で取得でき、多くの会社が費用を負担してくれます。転職前に自費で取っておくと選考でも有利です。
          </p>
          <div className="overflow-x-auto rounded-xl border border-gray-200">
            <table className="w-full text-sm min-w-[560px]">
              <thead>
                <tr className="bg-gray-50 text-left">
                  <th className="px-4 py-3 font-semibold text-gray-800">資格</th>
                  <th className="px-4 py-3 font-semibold text-gray-800">期間</th>
                  <th className="px-4 py-3 font-semibold text-gray-800">費用目安</th>
                  <th className="px-4 py-3 font-semibold text-gray-800">主な用途</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 bg-white">
                {COURSE_CERTS.map((cert) => (
                  <tr key={cert.name}>
                    <td className="px-4 py-3 font-medium text-gray-900">
                      {cert.name}
                    </td>
                    <td className="px-4 py-3 text-gray-700 whitespace-nowrap">
                      {cert.days}
                    </td>
                    <td className="px-4 py-3 text-gray-700 whitespace-nowrap">
                      {cert.cost}
                    </td>
                    <td className="px-4 py-3 text-gray-700">{cert.use}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-gray-400 mt-2">
            ※費用は教習機関・地域により異なります。所持免許による免除で期間が短くなる場合があります。
          </p>
        </section>

        {/* Roadmap CTA */}
        <section className="bg-orange-50 border border-orange-200 rounded-xl p-6 sm:p-8">
          <h2 className="text-xl font-bold text-gray-900 mb-2">
            どの順番で取ればいい?
          </h2>
          <p className="text-gray-700 text-sm leading-relaxed mb-4">
            「講習系 → 技能士 → 施工管理技士」の順に積み上げるのが基本です。未経験からの具体的な取得ロードマップは、こちらの記事で詳しく解説しています。
          </p>
          <Link
            href="/blog/construction/certification-roadmap"
            className="inline-flex items-center px-5 py-2.5 bg-gradient-to-b from-orange-500 to-orange-600 text-white font-semibold rounded-full text-sm hover:from-orange-600 hover:to-orange-700 transition-all shadow-sm"
          >
            資格取得ロードマップを読む →
          </Link>
        </section>
      </div>
    </>
  );
}

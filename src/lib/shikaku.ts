// 資格ごとの個別ページ(/shikaku/<slug>)のデータ
// 数字は出典付きで、確認した時点を CHECKED_AT に書く。講習の受講料はコベルコ教習所 市川教習センターの例(税込・テキスト代込み)。
// 職種の年収は job tag(厚生労働省 職業情報提供サイト)の「賃金(年収)」= 令和7年賃金構造基本統計調査を加工した数字で、
// その職種で働く人全体の平均。資格を持っている人だけの年収ではない。

export const CHECKED_AT = "2026年12月10日";

export type IncomeType = "allowance" | "range" | "entry" | "promotion";

export const INCOME_TYPES: Record<IncomeType, { label: string; icon: string; desc: string }> = {
  allowance: { label: "手当型", icon: "💴", desc: "持っているだけで毎月の資格手当が付く" },
  range: { label: "仕事の幅型", icon: "🔧", desc: "できる作業が増え、任される仕事や日当が上がる" },
  entry: { label: "入口型", icon: "🚪", desc: "その資格がないと就けない職種・作業に入れる" },
  promotion: { label: "昇格型", icon: "📈", desc: "職長・主任技術者・管理職になる条件になる" },
};

export type Field = "factory" | "construction" | "civil";

export type Job = { name: string; id: number; income: number; age: number };

// job tag の職業(令和7年賃金構造基本統計調査を加工した年収・年齢)
export const JOBS = {
  crane: { name: "クレーン運転士", id: 549, income: 586.7, age: 47 },
  tobi: { name: "とび", id: 30, income: 414.5, age: 41 },
  dobokuSagyoin: { name: "建設・土木作業員", id: 32, income: 435.2, age: 46 },
  kenki: { name: "建設機械オペレーター", id: 31, income: 487.9, age: 49 },
  forklift: { name: "フォークリフト運転作業員", id: 237, income: 470.1, age: 47 },
  soko: { name: "倉庫作業員", id: 485, income: 406.5, age: 46.3 },
  denkoji: { name: "電気工事士", id: 46, income: 628.1, age: 41.6 },
  tosou: { name: "建築塗装工", id: 43, income: 497.7, age: 41.6 },
  yosetsu: { name: "溶接工", id: 255, income: 454.7, age: 41 },
  bilmen: { name: "ビル施設管理", id: 95, income: 452.3, age: 47 },
  kagaku: { name: "化学製品製造オペレーター", id: 300, income: 550.0, age: 41 },
  boiler: { name: "ボイラーオペレーター", id: 476, income: 452.3, age: 47.3 },
  gs: { name: "ガソリンスタンド・スタッフ", id: 198, income: 384.8, age: 43.6 },
  kensa: { name: "検査工(工業製品)", id: 526, income: 460.5, age: 44 },
  seisanKanri: { name: "生産・品質管理技術者", id: 296, income: 703.9, age: 42 },
  hozen: { name: "産業用ロボットの保守・メンテナンス", id: 233, income: 571.2, age: 42.7 },
  nc: { name: "NC工作機械オペレーター", id: 256, income: 483.9, age: 42.8 },
  dobokuSekokan: { name: "土木施工管理技術者", id: 23, income: 625.0, age: 46 },
  kenchikuSekokan: { name: "建築施工管理技術者", id: 21, income: 679.1, age: 43 },
  denkiGijutsu: { name: "電気技術者", id: 272, income: 703.9, age: 42.1 },
} satisfies Record<string, Job>;

export const jobUrl = (id: number) => `https://shigoto.mhlw.go.jp/User/Occupation/Detail/${id}`;

export type Course = { name: string; hours: string; days: string; who: string; fee: number };

export type Cert = {
  slug: string;
  name: string;
  shortName: string;
  kind: string; // 技能講習 / 特別教育 / 国家試験 など
  fields: Field[];
  lead: string;
  law: string; // 法律上どんな作業に必要か
  canDo: string[];
  hours?: string; // 講習時間(厚労省の建設業ウェルカムの内訳など)
  courses?: Course[];
  courseUrl?: string;
  exam?: { who: string; when: string; fee: string; pass?: string };
  allowance: string; // 資格手当の目安(文章)
  allowanceMonthly: number; // 年収換算の計算に使う月額(0なら手当で計算しない)
  types: IncomeType[];
  incomeNote: string;
  jobs: Job[];
  next: string[]; // 次に取る資格のslug
  nextNote?: string;
  articles: { href: string; label: string }[];
  tips: string[];
  faq: { q: string; a: string }[];
  sources: { label: string; url: string }[];
};

const KOBELCO = "コベルコ教習所 市川教習センター";
const WELCOME = "厚生労働省「建設業ウェルカム」資格を調べる";

export const CERTS: Cert[] = [
  {
    slug: "tamakake",
    name: "玉掛け技能講習",
    shortName: "玉掛け",
    kind: "技能講習",
    fields: ["construction", "civil", "factory"],
    lead: "クレーンで吊る荷にワイヤーを掛けたり外したりする「玉掛け」の資格。建設・土木・工場のどこでも使う、現場系の定番です。",
    law: "つり上げ荷重1トン以上のクレーン・移動式クレーン・デリックの玉掛け作業に必要です(1トン未満は特別教育)。",
    canDo: ["クレーンやユニック車で資材を吊るときのワイヤー掛け・外し", "クレーンの運転者への合図", "工場での重量物の移動・据え付け"],
    hours: "学科12時間+実技7時間=19時間(3日)",
    courses: [
      { name: "受講資格なし", hours: "19時間", days: "3日", who: "誰でも", fee: 30000 },
      { name: "クレーン系の資格がある人", hours: "16時間", days: "3日", who: "移動式クレーン運転士免許・小型移動式クレーン運転技能講習修了者など", fee: 27000 },
    ],
    courseUrl: "https://www.kobelco-kyoshu.com/licenses/slinging-hh/",
    allowance: "月2,000〜5,000円が目安",
    allowanceMonthly: 3000,
    types: ["range", "allowance"],
    incomeNote: "手当は小さめですが、小型移動式クレーンとセットで「吊る」と「掛ける」を一人でこなせると、任される作業と日当が上がりやすい資格です。",
    jobs: [JOBS.crane, JOBS.dobokuSagyoin, JOBS.tobi],
    next: ["kogata-crane", "shokucho"],
    articles: [
      { href: "/blog/civil/crane-operator", label: "クレーンオペレーターへの転職ガイド" },
      { href: "/blog/construction/tobi-career", label: "とび職への転職ガイド" },
      { href: "/blog/construction/late-august-license-course", label: "数日で取れる講習系資格" },
    ],
    tips: ["玉掛けを先に取っておくと、小型移動式クレーンの講習が短いコースになり、受講料も安くなります(市川の例で5,000円安い)。"],
    faq: [
      { q: "玉掛けは何日で取れますか?", a: "受講資格なしのコースで19時間、3日間です。最終日に学科と実技の修了試験があります。" },
      { q: "玉掛けの資格は未経験でも役に立ちますか?", a: "建設・土木の現場では資材の荷揚げで毎日のように使うため、未経験の応募でも「持っている」と書けると評価されやすい資格です。" },
      { q: "1トン未満のクレーンなら資格はいらない?", a: "1トン未満のクレーンの玉掛けは、技能講習ではなく特別教育が必要です。どちらにしても無資格ではできません。" },
    ],
    sources: [
      { label: `${WELCOME}(玉掛け技能講習)`, url: "https://kensetsu-welcome.mhlw.go.jp/license/detail013/" },
      { label: `${KOBELCO}(玉掛け技能講習の受講料)`, url: "https://www.kobelco-kyoshu.com/licenses/slinging-hh/" },
    ],
  },
  {
    slug: "forklift",
    name: "フォークリフト運転技能講習",
    shortName: "フォークリフト",
    kind: "技能講習",
    fields: ["factory"],
    lead: "工場・倉庫・資材置き場で荷物を運ぶフォークリフトの資格。工場系の求人で「あれば尚可」に一番よく出てくる資格です。",
    law: "最大荷重1トン以上のフォークリフトの運転に必要です(1トン未満は特別教育)。公道を走るには、これとは別に自動車の運転免許が必要です。",
    canDo: ["工場・倉庫での荷物の積み下ろし・運搬", "トラックへの積み込み", "資材置き場での資材の移動"],
    hours: "普通自動車免許がある人で学科7時間+実技24時間=31時間(4日)",
    courses: [
      { name: "運転免許なし", hours: "35時間", days: "5日", who: "誰でも", fee: 56000 },
      { name: "普通免許などがある", hours: "31時間", days: "4日", who: "普通・準中型・中型・大型・大型特殊(カタピラ限定)のいずれかの運転免許がある人", fee: 48000 },
    ],
    courseUrl: "https://www.kobelco-kyoshu.com/licenses/forklift-ff/",
    allowance: "月3,000〜5,000円が目安",
    allowanceMonthly: 4000,
    types: ["entry", "allowance"],
    incomeNote: "倉庫作業員(平均406.5万円)からフォークリフト運転作業員(平均470.1万円)へ、担当できる仕事が変わる入口の資格です。",
    jobs: [JOBS.forklift, JOBS.soko],
    next: ["tamakake", "kikai-hozen"],
    articles: [
      { href: "/blog/factory/forklift-career", label: "フォークリフトの仕事完全ガイド" },
      { href: "/blog/factory/useful-certifications", label: "工場・製造業で役立つ資格ランキング" },
    ],
    tips: ["普通自動車免許を持っていると4日・31時間のコースで受けられ、免許なしより8,000円安くなります(市川の例)。"],
    faq: [
      { q: "フォークリフトの免許は何日で取れますか?", a: "普通自動車免許がある人なら31時間で4日、運転免許がない人は35時間で5日です。" },
      { q: "フォークリフトで公道を走れますか?", a: "技能講習はフォークリフトを運転して作業するための資格です。公道を走るには、車の大きさに応じて小型特殊か大型特殊の運転免許が別に必要です。" },
      { q: "フォークリフトの資格手当はいくら?", a: "求人では月3,000〜5,000円くらいが多い印象です。手当より「フォークリフト担当」として仕事の幅が広がることの方が大きい資格です。" },
    ],
    sources: [
      { label: `${WELCOME}(フォークリフト運転技能講習)`, url: "https://kensetsu-welcome.mhlw.go.jp/license/detail011/" },
      { label: `${KOBELCO}(フォークリフト運転技能講習の受講料)`, url: "https://www.kobelco-kyoshu.com/licenses/forklift-ff/" },
    ],
  },
  {
    slug: "kogata-crane",
    name: "小型移動式クレーン運転技能講習",
    shortName: "小型移動式クレーン",
    kind: "技能講習",
    fields: ["construction", "civil"],
    lead: "トラックに付いたクレーン(ユニック車)などを運転する資格。玉掛けとセットで取る人がほとんどです。",
    law: "つり上げ荷重1トン以上5トン未満の移動式クレーンの運転に必要です。5トン以上は移動式クレーン運転士免許、1トン未満は特別教育になります。",
    canDo: ["ユニック車での資材の積み下ろし", "小型のクレーンでの資材の吊り上げ・移動"],
    hours: "学科13時間+実技7時間=20時間(3日)",
    courses: [
      { name: "受講資格なし", hours: "20時間", days: "3日", who: "誰でも", fee: 53000 },
      { name: "玉掛けなどがある", hours: "16時間", days: "3日", who: "玉掛け技能講習修了者・クレーン運転士免許など", fee: 48000 },
    ],
    courseUrl: "https://www.kobelco-kyoshu.com/licenses/mobile-crane-ii/",
    allowance: "月3,000〜1万円が目安",
    allowanceMonthly: 5000,
    types: ["range", "allowance"],
    incomeNote: "クレーン運転士の平均年収は586.7万円。小型移動式クレーンはその入口で、5トン以上の移動式クレーン運転士免許に進むとクレーン専門のオペレーターを目指せます。",
    jobs: [JOBS.crane, JOBS.tobi],
    next: ["tamakake", "sharyokei"],
    nextNote: "大きなクレーンに乗るなら、次は移動式クレーン運転士免許(国家試験)です。",
    articles: [{ href: "/blog/civil/crane-operator", label: "クレーンオペレーターへの転職ガイド" }],
    tips: ["玉掛け技能講習を先に修了しておくと16時間のコースになり、5,000円安くなります(市川の例)。"],
    faq: [
      { q: "ユニック車の運転に必要な資格は?", a: "クレーン部分の操作には、つり上げ荷重に応じて小型移動式クレーン運転技能講習(1〜5トン未満)か特別教育(1トン未満)が必要です。荷を掛けるには玉掛け、トラックを運転するには車の大きさに合った運転免許も必要です。" },
      { q: "玉掛けと小型移動式クレーンはどちらを先に取る?", a: "玉掛けが先がおすすめです。小型移動式クレーンの講習が短いコースになり、受講料も下がります。" },
    ],
    sources: [
      { label: `${WELCOME}(小型移動式クレーン運転技能講習)`, url: "https://kensetsu-welcome.mhlw.go.jp/license/detail012/" },
      { label: `${KOBELCO}(小型移動式クレーン運転技能講習の受講料)`, url: "https://www.kobelco-kyoshu.com/licenses/mobile-crane-ii/" },
    ],
  },
  {
    slug: "sharyokei",
    name: "車両系建設機械運転技能講習(整地・運搬・積込み用及び掘削用)",
    shortName: "車両系建設機械(整地等)",
    kind: "技能講習",
    fields: ["civil", "construction"],
    lead: "バックホウ(油圧ショベル)やブルドーザーを運転する資格。重機オペレーターになるための入口です。",
    law: "機体質量3トン以上のバックホウ・ブルドーザー・ショベルローダーなどの運転に必要です(3トン未満は特別教育)。公道を走るには大型特殊免許が別に必要です。",
    canDo: ["バックホウでの掘削・積み込み", "ブルドーザーでの整地", "造成・道路・河川などの土木工事"],
    hours: "学科13時間+実技25時間=38時間(6日)",
    courses: [
      { name: "受講資格なし", hours: "38時間", days: "6日", who: "誰でも(普通免許だけの人もこのコース)", fee: 115000 },
      { name: "大型特殊免許など", hours: "14時間", days: "2日", who: "大型特殊免許がある人、または普通免許などがあり3トン未満の特別教育修了後3か月以上の運転経験がある人", fee: 47000 },
    ],
    courseUrl: "https://www.kobelco-kyoshu.com/licenses/construction-machinery-nn/",
    allowance: "手当より、オペレーターとしての日当・基本給で差がつく",
    allowanceMonthly: 0,
    types: ["entry", "range"],
    incomeNote: "建設・土木作業員の平均年収435.2万円に対して、建設機械オペレーターは487.9万円。差は約53万円で、手元作業からオペレーターに上がる入口の資格です。",
    jobs: [JOBS.kenki, JOBS.dobokuSagyoin],
    next: ["tamakake", "kogata-crane", "sekokan2"],
    articles: [
      { href: "/blog/civil/heavy-equipment-operator", label: "重機オペレーターへの転職ガイド" },
      { href: "/blog/civil/doboku-sagyoin-sekokan-roadmap", label: "土木作業員から重機オペ、施工管理へ" },
    ],
    tips: [
      "受講資格なしのコースは6日・11.5万円と高め(市川の例)。会社で3トン未満の特別教育を受けて3か月以上乗ってからなら、2日・4.7万円のコースになります。",
      "入社後に会社負担で取らせてくれる会社も多いので、求人票の「資格取得支援」を確認しましょう。",
    ],
    faq: [
      { q: "重機の免許は何日で取れますか?", a: "受講資格なしなら38時間で6日です。大型特殊免許がある人などは14時間・2日のコースがあります。" },
      { q: "普通免許だけだと短いコースになりませんか?", a: "普通免許だけでは短縮されず38時間のコースです。普通免許があって、3トン未満の特別教育修了後に3か月以上の運転経験があれば14時間のコースになります。" },
      { q: "解体用の重機も運転できますか?", a: "解体用(ブレーカーなど)は別の技能講習「車両系建設機械(解体用)」が必要です。整地等を持っていれば短い時間で取れます。" },
    ],
    sources: [
      { label: `${WELCOME}(車両系建設機械運転技能講習 整地等)`, url: "https://kensetsu-welcome.mhlw.go.jp/license/detail003/" },
      { label: `${KOBELCO}(車両系建設機械運転技能講習の受講料)`, url: "https://www.kobelco-kyoshu.com/licenses/construction-machinery-nn/" },
    ],
  },
  {
    slug: "kosho-sagyosha",
    name: "高所作業車運転技能講習",
    shortName: "高所作業車",
    kind: "技能講習",
    fields: ["construction", "factory"],
    lead: "バケットや作業台が上がる高所作業車を運転する資格。電気・設備・塗装・看板の工事でよく使います。",
    law: "作業床の高さが10メートル以上の高所作業車の運転に必要です(10メートル未満は特別教育)。",
    canDo: ["電柱・照明・看板などの高所工事", "工場・倉庫の天井設備の点検や工事", "外壁の塗装・補修"],
    hours: "運転免許がある人で14時間(2日)",
    courses: [
      { name: "受講資格なし", hours: "17時間", days: "2.5日", who: "誰でも", fee: 53000 },
      { name: "運転免許などがある", hours: "14時間", days: "2日", who: "普通・準中型・中型・大型・大型特殊の運転免許がある人、フォークリフトや車両系建設機械の技能講習修了者など", fee: 47000 },
    ],
    courseUrl: "https://www.kobelco-kyoshu.com/licenses/aerial-work-platform-ss/",
    allowance: "月2,000〜5,000円が目安",
    allowanceMonthly: 3000,
    types: ["range"],
    incomeNote: "電気工事士(平均628.1万円)など、高所の作業が多い職種で「現場に入れる人」になるための資格です。",
    jobs: [JOBS.denkoji, JOBS.tosou],
    next: ["full-harness", "denko2"],
    articles: [{ href: "/blog/construction/electrician-career", label: "電気工事士への転職ガイド" }],
    tips: ["普通自動車免許があれば14時間・2日のコースで受けられます。"],
    faq: [
      { q: "10メートル未満の高所作業車なら資格はいらない?", a: "10メートル未満は技能講習ではなく特別教育が必要です。10メートル以上も運転するなら、最初から技能講習を取っておくと困りません。" },
      { q: "高所作業車で公道を走れますか?", a: "高所作業車を道路で走らせるには、車の大きさに合った自動車の運転免許が別に必要です。" },
    ],
    sources: [
      { label: `${WELCOME}(高所作業車運転技能講習)`, url: "https://kensetsu-welcome.mhlw.go.jp/license/detail014/" },
      { label: `${KOBELCO}(高所作業車運転技能講習の受講料)`, url: "https://www.kobelco-kyoshu.com/licenses/aerial-work-platform-ss/" },
    ],
  },
  {
    slug: "full-harness",
    name: "フルハーネス型墜落制止用器具特別教育",
    shortName: "フルハーネス",
    kind: "特別教育",
    fields: ["construction", "civil"],
    lead: "高い所でフルハーネス(安全帯)を使って作業するための特別教育。高所作業がある現場では、実質的に入場の条件です。",
    law: "高さ2メートル以上で作業床を設けることが難しい場所で、フルハーネス型の墜落制止用器具を使って作業する人に必要です(2019年2月から)。",
    canDo: ["足場・鉄骨・屋根の上など高所での作業", "法面(のりめん)など足場の悪い場所での作業"],
    hours: "学科4.5時間+実技1.5時間=6時間(1日)",
    courses: [{ name: "1日コース", hours: "6時間", days: "1日", who: "誰でも", fee: 14000 }],
    courseUrl: "https://www.kobelco-kyoshu.com/licenses/full-harness-2f/",
    allowance: "手当は付かないのが普通。高所の現場に入るための条件",
    allowanceMonthly: 0,
    types: ["entry"],
    incomeNote: "年収を直接上げる資格ではありませんが、ないと高所作業のある現場に入れません。とび・電気・屋根などの職種の前提になります。",
    jobs: [JOBS.tobi, JOBS.denkoji],
    next: ["ashiba", "kosho-sagyosha"],
    articles: [
      { href: "/blog/construction/tobi-career", label: "とび職への転職ガイド" },
      { href: "/blog/construction/late-august-license-course", label: "数日で取れる講習系資格" },
    ],
    tips: ["会社が社内で特別教育を行うことも多く、その場合は無料で受けられます。入社前に取る必要があるかは会社に確認を。"],
    faq: [
      { q: "フルハーネスの特別教育は何時間?", a: "学科4.5時間と実技1.5時間の合計6時間で、1日で終わります。" },
      { q: "フルハーネスの特別教育に有効期限はありますか?", a: "修了に有効期限はありません。ただし会社によっては定期的な再教育を求めることがあります。" },
    ],
    sources: [
      { label: `${WELCOME}(フルハーネス型墜落制止用器具特別教育)`, url: "https://kensetsu-welcome.mhlw.go.jp/license/detail016/" },
      { label: `${KOBELCO}(フルハーネス特別教育の受講料)`, url: "https://www.kobelco-kyoshu.com/licenses/full-harness-2f/" },
    ],
  },
  {
    slug: "ashiba",
    name: "足場の組立て等特別教育",
    shortName: "足場",
    kind: "特別教育",
    fields: ["construction"],
    lead: "足場を組んだりばらしたりする作業に必要な特別教育。とび職や建設現場の作業員が最初に受けるものの一つです。",
    law: "足場の組立て・解体・変更の作業に就く人に必要です(地上での補助作業を除く。2015年7月から)。",
    canDo: ["足場の組立て・解体・変更の作業"],
    hours: "学科6時間(1日)",
    courses: [{ name: "1日コース", hours: "6時間", days: "1日", who: "誰でも", fee: 13000 }],
    courseUrl: "https://www.kobelco-kyoshu.com/licenses/scaffolding-2d/",
    allowance: "手当は付かないのが普通。足場の作業に就くための条件",
    allowanceMonthly: 0,
    types: ["entry"],
    incomeNote: "足場の作業に就くための入口です。経験を3年積むと「足場の組立て等作業主任者」(技能講習)を取れ、現場をまとめる立場に進めます。",
    jobs: [JOBS.tobi, JOBS.dobokuSagyoin],
    next: ["full-harness", "shokucho"],
    nextNote: "足場の経験が3年以上になったら、足場の組立て等作業主任者技能講習を目指せます。",
    articles: [{ href: "/blog/construction/tobi-career", label: "とび職への転職ガイド" }],
    tips: ["フルハーネスの特別教育と一緒に受けると、高所の足場作業の準備がそろいます。"],
    faq: [
      { q: "足場の特別教育は何時間?", a: "学科のみの6時間で、1日で終わります。" },
      { q: "足場の作業主任者との違いは?", a: "特別教育は足場の作業をする人、作業主任者は作業を直接指揮する人のための資格です。作業主任者の技能講習は、原則として足場の作業経験3年以上が受講の条件です。" },
    ],
    sources: [
      { label: `${WELCOME}(足場の組立て等特別教育)`, url: "https://kensetsu-welcome.mhlw.go.jp/license/detail015/" },
      { label: `${KOBELCO}(足場の組立て等特別教育の受講料)`, url: "https://www.kobelco-kyoshu.com/licenses/scaffolding-2d/" },
    ],
  },
  {
    slug: "shokucho",
    name: "職長・安全衛生責任者教育",
    shortName: "職長教育",
    kind: "安全衛生教育",
    fields: ["construction", "civil", "factory"],
    lead: "作業員をまとめて指示を出す「職長」になるための教育。建設業では安全衛生責任者教育とまとめて受けるのが一般的です。",
    law: "建設業・製造業の一部などで、新しく職長として作業者を直接指揮・監督する人に必要な教育です(労働安全衛生法第60条)。2023年4月から食料品製造業なども対象に加わりました。",
    canDo: ["班やチームの作業の段取り・指示", "危険予知や安全の指導", "元請けとの打ち合わせ(安全衛生責任者として)"],
    hours: "14時間(2日)",
    courses: [{ name: "2日コース", hours: "14時間", days: "2日", who: "誰でも(職長になる人)", fee: 22000 }],
    courseUrl: "https://www.kobelco-kyoshu.com/licenses/site-supervisor-3a/",
    allowance: "職長手当として月5,000〜2万円が目安",
    allowanceMonthly: 10000,
    types: ["promotion", "allowance"],
    incomeNote: "職長になると職長手当が付き、次は施工管理(現場監督)へ進む道が開けます。建設・土木作業員の平均435.2万円に対し、土木施工管理技術者は625.0万円です。",
    jobs: [JOBS.dobokuSagyoin, JOBS.dobokuSekokan],
    next: ["sekokan2"],
    articles: [
      { href: "/blog/civil/doboku-sagyoin-sekokan-roadmap", label: "土木作業員から重機オペ、施工管理へ" },
      { href: "/blog/construction/site-manager-career", label: "施工管理技士への転職ガイド" },
    ],
    tips: ["職長になってからおおむね5年ごとに、能力向上教育を受けることがすすめられています。"],
    faq: [
      { q: "職長教育は誰でも受けられますか?", a: "受講の条件は特にありません。職長になる予定の人が受けます。" },
      { q: "職長教育に更新はありますか?", a: "法律で決まった有効期限はありませんが、おおむね5年ごとの能力向上教育がすすめられていて、現場によっては受講を求められます。" },
    ],
    sources: [
      { label: `${KOBELCO}(職長・安全衛生責任者教育の受講料)`, url: "https://www.kobelco-kyoshu.com/licenses/site-supervisor-3a/" },
    ],
  },
  {
    slug: "arc-yosetsu",
    name: "アーク溶接等特別教育",
    shortName: "アーク溶接",
    kind: "特別教育",
    fields: ["factory", "construction"],
    lead: "アーク溶接の作業をするための特別教育。溶接工として働く最初の一歩です。",
    law: "アーク溶接機を使って金属を溶接・溶断する作業に必要です。",
    canDo: ["工場での部品・製品の溶接", "鉄骨・配管などの溶接", "金属の溶断"],
    hours: "学科11時間+実技10時間=21時間(3日)",
    courses: [{ name: "3日コース", hours: "21時間", days: "3日", who: "誰でも", fee: 29000 }],
    courseUrl: "https://www.kobelco-kyoshu.com/licenses/arc-welding-ty/",
    allowance: "特別教育だけでは手当は付きにくい。JISの溶接技能者資格で月数千円〜1万円が目安",
    allowanceMonthly: 0,
    types: ["entry"],
    incomeNote: "溶接工の平均年収は454.7万円。特別教育は入口で、腕を証明するJIS溶接技能者評価試験に受かると手当や任される仕事が増えます。",
    jobs: [JOBS.yosetsu],
    next: ["kikai-hozen"],
    nextNote: "溶接の腕を証明するなら、次はJIS溶接技能者評価試験(日本溶接協会)です。",
    articles: [{ href: "/blog/factory/yosetsu-career", label: "溶接工への転職ガイド" }],
    tips: ["溶接工の求人は「特別教育修了」が最低ラインのことが多く、JISの資格は入社後に会社負担で取る人がほとんどです。"],
    faq: [
      { q: "アーク溶接の特別教育は何日?", a: "学科11時間と実技10時間の合計21時間で、3日間です。" },
      { q: "特別教育とJIS溶接技能者の違いは?", a: "特別教育は溶接の作業をしてよいための教育、JIS溶接技能者評価試験は溶接の腕前を証明する試験です。" },
    ],
    sources: [
      { label: `${WELCOME}(アーク溶接特別教育)`, url: "https://kensetsu-welcome.mhlw.go.jp/license/detail009/" },
      { label: `${KOBELCO}(アーク溶接等特別教育の受講料)`, url: "https://www.kobelco-kyoshu.com/licenses/arc-welding-ty/" },
    ],
  },
  {
    slug: "denko2",
    name: "第二種電気工事士",
    shortName: "第二種電気工事士",
    kind: "国家試験",
    fields: ["construction", "factory"],
    lead: "住宅や店舗の電気工事ができる国家資格。電気工事の仕事に就く入口で、ビルメン(ビル設備管理)でも定番です。",
    law: "一般住宅や小さな店舗など、600ボルト以下で電気を受ける設備の電気工事をするのに必要です。",
    canDo: ["住宅・店舗の配線、コンセント・照明の工事", "ビルや工場の設備の電気関係の作業(範囲内)"],
    exam: {
      who: "受験資格なし。年2回(上期・下期)。学科試験(2027年度からCBTだけ)に受かると技能試験",
      when: "2027年度は上期:申込3月15日〜4月5日・学科4月20日〜6月4日・技能7月17日か18日、下期:申込8月16日〜9月2日・学科9月21日〜11月5日・技能12月11日か12日",
      fee: "インターネット申込12,300円/書面13,800円(非課税。2027年度)。技能試験の練習用の工具・材料代が別にかかります",
      pass: "2026年度上期の学科試験は受験者78,290人、合格率62.2%",
    },
    allowance: "月3,000〜1万円が目安",
    allowanceMonthly: 5000,
    types: ["entry", "allowance"],
    incomeNote: "電気工事士(平均628.1万円)として働くための入口の資格です。ビル施設管理(平均452.3万円)でも、電験三種などと組み合わせて手当が付きます。",
    jobs: [JOBS.denkoji, JOBS.bilmen],
    next: ["denken3", "kosho-sagyosha"],
    nextNote: "電気工事の範囲を広げるなら第一種電気工事士、ビルや工場の電気設備に進むなら電験三種です。",
    articles: [
      { href: "/blog/construction/electrician-career", label: "電気工事士への転職ガイド" },
      { href: "/blog/construction/building-mente-career", label: "ビル設備管理(ビルメン)への転職ガイド" },
    ],
    tips: ["合格しただけでは仕事はできず、都道府県に免状の交付を申請します。", "技能試験は工具と材料をそろえて、候補問題を一通り練習しておくのが合格の近道です。"],
    faq: [
      { q: "第二種電気工事士は未経験でも取れますか?", a: "受験資格はなく、未経験でも受けられます。学科は2026年度上期で合格率62.2%でした。" },
      { q: "受験料はいくら?", a: "2027年度はインターネット申込で12,300円、書面で13,800円です。2026年度より上がりました。改定されることがあるので、申込前に電気技術者試験センターで確認してください。" },
    ],
    sources: [
      { label: "電気技術者試験センター「第二種電気工事士試験」", url: "https://www.shiken.or.jp/construction/second/" },
      { label: "電気技術者試験センター「令和9年度電気工事士試験の実施日程等のご案内」", url: "https://www.shiken.or.jp/construction/upload/R09denkounittei2.pdf" },
      { label: "TAC「第二種電気工事士 合格発表 令和8年度」(合格者数・合格率)", url: "https://www.tac-school.co.jp/kouza_denkikoujisi/denkikoujisi_goukaku.html" },
    ],
  },
  {
    slug: "otsu4",
    name: "危険物取扱者 乙種第4類",
    shortName: "危険物乙4",
    kind: "国家試験",
    fields: ["factory"],
    lead: "ガソリン・灯油・軽油などを扱える国家資格。化学工場・プラント・ビルメン・ガソリンスタンドで役立ちます。",
    law: "ガソリン・灯油・軽油・アルコール類など引火性の液体(第4類危険物)を取り扱うこと、資格のない人の取扱いに立ち会うことができます。",
    canDo: ["化学工場・塗料工場などでの危険物の取扱い", "ボイラーや発電機の燃料の管理", "ガソリンスタンドでの給油の監督"],
    exam: {
      who: "受験資格なし。都道府県ごとに年に何回も実施(消防試験研究センター)",
      when: "都道府県によって違います。毎月のように実施している地域もあります",
      fee: "5,300円(2024年5月から)",
      pass: "2025年度(令和7年度)は31.9%",
    },
    allowance: "月2,000〜5,000円が目安",
    allowanceMonthly: 3000,
    types: ["allowance", "entry"],
    incomeNote: "化学製品製造オペレーターの平均年収は550.0万円。乙4は化学工場・プラントで働く人がまず取る資格で、手当が付く会社も多くあります。",
    jobs: [JOBS.kagaku, JOBS.boiler, JOBS.gs],
    next: ["denko2", "kikai-hozen"],
    nextNote: "ビルメンを目指すなら、第二種電気工事士・2級ボイラー技士・第三種冷凍機械責任者とあわせた「ビルメン4点セット」が定番です。",
    articles: [
      { href: "/blog/factory/plant-career", label: "プラント・化学工場で働く" },
      { href: "/blog/construction/building-mente-career", label: "ビル設備管理(ビルメン)への転職ガイド" },
    ],
    tips: ["合格率は3割ほどですが、出題範囲が狭いので、過去問を繰り返せば1〜2か月の勉強で合格する人も多い資格です。"],
    faq: [
      { q: "乙4の合格率は?", a: "2025年度(令和7年度)は31.9%でした。毎年30%前後です。" },
      { q: "乙4の受験料は?", a: "5,300円です(2024年5月から)。" },
    ],
    sources: [
      { label: "青森県「危険物取扱者試験の手数料の改定」", url: "https://www.pref.aomori.lg.jp/soshiki/kikikanri/shobohoan/shikentesuryo_20240501.html" },
      { label: "TAC「危険物取扱者 試験ガイド」(合格率)", url: "https://www.tac-school.co.jp/kouza_kikenbutsu/kouza_kikenbutsu_guide.html" },
    ],
  },
  {
    slug: "qc-kentei",
    name: "QC検定(品質管理検定)",
    shortName: "QC検定",
    kind: "民間検定",
    fields: ["factory"],
    lead: "品質管理の知識を証明する検定。検査・品質管理・品質保証の仕事に進むときに評価されます。",
    law: "法律で決まった独占業務はない民間検定(日本規格協会など)です。製造業の社内で昇格の条件にしている会社があります。",
    canDo: ["品質のデータを集めて分析する(QC七つ道具など)", "不良の原因を調べて改善する", "品質管理・品質保証の部署への異動や転職でのアピール"],
    exam: {
      who: "受検資格なし。3級・4級はCBT(テストセンター)、1級・2級は筆記",
      when: "3級・4級は長い受検期間があり、第43回は2026年12月14日〜2027年3月21日。1級・2級は年2回(3月・9月)で、第43回は2027年3月21日",
      fee: "4級4,400円、3級5,830円、2級7,150円、1級11,880円(税込、個人申込)",
    },
    allowance: "手当が出ない会社も多い。2級以上で月数千円〜1万円の会社がある",
    allowanceMonthly: 5000,
    types: ["promotion"],
    incomeNote: "検査工(工業製品)の平均年収460.5万円に対して、生産・品質管理技術者は703.9万円。QC検定は現場の検査から品質管理の仕事へ進むときの足がかりになります。",
    jobs: [JOBS.kensa, JOBS.seisanKanri],
    next: ["kikai-hozen"],
    articles: [
      { href: "/blog/factory/quality-control-career", label: "品質管理・品質保証への転職ガイド" },
      { href: "/blog/factory/kensa-kenpin-career", label: "検査・検品の仕事ガイド" },
    ],
    tips: ["未経験なら3級から。品質管理の仕事を狙うなら2級まで取ると、書類で目に留まりやすくなります。"],
    faq: [
      { q: "QC検定は何級から受ければいい?", a: "工場の現場で働く人なら3級から始める人が多いです。品質管理・品質保証の仕事に就きたいなら2級を目指しましょう。" },
      { q: "QC検定の受検料は?", a: "個人申込で4級4,400円、3級5,830円、2級7,150円、1級11,880円です(税込)。" },
    ],
    sources: [
      { label: "日本規格協会「QC検定 3級・4級(CBT)」", url: "https://webdesk.jsa.or.jp/common/W10K0500/index/qc/qc_next_cbt/" },
      { label: "日本規格協会「QC検定 1級・2級」", url: "https://webdesk.jsa.or.jp/common/W10K0500/index/qc/qc_next_kentei/" },
    ],
  },
  {
    slug: "kikai-hozen",
    name: "機械保全技能士",
    shortName: "機械保全技能士",
    kind: "国家検定(技能検定)",
    fields: ["factory"],
    lead: "工場の機械や設備を点検・修理する「設備保全」の腕を証明する国家検定。設備保全の仕事に進むなら一番の定番です。",
    law: "独占業務はありませんが、国が認める技能検定で、合格すると「機械保全技能士」と名乗れます。",
    canDo: ["工場の生産設備の点検・故障の修理", "設備の異常の原因を調べる", "電気系・機械系の保全作業"],
    exam: {
      who: "3級は実務経験を問わない。2級は実務経験2年以上、1級は7年以上(学歴などで短くなる)",
      when: "年2回。2026年度の第2回は2級が12月13日、3級(機械系)が2027年1月10日",
      fee: "2級は学科4,600円+実技15,400円=20,000円(非課税)。3級は年齢や学生かどうかで変わります",
    },
    allowance: "2級で月5,000〜1.5万円が目安",
    allowanceMonthly: 10000,
    types: ["allowance", "promotion"],
    incomeNote: "設備の保守・メンテナンス(産業用ロボットの保守など)の平均年収は571.2万円で、機械を動かすオペレーター(NC工作機械オペレーターで483.9万円)より高めです。",
    jobs: [JOBS.hozen, JOBS.nc],
    next: ["denko2", "denken3"],
    nextNote: "電気系の保全もできるようになるなら、第二種電気工事士との組み合わせが強力です。",
    articles: [{ href: "/blog/factory/maintenance-career", label: "設備保全・機械保全への転職ガイド" }],
    tips: ["3級は実務経験なしで受けられます。工場の仕事を始めたら、まず3級で基礎を固めるのがおすすめです。"],
    faq: [
      { q: "機械保全技能士の受検資格は?", a: "3級は実務経験を問いません。2級は2年以上、1級は7年以上の実務経験が必要です(学歴などで短くなります)。" },
      { q: "機械保全技能士の受検料は?", a: "2級は学科4,600円・実技15,400円で、両方受けると20,000円です。3級は年齢や学生かどうかで金額が変わります。" },
    ],
    sources: [{ label: "日本プラントメンテナンス協会「機械保全技能検定」", url: "https://www.kikaihozenshi.jp/" }],
  },
  {
    slug: "sekokan2",
    name: "2級施工管理技士(土木・建築など)",
    shortName: "2級施工管理技士",
    kind: "国家試験(施工管理技術検定)",
    fields: ["construction", "civil"],
    lead: "現場監督として工事全体を管理するための国家資格。職人・作業員から管理側へ進むときの一番の資格です。",
    law: "合格すると、建設業の現場に置く「主任技術者」になれます。土木・建築・電気工事・管工事などの種目があります。",
    canDo: ["工事の工程・品質・安全・原価の管理", "主任技術者として現場に置かれる", "職人への指示や発注者との打ち合わせ"],
    exam: {
      who: "第一次検定は、その年度の末に17歳以上なら誰でも受けられる。第二次検定は第一次検定の合格後に実務経験3年以上(1級の第一次検定に合格していれば1年以上)。2024〜2028年度は旧受検資格も選べる",
      when: "2027年度の前期(第一次検定のみ)は土木が6月6日、建築・電気工事が6月13日。後期は土木が10月24日、建築・電気工事が11月14日。申込は建築・電気工事の前期が2月5日〜26日、土木の前期が3月3日〜17日",
      fee: "受検手数料は種目と検定によって違います。試験機関の案内で確認してください",
    },
    allowance: "月5,000〜1.5万円が目安(1級なら月1〜3万円)",
    allowanceMonthly: 10000,
    types: ["promotion", "allowance"],
    incomeNote: "土木施工管理技術者の平均年収は625.0万円、建築施工管理技術者は679.1万円。建設・土木作業員(435.2万円)とは200万円前後の差があり、資格で立場が変わる効果が一番大きい資格です。",
    jobs: [JOBS.dobokuSekokan, JOBS.kenchikuSekokan, JOBS.dobokuSagyoin],
    next: ["shokucho"],
    nextNote: "経験を積んだら1級施工管理技士へ。大きな現場の監理技術者になれます。",
    articles: [
      { href: "/blog/construction/sekokan-shiken-nittei-2027", label: "施工管理技士の試験日2027(1級・2級の全種目)" },
      { href: "/blog/construction/site-manager-career", label: "施工管理技士への転職ガイド" },
      { href: "/blog/civil/doboku-sagyoin-sekokan-roadmap", label: "土木作業員から重機オペ、施工管理へ" },
      { href: "/blog/civil/sekokan-chokuzen-1month", label: "2級土木施工管理技士 直前1か月の勉強法" },
    ],
    tips: ["第一次検定は実務経験なしで受けられるので、現場に出る前の若いうちに受けておくと、第二次検定までの年数を早く数え始められます。"],
    faq: [
      { q: "2級施工管理技士は実務経験なしで受けられますか?", a: "第一次検定は年度末に17歳以上なら実務経験なしで受けられます。第二次検定には、第一次検定の合格後に3年以上の実務経験が必要です。" },
      { q: "受検資格はいつ変わったのですか?", a: "2024年度(令和6年度)から新しい受検資格になりました。2028年度までは経過措置で、旧受検資格で受けることもできます。" },
    ],
    sources: [
      { label: "国土交通省「令和6年度以降の技術検定の基本的な方針について」", url: "https://www.mlit.go.jp/tochi_fudousan_kensetsugyo/const/content/001624406.pdf" },
      { label: "国土交通省「令和9年度技術検定のスケジュール等を公表します」", url: "https://www.mlit.go.jp/report/press/tochi_fudousan_kensetsugyo13_hh_000001_00375.html" },
    ],
  },
  {
    slug: "denken3",
    name: "第三種電気主任技術者(電験三種)",
    shortName: "電験三種",
    kind: "国家試験",
    fields: ["factory", "construction"],
    lead: "ビルや工場の受変電設備の保安を監督できる国家資格。難関ですが、ビルメン・工場の設備で年収を上げる代表的な資格です。",
    law: "電圧5万ボルト未満の事業用電気工作物(ビル・工場の受変電設備など)の工事・維持・運用の保安の監督ができます。",
    canDo: ["ビル・工場の受変電設備の保安の監督", "電気主任技術者として選任される", "電気設備の点検・管理"],
    exam: {
      who: "受験資格なし。年2回(上期・下期)、CBTか筆記。理論・電力・機械・法規の4科目で、受かった科目は3年間有効",
      when: "2026年度下期は申込11月、CBT試験2027年2月4日〜28日、筆記試験3月21日",
      fee: "インターネット申込7,700円/書面8,100円(非課税)",
      pass: "2025年度(令和7年度)は13.0%",
    },
    allowance: "月5,000〜1万円が目安(電気主任技術者に選任されると月1〜3万円の会社も)",
    allowanceMonthly: 10000,
    types: ["allowance", "promotion"],
    incomeNote: "電気技術者の平均年収は703.9万円。ビル施設管理(平均452.3万円)の中でも、電験三種を持って選任される人は手当と待遇が大きく変わります。",
    jobs: [JOBS.denkiGijutsu, JOBS.bilmen],
    next: ["denko2"],
    articles: [{ href: "/blog/construction/building-mente-career", label: "ビル設備管理(ビルメン)への転職ガイド" }],
    tips: ["科目合格が3年間有効なので、1年に1〜2科目ずつ受かっていく作戦の人も多いです。"],
    faq: [
      { q: "電験三種の合格率は?", a: "2025年度(令和7年度)は13.0%でした。科目ごとに合格を積み上げられます。" },
      { q: "電験三種の受験料は?", a: "インターネット申込で7,700円、書面で8,100円です。" },
    ],
    sources: [
      { label: "電気技術者試験センター「第三種電気主任技術者試験」", url: "https://www.shiken.or.jp/chief/third/" },
      { label: "アルク「電験三種の難易度」(令和7年度の合格率)", url: "https://www.alc.co.jp/license/denken3/nanido/" },
    ],
  },
];

export const getCert = (slug: string) => CERTS.find((c) => c.slug === slug);

export const minFee = (c: Cert) => (c.courses && c.courses.length ? Math.min(...c.courses.map((x) => x.fee)) : null);

// 本文中の資格名を個別ページにリンクするためのキーワード(長いものから順に当てる)
export const CERT_KEYWORDS: [string, string][] = (
  [
    ["小型移動式クレーン", "kogata-crane"],
    ["フォークリフト運転技能講習", "forklift"],
    ["フォークリフト", "forklift"],
    ["玉掛け技能講習", "tamakake"],
    ["玉掛け", "tamakake"],
    ["車両系建設機械", "sharyokei"],
    ["高所作業車", "kosho-sagyosha"],
    ["フルハーネス", "full-harness"],
    ["足場の組立て等特別教育", "ashiba"],
    ["足場特別教育", "ashiba"],
    ["職長教育", "shokucho"],
    ["職長・安全衛生責任者教育", "shokucho"],
    ["アーク溶接特別教育", "arc-yosetsu"],
    ["アーク溶接", "arc-yosetsu"],
    ["第二種電気工事士", "denko2"],
    ["電気工事士", "denko2"],
    ["危険物取扱者乙種4類", "otsu4"],
    ["危険物取扱者 乙種4類", "otsu4"],
    ["危険物乙4", "otsu4"],
    ["乙4", "otsu4"],
    ["QC検定", "qc-kentei"],
    ["機械保全技能士", "kikai-hozen"],
    ["2級施工管理技士", "sekokan2"],
    ["施工管理技士", "sekokan2"],
    ["電験三種", "denken3"],
    // 別の資格なのでリンクしない
    ["第一種電気工事士", ""],
    ["1級施工管理技士", ""],
    ["1級土木施工管理技士", ""],
    ["1級建築施工管理技士", ""],
    ["足場の組立て等作業主任者", ""],
  ] as [string, string][]
).sort((a, b) => b[0].length - a[0].length);

// 職種の年収の階段(資格ガイドのトップで使う)
export const LADDERS: { title: string; steps: { job: Job; cert: string; slug?: string }[] }[] = [
  {
    title: "建設・土木",
    steps: [
      { job: JOBS.tobi, cert: "足場・フルハーネス", slug: "ashiba" },
      { job: JOBS.dobokuSagyoin, cert: "玉掛け・職長教育", slug: "tamakake" },
      { job: JOBS.kenki, cert: "車両系建設機械", slug: "sharyokei" },
      { job: JOBS.crane, cert: "小型移動式クレーン→移動式クレーン", slug: "kogata-crane" },
      { job: JOBS.dobokuSekokan, cert: "2級施工管理技士(土木)", slug: "sekokan2" },
      { job: JOBS.denkoji, cert: "第二種電気工事士", slug: "denko2" },
      { job: JOBS.kenchikuSekokan, cert: "2級施工管理技士(建築)", slug: "sekokan2" },
    ],
  },
  {
    title: "工場・製造業",
    steps: [
      { job: JOBS.soko, cert: "(資格なしでも可)" },
      { job: JOBS.yosetsu, cert: "アーク溶接", slug: "arc-yosetsu" },
      { job: JOBS.kensa, cert: "QC検定3級", slug: "qc-kentei" },
      { job: JOBS.forklift, cert: "フォークリフト", slug: "forklift" },
      { job: JOBS.kagaku, cert: "危険物乙4", slug: "otsu4" },
      { job: JOBS.hozen, cert: "機械保全技能士", slug: "kikai-hozen" },
      { job: JOBS.seisanKanri, cert: "QC検定2級", slug: "qc-kentei" },
      { job: JOBS.denkiGijutsu, cert: "電験三種", slug: "denken3" },
    ],
  },
];

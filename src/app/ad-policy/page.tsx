import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  alternates: { canonical: "/ad-policy" },
  title: "広告の扱いについて(PR表記)",
  description: "工場・建設・土木 転職ナビの広告・アフィリエイトの扱い、PR表記のルール、紹介するサービスの選び方です。",
};

const H2 = "text-lg font-bold text-gray-900 mt-8 mb-2";

export default function AdPolicyPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-10 text-gray-800 leading-relaxed">
      <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">広告の扱いについて(PR表記)</h1>
      <p>
        工場・建設・土木 転職ナビ(以下「当サイト」)は、記事やツールを無料で続けるために、広告(アフィリエイトプログラムなど)を利用することがあります。読者のみなさんが広告と記事を見分けられるよう、次のルールで運営します。
      </p>

      <h2 className={H2}>1. 広告を含むページには「PR」と表示します</h2>
      <ul className="list-disc pl-6 space-y-1">
        <li>広告のリンクを含む記事・ページは、本文の前(タイトルの上)に「PR」と、広告を含む旨を表示します。</li>
        <li>広告のリンクそのものにも「PR」のラベルを付けます。</li>
        <li>PRの表示は本文と同じくらいの大きさにし、末尾だけに書いたり、小さな文字で目立たなくしたりはしません。</li>
      </ul>

      <h2 className={H2}>2. 紹介するものの選び方</h2>
      <ul className="list-disc pl-6 space-y-1">
        <li>紹介料の金額で、紹介の順番や評価を変えません。</li>
        <li>料金・条件などの数字は、提供元の公式情報や公的な資料で確かめ、確認した日付を添えます。</li>
        <li>デメリットや向かない人がある場合は、それも書きます。</li>
        <li>当サイトは求人の掲載・職業紹介を行っていません。転職サービスを紹介する場合も、最終的な判断は読者のみなさんにお任せします。</li>
      </ul>

      <h2 className={H2}>3. 広告を含まない記事</h2>
      <p>
        統計・制度の解説や、時事ニュースの記事など、広告を含まない記事には PR の表示はありません。広告の有無にかかわらず、記事の内容は当サイトが独自に調べて書いています。
      </p>

      <h2 className={H2}>4. 利用している広告サービス</h2>
      <p>
        利用する広告サービス(アフィリエイトサービスプロバイダなど)と、Cookie の扱いは
        <Link href="/privacy" className="text-orange-700 underline">プライバシーポリシー</Link>
        に記載しています。
      </p>

      <h2 className={H2}>5. ご意見</h2>
      <p>
        広告の表示が分かりにくい、内容に誤りがあるなどのご指摘は、
        <Link href="/contact" className="text-orange-700 underline">お問い合わせフォーム</Link>
        からお知らせください。
      </p>

      <p className="mt-8 text-sm text-gray-500">制定日: 2026年12月14日</p>
    </div>
  );
}

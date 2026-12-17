import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  alternates: { canonical: "/privacy" },
  title: "プライバシーポリシー",
  description: "工場・建設・土木 転職ナビのプライバシーポリシー(個人情報の取り扱い、アクセス解析、ツールの入力内容、広告・アフィリエイトの扱い)です。",
};

const H2 = "text-lg font-bold text-gray-900 mt-8 mb-2";

export default function PrivacyPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-10 text-gray-800 leading-relaxed">
      <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">プライバシーポリシー</h1>
      <p>工場・建設・土木 転職ナビ(以下「当サイト」)は、利用者の個人情報を次のとおり取り扱います。</p>

      <h2 className={H2}>1. お問い合わせで受け取る情報</h2>
      <p>
        <Link href="/contact" className="text-orange-700 underline">お問い合わせフォーム</Link>
        では、お名前(任意)、メールアドレス、お問い合わせ内容を受け取ります。これらはお問い合わせへの回答と、記事の訂正・改善のためだけに使い、法令に基づく場合を除いて第三者に提供しません。送信内容はメールで当サイトの運営者に届き、回答が終わった後も必要な期間保管します。
      </p>
      <p className="mt-2">
        迷惑な自動送信を防ぐため、お問い合わせフォームでは Cloudflare Turnstile を利用しています。人による送信かを判定するために、ブラウザや端末の情報が Cloudflare に送られます(Cloudflare のプライバシーポリシーに従って扱われます)。
      </p>

      <h2 className={H2}>2. ツールに入力した内容</h2>
      <p>
        <Link href="/rirekisho" className="text-orange-700 underline">履歴書かんたん作成ツール</Link>や
        <Link href="/tedori" className="text-orange-700 underline">手取り計算ツール</Link>
        に入力した内容は、お使いの端末(ブラウザ)の中だけで計算・保存され、当サイトのサーバーには送信されません。
      </p>

      <h2 className={H2}>3. アクセス解析</h2>
      <p>
        当サイトは、サイトの改善のために Cloudflare Web Analytics を使ってアクセス数や閲覧されたページを集計しています。このツールは Cookie を使わず、個人を特定する情報は集めません。
      </p>

      <h2 className={H2}>4. 広告・アフィリエイトについて</h2>
      <p>
        当サイトは、A8.net などのアフィリエイトサービスプロバイダ(成果報酬型広告の仲介サービス)を利用し、記事の中で商品やサービスを紹介することがあります。広告のリンクを経由して申し込みなどがあった場合、当サイトに紹介料が入ることがあります。
      </p>
      <p className="mt-2">
        広告のリンクをクリックすると、成果を確認するために、広告サービスや広告主が Cookie などを使ってクリックの情報を記録することがあります。当サイトがこの情報から利用者個人を特定することはありません。Cookie はブラウザの設定で無効にできます。広告の表示ルールは
        <Link href="/ad-policy" className="text-orange-700 underline">広告の扱いについて</Link>
        をご覧ください。
      </p>

      <h2 className={H2}>5. 免責事項</h2>
      <p>
        当サイトの記事は、公的な統計や公表資料をもとに、できるだけ正確な情報を載せるよう努めていますが、内容の正確性や最新性を保証するものではありません。制度や金額は変わることがあるため、手続きの前には各機関の最新情報をご確認ください。当サイトの情報を利用して生じた損害について、当サイトは責任を負いかねます。
      </p>

      <h2 className={H2}>6. 改定</h2>
      <p>このポリシーは、必要に応じて内容を見直し、このページで公開します。</p>

      <p className="mt-8 text-sm text-gray-500">制定日: 2026年12月13日 / 改定日: 2026年12月14日(広告・アフィリエイト、迷惑送信対策の項目を追加)</p>
    </div>
  );
}

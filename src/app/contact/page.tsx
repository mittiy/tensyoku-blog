import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  alternates: { canonical: "/contact" },
  title: "お問い合わせ",
  description: "工場・建設・土木 転職ナビへのお問い合わせフォームです。記事の誤りのご指摘、ツールの不具合、記事テーマのリクエスト、掲載のご相談などはこちらから。",
};

export default function ContactPage() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-10">
      <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3">お問い合わせ</h1>
      <p className="text-gray-700 leading-relaxed mb-2">
        記事の誤りや古い情報のご指摘、手取り計算・履歴書ツールの不具合、取り上げてほしいテーマのリクエストなどをお送りください。
      </p>
      <ul className="text-sm text-gray-600 leading-relaxed mb-8 list-disc pl-5 space-y-1">
        <li>返信が必要な内容には、数日以内にメールでご連絡します(内容によってはお返事できない場合があります)。</li>
        <li>個別の転職先のあっせんや、勤め先とのトラブルの法律相談にはお答えできません。労働条件の相談は、お近くの労働基準監督署や総合労働相談コーナーをご利用ください。</li>
        <li>営業目的の一斉送信はご遠慮ください。</li>
      </ul>
      <ContactForm />
    </div>
  );
}

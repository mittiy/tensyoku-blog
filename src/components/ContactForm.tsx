"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

const TOPICS = ["記事の内容について(誤り・古い情報など)", "ツール(手取り計算・履歴書)について", "記事のテーマのリクエスト", "掲載・取材・広告のご相談", "その他"];

type State = "idle" | "sending" | "done" | "error";

// Cloudflare Turnstile(ボット対策)。サイトキーは公開してよい値。
// localhost では Cloudflare のテスト用キー(必ず通る)を使う
const TURNSTILE_SITE_KEY = "0x4AAAAAAGuojLno5xcT2C9P";
const TURNSTILE_TEST_KEY = "1x00000000000000000000AA";
const TURNSTILE_SRC = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";

type Turnstile = {
  render: (el: HTMLElement, opts: Record<string, unknown>) => string;
  reset: (id?: string) => void;
  remove: (id: string) => void;
};
declare global {
  interface Window {
    turnstile?: Turnstile;
  }
}

function loadTurnstile(): Promise<Turnstile> {
  if (window.turnstile) return Promise.resolve(window.turnstile);
  return new Promise((resolve, reject) => {
    let script = document.querySelector<HTMLScriptElement>(`script[src="${TURNSTILE_SRC}"]`);
    if (!script) {
      script = document.createElement("script");
      script.src = TURNSTILE_SRC;
      script.async = true;
      document.head.appendChild(script);
    }
    script.addEventListener("load", () => (window.turnstile ? resolve(window.turnstile) : reject(new Error("turnstile"))));
    script.addEventListener("error", () => reject(new Error("turnstile")));
  });
}

export default function ContactForm() {
  const [state, setState] = useState<State>("idle");
  const [error, setError] = useState("");
  const startedAt = useRef(Date.now());
  const widgetBox = useRef<HTMLDivElement>(null);
  const widgetId = useRef<string | null>(null);
  const [token, setToken] = useState("");

  useEffect(() => {
    let cancelled = false;
    const isLocal = ["localhost", "127.0.0.1"].includes(window.location.hostname);
    loadTurnstile()
      .then((ts) => {
        if (cancelled || !widgetBox.current || widgetId.current) return;
        widgetId.current = ts.render(widgetBox.current, {
          sitekey: isLocal ? TURNSTILE_TEST_KEY : TURNSTILE_SITE_KEY,
          language: "ja",
          action: "contact",
          callback: (t: string) => setToken(t),
          "expired-callback": () => setToken(""),
          "error-callback": () => setToken(""),
        });
      })
      .catch(() => {
        // 読み込めなくても送信はサーバー側で判定する(広告ブロッカー等で失敗した場合のメッセージは送信時に出す)
      });
    return () => {
      cancelled = true;
      if (widgetId.current && window.turnstile) window.turnstile.remove(widgetId.current);
      widgetId.current = null;
    };
  }, []);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    if (!data.agree) {
      setError("プライバシーポリシーへの同意にチェックを入れてください。");
      setState("error");
      return;
    }
    setState("sending");
    setError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, turnstileToken: token, elapsed: Date.now() - startedAt.current }),
      });
      const json = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
      if (!res.ok || !json.ok) throw new Error(json.error || "送信できませんでした。時間をおいてもう一度お試しください。");
      form.reset();
      setState("done");
    } catch (err) {
      setError(err instanceof Error ? err.message : "送信できませんでした。");
      setState("error");
      // 確認のトークンは1回しか使えないので、失敗したら取り直す
      setToken("");
      if (widgetId.current && window.turnstile) window.turnstile.reset(widgetId.current);
    }
  }

  if (state === "done") {
    return (
      <div className="rounded-2xl border-2 border-emerald-200 bg-emerald-50 p-6 text-center">
        <div className="text-3xl mb-2">✅</div>
        <p className="font-bold text-emerald-900 text-lg">送信しました</p>
        <p className="text-sm text-emerald-900 mt-2 leading-relaxed">
          お問い合わせありがとうございます。内容を確認し、返信が必要なものは入力いただいたメールアドレスへご連絡します。
        </p>
        <Link href="/" className="inline-block mt-4 text-sm text-orange-700 underline">
          トップページへ戻る
        </Link>
      </div>
    );
  }

  const input = "w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-base focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-200";

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      <div>
        <label htmlFor="c-name" className="block text-sm font-semibold text-gray-800 mb-1">
          お名前 <span className="text-xs font-normal text-gray-500">(ニックネーム可・任意)</span>
        </label>
        <input id="c-name" name="name" maxLength={50} autoComplete="name" className={input} />
      </div>
      <div>
        <label htmlFor="c-email" className="block text-sm font-semibold text-gray-800 mb-1">
          メールアドレス <span className="text-xs font-bold text-red-600">必須</span>
        </label>
        <input id="c-email" name="email" type="email" required maxLength={200} autoComplete="email" inputMode="email" className={input} />
      </div>
      <div>
        <label htmlFor="c-topic" className="block text-sm font-semibold text-gray-800 mb-1">
          お問い合わせの種類 <span className="text-xs font-bold text-red-600">必須</span>
        </label>
        <select id="c-topic" name="topic" required defaultValue="" className={input}>
          <option value="" disabled>
            選んでください
          </option>
          {TOPICS.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor="c-page" className="block text-sm font-semibold text-gray-800 mb-1">
          該当するページのURL <span className="text-xs font-normal text-gray-500">(任意)</span>
        </label>
        <input id="c-page" name="page" type="url" maxLength={300} placeholder="https://genba-tensyoku.com/blog/..." className={input} />
      </div>
      <div>
        <label htmlFor="c-message" className="block text-sm font-semibold text-gray-800 mb-1">
          お問い合わせ内容 <span className="text-xs font-bold text-red-600">必須</span>
        </label>
        <textarea id="c-message" name="message" required minLength={5} maxLength={3000} rows={7} className={input} />
      </div>
      {/* ボット対策(人には見えない欄) */}
      <div className="hidden" aria-hidden="true">
        <label>
          ウェブサイト
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <label className="flex items-start gap-2 text-sm text-gray-800">
        <input type="checkbox" name="agree" value="1" className="mt-1 h-4 w-4 accent-orange-600" />
        <span>
          <Link href="/privacy" className="text-orange-700 underline" target="_blank">
            プライバシーポリシー
          </Link>
          に同意して送信します
        </span>
      </label>
      <div>
        <div ref={widgetBox} className="min-h-[65px]" />
        <p className="text-xs text-gray-500 mt-1">迷惑な自動送信を防ぐため、Cloudflare Turnstile で確認しています。</p>
      </div>
      {state === "error" && <p className="rounded-lg bg-red-50 border border-red-200 px-3 py-2 text-sm text-red-700">{error}</p>}
      <button
        type="submit"
        disabled={state === "sending"}
        className="w-full sm:w-auto px-8 py-3 rounded-full bg-gradient-to-b from-orange-500 to-orange-600 text-white font-bold shadow-sm hover:from-orange-600 hover:to-orange-700 disabled:opacity-60"
      >
        {state === "sending" ? "送信中…" : "送信する"}
      </button>
    </form>
  );
}

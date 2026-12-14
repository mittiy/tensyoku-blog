// アフィリエイト(成果報酬型広告)のリンクを見分けるための判定。
// ASPを増やしたらここにホスト名を足す。記事に下のどれかのリンクが入ると、
// 記事の冒頭に PR 表示が自動で出て、リンクに rel="sponsored" が付く。
const AFFILIATE_HOSTS = [
  "px.a8.net", // A8.net
  "rpx.a8.net",
  "af.moshimo.com", // もしもアフィリエイト
  "c.af.moshimo.com",
  "ck.jp.ap.valuecommerce.com", // バリューコマース
  "t.afi-b.com", // afb
  "h.accesstrade.net", // アクセストレード
  "hb.afl.rakuten.co.jp", // 楽天アフィリエイト
  "amzn.to", // Amazonアソシエイトの短縮URL
];

export function isAffiliateUrl(href: string | undefined | null): boolean {
  if (!href) return false;
  let url: URL;
  try {
    url = new URL(href);
  } catch {
    return false;
  }
  if (AFFILIATE_HOSTS.includes(url.hostname)) return true;
  if (url.searchParams.has("a8mat")) return true;
  // Amazonの商品URLにアソシエイトIDが付いているもの
  if (/(^|\.)amazon\.co\.jp$/.test(url.hostname) && url.searchParams.has("tag")) return true;
  return false;
}

/** 記事本文(Markdown)にアフィリエイトのリンクが含まれているか */
export function hasAffiliateLinks(markdown: string): boolean {
  const urls = markdown.match(/https?:\/\/[^\s)"'<>\]]+/g) ?? [];
  return urls.some((u) => isAffiliateUrl(u));
}

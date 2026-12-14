/** トップページのセクション見出し。横長の写真に見出しを重ねて区切りにする */
export default function SectionBanner({
  image,
  title,
  sub,
  id,
  position = "50% 60%",
}: {
  image: string;
  /** 画像のどこを見せるか(CSS object-position) */
  position?: string;
  title: string;
  sub?: string;
  id?: string;
}) {
  return (
    <div id={id} className="relative mb-6 h-32 sm:h-44 overflow-hidden rounded-2xl bg-orange-600">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={image} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover" style={{ objectPosition: position }} />
      <div className="absolute inset-0 bg-gradient-to-r from-orange-600/90 via-orange-600/45 via-40% to-transparent to-75%" />
      <div className="relative flex h-full flex-col justify-center px-5 sm:px-8">
        <h2 className="text-xl sm:text-2xl font-bold text-white drop-shadow">{title}</h2>
        {sub && <p className="mt-1 text-xs sm:text-sm text-white/90 drop-shadow">{sub}</p>}
      </div>
    </div>
  );
}

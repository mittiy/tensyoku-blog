# -*- coding: utf-8 -*-
"""サムネイルにキャッチテキストをオーバーレイする"""
from PIL import Image, ImageDraw, ImageFont, ImageFilter
import os, sys

THUMBS = "/Users/jj/projects/tensyoku-blog/public/images/thumbs"
FONT_BOLD = "/System/Library/Fonts/ヒラギノ角ゴシック W8.ttc"
FONT_MED = "/System/Library/Fonts/ヒラギノ角ゴシック W6.ttc"
ORANGE = (249, 115, 22)

# slug: (メインキャッチ, サブテキスト)
TEXTS = {
    "kokyo-jigyo-yosan-2027": ("公共事業費8.4兆円", "2027年度予算案 土木の仕事はどうなる?"),
    "kojo-kyujin-gyoshu-2026-11": ("工場の求人13%増", "伸びた業種・減った業種【11月分】"),
    "hitorioyakata-kakutei-shinkoku-2027": ("一人親方の確定申告2027", "2月16日〜3月15日・基礎控除104万円"),
    "tank-lorry-career": ("タンクローリー運転手", "年収507万円・危険物は丙種でも乗れる"),
    "maikin-2026-10-kensetsu-seizou": ("10月の給料 工場vs建設", "建設39.6万・製造36.3万円"),
    "kensetsu-jinzai-package-2026": ("建設人材パッケージ決定", "現場で働く人はどう変わる?"),
    "ooyuki-genba-chushi-nitto": ("大雪で現場中止、日当は?", "休業手当と冬の収入の守り方"),
    "mekki-career": ("めっき工の仕事", "年収448万円・資格で上がる"),
    "job-beginners-guide": ("工場転職 完全ガイド", "未経験からの第一歩"),
    "semiconductor-career": ("半導体工場で働く", "成長産業で稼ぐ"),
    "kikanko-guide": ("期間工で貯める", "満了金という武器"),
    "site-manager-career": ("施工管理という仕事", "現場を動かす司令塔"),
    "tobi-career": ("とび職のすべて", "現場の華になる"),
    "electrician-career": ("電気工事士になる", "一生モノの国家資格"),
    "infra-maintenance": ("インフラを守る仕事", "需要は伸び続ける"),
    "heavy-equipment-operator": ("重機オペレーターの道", "操る技術で稼ぐ"),
    "tunnel-worker": ("トンネル工事の実態", "高日当のワケ"),
    "certification-roadmap": ("資格ロードマップ", "取る順番が9割"),
    "factory-interview-guide": ("工場の面接対策", "受かる答え方"),
    "automotive-career": ("自動車工場で働く", "大手で稼ぐ選択肢"),
    "useful-certifications": ("工場の資格ランキング", "コスパで選ぶ"),
    "beginners-guide": ("未経験から建設業へ", "職種の選び方"),
    "work-reform": ("建設業の働き方改革", "週休2日は当たり前へ"),
    "maintenance-career": ("設備保全という選択", "工場を止めない技術者"),
    "engineering-job-appeal": ("土木の魅力", "インフラを支える誇り"),
    "doboku-beginners-guide": ("土木作業員になる", "未経験からのキャリア"),
    "report-2026-07": ("転職市場レポート", "2026年7月号"),
    "report-2026-08": ("転職市場レポート", "2026年8月号"),
    "carpenter-career": ("大工への道", "一生モノの技術"),
    "tekkin-career": ("鉄筋工で稼ぐ", "求人倍率7倍超"),
    "over40-tensyoku": ("40代50代の工場転職", "遅すぎることはない"),
    "hitorioyakata-guide": ("一人親方 vs 正社員", "どっちが得?"),
    "resume-guide": ("職務経歴書の書き方", "現場経験を武器に"),
    "taishoku-guide": ("円満退職の正解", "切り出し方から引き継ぎまで"),
    "shikaku-exam-autumn": ("秋の資格試験", "8月が仕込みどき"),
    "uturn-tensyoku": ("Uターン転職", "帰省がチャンスになる"),
    "obon-ake-schedule": ("お盆明けが狙い目", "転職スケジュール術"),
    "obon-kyuka-guide": ("工場のお盆休み事情", "休みが多い職場の見分け方"),
    "tosou-career": ("塗装工になる", "独立しやすさトップクラス"),
    "yosetsu-career": ("溶接工で稼ぐ", "手に職の代表格"),
    "zoen-career": ("造園職人になる", "緑を仕事にする"),
    "crane-operator": ("クレーンオペの道", "大きい機械ほど稼げる"),
    "late-august-factory-jobs": ("工場求人の仕込み期", "8月後半・秋の増産に乗る"),
    "late-august-site-safety": ("残暑と台風の現場", "8月後半の見学チェック"),
    "late-august-license-course": ("8月後半に取る講習系資格", "数日で「取得済み」に"),
    "jogesuido-career": ("上下水道工事の仕事", "老朽化対策で仕事が続く"),
    "naiso-career": ("内装仕上げ職人になる", "天候に左右されない働き方"),
    "haken-vs-seishain": ("派遣 vs 正社員", "工場で得なのはどっち?"),
    "doboku-osusume-shokushu": ("土木のおすすめ職種", "入りやすさ×収入×将来性"),
    "saigai-fukkyu-jobs": ("災害復旧の仕事", "安全に働くための基礎知識"),
    "forklift-career": ("フォークリフトで稼ぐ", "5日で取れる一生モノ資格"),
    "september-factory-jobs": ("9月の工場求人", "年末増産への助走が始まる"),
    "typhoon-genba-guide": ("台風シーズンの現場", "休工の給料と備えの仕事"),
    "autumn-doboku-season": ("土木の繁忙期は秋から", "転職は9月スタートが正解"),
    "report-2026-09": ("転職市場レポート", "2026年9月号"),
    "typhoon-taio-manual": ("台風が来た日の現場", "出勤判断と再開の手順"),
    "koutsu-yudo-keibi": ("交通誘導警備員の仕事", "現場仕事のもう一つの入口"),
    "kensa-kenpin-career": ("検査・検品の仕事", "工場で最も入りやすい職種"),
    "katawaku-daiku-career": ("型枠大工で稼ぐ", "求人倍率トップクラスの躯体職"),
    "building-mente-career": ("ビルメンという安定", "現場経験を活かす転身先"),
    "kojo-ryo-guide": ("工場の寮・住み込み", "家賃ゼロで貯めるガイド"),
    "yane-shokunin-career": ("屋根職人になる", "台風のたび需要が跳ねる仕事"),
    "kyoryo-koji-career": ("橋梁工事の仕事", "架け替えの時代が来る"),
    "silverweek-tensyoku-junbi": ("シルバーウィーク活用術", "連休3日で転職準備"),
    "jikyu-up-checklist": ("10月から時給が上がる", "損しないための5チェック"),
    "sekokan-chokuzen-1month": ("2級土木 直前1ヶ月半", "過去問3周の追い込み方"),
    "seisan-kanri-career": ("生産管理という出世ルート", "現場経験が武器になる"),
    "bousui-career": ("防水工になる", "改修時代の堅実な手に職"),
    "norimen-koji-career": ("法面工で稼ぐ", "斜面を守る防災の最前線"),
    "plant-career": ("プラントで働く", "乙4から始まる高待遇の世界"),
    "gaikou-career": ("外構職人になる", "家まわりを仕上げる仕事"),
    "kasen-gogan-career": ("河川・護岸工事の仕事", "水害から街を守る"),
    "nagame-osusume-shigoto": ("雨に強い仕事8選", "長雨でも収入が止まらない"),
    "doboku-kaisha-erabi": ("土木の会社選び", "失敗しない7つのチェック"),
    "soko-butsuryu-career": ("倉庫・物流で働く", "雨に強い屋内ワーク"),
    "kikai-kako-career": ("機械加工で手に職", "段取りを覚えて稼ぐ"),
    "reform-shokunin-career": ("リフォーム職人になる", "直せる人が最強の時代"),
    "josetsu-operator": ("除雪オペレーターの仕事", "冬に稼ぐ準備は秋から"),
    "nyusha-junbi-checklist": ("10月入社の準備リスト", "書類・持ち物・最初の1ヶ月"),
    "fuyu-genba-junbi": ("冬の現場は10月から準備", "防寒装備と冬の危険"),
    "fuyu-bonus-tensyoku": ("ボーナス後に転職する", "10月から逆算する予定表"),
    "tokyo-nagame-report-2026-09": ("東京35日連続の雨", "観測史上最長の長雨と現場"),
    "press-kakou-career": ("プレス加工の仕事", "金型を覚えて評価を上げる"),
    "kucho-setsubi-career": ("空調・ダクト設備工", "屋内中心で雨に強い設備職"),
    "kui-kiso-career": ("杭打ち・基礎工事", "建物を地面の下から支える"),
    "shashutsu-seikei-career": ("射出成形の仕事", "条件調整を覚えて評価を上げる"),
    "elevator-career": ("エレベーター据付・保守", "景気に強い屋内の設備職"),
    "kowan-sensui-career": ("港湾工事・潜水士", "海の現場で働く土木職"),
    "bankin-career": ("工場の板金工", "切って曲げて形にする"),
    "shobo-setsubi-career": ("消防設備の仕事", "資格を増やして稼ぐ安定職"),
    "tetsudo-hosen-career": ("鉄道の保線作業員", "終電後に線路を守る"),
    "report-2026-10": ("転職市場レポート", "2026年10月号"),
    "chuzo-career": ("鋳造工という仕事", "溶けた鉄で形をつくる"),
    "glass-sash-career": ("ガラス・サッシ職人", "建物の顔をつくる"),
    "soudensen-career": ("送電線のラインマン", "鉄塔で電気の道を守る"),
    "kanagata-career": ("金型職人", "量産を支える「型」をつくる"),
    "sealing-career": ("シーリング工", "すき間を埋めて雨を防ぐ"),
    "chishitsu-boring-career": ("地質調査ボーリング", "地面の中を調べる仕事"),
    "report-2026-11": ("転職市場レポート", "2026年11月号"),
    "nenmatsu-chosei-2026": ("2026年の年末調整", "年収178万円まで税ゼロへ"),
    "zousen-career": ("造船の仕事", "溶接・艤装で巨大な船をつくる"),
    "hitode-busoku-chosa-2026-10": ("正社員不足53.6%", "2026年10月 人手不足調査"),
    "jishin-ato-genba-tenken": ("地震のあとの足場点検", "愛知で震度5強 現場の備え"),
    "nenmatsu-nenshi-tensyoku-2027": ("年末年始は転職準備", "2〜3月入社の逆算スケジュール"),
    "chinage-jittai-2026": ("2026年の賃上げ", "建設は月2万599円・製造は1万5,134円"),
    "renzoku-kinmu-kisei-2026": ("連勤は13日まで?", "労働基準法の見直し議論と現場への影響"),
    "nenmatsu-musaigai-2026": ("年末年始の安全", "無災害運動 12/1〜1/15・建設と工場の事故"),
    "kojo-vs-kensetsu-rodo-jikan": ("工場vs建設", "残業・出勤日数・有給を統計で比較"),
    "hellowork-nenmatsu-nenshi-2026": ("ハローワークの年末年始", "12月28日まで・1月4日から"),
    "nenmatsu-nenshi-yasumi-2026": ("年末年始の休みはいつから?", "建設・工場 2026-2027"),
    "hitorioyakata-nenmatsu-junbi-2026": ("一人親方が12月にやること", "確定申告の年内準備"),
    "december-junbi-tokushu-2026": ("12月の準備特集2026", "休み・安全・お金・転職"),
    "report-2026-12": ("転職市場レポート", "2026年12月号"),
    "shunto-2027-rengo-hoshin": ("2027年春闘は6%中心", "中小は月2万円以上が目安"),
    "fuyu-bonus-2026-kojo-kensetsu": ("冬のボーナス2026", "製造業60.7万円の見通し・工場vs建設"),
    "doboku-sagyoin-sekokan-roadmap": ("作業員から施工管理へ", "年収435万→488万→625万の道筋"),
    "nenmatsu-nenshi-shukkin-kyuryo-2026": ("正月出勤の給料はいくら増える?", "割増35%・25%と年末年始手当"),
    "nikkyu-nenmatsu-nenshi-kyuryo-2027": ("日給制は年末年始で給料が減る?", "2026-2027の稼働日で試算"),
    "shogatsu-ake-taishoku-2027": ("正月明けに辞めたいと思ったら", "1月に伝える手順と損しない時期"),
    "nenmatsu-nenshi-tanki-baito-2026": ("年末年始の短期バイト", "今からでも間に合う探し方"),
    "nenmatsu-nenshi-tanki-shigoto-2026": ("短期で働ける仕事7つ", "年末年始の工場・倉庫・現場"),
    "tanki-baito-zeikin-2026": ("短期バイトに確定申告はいる?", "20万円ルールと1月払いの注意"),
    "shitsugyo-hoken-tanki-baito-2026": ("失業保険と短期バイト", "4時間の境目と減額の計算例"),
    "january-junbi-tokushu-2027": ("1月の準備特集2027", "仕事始め・転職・資格の申込・税金"),
    "shigoto-hajime-chorei-2027": ("仕事始めの朝礼 例文7つ", "建設・工場でそのまま使える"),
    "toshiake-kyujin-2027": ("年明けは求人が増える?", "工場・建設の月別データで確認"),
    "ichigatsu-tensyoku-zeikin-2027": ("1月に転職する人の税金", "年末調整・源泉徴収票・住民税"),
    "sekokan-shiken-nittei-2027": ("施工管理技士の試験日2027", "申込は2月5日から・全種目一覧"),
    "truck-driver-nenshu-tedori": ("トラック運転手の年収と手取り", "大型507万円・車の大きさ別に比較"),
    "ogata-menkyo-hiyo-hojokin": ("大型免許の費用はいくら?", "最大25万円戻る給付金と取得条件"),
    "truck-driver-yametoke": ("ドライバーは「やめとけ」?", "労働時間と時給を工場・建設と比較"),
    "jiba-chokyori-chigai": ("地場と長距離の違い", "給料・休み・帰れる日数を比較"),
    "route-haiso-kitsui": ("ルート配送はきつい?", "年収・荷物別の負担・会社の選び方"),
    "tankan-2026-12-hitode-busoku": ("建設の人手不足は全業種最大-63", "日銀短観12月で見る工場と現場"),
    "gensen-choshu-2027-kyuryo": ("1月から給料の天引きが変わる", "防衛特別所得税と令和9年分の税額表"),
    "fuyu-genba-co-chudoku-2027": ("冬の現場の一酸化炭素中毒", "発電機・ヒーター・練炭の注意点"),
    "kojo-vs-kensetsu-nenrei-chingin": ("工場と建設、年齢で給料はどう違う?", "20代〜60代の月給を比較"),
    "ooyuki-2026-12-26-shukkin": ("26〜27日は大雪のおそれ", "25日までにやること6つと給料の扱い"),
    "shuro-joken-2026-kyujitsu-yukyu": ("年間休日113.2日で過去最多", "有給の取得率は建設63.1%・工場72.9%"),
    "hellowork-seijinnohi-2027": ("成人の日のハローワークは休み?", "2027年1月9〜11日の3連休と工場・建設"),
    "kojo-kara-doboku-tensyoku": ("工場から土木へ転職", "使い回せる資格と年収の道筋"),
}


def fit_font(draw, text, path, start, max_w):
    size = start
    while size > 30:
        f = ImageFont.truetype(path, size)
        w = draw.textlength(text, font=f)
        if w <= max_w:
            return f
        size -= 4
    return ImageFont.truetype(path, 30)

def process(slug, main, sub):
    p = os.path.join(THUMBS, slug + ".jpg")
    img = Image.open(p).convert("RGB")
    W, H = img.size  # 1200x675想定

    # 下部グラデーション(透明→黒)
    grad = Image.new("L", (1, H), 0)
    for y in range(H):
        t = (y - H * 0.45) / (H * 0.55)
        grad.putpixel((0, y), int(max(0, min(1, t)) ** 1.2 * 200))
    alpha = grad.resize((W, H))
    black = Image.new("RGB", (W, H), (10, 10, 14))
    img = Image.composite(black, img, alpha.point(lambda a: a))
    # ↑compositeはmask=255で黒側。alphaをそのままマスクに
    d = ImageDraw.Draw(img)

    margin = 56
    # サブテキスト(オレンジのバー+白文字)
    f_sub = fit_font(d, sub, FONT_MED, 44, W - margin * 2 - 26)
    sub_bbox = d.textbbox((0, 0), sub, font=f_sub)
    sub_h = sub_bbox[3] - sub_bbox[1]
    # メインテキスト
    f_main = fit_font(d, main, FONT_BOLD, 96, W - margin * 2)
    main_bbox = d.textbbox((0, 0), main, font=f_main)
    main_h = main_bbox[3] - main_bbox[1]

    y_main = H - margin - main_h - main_bbox[1]
    y_sub = y_main + main_bbox[1] - sub_h - 26 - sub_bbox[1]

    # サブ: オレンジバー
    bar_w = 10
    d.rectangle([margin, y_sub + sub_bbox[1], margin + bar_w,
                 y_sub + sub_bbox[1] + sub_h], fill=ORANGE)
    # 影付きテキスト描画
    def text_with_shadow(pos, text, font, fill):
        x, y = pos
        d.text((x + 3, y + 3), text, font=font, fill=(0, 0, 0))
        d.text((x, y), text, font=font, fill=fill)

    text_with_shadow((margin + bar_w + 16, y_sub), sub, f_sub, (255, 235, 220))
    text_with_shadow((margin, y_main), main, f_main, (255, 255, 255))

    img.save(p, "JPEG", quality=85)
    return slug

if __name__ == "__main__":
    only = sys.argv[1:] if len(sys.argv) > 1 else list(TEXTS.keys())
    for slug in only:
        main, sub = TEXTS[slug]
        print(process(slug, main, sub))

# -*- coding: utf-8 -*-
"""F1（第 1 章）：验证廉价的那一小块，与其外的四处裂口。

生成 book/figures/f01-narrow-door.svg
"""
import os
import sys
sys.path.insert(0, os.path.dirname(__file__))
from svg import SVG, INK, MUTED, FILLS, STROKES

OUT = os.path.join(os.path.dirname(__file__), "..", "..", "book", "figures", "f01-narrow-door.svg")


def build(lang="zh"):
    en = (lang == "en")

    def t(zh, eng):
        return eng if en else zh

    W, H = 780, 440
    if en:
        W, H = 920, 440
    s = SVG(W, H)
    s.text(W / 2, 34, t("验证：廉价的那一小块，与走出它之后落空的四种方式",
                        "Verification: the small area where it is cheap, and four ways it fails outside"),
           size=22 if not en else 20, weight="bold")

    # 那一小块（绿色）
    dw, dh = 350, 120
    if en:
        dw = 460
    dx, dy = 215, 66
    dx = (W - dw) / 2
    s.rect(dx, dy, dw, dh, fill=FILLS[1], stroke=STROKES[1], sw=2)
    s.text(dx + dw / 2, dy + 30, t("验证廉价的那一小块", "Where verification is cheap"),
           size=18, weight="bold")
    s.text(dx + dw / 2, dy + 60, t("封闭 · 有限 · 有机械步骤 · 即时",
                                   "Closed · Finite · Mechanical · Immediate"),
           size=14, fill=MUTED)
    s.text(dx + dw / 2, dy + 90, t("算术 · 排序 · 核对收据 · 棋规合规",
                                   "Arithmetic · Sorting · Checking a receipt · Legal moves"),
           size=13.5, fill=MUTED)

    # 过渡
    s.arrow(W / 2, dy + dh, W / 2, dy + dh + 34, stroke=INK, sw=1.8)
    s.text(W / 2, dy + dh + 52, t("走出这一小块，完整验证成为奢侈品",
                                  "Outside it, complete verification becomes a luxury"),
           size=14, fill=INK, weight="bold")

    # 四种落空的方式（琥珀色卡片）
    cards = [
        (t("规模", "Scale"),
         [t("路径爆炸 2ⁿ", "Path explosion 2ⁿ"),
          t("骑士资本 2012：", "Knight Capital 2012:"),
          t("45 分钟亏逾 4.6 亿美元", "over $460M lost in 45 min")]),
        (t("开放世界", "Open world"),
         [t("旧代码遇新世界", "Old code meets new world"),
          t("阿丽亚娜 5（1996）", "Ariane 5 (1996)"),
          t("737 MAX：346 人罹难", "737 MAX: 346 dead")]),
        (t("他人之心", "Other minds"),
         [t("目标锁在别人脑中", "Goal locked in another's head"),
          t("只能从行为推测", "Only inferred from behavior"),
          t("约四到五成初婚离婚", "40-50% of first marriages divorce")]),
        (t("未来", "The future"),
         [t("休谟：归纳无保证", "Hume: induction has no guarantee"),
          t("过去推不出将来", "The past does not prove the future"),
          t("婚姻 · 投资 · 播种", "Marriage · Investment · Sowing")]),
    ]
    cw, ch, gap = 168, 156, 20
    body_size = 13
    if en:
        cw, ch, gap = 214, 156, 14
        body_size = 11.5
    total = len(cards) * cw + (len(cards) - 1) * gap
    x0 = (W - total) / 2
    y0 = 266
    for i, (title, lines) in enumerate(cards):
        x = x0 + i * (cw + gap)
        s.rect(x, y0, cw, ch, fill=FILLS[2], stroke=STROKES[2], sw=2)
        s.text(x + cw / 2, y0 + 34, title, size=17, weight="bold", fill=INK)
        s.line(x + 24, y0 + 52, x + cw - 24, y0 + 52, stroke=STROKES[2], sw=1)
        s.textbox(x + cw / 2, y0 + 84, lines, size=body_size, fill=MUTED, lh=1.7)

    out_path = os.path.abspath(OUT)
    if en:
        out_path = os.path.join(os.path.dirname(out_path), "en", os.path.basename(out_path))
    s.save(out_path)
    return out_path


if __name__ == "__main__":
    build("zh")
    print("en ->", build("en"))

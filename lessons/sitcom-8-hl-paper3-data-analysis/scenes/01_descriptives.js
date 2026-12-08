/* Scene 1: 8.1 Quant Data: Skew, Spread & Graphs.
   Showpiece 1: Levels of Measurement (Mean/Median/Mode) + Animated Positive vs Negative Skew Curves.
   Showpiece 2: Worked N = 9 Study-App Dataset (Mean 40, Range 112 vs Median 30, Q1=24.5, Q3=34.5, IQR=10).
   Showpiece 3: Dispersion Comparator (Tight vs Wide SD + Ceiling/Floor Compression Warning).
   Showpiece 4: Leaderboard Removal Shift (M 25.0 -> 31.0 = +24%, SD 8.4 -> 4.2 halved).
   Showpiece 5: ±1 SD vs 95% CI Error-Bar Comparator (App A 62 ± 20 vs App B 56 ± 22 wide overlap).
   Showpiece 6: Scatterplot 4-Feature Audit (Yerkes-Dodson inverted-U) + Animated Truncated Y-Axis Reveal. */
scene('descriptives', S => {
  const { at, end, mid } = S;
  const d = ibpsyDirector(S);

  d.add('room', ibpsyRoom(d.bg));
  d.add('stage', ibpsyStageBg(d.bg));
  d.who('method'); d.who('maya12'); d.who('schema'); d.who('dr_bose');

  // 1. Central Tendency & Skewness Curves ('central')
  const ctG = G(d.fg);
  E('rect', { x: -360, y: -235, width: 720, height: 470, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: IBPSY.accent, 'stroke-width': 4 }, ctG);
  T(ctG, 0, -190, '8.1 CENTRAL TENDENCY & SKEWNESS DIAGNOSTIC', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // 3 measurement cards across top
  [
    ['MEAN (M)', 'Interval / Ratio\nSymmetric data\nSensitive to outliers', '#FB923C', -222],
    ['MEDIAN', 'Ordinal (Likert)\nor Skewed data\nResists outliers', '#38BDF8', 0],
    ['MODE', 'Nominal categories\nMost frequent\nSpots bimodal peaks', '#2DD4BF', 222],
  ].forEach(([hd, body, col, cx]) => {
    E('rect', { x: cx - 104, y: -164, width: 208, height: 118, rx: 14, fill: 'rgba(15,23,42,0.94)', stroke: col, 'stroke-width': 2.5 }, ctG);
    T(ctG, cx, -134, hd, { size: 17, weight: 800, anchor: 'middle', fill: col });
    T(ctG, cx, -104, body, { size: 14, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB, lh: 21 });
  });

  // Left curve: Positive Skew (Mean > Median)
  E('rect', { x: -332, y: -26, width: 322, height: 238, rx: 16, fill: 'rgba(15,23,42,0.94)', stroke: '#FB923C', 'stroke-width': 2.5 }, ctG);
  T(ctG, -171, 4, 'POSITIVE SKEW (Mean > Median)', { size: 15, weight: 800, anchor: 'middle', fill: '#FDBA74' });
  E('line', { x1: -308, y1: 138, x2: -36, y2: 138, stroke: '#94A3B8', 'stroke-width': 2 }, ctG);
  const posPath = E('path', {
    d: 'M-302,138 C-284,136 -272,28 -244,28 C-212,28 -188,104 -132,126 C-92,136 -66,137 -42,138',
    fill: 'rgba(251,146,60,0.22)', stroke: '#FB923C', 'stroke-width': 3.5, pathLength: 1, 'stroke-dasharray': '1 1',
  }, ctG);
  E('line', { x1: -244, y1: 28, x2: -244, y2: 138, stroke: '#2DD4BF', 'stroke-width': 2.5, 'stroke-dasharray': '4 3' }, ctG);
  E('line', { x1: -214, y1: 68, x2: -214, y2: 138, stroke: '#38BDF8', 'stroke-width': 2.5 }, ctG);
  E('line', { x1: -172, y1: 108, x2: -172, y2: 138, stroke: '#FFE45C', 'stroke-width': 2.5 }, ctG);
  E('circle', { cx: -64, cy: 130, r: 6, fill: '#FF6B6B' }, ctG);
  T(ctG, -64, 114, 'Outlier', { size: 13, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(ctG, -246, 158, 'Mode', { size: 12.5, weight: 800, anchor: 'middle', fill: '#2DD4BF', font: FB });
  T(ctG, -210, 174, 'Median', { size: 12.5, weight: 800, anchor: 'middle', fill: '#38BDF8', font: FB });
  T(ctG, -166, 158, 'Mean', { size: 12.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(ctG, -171, 198, 'High outliers pull right tail → Median + IQR', { size: 13, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  // Right curve: Negative Skew (Mean < Median)
  E('rect', { x: 10, y: -26, width: 322, height: 238, rx: 16, fill: 'rgba(15,23,42,0.94)', stroke: '#38BDF8', 'stroke-width': 2.5 }, ctG);
  T(ctG, 171, 4, 'NEGATIVE SKEW (Mean < Median)', { size: 15, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  E('line', { x1: 36, y1: 138, x2: 308, y2: 138, stroke: '#94A3B8', 'stroke-width': 2 }, ctG);
  const negPath = E('path', {
    d: 'M42,138 C66,137 92,136 132,126 C188,104 212,28 244,28 C272,28 284,136 302,138',
    fill: 'rgba(56,189,248,0.22)', stroke: '#38BDF8', 'stroke-width': 3.5, pathLength: 1, 'stroke-dasharray': '1 1',
  }, ctG);
  E('line', { x1: 172, y1: 108, x2: 172, y2: 138, stroke: '#FFE45C', 'stroke-width': 2.5 }, ctG);
  E('line', { x1: 214, y1: 68, x2: 214, y2: 138, stroke: '#38BDF8', 'stroke-width': 2.5 }, ctG);
  E('line', { x1: 244, y1: 28, x2: 244, y2: 138, stroke: '#2DD4BF', 'stroke-width': 2.5, 'stroke-dasharray': '4 3' }, ctG);
  T(ctG, 166, 158, 'Mean', { size: 12.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(ctG, 210, 174, 'Median', { size: 12.5, weight: 800, anchor: 'middle', fill: '#38BDF8', font: FB });
  T(ctG, 248, 158, 'Mode', { size: 12.5, weight: 800, anchor: 'middle', fill: '#2DD4BF', font: FB });
  T(ctG, 171, 198, 'Low tail or ceiling effect (e.g. 90%+ quiz)', { size: 13, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  // 2. Worked Study-App Dataset N = 9 ('outliermath')
  const omG = G(d.fg);
  E('rect', { x: -360, y: -235, width: 720, height: 470, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: IBPSY.gold, 'stroke-width': 4 }, omG);
  T(omG, 0, -190, 'WORKED EXAMPLE · N = 9 STUDY-APP MINUTES', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Sorted strip
  [20, 24, 25, 28, 30, 32, 34, 35, 132].forEach((val, i) => {
    const x = -288 + i * 72;
    const isMed = i === 4, isOut = i === 8;
    E('rect', { x: x - 29, y: -158, width: 58, height: 50, rx: 10, fill: isOut ? 'rgba(239,68,68,0.28)' : (isMed ? 'rgba(86,214,155,0.25)' : 'rgba(56,189,248,0.14)'), stroke: isOut ? '#FF6B6B' : (isMed ? '#56D69B' : '#38BDF8'), 'stroke-width': isMed || isOut ? 3 : 2 }, omG);
    T(omG, x, -126, String(val), { size: 18, weight: 800, anchor: 'middle', fill: isOut ? '#FCA5A5' : (isMed ? '#56D69B' : '#FFFFFF') });
  });
  // Q1, Median, Q3 callout tags
  T(omG, -180, -88, 'Q₁ = (24+25)÷2 = 24.5', { size: 14, weight: 800, anchor: 'middle', fill: '#7DD3FC', font: FB });
  T(omG, 0, -88, '5th = Median 30', { size: 14, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  T(omG, 180, -88, 'Q₃ = (34+35)÷2 = 34.5', { size: 14, weight: 800, anchor: 'middle', fill: '#7DD3FC', font: FB });

  // Comparison cards: Hijacked vs Honest
  const omBad = G(omG); tr(omBad, -168, 36);
  E('rect', { x: -156, y: -96, width: 312, height: 192, rx: 16, fill: 'rgba(127,29,29,0.26)', stroke: '#FF6B6B', 'stroke-width': 3 }, omBad);
  T(omBad, 0, -60, '✗ HIJACKED BY 132 OUTLIER', { size: 16, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(omBad, 0, -20, '**Mean** = 360 ÷ 9 = **40 min**\n**Range** = 132 − 20 = **112 min**\nHeadline sounds huge, yet\n8 of 9 scored 20–35 min!', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB, lh: 25 });

  const omGood = G(omG); tr(omGood, 168, 36);
  E('rect', { x: -156, y: -96, width: 312, height: 192, rx: 16, fill: 'rgba(20,83,45,0.28)', stroke: '#56D69B', 'stroke-width': 3 }, omGood);
  T(omGood, 0, -60, '✓ HONEST PAPER 3 PAIR', { size: 16, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(omGood, 0, -20, '**Median** = **30 min**\n**IQR** = 34.5 − 24.5 = **10 min**\nCaptures middle 50% spread\nand resists extreme skew!', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB, lh: 25 });

  T(omG, 0, 186, 'Mean (40) > Median (30) → **Positive Skew** · Always report **Median + IQR**!', { size: 16, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  // 3. Dispersion & SD Comparator ('dispersion')
  const dpG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: IBPSY.sky, 'stroke-width': 4 }, dpG);
  T(dpG, 0, -184, 'DISPERSION · WHY AVERAGES ALONE HIDE THE STORY', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(dpG, 0, -152, 'Both cohorts share Mean = 70 / 100 — yet individual spread differs sharply!', { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Left: Small SD dot plot
  E('rect', { x: -326, y: -124, width: 310, height: 214, rx: 16, fill: 'rgba(15,23,42,0.94)', stroke: '#56D69B', 'stroke-width': 3 }, dpG);
  T(dpG, -171, -92, 'SMALL SD · TIGHT CLUSTER', { size: 16, weight: 800, anchor: 'middle', fill: '#56D69B' });
  E('line', { x1: -296, y1: -12, x2: -46, y2: -12, stroke: '#94A3B8', 'stroke-width': 2 }, dpG);
  E('line', { x1: -171, y1: -56, x2: -171, y2: 12, stroke: '#FFE45C', 'stroke-width': 2.5, 'stroke-dasharray': '4 3' }, dpG);
  const tightDots = [-20, -14, -8, -4, 0, 5, 10, 16, 22].map((dx, i) => E('circle', { cx: -171 + dx, cy: -24 - (i % 3) * 14, r: 6.5, fill: '#56D69B' }, dpG));
  T(dpG, -171, 44, 'High consistency (homogeneous)\nScores hug the mean tightly!', { size: 14.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB, lh: 22 });

  // Right: Large SD dot plot
  E('rect', { x: 16, y: -124, width: 310, height: 214, rx: 16, fill: 'rgba(15,23,42,0.94)', stroke: '#FB923C', 'stroke-width': 3 }, dpG);
  T(dpG, 171, -92, 'LARGE SD · WIDE SCATTER', { size: 16, weight: 800, anchor: 'middle', fill: '#FDBA74' });
  E('line', { x1: 46, y1: -12, x2: 296, y2: -12, stroke: '#94A3B8', 'stroke-width': 2 }, dpG);
  E('line', { x1: 171, y1: -56, x2: 171, y2: 12, stroke: '#FFE45C', 'stroke-width': 2.5, 'stroke-dasharray': '4 3' }, dpG);
  const wideDots = [-108, -82, -52, -26, 4, 34, 62, 88, 112].map((dx, i) => E('circle', { cx: 171 + dx, cy: -24 - (i % 3) * 14, r: 6.5, fill: '#FB923C' }, dpG));
  T(dpG, 171, 44, 'Low consistency / subgroups\nor noisy **Measurement**!', { size: 14.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB, lh: 22 });

  // Bottom warning box: Ceiling/Floor compression
  E('rect', { x: -326, y: 108, width: 652, height: 96, rx: 14, fill: 'rgba(192,132,252,0.16)', stroke: '#C084FC', 'stroke-width': 2.5 }, dpG);
  T(dpG, 0, 140, 'THINK DEEPER · CEILING & FLOOR COMPRESSION TRAP', { size: 15.5, weight: 800, anchor: 'middle', fill: '#E9D5FF' });
  T(dpG, 0, 170, 'An overly easy test (everyone scores 48–50/50) **artificially shrinks SD**\nand hides real cultural or motivational differences!', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB, lh: 21 });

  // 4. Worked Percentage Change & SD Halving ('pctmath')
  const pcG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: IBPSY.accent2, 'stroke-width': 4 }, pcG);
  T(pcG, 0, -184, 'WORKED SHIFT · REMOVING PUBLIC LEADERBOARDS', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(pcG, 0, -152, 'Intrinsic Motivation (0–50 scale): Before vs After Removing Leaderboards', { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Left: Animated Before/After bars with ±1 SD whiskers
  E('rect', { x: -328, y: -124, width: 310, height: 296, rx: 16, fill: 'rgba(15,23,42,0.94)', stroke: '#38BDF8', 'stroke-width': 2.5 }, pcG);
  E('line', { x1: -286, y1: 112, x2: -46, y2: 112, stroke: '#94A3B8', 'stroke-width': 2 }, pcG);
  E('line', { x1: -286, y1: -96, x2: -286, y2: 112, stroke: '#94A3B8', 'stroke-width': 2 }, pcG);
  T(pcG, -294, -88, '50', { size: 13, weight: 700, anchor: 'end', fill: '#94A3B8', font: FB });
  T(pcG, -294, 14, '25', { size: 13, weight: 700, anchor: 'end', fill: '#94A3B8', font: FB });
  T(pcG, -294, 114, '0', { size: 13, weight: 700, anchor: 'end', fill: '#94A3B8', font: FB });
  // Bar 1: M=25 (height 100), SD=8.4 (±33.6px)
  const b1 = E('rect', { x: -244, y: 12, width: 70, height: 100, rx: 6, fill: '#A78BFA' }, pcG);
  E('line', { x1: -209, y1: -22, x2: -209, y2: 46, stroke: '#FFFFFF', 'stroke-width': 3 }, pcG);
  E('line', { x1: -221, y1: -22, x2: -197, y2: -22, stroke: '#FFFFFF', 'stroke-width': 3 }, pcG);
  E('line', { x1: -221, y1: 46, x2: -197, y2: 46, stroke: '#FFFFFF', 'stroke-width': 3 }, pcG);
  T(pcG, -209, 138, 'Before\nM=25, SD=8.4', { size: 13.5, weight: 700, anchor: 'middle', fill: '#E9D5FF', font: FB, lh: 18 });
  // Bar 2: M=31 (height 124), SD=4.2 (±16.8px)
  const b2 = E('rect', { x: -136, y: -12, width: 70, height: 124, rx: 6, fill: '#2DD4BF' }, pcG);
  const w2 = G(pcG);
  E('line', { x1: -101, y1: -29, x2: -101, y2: 5, stroke: '#FFE45C', 'stroke-width': 3 }, w2);
  E('line', { x1: -113, y1: -29, x2: -89, y2: -29, stroke: '#FFE45C', 'stroke-width': 3 }, w2);
  E('line', { x1: -113, y1: 5, x2: -89, y2: 5, stroke: '#FFE45C', 'stroke-width': 3 }, w2);
  T(pcG, -101, 138, 'After\nM=31, SD=4.2', { size: 13.5, weight: 700, anchor: 'middle', fill: '#5EEAD4', font: FB, lh: 18 });

  // Right: Step-by-step calculation
  E('rect', { x: -2, y: -124, width: 330, height: 296, rx: 16, fill: 'rgba(15,23,42,0.94)', stroke: '#56D69B', 'stroke-width': 2.5 }, pcG);
  T(pcG, 163, -86, 'PERCENTAGE CHANGE FORMULA', { size: 15.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(pcG, 163, -46, '((New − Old) ÷ Old) × 100', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(pcG, 163, -6, '= ((31.0 − 25.0) ÷ 25.0) × 100\n= (6.0 ÷ 25.0) × 100\n= **+24% increase!**', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB, lh: 28 });
  E('rect', { x: 18, y: 90, width: 290, height: 64, rx: 10, fill: 'rgba(45,212,191,0.16)', stroke: '#2DD4BF', 'stroke-width': 2 }, pcG);
  T(pcG, 163, 118, '**SD halved (8.4 → 4.2):**\nMuch tighter student consistency!', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB, lh: 21 });

  T(pcG, 0, 200, 'Always divide by the **baseline (Old)** mean — and cite BOTH **M** and **SD**!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', boldFill: '#FFE45C', font: FB });

  // 5. Error Bars Comparator: ±1 SD vs 95% CI ('errorbars')
  const ebG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: IBPSY.gold, 'stroke-width': 4 }, ebG);
  T(ebG, 0, -184, 'ERROR BARS · CHECK THE LEGEND EVERY TIME!', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: Overlapping ±1 SD bar chart (App A M=62 SD=20 vs App B M=56 SD=22)
  E('rect', { x: -328, y: -148, width: 320, height: 320, rx: 16, fill: 'rgba(15,23,42,0.94)', stroke: '#FB923C', 'stroke-width': 2.5 }, ebG);
  T(ebG, -168, -118, 'HEAVY ±1 SD OVERLAP', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FDBA74' });
  E('line', { x1: -282, y1: -92, x2: -282, y2: 112, stroke: '#94A3B8', 'stroke-width': 2 }, ebG);
  E('line', { x1: -282, y1: 112, x2: -36, y2: 112, stroke: '#94A3B8', 'stroke-width': 2 }, ebG);
  T(ebG, -290, -86, '100', { size: 12.5, weight: 700, anchor: 'end', fill: '#94A3B8', font: FB });
  T(ebG, -290, 14, '50', { size: 12.5, weight: 700, anchor: 'end', fill: '#94A3B8', font: FB });
  T(ebG, -290, 114, '0', { size: 12.5, weight: 700, anchor: 'end', fill: '#94A3B8', font: FB });
  // App A (M=62 -> y=112-124=-12, SD=20 -> ±40px)
  E('rect', { x: -244, y: -12, width: 66, height: 124, rx: 5, fill: '#A78BFA' }, ebG);
  const errA = G(ebG);
  E('line', { x1: -211, y1: -52, x2: -211, y2: 28, stroke: '#FFFFFF', 'stroke-width': 3.5 }, errA);
  E('line', { x1: -225, y1: -52, x2: -197, y2: -52, stroke: '#FFFFFF', 'stroke-width': 3.5 }, errA);
  E('line', { x1: -225, y1: 28, x2: -197, y2: 28, stroke: '#FFFFFF', 'stroke-width': 3.5 }, errA);
  // App B (M=56 -> y=112-112=0, SD=22 -> ±44px)
  E('rect', { x: -138, y: 0, width: 66, height: 112, rx: 5, fill: '#2DD4BF' }, ebG);
  const errB = G(ebG);
  E('line', { x1: -105, y1: -44, x2: -105, y2: 44, stroke: '#FFE45C', 'stroke-width': 3.5 }, errB);
  E('line', { x1: -119, y1: -44, x2: -91, y2: -44, stroke: '#FFE45C', 'stroke-width': 3.5 }, errB);
  E('line', { x1: -119, y1: 44, x2: -91, y2: 44, stroke: '#FFE45C', 'stroke-width': 3.5 }, errB);
  // Overlap band
  const ovBand = E('rect', { x: -248, y: -44, width: 184, height: 72, rx: 6, fill: 'rgba(255,107,107,0.22)', stroke: '#FF6B6B', 'stroke-width': 2, 'stroke-dasharray': '5 4' }, ebG);
  T(ebG, -211, 136, 'App A\n62 ± 20', { size: 13.5, weight: 700, anchor: 'middle', fill: '#E9D5FF', font: FB, lh: 18 });
  T(ebG, -105, 136, 'App B\n56 ± 22', { size: 13.5, weight: 700, anchor: 'middle', fill: '#5EEAD4', font: FB, lh: 18 });

  // Right: ±1 SD vs 95% CI cards
  E('rect', { x: 8, y: -148, width: 320, height: 150, rx: 14, fill: 'rgba(15,23,42,0.94)', stroke: '#A78BFA', 'stroke-width': 2.5 }, ebG);
  T(ebG, 168, -116, '±1 SD ERROR BARS', { size: 17, weight: 800, anchor: 'middle', fill: '#C084FC' });
  T(ebG, 168, -82, 'Shows **spread of raw individual**\nscores in the sample.\nWide overlap → individual noise\ndwarfs the 6-point mean gap!', { size: 14.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB, lh: 22 });

  E('rect', { x: 8, y: 22, width: 320, height: 150, rx: 14, fill: 'rgba(15,23,42,0.94)', stroke: '#38BDF8', 'stroke-width': 2.5 }, ebG);
  T(ebG, 168, 54, '95% CONFIDENCE INTERVAL', { size: 17, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(ebG, 168, 88, 'Shows **precision of the estimated**\npopulation mean.\nShrinks automatically as sample\nsize **n** grows larger!', { size: 14.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#56D69B', font: FB, lh: 22 });

  T(ebG, 0, 200, 'Paper 3 rule: Never compare bar heights without checking **error bars + n**!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', boldFill: '#FFE45C', font: FB });

  // 6. Scatterplots & Animated Truncated Y-Axis Reveal ('scatter')
  const scG = G(d.fg);
  E('rect', { x: -360, y: -235, width: 720, height: 470, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: IBPSY.rose, 'stroke-width': 4 }, scG);
  T(scG, 0, -190, 'SCATTERPLOTS & VISUAL DISTORTION TRAPS', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: Scatterplot 4 features (Curvilinear Yerkes-Dodson + Outlier)
  E('rect', { x: -332, y: -158, width: 322, height: 326, rx: 16, fill: 'rgba(15,23,42,0.94)', stroke: '#38BDF8', 'stroke-width': 2.5 }, scG);
  T(scG, -171, -128, 'SCATTERPLOT: 4 FEATURES', { size: 16, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  E('line', { x1: -302, y1: 18, x2: -40, y2: 18, stroke: '#94A3B8', 'stroke-width': 2 }, scG);
  E('line', { x1: -302, y1: -102, x2: -302, y2: 18, stroke: '#94A3B8', 'stroke-width': 2 }, scG);
  // Inverted-U curve (Yerkes-Dodson)
  E('path', { d: 'M-292,8 Q-172,-128 -52,8', fill: 'none', stroke: '#2DD4BF', 'stroke-width': 3.5 }, scG);
  [[-274,-6], [-246,-36], [-212,-58], [-172,-66], [-132,-56], [-98,-32], [-68,-4]].forEach(([px, py]) => E('circle', { cx: px, cy: py, r: 5, fill: '#5EEAD4' }, scG));
  // Bivariate outlier inflating r
  E('circle', { cx: -52, cy: -88, r: 7, fill: '#FF6B6B', stroke: '#FFFFFF', 'stroke-width': 2 }, scG);
  T(scG, -110, -84, 'Bivariate outlier!', { size: 12.5, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(scG, -171, 56, '1. **Direction** (pos/neg) · 2. **Strength**\n3. **Form** (linear vs Yerkes–Dodson U)\n4. **Bivariate outliers** inflating **r**', { size: 14, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB, lh: 24 });

  // Right: Truncated Y-Axis (60-66) vs Honest Zero (0-100) for 63 vs 65
  E('rect', { x: 10, y: -158, width: 322, height: 326, rx: 16, fill: 'rgba(15,23,42,0.94)', stroke: '#FB923C', 'stroke-width': 2.5 }, scG);
  T(scG, 171, -128, 'TRUNCATED Y-AXIS TRAP (63 vs 65)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FDBA74' });
  // Mini chart 1: Truncated 60..66
  E('line', { x1: 48, y1: -96, x2: 48, y2: 24, stroke: '#FB923C', 'stroke-width': 2 }, scG);
  E('line', { x1: 48, y1: 24, x2: 154, y2: 24, stroke: '#FB923C', 'stroke-width': 2 }, scG);
  T(scG, 42, -90, '66', { size: 12, weight: 700, anchor: 'end', fill: '#FDBA74', font: FB });
  T(scG, 42, 26, '60', { size: 12, weight: 700, anchor: 'end', fill: '#FDBA74', font: FB });
  E('rect', { x: 62, y: -36, width: 34, height: 60, rx: 3, fill: '#FB923C' }, scG);
  E('rect', { x: 108, y: -76, width: 34, height: 100, rx: 3, fill: '#EA580C' }, scG);
  T(scG, 101, 46, 'Starts at 60', { size: 13, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(scG, 101, 64, '(Looks 2/3 taller!)', { size: 12, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });

  // Mini chart 2: Honest 0..100
  E('line', { x1: 204, y1: -96, x2: 204, y2: 24, stroke: '#56D69B', 'stroke-width': 2 }, scG);
  E('line', { x1: 204, y1: 24, x2: 310, y2: 24, stroke: '#56D69B', 'stroke-width': 2 }, scG);
  T(scG, 198, -90, '100', { size: 12, weight: 700, anchor: 'end', fill: '#56D69B', font: FB });
  T(scG, 198, 26, '0', { size: 12, weight: 700, anchor: 'end', fill: '#56D69B', font: FB });
  const hBar1 = E('rect', { x: 218, y: -52, width: 34, height: 76, rx: 3, fill: '#86EFAC' }, scG);
  const hBar2 = E('rect', { x: 264, y: -54, width: 34, height: 78, rx: 3, fill: '#22C55E' }, scG);
  T(scG, 257, 46, 'Starts at 0', { size: 13, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  T(scG, 257, 64, '(Only 3% taller!)', { size: 12, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });

  T(scG, 171, 108, 'Same exact scores (**63 vs 65**)!', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(scG, 171, 134, 'Also check unequal axis intervals &\nmissing error bars (**Bias & Measurement**)', { size: 13, weight: 700, anchor: 'middle', fill: '#E2E8F0', boldFill: '#FDBA74', font: FB, lh: 19 });

  T(scG, 0, 200, 'Spot truncated axes immediately — compute the **raw gap** before judging size!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  d.shot(0, { set: 'stage', cast: { method: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('outliermath') - 0.05, { set: 'room', cast: { maya12: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('dispersion') - 0.05, { set: 'stage', cast: { schema: { x: 205, y: 465, s: 0.96, mood: 'smug' } } })
    .shot(at('pctmath') - 0.05, { set: 'room', cast: { maya12: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('errorbars') - 0.05, { set: 'stage', cast: { dr_bose: { x: 205, y: 490, s: 0.95, mood: 'neutral' } } })
    .shot(at('scatter') - 0.05, { conf: 'method', cast: { method: { x: 235, y: 445, s: 1.0, mood: 'annoyed' } } });

  d.pop(ctG, at('central') + 0.06, end('central') + 0.2, 780, 385);
  d.pop(omG, at('outliermath') + 0.06, end('outliermath') + 0.2, 780, 385);
  d.pop(dpG, at('dispersion') + 0.06, end('dispersion') + 0.2, 780, 385);
  d.pop(pcG, at('pctmath') + 0.06, end('pctmath') + 0.2, 780, 385);
  d.pop(ebG, at('errorbars') + 0.06, end('errorbars') + 0.2, 780, 385);
  d.pop(scG, at('scatter') + 0.06, end('scatter') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('central') && t <= end('central') + 0.3) {
      const p1 = P(t, mid('central', 0.38), 0.9, easeOut);
      const p2 = P(t, mid('central', 0.68), 0.9, easeOut);
      posPath.setAttribute('stroke-dashoffset', (1 - p1).toFixed(4));
      negPath.setAttribute('stroke-dashoffset', (1 - p2).toFixed(4));
    }
    if (t >= at('outliermath') && t <= end('outliermath') + 0.3) {
      op(omBad, P(t, at('outliermath') + 0.4, 0.4, pop));
      op(omGood, P(t, mid('outliermath', 0.48), 0.4, pop));
    }
    if (t >= at('dispersion') && t <= end('dispersion') + 0.3) {
      tightDots.forEach((dot, i) => op(dot, P(t, at('dispersion') + 0.25 + i * 0.06, 0.25, pop)));
      wideDots.forEach((dot, i) => op(dot, P(t, mid('dispersion', 0.42) + i * 0.06, 0.25, pop)));
    }
    if (t >= at('pctmath') && t <= end('pctmath') + 0.3) {
      const pB = P(t, at('pctmath') + 0.2, 0.9, easeOut);
      attr(b1, 'height', 100 * pB); attr(b1, 'y', 112 - 100 * pB);
      attr(b2, 'height', 124 * pB); attr(b2, 'y', 112 - 124 * pB);
      op(w2, P(t, mid('pctmath', 0.55), 0.4, pop));
    }
    if (t >= at('errorbars') && t <= end('errorbars') + 0.3) {
      op(errA, P(t, at('errorbars') + 0.25, 0.4, linear));
      op(errB, P(t, at('errorbars') + 0.45, 0.4, linear));
      op(ovBand, 0.35 + 0.65 * P(t, mid('errorbars', 0.52), 0.45, easeOut));
    }
    if (t >= at('scatter') && t <= end('scatter') + 0.3) {
      const pH = P(t, mid('scatter', 0.55), 0.7, easeOut);
      attr(hBar1, 'height', 76 * pH); attr(hBar1, 'y', 24 - 76 * pH);
      attr(hBar2, 'height', 78 * pH); attr(hBar2, 'y', 24 - 78 * pH);
    }
  };
});

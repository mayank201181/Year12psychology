/* Scene 5: 8.5 Live Source-Packet Walkthrough (Gamified Vocabulary Apps Across Two Cultures).
   Showpiece 1: Live Packet Board (Claim + Source A Singapore vs Finland quant table + Source B P2 quote).
   Showpiece 2: Live Q1 (3m) — Animated Singapore vs Finland bar chart popping ±1 SD whiskers (11.4 vs 4.8).
   Showpiece 3: Live Q2 (6m) — Minutes (d=0.73) vs 4-Week Retention (d=0.11) + Country × App Confound.
   Showpiece 4: Live Q3 (6m) — Qualitative Transferability, Credibility (Member Check/Triangulation) & Reflexivity.
   Showpiece 5: Live Q4 (15m C-L-A-I-M) — Triangulating P2 Measurement Flaw + SDT/Overjustification + N=500 Warning. */
scene('walkthrough', S => {
  const { at, end, mid } = S;
  const d = ibpsyDirector(S);

  d.add('room', ibpsyRoom(d.bg));
  d.add('stage', ibpsyStageBg(d.bg));
  d.who('dr_bose'); d.who('method'); d.who('maya12'); d.who('schema');

  // 1. Live Packet Board ('packet')
  const pkG = G(d.fg);
  E('rect', { x: -360, y: -235, width: 720, height: 470, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: IBPSY.gold, 'stroke-width': 4 }, pkG);
  T(pkG, 0, -190, '8.5 LIVE SOURCE PACKET · GAMIFIED VOCABULARY APPS', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Claim banner
  E('rect', { x: -328, y: -162, width: 656, height: 48, rx: 10, fill: 'rgba(192,132,252,0.2)', stroke: '#C084FC', 'stroke-width': 2 }, pkG);
  T(pkG, 0, -132, 'CLAIM UNDER TEST:  "Competitive gamification improves learning."', { size: 16, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  // Source A Quantitative Table
  E('rect', { x: -328, y: -100, width: 656, height: 174, rx: 14, fill: 'rgba(15,23,42,0.94)', stroke: '#38BDF8', 'stroke-width': 2.5 }, pkG);
  T(pkG, 0, -70, 'SOURCE A (QUANT · 2-Week Quasi-Experiment · N = 120 per country)', { size: 15, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  // Table header & 2 rows
  E('line', { x1: -310, y1: -50, x2: 310, y2: -50, stroke: '#334155', 'stroke-width': 2 }, pkG);
  T(pkG, -195, -24, 'Singapore (Leaderboard)', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FDBA74', font: FB });
  T(pkG, 20, -24, 'Daily min: **M = 28.5, SD = 11.4**', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(pkG, 232, -24, '**p < 0.001, d = 0.73**', { size: 14.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  T(pkG, -195, 10, 'Finland (Personal Goal)', { size: 14.5, weight: 800, anchor: 'middle', fill: '#5EEAD4', font: FB });
  T(pkG, 20, 10, 'Daily min: **M = 22.1, SD = 4.8**', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#5EEAD4', font: FB });
  T(pkG, 232, 10, '(Large spread gap!)', { size: 13.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  E('rect', { x: -306, y: 26, width: 612, height: 34, rx: 8, fill: 'rgba(239,68,68,0.2)', stroke: '#FF6B6B', 'stroke-width': 1.8 }, pkG);
  T(pkG, 0, 48, '4-Week Delayed Retention Quiz:  **NO significant difference (p = 0.41, d = 0.11)**', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FCA5A5', font: FB });

  // Source B Qualitative Quote
  E('rect', { x: -328, y: 92, width: 656, height: 112, rx: 14, fill: 'rgba(15,23,42,0.94)', stroke: '#F06A8A', 'stroke-width': 2.5 }, pkG);
  T(pkG, 0, 122, 'SOURCE B (QUAL · 6 Singapore Interviewees)', { size: 15, weight: 800, anchor: 'middle', fill: '#FDA4AF' });
  T(pkG, 0, 154, 'P2: "I re-did Level 1 flashcards ten times just to stay Top 3 —\nI barely read the new words."', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB, lh: 24 });

  // 2. Live Q1: Bar chart exposing hidden SD = 11.4 vs 4.8 ('liveq1')
  const lq1G = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: '#4ADE80', 'stroke-width': 4 }, lq1G);
  T(lq1G, 0, -184, 'LIVE Q1 (3 MARKS) · ONE ISSUE LIMITING SOURCE 1 GRAPH', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // Left: Bar chart with animated whiskers popping on
  E('rect', { x: -326, y: -148, width: 318, height: 320, rx: 16, fill: 'rgba(15,23,42,0.94)', stroke: '#38BDF8', 'stroke-width': 2.5 }, lq1G);
  T(lq1G, -167, -118, 'MEAN DAILY MINUTES (0–45)', { size: 14.5, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  E('line', { x1: -282, y1: -92, x2: -282, y2: 112, stroke: '#94A3B8', 'stroke-width': 2 }, lq1G);
  E('line', { x1: -282, y1: 112, x2: -36, y2: 112, stroke: '#94A3B8', 'stroke-width': 2 }, lq1G);
  T(lq1G, -290, -86, '45', { size: 12, weight: 700, anchor: 'end', fill: '#94A3B8', font: FB });
  T(lq1G, -290, 14, '22', { size: 12, weight: 700, anchor: 'end', fill: '#94A3B8', font: FB });
  T(lq1G, -290, 114, '0', { size: 12, weight: 700, anchor: 'end', fill: '#94A3B8', font: FB });
  // Scale: 204px / 45 = 4.53 px per min
  // SG: M=28.5 (h=129, y=-17), SD=11.4 (±51.6px -> y=-69..+35)
  E('rect', { x: -244, y: -17, width: 66, height: 129, rx: 5, fill: '#FB923C' }, lq1G);
  const wSG = G(lq1G);
  E('line', { x1: -211, y1: -69, x2: -211, y2: 35, stroke: '#FFFFFF', 'stroke-width': 3.5 }, wSG);
  E('line', { x1: -225, y1: -69, x2: -197, y2: -69, stroke: '#FFFFFF', 'stroke-width': 3.5 }, wSG);
  E('line', { x1: -225, y1: 35, x2: -197, y2: 35, stroke: '#FFFFFF', 'stroke-width': 3.5 }, wSG);
  // FI: M=22.1 (h=100, y=12), SD=4.8 (±21.7px -> y=-10..+34)
  E('rect', { x: -136, y: 12, width: 66, height: 100, rx: 5, fill: '#2DD4BF' }, lq1G);
  const wFI = G(lq1G);
  E('line', { x1: -103, y1: -10, x2: -103, y2: 34, stroke: '#FFE45C', 'stroke-width': 3.5 }, wFI);
  E('line', { x1: -117, y1: -10, x2: -89, y2: -10, stroke: '#FFE45C', 'stroke-width': 3.5 }, wFI);
  E('line', { x1: -117, y1: 34, x2: -89, y2: 34, stroke: '#FFE45C', 'stroke-width': 3.5 }, wFI);
  T(lq1G, -211, 136, 'Singapore\n28.5 ± 11.4', { size: 13.5, weight: 700, anchor: 'middle', fill: '#FDBA74', font: FB, lh: 18 });
  T(lq1G, -103, 136, 'Finland\n22.1 ± 4.8', { size: 13.5, weight: 700, anchor: 'middle', fill: '#5EEAD4', font: FB, lh: 18 });

  // Right: Top-band Q1 answer
  E('rect', { x: 10, y: -148, width: 316, height: 320, rx: 16, fill: 'rgba(15,23,42,0.94)', stroke: '#56D69B', 'stroke-width': 2.5 }, lq1G);
  T(lq1G, 168, -112, 'TOP-BAND Q1 ANSWER (3/3)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(lq1G, 168, -68, '1. **Name issue:** Missing error bars\n   hide Singapore\'s much wider\n   spread (**SD = 11.4 vs 4.8**).\n\n2. **Explain WHY it limits:**\n   A few heavy users could inflate\n   Singapore\'s mean, so we cannot\n   conclude about the **typical**\n   student!', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB, lh: 23 });

  // 3. Live Q2: Effect sizes + Country × App Confound ('liveq2')
  const lq2G = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: '#38BDF8', 'stroke-width': 4 }, lq2G);
  T(lq2G, 0, -184, 'LIVE Q2 (6 MARKS) · DATA ANALYSIS & CONFOUND', { size: 19.5, weight: 800, anchor: 'middle', fill: '#7DD3FC' });

  // Two outcome meters
  E('rect', { x: -326, y: -152, width: 652, height: 156, rx: 14, fill: 'rgba(15,23,42,0.94)', stroke: '#38BDF8', 'stroke-width': 2.5 }, lq2G);
  const mMin = meter(lq2G, { w: 540, h: 24, color: '#56D69B', track: '#1E293B', label: 'Daily App Minutes: M = 28.5 vs 22.1 · p < 0.001 · d = 0.73 (Med–Large)', labelSize: 14.5, labelFill: '#56D69B' });
  tr(mMin, -270, -108);
  const mRet = meter(lq2G, { w: 540, h: 24, color: '#FF6B6B', track: '#1E293B', label: '4-Week Retention Quiz: p = 0.41 · d = 0.11 (NOT Significant / Negligible!)', labelSize: 14.5, labelFill: '#FCA5A5' });
  tr(mRet, -270, -38);

  // Country x App Confound diagram
  E('rect', { x: -326, y: 22, width: 652, height: 184, rx: 14, fill: 'rgba(127,29,29,0.26)', stroke: '#FB923C', 'stroke-width': 3 }, lq2G);
  T(lq2G, 0, 56, 'FATAL DESIGN CONFOUND · COUNTRY × APP TYPE', { size: 16, weight: 800, anchor: 'middle', fill: '#FDBA74' });
  T(lq2G, 0, 94, '**Singapore** ONLY got Leaderboard  |  **Finland** ONLY got Personal-Goal\nQuasi-experiment **cannot separate culture from technology** → blocks **Causality**!', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB, lh: 23 });
  const cCon = chip(lq2G, 'EXPLICIT CONCLUSION: Claim NOT supported for learning retention!', { size: 15, fill: '#1E293B', stroke: '#56D69B', sw: 2.5, color: '#56D69B' });
  tr(cCon, 0, 168);

  // 4. Live Q3: Qualitative Audit of Source B ('liveq3')
  const lq3G = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: '#FACC15', 'stroke-width': 4 }, lq3G);
  T(lq3G, 0, -184, 'LIVE Q3 (6 MARKS) · QUALITATIVE RESEARCH CONSIDERATIONS', { size: 19, weight: 800, anchor: 'middle', fill: '#FEF08A' });

  const q3Cards = [
    ['TRANSFERABILITY', '#38BDF8', 'Only **6 Singapore interviewees** — limited transferability to Finnish or\nother classrooms without **thick description** of school & peer norms.', -102],
    ['CREDIBILITY', '#56D69B', 'Strengthen via **member checking** of the "badge-chasing" theme\nand **triangulation** against actual app click/flashcard logs.', 14],
    ['AVOIDING BIAS (REFLEXIVITY)', '#C084FC', 'Report a **reflexive statement** on who ran the interviews (teacher vs\nindependent?) to guard against quote-selection **Bias** on P2.', 130],
  ].map(([hd, col, body, cy]) => {
    const cg = G(lq3G); tr(cg, 0, cy);
    E('rect', { x: -326, y: -46, width: 652, height: 94, rx: 14, fill: 'rgba(15,23,42,0.94)', stroke: col, 'stroke-width': 2.5 }, cg);
    T(cg, -304, -14, hd, { size: 16, weight: 800, fill: col });
    T(cg, -304, 14, body, { size: 14.5, weight: 700, fill: '#F8FAFC', boldFill: '#FFE45C', font: FB, lh: 22 });
    return cg;
  });

  // 5. Live Q4: C-L-A-I-M Synthesis & N=500 Warning ('liveq4')
  const lq4G = G(d.fg);
  E('rect', { x: -360, y: -235, width: 720, height: 470, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: '#FB923C', 'stroke-width': 4 }, lq4G);
  T(lq4G, 0, -190, 'LIVE Q4 (15 MARKS) · C–L–A–I–M SYNTHESIS VERDICT', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const q4Steps = [
    ['C · POSITION', 'Claim **only weakly supported**: clicks rose, learning did NOT.', '#FB923C', -126],
    ['L · TRIANGULATE', 'Source A (**d = 0.73** min vs **d = 0.11** retention) + P2 (**Measurement**: clicking ≠ encoding; exam: ≥3 of Sources 2–5!).', '#38BDF8', -54],
    ['A · WEIGH', 'Country × app **confound** + 6-interviewee sample limit certainty.', '#FACC15', 22],
    ['I · OWN HL', '**SDT** & **overjustification**: extrinsic rankings crowd out intrinsic mastery.', '#56D69B', 94],
  ].map(([tag, desc, col, cy]) => {
    const sg = G(lq4G); tr(sg, 0, cy);
    const lines = ibpsyWrap(desc, 14, 464, FB, 700);
    E('rect', { x: -332, y: -30, width: 664, height: 60, rx: 12, fill: 'rgba(15,23,42,0.94)', stroke: col, 'stroke-width': 2.2 }, sg);
    E('rect', { x: -320, y: -20, width: 140, height: 40, rx: 8, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 1.8 }, sg);
    T(sg, -250, 6, tag, { size: 13.5, weight: 800, anchor: 'middle', fill: col });
    lines.slice(0, 2).forEach((ln, k) => T(sg, -166, lines.length > 1 ? (-4 + k * 20) : 6, ln, { size: 14, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB }));
    return sg;
  });

  // Bottom N=500 Myth Buster
  E('rect', { x: -332, y: 144, width: 664, height: 66, rx: 12, fill: 'rgba(127,29,29,0.3)', stroke: '#FF6B6B', 'stroke-width': 2.5 }, lq4G);
  T(lq4G, 0, 172, '✗ EXAM MYTH: Adding **N = 500** more students NEVER fixes a biased/confounded design!', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FCA5A5', boldFill: '#FFE45C', font: FB });
  T(lq4G, 0, 196, 'Fix **Bias** & **Measurement** first (random allocation within BOTH countries)!', { size: 14, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });

  d.shot(0, { set: 'room', cast: { dr_bose: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('liveq1') - 0.05, { set: 'stage', cast: { method: { x: 205, y: 465, s: 0.96, mood: 'smug' } } })
    .shot(at('liveq2') - 0.05, { set: 'room', cast: { maya12: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('liveq3') - 0.05, { set: 'stage', cast: { schema: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('liveq4') - 0.05, { set: 'room', cast: { dr_bose: { x: 205, y: 495, s: 0.95, mood: 'happy' } } });

  d.pop(pkG, at('packet') + 0.06, end('packet') + 0.2, 780, 385);
  d.pop(lq1G, at('liveq1') + 0.06, end('liveq1') + 0.2, 780, 385);
  d.pop(lq2G, at('liveq2') + 0.06, end('liveq2') + 0.2, 780, 385);
  d.pop(lq3G, at('liveq3') + 0.06, end('liveq3') + 0.2, 780, 385);
  d.pop(lq4G, at('liveq4') + 0.06, end('liveq4') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('liveq1') && t <= end('liveq1') + 0.3) {
      const pW = P(t, at('liveq1') + 0.35, 0.5, pop);
      op(wSG, pW); op(wFI, pW);
    }
    if (t >= at('liveq2') && t <= end('liveq2') + 0.3) {
      mMin.set(0.73 * P(t, at('liveq2') + 0.2, 0.8, easeOut));
      mRet.set(0.11 * P(t, mid('liveq2', 0.35), 0.8, easeOut));
    }
    if (t >= at('liveq3') && t <= end('liveq3') + 0.3) {
      q3Cards.forEach((cg, i) => op(cg, P(t, at('liveq3') + 0.15 + i * 0.9, 0.35, pop)));
    }
    if (t >= at('liveq4') && t <= end('liveq4') + 0.3) {
      q4Steps.forEach((sg, i) => op(sg, P(t, at('liveq4') + 0.15 + i * 0.75, 0.35, pop)));
    }
  };
});

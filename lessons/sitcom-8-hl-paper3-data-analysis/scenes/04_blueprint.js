/* Scene 4: 8.4 The 4-Question Paper 3 Blueprint.
   Showpiece 1: FA2027 HL Paper 3 Exam Dashboard (1h 45m · 30 marks · 30% HL · Q1 3 + Q2 6 + Q3 6 + Q4 15).
   Showpiece 2: 15-Minute Active Source-Packet Audit (4 Passes -> 3-Column Scratchpad, ~3 min/mark).
   Showpiece 3: Q1 (Graph Issue · 3m) & Q2 (Data Analysis · 6m) Precision Specs.
   Showpiece 4: Q3 (Qual Research · 6m) & Q4 (15m C-L-A-I-M Synthesis Blueprint).
   Showpiece 5: Candidate A (Generic Boilerplate) vs Candidate B (Source -> Concept -> Impact) Showdown. */
scene('blueprint', S => {
  const { at, end, mid } = S;
  const d = ibpsyDirector(S);

  d.add('room', ibpsyRoom(d.bg));
  d.add('stage', ibpsyStageBg(d.bg));
  d.who('dr_bose'); d.who('method'); d.who('schema'); d.who('maya12');

  // 1. FA2027 HL Paper 3 Exam Dashboard ('spec')
  const spG = G(d.fg);
  E('rect', { x: -360, y: -235, width: 720, height: 470, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: IBPSY.gold, 'stroke-width': 4 }, spG);
  T(spG, 0, -190, '8.4 FA2027 HL PAPER 3 · EXAM ARCHITECTURE', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Top 3 stats
  [['1h 45m', '105 min total', '#38BDF8', -218], ['30 MARKS', '4 questions', '#56D69B', 0], ['30% HL', 'Of final grade', '#C084FC', 218]].forEach(([big, sub, col, cx]) => {
    E('rect', { x: cx - 102, y: -158, width: 204, height: 96, rx: 14, fill: 'rgba(15,23,42,0.94)', stroke: col, 'stroke-width': 3 }, spG);
    T(spG, cx, -110, big, { size: 27, weight: 800, anchor: 'middle', fill: col });
    T(spG, cx, -78, sub, { size: 14, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  });

  // Proportional mark-weight stacked bar (3 + 6 + 6 + 15 = 30 -> 640px wide)
  T(spG, 0, -34, 'MARK ALLOCATION ACROSS THE 4 QUESTIONS (30 MARKS TOTAL)', { size: 14.5, weight: 800, anchor: 'middle', fill: '#CBD5E1', font: FB });
  const qSegs = [
    ['Q1 · 3m', -320, 64, '#4ADE80', '#052E16'],
    ['Q2 · 6m', -256, 128, '#60A5FA', '#0C1E42'],
    ['Q3 · 6m', -128, 128, '#FACC15', '#422006'],
    ['Q4 · 15 MARKS (HALF THE PAPER!)', 0, 320, '#FB923C', '#431407'],
  ].map(([lbl, x, w, fill, ink]) => {
    const sg = G(spG);
    E('rect', { x, y: -18, width: w - 4, height: 52, rx: 10, fill }, sg);
    T(sg, x + (w - 4) / 2, 15, lbl, { size: w < 80 ? 12.5 : 15, weight: 800, anchor: 'middle', fill: ink });
    return sg;
  });

  // Bottom source packet info
  E('rect', { x: -326, y: 58, width: 652, height: 146, rx: 16, fill: 'rgba(15,23,42,0.94)', stroke: '#C084FC', 'stroke-width': 2.5 }, spG);
  T(spG, 0, 92, 'UNSEEN SOURCE PACKET (4–6 SOURCES · IB SPECIMEN: SOURCES 1–5)', { size: 15, weight: 800, anchor: 'middle', fill: '#E9D5FF' });
  T(spG, 0, 128, '• **Source 1:** Graph or data table (bar, box, line, histogram, scatterplot)\n• **Sources 2–5:** Further quantitative tests + qualitative interview/observation findings\n• Built around **one stated claim** in **Culture, Motivation, or Technology**!', { size: 14, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB, lh: 24 });

  // 2. 15-Minute Active Source Audit & 3-Column Scratchpad ('audit')
  const auG = G(d.fg);
  E('rect', { x: -360, y: -235, width: 720, height: 470, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: IBPSY.accent2, 'stroke-width': 4 }, auG);
  T(auG, 0, -190, '15-MINUTE ACTIVE SOURCE AUDIT (~3 MIN / MARK LEFT)', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const passes = [
    ['PASS 1 · QUANT', 'S–D–P–E–C + y-axis origin\nCircle N, Mean vs Median, SD, p, d', '#38BDF8', -168, -94],
    ['PASS 2 · QUAL', '2–3 verbatim quotes, reflexivity\nCheck convergence vs contradiction', '#F06A8A', 168, -94],
    ['PASS 3 · 6 CONCEPTS', 'Bias · Causality · Change\nMeasurement · Perspective · Responsibility', '#C084FC', -168, 22],
    ['PASS 4 · HL LENSES', 'Culture · Motivation (SDT)\nTechnology (offloading, nudges)', '#56D69B', 168, 22],
  ].map(([hd, body, col, cx, cy]) => {
    const pg = G(auG); tr(pg, cx, cy);
    E('rect', { x: -158, y: -50, width: 316, height: 100, rx: 14, fill: 'rgba(15,23,42,0.94)', stroke: col, 'stroke-width': 2.5 }, pg);
    T(pg, 0, -22, hd, { size: 15.5, weight: 800, anchor: 'middle', fill: col });
    T(pg, 0, 6, body, { size: 13.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB, lh: 21 });
    return pg;
  });

  // 3-Column Scratchpad bar at bottom
  E('rect', { x: -326, y: 96, width: 652, height: 112, rx: 14, fill: 'rgba(245,183,49,0.14)', stroke: IBPSY.gold, 'stroke-width': 2.5 }, auG);
  T(auG, 0, 124, '3-COLUMN EXAM SCRATCHPAD', { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  [['Quant Numbers\n(M, SD, p, d, r²)', -212], ['Qual Quotes &\nReflexivity Flags', 0], ['Core Concepts +\nClaim: For / Against', 212]].forEach(([txt, cx]) => {
    E('rect', { x: cx - 98, y: 138, width: 196, height: 56, rx: 8, fill: 'rgba(15,23,42,0.92)', stroke: '#FFE45C', 'stroke-width': 1.8 }, auG);
    T(auG, cx, 162, txt, { size: 13.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB, lh: 19 });
  });

  // 3. Q1 (3m) & Q2 (6m) Precision Specs ('q1q2')
  const q12G = ibpsyCompare(d.fg,
    { title: 'Q1 · GRAPH ISSUE (3 MARKS)', col: '#4ADE80',
      body: '**Command:** Explain **ONE** issue limiting interpretation of **Source 1**\n\n• Truncated y-axis, missing error bars, outlier, unclear scale, unequal groups\n• Must explain **WHY** it limits what can be concluded!' },
    { title: 'Q2 · DATA ANALYSIS (6 MARKS)', col: '#38BDF8',
      body: '**Command:** Analyse findings of **one given source** & state a conclusion\n\n• Quote **exact M, Median, SD, p, d**\n• Weigh statistical vs practical impact\n• End with **one explicit conclusion** linked to the claim!' },
    { w: 720 });

  // 4. Q3 (6m) & Q4 (15m C-L-A-I-M) ('q3q4')
  const q34G = G(d.fg);
  E('rect', { x: -360, y: -235, width: 720, height: 470, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: '#FB923C', 'stroke-width': 4 }, q34G);
  T(q34G, 0, -190, 'Q3 QUALITATIVE (6m) & Q4 SYNTHESIS (15m · C–L–A–I–M)', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: Q3 box
  E('rect', { x: -332, y: -158, width: 244, height: 364, rx: 16, fill: 'rgba(15,23,42,0.94)', stroke: '#FACC15', 'stroke-width': 3 }, q34G);
  T(q34G, -210, -124, 'Q3 · QUAL RESEARCH', { size: 16, weight: 800, anchor: 'middle', fill: '#FEF08A' });
  T(q34G, -210, -98, 'Discuss · 6 marks', { size: 13.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(q34G, -210, -56, 'Targets **one of three**:\n\n1. **Credibility**\n(member checks,\ntriangulation)\n\n2. **Avoiding Bias**\n(reflexivity)\n\n3. **Transferability**\n(thick description)\n\nTie directly to source!', { size: 13.8, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB, lh: 20 });

  // Right: Q4 C-L-A-I-M 5-step stack
  E('rect', { x: -72, y: -158, width: 404, height: 364, rx: 16, fill: 'rgba(15,23,42,0.94)', stroke: '#FB923C', 'stroke-width': 3 }, q34G);
  T(q34G, 130, -124, 'Q4 · SYNTHESIS (15 MARKS · C–L–A–I–M)', { size: 16, weight: 800, anchor: 'middle', fill: '#FDBA74' });
  const claimRows = [
    ['C', 'Claim position', 'Supported, partly, or not supported', -82],
    ['L', 'Link 3+ sources', 'At least THREE of Sources 2–5 (exact quotes/figs)', -20],
    ['A', 'Analyse & weigh', 'Bias, Measurement, Causality, p vs d, C-T-D-C', 42],
    ['I', 'Include knowledge', 'Your own HL Extension (Culture/Motiv/Tech)', 104],
    ['M', 'Make conclusion', 'Reasoned overall verdict on the stated claim', 166],
  ].map(([lt, hd, desc, cy]) => {
    const rg = G(q34G); tr(rg, 130, cy);
    E('rect', { x: -186, y: -25, width: 38, height: 48, rx: 8, fill: 'rgba(251,146,60,0.28)', stroke: '#FB923C', 'stroke-width': 2 }, rg);
    T(rg, -167, 6, lt, { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    T(rg, -138, -4, hd, { size: 14.5, weight: 800, fill: '#FDBA74' });
    T(rg, -138, 16, desc, { size: 12.8, weight: 700, fill: '#F8FAFC', font: FB });
    return rg;
  });

  // 5. Candidate A vs Candidate B Showdown ('candab')
  const caG = G(d.fg);
  E('rect', { x: -360, y: -235, width: 720, height: 470, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: IBPSY.accent, 'stroke-width': 4 }, caG);
  T(caG, 0, -190, 'MARKBAND SHOWDOWN · SOURCE SPECIFICITY IS OXYGEN', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: -332, y: -156, width: 312, height: 296, rx: 16, fill: 'rgba(127,29,29,0.24)', stroke: '#FF6B6B', 'stroke-width': 3 }, caG);
  T(caG, -176, -122, '✗ CANDIDATE A (LOW BAND)', { size: 16, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(caG, -176, -78, '"A limitation is low ecological\nvalidity and a small sample,\nso results cannot generalize.\nParticipants might show\ndemand characteristics."', { size: 14.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB, lh: 24 });
  T(caG, -176, 86, 'Generic textbook boilerplate —\ncould be pasted onto ANY study!', { size: 14, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB, lh: 21 });

  E('rect', { x: 14, y: -156, width: 318, height: 296, rx: 16, fill: 'rgba(20,83,45,0.28)', stroke: '#56D69B', 'stroke-width': 3 }, caG);
  T(caG, 173, -122, '✓ CANDIDATE B (TOP BAND)', { size: 16, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(caG, 173, -84, '"Source A shows **M = 74.2 vs 71.0**,\n**p = 0.041**, yet small **d = 0.21** &\nwide **SD = 15.1**; Source B (**P4**:\n\'I tapped random answers to keep\nmy flame badge\') exposes a\n**Measurement** flaw!"', { size: 14, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB, lh: 23 });
  T(caG, 173, 94, 'Triangulates exact numbers +\nverbatim quote + Core Concept!', { size: 14, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB, lh: 21 });

  E('rect', { x: -332, y: 158, width: 664, height: 52, rx: 12, fill: 'rgba(192,132,252,0.18)', stroke: '#C084FC', 'stroke-width': 2.5 }, caG);
  T(caG, 0, 191, 'Golden Chain:  **SOURCE (Exact M, SD, p, d, quote)**  →  **CORE CONCEPT**  →  **IMPACT**', { size: 15, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  d.shot(0, { set: 'room', cast: { dr_bose: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('audit') - 0.05, { set: 'stage', cast: { method: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('q1q2') - 0.05, { set: 'stage', cast: { schema: { x: 205, y: 465, s: 0.96, mood: 'smug' } } })
    .shot(at('q3q4') - 0.05, { set: 'room', cast: { dr_bose: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('candab') - 0.05, { set: 'room', cast: { maya12: { x: 205, y: 495, s: 0.95, mood: 'happy' } } });

  d.pop(spG, at('spec') + 0.06, end('spec') + 0.2, 780, 385);
  d.pop(auG, at('audit') + 0.06, end('audit') + 0.2, 780, 385);
  d.pop(q12G, at('q1q2') + 0.06, end('q1q2') + 0.2, 780, 385);
  d.pop(q34G, at('q3q4') + 0.06, end('q3q4') + 0.2, 780, 385);
  d.pop(caG, at('candab') + 0.06, end('candab') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('spec') && t <= end('spec') + 0.3) {
      qSegs.forEach((sg, i) => op(sg, P(t, at('spec') + 0.25 + i * 0.35, 0.35, pop)));
    }
    if (t >= at('audit') && t <= end('audit') + 0.3) {
      passes.forEach((pg, i) => op(pg, P(t, at('audit') + 0.2 + i * 0.65, 0.35, pop)));
    }
    if (t >= at('q3q4') && t <= end('q3q4') + 0.3) {
      claimRows.forEach((rg, i) => op(rg, P(t, mid('q3q4', 0.35) + i * 0.5, 0.35, pop)));
    }
  };
});

/* Scene 3: 8.3 Qualitative Coding & Trustworthiness.
   Showpiece 1: Midnight AI Chatbot Quote — Western Etic Misread vs Latent Collectivist Face-Saving.
   Showpiece 2: Inductive/Deductive & Semantic/Latent 3-Tier Thematic Coding Funnel (1 a.m. streak quote).
   Showpiece 3: Lincoln & Guba's 4 Pillars of Trustworthiness (C-T-D-C) Crosswalk.
   Showpiece 4: Reflexivity Audit (Personal vs Epistemological — Teacher interviewing 8 students, P3 quote).
   Showpiece 5: Quantification Bias & Small-N Trap (Seoul Gamers 4 of 6 -> Reject BOTH halves!).
   Showpiece 6: Methodological Triangulation & PISA Cross-Cultural Measurement Invariance. */
scene('qualitative', S => {
  const { at, end, mid } = S;
  const d = ibpsyDirector(S);

  d.add('room', ibpsyRoom(d.bg));
  d.add('stage', ibpsyStageBg(d.bg));
  d.who('schema'); d.who('method'); d.who('dr_bose'); d.who('maya12'); d.who('synapse');

  // 1. Etic Misread vs Latent Cultural Meaning ('midnight')
  const mnG = G(d.fg);
  E('rect', { x: -360, y: -235, width: 720, height: 470, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: IBPSY.sky, 'stroke-width': 4 }, mnG);
  T(mnG, 0, -190, '8.3 QUALITATIVE ANALYSIS · ETIC MISREAD vs EMIC DEPTH', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Verbatim transcript box
  E('rect', { x: -328, y: -160, width: 656, height: 112, rx: 14, fill: 'rgba(15,23,42,0.94)', stroke: '#C084FC', 'stroke-width': 2.5 }, mnG);
  T(mnG, 0, -132, 'BICULTURAL YEAR 12 STUDENT · VERBATIM TRANSCRIPT EXCERPT', { size: 14, weight: 800, anchor: 'middle', fill: '#E9D5FF' });
  T(mnG, 0, -100, '"I ask the AI chatbot my physics questions at midnight instead of raising\nmy hand in class — I don\'t want to slow everyone down or look selfish."', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB, lh: 24 });

  // Left: Outsider Etic Misread
  const mnBad = G(mnG); tr(mnBad, -166, 60);
  E('rect', { x: -158, y: -88, width: 316, height: 176, rx: 16, fill: 'rgba(127,29,29,0.26)', stroke: '#FF6B6B', 'stroke-width': 3 }, mnBad);
  T(mnBad, 0, -54, '✗ IMPOSED ETIC CODING', { size: 16, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(mnBad, 0, -18, 'Western coder labels quote:\n"Midnight tech addiction /\nsocial anxiety"\nAdds cultural **Bias**!', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB, lh: 23 });

  // Right: Latent Emic Cultural Meaning
  const mnGood = G(mnG); tr(mnGood, 166, 60);
  E('rect', { x: -158, y: -88, width: 316, height: 176, rx: 16, fill: 'rgba(20,83,45,0.28)', stroke: '#56D69B', 'stroke-width': 3 }, mnGood);
  T(mnGood, 0, -54, '✓ LATENT EMIC MEANING', { size: 16, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(mnGood, 0, -18, 'Collectivist **group harmony**\nand **face-saving** norms!\nCaught via **reflexivity** &\n**member checking**!', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB, lh: 23 });

  T(mnG, 0, 194, 'Surface words mention midnight — **latent** analysis reveals **Perspective**!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', boldFill: '#FFE45C', font: FB });

  // 2. Thematic Analysis Axes + Animated 3-Tier Coding Funnel ('coding')
  const cdG = G(d.fg);
  E('rect', { x: -360, y: -235, width: 720, height: 470, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: IBPSY.accent, 'stroke-width': 4 }, cdG);
  T(cdG, 0, -190, 'THEMATIC ANALYSIS · AXES & INDUCTIVE CODING FUNNEL', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: Inductive vs Deductive + Semantic vs Latent cards
  E('rect', { x: -332, y: -158, width: 306, height: 166, rx: 14, fill: 'rgba(15,23,42,0.94)', stroke: '#38BDF8', 'stroke-width': 2.5 }, cdG);
  T(cdG, -179, -128, 'INDUCTIVE vs DEDUCTIVE', { size: 15.5, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(cdG, -179, -94, '**Inductive (Bottom-Up):**\nThemes emerge from words (**emic**)\n**Deductive (Top-Down):**\nApplies theory (e.g. SDT) —\nrisks **confirmation bias**!', { size: 13.8, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB, lh: 21 });

  E('rect', { x: -332, y: 24, width: 306, height: 166, rx: 14, fill: 'rgba(15,23,42,0.94)', stroke: '#2DD4BF', 'stroke-width': 2.5 }, cdG);
  T(cdG, -179, 54, 'SEMANTIC vs LATENT', { size: 15.5, weight: 800, anchor: 'middle', fill: '#5EEAD4' });
  T(cdG, -179, 88, '**Semantic (Surface):**\nExplicit literal statements\n("Check alerts every 10 min")\n**Latent (Interpretive):**\nHidden norms & power pressures!', { size: 13.8, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#56D69B', font: FB, lh: 21 });

  // Right: 3-Tier Animated Funnel (1 a.m. streak quote from guide.ts)
  const f1 = G(cdG); tr(f1, 162, -110);
  E('rect', { x: -168, y: -48, width: 336, height: 96, rx: 12, fill: 'rgba(15,23,42,0.94)', stroke: '#A78BFA', 'stroke-width': 2.5 }, f1);
  T(f1, 0, -22, '1. VERBATIM TRANSCRIPT', { size: 13.5, weight: 800, anchor: 'middle', fill: '#C084FC' });
  T(f1, 0, 4, '"I keep my streak alive even at 1 a.m.\nso my study group doesn\'t lose its rank."', { size: 13.2, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB, lh: 19 });

  const fa1 = arrow(cdG, 162, -62, 162, -32, { color: '#C084FC', width: 3.5, head: 10 });

  const f2 = G(cdG); tr(f2, 162, 14);
  E('rect', { x: -152, y: -44, width: 304, height: 88, rx: 12, fill: 'rgba(109,40,217,0.24)', stroke: '#C084FC', 'stroke-width': 2.5 }, f2);
  T(f2, 0, -18, '2. SEMANTIC INITIAL CODES', { size: 13.5, weight: 800, anchor: 'middle', fill: '#E9D5FF' });
  T(f2, 0, 8, '• Late-night streak maintenance\n• Fear of lowering group ranking', { size: 13.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB, lh: 20 });

  const fa2 = arrow(cdG, 162, 58, 162, 88, { color: '#2DD4BF', width: 3.5, head: 10 });

  const f3 = G(cdG); tr(f3, 162, 138);
  E('rect', { x: -136, y: -48, width: 272, height: 96, rx: 12, fill: 'rgba(13,148,136,0.26)', stroke: '#2DD4BF', 'stroke-width': 3 }, f3);
  T(f3, 0, -20, '3. LATENT THEME (SDT + CULTURE)', { size: 13, weight: 800, anchor: 'middle', fill: '#5EEAD4' });
  T(f3, 0, 6, '**Gamified guilt** & socially oriented\n**extrinsic obligation** > autonomy', { size: 13.2, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB, lh: 20 });

  // 3. Lincoln & Guba's 4 Pillars of Trustworthiness ('pillars')
  const plG = G(d.fg);
  E('rect', { x: -360, y: -235, width: 720, height: 470, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: IBPSY.gold, 'stroke-width': 4 }, plG);
  T(plG, 0, -190, "LINCOLN & GUBA'S 4 PILLARS · C–T–D–C", { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(plG, 0, -158, '"Can Teens Defend Claims?" — Qualitative rigour parallels quantitative validity', { size: 14.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  const pRows = [
    ['CREDIBILITY', '≈ Internal validity', '#56D69B', 'Member checking (respondent validation),\ntriangulation & negative-case analysis', -100],
    ['TRANSFERABILITY', '≈ External validity', '#38BDF8', 'Thick description (setting, culture, quotes)\n— NOT statistical generalization!', -12],
    ['DEPENDABILITY', '≈ Reliability', '#FACC15', 'Transparent audit trail (codebook, raw-to-\ntheme log) & inter-coder consistency', 76],
    ['CONFIRMABILITY', '≈ Objectivity', '#C084FC', 'Personal & epistemological reflexivity +\nreflexive journal grounded in data', 164],
  ].map(([name, par, col, tech, cy]) => {
    const rg = G(plG); tr(rg, 0, cy);
    E('rect', { x: -332, y: -36, width: 664, height: 74, rx: 12, fill: 'rgba(15,23,42,0.94)', stroke: col, 'stroke-width': 2.5 }, rg);
    E('rect', { x: -320, y: -26, width: 186, height: 54, rx: 8, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2 }, rg);
    T(rg, -227, -2, name, { size: 15, weight: 800, anchor: 'middle', fill: col });
    T(rg, -227, 18, par, { size: 12.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    T(rg, -118, -5, tech, { size: 13.8, weight: 700, fill: '#F8FAFC', font: FB, lh: 21 });
    return rg;
  });

  // 4. Reflexivity Audit: Personal vs Epistemological ('reflex')
  const rfG = G(d.fg);
  E('rect', { x: -360, y: -235, width: 720, height: 470, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: IBPSY.accent2, 'stroke-width': 4 }, rfG);
  T(rfG, 0, -190, 'REFLEXIVITY AUDIT · WORKED TRANSCRIPT (P3)', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Teacher -> Student quote banner
  E('rect', { x: -330, y: -162, width: 660, height: 118, rx: 14, fill: 'rgba(15,23,42,0.94)', stroke: '#FB923C', 'stroke-width': 2.5 }, rfG);
  T(rfG, 0, -138, 'A teacher interviews 8 of her own students on AI essay feedback:', { size: 13.8, weight: 800, anchor: 'middle', fill: '#FDBA74', font: FB });
  T(rfG, 0, -112, 'P3: "It definitely helps me fix grammar fast —\nI wouldn\'t ever rely on it for real ideas, of course."', { size: 14, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB, lh: 20 });
  T(rfG, 0, -60, '**Semantic:** fast grammar aid   |   **Latent:** defensive AI integrity anxiety!', { size: 13.8, weight: 700, anchor: 'middle', fill: '#E2E8F0', boldFill: '#FFE45C', font: FB });

  // Personal vs Epistemological split
  E('rect', { x: -330, y: -28, width: 320, height: 228, rx: 16, fill: 'rgba(15,23,42,0.94)', stroke: '#F06A8A', 'stroke-width': 3 }, rfG);
  T(rfG, -170, 4, 'PERSONAL REFLEXIVITY', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FDA4AF' });
  T(rfG, -170, 38, 'Researcher\'s **identity, status**\nand **power asymmetry**.\nGrading teacher triggers\n**social desirability bias** —\nfix: independent interviewer +\nreflexive journal!', { size: 14, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB, lh: 23 });

  E('rect', { x: 10, y: -28, width: 320, height: 228, rx: 16, fill: 'rgba(15,23,42,0.94)', stroke: '#38BDF8', 'stroke-width': 3 }, rfG);
  T(rfG, 170, 4, 'EPISTEMOLOGICAL REFLEXIVITY', { size: 16, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(rfG, 170, 38, 'How the **method itself**\nconstructed the answers.\nA **focus group** on social-media\ninsecurity sparks peer conformity\nversus private\n**anonymous diaries**!', { size: 14, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#56D69B', font: FB, lh: 23 });

  // 5. Quantification Bias & Small-N Trap ('quantbias')
  const qbG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: '#FF6B6B', 'stroke-width': 4 }, qbG);
  T(qbG, 0, -184, 'QUANTIFICATION BIAS & THE SMALL-N FALLACY', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: -326, y: -152, width: 652, height: 84, rx: 14, fill: 'rgba(127,29,29,0.28)', stroke: '#FF6B6B', 'stroke-width': 2.5 }, qbG);
  T(qbG, 0, -120, 'FLAWED COMMENTARY ON SEOUL GAMERS (4 OF 6 INTERVIEWEES):', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(qbG, 0, -90, '"4 of 6 burned out → **67% of global teens burn out** — yet **N = 6 makes it worthless!**"', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  const qbL = G(qbG); tr(qbL, -166, 22);
  E('rect', { x: -156, y: -74, width: 312, height: 148, rx: 14, fill: 'rgba(15,23,42,0.94)', stroke: '#FB923C', 'stroke-width': 3 }, qbL);
  T(qbL, 0, -40, '✗ HALF 1: QUANTIFICATION BIAS', { size: 15, weight: 800, anchor: 'middle', fill: '#FDBA74' });
  T(qbL, 0, -6, 'Never turn 4 of 6 purposive\ninterviewees into a "67%\nglobal teenager rate"!', { size: 14.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB, lh: 23 });

  const qbR = G(qbG); tr(qbR, 166, 22);
  E('rect', { x: -156, y: -74, width: 312, height: 148, rx: 14, fill: 'rgba(15,23,42,0.94)', stroke: '#C084FC', 'stroke-width': 3 }, qbR);
  T(qbR, 0, -40, '✗ HALF 2: WRONG STANDARD', { size: 15, weight: 800, anchor: 'middle', fill: '#E9D5FF' });
  T(qbR, 0, -6, 'Dismissing N = 6 as "worthless"\napplies quantitative stats to\nqualitative emic inquiry!', { size: 14.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB, lh: 23 });

  E('rect', { x: -326, y: 116, width: 652, height: 84, rx: 14, fill: 'rgba(20,83,45,0.28)', stroke: '#56D69B', 'stroke-width': 2.5 }, qbG);
  T(qbG, 0, 148, '✓ BALANCED PAPER 3 VERDICT:', { size: 15, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(qbG, 0, 178, 'Qualitative samples target **information richness**, **thematic saturation** &\n**transferability via thick description** (Seoul gaming-café & guild norms)!', { size: 14, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB, lh: 20 });

  // 6. Methodological Triangulation & PISA Invariance ('triang')
  const trG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: IBPSY.accent2, 'stroke-width': 4 }, trG);
  T(trG, 0, -184, 'METHODOLOGICAL TRIANGULATION & INVARIANCE', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: -326, y: -146, width: 280, height: 158, rx: 16, fill: 'rgba(15,23,42,0.94)', stroke: '#38BDF8', 'stroke-width': 3 }, trG);
  T(trG, -186, -112, 'QUANTITATIVE SOURCE', { size: 16, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(trG, -186, -74, '• Huge SD in table\n• 80% report "high\n  enjoyment" (M = 4.3/5)', { size: 14.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB, lh: 24 });

  const tBridge = arrow(trG, -42, -68, 42, -68, { color: '#FFE45C', width: 5, head: 13 });
  T(trG, 0, -90, 'TRIANGULATE', { size: 12.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: 46, y: -146, width: 280, height: 158, rx: 16, fill: 'rgba(15,23,42,0.94)', stroke: '#F06A8A', 'stroke-width': 3 }, trG);
  T(trG, 186, -112, 'QUALITATIVE QUOTES', { size: 16, weight: 800, anchor: 'middle', fill: '#FDA4AF' });
  T(trG, 186, -74, '• Explains WHY SD is huge!\n• Reveals deep privacy &\n  surveillance anxiety!', { size: 14.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB, lh: 24 });

  E('rect', { x: -326, y: 36, width: 652, height: 164, rx: 16, fill: 'rgba(192,132,252,0.16)', stroke: '#C084FC', 'stroke-width': 2.5 }, trG);
  T(trG, 0, 72, 'REAL-WORLD ANCHOR · PISA MEASUREMENT INVARIANCE', { size: 16, weight: 800, anchor: 'middle', fill: '#E9D5FF' });
  T(trG, 0, 108, 'Identical Likert items on "intrinsic enjoyment" carry **different meanings**\nacross collectivist vs individualist school systems — proving why Paper 3\naudits **imposed-etic Measurement bias** by triangulating numbers + voices!', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB, lh: 24 });

  d.shot(0, { set: 'stage', cast: { schema: { x: 205, y: 465, s: 0.96, mood: 'annoyed' } } })
    .shot(at('coding') - 0.05, { set: 'stage', cast: { method: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('pillars') - 0.05, { set: 'room', cast: { dr_bose: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('reflex') - 0.05, { set: 'room', cast: { maya12: { x: 205, y: 495, s: 0.95, mood: 'shock' } } })
    .shot(at('quantbias') - 0.05, { conf: 'method', cast: { method: { x: 235, y: 445, s: 1.0, mood: 'annoyed' } } })
    .shot(at('triang') - 0.05, { set: 'stage', cast: { synapse: { x: 205, y: 465, s: 0.96, mood: 'happy' } } });

  d.pop(mnG, at('midnight') + 0.06, end('midnight') + 0.2, 780, 385);
  d.pop(cdG, at('coding') + 0.06, end('coding') + 0.2, 780, 385);
  d.pop(plG, at('pillars') + 0.06, end('pillars') + 0.2, 780, 385);
  d.pop(rfG, at('reflex') + 0.06, end('reflex') + 0.2, 780, 385);
  d.pop(qbG, at('quantbias') + 0.06, end('quantbias') + 0.2, 780, 385);
  d.pop(trG, at('triang') + 0.06, end('triang') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('midnight') && t <= end('midnight') + 0.3) {
      op(mnBad, P(t, mid('midnight', 0.35), 0.35, pop));
      op(mnGood, P(t, mid('midnight', 0.62), 0.35, pop));
    }
    if (t >= at('coding') && t <= end('coding') + 0.3) {
      op(f1, P(t, at('coding') + 0.2, 0.35, pop));
      fa1.set(P(t, mid('coding', 0.42), 0.4, easeOut));
      op(f2, P(t, mid('coding', 0.48), 0.35, pop));
      fa2.set(P(t, mid('coding', 0.68), 0.4, easeOut));
      op(f3, P(t, mid('coding', 0.74), 0.35, pop));
    }
    if (t >= at('pillars') && t <= end('pillars') + 0.3) {
      pRows.forEach((rg, i) => op(rg, P(t, at('pillars') + 0.15 + i * 1.1, 0.4, pop)));
    }
    if (t >= at('quantbias') && t <= end('quantbias') + 0.3) {
      op(qbL, P(t, mid('quantbias', 0.35), 0.35, pop));
      op(qbR, P(t, mid('quantbias', 0.56), 0.35, pop));
    }
    if (t >= at('triang') && t <= end('triang') + 0.3) {
      tBridge.set(P(t, at('triang') + 0.3, 0.7, easeOut));
    }
  };
});

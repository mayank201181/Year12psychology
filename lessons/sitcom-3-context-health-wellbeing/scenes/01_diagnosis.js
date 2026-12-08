/* Scene 1: 3.1 Diagnosis, Reliability & Validity.
   Covers: No objective biomarker (17yo student -> MDD / GAD / neurasthenia), DSM-5-TR vs ICD-11,
   Showpiece 1: Animated Diagnostic Reliability vs Validity 2x2 Target Matrix + HL Cohen's kappa,
   Worked 52/80 = 65% concordance + MDD/GAD symptom overlap & comorbidity (>50%),
   Showpiece 2: Animated Rosenhan (1973) Sticky-Label Confirmation-Bias Lens + DSM-II & Cahalan (2019),
   and HL Culture Bridge: Kleinman (1977/1982) 87% category fallacy, emic vs etic, CFI & Cultural Concepts. */
scene('diagnosis', S => {
  const { at, end, mid } = S;
  const d = ibpsyDirector(S);

  d.add('room', ibpsyRoom(d.bg));
  d.add('stage', ibpsyStageBg(d.bg));
  d.who('dr_bose'); d.who('schema'); d.who('method'); d.who('maya12');

  // 1. No Objective Biomarker ('nobio')
  const bioG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: IBPSY.accent, 'stroke-width': 4 }, bioG);
  T(bioG, 0, -180, 'SAME 17-YEAR-OLD · THREE DIFFERENT LABELS', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Student symptoms card on left
  E('rect', { x: -328, y: -130, width: 236, height: 215, rx: 16, fill: 'rgba(56,189,248,0.14)', stroke: '#38BDF8', 'stroke-width': 3 }, bioG);
  T(bioG, -210, -96, 'REPORTED SYMPTOMS', { size: 16, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(bioG, -210, -56, '• Chronic fatigue\n• Stomach aches\n• Disrupted sleep\n• Social withdrawal', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB, lh: 30 });

  const bA1 = arrow(bioG, -88, -68, 22, -102, { color: '#C084FC', width: 3.5, head: 11 });
  const bA2 = arrow(bioG, -88, -22, 22, -22, { color: '#FB923C', width: 3.5, head: 11 });
  const bA3 = arrow(bioG, -88, 24, 22, 58, { color: '#2DD4BF', width: 3.5, head: 11 });

  const lbls = [
    ['Clinician A', 'Major Depressive Disorder (MDD)', '#C084FC', -102],
    ['Clinician B', 'Generalized Anxiety (GAD)', '#FB923C', -22],
    ['East Asian MD', 'Neurasthenia (shenjing shuairuo)', '#2DD4BF', 58],
  ].map(([who, dx, col, cy]) => {
    const g = G(bioG); tr(g, 180, cy);
    E('rect', { x: -152, y: -32, width: 304, height: 64, rx: 12, fill: 'rgba(15,23,42,0.92)', stroke: col, 'stroke-width': 2.8 }, g);
    T(g, 0, -6, who, { size: 14.5, weight: 800, anchor: 'middle', fill: col });
    T(g, 0, 18, dx, { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
    return g;
  });

  E('rect', { x: -328, y: 116, width: 656, height: 82, rx: 14, fill: 'rgba(239,68,68,0.16)', stroke: '#EF4444', 'stroke-width': 2.5 }, bioG);
  T(bioG, 0, 148, 'Unlike a broken wrist on an X-ray:', { size: 17, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(bioG, 0, 178, 'Psychological disorders have **NO single objective biomarker**!', { size: 18, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  // 2. DSM-5-TR vs ICD-11 ('manuals')
  const manG = ibpsyCompare(d.fg,
    { title: 'DSM-5-TR (2022 · APA)', col: '#C084FC',
      body: '• **Mental disorders only**\n• Widely used in North America & research\n• Adds **Cultural Formulation Interview (CFI)** & Cultural Concepts of Distress' },
    { title: 'ICD-11 (2022 · WHO)', col: '#2DD4BF',
      body: '• **All physical & mental health** worldwide\n• Designed for global cross-cultural utility\n• Adds **dimensional severity specifiers** & **Gaming Disorder**' },
    { w: 720 });

  // 3. Showpiece 1: Animated Diagnostic Reliability vs Validity 2x2 Target Matrix ('relval')
  const rvG = G(d.fg);
  E('rect', { x: -360, y: -235, width: 720, height: 470, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: IBPSY.sky, 'stroke-width': 4 }, rvG);
  T(rvG, 0, -194, 'DIAGNOSTIC RELIABILITY vs VALIDITY  (MEASUREMENT)', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const qDefs = [
    [-174, -84, 'Low R · Low V', 'Clinicians disagree &\nmiss true distress', '#FB923C', [[-28, -22], [24, -14], [-20, 26], [20, 22], [6, -28]], false],
    [174, -84, 'High R · Low V', 'Consistent agreement\non a BIASED label!', '#F5B731', [[-24, -22], [-16, -26], [-26, -14], [-18, -17], [-12, -21]], false],
    [-174, 72, 'Low R · High V', 'LOGICALLY\nIMPOSSIBLE!', '#94A3B8', [], true],
    [174, 72, 'High R · High V', 'Consistent agreement\n& true prognosis!', '#56D69B', [[-3, -2], [3, 2], [-2, 4], [4, -3], [0, 0]], false],
  ];
  const rvDots = [];
  qDefs.forEach(([cx, cy, title, sub, col, pts, crossed]) => {
    const q = G(rvG); tr(q, cx, cy);
    E('rect', { x: -164, y: -70, width: 328, height: 140, rx: 14, fill: 'rgba(15,23,42,0.92)', stroke: col, 'stroke-width': 2.5, 'stroke-dasharray': crossed ? '7 5' : null }, q);
    // Bullseye target on left side of quadrant
    const tx = -102, ty = 0;
    E('circle', { cx: tx, cy: ty, r: 44, fill: 'rgba(255,255,255,0.06)', stroke: '#64748B', 'stroke-width': 1.8 }, q);
    E('circle', { cx: tx, cy: ty, r: 28, fill: 'none', stroke: '#64748B', 'stroke-width': 1.6 }, q);
    E('circle', { cx: tx, cy: ty, r: 12, fill: col, opacity: 0.35, stroke: col, 'stroke-width': 2 }, q);
    if (crossed) {
      E('line', { x1: tx - 30, y1: ty - 30, x2: tx + 30, y2: ty + 30, stroke: '#EF4444', 'stroke-width': 4 }, q);
      E('line', { x1: tx + 30, y1: ty - 30, x2: tx - 30, y2: ty + 30, stroke: '#EF4444', 'stroke-width': 4 }, q);
    } else {
      pts.forEach(([dx, dy]) => {
        const dt = E('circle', { cx: tx + dx, cy: ty + dy, r: 5, fill: col, stroke: '#0F172A', 'stroke-width': 1.5 }, q);
        rvDots.push(dt);
      });
    }
    T(q, -42, -26, title, { size: 17.5, weight: 800, fill: col });
    T(q, -42, 4, sub, { size: 15, weight: 700, fill: '#F8FAFC', font: FB, lh: 22 });
  });

  // Bottom HL Cohen's kappa + Golden Rule bar
  E('rect', { x: -338, y: 156, width: 676, height: 64, rx: 12, fill: 'rgba(15,23,42,0.95)', stroke: '#38BDF8', 'stroke-width': 2.5 }, rvG);
  T(rvG, 0, 182, '**HL Cohen\'s κ** (chance-adjusted, ≥ 0.60 substantial): DSM-5 **MDD κ = 0.28** vs **PTSD κ = 0.67**', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(rvG, 0, 206, 'Rule: **Reliability is NECESSARY, never SUFFICIENT, for validity!**', { size: 15.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', boldFill: '#56D69B', font: FB });

  // 4. Worked Audit Math + Comorbidity & Symptom Overlap ('overlap')
  const ovG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: IBPSY.gold, 'stroke-width': 4 }, ovG);
  T(ovG, 0, -182, 'WORKED AUDIT · CONCORDANCE, OVERLAP & COMORBIDITY', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Top formula box
  E('rect', { x: -326, y: -152, width: 652, height: 84, rx: 14, fill: 'rgba(245,183,49,0.14)', stroke: '#F5B731', 'stroke-width': 2.5 }, ovG);
  T(ovG, 0, -118, '2 psychiatrists assess **80** youths · agree on **52**, split on **28** (MDD vs GAD)', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(ovG, 0, -86, 'Concordance = **(52 ÷ 80) × 100 = 65%**   (chance-corrected κ is lower!)', { size: 18, weight: 800, anchor: 'middle', fill: '#5EEAD4', boldFill: '#FFE45C', font: FB });

  // Animated Venn diagram for Symptom Overlap & Comorbidity
  const vL = E('circle', { cx: -95, cy: 52, r: 104, fill: 'rgba(192,132,252,0.22)', stroke: '#C084FC', 'stroke-width': 3.5 }, ovG);
  const vR = E('circle', { cx: 95, cy: 52, r: 104, fill: 'rgba(45,212,191,0.22)', stroke: '#2DD4BF', 'stroke-width': 3.5 }, ovG);
  T(ovG, -108, 26, 'MDD', { size: 21, weight: 800, anchor: 'middle', fill: '#E9D5FF' });
  T(ovG, -108, 54, 'Low mood\nAnhedonia', { size: 14, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB, lh: 20 });
  T(ovG, 108, 26, 'GAD', { size: 21, weight: 800, anchor: 'middle', fill: '#99F6E4' });
  T(ovG, 108, 54, 'Excessive\nworry', { size: 14, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB, lh: 20 });
  T(ovG, 0, 20, 'SHARED', { size: 13.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(ovG, 0, 44, 'Insomnia\nFatigue\nPoor focus', { size: 13, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB, lh: 19 });

  T(ovG, 0, 194, '**Comorbidity:** >**50%** of MDD patients also meet anxiety criteria!', { size: 18, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FCA5A5', font: FB });

  // 5. Showpiece 2: Animated Rosenhan (1973) Sticky-Label Confirmation-Bias Lens ('rosenhan')
  const rosG = G(d.fg);
  E('rect', { x: -360, y: -230, width: 720, height: 460, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: '#F06A8A', 'stroke-width': 4 }, rosG);
  T(rosG, 0, -186, 'ROSENHAN (1973) · "ON BEING SANE IN INSANE PLACES"', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Top stats strip
  const rStats = [
    ['8', 'Pseudopatients', -255],
    ['12', 'US Hospitals', -85],
    ['19 days', 'Mean stay (7–52)', 85],
    ['41 / 193', 'Suspected (0 sent!)', 255],
  ];
  const rStatBoxes = rStats.map(([num, lbl, cx]) => {
    const g = G(rosG); tr(g, cx, -120);
    E('rect', { x: -78, y: -36, width: 156, height: 72, rx: 12, fill: 'rgba(240,106,138,0.16)', stroke: '#F06A8A', 'stroke-width': 2.2 }, g);
    T(g, 0, -4, num, { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    T(g, 0, 22, lbl, { size: 13.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
    return g;
  });

  // Animated Confirmation Bias Filter diagram
  E('rect', { x: -332, y: -48, width: 196, height: 112, rx: 14, fill: 'rgba(56,189,248,0.14)', stroke: '#38BDF8', 'stroke-width': 2.5 }, rosG);
  T(rosG, -234, -14, 'ACTUAL BEHAVIOUR', { size: 14, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(rosG, -234, 14, '1 fake voice ("empty,\nhollow, thud") then\nnormal note-taking', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB, lh: 20 });

  const fArr1 = arrow(rosG, -130, 8, -76, 8, { color: '#FFE45C', width: 4, head: 11 });

  const lensBox = G(rosG); tr(lensBox, 0, 8);
  const lensRect = E('rect', { x: -72, y: -56, width: 144, height: 112, rx: 16, fill: 'rgba(239,68,68,0.22)', stroke: '#EF4444', 'stroke-width': 3.5 }, lensBox);
  T(lensBox, 0, -18, 'STICKY', { size: 16, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(lensBox, 0, 6, 'SCHEMA', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(lensBox, 0, 30, 'Confirmation\nBias Filter', { size: 13.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB, lh: 17 });

  const fArr2 = arrow(rosG, 76, 8, 130, 8, { color: '#EF4444', width: 4, head: 11 });

  E('rect', { x: 136, y: -48, width: 196, height: 112, rx: 14, fill: 'rgba(239,68,68,0.14)', stroke: '#EF4444', 'stroke-width': 2.5 }, rosG);
  T(rosG, 234, -14, 'CHARTED LABEL', { size: 14, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(rosG, 234, 14, '"Writing behaviour"\nDischarged: "schizo-\nphrenia in remission"', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB, lh: 20 });

  T(rosG, 0, 102, '7 admitted with schizophrenia · 1 with manic-depressive psychosis', { size: 16, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(rosG, 0, 136, 'Once applied, a label reframes **normal actions** as symptoms!', { size: 17.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(rosG, 0, 172, 'Follow-up challenge: staff suspected **41 / 193** genuine patients when **0** fakes came!', { size: 16, weight: 700, anchor: 'middle', fill: '#FCA5A5', boldFill: '#FFE45C', font: FB });

  // 6. Balanced Critique of Rosenhan ('rosecrit')
  const critG = ibpsyCompare(d.fg,
    { title: 'LIMITS & CRITIQUES', col: '#F5B731',
      body: '• Used outdated **DSM-II** (low temporal validity vs DSM-5-TR / ICD-11)\n• Relied on **deception** (ethical tension)\n• **Cahalan (2019)** uncovered discrepancies in Rosenhan\'s records' },
    { title: 'ENDURING MODERN HARMS', col: '#F06A8A',
      body: '• **Diagnostic overshadowing:** blaming physical pain on psychiatric labels\n• **Self-stigma** & reduced help-seeking\n• Structured interviews + CFI still essential!' },
    { w: 720 });

  // 7. HL Culture Bridge: Emic vs Etic & Kleinman (1977/1982) ('culture')
  const culG = G(d.fg);
  E('rect', { x: -360, y: -230, width: 720, height: 460, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: '#2DD4BF', 'stroke-width': 4 }, culG);
  T(culG, 0, -186, 'HL CULTURE BRIDGE · PERSPECTIVE & CATEGORY FALLACY', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: Etic risk + Kleinman 87% meter
  E('rect', { x: -336, y: -152, width: 326, height: 344, rx: 16, fill: 'rgba(239,68,68,0.12)', stroke: '#F06A8A', 'stroke-width': 2.8 }, culG);
  T(culG, -173, -118, 'ETIC (OUTSIDER) RISK', { size: 18, weight: 800, anchor: 'middle', fill: '#F06A8A' });
  T(culG, -173, -84, '**Category Fallacy (Kleinman, 1977):**\nImposing a Western checklist where\nit lacks local cultural validity!', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB, lh: 22 });
  const mKl = meter(culG, { w: 276, h: 28, color: '#F06A8A', track: '#1E293B', label: 'Kleinman (1982): 87% met DSM MDD', labelSize: 14.5, labelFill: '#FBCFE8' });
  tr(mKl, -311, 24);
  T(culG, -173, 94, 'Chinese **shenjing shuairuo** patients\nfelt **somatic** fatigue, dizziness & pain\n— NOT Western cognitive guilt!', { size: 15, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#5EEAD4', font: FB, lh: 22 });

  // Right: Emic solution + DSM-5-TR CFI
  E('rect', { x: 10, y: -152, width: 326, height: 344, rx: 16, fill: 'rgba(45,212,191,0.12)', stroke: '#2DD4BF', 'stroke-width': 2.8 }, culG);
  T(culG, 173, -118, 'EMIC (INSIDER) SOLUTION', { size: 18, weight: 800, anchor: 'middle', fill: '#2DD4BF' });
  T(culG, 173, -78, 'DSM-5-TR **Cultural Concepts**:', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(culG, 173, -44, '• **Ataque de nervios** (Latin America)\n• **Khyâl cap** (Cambodian refugees)\n• **Hikikomori** (acute withdrawal)', { size: 15, weight: 700, anchor: 'middle', fill: '#E2E8F0', boldFill: '#99F6E4', font: FB, lh: 26 });
  E('rect', { x: 34, y: 66, width: 278, height: 96, rx: 12, fill: 'rgba(20,184,166,0.2)', stroke: '#5EEAD4', 'stroke-width': 2 }, culG);
  T(culG, 173, 100, 'Cultural Formulation Interview', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(culG, 173, 128, 'Protects **validity** & culturally\nsafe care (**Perspective**)!', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB, lh: 20 });

  d.shot(0, { set: 'room', cast: { dr_bose: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('manuals') - 0.05, { set: 'stage', cast: { schema: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('relval') - 0.05, { set: 'stage', cast: { method: { x: 205, y: 465, s: 0.96, mood: 'smug' } } })
    .shot(at('overlap') - 0.05, { set: 'room', cast: { maya12: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('rosenhan') - 0.05, { set: 'stage', cast: { dr_bose: { x: 205, y: 490, s: 0.95, mood: 'deadpan' } } })
    .shot(at('rosecrit') - 0.05, { conf: 'method', cast: { method: { x: 235, y: 445, s: 1.0, mood: 'annoyed' } } })
    .shot(at('culture') - 0.05, { conf: 'schema', cast: { schema: { x: 235, y: 445, s: 1.0, mood: 'happy' } } });

  d.pop(bioG, at('nobio') + 0.06, end('nobio') + 0.2, 780, 385);
  d.pop(manG, at('manuals') + 0.06, end('manuals') + 0.2, 780, 385);
  d.pop(rvG, at('relval') + 0.06, end('relval') + 0.2, 780, 385);
  d.pop(ovG, at('overlap') + 0.06, end('overlap') + 0.2, 780, 385);
  d.pop(rosG, at('rosenhan') + 0.06, end('rosenhan') + 0.2, 780, 385);
  d.pop(critG, at('rosecrit') + 0.06, end('rosecrit') + 0.2, 780, 385);
  d.pop(culG, at('culture') + 0.06, end('culture') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('nobio') && t <= end('nobio') + 0.3) {
      bA1.set(P(t, at('nobio') + 0.4, 0.45, easeOut));
      bA2.set(P(t, at('nobio') + 0.8, 0.45, easeOut));
      bA3.set(P(t, at('nobio') + 1.2, 0.45, easeOut));
      lbls.forEach((g, i) => op(g, P(t, at('nobio') + 0.55 + i * 0.42, 0.35, pop)));
    }
    if (t >= at('relval') && t <= end('relval') + 0.3) {
      rvDots.forEach((dt, i) => op(dt, P(t, at('relval') + 0.2 + i * 0.08, 0.28, pop)));
    }
    if (t >= at('overlap') && t <= end('overlap') + 0.3) {
      const pV = P(t, mid('overlap', 0.3), 0.7, easeOut);
      attr(vL, 'cx', lerp(-148, -62, pV));
      attr(vR, 'cx', lerp(148, 62, pV));
    }
    if (t >= at('rosenhan') && t <= end('rosenhan') + 0.3) {
      rStatBoxes.forEach((g, i) => op(g, P(t, at('rosenhan') + 0.18 + i * 0.35, 0.35, pop)));
      fArr1.set(P(t, mid('rosenhan', 0.35), 0.45, easeOut));
      fArr2.set(P(t, mid('rosenhan', 0.52), 0.45, easeOut));
      attr(lensRect, 'stroke-width', 3 + 2.2 * wave(t, 1.0));
    }
    if (t >= at('culture') && t <= end('culture') + 0.3) {
      mKl.set(0.87 * P(t, mid('culture', 0.25), 0.9, easeOut));
    }
  };
});

/* Scene 5: 3.5 Stress Pathways, Immunity & Coping.
   Covers: Acute near-miss vs Chronic caregiving allostatic load,
   Showpiece: Animated Dual SAM vs HPA-Axis Cortisol Stress Cascade (Hypothalamus -> SAM Adrenal Medulla
   Adrenaline vs HPA CRH -> Pituitary ACTH -> Adrenal Cortex Cortisol -> broken feedback / Sapolsky),
   Kiecolt-Glaser et al. (1984) 75 med students NK cells + loneliness,
   Kiecolt-Glaser et al. (1995) 13 caregivers 48.7 vs 39.3 days (+23.9% ~24% longer) + Causality check,
   Taylor et al. (2000) androcentric bias & tend-and-befriend (oxytocin),
   and Lazarus & Folkman (1984) Transactional Model (Primary/Secondary appraisal, Problem vs Emotion coping). */
scene('stress', S => {
  const { at, end, mid } = S;
  const d = ibpsyDirector(S);

  d.add('room', ibpsyRoom(d.bg));
  d.add('stage', ibpsyStageBg(d.bg));
  d.who('dr_bose'); d.who('synapse'); d.who('method'); d.who('maya12'); d.who('schema');

  // 1. Acute vs Chronic Allostatic Load ('acute')
  const acG = ibpsyCompare(d.fg,
    { title: 'ACUTE STRESS (90 SECONDS)', col: '#56D69B',
      body: '• Road near-miss → heart pounds instantly\n• **Adaptive survival response**\n• **Parasympathetic NS** restores calm within minutes!' },
    { title: 'CHRONIC STRESS (2 YEARS)', col: '#EF4444',
      body: '• Prolonged caregiving with no recovery\n• Toxic **allostatic load** (physiological wear-and-tear)\n• Frequent colds & delayed wound healing!' },
    { w: 720 });

  // 2. Showpiece: Animated Dual SAM vs HPA-Axis Cortisol Stress Cascade ('dual')
  const dualG = G(d.fg);
  E('rect', { x: -360, y: -235, width: 720, height: 470, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: '#C084FC', 'stroke-width': 4 }, dualG);
  T(dualG, 0, -196, 'DUAL PHYSIOLOGICAL STRESS PATHWAYS  (SAM vs HPA)', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Top Hypothalamus hub
  E('rect', { x: -136, y: -172, width: 272, height: 42, rx: 12, fill: '#4C1D95', stroke: '#FFE45C', 'stroke-width': 2.5 }, dualG);
  T(dualG, 0, -144, 'STRESSOR → HYPOTHALAMUS', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  // Branch arrows
  arrow(dualG, -80, -128, -168, -94, { color: '#FB923C', width: 3.5, head: 10 });
  arrow(dualG, 80, -128, 168, -94, { color: '#C084FC', width: 3.5, head: 10 });

  // Left: FAST SAM Pathway (Adrenal Medulla -> Adrenaline)
  E('rect', { x: -334, y: -92, width: 312, height: 64, rx: 12, fill: 'rgba(249,115,22,0.18)', stroke: '#FB923C', 'stroke-width': 2.5 }, dualG);
  T(dualG, -178, -64, 'FAST · SAM PATHWAY (Neural)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FDBA74' });
  T(dualG, -178, -40, 'Sympathetic Nervous System (seconds)', { size: 14, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  arrow(dualG, -178, -26, -178, 8, { color: '#FB923C', width: 3.5, head: 10 });

  E('rect', { x: -334, y: 12, width: 312, height: 66, rx: 12, fill: 'rgba(15,23,42,0.94)', stroke: '#FB923C', 'stroke-width': 2.8 }, dualG);
  T(dualG, -178, 40, 'ADRENAL MEDULLA', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(dualG, -178, 64, 'Releases **Adrenaline** & Noradrenaline', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FDBA74', font: FB });

  arrow(dualG, -178, 80, -178, 114, { color: '#FB923C', width: 3.5, head: 10 });

  E('rect', { x: -334, y: 118, width: 312, height: 84, rx: 12, fill: 'rgba(86,214,155,0.14)', stroke: '#56D69B', 'stroke-width': 2.5 }, dualG);
  T(dualG, -178, 146, 'ACUTE FIGHT-OR-FLIGHT', { size: 15.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(dualG, -178, 172, '↑ HR/BP · ↑ Glucose · Short-term survival\nParasympathetic NS restores homeostasis', { size: 13.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB, lh: 19 });

  // Animated fast orange pulse dot travelling down SAM
  const samPulse = E('circle', { cx: -178, cy: -120, r: 8, fill: '#FFE45C', stroke: '#EA580C', 'stroke-width': 2.5 }, dualG);

  // Right: SLOW HPA Axis (CRH -> Pituitary ACTH -> Adrenal Cortex -> Cortisol)
  E('rect', { x: 22, y: -92, width: 312, height: 64, rx: 12, fill: 'rgba(192,132,252,0.18)', stroke: '#C084FC', 'stroke-width': 2.5 }, dualG);
  T(dualG, 178, -64, 'SLOW · HPA AXIS (Hormonal)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#E9D5FF' });
  T(dualG, 178, -40, '**CRH** → Anterior Pituitary (**ACTH**)', { size: 14, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  arrow(dualG, 178, -26, 178, 8, { color: '#C084FC', width: 3.5, head: 10 });

  E('rect', { x: 22, y: 12, width: 312, height: 66, rx: 12, fill: 'rgba(15,23,42,0.94)', stroke: '#C084FC', 'stroke-width': 2.8 }, dualG);
  T(dualG, 178, 40, 'ADRENAL CORTEX', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(dualG, 178, 64, 'Releases **Cortisol** (sustained stress)', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#E9D5FF', font: FB });

  arrow(dualG, 178, 80, 178, 114, { color: '#EF4444', width: 3.5, head: 10 });

  const hpaWarn = E('rect', { x: 22, y: 118, width: 312, height: 84, rx: 12, fill: 'rgba(239,68,68,0.16)', stroke: '#EF4444', 'stroke-width': 2.8 }, dualG);
  T(dualG, 178, 146, 'CHRONIC CORTISOL DAMAGE', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(dualG, 178, 172, 'Negative-feedback shutoff desensitises →\n↓ Immunity & hippocampal atrophy (Sapolsky)', { size: 13.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB, lh: 19 });

  // Animated slow purple cortisol droplet travelling down HPA
  const hpaPulse = E('circle', { cx: 178, cy: -120, r: 8, fill: '#E9D5FF', stroke: '#9333EA', 'stroke-width': 2.5 }, dualG);

  // 3. Kiecolt-Glaser et al. (1984) NK Cells & Loneliness ('pni1')
  const nkG = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: '#38BDF8', 'stroke-width': 4 }, nkG);
  T(nkG, 0, -178, 'PSYCHONEUROIMMUNOLOGY · KIECOLT-GLASER et al. (1984)', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(nkG, 0, -146, 'Blood samples from 75 medical students · 1 month pre-exams vs Final Exams', { size: 15.5, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });

  const mBase = meter(nkG, { w: 540, h: 32, color: '#56D69B', track: '#1E293B', label: '1 Month Pre-Exam Baseline: Strong NK-cell immunity', labelSize: 16.5, labelFill: '#86EFAC' });
  tr(mBase, -270, -86);
  const mExam = meter(nkG, { w: 540, h: 32, color: '#F5B731', track: '#1E293B', label: 'During Final Exams: Significant drop in NK-cell activity', labelSize: 16.5, labelFill: '#FDE68A' });
  tr(mExam, -270, -4);
  const mLone = meter(nkG, { w: 540, h: 32, color: '#EF4444', track: '#1E293B', label: 'Final Exams + High Loneliness: SHARPEST NK-cell plunge!', labelSize: 16.5, labelFill: '#FCA5A5' });
  tr(mLone, -270, 78);

  T(nkG, 0, 174, 'Exam stress + social isolation = **Biological × Sociocultural** interaction!', { size: 17.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  // 4. Kiecolt-Glaser et al. (1995) Wound Healing Worked Math ('pni2')
  const wdG = G(d.fg);
  E('rect', { x: -360, y: -230, width: 720, height: 460, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: '#F06A8A', 'stroke-width': 4 }, wdG);
  T(wdG, 0, -186, 'WORKED MATH · KIECOLT-GLASER et al. (1995) WOUND HEALING', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(wdG, 0, -154, '3.5 mm standardized skin punch biopsy · 13 Alzheimer\'s caregivers vs 13 controls', { size: 15, weight: 700, anchor: 'middle', fill: '#FBCFE8', font: FB });

  const mCare = meter(wdG, { w: 550, h: 30, color: '#EF4444', track: '#1E293B', label: 'Alzheimer\'s Caregivers (chronic HPA cortisol): 48.7 days', labelSize: 16, labelFill: '#FCA5A5' });
  tr(mCare, -275, -96);
  const mCtrl = meter(wdG, { w: 550, h: 30, color: '#56D69B', track: '#1E293B', label: 'Matched Non-Caregiving Controls: 39.3 days', labelSize: 16, labelFill: '#86EFAC' });
  tr(mCtrl, -275, -18);

  E('rect', { x: -332, y: 42, width: 664, height: 74, rx: 14, fill: 'rgba(245,183,49,0.16)', stroke: '#F5B731', 'stroke-width': 2.5 }, wdG);
  T(wdG, 0, 72, 'Difference = **48.7 − 39.3 = 9.4 days** · **(9.4 ÷ 39.3) × 100 ≈ 23.9% (~24% longer)**', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(wdG, 0, 100, 'Lower **IL-1β** pro-inflammatory cytokines slowed early tissue repair!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#5EEAD4', boldFill: '#FFE45C', font: FB });

  E('rect', { x: -332, y: 132, width: 664, height: 74, rx: 14, fill: 'rgba(56,189,248,0.14)', stroke: '#38BDF8', 'stroke-width': 2.2 }, wdG);
  T(wdG, 0, 162, '**Causality Critique (Quasi-Experimental):** Cannot randomly assign caregiving —', { size: 15.5, weight: 800, anchor: 'middle', fill: '#BAE6FD', boldFill: '#FFE45C', font: FB });
  T(wdG, 0, 190, 'confounders like **sleep deprivation** or **poor diet** may mediate alongside cortisol!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FCA5A5', font: FB });

  // 5. Taylor et al. (2000) Tend-and-Befriend ('taylor')
  const tayG = ibpsyCompare(d.fg,
    { title: 'ANDROCENTRIC BIAS (CLASSIC)', col: '#FB923C',
      body: '• Traditional **fight-or-flight** studies relied overwhelmingly on **male** animal & human samples\n• Generalized a male-skewed pattern as universal!' },
    { title: 'TEND-AND-BEFRIEND (TAYLOR, 2000)', col: '#2DD4BF',
      body: '• Complementary evolutionary response prominent in females\n• Modulated by **oxytocin** & social affiliation\n• Protecting offspring (**tend**) & seeking group support (**befriend**)!' },
    { w: 720 });

  // 6. Lazarus & Folkman (1984) Transactional Model ('lazarus')
  const lazG = G(d.fg);
  E('rect', { x: -360, y: -232, width: 720, height: 464, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: IBPSY.sky, 'stroke-width': 4 }, lazG);
  T(lazG, 0, -188, 'LAZARUS & FOLKMAN (1984) · TRANSACTIONAL MODEL', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const lz1 = G(lazG); tr(lz1, 0, -124);
  E('rect', { x: -290, y: -32, width: 580, height: 64, rx: 14, fill: 'rgba(56,189,248,0.16)', stroke: '#38BDF8', 'stroke-width': 2.5 }, lz1);
  T(lz1, 0, -4, '1. PRIMARY APPRAISAL', { size: 17, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(lz1, 0, 20, 'Is this event irrelevant, benign, **harm/loss**, **threat**, or **challenge**?', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  arrow(lazG, 0, -90, 0, -56, { color: '#FFE45C', width: 3.5, head: 10 });

  const lz2 = G(lazG); tr(lz2, 0, -20);
  E('rect', { x: -290, y: -32, width: 580, height: 64, rx: 14, fill: 'rgba(192,132,252,0.16)', stroke: '#C084FC', 'stroke-width': 2.5 }, lz2);
  T(lz2, 0, -4, '2. SECONDARY APPRAISAL', { size: 17, weight: 800, anchor: 'middle', fill: '#E9D5FF' });
  T(lz2, 0, 20, 'Evaluate coping resources & control ("Can I handle this?")', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  arrow(lazG, -100, 16, -172, 62, { color: '#56D69B', width: 3.5, head: 10 });
  arrow(lazG, 100, 16, 172, 62, { color: '#2DD4BF', width: 3.5, head: 10 });

  const lz3L = G(lazG); tr(lz3L, -172, 134);
  E('rect', { x: -162, y: -68, width: 324, height: 136, rx: 14, fill: 'rgba(86,214,155,0.14)', stroke: '#56D69B', 'stroke-width': 2.8 }, lz3L);
  T(lz3L, 0, -34, 'PROBLEM-FOCUSED COPING', { size: 16, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(lz3L, 0, 0, 'Directly modify the stressor\n(e.g. revision timetable)\nBest when **CONTROLLABLE**!', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB, lh: 22 });

  const lz3R = G(lazG); tr(lz3R, 172, 134);
  E('rect', { x: -162, y: -68, width: 324, height: 136, rx: 14, fill: 'rgba(45,212,191,0.14)', stroke: '#2DD4BF', 'stroke-width': 2.8 }, lz3R);
  T(lz3R, 0, -34, 'EMOTION-FOCUSED COPING', { size: 16, weight: 800, anchor: 'middle', fill: '#2DD4BF' });
  T(lz3R, 0, 0, 'Mindfulness, empathy, acceptance\nAdaptive when **UNCONTROLLABLE**\n(e.g. bereavement — not always bad!)', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB, lh: 22 });

  d.shot(0, { set: 'room', cast: { dr_bose: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('dual') - 0.05, { set: 'stage', cast: { synapse: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('pni1') - 0.05, { set: 'stage', cast: { method: { x: 205, y: 465, s: 0.96, mood: 'smug' } } })
    .shot(at('pni2') - 0.05, { set: 'room', cast: { maya12: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('taylor') - 0.05, { conf: 'dr_bose', cast: { dr_bose: { x: 235, y: 455, s: 1.0, mood: 'smug' } } })
    .shot(at('lazarus') - 0.05, { set: 'stage', cast: { schema: { x: 205, y: 465, s: 0.96, mood: 'happy' } } });

  d.pop(acG, at('acute') + 0.06, end('acute') + 0.2, 780, 385);
  d.pop(dualG, at('dual') + 0.06, end('dual') + 0.2, 780, 385);
  d.pop(nkG, at('pni1') + 0.06, end('pni1') + 0.2, 780, 385);
  d.pop(wdG, at('pni2') + 0.06, end('pni2') + 0.2, 780, 385);
  d.pop(tayG, at('taylor') + 0.06, end('taylor') + 0.2, 780, 385);
  d.pop(lazG, at('lazarus') + 0.06, end('lazarus') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('dual') && t <= end('dual') + 0.3) {
      const fFast = S.reduce ? 0.5 : (t * 0.9) % 1;
      const fSlow = S.reduce ? 0.5 : (t * 0.35) % 1;
      attr(samPulse, 'cy', lerp(-110, 130, fFast));
      attr(hpaPulse, 'cy', lerp(-110, 130, fSlow));
      attr(hpaWarn, 'stroke-width', 2.5 + 2.2 * wave(t, 1.0));
    }
    if (t >= at('pni1') && t <= end('pni1') + 0.3) {
      const pN = P(t, at('pni1') + 0.25, 0.9, easeOut);
      mBase.set(0.88 * pN); mExam.set(0.56 * pN); mLone.set(0.32 * pN);
    }
    if (t >= at('pni2') && t <= end('pni2') + 0.3) {
      const pW = P(t, at('pni2') + 0.25, 0.9, easeOut);
      mCare.set(0.84 * pW); mCtrl.set(0.68 * pW);
    }
    if (t >= at('lazarus') && t <= end('lazarus') + 0.3) {
      op(lz1, P(t, at('lazarus') + 0.1, 0.35, pop));
      op(lz2, P(t, at('lazarus') + 0.7, 0.35, pop));
      op(lz3L, P(t, mid('lazarus', 0.32), 0.35, pop));
      op(lz3R, P(t, mid('lazarus', 0.48), 0.35, pop));
    }
  };
});

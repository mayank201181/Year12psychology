/* Scene 6: 6.6 SES, Stereotype & Bilingual Contexts.
   Animated SES -> Neurocognitive Stress/Nutrition Pathway (Farah 2006; Noble 2015; Grantham-McGregor) vs
   Abecedarian & income-support plasticity (Causality & Responsibility).
   Stereotype Threat working-memory drain bar (Steele & Aronson, 1995; Schmader & Johns, 2003).
   [HL] Bilingual Executive Control Debate (Bialystok 2004/2009 vs Paap & Greenberg 2013) and
   Showpiece: Animated Lehtonen et al. (2018) 152-study meta-analysis publication-bias drop to Hedges' g ~= 0
   + Cohen's d effect-size strip & Singapore multilingual context. */
scene('contexts', S => {
  const { at, end, mid } = S;
  const d = ibpsyDirector(S);

  d.add('room', ibpsyRoom(d.bg));
  d.add('stage', ibpsyStageBg(d.bg));
  d.who('synapse'); d.who('schema'); d.who('dr_bose'); d.who('method');

  // 1. SES, Chronic Stress & Neurocognitive Plasticity ('ses')
  const sesG = G(d.fg);
  E('rect', { x: -360, y: -235, width: 720, height: 470, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: IBPSY.rose, 'stroke-width': 4 }, sesG);
  T(sesG, 0, -192, 'SOCIOECONOMIC STATUS (SES) & EXECUTIVE FUNCTION', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(sesG, 0, -162, 'Farah et al. (2006) · Noble et al. (2015): Steepest gaps in language & PFC / hippocampal systems', { size: 14, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Top flow: Risk Cluster -> Mediators -> Neural Systems
  const sBox1 = G(sesG); tr(sBox1, -220, -68);
  E('rect', { x: -112, y: -62, width: 224, height: 124, rx: 14, fill: 'rgba(239,68,68,0.16)', stroke: '#EF4444', 'stroke-width': 2.5 }, sBox1);
  T(sBox1, 0, -30, 'ENVIRONMENTAL', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(sBox1, 0, -10, 'RISK MEDIATORS', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(sBox1, 0, 18, '• Chronic HPA cortisol\n• Iron / iodine gaps\n• Crowded noisy housing', { size: 13.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB, lh: 19 });

  const sArr = arrow(sesG, -98, -68, -28, -68, { color: '#FB923C', width: 4.5, head: 12 });

  const sBox2 = G(sesG); tr(sBox2, 148, -68);
  E('rect', { x: -168, y: -62, width: 336, height: 124, rx: 14, fill: 'rgba(192,132,252,0.16)', stroke: '#C084FC', 'stroke-width': 2.5 }, sBox2);
  T(sBox2, 0, -28, 'NEUROCOGNITIVE IMPACT', { size: 15, weight: 800, anchor: 'middle', fill: '#E9D5FF' });
  T(sBox2, 0, 6, 'Impairs **prefrontal synaptic plasticity**,\nreduces PFC / hippocampal surface area\n(Grantham-McGregor micronutrient links)', { size: 14, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB, lh: 21 });

  // Bottom green Change & Responsibility banner
  const sPlast = G(sesG);
  E('rect', { x: -330, y: 24, width: 660, height: 184, rx: 16, fill: 'rgba(34,197,94,0.14)', stroke: '#22C55E', 'stroke-width': 3 }, sPlast);
  const notDet = chip(sPlast, 'CAUSALITY & RESPONSIBILITY:  NOT GENETIC DETERMINISM!', { size: 16.5, fill: '#14532D', stroke: '#56D69B', sw: 2.5, color: '#FFE45C' });
  tr(notDet, 0, 62);
  T(sPlast, 0, 112, 'SES studies are predominantly **quasi-experimental / correlational**.', { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#5EEAD4', font: FB });
  T(sPlast, 0, 144, 'Early-enrichment trials (**Abecedarian Project**) and unconditional', { size: 16, weight: 700, anchor: 'middle', fill: '#E2E8F0', boldFill: '#FFE45C', font: FB });
  T(sPlast, 0, 174, 'income-support trials demonstrate measurable neurocognitive **Change**!', { size: 16, weight: 700, anchor: 'middle', fill: '#E2E8F0', boldFill: '#86EFAC', font: FB });

  // 2. Stereotype Threat Working-Memory Hijack ('stereotype')
  const stG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: IBPSY.accent, 'stroke-width': 4 }, stG);
  T(stG, 0, -180, 'STEREOTYPE THREAT  (SOCIOCULTURAL → COGNITIVE)', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(stG, 0, -150, 'Steele & Aronson (1995) · Schmader & Johns (2003): Fear of confirming a negative group stereotype', { size: 14.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // WM Capacity comparison bars
  T(stG, -318, -104, 'Baseline Test (Low Threat): Full Working-Memory Bandwidth', { size: 16, weight: 800, fill: '#86EFAC' });
  E('rect', { x: -318, y: -88, width: 636, height: 50, rx: 10, fill: '#1E293B', stroke: '#475569', 'stroke-width': 2 }, stG);
  const wmBase = E('rect', { x: -318, y: -88, width: 0, height: 50, rx: 10, fill: '#22C55E' }, stG);
  T(stG, 0, -56, 'Executive Problem-Solving & WM Capacity', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  T(stG, -318, 4, 'Under Stereotype Threat: Anxious Self-Monitoring Hijacks WM!', { size: 16, weight: 800, fill: '#FCA5A5' });
  E('rect', { x: -318, y: 20, width: 636, height: 50, rx: 10, fill: '#1E293B', stroke: '#475569', 'stroke-width': 2 }, stG);
  const wmDrain = E('rect', { x: -318, y: 20, width: 0, height: 50, rx: 10, fill: '#EF4444' }, stG);
  const tDrain = T(stG, -158, 52, 'Stress & Self-Monitoring', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  const wmLeft = E('rect', { x: 4, y: 20, width: 0, height: 50, rx: 10, fill: '#38BDF8' }, stG);
  const tLeft = T(stG, 160, 52, 'Reduced Task WM', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  E('rect', { x: -318, y: 106, width: 636, height: 92, rx: 14, fill: 'rgba(15,23,42,0.92)', stroke: '#C084FC', 'stroke-width': 2.5 }, stG);
  T(stG, 0, 140, '**Measurement & Ecological Nuance:**', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C', boldFill: '#FFE45C', font: FB });
  T(stG, 0, 170, 'Later real-world field meta-analyses highlight **smaller, context-sensitive** effect sizes!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', boldFill: '#5EEAD4', font: FB });

  // 3. [HL] Bilingual Executive Control Debate ('bilingual')
  const biG = ibpsyCompare(d.fg,
    { title: 'BIALYSTOK (2004, 2009)', col: '#2DD4BF',
      body: '• **HL Hypothesis:** Constantly inhibiting one language while switching trains domain-general **inhibitory control** & **cognitive flexibility**\n• Influential early small-sample studies' },
    { title: 'PAAP & GREENBERG (2013)', col: '#FB923C',
      body: '• **Replication Failure:** Failed to replicate across Simon, Flanker & Stroop tasks\n• Exposed **task impurity** & low convergent validity across labs (**Measurement** critique!)' },
    { w: 720 });

  // 4. Showpiece: [HL] Lehtonen et al. (2018) 152-Study Meta-Analysis & Publication Bias ('lehtonen')
  const lehG = G(d.fg);
  E('rect', { x: -360, y: -235, width: 720, height: 470, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: IBPSY.gold, 'stroke-width': 4 }, lehG);
  const hlTag = chip(lehG, 'HL AUDIT · BIAS, CAUSALITY & EFFECT SIZE', { size: 16.5, fill: '#92400E', stroke: '#FFE45C', sw: 2, color: '#FFE45C' });
  tr(hlTag, 0, -194);
  T(lehG, 0, -148, 'LEHTONEN ET AL. (2018) · 152-STUDY META-ANALYSIS', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  // Animated 3-step collapse bars
  const mRaw = meter(lehG, { w: 540, h: 32, color: '#2DD4BF', track: '#1E293B', label: '1. Early Published Small Studies (Selective Positive Results)', labelSize: 15.5, labelFill: '#5EEAD4' });
  tr(mRaw, -270, -86);
  const mBias = meter(lehG, { w: 540, h: 32, color: '#F59E0B', track: '#1E293B', label: '2. Adjust for Publication Bias ("File-Drawer" Null Studies) + SES Confounds', labelSize: 15, labelFill: '#FDE68A' });
  tr(mBias, -270, -4);
  const mZero = meter(lehG, { w: 540, h: 32, color: '#EF4444', track: '#1E293B', label: '3. Bias-Corrected Domain-General Advantage:  Hedges\' g ≈ 0!', labelSize: 16, labelFill: '#FCA5A5' });
  tr(mZero, -270, 78);

  // Bottom HL Cohen's d & Singapore context strip
  E('rect', { x: -330, y: 132, width: 660, height: 84, rx: 14, fill: 'rgba(15,23,42,0.94)', stroke: '#38BDF8', 'stroke-width': 2.5 }, lehG);
  T(lehG, 0, 164, '**[HL] Cohen\'s d = (M₁ − M₂) ÷ SD_pooled**  (small ≈ 0.2 · medium ≈ 0.5 · large ≈ 0.8)', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(lehG, 0, 196, '**Singapore Context:** Separate multilingual richness from quasi-experimental **SES confounds**!', { size: 14.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', boldFill: '#56D69B', font: FB });

  d.shot(0, { set: 'stage', cast: { synapse: { x: 205, y: 465, s: 0.96, mood: 'annoyed' } } })
    .shot(at('stereotype') - 0.05, { set: 'stage', cast: { schema: { x: 205, y: 465, s: 0.96, mood: 'deadpan' } } })
    .shot(at('bilingual') - 0.05, { set: 'room', cast: { dr_bose: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('lehtonen') - 0.05, { conf: 'method', cast: { method: { x: 235, y: 445, s: 1.0, mood: 'smug' } } });

  d.pop(sesG, at('ses') + 0.06, end('ses') + 0.2, 780, 385);
  d.pop(stG, at('stereotype') + 0.06, end('stereotype') + 0.2, 780, 385);
  d.pop(biG, at('bilingual') + 0.06, end('bilingual') + 0.2, 780, 385);
  d.pop(lehG, at('lehtonen') + 0.06, end('lehtonen') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('ses') && t <= end('ses') + 0.3) {
      op(sBox1, P(t, at('ses') + 0.15, 0.4, pop));
      sArr.set(P(t, at('ses') + 0.65, 0.5, easeOut));
      op(sBox2, P(t, mid('ses', 0.22), 0.4, pop));
      op(sPlast, P(t, mid('ses', 0.52), 0.45, pop));
    }
    if (t >= at('stereotype') && t <= end('stereotype') + 0.3) {
      const p1 = P(t, at('stereotype') + 0.2, 0.7, easeOut);
      const p2 = P(t, mid('stereotype', 0.35), 0.85, easeOut);
      attr(wmBase, 'width', 636 * p1);
      attr(wmDrain, 'width', 320 * p2); op(tDrain, clamp(p2 * 2 - 0.4));
      attr(wmLeft, 'width', 314 * p2); op(tLeft, clamp(p2 * 2 - 0.4));
    }
    if (t >= at('lehtonen') && t <= end('lehtonen') + 0.3) {
      mRaw.set(0.68 * P(t, at('lehtonen') + 0.2, 0.7, easeOut));
      mBias.set(0.26 * P(t, mid('lehtonen', 0.25), 0.7, easeOut));
      mZero.set(0.05 * P(t, mid('lehtonen', 0.48), 0.7, easeOut));
    }
  };
});

/* Scene 4: 3.4 Culturally Adapted & Community Care.
   Covers: Global >75% LMIC treatment gap & barriers, Griner & Smith (2006) (76 studies, d = 0.45)
   & HL genuine emic adaptation vs literal translation,
   Showpiece: Animated Zimbabwe Friendship Bench (Chibanda et al., 2016, N = 573, 14% vs 50% at 6 mo),
   Worked ARR & NNT clinical effect math (NNT = 2.5 ~ 3 vs SSRI NNT = 10),
   and HL Technology Bridge: Guided iCBT & Singapore's CHAT vs unguided commercial apps. */
scene('community', S => {
  const { at, end, mid } = S;
  const d = ibpsyDirector(S);

  d.add('room', ibpsyRoom(d.bg));
  d.add('stage', ibpsyStageBg(d.bg));
  d.who('dr_bose'); d.who('schema'); d.who('method'); d.who('maya12'); d.who('synapse');

  // 1. Global Treatment Gap ('gap')
  const gapG = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: IBPSY.gold, 'stroke-width': 4 }, gapG);
  T(gapG, 0, -174, 'THE GLOBAL MENTAL-HEALTH TREATMENT GAP', { size: 21.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const mGap = meter(gapG, { w: 580, h: 40, color: '#EF4444', track: '#1E293B', label: 'People needing mental-health care in LMICs receiving NONE: >75%', labelSize: 16.5, labelFill: '#FCA5A5' });
  tr(mGap, -290, -82);

  const barriers = [
    ['LINGUISTIC', 'English-only clinics\nexclude local idioms', '#38BDF8', -216],
    ['FINANCIAL', 'Specialist therapy\nunaffordable', '#F5B731', 0],
    ['STIGMA', 'Psychiatric hospital\nlabels deter youth', '#F06A8A', 216],
  ].map(([hd, body, col, cx]) => {
    const g = G(gapG); tr(g, cx, 70);
    E('rect', { x: -98, y: -74, width: 196, height: 148, rx: 14, fill: 'rgba(15,23,42,0.92)', stroke: col, 'stroke-width': 2.8 }, g);
    T(g, 0, -34, hd, { size: 17, weight: 800, anchor: 'middle', fill: col });
    T(g, 0, 6, body, { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB, lh: 24 });
    return g;
  });
  T(gapG, 0, 186, 'Equitable, culturally safe access is a core ethical **Responsibility**!', { size: 17.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });

  // 2. Griner & Smith (2006) & HL Emic Adaptation ('griner')
  const grG = G(d.fg);
  E('rect', { x: -360, y: -225, width: 720, height: 450, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: '#2DD4BF', 'stroke-width': 4 }, grG);
  T(grG, 0, -180, 'CULTURAL ADAPTATION · GRINER & SMITH (2006)', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: -332, y: -146, width: 664, height: 82, rx: 14, fill: 'rgba(45,212,191,0.16)', stroke: '#2DD4BF', 'stroke-width': 2.5 }, grG);
  T(grG, 0, -112, 'Meta-analysis of **76 studies (N = 25,225)** · Effect size **d = 0.45**', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(grG, 0, -82, 'Culturally adapted therapies significantly beat unadapted Western therapy!', { size: 16, weight: 700, anchor: 'middle', fill: '#99F6E4', font: FB });

  E('rect', { x: -332, y: -42, width: 318, height: 228, rx: 16, fill: 'rgba(239,68,68,0.12)', stroke: '#EF4444', 'stroke-width': 2.8 }, grG);
  T(grG, -173, -6, '✗ NOT REAL ADAPTATION', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(grG, -173, 34, '• Word-for-word translation\n  of English CBT worksheets\n• Keeps Western **etic** model\n• Misses family & somatic norms', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB, lh: 28 });

  E('rect', { x: 14, y: -42, width: 318, height: 228, rx: 16, fill: 'rgba(86,214,155,0.12)', stroke: '#56D69B', 'stroke-width': 2.8 }, grG);
  T(grG, 173, -6, '✓ HL EMIC ADAPTATION', { size: 17.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(grG, 173, 34, '• Delivered in **native language**\n• Aligns with **family structures**\n• Uses local **idioms of distress**\n• Trusted community settings', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#86EFAC', font: FB, lh: 28 });

  // 3. Showpiece: Animated Zimbabwe Friendship Bench (Chibanda et al., 2016) ('bench')
  const bnG = G(d.fg);
  E('rect', { x: -360, y: -232, width: 720, height: 464, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: '#56D69B', 'stroke-width': 4 }, bnG);
  T(bnG, 0, -188, 'THE FRIENDSHIP BENCH · CHIBANDA et al. (2016, ZIMBABWE)', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(bnG, 0, -158, 'Harare Cluster RCT (N = 573) · Task-Shifting to Community Health Workers', { size: 15.5, weight: 700, anchor: 'middle', fill: '#86EFAC', font: FB });

  // Stylized wooden park bench art on left
  const bArt = G(bnG); tr(bArt, -185, -52);
  E('rect', { x: -136, y: -70, width: 272, height: 142, rx: 16, fill: 'rgba(20,83,45,0.35)', stroke: '#56D69B', 'stroke-width': 2.5 }, bArt);
  // Bench slats + legs
  E('rect', { x: -96, y: -36, width: 192, height: 18, rx: 5, fill: '#B45309', stroke: '#F59E0B', 'stroke-width': 2 }, bArt);
  E('rect', { x: -96, y: -12, width: 192, height: 18, rx: 5, fill: '#92400E', stroke: '#F59E0B', 'stroke-width': 2 }, bArt);
  E('rect', { x: -104, y: 14, width: 208, height: 18, rx: 5, fill: '#D97706', stroke: '#FDE68A', 'stroke-width': 2 }, bArt);
  E('rect', { x: -84, y: 32, width: 14, height: 30, rx: 3, fill: '#475569' }, bArt);
  E('rect', { x: 70, y: 32, width: 14, height: 30, rx: 3, fill: '#475569' }, bArt);
  T(bArt, 0, -48, '6 PROBLEM-SOLVING SESSIONS', { size: 13.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Right: Cultural details
  E('rect', { x: -24, y: -122, width: 356, height: 142, rx: 16, fill: 'rgba(15,23,42,0.92)', stroke: '#F5B731', 'stroke-width': 2.5 }, bnG);
  T(bnG, 154, -90, 'EMIC COMMUNITY DESIGN', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(bnG, 154, -56, '• Trained lay **"grandmothers"**\n• Outdoor wooden park benches\n• Shona **kufungisisa** ("thinking too much")\n• Low stigma · scalable globally!', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#5EEAD4', font: FB, lh: 23 });

  // Animated 6-month caseness bars
  T(bnG, 0, 52, 'Remaining Above Clinical Depression / Anxiety Threshold at 6 Months:', { size: 15.5, weight: 800, anchor: 'middle', fill: '#CBD5E1', font: FB });
  const mFB = meter(bnG, { w: 560, h: 28, color: '#56D69B', track: '#1E293B', label: 'Friendship Bench intervention: 14%', labelSize: 16, labelFill: '#86EFAC' });
  tr(mFB, -280, 94);
  const mUC = meter(bnG, { w: 560, h: 28, color: '#EF4444', track: '#1E293B', label: 'Enhanced Usual Care (control): 50%', labelSize: 16, labelFill: '#FCA5A5' });
  tr(mUC, -280, 168);

  // 4. Worked Clinical Math: ARR & NNT ('nnt')
  const nntG = G(d.fg);
  E('rect', { x: -360, y: -230, width: 720, height: 460, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: IBPSY.gold, 'stroke-width': 4 }, nntG);
  T(nntG, 0, -186, 'CLINICAL EFFECT MATH · ARR & NUMBER NEEDED TO TREAT', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: -332, y: -154, width: 664, height: 54, rx: 12, fill: 'rgba(245,183,49,0.16)', stroke: '#F5B731', 'stroke-width': 2.2 }, nntG);
  T(nntG, 0, -120, '**ARR** = P_treatment − P_control     ·     **NNT** = 1 ÷ ARR   (lower NNT = stronger!)', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  // Left: Community therapy worked example
  const cCard = G(nntG); tr(cCard, -172, 46);
  E('rect', { x: -160, y: -124, width: 320, height: 248, rx: 16, fill: 'rgba(86,214,155,0.14)', stroke: '#56D69B', 'stroke-width': 3 }, cCard);
  T(cCard, 0, -88, 'COMMUNITY THERAPY', { size: 17.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(cCard, 0, -52, 'Remission: **68%** vs **28%** usual', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(cCard, 0, -14, 'ARR = 0.68 − 0.28 = **0.40**', { size: 16.5, weight: 800, anchor: 'middle', fill: '#86EFAC', boldFill: '#FFE45C', font: FB });
  T(cCard, 0, 22, 'NNT = 1 ÷ 0.40 = **2.5 (≈ 3)**', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  T(cCard, 0, 74, 'Treat ~**3 patients** for\n1 extra full remission!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', boldFill: '#FFE45C', font: FB, lh: 22 });

  // Right: SSRI comparison
  const sCard = G(nntG); tr(sCard, 172, 46);
  E('rect', { x: -160, y: -124, width: 320, height: 248, rx: 16, fill: 'rgba(56,189,248,0.14)', stroke: '#38BDF8', 'stroke-width': 3 }, sCard);
  T(sCard, 0, -88, 'MODERATE MDD · SSRI', { size: 17.5, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(sCard, 0, -52, 'Remission: **52%** vs **42%** placebo', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(sCard, 0, -14, 'ARR = 0.52 − 0.42 = **0.10**', { size: 16.5, weight: 800, anchor: 'middle', fill: '#BAE6FD', boldFill: '#FFE45C', font: FB });
  T(sCard, 0, 22, 'NNT = 1 ÷ 0.10 = **10**', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#38BDF8', font: FB });
  T(sCard, 0, 74, 'Must treat **10 patients** for\n1 extra remission over placebo!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', boldFill: '#FFE45C', font: FB, lh: 22 });

  // 5. HL Technology Bridge: Guided iCBT & Singapore CHAT vs Unguided Apps ('digital')
  const digG = ibpsyCompare(d.fg,
    { title: '✓ GUIDED iCBT & CHAT (HL)', col: '#56D69B',
      body: '• **Guided iCBT** expands evidence-based access at low cost\n• **Singapore CHAT** (Community Health Assessment Team): free confidential youth stepped care outside hospitals — cuts stigma!' },
    { title: '✗ UNGUIDED APPS (RISKS)', col: '#F06A8A',
      body: '• Commercial self-help apps suffer **high dropout rates**\n• Many lack clinical RCT validation\n• Serious **data-privacy Responsibility** concerns!' },
    { w: 720 });

  d.shot(0, { set: 'room', cast: { dr_bose: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('griner') - 0.05, { set: 'stage', cast: { schema: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('bench') - 0.05, { set: 'stage', cast: { method: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('nnt') - 0.05, { set: 'room', cast: { maya12: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('digital') - 0.05, { conf: 'synapse', cast: { synapse: { x: 235, y: 445, s: 1.0, mood: 'smug' } } });

  d.pop(gapG, at('gap') + 0.06, end('gap') + 0.2, 780, 385);
  d.pop(grG, at('griner') + 0.06, end('griner') + 0.2, 780, 385);
  d.pop(bnG, at('bench') + 0.06, end('bench') + 0.2, 780, 385);
  d.pop(nntG, at('nnt') + 0.06, end('nnt') + 0.2, 780, 385);
  d.pop(digG, at('digital') + 0.06, end('digital') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('gap') && t <= end('gap') + 0.3) {
      mGap.set(0.77 * P(t, at('gap') + 0.25, 0.9, easeOut));
      barriers.forEach((g, i) => op(g, P(t, mid('gap', 0.32) + i * 0.3, 0.35, pop)));
    }
    if (t >= at('bench') && t <= end('bench') + 0.3) {
      const pB = P(t, mid('bench', 0.42), 0.95, easeOut);
      mFB.set(0.14 * pB); mUC.set(0.50 * pB);
    }
    if (t >= at('nnt') && t <= end('nnt') + 0.3) {
      op(cCard, P(t, at('nnt') + 0.2, 0.4, pop));
      op(sCard, P(t, mid('nnt', 0.55), 0.4, pop));
    }
  };
});

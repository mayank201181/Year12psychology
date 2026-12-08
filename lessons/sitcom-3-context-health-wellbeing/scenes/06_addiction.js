/* Scene 6: 3.6 Addiction & Health Promotion.
   Showpiece 1: Animated Mesolimbic Dopamine & HL Berridge & Robinson Incentive Sensitization Graph
   (Wanting rising steeply vs Liking falling via tolerance + negative reinforcement withdrawal).
   Covers: Cognitive & HL Technology (cue reactivity, abstinence violation effect, variable-ratio schedules,
   ICD-11 Gaming Disorder), Health Belief Model (SS-BB-CS, Rosenstock 1974), Theory of Planned Behaviour
   (Ajzen 1991 + Intention-Behaviour Gap), Teen Vaping worked campaign,
   and Showpiece 2: Nudges (Singapore Nutri-Grade A-D) & Upstream Structural Policy (Responsibility). */
scene('addiction', S => {
  const { at, end, mid } = S;
  const d = ibpsyDirector(S);

  d.add('room', ibpsyRoom(d.bg));
  d.add('stage', ibpsyStageBg(d.bg));
  d.who('synapse'); d.who('schema'); d.who('method'); d.who('dr_bose'); d.who('maya12');

  // 1. Showpiece 1: Mesolimbic Dopamine & HL Incentive Sensitization Graph ('dopamine')
  const dopG = G(d.fg);
  E('rect', { x: -360, y: -232, width: 720, height: 464, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: '#F06A8A', 'stroke-width': 4 }, dopG);
  T(dopG, 0, -190, 'HL ADDICTION · INCENTIVE SENSITIZATION (BERRIDGE & ROBINSON)', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Pathway header pill
  const pathChip = chip(dopG, 'Mesolimbic Dopamine Pathway: VTA  →  Nucleus Accumbens', { size: 17, fill: 'rgba(157,23,77,0.4)', stroke: '#F472B6', sw: 2.5, color: '#FFFFFF' });
  tr(pathChip, 0, -142);

  // Graph axes
  const gx0 = -280, gy0 = 96, gx1 = 280, gy1 = -92;
  E('line', { x1: gx0, y1: gy0, x2: gx1, y2: gy0, stroke: '#94A3B8', 'stroke-width': 3 }, dopG);
  E('line', { x1: gx0, y1: gy0, x2: gx0, y2: gy1, stroke: '#94A3B8', 'stroke-width': 3 }, dopG);
  T(dopG, 0, 126, 'Repeated Exposure Over Time  →', { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  const gyLbl = G(dopG); tr(gyLbl, -310, 2, 1, -90);
  T(gyLbl, 0, 0, 'Intensity', { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Animated diverging curves: WANTING rising (red/gold) vs LIKING falling (teal)
  const wantPath = E('path', { d: 'M-265,44 Q-60,22 260,-76', fill: 'none', stroke: '#FF6B6B', 'stroke-width': 6, 'stroke-linecap': 'round', pathLength: 1, 'stroke-dasharray': '1 1' }, dopG);
  const likePath = E('path', { d: 'M-265,-38 Q-50,-16 260,64', fill: 'none', stroke: '#2DD4BF', 'stroke-width': 6, 'stroke-linecap': 'round', pathLength: 1, 'stroke-dasharray': '1 1' }, dopG);

  const wantLbl = T(dopG, 255, -86, '"WANTING" (Cue-Driven Craving ↑)', { size: 16, weight: 800, anchor: 'end', fill: '#FCA5A5' });
  const likeLbl = T(dopG, 255, 86, '"LIKING" (Pleasure ↓ via Tolerance)', { size: 16, weight: 800, anchor: 'end', fill: '#5EEAD4' });

  E('rect', { x: -332, y: 146, width: 664, height: 64, rx: 12, fill: 'rgba(15,23,42,0.94)', stroke: '#FFE45C', 'stroke-width': 2.2 }, dopG);
  T(dopG, 0, 174, 'Avoiding painful **withdrawal** traps users via **negative reinforcement**!', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(dopG, 0, 198, 'Applies to both substance (nicotine/alcohol/opioids) & behavioural addictions!', { size: 14.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // 2. Cognitive & HL Technology Relapse Drivers ('cogtech')
  const ctG = G(d.fg);
  E('rect', { x: -360, y: -230, width: 720, height: 460, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: IBPSY.sky, 'stroke-width': 4 }, ctG);
  T(ctG, 0, -186, 'COGNITIVE & HL TECHNOLOGY DRIVERS OF ADDICTION', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const ctTiles = [
    ['CUE REACTIVITY', 'Classical conditioning: phone\nping, café or cigarette pack\ntriggers automatic craving', '#38BDF8', -168, -68],
    ['ABSTINENCE VIOLATION', 'Low self-efficacy + weaker PFC:\none slip → "I ruined it all"\n→ spirals to full relapse!', '#F06A8A', 168, -68],
    ['VARIABLE-RATIO TECH (HL)', 'Unpredictable reward schedules\nengineered into gambling &\ninfinite-scroll feeds + peer norms', '#F5B731', -168, 98],
    ['ICD-11 GAMING DISORDER', 'WHO formalised behavioural\naddiction — sparks **Measurement**\nvs pathologising leisure debate!', '#C084FC', 168, 98],
  ].map(([hd, body, col, cx, cy]) => {
    const g = G(ctG); tr(g, cx, cy);
    E('rect', { x: -158, y: -74, width: 316, height: 148, rx: 14, fill: 'rgba(15,23,42,0.94)', stroke: col, 'stroke-width': 2.8 }, g);
    T(g, 0, -40, hd, { size: 16.5, weight: 800, anchor: 'middle', fill: col });
    T(g, 0, -6, body, { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB, lh: 22 });
    return g;
  });

  // 3. Health Belief Model (Rosenstock, 1974) ('hbm')
  const hbmG = G(d.fg);
  E('rect', { x: -360, y: -232, width: 720, height: 464, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: '#2DD4BF', 'stroke-width': 4 }, hbmG);
  T(hbmG, 0, -190, 'HEALTH BELIEF MODEL (ROSENSTOCK, 1974 · SS–BB–CS)', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Row 1: Susceptibility + Severity -> Threat
  E('rect', { x: -328, y: -154, width: 204, height: 58, rx: 12, fill: 'rgba(45,212,191,0.16)', stroke: '#2DD4BF', 'stroke-width': 2.5 }, hbmG);
  T(hbmG, -226, -120, 'Perceived Susceptibility', { size: 15, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(hbmG, -106, -118, '+', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -88, y: -154, width: 176, height: 58, rx: 12, fill: 'rgba(45,212,191,0.16)', stroke: '#2DD4BF', 'stroke-width': 2.5 }, hbmG);
  T(hbmG, 0, -120, 'Perceived Severity', { size: 15, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  arrow(hbmG, 94, -125, 134, -125, { color: '#FFE45C', width: 3.5, head: 10 });
  E('rect', { x: 140, y: -154, width: 188, height: 58, rx: 12, fill: 'rgba(245,183,49,0.22)', stroke: '#FFE45C', 'stroke-width': 2.5 }, hbmG);
  T(hbmG, 234, -120, 'Perceived THREAT', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Row 2: Benefits - Barriers + Cues + Self-Efficacy
  E('rect', { x: -328, y: -70, width: 656, height: 58, rx: 12, fill: 'rgba(56,189,248,0.14)', stroke: '#38BDF8', 'stroke-width': 2.5 }, hbmG);
  T(hbmG, 0, -35, 'Net Value = **Perceived Benefits** − **Perceived Barriers** (cost, stigma, hassle)', { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  E('rect', { x: -328, y: 12, width: 316, height: 54, rx: 12, fill: 'rgba(192,132,252,0.16)', stroke: '#C084FC', 'stroke-width': 2.5 }, hbmG);
  T(hbmG, -170, 45, '**Cues to Action** (reminders, labels)', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#E9D5FF', font: FB });
  E('rect', { x: 12, y: 12, width: 316, height: 54, rx: 12, fill: 'rgba(192,132,252,0.16)', stroke: '#C084FC', 'stroke-width': 2.5 }, hbmG);
  T(hbmG, 170, 45, '**Self-Efficacy** ("I can do this!")', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#E9D5FF', font: FB });

  arrow(hbmG, 0, 70, 0, 104, { color: '#56D69B', width: 4, head: 11 });
  E('rect', { x: -245, y: 108, width: 490, height: 46, rx: 12, fill: '#0F766E', stroke: '#5EEAD4', 'stroke-width': 2.5 }, hbmG);
  T(hbmG, 0, 137, 'LIKELIHOOD OF PREVENTIVE HEALTH ACTION', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  T(hbmG, 0, 192, '✓ Predicts one-off vaccines/screening · ✗ Weak on habits, social norms & poverty!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // 4. Theory of Planned Behaviour (Ajzen, 1991) ('tpb')
  const tpbG = G(d.fg);
  E('rect', { x: -360, y: -230, width: 720, height: 460, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: IBPSY.accent, 'stroke-width': 4 }, tpbG);
  T(tpbG, 0, -186, "AJZEN'S (1991) THEORY OF PLANNED BEHAVIOUR (TPB)", { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const tpbInputs = [
    ['ATTITUDES', 'Personal belief about\nbehaviour outcome', '#38BDF8', -96],
    ['SUBJECTIVE NORMS', 'Perceived social & peer\napproval / pressure', '#C084FC', -4],
    ['PERCEIVED CONTROL (PBC)', 'Confidence & actual\nability to carry it out', '#2DD4BF', 88],
  ];
  tpbInputs.forEach(([hd, body, col, cy]) => {
    E('rect', { x: -332, y: cy - 36, width: 256, height: 72, rx: 12, fill: 'rgba(15,23,42,0.94)', stroke: col, 'stroke-width': 2.5 }, tpbG);
    T(tpbG, -204, cy - 8, hd, { size: 14.5, weight: 800, anchor: 'middle', fill: col });
    T(tpbG, -204, cy + 16, body, { size: 13, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB, lh: 16 });
    arrow(tpbG, -72, cy, -16, -4, { color: col, width: 3, head: 9 });
  });

  E('rect', { x: -12, y: -52, width: 154, height: 96, rx: 14, fill: 'rgba(245,183,49,0.2)', stroke: '#FFE45C', 'stroke-width': 3 }, tpbG);
  T(tpbG, 65, -8, 'BEHAVIOURAL', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(tpbG, 65, 18, 'INTENTION', { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  // Red pulsing Intention-Behaviour Gap barrier + connecting arrow
  arrow(tpbG, 144, -4, 202, -4, { color: '#94A3B8', width: 3.5, head: 10 });
  const gapBar = G(tpbG); tr(gapBar, 174, -4);
  const gapRect = E('rect', { x: -20, y: -64, width: 40, height: 128, rx: 8, fill: 'rgba(239,68,68,0.28)', stroke: '#EF4444', 'stroke-width': 3, 'stroke-dasharray': '6 4' }, gapBar);
  T(gapBar, 0, -76, 'GAP!', { size: 16, weight: 800, anchor: 'middle', fill: '#FCA5A5' });

  E('rect', { x: 204, y: -52, width: 132, height: 96, rx: 14, fill: 'rgba(86,214,155,0.2)', stroke: '#56D69B', 'stroke-width': 3 }, tpbG);
  T(tpbG, 270, 4, 'ACTUAL\nBEHAVIOUR', { size: 16, weight: 800, anchor: 'middle', fill: '#56D69B', lh: 22 });

  E('rect', { x: -332, y: 146, width: 664, height: 58, rx: 12, fill: 'rgba(239,68,68,0.14)', stroke: '#EF4444', 'stroke-width': 2.2 }, tpbG);
  T(tpbG, 0, 182, 'Stronger than HBM — yet stress & temptation open the **Intention–Behaviour Gap**!', { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  // 5. Worked Example: Teen Vaping Campaign ('vaping')
  const vapG = ibpsyCompare(d.fg,
    { title: '✗ FEAR POSTERS ALONE FAIL', col: '#EF4444',
      body: '• Low **perceived susceptibility** ("happens to older smokers, not me")\n• Strong peer **subjective norms**\n• Nicotine **mesolimbic dopamine** widens the intention–behaviour gap!' },
    { title: '✓ EVIDENCE-BASED FIX', col: '#56D69B',
      body: '• **Norm & Self-Efficacy:** Peer-led norm-correction workshops + refusal skills (TPB / HBM)\n• **Structural Policy:** Flavour bans, retail density limits & excise taxes!' },
    { w: 720 });

  // 6. Showpiece 2: Nudges (Singapore Nutri-Grade) & Upstream Structural Policy ('nudges')
  const nudG = G(d.fg);
  E('rect', { x: -360, y: -232, width: 720, height: 464, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: '#56D69B', 'stroke-width': 4 }, nudG);
  T(nudG, 0, -188, 'NUDGES & UPSTREAM STRUCTURAL POLICY  (RESPONSIBILITY)', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(nudG, 0, -156, 'Thaler & Sunstein Choice Architecture + WHO Structural Interventions', { size: 15.5, weight: 700, anchor: 'middle', fill: '#86EFAC', font: FB });

  // Animated Singapore Nutri-Grade A-D colour pills
  T(nudG, 0, -112, "SINGAPORE'S MANDATORY NUTRI-GRADE LABELS (NUDGE + REFORMULATION)", { size: 15.5, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
  const grades = [
    ['A', 'Low Sugar', '#16A34A', -225],
    ['B', 'Moderate', '#84CC16', -75],
    ['C', 'High Sugar', '#F59E0B', 75],
    ['D', 'Ad Ban!', '#DC2626', 225],
  ].map(([gL, sub, col, cx]) => {
    const g = G(nudG); tr(g, cx, -48);
    E('rect', { x: -64, y: -42, width: 128, height: 84, rx: 14, fill: col, stroke: '#FFFFFF', 'stroke-width': 2.5 }, g);
    T(g, 0, -2, gL, { size: 34, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(g, 0, 26, sub, { size: 14, weight: 800, anchor: 'middle', fill: '#FEF3C7', font: FB });
    return g;
  });

  // Upstream Structural Policies row
  const pols = [
    ['EXCISE TAXES', 'Sugar & tobacco taxes\nshift price incentives', '#38BDF8', -216],
    ['SMOKE-FREE LAWS', 'Default clean air &\nretail restrictions', '#C084FC', 0],
    ['URBAN DESIGN', 'Safe cycling paths &\nactive defaults', '#2DD4BF', 216],
  ].map(([hd, body, col, cx]) => {
    const g = G(nudG); tr(g, cx, 88);
    E('rect', { x: -98, y: -56, width: 196, height: 112, rx: 14, fill: 'rgba(15,23,42,0.94)', stroke: col, 'stroke-width': 2.5 }, g);
    T(g, 0, -22, hd, { size: 15.5, weight: 800, anchor: 'middle', fill: col });
    T(g, 0, 10, body, { size: 14, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB, lh: 20 });
    return g;
  });

  T(nudG, 0, 192, 'Reaches whole populations — cuts inequities without **victim-blaming**!', { size: 17, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  d.shot(0, { set: 'stage', cast: { synapse: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('cogtech') - 0.05, { set: 'stage', cast: { schema: { x: 205, y: 465, s: 0.96, mood: 'smug' } } })
    .shot(at('hbm') - 0.05, { set: 'stage', cast: { method: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('tpb') - 0.05, { set: 'room', cast: { dr_bose: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('vaping') - 0.05, { set: 'room', cast: { maya12: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('nudges') - 0.05, { conf: 'method', cast: { method: { x: 235, y: 445, s: 1.0, mood: 'happy' } } });

  d.pop(dopG, at('dopamine') + 0.06, end('dopamine') + 0.2, 780, 385);
  d.pop(ctG, at('cogtech') + 0.06, end('cogtech') + 0.2, 780, 385);
  d.pop(hbmG, at('hbm') + 0.06, end('hbm') + 0.2, 780, 385);
  d.pop(tpbG, at('tpb') + 0.06, end('tpb') + 0.2, 780, 385);
  d.pop(vapG, at('vaping') + 0.06, end('vaping') + 0.2, 780, 385);
  d.pop(nudG, at('nudges') + 0.06, end('nudges') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('dopamine') && t <= end('dopamine') + 0.3) {
      const pCurv = P(t, at('dopamine') + 0.35, 1.35, easeOut);
      wantPath.setAttribute('stroke-dashoffset', (1 - pCurv).toFixed(4));
      likePath.setAttribute('stroke-dashoffset', (1 - pCurv).toFixed(4));
      op(wantLbl, P(t, mid('dopamine', 0.35), 0.35, linear));
      op(likeLbl, P(t, mid('dopamine', 0.5), 0.35, linear));
    }
    if (t >= at('cogtech') && t <= end('cogtech') + 0.3) {
      ctTiles.forEach((g, i) => op(g, P(t, at('cogtech') + 0.2 + i * 0.65, 0.35, pop)));
    }
    if (t >= at('tpb') && t <= end('tpb') + 0.3) {
      attr(gapRect, 'stroke-width', 2.5 + 2.2 * wave(t, 0.95));
    }
    if (t >= at('nudges') && t <= end('nudges') + 0.3) {
      grades.forEach((g, i) => op(g, P(t, at('nudges') + 0.18 + i * 0.24, 0.32, pop)));
      pols.forEach((g, i) => op(g, P(t, mid('nudges', 0.45) + i * 0.26, 0.35, pop)));
    }
  };
});

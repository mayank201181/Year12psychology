/* Scene 0: Cold open (no card). IB Psych Seminar P1: Maya bursts in after exams with 3 classic
   Topic 3 biomedical reductionism traps -> Dr Bose 0/3 Reductionism Alert stamp ->
   Showpiece: Animated Engel (1977) Biopsychosocial Triad with rotating interlocking Bio/Cog/Socio gears ->
   Schema roadmap -> Method 6 Core Concepts & SL/HL markers -> Maya bins quiz apps -> Title card. */
scene('cold', S => {
  const { at, end } = S;
  const d = ibpsyDirector(S);
  const pill = (text, o) => {
    o = o || {};
    return chip(d.fg, text, { size: o.size || 23, fill: o.fill || 'rgba(22,16,38,0.96)', stroke: o.stroke || IBPSY.accent, sw: 3, color: '#FFFFFF' });
  };

  d.add('room', ibpsyRoom(d.bg));
  d.add('title', ibpsyTitle(d.bg, 'Episode 3: The Sticky Label'), (t, g) => g.set(clamp((t - at('title')) / 1.5)));

  d.who('maya12'); d.who('dr_bose'); d.who('synapse'); d.who('schema'); d.who('method');

  const cLoc = pill('IB Psych Seminar P1 · Singapore · Compulsory Context 1 (SL & HL)', { stroke: IBPSY.accent });

  const cMaya = ibpsyCard(d.fg,
    '1. Quiz app 1 flagged **MDD** · Quiz app 2 flagged **GAD**!\n2. One **low-serotonin gene** causes MDD — "SSRIs prove it!"\n3. Exam colds = **adrenal-cortex adrenaline**!',
    { w: 710, size: 24, tab: "MAYA'S 3 BIOMEDICAL HOT TAKES", tabCol: '#7C3AED', stroke: IBPSY.accent, boldFill: '#FFE45C' });

  const stmp = ibpsyStamp(d.fg, '0 / 3  REDUCTIONISM ALERT', '#EF4444');

  // Showpiece: Animated Engel (1977) Biopsychosocial Triad (rotating interlocking gears)
  const triG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: IBPSY.accent2, 'stroke-width': 4 }, triG);
  T(triG, 0, -182, "ENGEL'S (1977) BIOPSYCHOSOCIAL MODEL", { size: 22.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(triG, 0, -152, 'Dynamic interaction — never narrow biomedical reductionism!', { size: 16.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  function makeGear(parent, r, col, dark, teeth) {
    const g = G(parent);
    const spin = G(g);
    let dStr = '';
    for (let i = 0; i < teeth * 2; i++) {
      const a = (i / (teeth * 2)) * TAU;
      const rad = i % 2 === 0 ? r + 11 : r - 2;
      dStr += (i ? 'L' : 'M') + (Math.cos(a) * rad).toFixed(1) + ',' + (Math.sin(a) * rad).toFixed(1);
    }
    E('path', { d: dStr + 'Z', fill: dark, stroke: col, 'stroke-width': 3 }, spin);
    E('circle', { r: r - 12, fill: 'rgba(15,23,42,0.9)', stroke: col, 'stroke-width': 2.5, 'stroke-dasharray': '7 5' }, spin);
    g.spin = spin;
    return g;
  }

  // Connecting interaction triangle behind gears
  E('polygon', { points: '-175,-28 175,-28 0,108', fill: 'rgba(192,132,252,0.12)', stroke: '#C084FC', 'stroke-width': 3, 'stroke-dasharray': '8 6' }, triG);

  const gBio = makeGear(triG, 72, '#F472B6', 'rgba(157,23,77,0.55)', 12); tr(gBio, -185, -28);
  T(gBio, 0, -8, 'BIOLOGICAL', { size: 17, weight: 800, anchor: 'middle', fill: '#FBCFE8' });
  T(gBio, 0, 14, 'Genes · HPA', { size: 13.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(gBio, 0, 32, 'Neuroplasticity', { size: 13, weight: 700, anchor: 'middle', fill: '#F9A8D4', font: FB });

  const gCog = makeGear(triG, 72, '#38BDF8', 'rgba(3,105,161,0.55)', 12); tr(gCog, 185, -28);
  T(gCog, 0, -8, 'COGNITIVE', { size: 17, weight: 800, anchor: 'middle', fill: '#BAE6FD' });
  T(gCog, 0, 14, 'Schemas · Bias', { size: 13.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(gCog, 0, 32, 'Appraisal', { size: 13, weight: 700, anchor: 'middle', fill: '#7DD3FC', font: FB });

  const gSoc = makeGear(triG, 72, '#2DD4BF', 'rgba(15,118,110,0.55)', 12); tr(gSoc, 0, 108);
  T(gSoc, 0, -8, 'SOCIOCULTURAL', { size: 15.5, weight: 800, anchor: 'middle', fill: '#99F6E4' });
  T(gSoc, 0, 14, 'Culture · Norms', { size: 13.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(gSoc, 0, 32, 'Support · Policy', { size: 13, weight: 700, anchor: 'middle', fill: '#5EEAD4', font: FB });

  // Central pulsing Health & Well-being hub
  const coreG = G(triG); tr(coreG, 0, -28);
  const coreHalo = E('circle', { r: 64, fill: glow('#FFE45C') }, coreG);
  E('circle', { r: 48, fill: 'rgba(22,16,38,0.96)', stroke: '#FFE45C', 'stroke-width': 3.5 }, coreG);
  T(coreG, 0, -6, 'HEALTH &', { size: 14, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(coreG, 0, 14, 'WELL-BEING', { size: 13.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  T(triG, 0, 204, 'Resilience & vulnerability emerge where **all 3 levels** interact!', { size: 17.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#56D69B', font: FB });

  const cSchema = ibpsyCard(d.fg,
    '**EPISODE 3 ROADMAP (CONTEXT 1 · SL & HL):**\n• **Diagnosis:** DSM-5-TR vs ICD-11, Reliability/Validity, Rosenhan, Culture\n• **Aetiology & Treatments:** Diathesis–Stress, SSRIs vs CBT, Friendship Bench\n• **Physical Health:** SAM vs HPA Immunity, Addiction & Health Promotion',
    { w: 715, size: 22.5, tab: 'CONTEXT 1 ROADMAP', tabCol: '#0369A1', stroke: IBPSY.sky, boldFill: '#FFE45C' });

  const cMethod = ibpsyCard(d.fg,
    '**ALL 6 CORE CONCEPTS INTEGRATED:**\n• **Bias** · **Causality** · **Change** · **Measurement** · **Perspective** · **Responsibility**\n• Explicit **SL** foundations + **HL** Culture, Motivation & Technology bridges!',
    { w: 715, size: 23, tab: 'FA2027 EXAM LENSES', tabCol: '#B45309', stroke: IBPSY.gold, boldFill: '#56D69B' });

  const cBin = pill('DELETING BOTH SELF-DIAGNOSIS APPS NOW!', { size: 23, fill: '#7F1D1D', stroke: '#FF6B6B' });

  d.shot(0, { set: 'room', cam: [1, 1.05, 620, 300] })
    .shot(at('maya1') - 0.05, { set: 'room', cast: { maya12: { x: 215, y: 495, s: 0.95, mood: 'shock', sweat: 1 } } })
    .shot(at('bose1') - 0.05, { set: 'room', cast: { dr_bose: { x: 215, y: 490, s: 0.95, mood: 'deadpan' }, maya12: { x: 1015, y: 500, s: 0.88, mood: 'shock' } } })
    .shot(at('synapse1') - 0.05, { conf: 'synapse', cast: { synapse: { x: 235, y: 440, s: 1.0, mood: 'happy' } } })
    .shot(at('schema1') - 0.05, { conf: 'schema', cast: { schema: { x: 235, y: 440, s: 1.0, mood: 'smug' } } })
    .shot(at('method1') - 0.05, { conf: 'method', cast: { method: { x: 235, y: 440, s: 1.0, mood: 'happy' } } })
    .shot(at('maya2') - 0.05, { set: 'room', cast: { maya12: { x: 240, y: 495, s: 0.96, mood: 'happy' } } })
    .shot(at('title') - 0.05, { set: 'title', cast: {
      maya12: { x: 200, y: 635, s: 0.44, mood: 'happy' },
      dr_bose: { x: 400, y: 635, s: 0.44, mood: 'deadpan' },
      synapse: { x: 600, y: 635, s: 0.46, mood: 'happy' },
      schema: { x: 800, y: 635, s: 0.44, mood: 'smug' },
      method: { x: 1000, y: 635, s: 0.44, mood: 'happy' },
    } });

  d.lower('maya12', at('maya1') + 0.1, 2.7);
  d.lower('dr_bose', at('bose1') + 0.1, 2.5);
  d.lower('synapse', at('synapse1') + 0.1, 2.7);
  d.lower('schema', at('schema1') + 0.1, 2.7);
  d.lower('method', at('method1') + 0.1, 2.7);
  d.shake(at('bose1') + 0.1, 9);

  d.pop(cLoc, at('open') + 0.1, end('open') + 0.25, 600, 545);
  d.pop(cMaya, at('maya1') + 0.08, end('maya1') + 0.2, 775, 355);
  d.pop(stmp, at('bose1') + 0.12, end('bose1') + 0.25, 615, 290);
  d.pop(triG, at('synapse1') + 0.06, end('synapse1') + 0.2, 780, 380);
  d.pop(cSchema, at('schema1') + 0.08, end('schema1') + 0.2, 780, 355);
  d.pop(cMethod, at('method1') + 0.08, end('method1') + 0.2, 780, 355);
  d.pop(cBin, at('maya2') + 0.08, end('maya2') + 0.2, 760, 360);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    if (t >= at('bose1') && t < at('synapse1')) stmp.set(P(t, at('bose1') + 0.12, 0.35, linear));
    if (t >= at('synapse1') && t < at('schema1')) {
      const sp = S.reduce ? 0 : t * 24;
      tr(gBio.spin, 0, 0, 1, sp);
      tr(gCog.spin, 0, 0, 1, -sp);
      tr(gSoc.spin, 0, 0, 1, sp * 0.85);
      tr(coreHalo, 0, 0, 0.88 + 0.18 * wave(t, 1.4));
    }
  };
});

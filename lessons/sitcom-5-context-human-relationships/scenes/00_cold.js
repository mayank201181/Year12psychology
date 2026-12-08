/* Scene 0: Cold open (no card). IB Psych Seminar P1: Maya bursts in with 4 Context 3 myths
   (Paper 2 Option + oxytocin determinism, happiness alone keeps couples, Piliavin proved crowd
   apathy, shared lunches cure rivalry) -> Dr Bose 4/4 Context 3 Alert stamp -> Synapse Bio-Cog-Soc
   Triangulation card -> Schema Commitment + Piliavin 95% & Philpot 90.9% meters -> Method Robbers
   Cave Stage 3a vs 3b split -> Maya resets -> NULL HYPOTHESIS Ep 5 title card. */
scene('cold', S => {
  const { at, end } = S;
  const d = ibpsyDirector(S);
  const pill = (text, o) => {
    o = o || {};
    return chip(d.fg, text, { size: o.size || 22, fill: o.fill || 'rgba(22,16,38,0.96)', stroke: o.stroke || IBPSY.accent, sw: 3, color: '#FFFFFF' });
  };

  d.add('room', ibpsyRoom(d.bg));
  d.add('title', ibpsyTitle(d.bg, 'Episode 5: The Five-to-One Rule'), (t, g) => g.set(clamp((t - at('title')) / 1.5)));

  d.who('maya12'); d.who('dr_bose'); d.who('synapse'); d.who('schema'); d.who('method');

  const cLoc = pill('IB Psych Seminar P1 · Singapore · FA2027 Compulsory Context 3 (SL & HL)', { stroke: IBPSY.accent });

  const cMaya = ibpsyCard(d.fg,
    '1. "Easy **Paper 2 Option**! Oxytocin scans prove hormones **dictate** love!"\n2. "**Happiness alone** keeps couples together!"\n3. "Piliavin proved **subway crowds never help**!"\n4. "**Shared lunches** cure house rivalry!"',
    { w: 715, size: 22, tab: "MAYA'S 4 CONTEXT 3 MYTHS", tabCol: '#7C3AED', stroke: IBPSY.accent, boldFill: '#FFE45C' });

  const stmp = ibpsyStamp(d.fg, '4 / 4  CONTEXT 3 ALERT', '#EF4444');

  // Synapse: Bio-Cog-Soc Triangulation visual
  const synG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: IBPSY.rose, 'stroke-width': 4 }, synG);
  T(synG, 0, -170, 'CORRELATION ≠ DETERMINISM  (BIO · COG · SOC)', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('polygon', { points: '0,-105 -215,82 215,82', fill: 'rgba(192,132,252,0.12)', stroke: '#C084FC', 'stroke-width': 3, 'stroke-linejoin': 'round' }, synG);
  const bNode = (nx, ny, title, sub, col) => {
    const ng = G(synG); tr(ng, nx, ny);
    E('rect', { x: -128, y: -38, width: 256, height: 76, rx: 14, fill: 'rgba(15,23,42,0.95)', stroke: col, 'stroke-width': 3 }, ng);
    T(ng, 0, -8, title, { size: 17, weight: 800, anchor: 'middle', fill: col });
    T(ng, 0, 18, sub, { size: 14.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
    return ng;
  };
  bNode(0, -102, 'BIOLOGICAL', 'MHC · Dopamine · Oxytocin', '#F06A8A');
  bNode(-200, 78, 'COGNITIVE', 'Similarity · Schemas', '#38BDF8');
  bNode(200, 78, 'SOCIOCULTURAL', 'Proximity · Cultural scripts', '#56D69B');
  const midDot = E('circle', { cx: 0, cy: 14, r: 42, fill: 'rgba(124,58,237,0.35)', stroke: '#FFE45C', 'stroke-width': 3 }, synG);
  T(synG, 0, 10, '6 CORE', { size: 14, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(synG, 0, 29, 'CONCEPTS', { size: 13.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(synG, 0, 178, 'fMRI & hormones create **predispositions**, never rigid instincts!', { size: 18.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#56D69B', font: FB });

  // Schema: Commitment + Real-World Helping Meters
  const schG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: IBPSY.sky, 'stroke-width': 4 }, schG);
  T(schG, 0, -170, 'COMMITMENT ≠ SATISFACTION  ·  CROWDS DO HELP!', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -320, y: -142, width: 640, height: 64, rx: 14, fill: 'rgba(56,189,248,0.14)', stroke: '#38BDF8', 'stroke-width': 2.5 }, schG);
  T(schG, 0, -102, 'Rusbult:  **C = S − A + I**   (High Investment keeps people despite low S!)', { size: 17.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  const mPil = meter(schG, { w: 540, h: 36, color: '#22C55E', track: '#1E293B', label: 'Piliavin et al. (1969) NYC Subway Cane Victim: 95% (NO diffusion!)', labelSize: 16.5, labelFill: '#FFFFFF' });
  tr(mPil, -270, -16);
  const mPhi = meter(schG, { w: 540, h: 36, color: '#2DD4BF', track: '#1E293B', label: 'Philpot et al. (2020) 219 Real CCTV Conflicts: 90.9% intervened!', labelSize: 16.5, labelFill: '#FFFFFF' });
  tr(mPhi, -270, 84);
  T(schG, 0, 178, 'Lab ambiguity exaggerates apathy — real-world visibility triggers **rescue**!', { size: 17.5, weight: 700, anchor: 'middle', fill: '#BAE6FD', boldFill: '#56D69B', font: FB });

  // Method: Robbers Cave Mere Contact vs Superordinate Goals
  const metG = ibpsyCompare(d.fg,
    { title: '✗ MERE CONTACT (FAILS)', col: IBPSY.bad, body: '**Sherif (1961) Stage 3a:**\nShared meals & movies sparked **food fights**!\nPassive lunch seating reinforces group lines.' },
    { title: '✓ SUPERORDINATE GOALS', col: IBPSY.good, body: '**Sherif Stage 3b + Allport:**\nUrgent shared tasks + **4 optimal conditions** cut hostility & build cross-group trust!' },
    { w: 720 });

  const cReset = pill('REBUILDING TOPIC 5 WITH ALL 6 CORE CONCEPTS!', { size: 22, fill: '#14532D', stroke: '#56D69B' });

  d.shot(0, { set: 'room', cam: [1, 1.05, 620, 300] })
    .shot(at('maya1') - 0.05, { set: 'room', cast: { maya12: { x: 215, y: 495, s: 0.95, mood: 'happy', sweat: 0.6 } } })
    .shot(at('bose1') - 0.05, { set: 'room', cast: { dr_bose: { x: 215, y: 490, s: 0.95, mood: 'deadpan' }, maya12: { x: 1015, y: 500, s: 0.88, mood: 'shock' } } })
    .shot(at('synapse1') - 0.05, { conf: 'synapse', cast: { synapse: { x: 240, y: 435, s: 1.0, mood: 'happy' } } })
    .shot(at('schema1') - 0.05, { conf: 'schema', cast: { schema: { x: 240, y: 435, s: 1.0, mood: 'smug' } } })
    .shot(at('method1') - 0.05, { conf: 'method', cast: { method: { x: 240, y: 435, s: 1.0, mood: 'annoyed' } } })
    .shot(at('maya2') - 0.05, { set: 'room', cast: { maya12: { x: 240, y: 495, s: 0.96, mood: 'happy' } } })
    .shot(at('title') - 0.05, { set: 'title', cast: {
      maya12: { x: 200, y: 635, s: 0.44, mood: 'happy' },
      dr_bose: { x: 400, y: 635, s: 0.44, mood: 'deadpan' },
      synapse: { x: 600, y: 635, s: 0.46, mood: 'happy' },
      schema: { x: 800, y: 635, s: 0.44, mood: 'smug' },
      method: { x: 1000, y: 635, s: 0.44, mood: 'happy' },
    } });

  d.lower('maya12', at('maya1') + 0.1, 2.7);
  d.lower('dr_bose', at('bose1') + 0.1, 2.7);
  d.lower('synapse', at('synapse1') + 0.1, 2.7);
  d.lower('schema', at('schema1') + 0.1, 2.7);
  d.lower('method', at('method1') + 0.1, 2.7);
  d.shake(at('bose1') + 0.1, 9);

  d.pop(cLoc, at('open') + 0.1, end('open') + 0.25, 600, 545);
  d.pop(cMaya, at('maya1') + 0.08, end('maya1') + 0.2, 775, 360);
  d.pop(stmp, at('bose1') + 0.12, end('bose1') + 0.25, 615, 290);
  d.pop(synG, at('synapse1') + 0.06, end('synapse1') + 0.2, 780, 375);
  d.pop(schG, at('schema1') + 0.06, end('schema1') + 0.2, 780, 375);
  d.pop(metG, at('method1') + 0.08, end('method1') + 0.2, 780, 365);
  d.pop(cReset, at('maya2') + 0.08, end('maya2') + 0.2, 760, 360);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    if (t >= at('bose1') && t < at('synapse1')) stmp.set(P(t, at('bose1') + 0.12, 0.35, linear));
    if (t >= at('synapse1') && t < at('schema1')) {
      attr(midDot, 'r', 40 + 4 * wave(t, 1.3));
    }
    if (t >= at('schema1') && t < at('method1')) {
      const pB = P(t, at('schema1') + 0.15, 0.95, easeOut);
      mPil.set(0.95 * pB);
      mPhi.set(0.909 * pB);
    }
  };
});

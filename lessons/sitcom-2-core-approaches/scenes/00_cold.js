/* Scene 0: Cold open (no card). IB Psych Seminar P1: Maya panics before her oral exam while dropping
   3 Topic 2 blunders (Maguire single MRI, $0.10 bat-and-ball, Team Kandinsky grudge) -> Dr Bose alert ->
   Synapse animated Biopsychosocial Oral-Exam Panic Triad -> Schema & Method Topic 2 roadmap ->
   Maya activates biopsychosocial mode -> NULL HYPOTHESIS Episode 2 title card. */
scene('cold', S => {
  const { at, end } = S;
  const d = ibpsyDirector(S);
  const pill = (text, o) => {
    o = o || {};
    return chip(d.fg, text, { size: o.size || 23, fill: o.fill || 'rgba(22,16,38,0.96)', stroke: o.stroke || IBPSY.accent, sw: 3, color: '#FFFFFF' });
  };

  d.add('room', ibpsyRoom(d.bg));
  d.add('title', ibpsyTitle(d.bg, 'Episode 2: Three Lenses, One Brain'), (t, g) => g.set(clamp((t - at('title')) / 1.5)));

  d.who('maya12'); d.who('dr_bose'); d.who('synapse'); d.who('schema'); d.who('method');

  const cLoc = pill('IB Psych Seminar P1 · Singapore · Topic 2: Core Approaches', { stroke: IBPSY.accent });

  const cMaya = ibpsyCard(d.fg,
    '1. "Maguire\'s single taxi MRI **proved** driving grows brains!"\n2. "Bat + ball = $1.10 → the ball is obviously **$0.10**!"\n3. "Coin flip put me on Team Klee — I distrust **Team Kandinsky**!"',
    { w: 710, size: 23, tab: "MAYA'S 3 HOT TAKES (PRE-ORAL EXAM)", tabCol: '#7C3AED', stroke: IBPSY.accent, boldFill: '#FFE45C' });

  const stmp = ibpsyStamp(d.fg, '3 LENSES · 3 TRAPS', '#EF4444');

  // Showpiece: Animated Biopsychosocial Oral-Exam Panic Triad (Synapse)
  const triG = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: IBPSY.accent2, 'stroke-width': 4 }, triG);
  T(triG, 0, -174, 'ONE ORAL-EXAM FREEZE · THREE INTERACTING LENSES', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Spokes from center to 3 nodes
  const triCoords = [[0, -92], [-200, 96], [200, 96]];
  triCoords.forEach(([nx, ny]) => E('line', { x1: 0, y1: 16, x2: nx, y2: ny, stroke: 'rgba(226,232,240,0.35)', 'stroke-width': 3, 'stroke-dasharray': '7 5' }, triG));

  // Center hub
  const hub = G(triG); tr(hub, 0, 16);
  const hubRing = E('circle', { r: 62, fill: ball('#7C3AED', '#4C1D95'), stroke: '#FFE45C', 'stroke-width': 3.5 }, hub);
  T(hub, 0, -4, 'ORAL EXAM', { size: 15, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(hub, 0, 18, 'FREEZE', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const lensData = [
    ['BIOLOGICAL', 'Cortisol surge +\namygdala alarm', '#EC4899', 0, -98],
    ['COGNITIVE', 'Catastrophizing schemas\n+ WM overload', '#38BDF8', -204, 108],
    ['SOCIOCULTURAL', 'Peer & cultural\nevaluative norms', '#F5B731', 204, 108],
  ];
  const lensNodes = lensData.map(([hd, sub, col, cx, cy]) => {
    const ng = G(triG); tr(ng, cx, cy);
    E('rect', { x: -128, y: -44, width: 256, height: 88, rx: 14, fill: 'rgba(15,23,42,0.95)', stroke: col, 'stroke-width': 3 }, ng);
    T(ng, 0, -14, hd, { size: 18, weight: 800, anchor: 'middle', fill: col });
    T(ng, 0, 11, sub, { size: 15, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB, lh: 21 });
    return ng;
  });

  T(triG, 0, 196, 'No single approach explains human behaviour alone!', { size: 18, weight: 700, anchor: 'middle', fill: '#5EEAD4', font: FB });

  const cSchema = ibpsyCard(d.fg,
    '**BIOLOGICAL & COGNITIVE FOUNDATIONS:**\n• Brain networks, **neuroplasticity**, synapses, hormones & **G×E** genetics\n• **Multi-Store** vs **Working Memory**, schemas & **Loftus & Palmer**\n• **System 1 vs 2**, heuristics, framing & **flashbulb** illusions',
    { w: 710, size: 22.5, tab: 'EPISODE ROADMAP · PART 1', tabCol: '#0369A1', stroke: IBPSY.sky, boldFill: '#FFE45C' });

  const cMethod = ibpsyCard(d.fg,
    '**SOCIOCULTURAL & SL / HL BENCHMARKS:**\n• **Social Identity** (Tajfel) & **Social Cognitive** (Bandura)\n• **Conformity** (Asch) vs **Obedience** (Milgram)\n• **Enculturation** vs **Berry\'s Acculturation** + **HL** neuroscience!',
    { w: 710, size: 22.5, tab: 'EPISODE ROADMAP · PART 2', tabCol: '#B45309', stroke: IBPSY.gold, boldFill: '#56D69B' });

  const cMode = pill('BIOPSYCHOSOCIAL MODE: ACTIVATED!', { size: 24, fill: '#14532D', stroke: '#56D69B' });

  d.shot(0, { set: 'room', cam: [1, 1.05, 620, 300] })
    .shot(at('maya1') - 0.05, { set: 'room', cast: { maya12: { x: 215, y: 495, s: 0.95, mood: 'shock', sweat: 1 } } })
    .shot(at('bose1') - 0.05, { set: 'room', cast: { dr_bose: { x: 215, y: 490, s: 0.95, mood: 'deadpan' }, maya12: { x: 1015, y: 500, s: 0.88, mood: 'shock' } } })
    .shot(at('synapse1') - 0.05, { conf: 'synapse', cast: { synapse: { x: 240, y: 435, s: 1.0, mood: 'happy' } } })
    .shot(at('schema1') - 0.05, { conf: 'schema', cast: { schema: { x: 240, y: 435, s: 1.0, mood: 'smug' } } })
    .shot(at('method1') - 0.05, { conf: 'method', cast: { method: { x: 240, y: 435, s: 1.0, mood: 'happy' } } })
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
  d.pop(cMaya, at('maya1') + 0.08, end('maya1') + 0.2, 775, 355);
  d.pop(stmp, at('bose1') + 0.12, end('bose1') + 0.25, 615, 290);
  d.pop(triG, at('synapse1') + 0.06, end('synapse1') + 0.2, 780, 380);
  d.pop(cSchema, at('schema1') + 0.08, end('schema1') + 0.2, 780, 360);
  d.pop(cMethod, at('method1') + 0.08, end('method1') + 0.2, 780, 360);
  d.pop(cMode, at('maya2') + 0.08, end('maya2') + 0.2, 760, 360);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    if (t >= at('bose1') && t < at('synapse1')) stmp.set(P(t, at('bose1') + 0.12, 0.35, linear));
    if (t >= at('synapse1') && t < at('schema1')) {
      lensNodes.forEach((ng, i) => op(ng, P(t, at('synapse1') + 0.18 + i * 1.4, 0.45, pop)));
      attr(hubRing, 'stroke-width', 3 + 2.2 * wave(t, 1.1));
    }
  };
});

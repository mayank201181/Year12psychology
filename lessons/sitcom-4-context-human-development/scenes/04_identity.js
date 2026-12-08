/* Scene 4: 4.4 Identity, Gender, Theory of Mind & Resilience.
   Showpiece 1: Erikson (1950, 1968) -> Animated Marcia (1966) 2x2 Identity Status Matrix (AM-FD)
   highlighting Devon (18, Moratorium) and Priya (17, Foreclosure).
   Showpiece 2: Werner & Smith (1982, 1992, 2001) 40-Year Kauai Resilience Cohort Funnel
   (698 -> 201 high risk -> 1/3 ~72 thriving) + Bio-Cog-Soc Protective Triad.
   Also covers MAMA cycles, Foreclosure cultural Bias & HL Tech feeds, Gender Bio-Cog-Soc
   (Martin & Halverson 1981; Bussey & Bandura 1999), and Sally-Anne ToM (Baron-Cohen 1985;
   Onishi & Baillargeon 2005; Milton 2012 double empathy). */
scene('identity', S => {
  const { at, end, mid } = S;
  const d = ibpsyDirector(S);

  d.add('room', ibpsyRoom(d.bg));
  d.add('stage', ibpsyStageBg(d.bg));
  d.who('schema'); d.who('dr_bose'); d.who('maya12');

  // 1. Showpiece 1: Marcia's 2x2 Identity Status Grid ('marcia')
  const maG = G(d.fg);
  E('rect', { x: -360, y: -235, width: 720, height: 470, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: IBPSY.accent, 'stroke-width': 4 }, maG);
  T(maG, 0, -194, "ERIKSON (8 STAGES) → MARCIA'S (1966) 2×2 GRID (AM–FD)", { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Axis headers
  T(maG, -118, -156, 'COMMITMENT: HIGH (+C)', { size: 15, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(maG, 180, -156, 'COMMITMENT: LOW (−C)', { size: 15, weight: 800, anchor: 'middle', fill: '#FB923C' });
  const rH1 = G(maG); tr(rH1, -314, -68, 1, -90);
  T(rH1, 0, 0, 'EXPLORATION HIGH (+E)', { size: 13, weight: 800, anchor: 'middle', fill: '#C084FC' });
  const rH2 = G(maG); tr(rH2, -314, 102, 1, -90);
  T(rH2, 0, 0, 'EXPLORATION LOW (−E)', { size: 13, weight: 800, anchor: 'middle', fill: '#94A3B8' });

  const mCells = [
    ['A · ACHIEVEMENT', 'High E + High C\nExplored options, then\nmade a personal choice', '#22C55E', -118, -68],
    ['M · MORATORIUM', 'High E + Low C\nDevon (18): shadowing careers\n& debating; not committed yet', '#C084FC', 180, -68],
    ['F · FORECLOSURE', 'Low E + High C\nPriya (17): calmly joins parents\'\naccountancy firm unexplored', '#38BDF8', -118, 102],
    ['D · DIFFUSION', 'Low E + Low C\nNeither actively exploring\nnor committed to a path', '#FB923C', 180, 102],
  ].map(([hd, body, col, cx, cy]) => {
    const cg = G(maG); tr(cg, cx, cy);
    E('rect', { x: -140, y: -74, width: 280, height: 148, rx: 14, fill: 'rgba(15,23,42,0.94)', stroke: col, 'stroke-width': 3 }, cg);
    T(cg, 0, -40, hd, { size: 16.5, weight: 800, anchor: 'middle', fill: col });
    T(cg, 0, -8, body, { size: 13.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB, lh: 21 });
    return cg;
  });
  T(maG, 0, 208, 'Erikson (1950, 1968): Adolescence crisis = **Identity vs Role Confusion**', { size: 16, weight: 700, anchor: 'middle', fill: '#E2E8F0', boldFill: '#FFE45C', font: FB });

  // 2. Cultural Perspective, MAMA Cycles & HL Social Media ('idcult')
  const icG = ibpsyCompare(d.fg,
    { title: 'CULTURE & MAMA CYCLES', col: '#56D69B',
      body: '• NOT a rigid ladder: adults cycle back (**MAMA cycles**) & differ by domain\n• Judging **Foreclosure** negative = individualistic Western **Bias**\n• Interdependent family commitment fosters belonging & low anxiety!' },
    { title: 'HL TECH & MOTIVATION', col: '#C084FC',
      body: '• Algorithmic social-media feeds reshape adolescent identity:\n• Can broaden healthy **Moratorium** exploration\n• OR trap **Diffusion** users inside social-comparison echo chambers!' },
    { w: 720 });

  // 3. Bio-Cog-Soc Gender Development Triad ('gender')
  const gnG = G(d.fg);
  E('rect', { x: -360, y: -230, width: 720, height: 460, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: IBPSY.rose, 'stroke-width': 4 }, gnG);
  T(gnG, 0, -184, 'GENDER IDENTITY & SOCIAL ROLES · BIO–COG–SOC', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const gCols = [
    ['BIOLOGICAL', 'Prenatal Hormones', 'Prenatal androgens\nshape broad early\nactivity predispositions\n— NOT rigid scripts!', '#F06A8A', -226],
    ['COGNITIVE', 'Martin & Halverson (1981)', 'Gender Schema Theory\n(ages 2–3): in-group vs\nout-group schemas\ndistort memory (female\ndoctor → "nurse")!', '#38BDF8', 0],
    ['SOCIOCULTURAL', 'Bussey & Bandura (1999)', 'Social Cognitive Theory:\nobservational learning\n(parents/peers/media),\ndifferential reinforcement\n& self-regulation!', '#56D69B', 226],
  ].map(([hd, sub, body, col, cx]) => {
    const cg = G(gnG); tr(cg, cx, 14);
    E('rect', { x: -106, y: -158, width: 212, height: 326, rx: 16, fill: 'rgba(15,23,42,0.94)', stroke: col, 'stroke-width': 3 }, cg);
    T(cg, 0, -120, hd, { size: 17.5, weight: 800, anchor: 'middle', fill: col });
    T(cg, 0, -90, sub, { size: 13.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
    E('line', { x1: -84, y1: -72, x2: 84, y2: -72, stroke: col, 'stroke-width': 1.5, opacity: 0.45 }, cg);
    T(cg, 0, -34, body, { size: 14, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB, lh: 24 });
    return cg;
  });
  T(gnG, 0, 206, 'Synoptic IB link: Martin & Halverson connects directly to **Bartlett\'s Schema Theory**!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#BAE6FD', boldFill: '#FFE45C', font: FB });

  // 4. Theory of Mind: Animated Sally-Anne False-Belief Task ('tom')
  const tmG = G(d.fg);
  E('rect', { x: -360, y: -235, width: 720, height: 470, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: IBPSY.sky, 'stroke-width': 4 }, tmG);
  T(tmG, 0, -190, 'THEORY OF MIND · SALLY-ANNE FALSE-BELIEF TASK', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(tmG, 0, -160, 'Baron-Cohen, Leslie & Frith (1985): "Where will Sally look for her marble?"', { size: 15.5, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });

  // Top diagram: Sally's Basket -> Anne's Box animated marble
  E('rect', { x: -326, y: -138, width: 652, height: 126, rx: 16, fill: 'rgba(15,23,42,0.92)', stroke: '#38BDF8', 'stroke-width': 2.5 }, tmG);
  // Basket (left)
  E('rect', { x: -242, y: -96, width: 120, height: 48, rx: 12, fill: '#78350F', stroke: '#F59E0B', 'stroke-width': 3 }, tmG);
  T(tmG, -182, -67, 'SALLY BASKET', { size: 13.5, weight: 800, anchor: 'middle', fill: '#FDE68A' });
  // Box (right)
  E('rect', { x: 122, y: -96, width: 120, height: 48, rx: 8, fill: '#1E3A8A', stroke: '#38BDF8', 'stroke-width': 3 }, tmG);
  T(tmG, 182, -67, 'ANNE BOX', { size: 13.5, weight: 800, anchor: 'middle', fill: '#BAE6FD' });
  T(tmG, 0, -112, 'While Sally is out, Anne moves marble →', { size: 14, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  const marble = E('circle', { cx: -182, cy: -102, r: 10, fill: ball('#2DD4BF', '#0F766E'), stroke: '#FFFFFF', 'stroke-width': 2 }, tmG);
  T(tmG, 0, -24, 'False-belief pass (~age 4): Sally looks in her **BASKET**!', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });

  // Middle original sample stats
  const tmStats = [
    ['Neurotypical (age 4)', '~85% pass', '#22C55E', -216],
    ['Down Syndrome', '~86% pass', '#38BDF8', 0],
    ['Autistic Sample', '~20% pass', '#FB923C', 216],
  ].map(([lbl, val, col, cx]) => {
    const sg = G(tmG); tr(sg, cx, 42);
    E('rect', { x: -100, y: -34, width: 200, height: 68, rx: 12, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, sg);
    T(sg, 0, -6, lbl, { size: 14, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
    T(sg, 0, 20, val, { size: 19, weight: 800, anchor: 'middle', fill: col });
    return sg;
  });

  // Bottom modern Measurement & Perspective critique
  E('rect', { x: -326, y: 94, width: 652, height: 112, rx: 14, fill: 'rgba(192,132,252,0.14)', stroke: '#C084FC', 'stroke-width': 2.5 }, tmG);
  T(tmG, 0, 126, 'MODERN MEASUREMENT & NEURODIVERSITY CRITIQUE', { size: 16, weight: 800, anchor: 'middle', fill: '#E9D5FF' });
  T(tmG, 0, 158, '• **Onishi & Baillargeon (2005):** non-verbal eye-gaze tracking at **15 months**!', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(tmG, 0, 188, '• **Milton (2012) Double Empathy Problem:** bidirectional mismatch across neurotypes!', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#5EEAD4', font: FB });

  // 5. Showpiece 2: Werner & Smith 40-Year Kauai Resilience Study ('werner')
  const wnG = G(d.fg);
  E('rect', { x: -360, y: -235, width: 720, height: 470, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: '#56D69B', 'stroke-width': 4 }, wnG);
  T(wnG, 0, -190, 'WERNER & SMITH (1982–2001) · 40-YEAR KAUAI STUDY', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Top funnel strip
  const fNodes = [
    ['698 INFANTS', 'Born 1955 · Kauai', '#38BDF8', -226],
    ['201 (~30%)', 'Severe cumulative risk', '#FB923C', 0],
    ['1/3 (~72)', 'Thriving resilient adults!', '#22C55E', 226],
  ].map(([big, sub, col, cx]) => {
    const fg_ = G(wnG); tr(fg_, cx, -116);
    E('rect', { x: -96, y: -38, width: 192, height: 76, rx: 14, fill: 'rgba(15,23,42,0.94)', stroke: col, 'stroke-width': 3 }, fg_);
    T(fg_, 0, -4, big, { size: 20, weight: 800, anchor: 'middle', fill: col });
    T(fg_, 0, 22, sub, { size: 13.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
    return fg_;
  });
  const fa1 = arrow(wnG, -126, -116, -100, -116, { color: '#FFE45C', width: 4, head: 10 });
  const fa2 = arrow(wnG, 100, -116, 126, -116, { color: '#56D69B', width: 4, head: 10 });

  T(wnG, 0, -46, 'THREE-LEVEL PROTECTIVE FACTORS (PROBABILISTIC, NOT DETERMINISTIC)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#A7F3D0' });

  const pCols = [
    ['BIOLOGICAL', 'Easy, affectionate\ntemperament;\nrobust early health;\nlow stress reactivity', '#F06A8A', -226],
    ['COGNITIVE', 'Internal locus of\ncontrol; strong\nreading & problem-\nsolving; realistic plans', '#38BDF8', 0],
    ['SOCIOCULTURAL', 'At least ONE stable,\ncaring adult mentor\n(kin, teacher, coach)\n+ community support', '#56D69B', 226],
  ].map(([hd, body, col, cx]) => {
    const pg = G(wnG); tr(pg, cx, 72);
    E('rect', { x: -104, y: -90, width: 208, height: 180, rx: 14, fill: 'rgba(15,23,42,0.94)', stroke: col, 'stroke-width': 3 }, pg);
    T(pg, 0, -56, hd, { size: 16.5, weight: 800, anchor: 'middle', fill: col });
    T(pg, 0, -22, body, { size: 14, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB, lh: 23 });
    return pg;
  });

  T(wnG, 0, 198, 'Lifelong **Change** (20s–30s recovery) + **Responsibility** → Youth mentoring!', { size: 16.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });

  d.shot(0, { set: 'stage', cast: { schema: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('idcult') - 0.05, { set: 'room', cast: { dr_bose: { x: 205, y: 495, s: 0.95, mood: 'deadpan' } } })
    .shot(at('gender') - 0.05, { set: 'stage', cast: { maya12: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('tom') - 0.05, { set: 'stage', cast: { schema: { x: 205, y: 465, s: 0.96, mood: 'smug' } } })
    .shot(at('werner') - 0.05, { set: 'room', cast: { dr_bose: { x: 205, y: 495, s: 0.95, mood: 'happy' } } });

  d.pop(maG, at('marcia') + 0.06, end('marcia') + 0.2, 780, 385);
  d.pop(icG, at('idcult') + 0.06, end('idcult') + 0.2, 780, 385);
  d.pop(gnG, at('gender') + 0.06, end('gender') + 0.2, 780, 385);
  d.pop(tmG, at('tom') + 0.06, end('tom') + 0.2, 780, 385);
  d.pop(wnG, at('werner') + 0.06, end('werner') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('marcia') && t <= end('marcia') + 0.3) {
      mCells.forEach((cg, i) => op(cg, P(t, at('marcia') + 0.2 + i * 1.25, 0.4, pop)));
    }
    if (t >= at('gender') && t <= end('gender') + 0.3) {
      gCols.forEach((cg, i) => op(cg, P(t, at('gender') + 0.18 + i * 1.3, 0.4, pop)));
    }
    if (t >= at('tom') && t <= end('tom') + 0.3) {
      const f = P(t, at('tom') + 0.6, 1.5, ease);
      attr(marble, 'cx', lerp(-182, 182, f));
      attr(marble, 'cy', -100 - Math.sin(f * Math.PI) * 26);
      tmStats.forEach((sg, i) => op(sg, P(t, mid('tom', 0.25) + i * 0.45, 0.35, pop)));
    }
    if (t >= at('werner') && t <= end('werner') + 0.3) {
      fNodes.forEach((fg_, i) => op(fg_, P(t, at('werner') + 0.15 + i * 0.7, 0.38, pop)));
      fa1.set(P(t, at('werner') + 0.6, 0.4, easeOut));
      fa2.set(P(t, at('werner') + 1.3, 0.4, easeOut));
      pCols.forEach((pg, i) => op(pg, P(t, mid('werner', 0.35) + i * 0.75, 0.4, pop)));
    }
  };
});

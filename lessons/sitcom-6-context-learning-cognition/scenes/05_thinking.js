/* Scene 5: 6.5 Problem Solving & Executive Control.
   Algorithms vs Heuristics comparator.
   Showpiece 1: Animated Duncker (1945) / Adamson (1952) Candle Functional-Fixedness Diagram (41% vs 86% + box->shelf insight).
   Luchins (1942) Einstellung Water-Jar Comparator (>80% vs <5%, B-A-2C vs A-C).
   Showpiece 2: Animated Miyake et al. (2000) Prefrontal Executive-Function Triad (I-F-U).
   Worked Stroop Interference Math (600 ms -> 780 ms = 180 ms / 30% slowdown). */
scene('thinking', S => {
  const { at, end, mid } = S;
  const d = ibpsyDirector(S);

  d.add('room', ibpsyRoom(d.bg));
  d.add('stage', ibpsyStageBg(d.bg));
  d.who('schema'); d.who('dr_bose'); d.who('maya12'); d.who('synapse'); d.who('method');

  // 1. Algorithms vs Heuristics ('algheur')
  const ahG = ibpsyCompare(d.fg,
    { title: 'ALGORITHMS', col: '#38BDF8',
      body: '• Step-by-step formal procedures\n• **Guaranteed** correct answer if applied accurately\n• Trade-off: **high working-memory cost** & slow on large problems' },
    { title: 'HEURISTICS', col: '#FBBF24',
      body: '• Fast cognitive rules of thumb\n• **Means–ends analysis**, working backward, analogical transfer\n• Trade-off: WM-efficient, yet **fallible**!' },
    { w: 720 });

  // 2. Showpiece 1: Duncker (1945) / Adamson (1952) Candle Functional Fixedness ('fixedness')
  const fixG = G(d.fg);
  E('rect', { x: -360, y: -235, width: 720, height: 470, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: IBPSY.gold, 'stroke-width': 4 }, fixG);
  T(fixG, 0, -192, 'FUNCTIONAL FIXEDNESS  (DUNCKER, 1945 · ADAMSON, 1952)', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: Horizontal success rate bars
  T(fixG, -328, -140, 'Tacks INSIDE Box (Container Schema)', { size: 15.5, weight: 800, fill: '#FDBA74' });
  const barIn = E('rect', { x: -328, y: -128, width: 0, height: 42, rx: 8, fill: '#EA580C' }, fixG);
  const lblIn = T(fixG, -186, -100, '41% solved', { size: 16.5, weight: 800, fill: '#FDBA74' });

  T(fixG, -328, -50, 'Box EMPTY Beside Tacks (Restructuring)', { size: 15.5, weight: 800, fill: '#86EFAC' });
  const barEm = E('rect', { x: -328, y: -38, width: 0, height: 42, rx: 8, fill: '#22C55E' }, fixG);
  const lblEm = T(fixG, -64, -10, '86% solved!', { size: 16.5, weight: 800, fill: '#86EFAC' });

  // Bottom-left Insight & Incubation note
  E('rect', { x: -328, y: 34, width: 360, height: 162, rx: 16, fill: 'rgba(15,23,42,0.92)', stroke: '#C084FC', 'stroke-width': 2.5 }, fixG);
  T(fixG, -148, 68, 'GESTALT RESTRUCTURING', { size: 17, weight: 800, anchor: 'middle', fill: '#E9D5FF' });
  T(fixG, -148, 102, 'Prior schema ("box = container")\nblocks seeing a novel affordance\n("box tacked to wall = shelf").\n**Incubation** breaks let fixation fade!', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB, lh: 24 });

  // Right: Animated Candle-on-Box Wall Solution Diagram
  const sketch = G(fixG); tr(sketch, 192, 14);
  E('rect', { x: -136, y: -162, width: 272, height: 344, rx: 16, fill: 'rgba(255,255,255,0.06)', stroke: '#F5B731', 'stroke-width': 2.5 }, sketch);
  T(sketch, 0, -128, 'INSIGHT SOLUTION', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(sketch, 0, -102, 'Empty Box → Candle Shelf', { size: 14.5, weight: 700, anchor: 'middle', fill: '#5EEAD4', font: FB });

  // Cork wall
  E('rect', { x: -92, y: -74, width: 26, height: 214, rx: 4, fill: '#B45309', stroke: '#FDE68A', 'stroke-width': 2 }, sketch);
  const wLbl = G(sketch); tr(wLbl, -108, 32, 1, -90);
  T(wLbl, 0, 0, 'CORK WALL', { size: 14, weight: 800, anchor: 'middle', fill: '#FDE68A' });

  // Box platform + thumbtack + candle + flame (animates up into place)
  const shelfG = G(sketch);
  E('rect', { x: -66, y: 36, width: 112, height: 52, rx: 6, fill: '#FDE68A', stroke: '#B45309', 'stroke-width': 3 }, shelfG);
  T(shelfG, -10, 68, 'BOX', { size: 17, weight: 800, anchor: 'middle', fill: '#78350F' });
  E('circle', { cx: -64, cy: 60, r: 7, fill: '#38BDF8', stroke: '#0F172A', 'stroke-width': 2 }, shelfG);
  // Candle
  E('rect', { x: -24, y: -32, width: 28, height: 68, rx: 4, fill: '#F8FAFC', stroke: '#94A3B8', 'stroke-width': 2.5 }, shelfG);
  const flame = E('ellipse', { cx: -10, cy: -48, rx: 9, ry: 15, fill: '#F59E0B', stroke: '#FFE45C', 'stroke-width': 2 }, shelfG);
  T(sketch, 0, 158, 'No wax drips on floor! ✓', { size: 15, weight: 800, anchor: 'middle', fill: '#86EFAC', font: FB });

  // 3. Luchins (1942) Einstellung Water-Jar Comparator ('einstellung')
  const einG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: IBPSY.accent, 'stroke-width': 4 }, einG);
  T(einG, 0, -180, 'MENTAL SET / EINSTELLUNG  (LUCHINS, 1942)', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Top crisp distinction strip
  E('rect', { x: -326, y: -152, width: 312, height: 84, rx: 14, fill: 'rgba(245,183,49,0.14)', stroke: '#F5B731', 'stroke-width': 2.5 }, einG);
  T(einG, -170, -120, 'Functional Fixedness (Duncker)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(einG, -170, -90, 'Fixed use of an **OBJECT** (box)', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FDBA74', font: FB });

  E('rect', { x: 14, y: -152, width: 312, height: 84, rx: 14, fill: 'rgba(192,132,252,0.16)', stroke: '#C084FC', 'stroke-width': 2.5 }, einG);
  T(einG, 170, -120, 'Mental Set / Einstellung (Luchins)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#E9D5FF' });
  T(einG, 170, -90, 'Fixed reuse of a **FORMULA**', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#5EEAD4', font: FB });

  // Water-Jar task visual
  E('rect', { x: -326, y: -44, width: 652, height: 64, rx: 12, fill: 'rgba(255,255,255,0.06)', stroke: '#94A3B8', 'stroke-width': 2 }, einG);
  T(einG, 0, -4, '5 drills using **B − A − 2C**  →  Critical test solvable by trivial **A − C** shortcut!', { size: 17, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  const mPrac = meter(einG, { w: 540, h: 36, color: '#EF4444', track: '#1E293B', label: 'Practiced Solvers Stuck on Cumbersome B − A − 2C:  > 80%', labelSize: 16.5, labelFill: '#FCA5A5' });
  tr(mPrac, -270, 68);
  const mCtrl = meter(einG, { w: 540, h: 36, color: '#22C55E', track: '#1E293B', label: 'Unpracticed Controls Missing Simple A − C Shortcut:  < 5%', labelSize: 16.5, labelFill: '#86EFAC' });
  tr(mCtrl, -270, 152);

  // 4. Showpiece 2: Miyake et al. (2000) Prefrontal Executive-Function Triad ('miyake')
  const miyG = G(d.fg);
  E('rect', { x: -360, y: -235, width: 720, height: 470, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: IBPSY.accent2, 'stroke-width': 4 }, miyG);
  T(miyG, 0, -190, 'EXECUTIVE FUNCTION TRIAD  (MIYAKE ET AL., 2000 · I–F–U)', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Connecting triangle
  E('line', { x1: 0, y1: -98, x2: -200, y2: 112, stroke: '#64748B', 'stroke-width': 3.5 }, miyG);
  E('line', { x1: 0, y1: -98, x2: 200, y2: 112, stroke: '#64748B', 'stroke-width': 3.5 }, miyG);
  E('line', { x1: -200, y1: 112, x2: 200, y2: 112, stroke: '#64748B', 'stroke-width': 3.5 }, miyG);

  // Center PFC Hub
  const pfcHub = G(miyG); tr(pfcHub, 0, 34);
  E('circle', { r: 64, fill: ball('#7C3AED', '#4C1D95'), stroke: '#FFE45C', 'stroke-width': 4 }, pfcHub);
  T(pfcHub, 0, -4, 'PFC', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(pfcHub, 0, 22, 'Control', { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  const efNodes = [
    ['I · INHIBITORY CONTROL', 'Suppress automatic habits\nStroop · Go / No-Go', '#38BDF8', 0, -104],
    ['F · COGNITIVE FLEXIBILITY', 'Shift when rules change\nWCST perseverative errors', '#22C55E', -200, 122],
    ['U · WM UPDATING', 'Monitor & revise online\nn-back · Backward digit span', '#F59E0B', 200, 122],
  ].map(([hd, desc, col, cx, cy]) => {
    const ng = G(miyG); tr(ng, cx, cy);
    E('rect', { x: -146, y: -54, width: 292, height: 108, rx: 16, fill: 'rgba(15,23,42,0.95)', stroke: col, 'stroke-width': 3.5 }, ng);
    T(ng, 0, -20, hd, { size: 15.5, weight: 800, anchor: 'middle', fill: col });
    T(ng, 0, 10, desc, { size: 14.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB, lh: 22 });
    return ng;
  });

  // 5. Worked Example: Stroop Interference Math ('stroop')
  const strG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: IBPSY.sky, 'stroke-width': 4 }, strG);
  T(strG, 0, -180, 'WORKED MEASUREMENT · STROOP INTERFERENCE', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Congruent vs Incongruent visual stimulus cards
  E('rect', { x: -322, y: -146, width: 304, height: 148, rx: 16, fill: 'rgba(34,197,94,0.14)', stroke: '#22C55E', 'stroke-width': 3 }, strG);
  T(strG, -170, -112, 'CONGRUENT TRIAL', { size: 16.5, weight: 800, anchor: 'middle', fill: '#86EFAC' });
  T(strG, -170, -56, 'GREEN', { size: 44, weight: 800, anchor: 'middle', fill: '#22C55E' });
  T(strG, -170, -14, 'Mean RT = 600 ms', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  E('rect', { x: 18, y: -146, width: 304, height: 148, rx: 16, fill: 'rgba(239,68,68,0.14)', stroke: '#EF4444', 'stroke-width': 3 }, strG);
  T(strG, 170, -112, 'INCONGRUENT TRIAL', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(strG, 170, -56, 'GREEN', { size: 44, weight: 800, anchor: 'middle', fill: '#EF4444' });
  T(strG, 170, -14, 'Mean RT = 780 ms', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  // Calculations box
  E('rect', { x: -322, y: 26, width: 644, height: 170, rx: 16, fill: 'rgba(15,23,42,0.92)', stroke: '#FFE45C', 'stroke-width': 3 }, strG);
  T(strG, 0, 64, 'Stroop Interference = RT_incongruent − RT_congruent', { size: 16.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(strG, 0, 108, '780 − 600 = 180 ms   ·   (180 ÷ 600) × 100 = 30% Slowdown', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(strG, 0, 152, 'Suppressing automatic word-reading to name ink colour', { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(strG, 0, 178, 'operationalizes prefrontal **inhibitory control**!', { size: 16.5, weight: 700, anchor: 'middle', fill: '#56D69B', boldFill: '#56D69B', font: FB });

  d.shot(0, { set: 'stage', cast: { schema: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('fixedness') - 0.05, { set: 'room', cast: { dr_bose: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('einstellung') - 0.05, { set: 'room', cast: { maya12: { x: 205, y: 495, s: 0.95, mood: 'smug' } } })
    .shot(at('miyake') - 0.05, { set: 'stage', cast: { synapse: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('stroop') - 0.05, { set: 'stage', cast: { method: { x: 205, y: 465, s: 0.96, mood: 'smug' } } });

  d.pop(ahG, at('algheur') + 0.06, end('algheur') + 0.2, 780, 385);
  d.pop(fixG, at('fixedness') + 0.06, end('fixedness') + 0.2, 780, 385);
  d.pop(einG, at('einstellung') + 0.06, end('einstellung') + 0.2, 780, 385);
  d.pop(miyG, at('miyake') + 0.06, end('miyake') + 0.2, 780, 385);
  d.pop(strG, at('stroop') + 0.06, end('stroop') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('fixedness') && t <= end('fixedness') + 0.3) {
      const p1 = P(t, at('fixedness') + 0.25, 0.85, easeOut);
      const p2 = P(t, mid('fixedness', 0.32), 0.85, easeOut);
      attr(barIn, 'width', 132 * p1); op(lblIn, clamp(p1 * 2 - 0.4));
      attr(barEm, 'width', 252 * p2); op(lblEm, clamp(p2 * 2 - 0.4));
      const pS = P(t, mid('fixedness', 0.55), 0.65, pop);
      op(shelfG, pS);
      attr(flame, 'ry', 14 + 3 * wave(t, 0.45));
    }
    if (t >= at('einstellung') && t <= end('einstellung') + 0.3) {
      const pM = P(t, mid('einstellung', 0.35), 1.0, easeOut);
      mPrac.set(0.84 * pM);
      mCtrl.set(0.05 * pM);
    }
    if (t >= at('miyake') && t <= end('miyake') + 0.3) {
      efNodes.forEach((ng, i) => op(ng, P(t, mid('miyake', 0.18) + i * 1.1, 0.4, pop)));
    }
  };
});

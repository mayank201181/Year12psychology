/* Scene 2: 1.2 Class Practical 1: Experiments.
   Covers 4 compulsory Class Practicals (E-S-I-O), Causality Triad & Operationalisation,
   Showpiece 1: Experiment Design Tree (True/Lab vs Field vs Quasi vs Natural),
   Quasi-Experiment NO Random Allocation stamp, Showpiece 2: Independent-Measures vs Repeated-Measures
   & AB/BA Counterbalancing (N=24 lo-fi music practical), 20-student Stroop worked example, and
   Single-Blind vs Double-Blind controls. */
scene('experiments', S => {
  const { at, end, mid } = S;
  const d = ibpsyDirector(S);

  d.add('room', ibpsyRoom(d.bg));
  d.add('stage', ibpsyStageBg(d.bg));
  d.who('dr_bose'); d.who('method'); d.who('maya12'); d.who('schema'); d.who('synapse');

  // 1. 4 Compulsory Class Practicals + Causality Triad ('practicals')
  const prG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: IBPSY.gold, 'stroke-width': 4 }, prG);
  T(prG, 0, -184, '4 COMPULSORY CLASS PRACTICALS  (E–S–I–O)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const prTiles = [
    ['E', 'Experiments', '#C084FC', -246],
    ['S', 'Surveys', '#38BDF8', -82],
    ['I', 'Interviews', '#2DD4BF', 82],
    ['O', 'Observations', '#F472B6', 246],
  ].map(([lt, nm, col, cx]) => {
    const tg = G(prG); tr(tg, cx, -104);
    E('rect', { x: -74, y: -44, width: 148, height: 88, rx: 14, fill: 'rgba(15,23,42,0.92)', stroke: col, 'stroke-width': 3 }, tg);
    T(tg, 0, -8, lt, { size: 30, weight: 800, anchor: 'middle', fill: col });
    T(tg, 0, 26, nm, { size: 16, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    return tg;
  });

  // Causality Triad banner
  E('rect', { x: -326, y: -32, width: 652, height: 112, rx: 16, fill: 'rgba(192,132,252,0.14)', stroke: '#C084FC', 'stroke-width': 3 }, prG);
  T(prG, 0, 2, 'THE CAUSALITY TRIAD', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(prG, 0, 36, '**IV Manipulation** + **Extraneous Control** + **Random Allocation**', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#5EEAD4', font: FB });
  T(prG, 0, 64, '⇒  Legitimate Causal Inference on the Dependent Variable (DV)', { size: 16, weight: 700, anchor: 'middle', fill: '#E9D5FF', font: FB });

  // Operationalisation rule
  E('rect', { x: -326, y: 102, width: 652, height: 98, rx: 14, fill: 'rgba(15,23,42,0.92)', stroke: '#56D69B', 'stroke-width': 2.5 }, prG);
  T(prG, 0, 134, 'OPERATIONALISATION RULE  (CONCRETE UNITS)', { size: 17.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(prG, 0, 166, '✗  "DV: memory"     ✓  "**Words recalled out of 20 after 60 s**"', { size: 17.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });

  // 2. Showpiece 1: Experiment Design Tree (True vs Field vs Quasi vs Natural) ('tree')
  const treeG = G(d.fg);
  E('rect', { x: -360, y: -235, width: 720, height: 470, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: IBPSY.accent, 'stroke-width': 4 }, treeG);
  T(treeG, 0, -190, 'EXPERIMENT DESIGN TREE  (4 BRANCHES)', { size: 22.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Root node
  E('rect', { x: -135, y: -162, width: 270, height: 44, rx: 12, fill: '#5B21B6', stroke: '#FFE45C', 'stroke-width': 2.5 }, treeG);
  T(treeG, 0, -133, 'EXPERIMENTAL METHODS', { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  const branches = [
    ['TRUE (LAB)', 'Manipulates IV tightly\n+ Random allocation\n+ Controlled confounds\n✓ High internal validity\n− Low ecological realism', '#56D69B', -266],
    ['FIELD', 'IV manipulated in natural\neveryday site (canteen)\n+ Real-world behaviour\n✓ High ecological validity\n− Harder control/consent', '#38BDF8', -89],
    ['QUASI', 'Pre-existing trait IV\n(age, diagnosis, bilingual)\n✗ NO random allocation!\n− Group confounds\n− Weaker Causality', '#FB923C', 89],
    ['NATURAL', 'IV shifts naturally\noutside control\n(policy / disaster)\n✓ Natural realism\n✗ Zero allocation control', '#F472B6', 266],
  ].map(([hd, body, col, cx]) => {
    E('path', { d: `M0,-118 L0,-92 L${cx},-92 L${cx},-66`, fill: 'none', stroke: col, 'stroke-width': 3 }, treeG);
    const bg = G(treeG); tr(bg, cx, 66);
    E('rect', { x: -84, y: -130, width: 168, height: 274, rx: 14, fill: 'rgba(15,23,42,0.94)', stroke: col, 'stroke-width': 3 }, bg);
    E('rect', { x: -84, y: -130, width: 168, height: 38, rx: 12, fill: col }, bg);
    T(bg, 0, -105, hd, { size: 15.5, weight: 800, anchor: 'middle', fill: '#0F172A' });
    T(bg, 0, -64, body, { size: 12.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB, lh: 24 });
    return bg;
  });

  // 3. Quasi-Experiment Warning Stamp ('quasitrap')
  const quasiC = ibpsyCard(d.fg,
    '**QUASI-EXPERIMENT TRAP:**\nComparing **teenagers vs adults** uses a **pre-existing trait** as the IV — you **cannot randomly allocate** someone\'s age, so pre-existing differences weaken **Causality**!',
    { w: 700, size: 24, tab: 'NO RANDOM ALLOCATION', tabCol: '#C2410C', stroke: '#FB923C', boldFill: '#FFE45C' });
  const qStamp = ibpsyStamp(d.fg, 'QUASI ≠ TRUE EXP', '#FB923C');

  // 4. Showpiece 2: Independent-Measures vs Repeated-Measures & AB/BA Counterbalancing ('designs')
  const desG = G(d.fg);
  E('rect', { x: -360, y: -235, width: 720, height: 470, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: IBPSY.accent2, 'stroke-width': 4 }, desG);
  T(desG, 0, -190, 'LO-FI MUSIC vs SILENCE  (N = 24, 20-WORD RECALL)', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left panel: Independent-Measures
  E('rect', { x: -336, y: -156, width: 322, height: 312, rx: 16, fill: 'rgba(124,58,237,0.12)', stroke: '#C084FC', 'stroke-width': 3 }, desG);
  T(desG, -175, -124, 'INDEPENDENT-MEASURES', { size: 18, weight: 800, anchor: 'middle', fill: '#C084FC' });
  E('rect', { x: -245, y: -104, width: 140, height: 34, rx: 8, fill: '#4C1D95', stroke: '#C084FC', 'stroke-width': 2 }, desG);
  T(desG, -175, -81, 'Sample (N = 24)', { size: 15, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  const indL = arrow(desG, -205, -68, -245, -34, { color: '#C084FC', width: 3, head: 10 });
  const indR = arrow(desG, -145, -68, -105, -34, { color: '#C084FC', width: 3, head: 10 });
  E('rect', { x: -320, y: -30, width: 136, height: 56, rx: 10, fill: 'rgba(15,23,42,0.92)', stroke: '#C084FC', 'stroke-width': 2 }, desG);
  T(desG, -252, -6, 'Group 1 (n=12)', { size: 14.5, weight: 800, anchor: 'middle', fill: '#E9D5FF' });
  T(desG, -252, 16, 'Silence only', { size: 14, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  E('rect', { x: -166, y: -30, width: 136, height: 56, rx: 10, fill: 'rgba(15,23,42,0.92)', stroke: '#C084FC', 'stroke-width': 2 }, desG);
  T(desG, -98, -6, 'Group 2 (n=12)', { size: 14.5, weight: 800, anchor: 'middle', fill: '#E9D5FF' });
  T(desG, -98, 16, 'Lo-fi only', { size: 14, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(desG, -175, 58, '+ Zero order effects', { size: 15.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  T(desG, -175, 86, '− Risk: participant variables', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(desG, -175, 118, 'Fix: **Random allocation**\n(or **matched-pairs** pre-test)', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB, lh: 21 });

  // Right panel: Repeated-Measures
  E('rect', { x: 14, y: -156, width: 322, height: 312, rx: 16, fill: 'rgba(20,184,166,0.12)', stroke: '#2DD4BF', 'stroke-width': 3 }, desG);
  T(desG, 175, -124, 'REPEATED-MEASURES', { size: 18, weight: 800, anchor: 'middle', fill: '#2DD4BF' });
  E('rect', { x: 95, y: -104, width: 160, height: 34, rx: 8, fill: '#115E59', stroke: '#2DD4BF', 'stroke-width': 2 }, desG);
  T(desG, 175, -81, 'All 24 do BOTH', { size: 15, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  const repL = arrow(desG, 145, -68, 105, -34, { color: '#2DD4BF', width: 3, head: 10 });
  const repR = arrow(desG, 205, -68, 245, -34, { color: '#2DD4BF', width: 3, head: 10 });
  E('rect', { x: 30, y: -30, width: 136, height: 56, rx: 10, fill: 'rgba(15,23,42,0.92)', stroke: '#2DD4BF', 'stroke-width': 2 }, desG);
  T(desG, 98, -6, 'Half 1 (n=12)', { size: 14.5, weight: 800, anchor: 'middle', fill: '#5EEAD4' });
  T(desG, 98, 16, 'A → B', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: 184, y: -30, width: 136, height: 56, rx: 10, fill: 'rgba(15,23,42,0.92)', stroke: '#2DD4BF', 'stroke-width': 2 }, desG);
  T(desG, 252, -6, 'Half 2 (n=12)', { size: 14.5, weight: 800, anchor: 'middle', fill: '#5EEAD4' });
  T(desG, 252, 16, 'B → A', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(desG, 175, 58, '+ Zero participant variables', { size: 15.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  T(desG, 175, 86, '− Risk: practice / fatigue order', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(desG, 175, 118, 'Fix: **AB / BA counterbalancing**\n+ parallel equivalent word lists', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB, lh: 21 });

  // Asymmetric carryover footer
  T(desG, 0, 198, 'Warning: Counterbalancing fails on **asymmetric carryover** (unlearnable mnemonics)!', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FDE68A', boldFill: '#FF6B6B', font: FB });

  // 5. Worked Example: 20-Student Stroop Practical ('stroop')
  const stroopG = G(d.fg);
  E('rect', { x: -360, y: -200, width: 720, height: 400, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPSY.gold, 'stroke-width': 4 }, stroopG);
  T(stroopG, 0, -154, 'WORKED EXAMPLE · 20-STUDENT STROOP PRACTICAL', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const stroopRows = [
    ['FLAW 1', 'Fixed Congruent → Incongruent order creates **order effects**', '#F87171', -96],
    ['FIX 1', '**AB / BA Counterbalancing** (10 do A→B, 10 do B→A)', '#56D69B', -26],
    ['FLAW 2', 'Predicted outcome + manual timer = **expectancy bias**', '#F87171', 44],
    ['FIX 2', '**Standardised** computerised ms timing + **concealed aim**', '#56D69B', 114],
  ].map(([tag, desc, col, yy]) => {
    const r = G(stroopG); tr(r, 0, yy);
    E('rect', { x: -332, y: -24, width: 112, height: 48, rx: 10, fill: 'rgba(245,183,49,0.16)', stroke: col, 'stroke-width': 2.2 }, r);
    T(r, -276, 7, tag, { size: 17.5, weight: 800, anchor: 'middle', fill: col });
    T(r, -204, 7, desc, { size: 18, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
    return r;
  });
  stroopG.step = n => stroopRows.forEach((r, i) => op(r, clamp(n - i)));
  stroopG.step(4);

  // 6. Single-Blind vs Double-Blind ('blinding')
  const blindG = ibpsyCompare(d.fg,
    { title: 'SINGLE-BLIND', col: '#38BDF8',
      body: '• **Participants** do not know their condition\n• Cuts **demand characteristics** (guessing the aim) & placebo expectancy\n• Researcher still knows group' },
    { title: 'DOUBLE-BLIND', col: '#56D69B',
      body: '• **Neither** participants **nor** data-collecting researcher know assignment\n• Also blocks **researcher expectancy bias**\n• Gold standard in placebo clinical RCTs!' },
    { w: 720 });

  d.shot(0, { set: 'room', cast: { dr_bose: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('tree') - 0.05, { set: 'stage', cast: { method: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('quasitrap') - 0.05, { set: 'room', cast: { maya12: { x: 205, y: 495, s: 0.95, mood: 'shock' } } })
    .shot(at('designs') - 0.05, { set: 'stage', cast: { schema: { x: 205, y: 465, s: 0.96, mood: 'smug' } } })
    .shot(at('stroop') - 0.05, { set: 'stage', cast: { method: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('blinding') - 0.05, { conf: 'synapse', cast: { synapse: { x: 235, y: 445, s: 1.0, mood: 'happy' } } });

  d.pop(prG, at('practicals') + 0.06, end('practicals') + 0.2, 780, 385);
  d.pop(treeG, at('tree') + 0.06, end('tree') + 0.2, 780, 385);
  d.pop(quasiC, at('quasitrap') + 0.06, end('quasitrap') + 0.2, 780, 310);
  d.pop(qStamp, mid('quasitrap', 0.35), end('quasitrap') + 0.2, 780, 520);
  d.pop(desG, at('designs') + 0.06, end('designs') + 0.2, 780, 385);
  d.pop(stroopG, at('stroop') + 0.06, end('stroop') + 0.2, 780, 385);
  d.pop(blindG, at('blinding') + 0.06, end('blinding') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('practicals') && t <= end('practicals') + 0.3) {
      prTiles.forEach((tg, i) => op(tg, P(t, at('practicals') + 0.2 + i * 0.3, 0.35, pop)));
    }
    if (t >= at('tree') && t <= end('tree') + 0.3) {
      branches.forEach((bg, i) => op(bg, P(t, at('tree') + 0.25 + i * 1.1, 0.42, pop)));
    }
    if (t >= at('quasitrap') && t < at('designs')) {
      qStamp.set(P(t, mid('quasitrap', 0.35), 0.35, linear));
    }
    if (t >= at('designs') && t <= end('designs') + 0.3) {
      const p1 = P(t, at('designs') + 0.4, 0.7, easeOut);
      indL.set(p1); indR.set(p1);
      const p2 = P(t, mid('designs', 0.45), 0.7, easeOut);
      repL.set(p2); repR.set(p2);
    }
    if (t >= at('stroop') && t <= end('stroop') + 0.3) {
      stroopG.step(1 + 3.5 * clamp((t - at('stroop')) / Math.max(1, end('stroop') - at('stroop'))));
    }
  };
});

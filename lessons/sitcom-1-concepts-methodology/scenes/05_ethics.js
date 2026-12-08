/* Scene 5: 1.5 Ethical Responsibility, Russell & Burch's 3Rs & Paper 2 Unseen-Study Evaluation.
   Showpiece 1: Ethics 6-Shield Checklist (Informed Consent, Deception & Debriefing, Right to Withdraw,
   Protection from Harm, Anonymity vs Confidentiality, Vulnerable Populations). Covers Anonymity vs
   Confidentiality + ethical mall redesign, Russell & Burch's 3Rs (1959) (Replacement, Reduction 60->28,
   Refinement), Showpiece 2: Paper 2 Section B C-E-I-M Blueprint, Year 10 Public-Criticism worked critique
   (N=30, -22%), and FA2027 IA Research Proposal checklist. */
scene('ethics', S => {
  const { at, end, mid } = S;
  const d = ibpsyDirector(S);

  d.add('room', ibpsyRoom(d.bg));
  d.add('stage', ibpsyStageBg(d.bg));
  d.who('method'); d.who('maya12'); d.who('synapse'); d.who('dr_bose'); d.who('schema');

  // 1. Showpiece 1: Ethics 6-Shield Checklist ('shields')
  const shG = G(d.fg);
  E('rect', { x: -360, y: -235, width: 720, height: 470, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: IBPSY.gold, 'stroke-width': 4 }, shG);
  T(shG, 0, -190, 'RESPONSIBILITY · THE 6 HUMAN-ETHICS SHIELDS', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const shieldData = [
    ['1. INFORMED CONSENT', 'Aims, risks, rights upfront;\nminors = parental + assent', '#56D69B', -222, -64],
    ['2. DECEPTION & DEBRIEF', 'Essential low-risk ONLY;\nNEVER excuses severe harm!', '#FB923C', 0, -64],
    ['3. RIGHT TO WITHDRAW', 'Stop anytime without penalty\n+ withdraw data afterward', '#38BDF8', 222, -64],
    ['4. PROTECTION FROM HARM', 'Risk ≤ everyday life;\nmonitor & signpost support', '#F472B6', -222, 108],
    ['5. ANON vs CONFIDENTIAL', 'Pseudonyms = confidential,\nNOT anonymous to coder!', '#C084FC', 0, 108],
    ['6. VULNERABLE GROUPS', 'Extra safeguards for minors,\npatients & subordinates', '#FBBF24', 222, 108],
  ];
  const shields = shieldData.map(([hd, desc, col, cx, cy]) => {
    const sg = G(shG); tr(sg, cx, cy);
    // Shield emblem at top-center + card body
    E('rect', { x: -104, y: -74, width: 208, height: 148, rx: 16, fill: 'rgba(15,23,42,0.94)', stroke: col, 'stroke-width': 3 }, sg);
    E('path', { d: 'M0,-62 L18,-53 L15,-34 L0,-25 L-15,-34 L-18,-53 Z', fill: col, stroke: '#0F172A', 'stroke-width': 2 }, sg);
    T(sg, 0, -4, hd, { size: 13.5, weight: 800, anchor: 'middle', fill: col });
    T(sg, 0, 26, desc, { size: 13.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB, lh: 20 });
    return sg;
  });

  // 2. Anonymity vs Confidentiality + Ethical Mall Redesign ('anon')
  const anG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: IBPSY.accent, 'stroke-width': 4 }, anG);
  T(anG, 0, -184, 'ANONYMITY vs CONFIDENTIALITY & ETHICAL REDESIGN', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: -328, y: -152, width: 316, height: 152, rx: 14, fill: 'rgba(56,189,248,0.12)', stroke: '#38BDF8', 'stroke-width': 2.8 }, anG);
  T(anG, -170, -118, 'ANONYMITY', { size: 19, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(anG, -170, -80, 'Not even the researcher can\nlink responses to a person\n(e.g. nameless online survey)', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB, lh: 24 });

  E('rect', { x: 12, y: -152, width: 316, height: 152, rx: 14, fill: 'rgba(192,132,252,0.12)', stroke: '#C084FC', 'stroke-width': 2.8 }, anG);
  T(anG, 170, -118, 'CONFIDENTIALITY', { size: 19, weight: 800, anchor: 'middle', fill: '#C084FC' });
  T(anG, 170, -80, 'Identity is known (interviews)\nbut shielded via pseudonyms\n& secure encrypted storage', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB, lh: 24 });

  // Mall covert filming redesign box
  E('rect', { x: -328, y: 24, width: 656, height: 178, rx: 16, fill: 'rgba(15,23,42,0.94)', stroke: '#56D69B', 'stroke-width': 3 }, anG);
  T(anG, 0, 58, 'MAYA\'S BYSTANDER PROPOSAL FIX', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(anG, 0, 96, '✗  Covertly filming shocked mall teens at fake chest-clutching collapse', { size: 16, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(anG, 0, 128, '    (Harm + no consent + minors + zero debriefing for walkers-by!)', { size: 14.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(anG, 0, 168, '✓  Consenting **video vignette** or harmless **leaflet drop** + full debriefing!', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });

  // 3. Russell & Burch's 3Rs (1959) ('threers')
  const r3G = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: '#56D69B', 'stroke-width': 4 }, r3G);
  T(r3G, 0, -184, 'ANIMAL ETHICS · RUSSELL & BURCH\'S 3Rs (1959)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const rCards = [
    ['1. REPLACEMENT', 'Use non-animal methods:\nhuman fMRI / EEG,\nmodels, or cell cultures', '#38BDF8', -222],
    ['2. REDUCTION', 'Cut animal numbers\nvia power analysis\n(rodents **60 → 28**)', '#56D69B', 0],
    ['3. REFINEMENT', 'Lower pain & lift welfare:\nrunning wheels, nesting,\nanalgesia & endpoints', '#C084FC', 222],
  ].map(([hd, desc, col, cx]) => {
    const rg = G(r3G); tr(rg, cx, 10);
    E('rect', { x: -102, y: -140, width: 204, height: 280, rx: 16, fill: 'rgba(15,23,42,0.94)', stroke: col, 'stroke-width': 3 }, rg);
    E('circle', { cx: 0, cy: -84, r: 30, fill: col }, rg);
    T(rg, 0, -74, 'R', { size: 30, weight: 800, anchor: 'middle', fill: '#0F172A' });
    T(rg, 0, -24, hd, { size: 15, weight: 800, anchor: 'middle', fill: col });
    T(rg, 0, 14, desc, { size: 14, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB, lh: 23 });
    return rg;
  });
  T(r3G, 0, 192, 'Applied whenever biological psychology evaluates non-human animal research!', { size: 16, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // 4. Showpiece 2: Paper 2 Section B C-E-I-M Blueprint ('ceim')
  const ceimG = G(d.fg);
  E('rect', { x: -360, y: -230, width: 720, height: 460, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: IBPSY.accent2, 'stroke-width': 4 }, ceimG);
  T(ceimG, 0, -184, 'PAPER 2 SECTION B · C–E–I–M BLUEPRINT', { size: 22.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(ceimG, 0, -150, 'Evaluate unseen studies through ≥ 2 Core Concepts in every paragraph:', { size: 16.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  const ceBoxes = [
    ['C', 'CONCEPT', 'Name Core Concept\n& specific issue\nexplicitly', '#C084FC', -255],
    ['E', 'EVIDENCE', 'Quote sample,\ntask or data from\nunseen stimulus', '#38BDF8', -85],
    ['I', 'IMPACT', 'Trace exact effect\non validity, bias\nor ethics', '#56D69B', 85],
    ['M', 'MODIFY', 'Propose realistic\nfix + weigh its\nnew trade-off!', '#FBBF24', 255],
  ].map(([lt, hd, desc, col, cx], i) => {
    const cg = G(ceimG); tr(cg, cx, -12);
    E('rect', { x: -75, y: -112, width: 150, height: 224, rx: 16, fill: 'rgba(15,23,42,0.94)', stroke: col, 'stroke-width': 3 }, cg);
    E('circle', { cx: 0, cy: -66, r: 26, fill: col }, cg);
    T(cg, 0, -57, lt, { size: 28, weight: 800, anchor: 'middle', fill: '#0F172A' });
    T(cg, 0, -14, hd, { size: 16, weight: 800, anchor: 'middle', fill: col });
    T(cg, 0, 18, desc, { size: 14, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB, lh: 22 });
    return cg;
  });
  const ceArrs = [
    arrow(ceimG, -178, -12, -162, -12, { color: '#FFE45C', width: 3.5, head: 10 }),
    arrow(ceimG, -8, -12, 8, -12, { color: '#FFE45C', width: 3.5, head: 10 }),
    arrow(ceimG, 162, -12, 178, -12, { color: '#FFE45C', width: 3.5, head: 10 }),
  ];
  E('rect', { x: -330, y: 126, width: 660, height: 74, rx: 14, fill: 'rgba(245,183,49,0.12)', stroke: IBPSY.gold, 'stroke-width': 2.5 }, ceimG);
  T(ceimG, 0, 158, 'Every fix carries a **trade-off** (e.g. overt observation protects **Responsibility**', { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(ceimG, 0, 186, 'but risks Hawthorne reactivity; lab RCT lifts **Causality** but lowers realism)!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', boldFill: '#56D69B', font: FB });

  // 5. Worked Paper 2 Critique: Year 10 Public-Criticism Quiz ('year10')
  const y10G = G(d.fg);
  E('rect', { x: -360, y: -200, width: 720, height: 400, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBPSY.rose, 'stroke-width': 4 }, y10G);
  T(y10G, 0, -154, 'WORKED CRITIQUE · YEAR 10 QUIZ (N = 30, −22%)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const y10Rows = [
    ['STIMULUS', 'Teacher reads **5 lowest scores** aloud; Quiz 2 falls **22%**', '#38BDF8', -96],
    ['RESPONSIB.', 'Minors, **no consent**, public humiliation, **coercion**', '#F472B6', -26],
    ['CAUSALITY', '**No control group** → fatigue or harder Quiz 2 confounds', '#C084FC', 44],
    ['MODIFY', 'Consenting adult lab **RCT**, private feedback (− realism)', '#56D69B', 114],
  ].map(([tag, desc, col, yy]) => {
    const r = G(y10G); tr(r, 0, yy);
    E('rect', { x: -332, y: -24, width: 126, height: 48, rx: 10, fill: 'rgba(240,106,138,0.16)', stroke: col, 'stroke-width': 2.2 }, r);
    T(r, -269, 7, tag, { size: 16, weight: 800, anchor: 'middle', fill: col });
    T(r, -190, 7, desc, { size: 17.5, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
    return r;
  });
  y10G.step = n => y10Rows.forEach((r, i) => op(r, clamp(n - i)));
  y10G.step(4);

  // 6. FA2027 IA Research Proposal Checklist ('iarule')
  const iaC = ibpsyCard(d.fg,
    '**FA2027 IB PSYCHOLOGY IA · RESEARCH PROPOSAL CHECKLIST**\n• Hypothetical design using **1 of 4 Class Practicals** (E–S–I–O)\n• Maximum **2,200 words** · **24 marks**\n• Include **≥ 5-item data collection tool** in appendix + full ethics\n• **ZERO participant recruitment · ZERO data collection!**',
    { w: 710, size: 23.5, tab: 'LOCK IN THE FA2027 IA RULE', tabCol: '#0F766E', stroke: IBPSY.accent2, boldFill: '#FFE45C' });

  d.shot(0, { set: 'stage', cast: { method: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('anon') - 0.05, { set: 'room', cast: { maya12: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('threers') - 0.05, { set: 'stage', cast: { synapse: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('ceim') - 0.05, { set: 'stage', cast: { dr_bose: { x: 205, y: 495, s: 0.95, mood: 'smug' } } })
    .shot(at('year10') - 0.05, { set: 'stage', cast: { schema: { x: 205, y: 465, s: 0.96, mood: 'annoyed' } } })
    .shot(at('iarule') - 0.05, { conf: 'method', cast: { method: { x: 235, y: 445, s: 1.0, mood: 'smug' } } });

  d.pop(shG, at('shields') + 0.06, end('shields') + 0.2, 780, 385);
  d.pop(anG, at('anon') + 0.06, end('anon') + 0.2, 780, 385);
  d.pop(r3G, at('threers') + 0.06, end('threers') + 0.2, 780, 385);
  d.pop(ceimG, at('ceim') + 0.06, end('ceim') + 0.2, 780, 385);
  d.pop(y10G, at('year10') + 0.06, end('year10') + 0.2, 780, 385);
  d.pop(iaC, at('iarule') + 0.06, end('iarule') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('shields') && t <= end('shields') + 0.3) {
      shields.forEach((sg, i) => op(sg, P(t, at('shields') + 0.2 + i * 0.65, 0.38, pop)));
    }
    if (t >= at('threers') && t <= end('threers') + 0.3) {
      rCards.forEach((rg, i) => op(rg, P(t, at('threers') + 0.25 + i * 1.1, 0.4, pop)));
    }
    if (t >= at('ceim') && t <= end('ceim') + 0.3) {
      ceBoxes.forEach((cg, i) => op(cg, P(t, at('ceim') + 0.2 + i * 0.65, 0.38, pop)));
      ceArrs.forEach((ar, i) => ar.set(P(t, at('ceim') + 0.6 + i * 0.65, 0.35, easeOut)));
    }
    if (t >= at('year10') && t <= end('year10') + 0.3) {
      y10G.step(1 + 3.5 * clamp((t - at('year10')) / Math.max(1, end('year10') - at('year10'))));
    }
  };
});

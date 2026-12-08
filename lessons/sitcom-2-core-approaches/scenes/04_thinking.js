/* Scene 4: 2.4 Dual-Process, Heuristics & Biases.
   Covers Bat & Ball $0.10 vs $0.05 algebra reveal, Showpiece 1: Dual-Process System 1 vs System 2
   functional comparator, Availability vs Representativeness (Letter-K 1973, Linda 1983 85%),
   Anchoring (Wheel 10/65 -> 25%/45%, Englich 2006) & Confirmation Bias (Wason 1966 E,K,4,7),
   Showpiece 2: Prospect Theory Value Curve & Asian Disease (1981: 72% vs 78%), and Showpiece 3:
   Talarico & Rubin (2003) 9/11 Flashbulb Memory Accuracy vs Confidence longitudinal graph. */
scene('thinking', S => {
  const { at, end, mid } = S;
  const d = ibpsyDirector(S);

  d.add('room', ibpsyRoom(d.bg));
  d.add('stage', ibpsyStageBg(d.bg));
  d.who('schema'); d.who('dr_bose'); d.who('method'); d.who('maya12'); d.who('synapse');

  // 1. Bat & Ball Algebra Check ('batball')
  const bbG = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: IBPSY.gold, 'stroke-width': 4 }, bbG);
  T(bbG, 0, -174, 'THE BAT & BALL PUZZLE · SYSTEM 1 vs SYSTEM 2', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(bbG, 0, -138, 'Bat + Ball = $1.10 total  ·  Bat costs $1.00 MORE than the Ball', { size: 17, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  const bb1 = G(bbG); tr(bb1, -168, 22);
  E('rect', { x: -154, y: -118, width: 308, height: 236, rx: 16, fill: 'rgba(239,68,68,0.14)', stroke: '#FF6B6B', 'stroke-width': 3 }, bb1);
  T(bb1, 0, -80, '✗ SYSTEM 1 GUT', { size: 20, weight: 800, anchor: 'middle', fill: '#FF6B6B' });
  T(bb1, 0, -32, 'Ball = $0.10', { size: 28, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(bb1, 0, 16, 'Then Bat = $1.10\nTotal = $1.20 (WRONG!)', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB, lh: 26 });
  T(bb1, 0, 86, 'Fast subtraction shortcut', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });

  const bb2 = G(bbG); tr(bb2, 168, 22);
  E('rect', { x: -154, y: -118, width: 308, height: 236, rx: 16, fill: 'rgba(34,197,94,0.14)', stroke: '#56D69B', 'stroke-width': 3 }, bb2);
  T(bb2, 0, -80, '✓ SYSTEM 2 CHECK', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(bb2, 0, -32, 'Ball = $0.05', { size: 28, weight: 800, anchor: 'middle', fill: '#86EFAC' });
  T(bb2, 0, 16, 'x + (x + 1.00) = 1.10\nBat = $1.05 · Total = $1.10', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB, lh: 26 });
  T(bb2, 0, 86, 'Deliberate algebraic override', { size: 14.5, weight: 700, anchor: 'middle', fill: '#86EFAC', font: FB });

  // 2. Showpiece 1: Dual-Process Comparator ('dual')
  const dpG = G(d.fg);
  E('rect', { x: -360, y: -235, width: 720, height: 470, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: IBPSY.sky, 'stroke-width': 4 }, dpG);
  T(dpG, 0, -192, 'DUAL-PROCESS MODEL  (KAHNEMAN & TVERSKY)', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // System 1 box
  E('rect', { x: -328, y: -162, width: 656, height: 118, rx: 16, fill: 'rgba(251,146,60,0.16)', stroke: '#FB923C', 'stroke-width': 3 }, dpG);
  T(dpG, -304, -126, 'SYSTEM 1 · Fast, Automatic, Parallel & Heuristic-Driven', { size: 18.5, weight: 800, fill: '#FDBA74' });
  T(dpG, -304, -96, '• Low cognitive load, intuitive "gut feel" pattern recognition\n• Relies on **heuristics** (mental shortcuts) → predictable systematic **Bias**', { size: 15.5, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB, lh: 24 });

  // Bidirectional arrows
  const aS12 = arrow(dpG, -120, -40, -120, 14, { color: '#FB923C', width: 4, head: 11 });
  T(dpG, -225, -8, 'Intuitive proposal', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FDBA74' });
  const aS21 = arrow(dpG, 120, 14, 120, -40, { color: '#38BDF8', width: 4, head: 11 });
  T(dpG, 228, -8, 'Deliberate override', { size: 14.5, weight: 800, anchor: 'middle', fill: '#7DD3FC' });

  // System 2 box
  E('rect', { x: -328, y: 18, width: 656, height: 118, rx: 16, fill: 'rgba(56,189,248,0.16)', stroke: '#38BDF8', 'stroke-width': 3 }, dpG);
  T(dpG, -304, 54, 'SYSTEM 2 · Slow, Effortful, Serial & Analytical', { size: 18.5, weight: 800, fill: '#7DD3FC' });
  T(dpG, -304, 84, '• Checks base rates, logic & expected value (recruits PFC executive networks)\n• High working-memory load → easily fatigued into endorsing System 1!', { size: 15.5, weight: 700, fill: '#FFFFFF', boldFill: '#5EEAD4', font: FB, lh: 24 });

  // Anti-hemisphere warning banner
  const hemiBox = E('rect', { x: -328, y: 154, width: 656, height: 58, rx: 12, fill: 'rgba(239,68,68,0.2)', stroke: '#FF6B6B', 'stroke-width': 3 }, dpG);
  T(dpG, 0, 190, 'EXAM TRAP: Functional cognitive modes — NOT left vs right brain hemispheres!', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });

  // 3. Availability vs Representativeness ('heuristics')
  const hCmp = ibpsyCompare(d.fg,
    { title: 'AVAILABILITY HEURISTIC', col: '#FB923C',
      body: '• Odds judged by **vivid recall ease**\n• **Tversky & Kahneman (1973):** pick 1st-letter K over 3rd-letter K\n• Fact: 3rd-letter K is **2×** commoner!' },
    { title: 'REPRESENTATIVENESS', col: '#C084FC',
      body: '• Matches **prototype**, ignores base rates\n• **Linda Problem (1983):** **85%** picked "feminist bank teller"\n• Conjunction fallacy: **P(A ∩ B) ≤ P(A)**' },
    { w: 720 });

  // 4. Anchoring & Confirmation Bias ('anchorconf')
  const acG = G(d.fg);
  E('rect', { x: -360, y: -230, width: 720, height: 460, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: IBPSY.gold, 'stroke-width': 4 }, acG);
  T(acG, 0, -184, 'ANCHORING & CONFIRMATION BIAS', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left half: Anchoring
  E('rect', { x: -332, y: -146, width: 320, height: 344, rx: 16, fill: 'rgba(56,189,248,0.12)', stroke: '#38BDF8', 'stroke-width': 3 }, acG);
  T(acG, -172, -108, 'ANCHORING BIAS', { size: 19, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(acG, -172, -76, 'Tversky & Kahneman (1974)\nRigged Wheel → UN African %', { size: 14.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB, lh: 20 });
  E('rect', { x: -306, y: -32, width: 124, height: 74, rx: 12, fill: 'rgba(15,23,42,0.9)', stroke: '#38BDF8', 'stroke-width': 2 }, acG);
  T(acG, -244, -2, 'Wheel: 10', { size: 15, weight: 800, anchor: 'middle', fill: '#94A3B8' });
  T(acG, -244, 28, '25%', { size: 24, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  E('rect', { x: -162, y: -32, width: 124, height: 74, rx: 12, fill: 'rgba(15,23,42,0.9)', stroke: '#FB923C', 'stroke-width': 2 }, acG);
  T(acG, -100, -2, 'Wheel: 65', { size: 15, weight: 800, anchor: 'middle', fill: '#94A3B8' });
  T(acG, -100, 28, '45%', { size: 24, weight: 800, anchor: 'middle', fill: '#FDBA74' });
  T(acG, -172, 84, '**Englich et al. (2006):**\nExperienced German judges\ngave longer prison sentences\nafter a rigged high die!', { size: 14.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB, lh: 21 });

  // Right half: Confirmation Bias (Wason 4-card task)
  E('rect', { x: 12, y: -146, width: 320, height: 344, rx: 16, fill: 'rgba(192,132,252,0.12)', stroke: '#C084FC', 'stroke-width': 3 }, acG);
  T(acG, 172, -108, 'CONFIRMATION BIAS', { size: 19, weight: 800, anchor: 'middle', fill: '#E9D5FF' });
  T(acG, 172, -76, 'Wason (1966) Four-Card Task\nRule: Vowel → Even Number', { size: 14.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB, lh: 20 });

  const wCards = [['E', true], ['K', false], ['4', false], ['7', true]].map(([ch, ok], i) => {
    const cx = 64 + i * 72;
    const cg = G(acG); tr(cg, cx, 8);
    const rEl = E('rect', { x: -28, y: -38, width: 56, height: 76, rx: 10, fill: ok ? 'rgba(34,197,94,0.25)' : 'rgba(15,23,42,0.9)', stroke: ok ? '#4ADE80' : '#64748B', 'stroke-width': ok ? 3.5 : 2 }, cg);
    T(cg, 0, 12, ch, { size: 30, weight: 800, anchor: 'middle', fill: ok ? '#86EFAC' : '#CBD5E1' });
    return { rEl, ok };
  });
  T(acG, 172, 84, '**< 10%** correctly turn **E** & **7**\n(falsification test)!\nMost turn E & 4 (verification)', { size: 15, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#4ADE80', font: FB, lh: 22 });

  // 5. Showpiece 2: Prospect Theory Value Curve & Asian Disease ('framing')
  const frG = G(d.fg);
  E('rect', { x: -360, y: -235, width: 720, height: 470, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: '#4ADE80', 'stroke-width': 4 }, frG);
  T(frG, 0, -192, 'PROSPECT THEORY · ASIAN DISEASE PROBLEM (1981)', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(frG, 0, -162, 'N = 600 at risk · Identical Expected Value: EV = 200 saved = (1/3) × 600', { size: 15, weight: 800, anchor: 'middle', fill: '#5EEAD4', font: FB });

  // Axes centered at (0, 6)
  E('line', { x1: -295, y1: 6, x2: 295, y2: 6, stroke: '#94A3B8', 'stroke-width': 2.5 }, frG);
  E('line', { x1: 0, y1: -128, x2: 0, y2: 150, stroke: '#94A3B8', 'stroke-width': 2.5 }, frG);
  T(frG, 290, 26, 'GAINS (+)', { size: 14, weight: 800, anchor: 'end', fill: '#4ADE80' });
  T(frG, -290, -8, 'LOSSES (−)', { size: 14, weight: 800, anchor: 'start', fill: '#FF6B6B' });
  T(frG, 10, -118, 'Subjective Value', { size: 13.5, weight: 700, fill: '#CBD5E1' });

  // Concave gain curve & ~2x steeper loss curve (cleanly separated from callout boxes)
  const gCurve = E('path', { d: 'M0,6 C34,-68 120,-108 282,-124', fill: 'none', stroke: '#4ADE80', 'stroke-width': 5, 'stroke-linecap': 'round', pathLength: 1, 'stroke-dasharray': '1 1' }, frG);
  const lCurve = E('path', { d: 'M0,6 C-22,74 -70,126 -282,146', fill: 'none', stroke: '#FF6B6B', 'stroke-width': 5.5, 'stroke-linecap': 'round', pathLength: 1, 'stroke-dasharray': '1 1' }, frG);

  // Badges positioned cleanly in open space without touching curves
  const gainB = G(frG); tr(gainB, 178, -42);
  E('rect', { x: -116, y: -36, width: 232, height: 72, rx: 12, fill: 'rgba(15,23,42,0.92)', stroke: '#4ADE80', 'stroke-width': 2.5 }, gainB);
  T(gainB, 0, -8, 'GAIN FRAME: 72%', { size: 16.5, weight: 800, anchor: 'middle', fill: '#86EFAC' });
  T(gainB, 0, 16, 'Risk-averse sure (200 saved)', { size: 14, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  const lossB = G(frG); tr(lossB, -180, 68);
  E('rect', { x: -122, y: -42, width: 244, height: 84, rx: 12, fill: 'rgba(15,23,42,0.92)', stroke: '#FF6B6B', 'stroke-width': 2.5 }, lossB);
  T(lossB, 0, -14, 'LOSS FRAME: 78%', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(lossB, 0, 10, 'Risk-seeking gamble (400 die)', { size: 13.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(lossB, 0, 30, 'Losses loom ~2× larger!', { size: 13.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  T(frG, 0, 196, 'Nuance (**Gigerenzer**): Heuristics are ecologically adaptive speed shortcuts!', { size: 16, weight: 700, anchor: 'middle', fill: '#E2E8F0', boldFill: '#FFE45C', font: FB });

  // 6. Showpiece 3: Talarico & Rubin (2003) Flashbulb Memory Graph ('flashbulb')
  const fbG = G(d.fg);
  E('rect', { x: -360, y: -235, width: 720, height: 470, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: IBPSY.rose, 'stroke-width': 4 }, fbG);
  T(fbG, 0, -192, 'FLASHBULB MEMORIES · TALARICO & RUBIN (2003)', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(fbG, 0, -162, '54 Duke students surveyed 12 Sep 2001 · Re-tested at 1, 6 & 32 weeks', { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  E('line', { x1: -245, y1: 102, x2: 265, y2: 102, stroke: '#F8FAFC', 'stroke-width': 3.5 }, fbG);
  E('line', { x1: -245, y1: 102, x2: -245, y2: -120, stroke: '#F8FAFC', 'stroke-width': 3.5 }, fbG);
  [['Day 1', -210], ['1 wk', -60], ['6 wks', 90], ['32 wks', 240]].forEach(([lb, x]) => T(fbG, x, 130, lb, { size: 14.5, weight: 800, anchor: 'middle', fill: '#CBD5E1' }));
  const fbYL = G(fbG); tr(fbYL, -280, -8, 1, -90);
  T(fbYL, 0, 0, 'Score / Rating', { size: 15.5, weight: 800, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Flat-high confidence vs equally decaying accuracy lines
  const confLine = E('path', { d: 'M-210,-96 L-60,-92 L90,-88 L240,-84', fill: 'none', stroke: '#FFE45C', 'stroke-width': 5, 'stroke-linecap': 'round', pathLength: 1, 'stroke-dasharray': '1 1' }, fbG);
  const acc911 = E('path', { d: 'M-210,-86 L-60,-22 L90,26 L240,56', fill: 'none', stroke: '#EC4899', 'stroke-width': 5, 'stroke-linecap': 'round', pathLength: 1, 'stroke-dasharray': '1 1' }, fbG);
  const accDay = E('path', { d: 'M-210,-80 L-60,-18 L90,32 L240,62', fill: 'none', stroke: '#38BDF8', 'stroke-width': 4, 'stroke-dasharray': '8 6', 'stroke-linecap': 'round' }, fbG);

  T(fbG, 244, -102, '9/11 Confidence & Vividness (HIGH!)', { size: 14.5, weight: 800, anchor: 'end', fill: '#FFE45C' });
  T(fbG, 244, -18, '9/11 Factual Consistency (decays)', { size: 14, weight: 800, anchor: 'end', fill: '#F472B6' });
  T(fbG, 244, 88, 'Everyday Memory Consistency (identical!)', { size: 14, weight: 800, anchor: 'end', fill: '#7DD3FC' });

  E('rect', { x: -328, y: 148, width: 656, height: 64, rx: 12, fill: 'rgba(15,23,42,0.94)', stroke: '#EC4899', 'stroke-width': 2.5 }, fbG);
  T(fbG, 0, 177, 'Refutes **Brown & Kulik (1977)** photographic "Now Print!" claim:', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#F472B6', font: FB });
  T(fbG, 0, 200, 'Emotion inflates **metamemory certainty**, NOT objective accuracy (**Measurement & Bias**)!', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  d.shot(0, { set: 'stage', cast: { schema: { x: 205, y: 465, s: 0.96, mood: 'smug' } } })
    .shot(at('dual') - 0.05, { set: 'room', cast: { dr_bose: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('heuristics') - 0.05, { conf: 'schema', cast: { schema: { x: 235, y: 445, s: 1.0, mood: 'happy' } } })
    .shot(at('anchorconf') - 0.05, { set: 'stage', cast: { method: { x: 205, y: 465, s: 0.96, mood: 'smug' } } })
    .shot(at('framing') - 0.05, { set: 'stage', cast: { maya12: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('flashbulb') - 0.05, { set: 'stage', cast: { synapse: { x: 205, y: 465, s: 0.96, mood: 'smug' } } });

  d.pop(bbG, at('batball') + 0.06, end('batball') + 0.2, 780, 385);
  d.pop(dpG, at('dual') + 0.06, end('dual') + 0.2, 780, 385);
  d.pop(hCmp, at('heuristics') + 0.06, end('heuristics') + 0.2, 780, 385);
  d.pop(acG, at('anchorconf') + 0.06, end('anchorconf') + 0.2, 780, 385);
  d.pop(frG, at('framing') + 0.06, end('framing') + 0.2, 780, 385);
  d.pop(fbG, at('flashbulb') + 0.06, end('flashbulb') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('batball') && t <= end('batball') + 0.3) {
      op(bb1, P(t, at('batball') + 0.3, 0.4, pop));
      op(bb2, P(t, mid('batball', 0.45), 0.45, pop));
    }
    if (t >= at('dual') && t <= end('dual') + 0.3) {
      aS12.set(P(t, at('dual') + 0.6, 0.6, easeOut));
      aS21.set(P(t, mid('dual', 0.4), 0.6, easeOut));
      attr(hemiBox, 'stroke-width', 2.6 + 2 * wave(t, 1.0));
    }
    if (t >= at('anchorconf') && t <= end('anchorconf') + 0.3) {
      wCards.forEach(({ rEl, ok }) => { if (ok) attr(rEl, 'stroke-width', 3 + 2.2 * wave(t, 1.0)); });
    }
    if (t >= at('framing') && t <= end('framing') + 0.3) {
      gCurve.setAttribute('stroke-dashoffset', (1 - P(t, at('framing') + 0.3, 1.0, easeOut)).toFixed(4));
      lCurve.setAttribute('stroke-dashoffset', (1 - P(t, mid('framing', 0.32), 1.0, easeOut)).toFixed(4));
      op(gainB, P(t, at('framing') + 0.8, 0.4, pop));
      op(lossB, P(t, mid('framing', 0.45), 0.4, pop));
    }
    if (t >= at('flashbulb') && t <= end('flashbulb') + 0.3) {
      const pF = P(t, mid('flashbulb', 0.3), 1.4, easeOut);
      confLine.setAttribute('stroke-dashoffset', (1 - pF).toFixed(4));
      acc911.setAttribute('stroke-dashoffset', (1 - pF).toFixed(4));
      op(accDay, pF);
    }
  };
});

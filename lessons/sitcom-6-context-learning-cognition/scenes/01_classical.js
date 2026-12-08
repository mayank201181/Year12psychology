/* Scene 1: 6.1 Classical Conditioning & Bio Limits.
   Showpiece 1: Animated 3-Stage Pavlovian Conditioning Diagram (UCS/UCR/NS -> CS/CR).
   Showpiece 2: Animated Acquisition -> Extinction (inhibitory learning, NOT erasure) ->
   Spontaneous Recovery curve + Generalization vs Discrimination.
   Clinical Oncology anticipatory nausea worked example, Watson & Rayner (1920) Little Albert
   ethics/Measurement audit, and Garcia & Koelling (1966) biological preparedness grid. */
scene('classical', S => {
  const { at, end, mid } = S;
  const d = ibpsyDirector(S);

  d.add('room', ibpsyRoom(d.bg));
  d.add('stage', ibpsyStageBg(d.bg));
  d.who('dr_bose'); d.who('schema'); d.who('maya12'); d.who('method'); d.who('synapse');

  // 1. Showpiece 1: 3-Stage Pavlovian Conditioning Pipeline ('pavlov')
  const pavG = G(d.fg);
  E('rect', { x: -360, y: -235, width: 720, height: 470, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: IBPSY.accent, 'stroke-width': 4 }, pavG);
  T(pavG, 0, -190, 'CLASSICAL CONDITIONING  (PAVLOV, 1927)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const box = (p, x, y, w, h, title, sub, fill, stroke, tc) => {
    E('rect', { x, y, width: w, height: h, rx: 12, fill, stroke, 'stroke-width': 2.5 }, p);
    T(p, x + w / 2, y + 25, title, { size: 17, weight: 800, anchor: 'middle', fill: tc || '#FFFFFF' });
    if (sub) T(p, x + w / 2, y + 48, sub, { size: 14, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  };

  // Stage 1: Before Conditioning
  const st1 = G(pavG);
  T(st1, -330, -150, '1. BEFORE CONDITIONING (Unlearned Reflex + Neutral Cue)', { size: 15.5, weight: 800, fill: '#C084FC' });
  box(st1, -330, -138, 185, 60, 'UCS', 'Food / Exam threat', 'rgba(124,58,237,0.22)', '#A78BFA', '#E9D5FF');
  const a1a = arrow(st1, -138, -108, -72, -108, { color: '#CBD5E1', width: 3.5, head: 10 });
  box(st1, -64, -138, 175, 60, 'UCR', 'Salivation / Anxiety', 'rgba(34,197,94,0.2)', '#22C55E', '#86EFAC');
  box(st1, 134, -138, 196, 60, 'NS (Tone / Chime)', '→ No target reflex', 'rgba(148,163,184,0.14)', '#94A3B8', '#CBD5E1');

  // Stage 2: Acquisition (Repeated Forward Pairing)
  const st2 = G(pavG);
  T(st2, -330, -44, '2. ACQUISITION (Repeated Forward Pairing: NS right before UCS)', { size: 15.5, weight: 800, fill: '#FBBF24' });
  box(st2, -330, -32, 340, 62, 'NS (Chime / Tone)  +  UCS', 'Predicts biologically potent UCS', 'rgba(245,158,11,0.2)', '#F59E0B', '#FDE68A');
  const a2 = arrow(st2, 18, -1, 92, -1, { color: '#F59E0B', width: 4, head: 11 });
  box(st2, 100, -32, 230, 62, 'UCR (Reflex)', 'Natural involuntary response', 'rgba(34,197,94,0.2)', '#22C55E', '#86EFAC');

  // Stage 3: After Conditioning
  const st3 = G(pavG);
  T(st3, -330, 64, '3. AFTER CONDITIONING (Learned Involuntary Association)', { size: 15.5, weight: 800, fill: '#38BDF8' });
  box(st3, -330, 76, 265, 66, 'CS (Chime / Tone alone)', 'Former NS now predicts UCS', 'rgba(56,189,248,0.2)', '#38BDF8', '#7DD3FC');
  const a3 = arrow(st3, -55, 109, 32, 109, { color: '#38BDF8', width: 4.5, head: 12 });
  box(st3, 40, 76, 290, 66, 'CR (Anticipatory Reflex)', 'Learned involuntary response', 'rgba(45,212,191,0.22)', '#2DD4BF', '#5EEAD4');

  T(pavG, 0, 194, 'Always pair **UCR** with **UCS**, and **CR** with **CS** in IB exam definitions!', { size: 17, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  // 2. Showpiece 2: Animated Extinction & Spontaneous Recovery Curve ('dynamics')
  const dynG = G(d.fg);
  E('rect', { x: -360, y: -235, width: 720, height: 470, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: IBPSY.accent2, 'stroke-width': 4 }, dynG);
  T(dynG, 0, -190, 'ACQUISITION · EXTINCTION · SPONTANEOUS RECOVERY', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Axes
  E('line', { x1: -305, y1: 72, x2: 320, y2: 72, stroke: '#CBD5E1', 'stroke-width': 3 }, dynG);
  E('line', { x1: -305, y1: 72, x2: -305, y2: -145, stroke: '#CBD5E1', 'stroke-width': 3 }, dynG);
  const yC = G(dynG); tr(yC, -332, -36, 1, -90);
  T(yC, 0, 0, 'Strength of CR', { size: 15.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Phase backgrounds
  E('rect', { x: -303, y: -140, width: 196, height: 210, fill: 'rgba(34,197,94,0.08)' }, dynG);
  T(dynG, -205, -120, 'Acquisition', { size: 15, weight: 800, anchor: 'middle', fill: '#86EFAC' });
  T(dynG, -205, -101, '(CS + UCS)', { size: 13, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  E('rect', { x: -107, y: -140, width: 214, height: 210, fill: 'rgba(251,146,60,0.08)' }, dynG);
  T(dynG, 0, -120, 'Extinction', { size: 15, weight: 800, anchor: 'middle', fill: '#FDBA74' });
  T(dynG, 0, -101, '(CS alone)', { size: 13, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  E('rect', { x: 107, y: -140, width: 66, height: 210, fill: 'rgba(148,163,184,0.12)' }, dynG);
  T(dynG, 140, -110, 'Rest', { size: 14, weight: 800, anchor: 'middle', fill: '#94A3B8' });

  E('rect', { x: 173, y: -140, width: 145, height: 210, fill: 'rgba(56,189,248,0.1)' }, dynG);
  T(dynG, 245, -120, 'Spontaneous', { size: 14.5, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(dynG, 245, -101, 'Recovery', { size: 14.5, weight: 800, anchor: 'middle', fill: '#7DD3FC' });

  // Curves (progressive pathLength=1)
  const cAcq = E('path', { d: 'M-303,68 Q-235,-58 -107,-76', fill: 'none', stroke: '#22C55E', 'stroke-width': 5, 'stroke-linecap': 'round', pathLength: 1, 'stroke-dasharray': '1 1' }, dynG);
  const cExt = E('path', { d: 'M-107,-76 Q-20,-54 107,58', fill: 'none', stroke: '#FB923C', 'stroke-width': 5, 'stroke-linecap': 'round', pathLength: 1, 'stroke-dasharray': '1 1' }, dynG);
  const cSp = E('path', { d: 'M173,-18 Q230,8 308,58', fill: 'none', stroke: '#38BDF8', 'stroke-width': 5, 'stroke-linecap': 'round', pathLength: 1, 'stroke-dasharray': '1 1' }, dynG);

  const extNote = chip(dynG, 'Extinction = NEW INHIBITORY LEARNING (not erasure!)', { size: 15.5, fill: '#7C2D12', stroke: '#FB923C', sw: 2, color: '#FDE68A' });
  tr(extNote, 6, 106);

  // Generalization vs Discrimination footer tiles
  E('rect', { x: -334, y: 138, width: 320, height: 74, rx: 12, fill: 'rgba(192,132,252,0.14)', stroke: '#C084FC', 'stroke-width': 2.5 }, dynG);
  T(dynG, -174, 168, 'STIMULUS GENERALIZATION', { size: 15.5, weight: 800, anchor: 'middle', fill: '#E9D5FF' });
  T(dynG, -174, 195, 'Similar cues also elicit the CR', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  E('rect', { x: 14, y: 138, width: 320, height: 74, rx: 12, fill: 'rgba(45,212,191,0.14)', stroke: '#2DD4BF', 'stroke-width': 2.5 }, dynG);
  T(dynG, 174, 168, 'STIMULUS DISCRIMINATION', { size: 15.5, weight: 800, anchor: 'middle', fill: '#5EEAD4' });
  T(dynG, 174, 195, 'Responds ONLY to the specific CS', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  // 3. Clinical Oncology Worked Example ('oncology')
  const oncG = ibpsySteps(d.fg, 'WORKED EXAMPLE · ANTICIPATORY NAUSEA (20–30% CHEMO)', [
    ['UCS', 'Hospital **chemotherapy infusion** (emetic)'],
    ['UCR', 'Unlearned **drug-induced nausea**'],
    ['NS → CS', 'Clinic **lemon disinfectant** (4 visits)'],
    ['CR', '**Anticipatory nausea** in waiting room'],
    ['Generalize', 'Queasiness at **lemon dish soap** at home'],
  ], { w: 720, stroke: IBPSY.rose });

  // 4. Watson & Rayner (1920) Little Albert ('albert')
  const albG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: '#EF4444', 'stroke-width': 4 }, albG);
  T(albG, 0, -180, 'WATSON & RAYNER (1920) · "LITTLE ALBERT"', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -326, y: -152, width: 652, height: 84, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: '#94A3B8', 'stroke-width': 2 }, albG);
  T(albG, 0, -120, '11-month-old feared a **white rat (NS → CS)** via a **steel-bar bang (UCS)**.', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(albG, 0, -90, 'Fear generalized to a **rabbit**, **fur coat**, and furry white stimuli.', { size: 15.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', boldFill: '#FCA5A5', font: FB });

  E('rect', { x: -326, y: -46, width: 312, height: 228, rx: 16, fill: 'rgba(239,68,68,0.12)', stroke: '#EF4444', 'stroke-width': 3 }, albG);
  T(albG, -170, -8, 'RESPONSIBILITY (ETHICS)', { size: 18, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(albG, -170, 32, '• Violated **protection from harm**\n• Infant had no **right to withdraw**\n• Never **debriefed / deconditioned**\n  before leaving the study!', { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB, lh: 28 });

  E('rect', { x: 14, y: -46, width: 312, height: 228, rx: 16, fill: 'rgba(56,189,248,0.12)', stroke: '#38BDF8', 'stroke-width': 3 }, albG);
  T(albG, 170, -8, 'MEASUREMENT LIMITS', { size: 18, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(albG, 170, 32, '• **Single-case** observation (N = 1)\n• Vulnerable to **experimenter bias**\n• Subjective fear ratings lack\n  standardized reliability!', { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#5EEAD4', font: FB, lh: 28 });

  // 5. Garcia & Koelling (1966) Biological Preparedness ('garcia')
  const garG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: IBPSY.emerald, 'stroke-width': 4 }, garG);
  T(garG, 0, -180, 'GARCIA & KOELLING (1966) · BIOLOGICAL PREPAREDNESS', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(garG, 0, -148, 'Evolutionary constraints challenge "anything can be paired with anything"!', { size: 16.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  const gGood = G(garG); tr(gGood, -168, -20);
  E('rect', { x: -152, y: -96, width: 304, height: 192, rx: 16, fill: 'rgba(34,197,94,0.16)', stroke: '#22C55E', 'stroke-width': 3.5 }, gGood);
  T(gGood, 0, -58, 'SWEET WATER + NAUSEA', { size: 17.5, weight: 800, anchor: 'middle', fill: '#86EFAC' });
  T(gGood, 0, -24, '(Radiation-induced illness, hours later)', { size: 14, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  const ck = chip(gGood, '✓  FAST TASTE AVERSION', { size: 17, fill: '#14532D', stroke: '#56D69B', sw: 2.5, color: '#FFFFFF' });
  tr(ck, 0, 26);
  T(gGood, 0, 72, 'Adaptive poison avoidance!', { size: 15, weight: 700, anchor: 'middle', fill: '#86EFAC', font: FB });

  const gBad = G(garG); tr(gBad, 168, -20);
  E('rect', { x: -152, y: -96, width: 304, height: 192, rx: 16, fill: 'rgba(239,68,68,0.14)', stroke: '#EF4444', 'stroke-width': 3.5 }, gBad);
  T(gBad, 0, -58, 'LIGHTS / NOISE + NAUSEA', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(gBad, 0, -24, '(Audiovisual cue paired with illness)', { size: 14, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  const cx = chip(gBad, '✗  FAILED TO LEARN', { size: 17, fill: '#7F1D1D', stroke: '#FF6B6B', sw: 2.5, color: '#FFFFFF' });
  tr(cx, 0, 26);
  T(gBad, 0, 72, 'Not evolutionarily linked to gut illness', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });

  E('rect', { x: -326, y: 112, width: 652, height: 76, rx: 14, fill: 'rgba(15,23,42,0.9)', stroke: '#F5B731', 'stroke-width': 2.5 }, garG);
  T(garG, 0, 144, '**Seligman\'s Biological Preparedness:** Evolution biases organisms to learn', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(garG, 0, 172, 'survival-relevant CS–UCS links swiftly — a **Biological Perspective** check!', { size: 16.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', boldFill: '#56D69B', font: FB });

  d.shot(0, { set: 'room', cast: { dr_bose: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('dynamics') - 0.05, { set: 'stage', cast: { schema: { x: 205, y: 465, s: 0.96, mood: 'smug' } } })
    .shot(at('oncology') - 0.05, { set: 'room', cast: { maya12: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('albert') - 0.05, { conf: 'method', cast: { method: { x: 235, y: 445, s: 1.0, mood: 'annoyed' } } })
    .shot(at('garcia') - 0.05, { set: 'stage', cast: { synapse: { x: 205, y: 465, s: 0.96, mood: 'happy' } } });

  d.pop(pavG, at('pavlov') + 0.06, end('pavlov') + 0.2, 780, 385);
  d.pop(dynG, at('dynamics') + 0.06, end('dynamics') + 0.2, 780, 385);
  d.pop(oncG, at('oncology') + 0.06, end('oncology') + 0.2, 780, 385);
  d.pop(albG, at('albert') + 0.06, end('albert') + 0.2, 780, 385);
  d.pop(garG, at('garcia') + 0.06, end('garcia') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('pavlov') && t <= end('pavlov') + 0.3) {
      op(st1, P(t, at('pavlov') + 0.15, 0.4, pop));
      a1a.set(P(t, at('pavlov') + 0.45, 0.45, easeOut));
      op(st2, P(t, mid('pavlov', 0.35), 0.4, pop));
      a2.set(P(t, mid('pavlov', 0.45), 0.45, easeOut));
      op(st3, P(t, mid('pavlov', 0.65), 0.4, pop));
      a3.set(P(t, mid('pavlov', 0.72), 0.45, easeOut));
    }
    if (t >= at('dynamics') && t <= end('dynamics') + 0.3) {
      cAcq.setAttribute('stroke-dashoffset', (1 - P(t, at('dynamics') + 0.15, 0.9, easeOut)).toFixed(4));
      cExt.setAttribute('stroke-dashoffset', (1 - P(t, mid('dynamics', 0.16), 1.0, easeOut)).toFixed(4));
      cSp.setAttribute('stroke-dashoffset', (1 - P(t, mid('dynamics', 0.42), 0.9, easeOut)).toFixed(4));
      op(extNote, P(t, mid('dynamics', 0.28), 0.4, pop));
    }
    if (t >= at('oncology') && t <= end('oncology') + 0.3) {
      oncG.step(1 + 4.5 * P(t, at('oncology') + 0.2, end('oncology') - at('oncology') - 0.6, linear));
    }
    if (t >= at('garcia') && t <= end('garcia') + 0.3) {
      op(gGood, P(t, at('garcia') + 0.2, 0.45, pop));
      op(gBad, P(t, mid('garcia', 0.42), 0.45, pop));
    }
  };
});

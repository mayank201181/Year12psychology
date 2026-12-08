/* Scene 5: 2.5 Social Identity, Learning & Influence.
   Showpiece 1: Animated Social Identity Theory In-Group vs Out-Group Cascade (C-I-C -> P).
   Covers Tajfel et al. (1971) Minimal Group Paradigm (Klee vs Kandinsky), Social Cognitive Theory
   (Bandura 1961/1965 A-R-R-M & acquisition != performance), Asch (1951) Conformity worked math
   (35% public -> 10% private, NSI vs ISI), and Showpiece 2: Milgram (1963) situational drop bars. */
scene('social', S => {
  const { at, end, mid } = S;
  const d = ibpsyDirector(S);

  d.add('room', ibpsyRoom(d.bg));
  d.add('stage', ibpsyStageBg(d.bg));
  d.who('method'); d.who('maya12'); d.who('dr_bose'); d.who('synapse');

  // 1. Showpiece 1: Social Identity Theory In-Group vs Out-Group Cascade ('sit')
  const sitG = G(d.fg);
  E('rect', { x: -360, y: -235, width: 720, height: 470, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: IBPSY.accent, 'stroke-width': 4 }, sitG);
  T(sitG, 0, -192, 'SOCIAL IDENTITY THEORY  (TAJFEL & TURNER, 1979)', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(sitG, 0, -162, 'Mnemonic: C–I–C → P  (Categorization · Identification · Comparison → Positive Distinctiveness)', { size: 14, weight: 800, anchor: 'middle', fill: '#5EEAD4', font: FB });

  // Left: 3-step cascade
  const sSteps = [
    ['1. CATEGORIZATION', 'Divide world into Us (In-group) vs\nThem (Out-group homogeneity)', '#C084FC', -98],
    ['2. IDENTIFICATION', 'Adopt group norms & symbols;\ntie self-esteem to group status', '#38BDF8', 10],
    ['3. COMPARISON', 'Compare favourably to achieve\nPOSITIVE DISTINCTIVENESS', '#F5B731', 118],
  ].map(([hd, desc, col, cy]) => {
    const sg = G(sitG); tr(sg, -155, cy);
    E('rect', { x: -176, y: -42, width: 352, height: 84, rx: 14, fill: 'rgba(15,23,42,0.94)', stroke: col, 'stroke-width': 3 }, sg);
    T(sg, -158, -14, hd, { size: 17, weight: 800, fill: col });
    T(sg, -158, 12, desc, { size: 14, weight: 700, fill: '#F8FAFC', font: FB, lh: 19 });
    return sg;
  });
  arrow(sitG, -155, -54, -155, -32, { color: '#C084FC', width: 3, head: 9 });
  arrow(sitG, -155, 54, -155, 76, { color: '#38BDF8', width: 3, head: 9 });

  // Right: Visual In-Group vs Out-Group Diagram
  const igG = G(sitG); tr(igG, 185, -36);
  const igRing = E('circle', { r: 78, fill: 'rgba(34,197,94,0.18)', stroke: '#4ADE80', 'stroke-width': 3.5 }, igG);
  T(igG, 0, -24, 'IN-GROUP ("US")', { size: 16, weight: 800, anchor: 'middle', fill: '#86EFAC' });
  T(igG, 0, 4, 'Favouritism ↑\nUnique traits', { size: 14, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB, lh: 19 });

  const ogG = G(sitG); tr(ogG, 185, 118);
  E('circle', { r: 62, fill: 'rgba(239,68,68,0.16)', stroke: '#FF6B6B', 'stroke-width': 3, 'stroke-dasharray': '7 4' }, ogG);
  T(ogG, 0, -14, 'OUT-GROUP', { size: 15, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(ogG, 0, 10, '"All alike"\n(homogeneity)', { size: 13.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB, lh: 18 });

  T(sitG, 0, 206, 'Self-concept = Personal Identity + **Social Identity** (group memberships)', { size: 16, weight: 700, anchor: 'middle', fill: '#CBD5E1', boldFill: '#FFE45C', font: FB });

  // 2. Tajfel et al. (1971) Minimal Group Paradigm ('tajfel')
  const tajG = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: '#F5B731', 'stroke-width': 4 }, tajG);
  T(tajG, 0, -174, 'TAJFEL ET AL. (1971) · MINIMAL GROUP PARADIGM', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(tajG, 0, -140, '14–15 yr British schoolboys · Arbitrary split: dot guesses OR Klee vs Kandinsky', { size: 15.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Comparison of Matrix Choices
  E('rect', { x: -324, y: -108, width: 306, height: 188, rx: 16, fill: 'rgba(56,189,248,0.12)', stroke: '#64748B', 'stroke-width': 2.5 }, tajG);
  T(tajG, -171, -72, 'MAX JOINT PROFIT', { size: 18, weight: 800, anchor: 'middle', fill: '#94A3B8' });
  T(tajG, -171, -24, 'In-group: 19  |  Out-group: 25', { size: 18, weight: 800, anchor: 'middle', fill: '#E2E8F0' });
  T(tajG, -171, 20, 'Bigger absolute payout\nfor own team — REJECTED!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB, lh: 22 });

  const winMat = E('rect', { x: 18, y: -108, width: 306, height: 188, rx: 16, fill: 'rgba(245,183,49,0.18)', stroke: '#F5B731', 'stroke-width': 3.5 }, tajG);
  T(tajG, 171, -72, 'MAX IN-GROUP GAP ✓', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(tajG, 171, -24, 'In-group: 7  |  Out-group: 1', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(tajG, 171, 20, 'Boys sacrificed own points\njust to BEAT the out-group!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB, lh: 22 });

  E('rect', { x: -324, y: 104, width: 648, height: 84, rx: 14, fill: 'rgba(15,23,42,0.94)', stroke: '#FB923C', 'stroke-width': 2.5 }, tajG);
  T(tajG, 0, 136, 'Mere categorization creates bias WITHOUT realistic conflict!', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(tajG, 0, 168, '**Bias / Ecological Validity:** Artificial point matrices & British schoolboys only', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FCA5A5', font: FB });

  // 3. Social Cognitive Theory — Bandura A-R-R-M ('sct')
  const sctG = G(d.fg);
  E('rect', { x: -360, y: -235, width: 720, height: 470, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: '#2DD4BF', 'stroke-width': 4 }, sctG);
  T(sctG, 0, -190, 'SOCIAL COGNITIVE THEORY · BANDURA (1961, 1965, 1977)', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const arrm = [
    ['A', 'Attention', 'Notice model', '#C084FC'],
    ['R', 'Retention', 'Store mentally', '#38BDF8'],
    ['R', 'Reproduction', 'Physical ability', '#4ADE80'],
    ['M', 'Motivation', 'Reward & efficacy', '#F5B731'],
  ].map(([lt, hd, sub, col], i) => {
    const x = -252 + i * 168;
    const bg_ = G(sctG); tr(bg_, x, -92);
    E('rect', { x: -74, y: -56, width: 148, height: 112, rx: 14, fill: 'rgba(15,23,42,0.94)', stroke: col, 'stroke-width': 3 }, bg_);
    T(bg_, 0, -18, lt, { size: 30, weight: 800, anchor: 'middle', fill: col });
    T(bg_, 0, 12, hd, { size: 15, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(bg_, 0, 36, sub, { size: 13, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    return bg_;
  });

  E('rect', { x: -332, y: -12, width: 664, height: 102, rx: 14, fill: 'rgba(56,189,248,0.12)', stroke: '#38BDF8', 'stroke-width': 2.5 }, sctG);
  T(sctG, 0, 20, 'BANDURA, ROSS & ROSS (1961) · BOBO DOLL (N = 72 PRESCHOOLERS)', { size: 16.5, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(sctG, 0, 52, 'Children imitated novel verbal & physical aggression — especially same-gender models', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(sctG, 0, 76, 'Critique: Ethical **Responsibility** exposing kids to violence; Bobo doll is built to be hit!', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FCA5A5', boldFill: '#FFE45C', font: FB });

  E('rect', { x: -332, y: 108, width: 664, height: 98, rx: 14, fill: 'rgba(34,197,94,0.14)', stroke: '#4ADE80', 'stroke-width': 3 }, sctG);
  T(sctG, 0, 140, 'BANDURA (1965) · ACQUISITION ≠ PERFORMANCE', { size: 17.5, weight: 800, anchor: 'middle', fill: '#86EFAC' });
  T(sctG, 0, 172, 'Punished-model children imitated less spontaneously, yet copied immediately\nwhen offered incentives — proving **vicarious reinforcement** drives performance!', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB, lh: 21 });

  // 4. Conformity — Asch (1951) & NSI vs ISI Worked Math ('asch')
  const aschG = G(d.fg);
  E('rect', { x: -360, y: -235, width: 720, height: 470, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: IBPSY.sky, 'stroke-width': 4 }, aschG);
  T(aschG, 0, -190, 'CONFORMITY · ASCH (1951) & NSI vs ISI MATH', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(aschG, 0, -158, 'Unambiguous lines · 7 confederates · Baseline: 32–37% trials · 75% conformed ≥1×', { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  const mPub = meter(aschG, { w: 540, h: 32, color: '#FB923C', track: '#1E293B', label: 'Worked Example (240 trials) — Public: 84 / 240 = 35%', labelSize: 16.5, labelFill: '#FDBA74' });
  tr(mPub, -270, -96);
  const mPriv = meter(aschG, { w: 540, h: 32, color: '#4ADE80', track: '#1E293B', label: 'Private Written Answers: 24 / 240 = 10%  (−25 pp drop!)', labelSize: 16.5, labelFill: '#86EFAC' });
  tr(mPriv, -270, -12);

  // NSI vs ISI bottom boxes
  E('rect', { x: -332, y: 54, width: 320, height: 152, rx: 14, fill: 'rgba(251,146,60,0.14)', stroke: '#FB923C', 'stroke-width': 3 }, aschG);
  T(aschG, -172, 90, 'NORMATIVE (NSI)', { size: 18, weight: 800, anchor: 'middle', fill: '#FDBA74' });
  T(aschG, -172, 122, 'Public **compliance** to fit in\n& avoid rejection\n(Dominant in Asch!)', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB, lh: 24 });

  E('rect', { x: 12, y: 54, width: 320, height: 152, rx: 14, fill: 'rgba(56,189,248,0.14)', stroke: '#38BDF8', 'stroke-width': 3 }, aschG);
  T(aschG, 172, 90, 'INFORMATIONAL (ISI)', { size: 18, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(aschG, 172, 122, 'Private **internalization** under\nambiguity (trusting group)\n(Deutsch & Gerard, 1955)', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#5EEAD4', font: FB, lh: 24 });

  // 5. Showpiece 2: Obedience — Milgram (1963) Situational Drop Bars ('milgram')
  const milG = G(d.fg);
  E('rect', { x: -360, y: -235, width: 720, height: 470, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: '#FF6B6B', 'stroke-width': 4 }, milG);
  T(milG, 0, -190, 'OBEDIENCE TO AUTHORITY · MILGRAM (1963)', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(milG, 0, -158, 'Direct command from authority → Agentic State (vs Autonomous State)', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });

  const mBase = meter(milG, { w: 540, h: 28, color: '#EF4444', track: '#1E293B', label: 'Yale Baseline (450 V):  65%  (26 / 40)', labelSize: 16, labelFill: '#FCA5A5' });
  tr(mBase, -270, -104);
  const mOff = meter(milG, { w: 540, h: 28, color: '#FB923C', track: '#1E293B', label: 'Rundown Office Building:  47.5%', labelSize: 16, labelFill: '#FDBA74' });
  tr(mOff, -270, -34);
  const mPh = meter(milG, { w: 540, h: 28, color: '#F5B731', track: '#1E293B', label: 'Experimenter Orders by Phone:  20.5%', labelSize: 16, labelFill: '#FDE68A' });
  tr(mPh, -270, 36);
  const mReb = meter(milG, { w: 540, h: 28, color: '#4ADE80', track: '#1E293B', label: 'Two Defiant Rebel Peers:  10%', labelSize: 16, labelFill: '#86EFAC' });
  tr(mReb, -270, 106);

  E('rect', { x: -328, y: 152, width: 656, height: 58, rx: 12, fill: 'rgba(15,23,42,0.94)', stroke: '#FFE45C', 'stroke-width': 2.5 }, milG);
  T(milG, 0, 188, '**Responsibility:** Extreme distress sparked modern consent & right-to-withdraw codes!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  d.shot(0, { set: 'stage', cast: { method: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('tajfel') - 0.05, { set: 'stage', cast: { maya12: { x: 205, y: 495, s: 0.95, mood: 'shock' } } })
    .shot(at('sct') - 0.05, { set: 'room', cast: { dr_bose: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('asch') - 0.05, { set: 'stage', cast: { method: { x: 205, y: 465, s: 0.96, mood: 'smug' } } })
    .shot(at('milgram') - 0.05, { conf: 'synapse', cast: { synapse: { x: 235, y: 445, s: 1.0, mood: 'annoyed' } } });

  d.pop(sitG, at('sit') + 0.06, end('sit') + 0.2, 780, 385);
  d.pop(tajG, at('tajfel') + 0.06, end('tajfel') + 0.2, 780, 385);
  d.pop(sctG, at('sct') + 0.06, end('sct') + 0.2, 780, 385);
  d.pop(aschG, at('asch') + 0.06, end('asch') + 0.2, 780, 385);
  d.pop(milG, at('milgram') + 0.06, end('milgram') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('sit') && t <= end('sit') + 0.3) {
      sSteps.forEach((sg, i) => op(sg, P(t, at('sit') + 0.35 + i * 1.6, 0.45, pop)));
      attr(igRing, 'stroke-width', 3 + 2.2 * wave(t, 1.1));
    }
    if (t >= at('tajfel') && t <= end('tajfel') + 0.3) {
      attr(winMat, 'stroke-width', 3 + 2.2 * wave(t, 1.0));
    }
    if (t >= at('sct') && t <= end('sct') + 0.3) {
      arrm.forEach((bg_, i) => op(bg_, P(t, at('sct') + 0.3 + i * 0.65, 0.38, pop)));
    }
    if (t >= at('asch') && t <= end('asch') + 0.3) {
      mPub.set(0.35 * P(t, mid('asch', 0.35), 0.9, easeOut));
      mPriv.set(0.10 * P(t, mid('asch', 0.55), 0.9, easeOut));
    }
    if (t >= at('milgram') && t <= end('milgram') + 0.3) {
      const pM = P(t, at('milgram') + 0.4, 1.2, easeOut);
      mBase.set(0.65 * pM);
      mOff.set(0.475 * pM);
      mPh.set(0.205 * pM);
      mReb.set(0.10 * pM);
    }
  };
});

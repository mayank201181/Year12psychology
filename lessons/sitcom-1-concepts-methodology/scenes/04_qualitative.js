/* Scene 4: 1.4 Class Practicals II — Interviews, Observations & Qualitative Rigour.
   Covers 74% procrastination discovery hook, 4 interview formats (Structured, Semi-Structured,
   Unstructured, Focus Groups + athlete performance-anxiety justification), Inductive vs Deductive
   thematic analysis + HL Trustworthiness Quartet & Reflexivity, Showpiece 1: 3 Independent Observation Axes,
   Coding Schedules + Event/Time Sampling + IOA worked calculation (36/45 = 80%), and
   Showpiece 2: Quantitative vs Qualitative Methodological Triangulation Bridge. */
scene('qualitative', S => {
  const { at, end, mid } = S;
  const d = ibpsyDirector(S);

  d.add('room', ibpsyRoom(d.bg));
  d.add('stage', ibpsyStageBg(d.bg));
  d.who('dr_bose'); d.who('schema'); d.who('method'); d.who('synapse'); d.who('maya12');

  // 1. 74% Procrastination Discovery Hook ('whyqual')
  const whyG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: IBPSY.accent, 'stroke-width': 4 }, whyG);
  T(whyG, 0, -168, 'WHY NUMBERS ALONE AREN\'T ENOUGH', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const procM = meter(whyG, { w: 540, h: 42, color: '#C084FC', track: '#1E293B', label: 'Closed Survey: 74% of Year 12 students procrastinate before mocks', labelSize: 17.5, labelFill: '#FFFFFF' });
  tr(procM, -270, -96);

  E('rect', { x: -326, y: -2, width: 312, height: 176, rx: 16, fill: 'rgba(45,212,191,0.12)', stroke: '#2DD4BF', 'stroke-width': 3 }, whyG);
  T(whyG, -170, 36, 'PRACTICAL 3: INTERVIEWS', { size: 17, weight: 800, anchor: 'middle', fill: '#2DD4BF' });
  T(whyG, -170, 74, 'Captures **lived meaning**\n& **WHY** students delay\n(subjective Perspective)', { size: 16.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB, lh: 26 });

  E('rect', { x: 14, y: -2, width: 312, height: 176, rx: 16, fill: 'rgba(244,114,182,0.12)', stroke: '#F472B6', 'stroke-width': 3 }, whyG);
  T(whyG, 170, 36, 'PRACTICAL 4: OBSERVATIONS', { size: 17, weight: 800, anchor: 'middle', fill: '#F472B6' });
  T(whyG, 170, 74, 'Captures **enacted behaviour**\n& **WHAT** happens at desks\n(not just self-report)', { size: 16.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB, lh: 26 });

  // 2. Class Practical 3: 4 Interview Formats ('interviews')
  const intG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: IBPSY.sky, 'stroke-width': 4 }, intG);
  T(intG, 0, -184, 'CLASS PRACTICAL 3 · FOUR INTERVIEW FORMATS', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const iRows = [
    ['STRUCTURED', 'Fixed questions & order · Replicable, but rigid', '#38BDF8', -126],
    ['SEMI-STRUCTURED', 'Core open schedule + neutral probes · Ideal for IB!', '#56D69B', -58],
    ['UNSTRUCTURED', 'Broad topic opener · Participant-led exploratory depth', '#C084FC', 10],
    ['FOCUS GROUP', '5–10 peers · Shared norms, conformity & low privacy', '#FB923C', 78],
  ].map(([nm, desc, col, yy]) => {
    const rg = G(intG); tr(rg, 0, yy);
    E('rect', { x: -328, y: -26, width: 656, height: 52, rx: 12, fill: 'rgba(15,23,42,0.92)', stroke: col, 'stroke-width': 2.5 }, rg);
    T(rg, -310, 6, nm, { size: 15, weight: 800, fill: col });
    T(rg, -126, 5, desc, { size: 14, weight: 700, fill: '#F8FAFC', font: FB });
    return rg;
  });
  E('rect', { x: -328, y: 122, width: 656, height: 82, rx: 14, fill: 'rgba(86,214,155,0.12)', stroke: '#56D69B', 'stroke-width': 2.5 }, intG);
  T(intG, 0, 152, '**Worked Choice (Athlete Performance Anxiety):** Private **semi-structured**', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(intG, 0, 182, 'interviews beat focus groups — protecting confidentiality & stopping peer conformity!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // 3. Thematic Analysis & HL Trustworthiness Quartet ('thematic')
  const thG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: IBPSY.accent, 'stroke-width': 4 }, thG);
  T(thG, 0, -184, 'THEMATIC ANALYSIS & QUALITATIVE RIGOUR (SL / HL)', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: -328, y: -152, width: 316, height: 112, rx: 14, fill: 'rgba(45,212,191,0.14)', stroke: '#2DD4BF', 'stroke-width': 2.5 }, thG);
  T(thG, -170, -120, 'INDUCTIVE CODING', { size: 17.5, weight: 800, anchor: 'middle', fill: '#2DD4BF' });
  T(thG, -170, -88, 'Bottom-up: themes emerge\norganically from raw words', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB, lh: 22 });

  E('rect', { x: 12, y: -152, width: 316, height: 112, rx: 14, fill: 'rgba(192,132,252,0.14)', stroke: '#C084FC', 'stroke-width': 2.5 }, thG);
  T(thG, 170, -120, 'DEDUCTIVE CODING', { size: 17.5, weight: 800, anchor: 'middle', fill: '#C084FC' });
  T(thG, 170, -88, 'Top-down: coded via theory\n(e.g. Lazarus & Folkman)', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB, lh: 22 });

  T(thG, 0, -12, 'HL QUALITATIVE TRUSTWORTHINESS QUARTET + REFLEXIVITY', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const qTiles = [
    ['CREDIBILITY', 'Member checking &\ntriangulation', '#56D69B', -246],
    ['TRANSFERABILITY', 'Rich, thick\ndescription', '#38BDF8', -82],
    ['DEPENDABILITY', 'Transparent\naudit trail', '#FBBF24', 82],
    ['CONFIRMABILITY', 'Reflexivity &\ncoder checks', '#F472B6', 246],
  ].map(([hd, bd, col, cx]) => {
    const qg = G(thG); tr(qg, cx, 74);
    E('rect', { x: -76, y: -62, width: 152, height: 124, rx: 14, fill: 'rgba(15,23,42,0.92)', stroke: col, 'stroke-width': 2.6 }, qg);
    T(qg, 0, -24, hd, { size: 13.5, weight: 800, anchor: 'middle', fill: col });
    T(qg, 0, 12, bd, { size: 14, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB, lh: 21 });
    return qg;
  });
  T(thG, 0, 186, '**Reflexivity:** Transparently document how the researcher\'s own role shapes data!', { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#5EEAD4', font: FB });

  // 4. Showpiece 1: Class Practical 4 — 3 Independent Observation Axes ('obsaxes')
  const obsG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: '#38BDF8', 'stroke-width': 4 }, obsG);
  T(obsG, 0, -184, 'CLASS PRACTICAL 4 · 3 OBSERVATION AXES', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(obsG, 0, -152, 'Never use one vague word — always classify ALL THREE dimensions!', { size: 16, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  const axes = [
    ['1. SETTING', 'Naturalistic', 'Everyday environment\n(high ecological validity)', 'Controlled', 'Structured lab\n(e.g. Strange Situation)', '#38BDF8', -86],
    ['2. AWARENESS', 'Overt', 'Informed consent, but\nHawthorne reactivity!', 'Covert', 'Zero reactivity, severe\nResponsibility risk', '#F472B6', 24],
    ['3. ROLE', 'Participant', 'Insider Perspective,\nrisks "going native"', 'Non-Participant', 'Detached systematic\ncoding from outside', '#56D69B', 134],
  ].map(([ax, l1, d1, l2, d2, col, yy]) => {
    const ag = G(obsG); tr(ag, 0, yy);
    E('rect', { x: -328, y: -44, width: 136, height: 88, rx: 12, fill: col }, ag);
    T(ag, -260, 6, ax, { size: 15, weight: 800, anchor: 'middle', fill: '#0F172A' });
    E('rect', { x: -178, y: -44, width: 238, height: 88, rx: 12, fill: 'rgba(15,23,42,0.92)', stroke: col, 'stroke-width': 2.5 }, ag);
    T(ag, -59, -16, l1, { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    T(ag, -59, 10, d1, { size: 13.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB, lh: 19 });
    T(ag, 74, 6, 'vs', { size: 16, weight: 800, anchor: 'middle', fill: '#94A3B8' });
    E('rect', { x: 90, y: -44, width: 238, height: 88, rx: 12, fill: 'rgba(15,23,42,0.92)', stroke: col, 'stroke-width': 2.5 }, ag);
    T(ag, 209, -16, l2, { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    T(ag, 209, 10, d2, { size: 13.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB, lh: 19 });
    return ag;
  });

  // 5. Coding Schedules & IOA Calculation Worked Example ('coding')
  const ioaG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: IBPSY.gold, 'stroke-width': 4 }, ioaG);
  T(ioaG, 0, -184, 'CODING SCHEDULES & INTER-OBSERVER AGREEMENT', { size: 21.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: -328, y: -152, width: 316, height: 94, rx: 14, fill: 'rgba(56,189,248,0.12)', stroke: '#38BDF8', 'stroke-width': 2.5 }, ioaG);
  T(ioaG, -170, -120, 'EVENT SAMPLING', { size: 17, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(ioaG, -170, -88, 'Tally EVERY discrete act\n(e.g. picks up phone ≥ 3 s)', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB, lh: 21 });

  E('rect', { x: 12, y: -152, width: 316, height: 94, rx: 14, fill: 'rgba(192,132,252,0.12)', stroke: '#C084FC', 'stroke-width': 2.5 }, ioaG);
  T(ioaG, 170, -120, 'TIME SAMPLING', { size: 17, weight: 800, anchor: 'middle', fill: '#C084FC' });
  T(ioaG, 170, -88, 'Record at fixed intervals\n(e.g. every 30 seconds)', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB, lh: 21 });

  // IOA calculation card + animated bar
  E('rect', { x: -328, y: -36, width: 656, height: 236, rx: 16, fill: 'rgba(15,23,42,0.92)', stroke: '#56D69B', 'stroke-width': 3 }, ioaG);
  T(ioaG, 0, 2, 'IOA (%) = (Agreements ÷ Total Observations) × 100', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(ioaG, 0, 38, 'Worked Example: 2 independent coders agree on **36 of 45** intervals', { size: 17, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#5EEAD4', font: FB });
  T(ioaG, 0, 72, '**(36 ÷ 45) × 100 = 0.80 × 100 = 80%**  ✓ Meets ≥ 80% benchmark!', { size: 18.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });

  const ioaM = meter(ioaG, { w: 540, h: 36, color: '#56D69B', track: '#1E293B', label: 'Inter-Observer Reliability (Threshold ≥ 80%)', labelSize: 16, labelFill: '#CBD5E1' });
  tr(ioaM, -270, 126);
  // 80% threshold marker line on meter
  E('line', { x1: -270 + 540 * 0.8, y1: 120, x2: -270 + 540 * 0.8, y2: 168, stroke: '#FFE45C', 'stroke-width': 3.5, 'stroke-dasharray': '5 3' }, ioaG);

  // 6. Showpiece 2: Quantitative vs Qualitative Triangulation Bridge ('triang')
  const triG = G(d.fg);
  E('rect', { x: -360, y: -235, width: 720, height: 470, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: IBPSY.rose, 'stroke-width': 4 }, triG);
  T(triG, 0, -190, 'METHODOLOGICAL & RESEARCHER TRIANGULATION', { size: 21.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Glowing triangle edges
  const triPoly = E('polygon', { points: '0,-116 -220,104 220,104', fill: 'rgba(240,106,138,0.12)', stroke: '#F06A8A', 'stroke-width': 4 }, triG);

  // 3 vertices
  const vTop = G(triG); tr(vTop, 0, -118);
  E('rect', { x: -134, y: -32, width: 268, height: 64, rx: 14, fill: '#0F172A', stroke: '#38BDF8', 'stroke-width': 3 }, vTop);
  T(vTop, 0, -4, 'SURVEYS / EXPERIMENTS', { size: 16, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(vTop, 0, 18, 'Quantitative scale & trends', { size: 13.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  const vBL = G(triG); tr(vBL, -206, 102);
  E('rect', { x: -128, y: -34, width: 256, height: 68, rx: 14, fill: '#0F172A', stroke: '#2DD4BF', 'stroke-width': 3 }, vBL);
  T(vBL, 0, -6, 'INTERVIEWS', { size: 17, weight: 800, anchor: 'middle', fill: '#2DD4BF' });
  T(vBL, 0, 18, 'Qualitative lived meaning', { size: 13.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  const vBR = G(triG); tr(vBR, 206, 102);
  E('rect', { x: -128, y: -34, width: 256, height: 68, rx: 14, fill: '#0F172A', stroke: '#C084FC', 'stroke-width': 3 }, vBR);
  T(vBR, 0, -6, 'OBSERVATIONS', { size: 17, weight: 800, anchor: 'middle', fill: '#C084FC' });
  T(vBR, 0, 18, 'Actual enacted behaviour', { size: 13.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  // Centre Credibility hub
  const cHub = G(triG); tr(cHub, 0, 26);
  const cHalo = E('circle', { r: 74, fill: glow('#F06A8A') }, cHub);
  E('circle', { r: 58, fill: ball('#DB2777', '#831843'), stroke: '#FFE45C', 'stroke-width': 3.5 }, cHub);
  T(cHub, 0, -4, 'HIGHER', { size: 16, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(cHub, 0, 18, 'CREDIBILITY', { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Bottom Researcher Triangulation strip
  E('rect', { x: -332, y: 154, width: 664, height: 58, rx: 12, fill: 'rgba(15,23,42,0.92)', stroke: IBPSY.gold, 'stroke-width': 2.2 }, triG);
  T(triG, 0, 190, '**Researcher Triangulation:** ≥ 2 independent coders expose confirmation **Bias**!', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  d.shot(0, { set: 'room', cast: { dr_bose: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('interviews') - 0.05, { set: 'stage', cast: { schema: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('thematic') - 0.05, { set: 'stage', cast: { method: { x: 205, y: 465, s: 0.96, mood: 'smug' } } })
    .shot(at('obsaxes') - 0.05, { set: 'stage', cast: { synapse: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('coding') - 0.05, { set: 'stage', cast: { maya12: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('triang') - 0.05, { conf: 'dr_bose', cast: { dr_bose: { x: 235, y: 455, s: 1.0, mood: 'happy' } } });

  d.pop(whyG, at('whyqual') + 0.06, end('whyqual') + 0.2, 780, 385);
  d.pop(intG, at('interviews') + 0.06, end('interviews') + 0.2, 780, 385);
  d.pop(thG, at('thematic') + 0.06, end('thematic') + 0.2, 780, 385);
  d.pop(obsG, at('obsaxes') + 0.06, end('obsaxes') + 0.2, 780, 385);
  d.pop(ioaG, at('coding') + 0.06, end('coding') + 0.2, 780, 385);
  d.pop(triG, at('triang') + 0.06, end('triang') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('whyqual') && t <= end('whyqual') + 0.3) {
      procM.set(0.74 * P(t, at('whyqual') + 0.25, 1.0, easeOut));
    }
    if (t >= at('interviews') && t <= end('interviews') + 0.3) {
      iRows.forEach((rg, i) => op(rg, P(t, at('interviews') + 0.2 + i * 0.65, 0.35, pop)));
    }
    if (t >= at('thematic') && t <= end('thematic') + 0.3) {
      qTiles.forEach((qg, i) => op(qg, P(t, mid('thematic', 0.35) + i * 0.45, 0.35, pop)));
    }
    if (t >= at('obsaxes') && t <= end('obsaxes') + 0.3) {
      axes.forEach((ag, i) => op(ag, P(t, at('obsaxes') + 0.25 + i * 0.9, 0.4, pop)));
    }
    if (t >= at('coding') && t <= end('coding') + 0.3) {
      ioaM.set(0.80 * P(t, mid('coding', 0.48), 1.0, easeOut));
    }
    if (t >= at('triang') && t <= end('triang') + 0.4) {
      const pTri = P(t, at('triang') + 0.2, 0.8, easeOut);
      op(triPoly, pTri);
      tr(cHalo, 0, 0, 0.9 + 0.16 * wave(t, 1.4));
    }
  };
});

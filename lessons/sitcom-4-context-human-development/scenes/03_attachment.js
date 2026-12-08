/* Scene 3: 4.3 Attachment, Culture & Early Deprivation.
   Showpiece 1: Bowlby Internal Working Model (IWM) Cycle & Critical vs Sensitive Period.
   Showpiece 2: Animated 5-Country Strange Situation Bar Chart (van IJzendoorn & Kroonenberg, 1988 —
   32 studies, 8 countries, N = 1,990) + 1.5x intra-cultural variation callout & 120-infant math.
   Showpiece 3: Rutter ERA Longitudinal Recovery Timeline (165 Romanian vs 52 UK adoptees, 6-month cliff). */
scene('attachment', S => {
  const { at, end, mid } = S;
  const d = ibpsyDirector(S);

  d.add('room', ibpsyRoom(d.bg));
  d.add('stage', ibpsyStageBg(d.bg));
  d.who('synapse'); d.who('schema'); d.who('method'); d.who('dr_bose');

  // 1. Bowlby Evolutionary Core & Critical vs Sensitive Period ('bowlby')
  const bwG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: IBPSY.rose, 'stroke-width': 4 }, bwG);
  T(bwG, 0, -184, 'BOWLBY (1958, 1969, 1988) · EVOLUTIONARY ATTACHMENT', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const eth1 = chip(bwG, 'Lorenz: Imprinting', { size: 17, fill: 'rgba(240,106,138,0.2)', stroke: '#F06A8A', sw: 2.5, color: '#FFFFFF' });
  tr(eth1, -184, -132);
  const eth2 = chip(bwG, 'Harlow: Contact Comfort', { size: 17, fill: 'rgba(240,106,138,0.2)', stroke: '#F06A8A', sw: 2.5, color: '#FFFFFF' });
  tr(eth2, 168, -132);

  E('rect', { x: -326, y: -92, width: 652, height: 92, rx: 14, fill: 'rgba(15,23,42,0.9)', stroke: '#C084FC', 'stroke-width': 2.5 }, bwG);
  T(bwG, 0, -58, '**Social Releasers** (smiling, crying, clinging) elicit caregiver protection', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(bwG, 0, -24, 'Early **monotropy** → updated to **multiple attachment networks** (fathers, kin, alloparents)', { size: 15.5, weight: 700, anchor: 'middle', fill: '#E9D5FF', boldFill: '#5EEAD4', font: FB });

  // Critical vs Sensitive Period split
  E('rect', { x: -326, y: 20, width: 312, height: 172, rx: 16, fill: 'rgba(239,68,68,0.12)', stroke: '#F87171', 'stroke-width': 3 }, bwG);
  T(bwG, -170, 56, '✗ CRITICAL PERIOD', { size: 18, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(bwG, -170, 92, 'Rigid biological shut-off\n(first 2–2.5 yrs); implies\nirreversible permanent harm', { size: 15, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB, lh: 24 });

  E('rect', { x: 14, y: 20, width: 312, height: 172, rx: 16, fill: 'rgba(86,214,155,0.14)', stroke: '#56D69B', 'stroke-width': 3 }, bwG);
  T(bwG, 170, 56, '✓ SENSITIVE PERIOD', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(bwG, 170, 92, 'Optimal window of high\nplasticity; later recovery &\n**Change** remain possible!', { size: 15, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB, lh: 24 });

  // 2. Showpiece 1: Internal Working Model (IWM) Cycle ('iwm')
  const iwG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: IBPSY.sky, 'stroke-width': 4 }, iwG);
  T(iwG, 0, -180, 'INTERNAL WORKING MODEL (IWM) · COGNITIVE TEMPLATE', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const iwHub = G(iwG); tr(iwHub, 0, 10);
  const iwRing = E('circle', { r: 66, fill: ball('#0369A1', '#0C4A6E'), stroke: '#FFE45C', 'stroke-width': 4 }, iwHub);
  T(iwHub, 0, -14, 'INTERNAL', { size: 15, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(iwHub, 0, 7, 'WORKING', { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(iwHub, 0, 28, 'MODEL', { size: 15, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  const iwNodes = [
    ['EARLY CAREGIVING', 'Consistent vs distant\nor inconsistent care', '#56D69B', -216, -92],
    ['SELF-WORTH SCHEMA', '"Am I worthy of\nlove and care?"', '#C084FC', 216, -92],
    ['TRUST SCHEMA', '"Are other people\nreliable & safe?"', '#38BDF8', 216, 106],
    ['LIFESPAN BONDS', 'Friendships & romance\n(Hazan & Shaver, 1987)', '#F5B731', -216, 106],
  ].map(([hd, sub, col, cx, cy]) => {
    const ng = G(iwG); tr(ng, cx, cy);
    E('rect', { x: -112, y: -44, width: 224, height: 88, rx: 14, fill: 'rgba(15,23,42,0.94)', stroke: col, 'stroke-width': 3 }, ng);
    T(ng, 0, -14, hd, { size: 14.5, weight: 800, anchor: 'middle', fill: col });
    T(ng, 0, 12, sub, { size: 13.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB, lh: 19 });
    return ng;
  });
  const ia1 = arrow(iwG, -100, -92, 100, -92, { color: '#FFE45C', width: 3.5, head: 10 });
  const ia2 = arrow(iwG, 216, -44, 216, 58, { color: '#FFE45C', width: 3.5, head: 10 });
  const ia3 = arrow(iwG, 100, 106, -100, 106, { color: '#FFE45C', width: 3.5, head: 10 });
  const ia4 = arrow(iwG, -216, 58, -216, -44, { color: '#56D69B', width: 3.5, head: 10 });
  T(iwG, 0, 194, 'NOT deterministic — resilience & supportive bonds can update the IWM!', { size: 16.5, weight: 700, anchor: 'middle', fill: '#A7F3D0', font: FB });

  // 3. Ainsworth Strange Situation 4 Styles ('strange')
  const ssG = G(d.fg);
  E('rect', { x: -360, y: -235, width: 720, height: 470, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: IBPSY.gold, 'stroke-width': 4 }, ssG);
  T(ssG, 0, -190, "AINSWORTH'S STRANGE SITUATION (1970, 1978)", { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(ssG, 0, -160, '8 controlled lab episodes (~20 min · ages 12–18 mo): Secure Base + 2 Separations & Reunions', { size: 14.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  const ssTiles = [
    ['TYPE B · SECURE (~65–70% US)', 'Explores freely using caregiver as\nsecure base; moderate distress;\nsettles warmly on reunion', '#22C55E', -172, -62],
    ['TYPE A · AVOIDANT (~20%)', 'Explores independently; little\nvisible separation distress;\nignores or turns away on reunion', '#38BDF8', 172, -62],
    ['TYPE C · RESISTANT (~10–15%)', 'Clingy, low exploration; intense\ndistress; seeks yet angrily\nresists caregiver on reunion', '#FB923C', -172, 108],
    ['TYPE D · DISORGANIZED', 'Main & Solomon (1986, 1990):\ncontradictory, dazed, or freezing;\nlinked to frightening caregiving', '#F06A8A', 172, 108],
  ].map(([hd, body, col, cx, cy]) => {
    const tg = G(ssG); tr(tg, cx, cy);
    E('rect', { x: -160, y: -74, width: 320, height: 148, rx: 16, fill: 'rgba(15,23,42,0.94)', stroke: col, 'stroke-width': 3 }, tg);
    T(tg, 0, -40, hd, { size: 15.5, weight: 800, anchor: 'middle', fill: col });
    T(tg, 0, -6, body, { size: 14, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB, lh: 22 });
    return tg;
  });

  // 4. Showpiece 2: Animated 5-Country Cross-Cultural Bar Chart ('meta')
  const mtG = G(d.fg);
  E('rect', { x: -360, y: -235, width: 720, height: 470, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: IBPSY.accent, 'stroke-width': 4 }, mtG);
  T(mtG, 0, -194, 'van IJzendoorn & Kroonenberg (1988) · 32 Studies · N = 1,990', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Chart baseline y = 84, max 80% -> y = -132 (scale = 2.7 px per %)
  const baseY = 84, sc = 2.6;
  E('line', { x1: -302, y1: baseY, x2: 322, y2: baseY, stroke: '#CBD5E1', 'stroke-width': 2.5 }, mtG);
  E('line', { x1: -302, y1: baseY, x2: -302, y2: -136, stroke: '#CBD5E1', 'stroke-width': 2.5 }, mtG);
  [0, 20, 40, 60, 80].forEach(v => {
    const yy = baseY - v * sc;
    if (v > 0) E('line', { x1: -302, y1: yy, x2: 322, y2: yy, stroke: 'rgba(203,213,225,0.14)', 'stroke-width': 1.5 }, mtG);
    T(mtG, -310, yy + 5, v + '%', { size: 13, weight: 700, anchor: 'end', fill: '#94A3B8', font: FB });
  });

  const countries = [
    ['USA', [65, 21, 14], -238],
    ['W. Germany', [57, 35, 8], -114],
    ['Japan', [68, 5, 27], 10],
    ['Britain', [75, 22, 3], 134],
    ['Sweden', [75, 21, 4], 258],
  ];
  const barCols = ['#22C55E', '#38BDF8', '#FB923C'];
  const allBars = [];
  countries.forEach(([name, vals, cx]) => {
    T(mtG, cx, baseY + 24, name, { size: 15, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    vals.forEach((pct, j) => {
      const bx = cx - 34 + j * 25;
      const r = E('rect', { x: bx, y: baseY, width: 21, height: 0, rx: 4, fill: barCols[j] }, mtG);
      const lb = T(mtG, bx + 10.5, baseY - 6, String(pct), { size: 12.5, weight: 800, anchor: 'middle', fill: barCols[j], font: FB });
      allBars.push({ r, lb, pct });
    });
  });

  // Legend + 1.5x callout banner
  [['#22C55E', 'Type B: Secure (Modal)', -292], ['#38BDF8', 'Type A: Avoidant', -48], ['#FB923C', 'Type C: Resistant', 142]].forEach(([c, txt, lx]) => {
    E('rect', { x: lx, y: 126, width: 14, height: 14, rx: 3, fill: c }, mtG);
    T(mtG, lx + 20, 138, txt, { size: 14, weight: 700, fill: '#E2E8F0', font: FB });
  });
  const ratioBanner = E('rect', { x: -324, y: 156, width: 648, height: 56, rx: 14, fill: 'rgba(192,132,252,0.2)', stroke: '#C084FC', 'stroke-width': 2.5 }, mtG);
  T(mtG, 0, 180, 'Grossmann (1985): W. Germany independence · Takahashi (1986): Japan co-sleeping', { size: 14, weight: 700, anchor: 'middle', fill: '#E9D5FF', font: FB });
  T(mtG, 0, 202, '**Intra-cultural variation ~1.5× LARGER than inter-cultural variation!**', { size: 16, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  // 5. Worked Math + HL Culture Imposed Etic ('hlemic')
  const hlG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: IBPSY.accent2, 'stroke-width': 4 }, hlG);
  T(hlG, 0, -180, 'WORKED MATH (N = 120)  &  HL EMIC vs ETIC BIAS', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Math strip
  E('rect', { x: -326, y: -148, width: 652, height: 118, rx: 16, fill: 'rgba(15,23,42,0.92)', stroke: '#2DD4BF', 'stroke-width': 2.5 }, hlG);
  T(hlG, 0, -116, 'Sample N = 120 infants  →  (n_type ÷ N_total) × 100%', { size: 16, weight: 800, anchor: 'middle', fill: '#5EEAD4', font: FB });
  const mCards = [
    ['Type B Secure', '78 ÷ 120 = 65%', '#22C55E', -208],
    ['Type A Avoidant', '27 ÷ 120 = 22.5%', '#38BDF8', 0],
    ['Type C Resistant', '15 ÷ 120 = 12.5%', '#FB923C', 208],
  ].map(([t1, t2, c, cx]) => {
    const cg = G(hlG); tr(cg, cx, -64);
    E('rect', { x: -96, y: -26, width: 192, height: 52, rx: 10, fill: 'rgba(255,255,255,0.06)', stroke: c, 'stroke-width': 2 }, cg);
    T(cg, 0, -4, t1, { size: 13.5, weight: 800, anchor: 'middle', fill: c });
    T(cg, 0, 17, t2, { size: 14.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
    return cg;
  });

  // HL Culture critique
  E('rect', { x: -326, y: -10, width: 652, height: 202, rx: 16, fill: 'rgba(240,106,138,0.12)', stroke: '#F06A8A', 'stroke-width': 3 }, hlG);
  T(hlG, 0, 26, 'HL EXTENSION (CULTURE): IMPOSED-ETIC CRITIQUE', { size: 18, weight: 800, anchor: 'middle', fill: '#FDA4AF' });
  T(hlG, 0, 68, '• Strange Situation assumes Western nuclear-family brief separations\n• Misreads continuous maternal care (Japan) or communal **Efe** multiple care\n• **1.5× intra-cultural** spread warns: never stereotype whole nations!', { size: 16, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB, lh: 32 });

  // 6. Showpiece 3: Rutter ERA Longitudinal Recovery Timeline ('rutter')
  const ruG = G(d.fg);
  E('rect', { x: -360, y: -235, width: 720, height: 470, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: '#56D69B', 'stroke-width': 4 }, ruG);
  T(ruG, 0, -190, 'RUTTER ET AL. (1998–2010) · ERA LONGITUDINAL STUDY', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(ruG, 0, -158, '165 Romanian orphans adopted into UK homes vs 52 UK domestic adoptees', { size: 15.5, weight: 700, anchor: 'middle', fill: '#A7F3D0', font: FB });

  // Left: Adopted < 6 months
  E('rect', { x: -332, y: -126, width: 300, height: 220, rx: 16, fill: 'rgba(34,197,94,0.14)', stroke: '#22C55E', 'stroke-width': 3 }, ruG);
  T(ruG, -182, -90, 'ADOPTED < 6 MONTHS', { size: 17.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const rGood = meter(ruG, { w: 244, h: 26, color: '#22C55E', track: '#1E293B', label: 'IQ & Attachment Catch-Up', labelSize: 14.5, labelFill: '#E2E8F0' });
  tr(rGood, -304, -36);
  T(ruG, -182, 24, 'By ages 4, 6 & 11:\nlargely indistinguishable\nfrom UK control adoptees!', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB, lh: 22 });

  // Vertical 6-month sensitive threshold line
  E('line', { x1: 0, y1: -126, x2: 0, y2: 94, stroke: '#FFE45C', 'stroke-width': 4, 'stroke-dasharray': '7 5' }, ruG);
  const cliffTag = chip(ruG, '6 MO', { size: 16, fill: '#B45309', stroke: '#FFE45C', sw: 2.5, color: '#FFFFFF' });
  tr(cliffTag, 0, -14);

  // Right: Adopted > 6 months (especially > 24 months)
  E('rect', { x: 32, y: -126, width: 300, height: 220, rx: 16, fill: 'rgba(251,146,60,0.14)', stroke: '#FB923C', 'stroke-width': 3 }, ruG);
  T(ruG, 182, -90, 'ADOPTED > 6 / > 24 MO', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FDBA74' });
  const rRisk = meter(ruG, { w: 244, h: 26, color: '#FB923C', track: '#1E293B', label: 'Persistent Risk Rate', labelSize: 14.5, labelFill: '#E2E8F0' });
  tr(rRisk, 60, -36);
  T(ruG, 182, 24, 'Elevated **disinhibited**\n**attachment**, cognitive delays\n& **quasi-autistic** features', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB, lh: 22 });

  // Bottom Causality & Policy strip
  E('rect', { x: -332, y: 112, width: 664, height: 96, rx: 14, fill: 'rgba(15,23,42,0.94)', stroke: '#C084FC', 'stroke-width': 2.5 }, ruG);
  T(ruG, 0, 146, '**Causality:** Natural experiment — prenatal malnutrition & genetics not randomised!', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FCA5A5', font: FB });
  T(ruG, 0, 182, '**Change & Policy:** Supports **sensitive period** & global foster-care reform!', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });

  d.shot(0, { set: 'stage', cast: { synapse: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('iwm') - 0.05, { conf: 'schema', cast: { schema: { x: 235, y: 445, s: 1.0, mood: 'happy' } } })
    .shot(at('strange') - 0.05, { set: 'stage', cast: { method: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('meta') - 0.05, { set: 'stage', cast: { schema: { x: 205, y: 465, s: 0.96, mood: 'smug' } } })
    .shot(at('hlemic') - 0.05, { set: 'room', cast: { dr_bose: { x: 205, y: 495, s: 0.95, mood: 'deadpan' } } })
    .shot(at('rutter') - 0.05, { set: 'stage', cast: { synapse: { x: 205, y: 465, s: 0.96, mood: 'happy' } } });

  d.pop(bwG, at('bowlby') + 0.06, end('bowlby') + 0.2, 780, 385);
  d.pop(iwG, at('iwm') + 0.06, end('iwm') + 0.2, 780, 385);
  d.pop(ssG, at('strange') + 0.06, end('strange') + 0.2, 780, 385);
  d.pop(mtG, at('meta') + 0.06, end('meta') + 0.2, 780, 385);
  d.pop(hlG, at('hlemic') + 0.06, end('hlemic') + 0.2, 780, 385);
  d.pop(ruG, at('rutter') + 0.06, end('rutter') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('iwm') && t <= end('iwm') + 0.3) {
      iwNodes.forEach((n, i) => op(n, P(t, at('iwm') + 0.12 + i * 0.75, 0.38, pop)));
      const pL = P(t, at('iwm') + 0.5, 2.2, easeOut);
      ia1.set(pL); ia2.set(pL); ia3.set(pL); ia4.set(pL);
      attr(iwRing, 'stroke-width', 3.5 + 2 * wave(t, 1.2));
    }
    if (t >= at('strange') && t <= end('strange') + 0.3) {
      ssTiles.forEach((tg, i) => op(tg, P(t, at('strange') + 0.2 + i * 1.35, 0.4, pop)));
    }
    if (t >= at('meta') && t <= end('meta') + 0.3) {
      const pBar = P(t, at('meta') + 0.25, 1.4, easeOut);
      allBars.forEach(({ r, lb, pct }) => {
        const hh = pct * sc * pBar;
        attr(r, 'y', baseY - hh);
        attr(r, 'height', hh);
        attr(lb, 'y', baseY - hh - 6);
        op(lb, pBar);
      });
      attr(ratioBanner, 'stroke-width', 2.5 + 2 * wave(t, 1.2));
    }
    if (t >= at('hlemic') && t <= end('hlemic') + 0.3) {
      mCards.forEach((c, i) => op(c, P(t, at('hlemic') + 0.2 + i * 0.5, 0.35, pop)));
    }
    if (t >= at('rutter') && t <= end('rutter') + 0.3) {
      const pR = P(t, at('rutter') + 0.35, 1.2, easeOut);
      rGood.set(0.92 * pR);
      rRisk.set(0.68 * pR);
    }
  };
});

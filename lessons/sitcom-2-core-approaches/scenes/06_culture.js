/* Scene 6: 2.6 Culture, Acculturation & Integration.
   Covers Cultural Dimensions (Hofstede, Markus & Kitayama 1991, Bond & Smith 1996, Berry 1967,
   Ecological Fallacy), Enculturation (Odden & Rochat 2004) vs Acculturation, Showpiece 1:
   Berry's (1997) 2x2 Acculturation Matrix (I-A-S-M), HL Cultural Neuroscience Bridge (Zhu et al., 2007),
   and Showpiece 2: Biopsychosocial 3-Approach Integration Venn. */
scene('culture', S => {
  const { at, end, mid } = S;
  const d = ibpsyDirector(S);

  d.add('room', ibpsyRoom(d.bg));
  d.add('stage', ibpsyStageBg(d.bg));
  d.who('dr_bose'); d.who('schema'); d.who('method'); d.who('synapse');

  // 1. Cultural Dimensions & Ecological Fallacy ('dimensions')
  const dimG = G(d.fg);
  const dimCmp = ibpsyCompare(dimG,
    { title: 'INDIVIDUALISM', col: '#38BDF8',
      body: '• **Independent** self-construal\n• Personal autonomy & goals\n• **Berry (1967):** Inuit (low)' },
    { title: 'COLLECTIVISM', col: '#F5B731',
      body: '• **Interdependent** self-construal\n• Group harmony & duty\n• **Berry (1967):** Temne (high)' },
    { w: 720 });
  tr(dimCmp, 0, -68);
  E('rect', { x: -360, y: 102, width: 720, height: 112, rx: 16, fill: 'rgba(15,23,42,0.95)', stroke: '#FF6B6B', 'stroke-width': 3 }, dimG);
  T(dimG, 0, 134, 'BOND & SMITH (1996): 133 Asch replications across 17 countries', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(dimG, 0, 162, 'Higher collectivist conformity + declining US conformity since 1950s (**Change**)', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  T(dimG, 0, 192, '**ECOLOGICAL FALLACY:** National averages NEVER stereotype every individual!', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FCA5A5', boldFill: '#FF6B6B', font: FB });

  // 2. Enculturation vs Acculturation ('encult')
  const encCmp = ibpsyCompare(d.fg,
    { title: 'ENCULTURATION', col: '#4ADE80',
      body: '• Learning your **OWN heritage** first culture from childhood\n• **Odden & Rochat (2004):** Samoan children learned line-fishing & rank norms via **observational participation**' },
    { title: 'ACCULTURATION', col: '#C084FC',
      body: '• Psychological & cultural **Change** after sustained contact with a **NEW host culture**\n• Mapped across 2 orthogonal axes by **Berry (1997)**' },
    { w: 720 });

  // 3. Showpiece 1: Berry's (1997) 2x2 Acculturation Matrix ('berry')
  const berG = G(d.fg);
  E('rect', { x: -360, y: -235, width: 720, height: 470, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: IBPSY.accent2, 'stroke-width': 4 }, berG);
  T(berG, 0, -194, "BERRY'S (1997) ACCULTURATION MATRIX  (I–A–S–M)", { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Top & Side Axis Headers
  T(berG, 24, -154, 'Maintain Heritage Culture?', { size: 16, weight: 800, anchor: 'middle', fill: '#E2E8F0' });
  T(berG, -108, -130, 'YES', { size: 16, weight: 800, anchor: 'middle', fill: '#4ADE80' });
  T(berG, 156, -130, 'NO', { size: 16, weight: 800, anchor: 'middle', fill: '#FF6B6B' });

  const bYL = G(berG); tr(bYL, -310, 10, 1, -90);
  T(bYL, 0, 0, 'Host Society Contact?', { size: 16, weight: 800, anchor: 'middle', fill: '#E2E8F0' });
  T(berG, -270, -52, 'YES', { size: 15.5, weight: 800, anchor: 'middle', fill: '#4ADE80' });
  T(berG, -270, 82, 'NO', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FF6B6B' });

  // 4 Quadrants
  const qData = [
    ['INTEGRATION (Yes/Yes)', 'Bicultural · Lowest stress\nMei: Malaysian soc + rowing', '#4ADE80', 'rgba(34,197,94,0.2)', -108, -56],
    ['ASSIMILATION (No/Yes)', 'Adopts host norms,\ndrops heritage identity', '#38BDF8', 'rgba(56,189,248,0.16)', 156, -56],
    ['SEPARATION (Yes/No)', 'Keeps heritage only,\navoids host society', '#F5B731', 'rgba(245,183,49,0.16)', -108, 78],
    ['MARGINALIZATION (No/No)', 'Disconnected from both\nHighest acculturative stress!', '#FF6B6B', 'rgba(239,68,68,0.18)', 156, 78],
  ];
  const qCards = qData.map(([hd, desc, col, fill, cx, cy]) => {
    const qg = G(berG); tr(qg, cx, cy);
    const rEl = E('rect', { x: -124, y: -56, width: 248, height: 112, rx: 14, fill, stroke: col, 'stroke-width': 3 }, qg);
    T(qg, 0, -20, hd, { size: 15.5, weight: 800, anchor: 'middle', fill: col });
    T(qg, 0, 10, desc, { size: 14, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB, lh: 21 });
    return { qg, rEl };
  });

  E('rect', { x: -328, y: 150, width: 656, height: 60, rx: 12, fill: 'rgba(15,23,42,0.94)', stroke: '#FFE45C', 'stroke-width': 2.5 }, berG);
  T(berG, 0, 186, '**Perspective & Responsibility:** Host discrimination constrains whether Integration is attainable!', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  // 4. HL Cultural Neuroscience Bridge — Zhu et al. (2007) ('hlneuro')
  const hlG = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: '#EC4899', 'stroke-width': 4 }, hlG);
  T(hlG, 0, -174, 'HL CULTURAL NEUROSCIENCE · ZHU ET AL. (2007)', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(hlG, 0, -140, 'fMRI Medial Prefrontal Cortex (mPFC) Activation During Self vs Mother Trait Judgements', { size: 14.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Left: East Asian (overlapping mPFC)
  E('rect', { x: -326, y: -108, width: 310, height: 220, rx: 16, fill: 'rgba(236,72,153,0.14)', stroke: '#EC4899', 'stroke-width': 3 }, hlG);
  T(hlG, -171, -74, 'EAST ASIAN PARTICIPANTS', { size: 16.5, weight: 800, anchor: 'middle', fill: '#F472B6' });
  E('circle', { cx: -200, cy: 10, r: 52, fill: 'rgba(192,132,252,0.35)', stroke: '#C084FC', 'stroke-width': 3 }, hlG);
  E('circle', { cx: -142, cy: 10, r: 52, fill: 'rgba(236,72,153,0.35)', stroke: '#EC4899', 'stroke-width': 3 }, hlG);
  T(hlG, -214, 15, 'Self', { size: 16, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(hlG, -124, 15, 'Mother', { size: 15, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(hlG, -171, 88, 'Overlapping mPFC → interdependent self', { size: 14, weight: 700, anchor: 'middle', fill: '#FBCFE8', font: FB });

  // Right: Western (separate mPFC)
  E('rect', { x: 16, y: -108, width: 310, height: 220, rx: 16, fill: 'rgba(56,189,248,0.14)', stroke: '#38BDF8', 'stroke-width': 3 }, hlG);
  T(hlG, 171, -74, 'WESTERN PARTICIPANTS', { size: 16.5, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  E('circle', { cx: 100, cy: 10, r: 46, fill: 'rgba(56,189,248,0.35)', stroke: '#38BDF8', 'stroke-width': 3 }, hlG);
  E('circle', { cx: 242, cy: 10, r: 46, fill: 'rgba(148,163,184,0.22)', stroke: '#94A3B8', 'stroke-width': 2.5, 'stroke-dasharray': '5 4' }, hlG);
  T(hlG, 100, 15, 'Self', { size: 16, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(hlG, 242, 15, 'Mother', { size: 15, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
  T(hlG, 171, 88, 'Distinct mPFC → independent self', { size: 14, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });

  T(hlG, 0, 166, 'Long-term cultural immersion shapes neural recruitment — uniting **Bio + Sociocultural**!', { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  // 5. Showpiece 2: Biopsychosocial 3-Approach Integration Venn ('venn')
  const vnG = G(d.fg);
  E('rect', { x: -360, y: -235, width: 720, height: 470, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: IBPSY.gold, 'stroke-width': 4 }, vnG);
  T(vnG, 0, -194, 'BIOPSYCHOSOCIAL INTEGRATION · 3-APPROACH VENN', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // 3 Intersecting Venn Circles
  const cBio = E('circle', { cx: 0, cy: -68, r: 106, fill: 'rgba(236,72,153,0.22)', stroke: '#EC4899', 'stroke-width': 3.5 }, vnG);
  const cCog = E('circle', { cx: -104, cy: 66, r: 106, fill: 'rgba(56,189,248,0.22)', stroke: '#38BDF8', 'stroke-width': 3.5 }, vnG);
  const cSoc = E('circle', { cx: 104, cy: 66, r: 106, fill: 'rgba(245,183,49,0.22)', stroke: '#F5B731', 'stroke-width': 3.5 }, vnG);

  // Outer lobe labels (well clear of overlap!)
  T(vnG, 0, -126, 'BIOLOGICAL', { size: 16.5, weight: 800, anchor: 'middle', fill: '#F472B6' });
  T(vnG, 0, -98, 'Cortisol surge +\nAmygdala alarm', { size: 14, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB, lh: 19 });

  T(vnG, -134, 70, 'COGNITIVE', { size: 16, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(vnG, -134, 96, 'Catastrophizing\nschemas + WM', { size: 13.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB, lh: 18 });

  T(vnG, 134, 70, 'SOCIOCULTURAL', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FDE68A' });
  T(vnG, 134, 96, 'Peer & cultural\nevaluative norms', { size: 13.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB, lh: 18 });

  // Luminous center badge
  const ctr = G(vnG); tr(ctr, 0, 12);
  E('circle', { r: 44, fill: '#161026', stroke: '#FFE45C', 'stroke-width': 3.5 }, ctr);
  T(ctr, 0, -4, 'ORAL', { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(ctr, 0, 16, 'FREEZE', { size: 15, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  T(vnG, 0, 206, 'Weaving all three lenses avoids reductionism and earns top-band **Perspective**!', { size: 16, weight: 700, anchor: 'middle', fill: '#E2E8F0', boldFill: '#56D69B', font: FB });

  d.shot(0, { set: 'room', cast: { dr_bose: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('encult') - 0.05, { conf: 'schema', cast: { schema: { x: 235, y: 445, s: 1.0, mood: 'smug' } } })
    .shot(at('berry') - 0.05, { set: 'stage', cast: { method: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('hlneuro') - 0.05, { set: 'stage', cast: { synapse: { x: 205, y: 465, s: 0.96, mood: 'smug' } } })
    .shot(at('venn') - 0.05, { set: 'room', cast: { dr_bose: { x: 205, y: 495, s: 0.95, mood: 'happy' } } });

  d.pop(dimG, at('dimensions') + 0.06, end('dimensions') + 0.2, 780, 385);
  d.pop(encCmp, at('encult') + 0.06, end('encult') + 0.2, 780, 385);
  d.pop(berG, at('berry') + 0.06, end('berry') + 0.2, 780, 385);
  d.pop(hlG, at('hlneuro') + 0.06, end('hlneuro') + 0.2, 780, 385);
  d.pop(vnG, at('venn') + 0.06, end('venn') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('berry') && t <= end('berry') + 0.3) {
      qCards.forEach(({ qg, rEl }, i) => {
        op(qg, P(t, at('berry') + 0.4 + i * 1.3, 0.4, pop));
        if (i === 0) attr(rEl, 'stroke-width', 3 + 2.2 * wave(t, 1.0));
      });
    }
    if (t >= at('venn') && t <= end('venn') + 0.3) {
      op(cBio, P(t, at('venn') + 0.25, 0.5, pop));
      op(cCog, P(t, mid('venn', 0.28), 0.5, pop));
      op(cSoc, P(t, mid('venn', 0.52), 0.5, pop));
      op(ctr, P(t, mid('venn', 0.65), 0.45, pop));
    }
  };
});

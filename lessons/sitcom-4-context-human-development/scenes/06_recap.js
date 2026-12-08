/* Scene 6: Save yourself some marks (4 Topic 4 memory hooks + 6 rapid confessional FA2027 examiner traps). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = ibpsyDirector(S);

  d.add('room', ibpsyRoom(d.bg));
  d.who('dr_bose'); d.who('maya12'); d.who('synapse'); d.who('schema'); d.who('method');

  const banner = ibpsyCard(d.fg,
    '**SAVE YOURSELF SOME MARKS**\nFour Topic 4 memory hooks + six high-yield examiner traps',
    { w: 720, size: 29, stroke: IBPSY.gold, boldFill: '#FFE45C' });

  const hk1 = ibpsyCard(d.fg, '**Silly Penguins Can Fly:** Sensorimotor · Preop · Concrete · Formal', { w: 720, size: 17.5, icon: 'tick', stroke: IBPSY.accent, boldFill: '#E9D5FF' });
  const hk2 = ibpsyCard(d.fg, '**AM–FD (Marcia):** Achievement · Moratorium · Foreclosure · Diffusion', { w: 720, size: 17.5, icon: 'tick', stroke: IBPSY.sky, boldFill: '#7DD3FC' });
  const hk3 = ibpsyCard(d.fg, '**Cross-Cohort / Long-LAP:** Cross→Cohort · Long→Length/Attrition/Practice', { w: 720, size: 17, icon: 'tick', stroke: IBPSY.accent2, boldFill: '#5EEAD4' });
  const hk4 = ibpsyCard(d.fg, '**P–A–W–S:** Parental consent · Child assent · Withdrawal · Safeguarding', { w: 720, size: 16.5, icon: 'tick', stroke: IBPSY.gold, boldFill: '#FFE45C' });

  const TRAPS = [
    ['t1', 'TRAP 1 · PRUNING & ADOLESCENT BRAIN', '✗  Calling synaptic pruning "brain damage" or teen brains "broken"\n✓  Pruning + myelination sharpen circuits; teen risk spikes with **peers** (**Chein, 2011**) in transient **Change**!'],
    ['t2', 'TRAP 2 · PIAGET MEASUREMENT & VYGOTSKY', '✗  Listing Piaget\'s 4 stages without evaluating Measurement or sociocultural theory\n✓  Cite **Baillargeon (3.5 mo)** & **Hughes (90%)** + contrast against **Vygotsky\'s ZPD & scaffolding**!'],
    ['t3', 'TRAP 3 · STRANGE SITUATION & 1.5× SPREAD', '✗  Claiming van IJzendoorn & Kroonenberg proved Japanese/German parenting is insecure\n✓  Type B was modal **everywhere** · Imposed-etic critique · **Intra-cultural ~1.5× inter-cultural**!'],
    ['t4', 'TRAP 4 · RUTTER SENSITIVE PERIOD & CAUSALITY', '✗  Writing "Rutter proved institutional care causes autism" or irreversible damage\n✓  Natural experiment (prenatal confounds) → **6-month sensitive period** & **quasi-autistic** features!'],
    ['t5', 'TRAP 5 · ATTRITION DENOMINATOR & COHORT', '✗  Dividing dropouts by final Nₜ, or mixing cohort effects with attrition/practice\n✓  Always divide by **baseline N₀** · **Cohort** = cross-sectional · **Attrition/Practice** = longitudinal!'],
    ['t6', 'TRAP 6 · CHILD DISSENT & FORECLOSURE BIAS', '✗  Letting parental consent override a child\'s refusal, or judging Foreclosure as immature\n✓  **Child dissent ALWAYS wins** · Resilience = **Bio–Cog–Soc** · Foreclosure ≠ Western **Bias**!'],
  ].map(([id, tab, text]) => [id, ibpsyCard(d.fg, text, { w: 715, size: 21, tab, tabCol: '#B91C1C', stroke: IBPSY.gold, boldFill: '#56D69B' })]);

  d.shot(0, { set: 'room', cast: { dr_bose: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { maya12: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { conf: 'synapse', cast: { synapse: { x: 240, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t2') - 0.05, { conf: 'schema', cast: { schema: { x: 240, y: 440, s: 1.0, mood: 'smug' } } })
    .shot(at('t3') - 0.05, { conf: 'method', cast: { method: { x: 240, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t4') - 0.05, { conf: 'synapse', cast: { synapse: { x: 240, y: 440, s: 1.0, mood: 'deadpan' } } })
    .shot(at('t5') - 0.05, { conf: 'method', cast: { method: { x: 240, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t6') - 0.05, { conf: 'dr_bose', cast: { dr_bose: { x: 240, y: 455, s: 1.0, mood: 'deadpan' } } });

  d.pop(banner, at('intro') + 0.06, end('intro') + 0.2, 775, 355);
  d.pop(hk1, at('hooks') + 0.05, end('hooks') + 0.25, 775, 196);
  d.pop(hk2, mid('hooks', 0.20), end('hooks') + 0.25, 775, 306);
  d.pop(hk3, mid('hooks', 0.42), end('hooks') + 0.25, 775, 416);
  d.pop(hk4, mid('hooks', 0.62), end('hooks') + 0.25, 775, 526);

  TRAPS.forEach(([id, cardEl]) => d.pop(cardEl, at(id) + 0.06, end(id) + 0.2, 785, 380));

  return t => { d.upd(t); };
});

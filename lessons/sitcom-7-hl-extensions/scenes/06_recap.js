/* Scene 6: Save yourself some marks (4 HL memory hooks: W-E-I-R-D, I-E-D, C-A-R, M-E-C-S
   + 6 rapid confessional HL examiner traps directly from guide.ts). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = ibpsyDirector(S);

  d.add('room', ibpsyRoom(d.bg));
  d.who('dr_bose'); d.who('maya12'); d.who('method'); d.who('synapse'); d.who('schema');

  const banner = ibpsyCard(d.fg,
    '**SAVE YOURSELF SOME MARKS (HL ONLY)**\nFour HL memory hooks + six high-yield examiner traps',
    { w: 720, size: 28, stroke: IBPSY.gold, boldFill: '#FFE45C' });

  const hk1 = ibpsyCard(d.fg, '**W–E–I–R–D:** Western · Educated · Industrial · Rich · Democratic (96% vs 12%)', { w: 720, size: 16, icon: 'tick', stroke: '#FB923C', boldFill: '#FDBA74' });
  const hk2 = ibpsyCard(d.fg, '**I–E–D:** Imposed Etic (biased) → Emic Depth → Derived Etic (valid)', { w: 720, size: 16.5, icon: 'tick', stroke: IBPSY.sky, boldFill: '#7DD3FC' });
  const hk3 = ibpsyCard(d.fg, '**C–A–R:** Competence (mastery) · Autonomy (volition) · Relatedness', { w: 720, size: 16.5, icon: 'tick', stroke: IBPSY.accent2, boldFill: '#5EEAD4' });
  const hk4 = ibpsyCard(d.fg, '**M–E–C–S:** Mechanism → Evidence → Concept Critique → Synthesis', { w: 720, size: 16.5, icon: 'tick', stroke: IBPSY.gold, boldFill: '#FFE45C' });

  const TRAPS = [
    ['t1', 'TRAP 1 · WEIRD & ECOLOGICAL FALLACY', '✗  Writing "WEIRD means strange" or applying a country Hofstede score to one person\n✓  Unpack all 5 WEIRD letters · Split **imposed vs derived etic** · Avoid **ecological fallacy**!'],
    ['t2', 'TRAP 2 · DOPAMINE "PLEASURE HORMONE"', '✗  Calling dopamine the pleasure hormone released whenever something feels nice\n✓  Dopamine is a **neurotransmitter** for **RPE** (+burst, 0 flat, −dip) & **wanting**, NOT opioid **liking**!'],
    ['t3', 'TRAP 3 · REWARDS & AUTONOMY MYTHS', '✗  Saying ALL rewards kill intrinsic drive, or equating Autonomy with working alone\n✓  Overjustification hits **expected, tangible, controlling** rewards · Autonomy = **volitional endorsement**!'],
    ['t4', 'TRAP 4 · CAUSALITY & REPLICATIONS', '✗  Citing Ophir (2009) or Twenge (2018) as causal proof, or skipping replications\n✓  Flag **correlational** designs · Pair **Sparrow** with **Camerer (2018)** & **Dweck** with **Sisk (2018)**!'],
    ['t5', 'TRAP 5 · SCREEN TIME & p < 0.001', '✗  Treating "screen time" as one construct or confusing p < 0.001 with huge impact\n✓  Convert **r → R² × 100%** (**Orben 2019**: ~0.4%) · Split **passive** vs **active** use (**Verduyn 2015**)!'],
    ['t6', 'TRAP 6 · SILOS & CONCEPT BUZZWORDS', '✗  Writing isolated Culture/Motivation/Tech summaries or empty concept name-drops\n✓  Integrate **Biological + Cognitive + Sociocultural** mechanisms via **M–E–C–S**!'],
  ].map(([id, tab, text]) => [id, ibpsyCard(d.fg, text, { w: 710, size: 21.5, tab, tabCol: '#B91C1C', stroke: IBPSY.gold, boldFill: '#56D69B' })]);

  d.shot(0, { set: 'room', cast: { dr_bose: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { maya12: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { conf: 'method', cast: { method: { x: 240, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t2') - 0.05, { conf: 'synapse', cast: { synapse: { x: 240, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t3') - 0.05, { conf: 'schema', cast: { schema: { x: 240, y: 440, s: 1.0, mood: 'smug' } } })
    .shot(at('t4') - 0.05, { conf: 'method', cast: { method: { x: 240, y: 440, s: 1.0, mood: 'deadpan' } } })
    .shot(at('t5') - 0.05, { conf: 'dr_bose', cast: { dr_bose: { x: 240, y: 455, s: 1.0, mood: 'deadpan' } } })
    .shot(at('t6') - 0.05, { conf: 'maya12', cast: { maya12: { x: 240, y: 455, s: 1.0, mood: 'happy' } } });

  d.pop(banner, at('intro') + 0.06, end('intro') + 0.2, 775, 355);
  d.pop(hk1, at('hooks') + 0.05, end('hooks') + 0.25, 775, 200);
  d.pop(hk2, mid('hooks', 0.20), end('hooks') + 0.25, 775, 305);
  d.pop(hk3, mid('hooks', 0.40), end('hooks') + 0.25, 775, 410);
  d.pop(hk4, mid('hooks', 0.60), end('hooks') + 0.25, 775, 515);

  TRAPS.forEach(([id, cardEl]) => d.pop(cardEl, at(id) + 0.06, end(id) + 0.2, 785, 380));

  return t => { d.upd(t); };
});

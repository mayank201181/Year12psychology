/* Scene 6: Save yourself some marks (3 Topic 1 memory hooks + 6 rapid confessional FA2027 examiner traps). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = ibpsyDirector(S);

  d.add('room', ibpsyRoom(d.bg));
  d.who('dr_bose'); d.who('maya12'); d.who('method'); d.who('schema'); d.who('synapse');

  const banner = ibpsyCard(d.fg,
    '**SAVE YOURSELF SOME MARKS**\nThree FA2027 memory hooks + six high-yield examiner traps',
    { w: 720, size: 30, stroke: IBPSY.gold, boldFill: '#FFE45C' });

  const hk1 = ibpsyCard(d.fg, '**BC–CM–PR:** Bias · Causality · Change\nMeasurement · Perspective · Responsibility', { w: 720, size: 19, icon: 'tick', stroke: IBPSY.accent, boldFill: '#E9D5FF' });
  const hk2 = ibpsyCard(d.fg, '**E–S–I–O:** Experiments · Surveys · Interviews · Observations', { w: 720, size: 18.5, icon: 'tick', stroke: IBPSY.accent2, boldFill: '#5EEAD4' });
  const hk3 = ibpsyCard(d.fg, '**C–E–I–M:** Concept → Evidence → Impact → Modification + trade-off', { w: 720, size: 17, icon: 'tick', stroke: IBPSY.gold, boldFill: '#FFE45C' });

  const TRAPS = [
    ['t1', 'TRAP 1 · CORRELATION & "PROVES"', '✗  Claiming r = +0.85 proves causation, or writing "proves" in essays\n✓  Data **support** or **suggest** — correlations leave reverse causation & 3rd variables open!'],
    ['t2', 'TRAP 2 · SAMPLING vs ALLOCATION', '✗  Mixing random sampling with random allocation, or calling quasi a true exp\n✓  **Random sampling** = generalisation · **Random allocation** = internal validity · **Quasi** ≠ random!'],
    ['t3', 'TRAP 3 · RELIABILITY vs VALIDITY', '✗  Assuming high reliability means validity, or forgetting operational units\n✓  Hat-size IQ is **~99% reliable, 0% valid** · Always define measurable **IV & DV units**!'],
    ['t4', 'TRAP 4 · ANONYMITY & DEBRIEFING', '✗  Calling pseudonym interviews "anonymous", or thinking debriefing excuses harm\n✓  Pseudonyms = **confidentiality** · Debriefing **NEVER** justifies severe preventable harm!'],
    ['t5', 'TRAP 5 · OBSERVATIONS & TRADE-OFFS', '✗  Describing an observation with one word, or giving a fix with no trade-off\n✓  Specify all **3 axes** (setting, overt/covert, role) + sampling · Always weigh **trade-offs**!'],
    ['t6', 'TRAP 6 · FA2027 IA & HL STATS', '✗  Collecting live IA data, or claiming p < 0.05 automatically means a big effect\n✓  FA2027 IA = **2,200-word Research Proposal ONLY** · HL: check **Cohen\'s d** + **reflexivity**!'],
  ].map(([id, tab, text]) => [id, ibpsyCard(d.fg, text, { w: 710, size: 22, tab, tabCol: '#B91C1C', stroke: IBPSY.gold, boldFill: '#56D69B' })]);

  d.shot(0, { set: 'room', cast: { dr_bose: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { maya12: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { conf: 'method', cast: { method: { x: 240, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t2') - 0.05, { conf: 'schema', cast: { schema: { x: 240, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t3') - 0.05, { conf: 'synapse', cast: { synapse: { x: 240, y: 440, s: 1.0, mood: 'smug' } } })
    .shot(at('t4') - 0.05, { conf: 'method', cast: { method: { x: 240, y: 440, s: 1.0, mood: 'deadpan' } } })
    .shot(at('t5') - 0.05, { conf: 'dr_bose', cast: { dr_bose: { x: 240, y: 455, s: 1.0, mood: 'deadpan' } } })
    .shot(at('t6') - 0.05, { conf: 'maya12', cast: { maya12: { x: 240, y: 455, s: 1.0, mood: 'happy' } } });

  d.pop(banner, at('intro') + 0.06, end('intro') + 0.2, 775, 355);
  d.pop(hk1, at('hooks') + 0.05, end('hooks') + 0.25, 775, 225);
  d.pop(hk2, mid('hooks', 0.30), end('hooks') + 0.25, 775, 375);
  d.pop(hk3, mid('hooks', 0.60), end('hooks') + 0.25, 775, 525);

  TRAPS.forEach(([id, cardEl]) => d.pop(cardEl, at(id) + 0.06, end(id) + 0.2, 785, 380));

  return t => { d.upd(t); };
});

/* Scene 7: Save yourself some marks (4 Topic 6 memory hooks + 6 rapid confessional examiner traps). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = ibpsyDirector(S);

  d.add('room', ibpsyRoom(d.bg));
  d.who('dr_bose'); d.who('maya12'); d.who('method'); d.who('synapse'); d.who('schema');

  const banner = ibpsyCard(d.fg,
    '**SAVE YOURSELF SOME MARKS**\nFour Topic 6 memory hooks + six high-yield examiner traps',
    { w: 720, size: 30, stroke: IBPSY.gold, boldFill: '#FFE45C' });

  const hk1 = ibpsyCard(d.fg, '**ARRM:** Attention · Retention · Reproduction · Motivation (Bandura)', { w: 720, size: 17.5, icon: 'tick', stroke: IBPSY.accent, boldFill: '#E9D5FF' });
  const hk2 = ibpsyCard(d.fg, '**I–E–G:** Intrinsic + Extraneous + Germane ≤ WM Limit (Sweller)', { w: 720, size: 17.5, icon: 'tick', stroke: IBPSY.accent2, boldFill: '#5EEAD4' });
  const hk3 = ibpsyCard(d.fg, '**C–R–R–C:** Context · Report All · Reverse Order · Change View (CI)', { w: 720, size: 17.5, icon: 'tick', stroke: IBPSY.sky, boldFill: '#7DD3FC' });
  const hk4 = ibpsyCard(d.fg, '**I–F–U:** Inhibit (Stroop) · Flex (WCST) · Update (n-back) (Miyake)', { w: 720, size: 17.5, icon: 'tick', stroke: IBPSY.gold, boldFill: '#FFE45C' });

  const TRAPS = [
    ['t1', 'TRAP 1 · NEGATIVE REINFORCEMENT ≠ PUNISHMENT', '✗  Calling negative reinforcement a mild punishment ("negative = bad")\n✓  Check direction first: **reinforcement** ALWAYS increases behaviour (− = remove aversive alarm)!'],
    ['t2', 'TRAP 2 · EXTINCTION & CLASSICAL LABELS', '✗  Claiming extinction erases original learning, or confusing UCR & CR\n✓  **Spontaneous recovery** proves new inhibitory learning · Always pair **UCR↔UCS** and **CR↔CS**!'],
    ['t3', 'TRAP 3 · COGNITIVE LOAD & QUANT GAINS', '✗  Aiming for "zero cognitive load", or confusing 22 pp with 55% relative gain\n✓  Cut **extraneous** clutter to expand **germane** growth · Relative gain divides by baseline!'],
    ['t4', 'TRAP 4 · LOFTUS EXP 2 & YUILLE BALANCE', '✗  Citing Loftus Exp 1 alone, or writing "low ecological validity" as a one-liner\n✓  Include **Exp 2 broken glass (32% vs 14% vs 12%)** AND contrast **Yuille & Cutshall (1986)**!'],
    ['t5', 'TRAP 5 · FIXEDNESS vs EINSTELLUNG · FI vs FR', '✗  Mixing Duncker with Luchins, or swapping Fixed-Interval & Fixed-Ratio\n✓  **Fixedness** = fixed object · **Einstellung** = fixed formula · **Interval** = time, **Ratio** = count!'],
    ['t6', 'TRAP 6 · SES DETERMINISM & HL BILINGUALISM', '✗  Treating low-SES EF gaps as fixed genes, or citing Bialystok uncritically at HL\n✓  SES stress & nutrition are modifiable (**Change**) · Cite **Lehtonen (2018)** publication bias!'],
  ].map(([id, tab, text]) => [id, ibpsyCard(d.fg, text, { w: 710, size: 21.5, tab, tabCol: '#B91C1C', stroke: IBPSY.gold, boldFill: '#56D69B' })]);

  d.shot(0, { set: 'room', cast: { dr_bose: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { maya12: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { conf: 'method', cast: { method: { x: 240, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t2') - 0.05, { conf: 'synapse', cast: { synapse: { x: 240, y: 440, s: 1.0, mood: 'smug' } } })
    .shot(at('t3') - 0.05, { conf: 'schema', cast: { schema: { x: 240, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t4') - 0.05, { conf: 'dr_bose', cast: { dr_bose: { x: 240, y: 455, s: 1.0, mood: 'deadpan' } } })
    .shot(at('t5') - 0.05, { conf: 'maya12', cast: { maya12: { x: 240, y: 455, s: 1.0, mood: 'happy' } } })
    .shot(at('t6') - 0.05, { conf: 'method', cast: { method: { x: 240, y: 440, s: 1.0, mood: 'deadpan' } } });

  d.pop(banner, at('intro') + 0.06, end('intro') + 0.2, 775, 355);
  d.pop(hk1, at('hooks') + 0.05, end('hooks') + 0.25, 775, 190);
  d.pop(hk2, mid('hooks', 0.24), end('hooks') + 0.25, 775, 305);
  d.pop(hk3, mid('hooks', 0.48), end('hooks') + 0.25, 775, 420);
  d.pop(hk4, mid('hooks', 0.72), end('hooks') + 0.25, 775, 535);

  TRAPS.forEach(([id, cardEl]) => d.pop(cardEl, at(id) + 0.06, end(id) + 0.2, 785, 380));

  return t => { d.upd(t); };
});

/* Scene 6: Save yourself some marks (4 Topic 5 memory hooks + 6 rapid confessional FA2027 examiner traps). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = ibpsyDirector(S);

  d.add('room', ibpsyRoom(d.bg));
  d.who('dr_bose'); d.who('maya12'); d.who('synapse'); d.who('schema'); d.who('method');

  const banner = ibpsyCard(d.fg,
    '**SAVE YOURSELF SOME MARKS**\nFour Topic 5 memory hooks + six high-yield examiner traps',
    { w: 720, size: 29, stroke: IBPSY.gold, boldFill: '#FFE45C' });

  const hk1 = ibpsyCard(d.fg, '**CCDS (Gottman):** Criticism · Contempt (#1!) · Defensiveness · Stonewalling', { w: 720, size: 17, icon: 'tick', stroke: IBPSY.bad, boldFill: '#FCA5A5' });
  const hk2 = ibpsyCard(d.fg, '**I–D–S–G (Duck):** Intrapsychic → Dyadic → Social → Grave-Dressing', { w: 720, size: 17.5, icon: 'tick', stroke: IBPSY.accent, boldFill: '#E9D5FF' });
  const hk3 = ibpsyCard(d.fg, '**N–I–R–K–A (Latané & Darley):** Notice · Interpret · Responsibility · Know · Act', { w: 720, size: 16.5, icon: 'tick', stroke: IBPSY.sky, boldFill: '#7DD3FC' });
  const hk4 = ibpsyCard(d.fg, '**E–C–I–S (Allport):** Equal status · Common goals · Intergroup coop · Support', { w: 720, size: 16.5, icon: 'tick', stroke: IBPSY.good, boldFill: '#86EFAC' });

  const TRAPS = [
    ['t1', 'TRAP 1 · CONTEXT 3 & CORRELATION', '✗  Calling Human Relationships a legacy Paper 2 Option, or proving causation from scans / Gupta & Singh\n✓  **FA2027 Compulsory Context 3** · Link to **6 Core Concepts** · Cross-sectional = cohort & survivorship bias!'],
    ['t2', 'TRAP 2 · CONTEMPT & COMMITMENT', '✗  Confusing Criticism with Contempt, or claiming satisfaction alone keeps couples together\n✓  **Contempt** (mockery/eye-rolling) is #1 divorce predictor · **Rusbult C = S − A + I** explains staying!'],
    ['t3', 'TRAP 3 · HAMILTON RELATEDNESS (r)', '✗  Assigning r = 0.5 to a half-sibling/grandparent, or 0.25 to a first cousin in rB > C\n✓  Exact diploid **r**: Full sib/parent **0.5** · Half-sib/GP/aunt **0.25** · First cousin **0.125**!'],
    ['t4', 'TRAP 4 · BYSTANDER MECHANISMS & PILIAVIN', '✗  Merging pluralistic ignorance with diffusion, or citing Piliavin (1969) as supporting diffusion\n✓  Step 2 = ambiguity · Step 3 = 1/N · Piliavin = **95% cane, NO diffusion** · Philpot (2020) = **90.9%**!'],
    ['t5', 'TRAP 5 · PREJUDICE TERMS & HL IAT', '✗  Blurring stereotype/prejudice/discrimination, or claiming high IAT proves conscious discrimination\n✓  **Belief / Attitude / Behaviour** · **Oswald (2013, HL)**: modest reliability (r ≈ 0.4–0.5), weak prediction!'],
    ['t6', 'TRAP 6 · ALLPORT CONTACT CONDITIONS', '✗  Writing Allport\'s Contact Hypothesis as merely "bringing rival groups together"\n✓  Mere contact failed at Robbers Cave → require **superordinate goals** + **E–C–I–S** (4 conditions)!'],
  ].map(([id, tab, text]) => [id, ibpsyCard(d.fg, text, { w: 715, size: 20.5, tab, tabCol: '#B91C1C', stroke: IBPSY.gold, boldFill: '#56D69B' })]);

  d.shot(0, { set: 'room', cast: { dr_bose: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { maya12: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { conf: 'synapse', cast: { synapse: { x: 240, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t2') - 0.05, { conf: 'schema', cast: { schema: { x: 240, y: 440, s: 1.0, mood: 'smug' } } })
    .shot(at('t3') - 0.05, { conf: 'synapse', cast: { synapse: { x: 240, y: 440, s: 1.0, mood: 'deadpan' } } })
    .shot(at('t4') - 0.05, { conf: 'method', cast: { method: { x: 240, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t5') - 0.05, { conf: 'schema', cast: { schema: { x: 240, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t6') - 0.05, { conf: 'dr_bose', cast: { dr_bose: { x: 240, y: 455, s: 1.0, mood: 'deadpan' } } });

  d.pop(banner, at('intro') + 0.06, end('intro') + 0.2, 775, 355);
  d.pop(hk1, at('hooks') + 0.05, end('hooks') + 0.25, 775, 196);
  d.pop(hk2, mid('hooks', 0.22), end('hooks') + 0.25, 775, 306);
  d.pop(hk3, mid('hooks', 0.44), end('hooks') + 0.25, 775, 416);
  d.pop(hk4, mid('hooks', 0.66), end('hooks') + 0.25, 775, 526);

  TRAPS.forEach(([id, cardEl]) => d.pop(cardEl, at(id) + 0.06, end(id) + 0.2, 785, 380));

  return t => { d.upd(t); };
});

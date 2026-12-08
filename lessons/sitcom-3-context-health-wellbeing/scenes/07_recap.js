/* Scene 7: Save yourself some marks (3 Topic 3 mnemonics + 6 rapid confessional FA2027 examiner traps). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = ibpsyDirector(S);

  d.add('room', ibpsyRoom(d.bg));
  d.who('dr_bose'); d.who('maya12'); d.who('method'); d.who('synapse'); d.who('schema');

  const banner = ibpsyCard(d.fg,
    '**SAVE YOURSELF SOME MARKS**\nThree Topic 3 memory hooks + six high-yield examiner traps',
    { w: 720, size: 29, stroke: IBPSY.gold, boldFill: '#FFE45C' });

  const hk1 = ibpsyCard(d.fg, '**C–M–3–U (Brown & Harris):** No Confiding bond · Lost Mother < 11 · 3+ kids · Unemployed', { w: 720, size: 17.5, icon: 'tick', stroke: IBPSY.accent, boldFill: '#E9D5FF' });
  const hk2 = ibpsyCard(d.fg, '**SAM** = Speed, Adrenaline, Medulla  vs  **HPA** = Hours, Pituitary ACTH, Cortex Cortisol', { w: 720, size: 17.5, icon: 'tick', stroke: IBPSY.accent2, boldFill: '#5EEAD4' });
  const hk3 = ibpsyCard(d.fg, '**SS–BB–CS (HBM):** Susceptibility · Severity · Benefits − Barriers · Cues · Self-efficacy', { w: 720, size: 17.5, icon: 'tick', stroke: IBPSY.gold, boldFill: '#FFE45C' });

  const TRAPS = [
    ['t1', 'TRAP 1 · RELIABILITY ≠ VALIDITY', '✗  Claiming high inter-rater reliability proves a DSM-5-TR diagnosis is valid\n✓  Clinicians can consistently apply a biased label (**High Reliability, Low Validity**)!'],
    ['t2', 'TRAP 2 · OUTDATED STUDIES & SEROTONIN', '✗  Citing Caspi (2003) or Rosenhan (1973) uncritically — or SSRIs proving low serotonin\n✓  Add **Border (2019)**, **DSM-II / Cahalan (2019)**, **Moncrieff (2022)** & treatment–aetiology fallacy!'],
    ['t3', 'TRAP 3 · THREE ISOLATED SILOS', '✗  Writing Bio, Cog, and Socio paragraphs with zero cross-level connection\n✓  Trace **biopsychosocial interaction** (social stress → HPA cortisol → negative schemas)!'],
    ['t4', 'TRAP 4 · KIRSCH & CLINICAL SIGNIFICANCE', '✗  Mixing p < 0.05 with clinical relief, or calling Kirsch "SSRIs are useless placebos"\n✓  Check **NNT** & **≥ 3 HAM-D**; balance **Kirsch (2008)** severity with **Cipriani (2018)**!'],
    ['t5', 'TRAP 5 · MEDULLA vs CORTEX & COPING', '✗  Swapping adrenaline (medulla) with cortisol (cortex), or condemning emotion-focused coping\n✓  **SAM = Medulla/Adrenaline** · **HPA = Cortex/Cortisol** · Emotion coping fits uncontrollable grief!'],
    ['t6', 'TRAP 6 · FEAR POSTERS & HL ADAPTATION', '✗  Assuming fear posters change teen habits, or equating cultural adaptation with translation\n✓  Close the **intention–behaviour gap** with **structural policy** · **HL:** **emic** norms & digital privacy!'],
  ].map(([id, tab, text]) => [id, ibpsyCard(d.fg, text, { w: 715, size: 21, tab, tabCol: '#B91C1C', stroke: IBPSY.gold, boldFill: '#56D69B' })]);

  d.shot(0, { set: 'room', cast: { dr_bose: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { maya12: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { conf: 'method', cast: { method: { x: 240, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t2') - 0.05, { conf: 'synapse', cast: { synapse: { x: 240, y: 440, s: 1.0, mood: 'smug' } } })
    .shot(at('t3') - 0.05, { conf: 'schema', cast: { schema: { x: 240, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t4') - 0.05, { conf: 'dr_bose', cast: { dr_bose: { x: 240, y: 455, s: 1.0, mood: 'deadpan' } } })
    .shot(at('t5') - 0.05, { conf: 'synapse', cast: { synapse: { x: 240, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t6') - 0.05, { conf: 'maya12', cast: { maya12: { x: 240, y: 455, s: 1.0, mood: 'happy' } } });

  d.pop(banner, at('intro') + 0.06, end('intro') + 0.2, 775, 355);
  d.pop(hk1, at('hooks') + 0.05, end('hooks') + 0.25, 775, 225);
  d.pop(hk2, mid('hooks', 0.30), end('hooks') + 0.25, 775, 375);
  d.pop(hk3, mid('hooks', 0.62), end('hooks') + 0.25, 775, 525);

  TRAPS.forEach(([id, cardEl]) => d.pop(cardEl, at(id) + 0.06, end(id) + 0.2, 785, 380));

  return t => { d.upd(t); };
});

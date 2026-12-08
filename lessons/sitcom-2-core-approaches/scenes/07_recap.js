/* Scene 7: Save yourself some marks (5 Topic 2 memory hooks + 6 rapid confessional examiner traps). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = ibpsyDirector(S);

  d.add('room', ibpsyRoom(d.bg));
  d.who('dr_bose'); d.who('maya12'); d.who('synapse'); d.who('method'); d.who('schema');

  const banner = ibpsyCard(d.fg,
    '**SAVE YOURSELF SOME MARKS**\nFive Topic 2 memory hooks + six high-yield examiner traps',
    { w: 720, size: 29, stroke: IBPSY.gold, boldFill: '#FFE45C' });

  // Clean 5-row Memory Hooks panel (fits comfortably without clipping!)
  const hkG = G(d.fg);
  E('rect', { x: -360, y: -230, width: 720, height: 460, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: IBPSY.accent, 'stroke-width': 4 }, hkG);
  T(hkG, 0, -186, 'FIVE TOPIC 2 MEMORY HOOKS', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const hkRows = [
    ['A-GO / ANT', 'A-GO-nist = GO (boosts / SSRI) · ANT-agonist = blocks!', '#EC4899'],
    ['C–P–V–E', 'Working Memory: Central Exec · Phonological · Visuospatial · Episodic', '#38BDF8'],
    ['C–I–C → P', 'Social Identity: Categorization · Identification · Comparison → Pos. Dist.', '#C084FC'],
    ['A–R–R–M', 'Bandura SCT: Attention · Retention · Reproduction · Motivation', '#4ADE80'],
    ['I–A–S–M', 'Berry Acculturation: Integration · Assimilation · Separation · Marginal.', '#F5B731'],
  ].map(([tag, desc, col], i) => {
    const rg = G(hkG); tr(rg, 0, -124 + i * 74);
    E('rect', { x: -332, y: -28, width: 664, height: 60, rx: 12, fill: 'rgba(15,23,42,0.94)', stroke: col, 'stroke-width': 2.5 }, rg);
    E('rect', { x: -320, y: -18, width: 138, height: 40, rx: 8, fill: 'rgba(255,255,255,0.08)', stroke: col, 'stroke-width': 1.8 }, rg);
    T(rg, -251, 8, tag, { size: 17, weight: 800, anchor: 'middle', fill: col });
    T(rg, -166, 7, desc, { size: 14.5, weight: 700, fill: '#FFFFFF', font: FB });
    return rg;
  });

  const TRAPS = [
    ['t1', 'TRAP 1 · MAGUIRE & MESSENGERS', '✗  Claiming Maguire (2000) alone proves causation, or mixing hormones & NTs\n✓  Longitudinal proof = **Woollett & Maguire (2011)** · **Hormones** = bloodstream (slower) vs **NTs** = synapse!'],
    ['t2', 'TRAP 2 · SSRIs ARE AGONISTS', '✗  Calling SSRIs "antagonists" because they block the reuptake transporter\n✓  Blocking reuptake leaves **more** cleft serotonin → SSRIs are functional **agonists**!'],
    ['t3', 'TRAP 3 · SYSTEM 1/2 & HEURISTICS', '✗  Placing System 1/2 in left/right hemispheres, or mixing availability & representativeness\n✓  **Functional modes**, not lobes · **Availability** = recall ease · **Representativeness** = stereotype/base rates!'],
    ['t4', 'TRAP 4 · FLASHBULBS & WITNESSES', '✗  Claiming flashbulb memories stay accurate, or calling all eyewitnesses useless\n✓  **Talarico & Rubin (2003):** only **confidence** stayed high · Compare lab Loftus vs **Yuille & Cutshall (1986)**!'],
    ['t5', 'TRAP 5 · CONFORMITY, OBEDIENCE & SCT', '✗  Mixing conformity with obedience, or saying punished Bobo-doll kids didn\'t learn\n✓  **Asch** = peers · **Milgram** = direct authority · **Bandura (1965):** **acquisition ≠ performance**!'],
    ['t6', 'TRAP 6 · CULTURE & HL fMRI', '✗  Swapping enculturation & acculturation, stereotyping nationals, or trusting fMRI blindly\n✓  **Enculturation** = own culture · **Acculturation** = host · Avoid **ecological fallacy** · **HL:** critique fMRI BOLD!'],
  ].map(([id, tab, text]) => [id, ibpsyCard(d.fg, text, { w: 710, size: 21, tab, tabCol: '#B91C1C', stroke: IBPSY.gold, boldFill: '#56D69B' })]);

  d.shot(0, { set: 'room', cast: { dr_bose: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { maya12: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { conf: 'synapse', cast: { synapse: { x: 240, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t2') - 0.05, { conf: 'method', cast: { method: { x: 240, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t3') - 0.05, { conf: 'schema', cast: { schema: { x: 240, y: 440, s: 1.0, mood: 'smug' } } })
    .shot(at('t4') - 0.05, { conf: 'dr_bose', cast: { dr_bose: { x: 240, y: 455, s: 1.0, mood: 'deadpan' } } })
    .shot(at('t5') - 0.05, { conf: 'method', cast: { method: { x: 240, y: 440, s: 1.0, mood: 'deadpan' } } })
    .shot(at('t6') - 0.05, { conf: 'maya12', cast: { maya12: { x: 240, y: 455, s: 1.0, mood: 'happy' } } });

  d.pop(banner, at('intro') + 0.06, end('intro') + 0.2, 775, 355);
  d.pop(hkG, at('hooks') + 0.06, end('hooks') + 0.25, 780, 385);
  TRAPS.forEach(([id, cardEl]) => d.pop(cardEl, at(id) + 0.06, end(id) + 0.2, 785, 380));

  return t => {
    d.upd(t);
    if (t >= at('hooks') && t <= end('hooks') + 0.3) {
      hkRows.forEach((rg, i) => op(rg, P(t, at('hooks') + 0.15 + i * 1.4, 0.38, pop)));
    }
  };
});

/* Scene 6: Save yourself some marks (3 HL Paper 3 memory hooks: S-D-P-E-C, C-T-D-C, C-L-A-I-M
   + 6 rapid confessional HL Paper 3 examiner traps directly from guide.ts). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = ibpsyDirector(S);

  d.add('room', ibpsyRoom(d.bg));
  d.who('dr_bose'); d.who('maya12'); d.who('method'); d.who('schema'); d.who('synapse');

  const banner = ibpsyCard(d.fg,
    '**SAVE YOURSELF SOME MARKS (HL PAPER 3)**\nThree Paper 3 memory hooks + six high-yield examiner traps',
    { w: 720, size: 27, stroke: IBPSY.gold, boldFill: '#FFE45C' });

  const hk1 = ibpsyCard(d.fg, '**S–D–P–E–C:** Skew · Dispersion (SD/IQR) · P-value · Effect size (d/r²) · Causality', { w: 720, size: 16.5, icon: 'tick', stroke: '#38BDF8', boldFill: '#7DD3FC' });
  const hk2 = ibpsyCard(d.fg, '**C–T–D–C ("Can Teens Defend Claims?"):** Credibility · Transferability · Dependability · Confirmability', { w: 720, size: 15.8, icon: 'tick', stroke: IBPSY.accent2, boldFill: '#5EEAD4' });
  const hk3 = ibpsyCard(d.fg, '**C–L–A–I–M (Q4 · 15m):** Claim · Link ≥3 of Sources 2–5 · Analyse · Include HL knowledge · Make conclusion', { w: 720, size: 15.5, icon: 'tick', stroke: IBPSY.gold, boldFill: '#FFE45C' });

  const TRAPS = [
    ['t1', 'TRAP 1 · GENERIC TEXTBOOK BOILERPLATE', '✗  Writing "small sample, low ecological validity" without reading the packet\n✓  Quote **exact M, SD, p, Cohen\'s d & participant IDs** linked to **Core Concepts**!'],
    ['t2', 'TRAP 2 · "PROVES H₁ 95%" OR "PROVES ZERO EFFECT"', '✗  Writing "p < 0.05 proves H₁ 95%" or "p = 0.09 proves zero effect"\n✓  Write **reject H₀** or **fail to reject H₀** (watching for low power / Type II) — NEVER "proves"!'],
    ['t3', 'TRAP 3 · HUGE-N SIGNIFICANCE & NEGATIVE r²', '✗  Treating p < 0.001 at N = 350,000 as huge impact, or calling r² negative\n✓  Check **Cohen\'s d** or non-negative **r² × 100%** — plus **reverse causality** & **third variables**!'],
    ['t4', 'TRAP 4 · QUAL SMALL-N & QUANTIFICATION BIAS', '✗  Dismissing N = 6 interviews as "worthless" OR calling 4 of 6 "67% globally"\n✓  Audit **C–T–D–C** (**Credibility, Transferability, Dependability, Confirmability**) via thick description!'],
    ['t5', 'TRAP 5 · TYPE I / II, BONFERRONI & N = 500 MYTH', '✗  Mixing Type I (α) & Type II (β), skipping Bonferroni, or thinking N = 500 fixes bias\n✓  Bonferroni **α_adj = 0.05 ÷ k** curbs Type I; fix **Bias/Measurement** first, not just larger N!'],
    ['t6', 'TRAP 6 · SILO SUMMARIES IN 15-MARK Q4', '✗  Listing Sources 2–5 separately without a claim verdict or own HL knowledge\n✓  Follow **C–L–A–I–M**: take a position, **triangulate ≥3 sources**, weigh evidence & add HL theory!'],
  ].map(([id, tab, text]) => [id, ibpsyCard(d.fg, text, { w: 710, size: 20.5, tab, tabCol: '#B91C1C', stroke: IBPSY.gold, boldFill: '#56D69B' })]);

  d.shot(0, { set: 'room', cast: { dr_bose: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { maya12: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { conf: 'method', cast: { method: { x: 235, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t2') - 0.05, { conf: 'dr_bose', cast: { dr_bose: { x: 235, y: 455, s: 1.0, mood: 'deadpan' } } })
    .shot(at('t3') - 0.05, { conf: 'schema', cast: { schema: { x: 235, y: 440, s: 1.0, mood: 'smug' } } })
    .shot(at('t4') - 0.05, { conf: 'synapse', cast: { synapse: { x: 235, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t5') - 0.05, { conf: 'method', cast: { method: { x: 235, y: 440, s: 1.0, mood: 'deadpan' } } })
    .shot(at('t6') - 0.05, { conf: 'maya12', cast: { maya12: { x: 235, y: 455, s: 1.0, mood: 'happy' } } });

  d.pop(banner, at('intro') + 0.06, end('intro') + 0.2, 775, 355);
  d.pop(hk1, at('hooks') + 0.05, end('hooks') + 0.25, 775, 240);
  d.pop(hk2, mid('hooks', 0.28), end('hooks') + 0.25, 775, 365);
  d.pop(hk3, mid('hooks', 0.56), end('hooks') + 0.25, 775, 495);

  TRAPS.forEach(([id, cardEl]) => d.pop(cardEl, at(id) + 0.06, end(id) + 0.2, 785, 380));

  return t => { d.upd(t); };
});

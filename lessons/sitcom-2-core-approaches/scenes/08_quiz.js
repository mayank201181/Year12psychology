/* Scene 8: Quick-fire quiz + callback stinger (outro card automatically hidden by ibpsyQuizScene
   before sting1; Synapse certifies Maya biopsychosocial as she corrects the bat-and-ball to $0.05,
   forgives Team Kandinsky, and calms her amygdala + cortisol before her oral exam!). */
scene('quiz', S => {
  const { at, mid } = S;
  const stg = G(S.root);
  const panel = G(stg);
  E('rect', { x: -345, y: -185, width: 690, height: 370, rx: 24, fill: 'rgba(22,16,38,0.96)', stroke: IBPSY.accent, 'stroke-width': 4 }, panel);
  T(panel, 0, -124, 'IB PSYCH SEMINAR P1 · TOPIC 2 AUDIT', { size: 22, weight: 800, anchor: 'middle', fill: IBPSY.gold, ls: 1 });
  const pass = T(panel, 0, -24, 'BIOPSYCHOSOCIAL MASTERY', { size: 42, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const score = chip(panel, '5 / 5  ·  BIO + COGNITIVE + SOCIOCULTURAL UNLOCKED', { size: 19, fill: '#14532D', stroke: '#56D69B', sw: 3, color: '#FFFFFF' });
  tr(score, 0, 44);
  const sub = T(panel, 0, 124, '"Ball = $0.05, Team Kandinsky forgiven, cortisol chilled — see you in Topic 3!"', { size: 17, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  const base = ibpsyQuizScene(S, {
    accent: IBPSY.accent,
    extra: t => {
      if (stg.parentNode.lastChild !== stg) stg.parentNode.appendChild(stg);
      const on = t >= at('sting1') - 0.05;
      op(stg, on ? 1 : 0);
      if (!on) return;
      ibpsyPop(panel, t, at('sting1'), 760, 395);
      op(pass, 0.35 + 0.65 * P(t, at('sting1') + 0.25, 0.35, pop));
      op(score, P(t, mid('sting1', 0.4), 0.3, pop));
      op(sub, P(t, mid('sting2', 0.3), 0.35, linear));
    },
  });
  return base;
});

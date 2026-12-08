/* Scene 2: 8.2 p-Values, Errors & Effect Size.
   Showpiece 1: Study A (N=4,000, p=0.008, d=0.08) vs Study B (N=36, p=0.071, d=0.62) Showdown.
   Showpiece 2: Null Distribution Bell Tail + Exact p-Value Definition & "Never Proves" Stamp.
   Showpiece 3: 2x2 Type I (α) vs Type II (β) Decision Matrix + Bonferroni Adjustment (10 tests -> 0.005).
   Showpiece 4: Cohen's d Overlap Curves (d=0.2 vs d=0.8) + Worked AI Coach Math (d ≈ 1.13).
   Showpiece 5: Pearson r vs Spearman ρ + Worked r = −0.60 -> r² = +36% Shared Variance & Causality Barrier.
   Showpiece 6: Orben & Przybylski (2019; 0.4%) + 2015 Open Science + 3-Check Inferential Audit. */
scene('inferential', S => {
  const { at, end, mid } = S;
  const d = ibpsyDirector(S);

  d.add('room', ibpsyRoom(d.bg));
  d.add('stage', ibpsyStageBg(d.bg));
  d.who('method'); d.who('dr_bose'); d.who('schema'); d.who('maya12'); d.who('synapse');

  // 1. Study A vs Study B Showdown ('abshow')
  const abG = G(d.fg);
  E('rect', { x: -360, y: -235, width: 720, height: 470, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: IBPSY.gold, 'stroke-width': 4 }, abG);
  T(abG, 0, -190, 'STATISTICAL SIGNIFICANCE ≠ PRACTICAL IMPACT', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Study A
  E('rect', { x: -332, y: -156, width: 318, height: 300, rx: 16, fill: 'rgba(15,23,42,0.94)', stroke: '#FB923C', 'stroke-width': 3 }, abG);
  T(abG, -173, -122, 'STUDY A · WELLBEING APP', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FDBA74' });
  T(abG, -173, -92, 'N = 4,000 teens · +0.4 / 100 pts', { size: 14.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  const cSigA = chip(abG, 'p = 0.008  (< 0.05 ✓ SIG)', { size: 15, fill: '#14532D', stroke: '#56D69B', sw: 2, color: '#56D69B' });
  tr(cSigA, -173, -46);
  const mDA = meter(abG, { w: 266, h: 24, color: '#FF6B6B', track: '#1E293B', label: "Cohen's d = 0.08 (NEGLIGIBLE)", labelSize: 14, labelFill: '#FCA5A5' });
  tr(mDA, -306, 20);
  T(abG, -173, 98, 'Massive **N** makes a microscopic\n0.4-pt ripple look "significant"!', { size: 14.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB, lh: 22 });

  // Study B
  E('rect', { x: 14, y: -156, width: 318, height: 300, rx: 16, fill: 'rgba(15,23,42,0.94)', stroke: '#38BDF8', 'stroke-width': 3 }, abG);
  T(abG, 173, -122, 'STUDY B · AUTONOMY MENTORING', { size: 16.5, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(abG, 173, -92, 'N = 36 teens · +12.0 / 100 pts', { size: 14.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  const cSigB = chip(abG, 'p = 0.071  (≥ 0.05 NOT SIG)', { size: 15, fill: '#7C2D12', stroke: '#FB923C', sw: 2, color: '#FDBA74' });
  tr(cSigB, 173, -46);
  const mDB = meter(abG, { w: 266, h: 24, color: '#56D69B', track: '#1E293B', label: "Cohen's d = 0.62 (MEDIUM–LARGE)", labelSize: 14, labelFill: '#56D69B' });
  tr(mDB, 40, 20);
  T(abG, 173, 98, 'Small **N** lowers statistical power\n(Type II risk) despite real impact!', { size: 14.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#56D69B', font: FB, lh: 22 });

  T(abG, 0, 192, 'Rule: **p** shrinks automatically as **N** grows — **Cohen\'s d** measures real-world size!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  // 2. Bell Tail & Exact p-Value Definition ('pval')
  const pvG = G(d.fg);
  E('rect', { x: -360, y: -235, width: 720, height: 470, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: IBPSY.accent, 'stroke-width': 4 }, pvG);
  T(pvG, 0, -190, 'NULL HYPOTHESIS (H₀) & EXACT p-VALUE DEFINITION', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Bell curve under H0 with shaded α = 0.05 tail
  E('rect', { x: -328, y: -158, width: 656, height: 170, rx: 14, fill: 'rgba(15,23,42,0.94)', stroke: '#C084FC', 'stroke-width': 2.5 }, pvG);
  T(pvG, -140, -130, 'Assuming H₀ is TRUE (No real difference / r = 0)', { size: 14.5, weight: 800, anchor: 'middle', fill: '#E9D5FF', font: FB });
  E('line', { x1: -292, y1: -10, x2: 292, y2: -10, stroke: '#94A3B8', 'stroke-width': 2 }, pvG);
  E('path', { d: 'M-270,-10 C-190,-10 -140,-116 0,-116 C140,-116 190,-10 270,-10', fill: 'rgba(167,139,250,0.2)', stroke: '#C084FC', 'stroke-width': 3.5 }, pvG);
  const tailFill = E('path', { d: 'M172,-38 C206,-18 232,-11 270,-10 L172,-10 Z', fill: 'rgba(255,107,107,0.72)', stroke: '#FF6B6B', 'stroke-width': 2 }, pvG);
  E('line', { x1: 172, y1: -112, x2: 172, y2: -10, stroke: '#FFE45C', 'stroke-width': 2.5, 'stroke-dasharray': '5 4' }, pvG);
  T(pvG, 232, -82, 'Tail α = 0.05\n(Reject H₀)', { size: 13.5, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB, lh: 18 });
  T(pvG, 0, -52, 'Retain / Fail to reject H₀', { size: 14, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Exact definition box
  E('rect', { x: -328, y: 28, width: 656, height: 84, rx: 14, fill: 'rgba(20,83,45,0.28)', stroke: '#56D69B', 'stroke-width': 2.5 }, pvG);
  T(pvG, 0, 60, '✓ **Exact p-value:** Probability of observing data **at least this extreme**', { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  T(pvG, 0, 88, '**assuming H₀ is true**  (H₁: one-tailed directional OR two-tailed non-directional)', { size: 15, weight: 700, anchor: 'middle', fill: '#A7F3D0', boldFill: '#FFE45C', font: FB });

  // Forbidden phrasing red box
  E('rect', { x: -328, y: 128, width: 656, height: 82, rx: 14, fill: 'rgba(127,29,29,0.28)', stroke: '#FF6B6B', 'stroke-width': 2.5 }, pvG);
  T(pvG, 0, 160, '✗ NEVER WRITE: "p = 0.008 means 99.2% proof" or "p = 0.09 proves H₀"!', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(pvG, 0, 188, 'Decision rule: **p < α → Reject H₀**  |  **p ≥ α → Fail to reject H₀**', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  // 3. 2x2 Type I / Type II Decision Matrix + Bonferroni ('errors')
  const erG = G(d.fg);
  E('rect', { x: -360, y: -235, width: 720, height: 470, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: IBPSY.sky, 'stroke-width': 4 }, erG);
  T(erG, 0, -190, 'TYPE I vs TYPE II ERRORS & BONFERRONI CORRECTION', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: 2x2 matrix
  T(erG, -158, -148, 'H₀ Actually TRUE', { size: 14, weight: 800, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(erG, 18, -148, 'H₀ Actually FALSE', { size: 14, weight: 800, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(erG, -296, -86, 'Reject H₀\n(p < α)', { size: 14, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB, lh: 18 });
  T(erG, -296, 26, 'Retain H₀\n(p ≥ α)', { size: 14, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB, lh: 18 });

  const cT1 = G(erG); tr(cT1, -158, -80);
  E('rect', { x: -82, y: -48, width: 164, height: 96, rx: 12, fill: 'rgba(234,88,12,0.28)', stroke: '#FB923C', 'stroke-width': 3 }, cT1);
  T(cT1, 0, -14, 'TYPE I ERROR', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FDBA74' });
  T(cT1, 0, 12, 'False Positive\nProb = **α**', { size: 14, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB, lh: 20 });

  E('rect', { x: -64, y: -128, width: 164, height: 96, rx: 12, fill: 'rgba(20,83,45,0.34)', stroke: '#56D69B', 'stroke-width': 2.5 }, erG);
  T(erG, 18, -88, 'CORRECT HIT', { size: 15, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(erG, 18, -60, 'Power = 1 − β', { size: 14, weight: 700, anchor: 'middle', fill: '#A7F3D0', font: FB });

  E('rect', { x: -240, y: -18, width: 164, height: 96, rx: 12, fill: 'rgba(20,83,45,0.34)', stroke: '#56D69B', 'stroke-width': 2.5 }, erG);
  T(erG, -158, 22, 'CORRECT', { size: 15, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(erG, -158, 50, 'True Negative', { size: 14, weight: 700, anchor: 'middle', fill: '#A7F3D0', font: FB });

  const cT2 = G(erG); tr(cT2, 18, 30);
  E('rect', { x: -82, y: -48, width: 164, height: 96, rx: 12, fill: 'rgba(202,138,4,0.28)', stroke: '#FACC15', 'stroke-width': 3 }, cT2);
  T(cT2, 0, -14, 'TYPE II ERROR', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FEF08A' });
  T(cT2, 0, 12, 'False Negative\nProb = **β**', { size: 14, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB, lh: 20 });

  // Right: Bonferroni & Power panel
  E('rect', { x: 118, y: -136, width: 218, height: 224, rx: 14, fill: 'rgba(15,23,42,0.94)', stroke: '#C084FC', 'stroke-width': 2.5 }, erG);
  T(erG, 227, -104, 'BONFERRONI FIX', { size: 16, weight: 800, anchor: 'middle', fill: '#E9D5FF' });
  T(erG, 227, -70, 'Multiple tests inflate\nType I (**p-hacking**)!', { size: 13.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FCA5A5', font: FB, lh: 20 });
  T(erG, 227, -14, '**α_adj = 0.05 ÷ k**', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(erG, 227, 22, '10 tests → **0.005**!\n(p = 0.04 fails!)', { size: 14, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB, lh: 22 });

  // Bottom Power bar
  E('rect', { x: -332, y: 108, width: 664, height: 96, rx: 14, fill: 'rgba(56,189,248,0.14)', stroke: '#38BDF8', 'stroke-width': 2.5 }, erG);
  T(erG, 0, 140, 'STATISTICAL POWER = 1 − β  (Probability of detecting a real effect)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(erG, 0, 172, 'Boost power with **larger N**, **smaller SD** (cleaner measurement), or larger **d**.\nTightening α (0.05 → 0.01) cuts **Type I** but raises **Type II** risk!', { size: 14, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB, lh: 21 });

  // 4. Cohen's d Overlap Curves & Worked AI Coach Calculation ('cohend')
  const cdG = G(d.fg);
  E('rect', { x: -360, y: -235, width: 720, height: 470, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: IBPSY.accent2, 'stroke-width': 4 }, cdG);
  T(cdG, 0, -190, "COHEN'S d · STANDARDIZED EFFECT SIZE", { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: Overlap visual (d = 0.2 vs d = 0.8)
  E('rect', { x: -332, y: -158, width: 318, height: 320, rx: 16, fill: 'rgba(15,23,42,0.94)', stroke: '#2DD4BF', 'stroke-width': 2.5 }, cdG);
  T(cdG, -173, -128, 'BENCHMARKS & OVERLAP', { size: 15.5, weight: 800, anchor: 'middle', fill: '#5EEAD4' });
  // Small d=0.2
  T(cdG, -173, -98, 'Small (d = 0.2) · 92% overlap', { size: 13.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  E('line', { x1: -306, y1: -16, x2: -40, y2: -16, stroke: '#94A3B8', 'stroke-width': 1.5 }, cdG);
  E('path', { d: 'M-292,-16 C-250,-16 -232,-82 -184,-82 C-136,-82 -118,-16 -76,-16', fill: 'rgba(167,139,250,0.32)', stroke: '#C084FC', 'stroke-width': 2.5 }, cdG);
  E('path', { d: 'M-270,-16 C-228,-16 -210,-82 -162,-82 C-114,-82 -96,-16 -54,-16', fill: 'rgba(45,212,191,0.32)', stroke: '#2DD4BF', 'stroke-width': 2.5 }, cdG);
  // Large d=0.8
  T(cdG, -173, 18, 'Large (d ≥ 0.8) · 69% overlap', { size: 13.5, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });
  E('line', { x1: -306, y1: 102, x2: -40, y2: 102, stroke: '#94A3B8', 'stroke-width': 1.5 }, cdG);
  E('path', { d: 'M-302,102 C-266,102 -248,36 -214,36 C-180,36 -162,102 -126,102', fill: 'rgba(167,139,250,0.32)', stroke: '#C084FC', 'stroke-width': 2.5 }, cdG);
  const sepCurve = E('path', { d: 'M-220,102 C-184,102 -166,36 -132,36 C-98,36 -80,102 -44,102', fill: 'rgba(45,212,191,0.32)', stroke: '#2DD4BF', 'stroke-width': 2.5 }, cdG);
  T(cdG, -173, 136, '<0.2 trivial · **0.2** S · **0.5** M · **0.8+** L', { size: 13.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  // Right: Worked AI-Coach Math
  E('rect', { x: 8, y: -158, width: 324, height: 320, rx: 16, fill: 'rgba(15,23,42,0.94)', stroke: '#FFE45C', 'stroke-width': 2.5 }, cdG);
  T(cdG, 170, -128, 'WORKED: AI COACH (n₁ = n₂ = 10)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(cdG, 170, -96, 'Autonomy: M₁ = 78, SD₁ = 8\nDirective: M₂ = 70, SD₂ = 6 (p = 0.021)', { size: 14, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB, lh: 21 });
  const cdSt1 = T(cdG, 170, -32, '1. SD_pooled = √((8² + 6²) ÷ 2)\n= √((64 + 36) ÷ 2) = √50 ≈ **7.07**', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#7DD3FC', font: FB, lh: 22 });
  const cdSt2 = T(cdG, 170, 32, '2. **d = (78 − 70) ÷ 7.07 ≈ 1.13**\n(LARGE practical effect ≥ 0.80!)', { size: 15, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB, lh: 22 });
  const cdSt3 = E('rect', { x: 26, y: 84, width: 288, height: 60, rx: 10, fill: 'rgba(251,146,60,0.18)', stroke: '#FB923C', 'stroke-width': 2 }, cdG);
  const cdSt3T = T(cdG, 170, 110, 'p = 0.021: **Reject H₀ at α = 0.05**\nbut **Retain H₀ at α = 0.01**!', { size: 14, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB, lh: 20 });

  T(cdG, 0, 198, 'Formula: **d = (M₁ − M₂) ÷ SD_pooled**  (independent of sample size N!)', { size: 15.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', boldFill: '#FFE45C', font: FB });

  // 5. Pearson r vs Spearman ρ + Shared Variance r² ('corr')
  const crG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: IBPSY.rose, 'stroke-width': 4 }, crG);
  T(crG, 0, -184, 'CORRELATIONS (r, ρ), SHARED VARIANCE (r²) & CAUSALITY', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Top split: Pearson vs Spearman
  E('rect', { x: -326, y: -152, width: 314, height: 96, rx: 14, fill: 'rgba(15,23,42,0.94)', stroke: '#38BDF8', 'stroke-width': 2.5 }, crG);
  T(crG, -169, -120, 'PEARSON r (Parametric)', { size: 16, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(crG, -169, -90, 'Linear interval / ratio data\nRange −1.00 to +1.00', { size: 14, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB, lh: 20 });

  E('rect', { x: 12, y: -152, width: 314, height: 96, rx: 14, fill: 'rgba(15,23,42,0.94)', stroke: '#C084FC', 'stroke-width': 2.5 }, crG);
  T(crG, 169, -120, 'SPEARMAN ρ (Non-Parametric)', { size: 16, weight: 800, anchor: 'middle', fill: '#C084FC' });
  T(crG, 169, -90, 'Ordinal / ranked or skewed\nmonotonic relationships', { size: 14, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB, lh: 20 });

  // Middle worked r² box
  E('rect', { x: -326, y: -36, width: 652, height: 128, rx: 14, fill: 'rgba(15,23,42,0.94)', stroke: '#FFE45C', 'stroke-width': 2.5 }, crG);
  T(crG, 0, -4, 'WORKED: N = 250 TEENS · SCROLLING vs WORKING MEMORY (r = −0.60, p < 0.001)', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(crG, 0, 26, '**r² = (−0.60)² = +0.36 = 36% shared variance**  (Always non-negative!)', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  const mR2 = meter(crG, { w: 540, h: 22, color: '#56D69B', track: '#1E293B', label: '36% shared variance · 64% explained by other factors!', labelSize: 14, labelFill: '#CBD5E1' });
  tr(mR2, -270, 56);

  // Bottom Causality barrier
  E('rect', { x: -326, y: 112, width: 652, height: 92, rx: 14, fill: 'rgba(127,29,29,0.28)', stroke: '#FF6B6B', 'stroke-width': 2.5 }, crG);
  T(crG, 0, 144, 'CAUSALITY BARRIER · EVEN r = −0.60, p < 0.001 ≠ CAUSATION', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(crG, 0, 174, '1. **Reverse causality:** tired/anxious teens scroll more at night\n2. **Third variables:** total sleep duration & academic stress!', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB, lh: 21 });

  // 6. Orben & Przybylski (2019) + Open Science + 3-Check Audit ('orben')
  const orG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(22,16,38,0.96)', stroke: IBPSY.gold, 'stroke-width': 4 }, orG);
  T(orG, 0, -184, 'REAL-WORLD CALIBRATION & 3-CHECK AUDIT', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: -326, y: -152, width: 652, height: 114, rx: 14, fill: 'rgba(15,23,42,0.94)', stroke: '#38BDF8', 'stroke-width': 2.5 }, orG);
  T(orG, 0, -120, 'ORBEN & PRZYBYLSKI (2019) · N > 350,000 ADOLESCENTS', { size: 15.5, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(orG, 0, -86, 'Digital tech gave **p < 0.001**, yet explained only **r² ≈ 0.4%** of wellbeing variance —\nroughly equal to **eating potatoes**, smaller than wearing glasses (**Responsibility**)!', { size: 14.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB, lh: 22 });

  E('rect', { x: -326, y: -22, width: 652, height: 74, rx: 14, fill: 'rgba(192,132,252,0.16)', stroke: '#C084FC', 'stroke-width': 2.5 }, orG);
  T(orG, 0, 10, '**2015 Open Science Collaboration (100 studies):** Average effect sizes halved →', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#E9D5FF', font: FB });
  T(orG, 0, 36, 'Modern reforms demand **preregistration**, **Cohen\'s d**, and **Bonferroni**.', { size: 14.5, weight: 700, anchor: 'middle', fill: '#E9D5FF', boldFill: '#56D69B', font: FB });

  // Compact 3-Check Inferential Audit box (y = 68..214, zero overflow!)
  E('rect', { x: -326, y: 68, width: 652, height: 146, rx: 14, fill: 'rgba(15,23,42,0.94)', stroke: IBPSY.accent2, 'stroke-width': 2.5 }, orG);
  T(orG, 0, 96, 'THE 3-CHECK INFERENTIAL AUDIT', { size: 15.5, weight: 800, anchor: 'middle', fill: '#5EEAD4' });
  const orRows = [
    ['1. p < α ?', 'Statistically significant (reject vs fail to reject H₀)?', 124],
    ['2. d / r² ?', 'Is the practical effect size meaningful in real life?', 158],
    ['3. CAUSAL ?', 'Random allocation, or reverse causality & 3rd variables?', 192],
  ].map(([tag, desc, ry]) => {
    const rg = G(orG); tr(rg, 0, ry);
    E('rect', { x: -308, y: -15, width: 122, height: 28, rx: 7, fill: 'rgba(245,183,49,0.2)', stroke: IBPSY.gold, 'stroke-width': 1.8 }, rg);
    T(rg, -247, 4, tag, { size: 14, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    T(rg, -172, 5, desc, { size: 15, weight: 700, fill: '#FFFFFF', font: FB });
    return rg;
  });

  d.shot(0, { set: 'stage', cast: { method: { x: 205, y: 465, s: 0.96, mood: 'smug' } } })
    .shot(at('pval') - 0.05, { set: 'room', cast: { dr_bose: { x: 205, y: 495, s: 0.95, mood: 'deadpan' } } })
    .shot(at('errors') - 0.05, { set: 'stage', cast: { schema: { x: 205, y: 465, s: 0.96, mood: 'annoyed' } } })
    .shot(at('cohend') - 0.05, { set: 'room', cast: { maya12: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('corr') - 0.05, { set: 'stage', cast: { synapse: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('orben') - 0.05, { set: 'room', cast: { dr_bose: { x: 205, y: 495, s: 0.95, mood: 'happy' } } });

  d.pop(abG, at('abshow') + 0.06, end('abshow') + 0.2, 780, 385);
  d.pop(pvG, at('pval') + 0.06, end('pval') + 0.2, 780, 385);
  d.pop(erG, at('errors') + 0.06, end('errors') + 0.2, 780, 385);
  d.pop(cdG, at('cohend') + 0.06, end('cohend') + 0.2, 780, 385);
  d.pop(crG, at('corr') + 0.06, end('corr') + 0.2, 780, 385);
  d.pop(orG, at('orben') + 0.06, end('orben') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('abshow') && t <= end('abshow') + 0.3) {
      const pA = P(t, at('abshow') + 0.25, 0.9, easeOut);
      const pB = P(t, mid('abshow', 0.35), 0.9, easeOut);
      mDA.set(0.08 * pA);
      mDB.set(0.62 * pB);
    }
    if (t >= at('pval') && t <= end('pval') + 0.3) {
      op(tailFill, 0.4 + 0.6 * P(t, mid('pval', 0.4), 0.4, easeOut));
    }
    if (t >= at('errors') && t <= end('errors') + 0.3) {
      const s1 = 1 + 0.04 * wave(t, 1.4);
      tr(cT1, -158, -80, t < mid('errors', 0.55) ? s1 : 1);
      tr(cT2, 18, 30, t >= mid('errors', 0.55) ? s1 : 1);
    }
    if (t >= at('cohend') && t <= end('cohend') + 0.3) {
      const pS = P(t, at('cohend') + 0.25, 0.9, easeOut);
      tr(sepCurve, lerp(-40, 0, pS), 0);
      op(cdSt1, P(t, mid('cohend', 0.38), 0.35, linear));
      op(cdSt2, P(t, mid('cohend', 0.60), 0.35, linear));
      const p3 = P(t, mid('cohend', 0.78), 0.35, linear);
      op(cdSt3, p3); op(cdSt3T, p3);
    }
    if (t >= at('corr') && t <= end('corr') + 0.3) {
      mR2.set(0.36 * P(t, mid('corr', 0.35), 0.9, easeOut));
    }
    if (t >= at('orben') && t <= end('orben') + 0.3) {
      orRows.forEach((rg, i) => op(rg, P(t, mid('orben', 0.52) + i * 0.45, 0.35, pop)));
    }
  };
});

/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: 'The 132-Minute Outlier',
      words: [
        ['FA2027 HL Paper 3', '1h 45m, 30-mark unseen mixed-method source packet on Culture, Motivation or Technology'],
        ['Extreme outlier', 'anomalous score like 132 minutes dragging both mean and range upward'],
        ['Statistical vs practical', 'low p-value from massive N never guarantees a large real-world Cohen\'s d'],
        ['6 Core Concepts', 'Bias, Causality, Change, Measurement, Perspective and Responsibility anchoring Paper 3'],
        ['Source specificity', 'quoting exact figures or participant lines instead of generic textbook boilerplate']
      ],
      qs: [
        {
          q: 'What are the exact duration, total marks, and HL grade weighting of the NEW FA2027 IB Psychology HL Paper 3?',
          o: ['1 hour, 24 marks, 20% of HL grade', '1 hour 45 minutes, 30 marks, 30% of HL grade', '2 hours, 40 marks, 35% of HL grade', '1 hour 15 minutes, 25 marks, 25% of HL grade'],
          a: 1,
          e: 'FA2027 HL Paper 3 lasts 1 hour 45 minutes, carries 30 marks (Q1 3 + Q2 6 + Q3 6 + Q4 15), and accounts for 30% of the final HL grade.'
        },
        {
          q: 'Why is Maya wrong to claim that p = 0.008 in a 4,000-teen study proves a wellbeing app 99.2% true with a huge effect?',
          o: ['Because p = 0.008 is greater than the standard alpha threshold of 0.05', 'Because p-values apply only to qualitative interview transcripts', 'Because p is the probability of extreme data assuming H₀ is true, and huge N detects trivial effects like d = 0.08', 'Because 4,000 teens is too small a sample to achieve statistical significance'],
          a: 2,
          e: 'A p-value never gives the probability that H₀ is true or proves H₁; at N = 4,000, even a tiny 0.4-point difference (Cohen\'s d = 0.08) becomes statistically significant.'
        }
      ]
    },
    descriptives: {
      title: '8.1 Quant Data: Skew, Spread & Graphs',
      words: [
        ['Positive skew', 'Mean greater than Median because high outliers pull the right tail upward'],
        ['Negative skew', 'Mean lower than Median due to low outliers or a ceiling effect'],
        ['Interquartile Range (IQR)', 'Q₃ minus Q₁ capturing middle 50% spread; pair with Median for skewed data'],
        ['Standard Deviation (SD)', 'average distance of scores from the mean; pair with Mean for normal data'],
        ['±1 SD vs 95% CI', 'raw individual score spread versus precision of the estimated population mean'],
        ['Truncated y-axis', 'bar chart starting above zero that visually exaggerates tiny raw score gaps']
      ],
      qs: [
        {
          q: 'Nine Year 12 students log study-app minutes: 20, 24, 25, 28, 30, 32, 34, 35, 132. Which pair accurately represents the typical student without outlier distortion?',
          o: ['Mean = 40 min and Range = 112 min', 'Median = 30 min and IQR = 10 min', 'Mode = 35 min and Range = 112 min', 'Mean = 30 min and IQR = 112 min'],
          a: 1,
          e: 'The 5th ordered score is Median = 30 min, Q₁ = 24.5, Q₃ = 34.5, so IQR = 34.5 − 24.5 = 10 min; Mean (40) and Range (112) are inflated by the 132-min outlier.'
        },
        {
          q: 'Removing public leaderboards moved intrinsic motivation from M = 25.0 (SD = 8.4) to M = 31.0 (SD = 4.2). What is the percentage change and SD interpretation?',
          o: ['+6% increase; halved SD shows scores became far less consistent', '+19.4% increase; halved SD indicates a severe positive outlier', '+24% increase; halved SD shows scores clustered much more tightly around the higher mean', '+24% increase; halved SD proves random allocation failed'],
          a: 2,
          e: 'Percentage change = ((31.0 − 25.0) / 25.0) × 100 = +24%. Halving SD from 8.4 to 4.2 reveals greater consistency across students.'
        }
      ]
    },
    inferential: {
      title: '8.2 p-Values, Errors & Effect Size',
      words: [
        ['p-value', 'probability of observing data at least this extreme assuming the null hypothesis is true'],
        ['Type I error (α)', 'false positive rejecting a true null hypothesis; inflated by multiple tests or p-hacking'],
        ['Type II error (β)', 'false negative failing to reject a false null; driven by small N or noise'],
        ['Bonferroni correction', 'dividing alpha by k tests to curb family-wise Type I error inflation'],
        ['Cohen\'s d', 'standardized mean separation in SD units: 0.2 small, 0.5 medium, 0.8 large'],
        ['Coefficient of determination (r²)', 'non-negative percentage of variance shared between two correlated variables']
      ],
      qs: [
        {
          q: 'In an AI-coach trial (n₁ = n₂ = 10, p = 0.021), autonomy students score M₁ = 78.0 (SD = 8.0) vs directive M₂ = 70.0 (SD = 6.0). What is Cohen\'s d and significance at α = 0.05 vs 0.01?',
          o: ['d ≈ 1.13 (large); reject H₀ at α = 0.05, fail to reject H₀ at α = 0.01', 'd ≈ 0.13 (negligible); reject H₀ at both α = 0.05 and α = 0.01', 'd ≈ 0.50 (medium); fail to reject H₀ at α = 0.05', 'd ≈ 1.13 (large); proves H₁ is 97.9% certain at α = 0.01'],
          a: 0,
          e: 'SD_pooled = √((64 + 36)/2) = √50 ≈ 7.07, so d = (78 − 70)/7.07 ≈ 1.13 (large). Since 0.021 < 0.05 but > 0.01, reject H₀ at 0.05 and fail to reject at 0.01.'
        },
        {
          q: 'A survey of 250 adolescents reports r = −0.60, p < 0.001 between late-night scrolling and morning working memory. What is the shared variance and causality verdict?',
          o: ['−36% shared variance; scrolling definitely causes memory decline', '+36% shared variance (64% unexplained); correlation cannot rule out reverse causality or third variables', '+60% shared variance; p < 0.001 proves experimental causality', '+0.36% shared variance; non-parametric Spearman rho must be negative'],
          a: 1,
          e: 'r² = (−0.60)² = +0.36, so 36% of variance is shared and 64% lies elsewhere; without random allocation, reverse causality and third variables (sleep, stress) remain possible.'
        }
      ]
    },
    qualitative: {
      title: '8.3 Qualitative Coding & Trustworthiness',
      words: [
        ['Inductive vs deductive', 'bottom-up data-driven emic coding versus top-down theory-driven coding risking confirmation bias'],
        ['Semantic vs latent', 'literal surface statements versus underlying cultural norms, identity pressures or power'],
        ['Credibility', 'truth value strengthened by member checking, triangulation and negative-case analysis'],
        ['Transferability', 'context fit judged via thick description rather than statistical generalization'],
        ['Personal & epistemological reflexivity', 'auditing researcher identity/power and how the chosen method constructed participant data'],
        ['Quantification bias', 'misusing tiny purposive interview counts as representative population percentages']
      ],
      qs: [
        {
          q: 'A teacher interviews eight of her own students about an AI feedback tool, and P3 adds "I wouldn\'t ever rely on it for real ideas, of course." Which reflexivity issue is most acute?',
          o: ['Lack of Bonferroni correction across the eight transcripts', 'Personal reflexivity: teacher-student power asymmetry creating social desirability bias', 'Truncated y-axis distortion in the coding codebook', 'Imposed-etic Pearson correlation inflating shared variance'],
          a: 1,
          e: 'Because the interviewer grades P3, power asymmetry triggers social desirability bias and defensive boundary-setting; an independent interviewer and reflexive journal improve confirmability and credibility.'
        },
        {
          q: 'A commentary claims "4 of 6 interviewed gamers in Seoul reported burnout, proving 67% of global teens burn out — yet N = 6 makes it worthless." What is the correct Paper 3 critique?',
          o: ['Accept the 67% global estimate because Seoul gamers represent all adolescents', 'Agree N = 6 is worthless because qualitative studies need N > 100', 'Reject both halves: 67% commits quantification bias, while qualitative rigour targets thematic saturation and transferability via thick description', 'Replace member checking with a two-tailed independent t-test'],
          a: 2,
          e: 'Turning 4 of 6 purposive interviewees into a 67% global rate is quantification bias, while dismissing small N ignores that qualitative work seeks rich emic insight and transferability via thick description.'
        }
      ]
    },
    blueprint: {
      title: '8.4 The 4-Question Paper 3 Blueprint',
      words: [
        ['15-minute source audit', 'four rapid annotation passes into a 3-column scratchpad leaving ~3 minutes per mark'],
        ['Q1 Graph Issue (3m)', 'explain one specific issue limiting interpretation of Source 1 and why'],
        ['Q2 Data Analysis (6m)', 'quote exact figures from one source and state one explicit claim-linked conclusion'],
        ['Q3 Qual Research (6m)', 'discuss credibility, avoiding bias or transferability anchored to the qualitative source'],
        ['Q4 Synthesis C-L-A-I-M (15m)', 'position on Claim, Link ≥3 of Sources 2–5, Analyse, Include HL knowledge, Make conclusion'],
        ['Source → Concept → Impact', 'quoting exact numbers or participant lines tied explicitly to Core Concepts']
      ],
      qs: [
        {
          q: 'In FA2027 HL Paper 3 Question 4 (15 marks — half the paper), what minimum source coverage and elements are required for the top markband?',
          o: ['Summarize Source 1 only and list three generic textbook limitations', 'Take a position on the claim, use at least three of Sources 2–5, weigh the evidence critically, add own HL Extension knowledge, and conclude', 'Compute a standard deviation by hand from all five sources without referencing theory', 'Write purely about ethics without quoting means, p-values, or participant IDs'],
          a: 1,
          e: 'Top-band Q4 synthesis follows C-L-A-I-M: state a position on the claim, link ≥3 of Sources 2–5, weigh evidence critically, integrate own HL Extension knowledge, and reach a reasoned conclusion.'
        },
        {
          q: 'Why does Candidate B outscore Candidate A when evaluating a gamified vocabulary app packet?',
          o: ['Candidate B writes longer generic definitions of ecological validity', 'Candidate B triangulates exact Source A stats (M, p, d, SD) with Source B P4\'s quote and names a Measurement flaw', 'Candidate B ignores qualitative quotes to focus exclusively on p-values', 'Candidate B claims p = 0.041 proves the app works across all cultures'],
          a: 1,
          e: 'Source specificity is oxygen in Paper 3: Candidate B paired M = 74.2 vs 71.0, p = 0.041, d = 0.21, SD = 15.1 with P4\'s quote ("tapped random answers") to diagnose a Measurement flaw.'
        }
      ]
    },
    walkthrough: {
      title: '8.5 Live Source-Packet Walkthrough',
      words: [
        ['Hidden spread (Q1)', 'bar chart without error bars hiding Singapore SD 11.4 vs Finland SD 4.8'],
        ['Engagement vs retention', 'large minutes gap (d=0.73, p<0.001) alongside null retention (d=0.11, p=0.41)'],
        ['Country × App confound', 'quasi-experiment pairing leaderboard only with Singapore and personal goals with Finland'],
        ['Measurement flaw (P2)', 'redoing Level 1 flashcards ten times shows minutes measured compliance, not encoding'],
        ['Overjustification & SDT', 'HL knowledge explaining why extrinsic rankings crowd out intrinsic learning'],
        ['Larger N myth', 'scaling up N = 500 never fixes a confounded or biased design']
      ],
      qs: [
        {
          q: 'In the Singapore vs Finland gamified vocabulary packet, why can Source A NOT establish that competitive leaderboards caused higher daily minutes?',
          o: ['Because p < 0.001 is not statistically significant at alpha = 0.05', 'Because N = 120 per country is too small for any inferential test', 'Because country and app type are completely confounded in a quasi-experiment, preventing causal separation of culture and technology', 'Because Cohen\'s d = 0.73 is smaller than 0.20'],
          a: 2,
          e: 'Singapore only received the leaderboard app while Finland only received the personal-goal app; this country × app confound blocks Causality.'
        },
        {
          q: 'How does Source B (P2: "I re-did Level 1 flashcards ten times just to stay Top 3 — I barely read the new words") triangulate with Source A in Q4?',
          o: ['It proves competitive leaderboards produced deep 4-week vocabulary retention', 'It exposes a Measurement flaw explaining why daily minutes rose (d = 0.73) yet 4-week retention showed no gain (d = 0.11)', 'It demonstrates that adding 500 more Singapore students would eliminate bias', 'It shows qualitative interviews have high statistical generalizability to Finland'],
          a: 1,
          e: 'Triangulating P2 with Source A shows app minutes indexed badge-chasing compliance rather than genuine encoding, explaining the null 4-week retention (p = 0.41, d = 0.11).'
        }
      ]
    }
  };

  var audioEl = null;
  var origPlay = HTMLMediaElement.prototype.play;
  HTMLMediaElement.prototype.play = function () { if (this instanceof HTMLAudioElement) audioEl = this; return origPlay.apply(this, arguments); };

  /* Spoken recap: browser text-to-speech (no downloads). Unlock it on the first tap, for iPad/iPhone. */
  var SYN = window.speechSynthesis || null, voice = null, unlocked = false;
  function pickVoice(lang) {
    if (!SYN) return null;
    var vs = SYN.getVoices() || [];
    if (lang && !/^en/i.test(lang)) {
      var exact = new RegExp('^' + lang.replace(/[-_]/g, '[-_]'), 'i');
      for (var a = 0; a < vs.length; a++) if (exact.test(vs[a].lang)) return vs[a];
      if (/^zh/i.test(lang)) {
        for (var b = 0; b < vs.length; b++) if (/^zh[-_](CN|SG|Hans)/i.test(vs[b].lang)) return vs[b];
        for (var b2 = 0; b2 < vs.length; b2++) if (/^zh[-_]TW/i.test(vs[b2].lang)) return vs[b2];
      }
      var base = new RegExp('^' + lang.split(/[-_]/)[0] + '(?:[-_]|$)', 'i');
      for (var c = 0; c < vs.length; c++) if (base.test(vs[c].lang)) return vs[c];
      return null;
    }
    var pref = ['Daniel', 'Serena', 'Kate', 'Google UK English Female', 'Google UK English Male', 'Microsoft Sonia', 'Microsoft Libby', 'Microsoft Ryan'];
    for (var i = 0; i < pref.length; i++) for (var j = 0; j < vs.length; j++) if (vs[j].name.indexOf(pref[i]) === 0) return vs[j];
    for (var k = 0; k < vs.length; k++) if (/^en[-_]GB/i.test(vs[k].lang)) return vs[k];
    for (var m = 0; m < vs.length; m++) if (/^en/i.test(vs[m].lang)) return vs[m];
    return null;
  }
  function refreshVoice() { voice = pickVoice(); }
  if (SYN) { refreshVoice(); try { SYN.addEventListener('voiceschanged', refreshVoice); } catch (e) { /* old Safari */ } }
  document.addEventListener('click', function () {
    if (!SYN || unlocked) return; unlocked = true;
    try { var u = new SpeechSynthesisUtterance(' '); u.volume = 0; SYN.speak(u); } catch (e) { /* ignore */ }
  }, true);
  function sayable(s, lang) {
    var t = String(s);
    if (lang && /^zh/i.test(lang)) {
      if (/[\u4e00-\u9fff]/.test(t)) t = t.replace(/[A-Za-z\u00C0-\u024F\u1E00-\u1EFF]+(?:['’][A-Za-z\u00C0-\u024F\u1E00-\u1EFF]+)*/g, ' ');
      return t.replace(/[“”"()（）]/g, '').replace(/[\/—–]+/g, '，').replace(/(\s*，\s*)+/g, '，').replace(/^，|，$/g, '').replace(/\s+/g, ' ').trim();
    }
    if (lang && !/^en/i.test(lang)) {
      return t.replace(/\s*\/\s*/g, ', ').replace(/[“”"()]/g, '').replace(/—|–/g, ', ').replace(/\s+/g, ' ').trim();
    }
    return t.replace(/CO₂/g, 'carbon dioxide').replace(/O₂/g, 'oxygen').replace(/H₂O/g, 'water')
      .replace(/→/g, ' to ').replace(/~/g, 'about ').replace(/°C/g, ' degrees Celsius').replace(/°/g, ' degrees')
      .replace(/×/g, ' times ').replace(/÷/g, ' divided by ').replace(/=/g, ' equals ').replace(/\s\/\s/g, ' or ')
      .replace(/(\w)\/(\w)/g, '$1 or $2').replace(/[“”"()]/g, '').replace(/—|–/g, ', ').replace(/\s+/g, ' ').trim();
  }
  function speak(text, done, lang) {
    if (!SYN) { setTimeout(done, 3500); return; }
    var v = lang ? pickVoice(lang) : (voice || pickVoice());
    if (lang && !/^en/i.test(lang) && !v) { setTimeout(done, 900); return; }
    var clean = sayable(text, lang);
    if (!clean) { setTimeout(done, 400); return; }
    var finished = false, fin = function () { if (finished) return; finished = true; clearTimeout(guard); done(); };
    var u = new SpeechSynthesisUtterance(clean);
    if (v) u.voice = v; u.lang = v ? v.lang : (lang || 'en-GB'); u.rate = 0.95;
    u.onend = fin; u.onerror = fin;
    var guard = setTimeout(fin, 2500 + clean.length * 90);   // never get stuck if the browser drops the event
    try { SYN.cancel(); SYN.speak(u); } catch (e) { fin(); }
  }

  function start() {
    var tlEl = document.getElementById('timeline'), player = document.getElementById('player');
    if (!tlEl || !player) return;
    var TL = JSON.parse(tlEl.textContent), ends = [];
    TL.chapters.forEach(function (c) { if (CP[c.id]) ends.push({ id: c.id, end: c.lines[c.lines.length - 1].end }); });
    var shown = {}, last = -1, open = false, runId = 0;
    var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };

    var css = document.createElement('style');
    css.textContent = '#cp-ov{position:absolute;inset:0;z-index:50;background:rgba(15,23,42,.95);color:#fff;overflow:auto;padding:16px;font-family:"Atkinson Hyperlegible Next",system-ui,sans-serif}' +
      '#cp-ov .cp-in{max-width:640px;margin:0 auto}#cp-ov h3{margin:0 0 4px;font-size:20px}#cp-ov .cp-sub{opacity:.85;font-size:14px;margin:0 0 10px}' +
      '#cp-ov .cp-words{display:grid;gap:8px;margin:0 0 12px;padding:0;list-style:none}' +
      '#cp-ov .cp-words li{background:rgba(255,255,255,.08);border-radius:12px;padding:9px 12px;font-size:16px;opacity:0;transform:translateY(6px);transition:opacity .35s,transform .35s,background .35s}' +
      '#cp-ov .cp-words li.on{opacity:1;transform:none}#cp-ov .cp-words li.now{background:rgba(251,191,36,.22);box-shadow:0 0 0 2px #fbbf24 inset}' +
      '#cp-ov .cp-words b{color:#fde68a;font-size:18px}#cp-ov .cp-qs[hidden]{display:none}' +
      '#cp-ov .cp-q{background:rgba(255,255,255,.06);border-radius:12px;padding:10px;margin:0 0 10px}#cp-ov .cp-q p{margin:0 0 8px;font-weight:700}' +
      '#cp-ov .cp-o{display:block;width:100%;text-align:left;margin:5px 0;padding:9px 12px;min-height:44px;border-radius:10px;border:2px solid rgba(255,255,255,.25);background:transparent;color:#fff;font:600 15px inherit;cursor:pointer}' +
      '#cp-ov .cp-o.ok{border-color:#22c55e;background:rgba(34,197,94,.2)}#cp-ov .cp-o.no{border-color:#ef4444;background:rgba(239,68,68,.2)}#cp-ov .cp-e{font-size:14px;margin:6px 0 0}' +
      '#cp-ov .cp-go{display:inline-block;margin-top:6px;padding:11px 18px;min-height:44px;border-radius:999px;border:0;background:#fbbf24;color:#111;font:800 16px inherit;cursor:pointer}' +
      '#cp-ov .cp-sec{margin:0 0 10px 0;padding:8px 14px;min-height:40px;border-radius:999px;border:2px solid rgba(255,255,255,.35);background:transparent;color:#fff;font:700 14px inherit;cursor:pointer}' +
      '#cp-ov .cp-skip{margin-left:10px;background:transparent;border:0;color:#cbd5e1;text-decoration:underline;cursor:pointer;font-size:14px}';
    document.head.appendChild(css);
    if (getComputedStyle(player).position === 'static') player.style.position = 'relative';

    function show(id) {
      var c = CP[id]; if (!c) return;
      open = true; shown[id] = true; var tok0 = ++runId;
      var btn = document.getElementById('btn-play');
      if (audioEl && !audioEl.paused && btn) btn.click(); else if (audioEl && !audioEl.paused) audioEl.pause();
      var h = '<div class="cp-in"><h3>⏸ Key words: ' + esc(c.title) + '</h3><p class="cp-sub">Listen and read: each new word, then what it means.</p><ul class="cp-words">' +
        c.words.map(function (w, wi) { return '<li data-wi="' + wi + '"><b>' + esc(w[0]) + '</b>: ' + esc(w[1]) + '</li>'; }).join('') + '</ul>' +
        '<button type="button" class="cp-sec" data-act="replay" hidden>🔊 Hear the words again</button> <button type="button" class="cp-sec" data-act="skipread">⏭ Skip to the questions</button>' +
        '<div class="cp-qs" hidden><p class="cp-sub">Quick check</p>' +
        c.qs.map(function (q, qi) { return '<div class="cp-q" data-qi="' + qi + '"><p>' + (qi + 1) + '. ' + esc(q.q) + '</p>' +
          q.o.map(function (o, oi) { return '<button type="button" class="cp-o" data-oi="' + oi + '">' + esc(o) + '</button>'; }).join('') + '<p class="cp-e" hidden></p></div>'; }).join('') +
        '<button type="button" class="cp-go">▶ Continue the episode</button><button type="button" class="cp-skip">Skip</button></div></div>';
      var ov = document.createElement('div'); ov.id = 'cp-ov'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-label', 'Key words and quick check'); ov.innerHTML = h;
      player.appendChild(ov);
      var items = ov.querySelectorAll('.cp-words li'), qs = ov.querySelector('.cp-qs'),
          replayBtn = ov.querySelector('[data-act="replay"]'), skipBtn = ov.querySelector('[data-act="skipread"]');

      function revealQs() {
        items.forEach(function (li) { li.classList.add('on'); li.classList.remove('now'); });
        qs.hidden = false; replayBtn.hidden = false; skipBtn.hidden = true;
      }
      function readFrom(k, then, tok) {
        if (tok !== runId || !document.getElementById('cp-ov')) return;
        if (k >= items.length) { then(); return; }
        items.forEach(function (li) { li.classList.remove('now'); });
        var li = items[k]; li.classList.add('on', 'now');
        try { li.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); } catch (e) { /* ignore */ }
        var w = c.words[k];
        var next = function () { setTimeout(function () { readFrom(k + 1, then, tok); }, 350); };
        if (w[2] && SYN) {
          speak(w[0], function () {
            if (tok !== runId || !document.getElementById('cp-ov')) return;
            setTimeout(function () {
              if (tok !== runId || !document.getElementById('cp-ov')) return;
              speak(w[1] + '.', next);
            }, 220);
          }, w[2]);
        } else {
          speak(w[0] + '. ' + w[1] + '.', next);
        }
      }
      setTimeout(function () { readFrom(0, revealQs, tok0); }, 400);

      ov.addEventListener('click', function (e) {
        var act = e.target.closest('[data-act]');
        if (act && act.dataset.act === 'skipread') { runId++; if (SYN) SYN.cancel(); revealQs(); return; }
        if (act && act.dataset.act === 'replay') { if (SYN) SYN.cancel(); var t2 = ++runId; readFrom(0, function () { items.forEach(function (li) { li.classList.remove('now'); }); }, t2); return; }
        var o = e.target.closest('.cp-o');
        if (o) {
          var box = o.closest('.cp-q'); if (box.dataset.done) return; box.dataset.done = '1';
          var q = c.qs[+box.dataset.qi], oi = +o.dataset.oi;
          box.querySelectorAll('.cp-o').forEach(function (b, i) { if (i === q.a) b.classList.add('ok'); else if (i === oi) b.classList.add('no'); b.disabled = true; });
          var ex = box.querySelector('.cp-e'); ex.hidden = false; ex.textContent = (oi === q.a ? '✅ Correct! ' : '❌ Not quite. ') + q.e;
          return;
        }
        if (e.target.closest('.cp-go') || e.target.closest('.cp-skip')) {
          runId++; if (SYN) SYN.cancel();
          ov.remove(); open = false;
          var btn2 = document.getElementById('btn-play');
          if (btn2) btn2.click(); else if (audioEl) audioEl.play();
        }
      });
    }

    setInterval(function () {
      if (!audioEl || open) return;
      var t = audioEl.currentTime;
      if (!audioEl.paused && last >= 0 && t > last && t - last < 1.5) {
        for (var k = 0; k < ends.length; k++) {
          var x = ends[k];
          if (!shown[x.id] && last < x.end && t >= x.end) { show(x.id); break; }
        }
      }
      last = t;
    }, 150);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();

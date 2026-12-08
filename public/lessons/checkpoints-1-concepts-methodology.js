/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: "Correlation Isn't Causation",
      words: [
        ['Correlation vs Causality', 'association between variables never proves one variable caused the other'],
        ['Third variable', 'unmeasured confounding factor driving changes in both correlated variables'],
        ['FA2027 IA Research Proposal', 'hypothetical 2,200-word IB design with no participant data collection'],
        ['6 Core Concepts', 'Bias, Causality, Change, Measurement, Perspective and Responsibility (BC-CM-PR)']
      ],
      qs: [
        { q: 'An anonymous survey of 45 London undergraduates finds higher daily espresso intake correlates with higher exam grades. Why can this NOT establish causation?', o: ['Forty-five participants is too large a sample for a survey', 'Correlation shows association only and cannot rule out third variables such as diligence', 'Caffeine can never be studied in psychological research', 'Surveys always have zero reliability'], a: 1, e: 'Without IV manipulation and random allocation, confounding third variables (like diligent students studying more and buying coffee) or reverse causation may explain the link.' },
        { q: 'What is the core requirement of the NEW First Assessment 2027 IB DP Psychology Internal Assessment?', o: ['Running a live lab experiment and calculating inferential p-values', 'Writing a 2,200-word hypothetical Research Proposal with a 5-plus-item tool and no data collection', 'Filming covert naturalistic observations in a public shopping mall', 'Completing an unstructured interview with 50 clinical patients'], a: 1, e: 'Under FA2027, the IA is strictly a hypothetical Research Proposal (max 2,200 words, 24 marks) with an appendix data-collection tool of at least 5 items and NO data collection.' }
      ]
    },
    concepts: {
      title: '1.1 The 6 FA2027 Core Concepts',
      words: [
        ['WEIRD sampling bias', 'over-reliance on Western, Educated, Industrialised, Rich and Democratic participants'],
        ['Bidirectional ambiguity', 'uncertainty over whether variable X causes Y or Y causes X'],
        ['Operationalisation', 'turning an abstract psychological construct into a concrete, measurable procedure'],
        ['Emic perspective (HL)', 'studying behaviour from inside one culture using local meanings'],
        ['Etic perspective (HL)', 'seeking cross-cultural universals, risking imposed-etic bias if Western tools dominate'],
        ['Biopsychosocial perspective', 'integrating biological, cognitive and sociocultural explanations instead of narrow reductionism']
      ],
      qs: [
        { q: 'A survey of 120 teenagers at one private school finds nightly social media correlates with morning anxiety (r = +0.48). Which pair of Core Concepts best diagnoses the unmeasured insomnia confound and the single private-school sample?', o: ['Change and Responsibility', 'Causality (third variables / reverse causation) and Bias (sampling & recall bias)', 'Perspective and Change', 'Responsibility and Measurement'], a: 1, e: 'Causality flags the lack of IV manipulation (leaving insomnia and reverse causation open), while Bias flags the narrow single private-school convenience sample and self-report recall.' },
        { q: 'Bilingual teenagers in Singapore are tested on "universal working memory" using English-only British idiomatic phrases after 30 seconds. Which two Core Concepts are threatened by the flawed test tool and the universalist assumption?', o: ['Measurement (weak construct validity) and Perspective (imposed-etic assumption)', 'Responsibility and Change', 'Causality and Responsibility', 'Change and Bias'], a: 0, e: 'Measurement is undermined because British idioms confound working memory with cultural vocabulary (weak construct validity), while Perspective is threatened by an imposed-etic universalist assumption.' }
      ]
    },
    experiments: {
      title: '1.2 Class Practical 1: Experiments',
      words: [
        ['Causality Triad', 'IV manipulation plus extraneous variable control plus random allocation'],
        ['Quasi-experiment', 'uses a pre-existing trait IV with no random allocation, weakening Causality'],
        ['Counterbalancing', 'splitting repeated-measures order AB and BA to distribute practice and fatigue effects'],
        ['Demand characteristics', 'participants guessing the study aim and consciously altering their behaviour'],
        ['Double-blind procedure', 'neither participants nor data-collecting researchers know condition assignment'],
        ['4 Class Practicals (E-S-I-O)', 'Experiments, Surveys/Questionnaires, Interviews and Observations']
      ],
      qs: [
        { q: 'Why is a study comparing teenagers versus adults on 20-word recall classified as a quasi-experiment rather than a true experiment?', o: ['Because word recall cannot be measured quantitatively', 'Because age is a pre-existing participant trait that cannot be randomly allocated', 'Because it always takes place in a shopping mall', 'Because repeated-measures counterbalancing was omitted'], a: 1, e: 'A true experiment requires manipulating the IV and randomly allocating participants; pre-existing traits like age, diagnosis or bilingualism cannot be randomly assigned.' },
        { q: 'In a 20-student repeated-measures Stroop practical, everyone completes the congruent list before the incongruent list while the researcher announces the prediction and times manually. What fixes both flaws?', o: ['Switching to a convenience survey without consent', 'AB/BA counterbalancing (10 each) plus standardised computerised timing and concealed hypothesis', 'Telling participants to try harder on the incongruent list', 'Removing the congruent condition completely'], a: 1, e: 'AB/BA counterbalancing neutralises practice and fatigue order effects, while computerised standardised timing and single-blind concealed hypotheses curb expectancy bias and demand characteristics.' }
      ]
    },
    surveys: {
      title: '1.3 Surveys, Sampling & Measurement',
      words: [
        ['Double-barrelled item', 'flawed survey question asking about two separate issues in one item'],
        ['Random sampling', 'selecting participants with equal chance from the population to boost population validity'],
        ['Random allocation', 'assigning recruited participants to IV conditions to build internal validity'],
        ['Reliability', 'consistency of measurement across time (test-retest) or independent coders (inter-rater)'],
        ['Construct validity', 'accuracy in measuring the exact psychological construct claimed by the study'],
        ['Effect size (HL)', 'magnitude of an observed difference, such as Cohen\'s d, checked alongside p-values']
      ],
      qs: [
        { q: 'An international school has 400 sixth-formers: 140 boarding and 260 day students. In a proportional stratified sample of 80 students, how many boarding students must be randomly selected?', o: ['14 boarding students', '28 boarding students', '35 boarding students', '52 boarding students'], a: 1, e: 'Boarding proportion is 140 / 400 = 0.35 (35%). Multiplying by sample size 80 gives 0.35 × 80 = 28 boarding students (and 52 day students).' },
        { q: 'Measuring human intelligence by hat size yields roughly 99% test-retest consistency yet measures head circumference rather than cognition. What does this illustrate?', o: ['High reliability automatically guarantees high validity', 'High reliability can coexist with zero construct validity', 'Hat size has high ecological and construct validity', 'Statistical significance (p < 0.05) proves large practical effect size'], a: 1, e: 'A flawed measure can be consistently wrong: reliability captures consistency, whereas construct validity captures whether the tool accurately measures the intended construct.' }
      ]
    },
    qualitative: {
      title: '1.4 Interviews, Observations & Rigour',
      words: [
        ['Semi-structured interview', 'core open interview schedule paired with flexible neutral follow-up probes'],
        ['Inductive vs deductive coding', 'building themes bottom-up from transcripts versus top-down from an existing theory'],
        ['Hawthorne effect', 'participants altering natural behaviour because they know they are being observed'],
        ['Inter-observer agreement', 'percentage of coding intervals agreed by independent coders, targeting at least 80%'],
        ['Methodological triangulation', 'combining complementary methods like surveys, interviews and observations to boost credibility'],
        ['Reflexivity (HL)', 'transparently documenting how the researcher\'s identity and assumptions shape qualitative data']
      ],
      qs: [
        { q: 'Two independent observers code 45 one-minute intervals of student problem-solving and agree on 36 intervals. What is their percentage inter-observer agreement (IOA)?', o: ['72% (fails the 80% threshold)', '80% (meets the standard >= 80% reliability benchmark)', '86% (exceeds the 80% threshold)', '90% (exceeds the 80% threshold)'], a: 1, e: 'IOA (%) = (Agreements / Total) × 100 = (36 / 45) × 100 = 0.80 × 100 = 80%, meeting the conventional >= 80% acceptable inter-observer reliability threshold.' },
        { q: 'Why are individual semi-structured interviews with member checking preferable to a focus group for studying adolescent athletes\' performance anxiety?', o: ['Focus groups take fewer minutes to transcribe verbatim', 'Private interviews protect confidentiality and avoid peer conformity while member checking verifies credibility', 'Individual interviews are always completely anonymous to the interviewer', 'Focus groups prohibit inductive thematic analysis'], a: 1, e: 'Teammates in a focus group trigger social desirability and peer conformity with weak confidentiality; private semi-structured interviews allow candid probing and member checking validates themes.' }
      ]
    },
    ethics: {
      title: '1.5 Ethics, 3Rs & Paper 2 Evaluation',
      words: [
        ['Anonymity vs Confidentiality', 'nameless untraceable data versus known identities protected by pseudonyms and secure storage'],
        ['Informed consent & assent', 'clear aims, risks and rights upfront; minors require parental consent plus assent'],
        ['Debriefing', 'post-study explanation and wellbeing check after essential mild deception, never excusing harm'],
        ['Russell & Burch\'s 3Rs (1959)', 'Replacement, Reduction and Refinement guiding ethical non-human animal research'],
        ['C-E-I-M evaluation', 'Concept named, Evidence quoted, Impact traced, and Modification with trade-off weighed']
      ],
      qs: [
        { q: 'A spatial-memory lab uses power analysis to cut its rodent cohort from 60 to 28 and adds running wheels and nesting material to cages. Which two of Russell & Burch\'s 3Rs are applied?', o: ['Replacement and Reduction', 'Reduction (smaller cohort) and Refinement (enriched welfare housing)', 'Replacement and Refinement', 'Anonymity and Debriefing'], a: 1, e: 'Cutting animal numbers via statistical power analysis exemplifies Reduction, while upgrading housing with enrichment lowers stress and exemplifies Refinement; Replacement has not occurred because animals are still used.' },
        { q: 'A teacher tests 30 Year 10 students without consent, publicly reads the 5 lowest quiz scores, and sees Quiz 2 drop by 22% with no control group. Which C-E-I-M diagnosis is accurate?', o: ['Strong Responsibility because debriefing can erase public humiliation afterward', 'Breaches Responsibility (minors, no consent, harm, teacher coercion) and weakens Causality (no control group)', 'Strong Causality because every student took both quizzes in the same classroom', 'Only Measurement is flawed because percentages cannot track quiz scores'], a: 1, e: 'Testing minors without parental consent or assent, causing public humiliation and teacher power coercion breaches Responsibility, while lacking a control group confounds criticism with fatigue or Quiz 2 difficulty under Causality.' }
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

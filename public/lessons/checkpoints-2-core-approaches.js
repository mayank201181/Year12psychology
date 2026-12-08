/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: 'Three Lenses, One Brain',
      words: [
        ['Biological approach', 'explains behaviour via brain networks, neurotransmitters, hormones and inherited genetics'],
        ['Cognitive approach', 'views the mind as an active information-processing, memory and reasoning system'],
        ['Sociocultural approach', 'examines how social groups, observational learning and culture shape behaviour'],
        ['Biopsychosocial integration', 'combining biological, cognitive and sociocultural lenses to explain complex behaviour completely']
      ],
      qs: [
        { q: 'A student freezes before an IB oral exam with surging cortisol, catastrophizing thoughts, and fear of peer judgement. What does this illustrate?', o: ['Strict biological determinism explains all test anxiety alone', 'All three lenses (Biological, Cognitive and Sociocultural) interact to shape one behaviour', 'Cognitive schemas operate completely independently of brain chemistry', 'Cultural norms eliminate physiological stress responses'], a: 1, e: 'Cortisol and amygdala alarm (Biological), catastrophizing schemas and working-memory load (Cognitive), and peer/cultural evaluative norms (Sociocultural) act together.' },
        { q: 'Why did Dr Bose flag Maya\'s claim that Maguire et al.\'s (2000) single cross-sectional MRI scan proved taxi driving grew the hippocampus?', o: ['MRI scans cannot measure brain anatomy at all', 'Cross-sectional comparison shows correlation only and cannot rule out pre-existing hippocampal differences', 'London taxi drivers never memorize street maps', 'Only fMRI can detect structural grey-matter volume'], a: 1, e: 'A single cross-sectional MRI shows correlation only (selection bias / reverse causality); causal plasticity required years-driven correlation and Woollett & Maguire\'s (2011) longitudinal study.' }
      ]
    },
    biobrain: {
      title: '2.1 Brain, Neuroplasticity & Synapses',
      words: [
        ['Relative localization', 'specialized brain hubs working dynamically within distributed neural networks'],
        ['Neuroplasticity', 'lifelong rewiring of synapses through long-term potentiation and synaptic pruning'],
        ['fMRI (BOLD)', 'tracks blood-oxygen flow with strong spatial detail and a 4-6 s lag'],
        ['Agonist', 'mimics a neurotransmitter or blocks reuptake (like SSRIs) to boost firing'],
        ['Antagonist', 'occupies postsynaptic receptors without activating them (like scopolamine) to block firing'],
        ['HL fMRI critique', 'indirect BOLD thresholding, simplified tasks and small WEIRD samples limit inference']
      ],
      qs: [
        { q: 'Why are SSRIs (such as fluoxetine) classified as functional serotonin agonists rather than antagonists?', o: ['They permanently destroy postsynaptic serotonin receptors', 'They block serotonin reuptake pumps, leaving more serotonin in the synaptic cleft to stimulate receptors', 'They travel exclusively through the bloodstream like endocrine hormones', 'They lower synaptic serotonin availability across the hippocampus'], a: 1, e: 'Although SSRIs block the reuptake transporter, the net effect is MORE serotonin remaining in the synaptic cleft to activate postsynaptic receptors — making them functional agonists.' },
        { q: 'In Antonova et al. (2011), 20 healthy adult males received scopolamine (ACh muscarinic antagonist) or placebo in a double-blind fMRI virtual-reality Arena task. What did the study establish and what limits it?', o: ['Higher hippocampal BOLD and fewer errors; limited by huge sample size', 'Causal evidence that blocking ACh lowers hippocampal BOLD and impairs spatial encoding; all-male n = 20 limits generalizability (Bias)', 'Purely correlational evidence with no IV manipulation or control', 'That dopamine rather than acetylcholine controls spatial maps'], a: 1, e: 'Double-blind placebo-controlled repeated-measures manipulation established strong Causality for ACh in hippocampal spatial encoding, while n = 20 all-male participants creates population Bias.' }
      ]
    },
    hormgenes: {
      title: '2.2 Hormones, Genetics & Evolution',
      words: [
        ['Hormones vs Neurotransmitters', 'bloodstream endocrine messengers acting slower and wider than synaptic neurotransmitters'],
        ['Cortisol (HPA axis)', 'stress hormone mobilizing glucose; chronic excess impairs hippocampal declarative retrieval'],
        ['Twin concordance', 'rate both MZ (~100% DNA) or DZ (~50% DNA) twins share a trait'],
        ['Falconer heritability (h²)', 'rough population variance estimate computed as 2(r_MZ minus r_DZ)'],
        ['G×E interaction', 'genetic predisposition expressing disorder risk only when triggered by environmental stress']
      ],
      qs: [
        { q: 'In a twin study of 200 pairs, 56/100 MZ pairs (0.56) and 28/100 DZ pairs (0.28) are concordant for an anxiety trait. What is Falconer\'s rough heritability estimate h² = 2(r_MZ - r_DZ), and what does MZ discordance prove?', o: ['h² = 28%; proves anxiety is purely environmental', 'h² = 56% of population variance; 44% MZ discordance proves non-shared environment and G×E matter', 'h² = 84%; proves genes determine individual outcomes with 100% certainty', 'h² = 56%; proves every MZ twin inherits identical anxiety symptoms'], a: 1, e: 'h² = 2(0.56 - 0.28) = 0.56 (56% of population variance), yet 44% of genetically ~100% identical MZ pairs are discordant — refuting genetic determinism.' },
        { q: 'What did Caspi et al. (2003) demonstrate by longitudinally tracking 847 New Zealanders for the 5-HTT serotonin transporter gene?', o: ['Short 5-HTT alleles guaranteed clinical depression regardless of life stress', 'Short 5-HTT carriers showed sharply higher depression risk ONLY after multiple severe stressful life events', 'Genes play zero role in vulnerability to mood disorders', 'Intranasal oxytocin eliminated genetic depression risk in every carrier'], a: 1, e: 'Caspi et al. (2003) provided landmark Gene × Environment (G×E) evidence: genetic vulnerability interacted with severe environmental stressors rather than causing depression deterministically.' }
      ]
    },
    memory: {
      title: '2.3 Memory Models & Schema Theory',
      words: [
        ['Multi-Store Model (MSM)', 'linear flow across Sensory Register, unitary STM (7±2 chunks) and unlimited LTM'],
        ['Working Memory (C-P-V-E)', 'active Central Executive, Phonological Loop, Visuospatial Sketchpad and Episodic Buffer'],
        ['Dual-task interference', 'same-subsystem tasks collide while separate verbal and visuospatial tasks run smoothly'],
        ['Schema', 'organized LTM knowledge framework guiding reconstructive encoding and retrieval'],
        ['Post-event misinformation', 'leading verbs after an event altering speed estimates and implanting false memories']
      ],
      qs: [
        { q: 'In Glanzer & Cunitz\'s (1966) serial-position replication (40 students, 120 word-trials per zone), immediate recency is 85% (102/120) and drops to 30% (36/120) after a 30-second counting delay while primacy stays at 80%. What does this support?', o: ['STM and LTM are identical single-store buffers', 'Separate STM and LTM stores because 30 s counting clears STM recency while LTM primacy remains intact', 'Rehearsal has no effect on early list items', 'Schemas explain all serial-position word recall'], a: 1, e: 'The 55 percentage-point recency collapse occurs because backwards counting blocks rehearsal and displaces STM items, leaving earlier words already consolidated in LTM intact.' },
        { q: 'In Loftus & Palmer (1974), how did replacing "contacted" with "smashed" affect crash speed estimates and one-week broken-glass recall?', o: ['No difference in speed estimates or broken-glass recall across verbs', 'Mean speed jumped from 31.8 mph to 40.8 mph (+28.3% HL) and 32% of "smashed" falsely recalled broken glass', 'Contacted yielded higher speeds (40.8 mph) than smashed (31.8 mph)', 'All participants refused to estimate speeds from film clips'], a: 1, e: 'The leading verb "smashed" raised mean estimates to 40.8 mph vs 31.8 mph for "contacted" (34.0 mph for "hit") and caused 32% false broken-glass recall vs 14% "hit" and 12% controls.' }
      ]
    },
    thinking: {
      title: '2.4 Dual-Process, Heuristics & Biases',
      words: [
        ['System 1 vs System 2', 'fast, automatic heuristic mode versus slow, effortful analytical mode (not hemispheres)'],
        ['Availability heuristic', 'estimating probability by how easily vivid examples come to mind'],
        ['Representativeness heuristic', 'judging likelihood by stereotype similarity while neglecting statistical base rates'],
        ['Loss aversion (Prospect Theory)', 'losses feel roughly 2× heavier than equivalent gains, flipping risk preferences'],
        ['Flashbulb memory', 'vivid emotional memory with high confidence yet normal factual decay']
      ],
      qs: [
        { q: 'In Tversky & Kahneman\'s (1981) Asian Disease Problem (600 people at risk, identical EV = 200 saved), 72% chose the sure Gain Frame while 78% chose the risky Loss Frame. Why?', o: ['Expected lives saved were higher in the Loss Frame gamble', 'Loss aversion makes sure losses hurt roughly 2× more than equivalent gains, driving risk-seeking in loss frames', 'System 1 operates only in the left cerebral hemisphere', 'Participants misunderstood multiplication of fractions completely'], a: 1, e: 'Both sure and gamble options have identical EV = 200 lives saved, yet Prospect Theory\'s steeper loss curve makes people risk-averse for gains (72%) and risk-seeking to avoid sure losses (78%).' },
        { q: 'What did Talarico & Rubin\'s (2003) longitudinal study of 54 Duke students from 12 September 2001 reveal about 9/11 flashbulb memories over 32 weeks?', o: ['9/11 memories stayed 100% photographically accurate via a "Now Print!" mechanism', 'Objective factual consistency decayed equally for 9/11 and everyday events, while subjective confidence stayed uniquely high', 'Students forgot 9/11 completely within one week', 'Everyday memories had higher confidence than 9/11 memories'], a: 1, e: 'Refuting Brown & Kulik (1977), Talarico & Rubin (2003) showed intense emotion maintains subjective confidence and vividness without protecting factual accuracy from normal decay.' }
      ]
    },
    social: {
      title: '2.5 Social Identity, Learning & Influence',
      words: [
        ['Social Identity Theory (C-I-C)', 'Categorization, Identification and Comparison seeking positive distinctiveness over out-groups'],
        ['Minimal Group Paradigm', 'arbitrary team labels alone trigger in-group favouritism without prior conflict'],
        ['Social Cognitive Theory (A-R-R-M)', 'observational learning via Attention, Retention, Reproduction and Motivation'],
        ['NSI vs ISI', 'normative public compliance to fit in versus informational private internalization under ambiguity'],
        ['Agentic state', 'viewing oneself as an instrument of authority rather than personally responsible']
      ],
      qs: [
        { q: 'In Bandura (1965), children who watched an adult model get punished for hitting a Bobo doll imitated less spontaneously, yet reproduced the aggressive acts immediately when offered incentives. What did this prove?', o: ['Children who saw punishment failed to learn the aggressive behaviour', 'Observational learning (acquisition) is distinct from behavioural performance, which depends on motivation', 'Only identical twins imitate modelled aggression', 'Bobo-doll studies have zero ethical considerations'], a: 1, e: 'Bandura (1965) proved children had already encoded the modelled actions (Attention & Retention) and only withheld performance until incentives changed Motivation.' },
        { q: 'In an Asch replication (240 critical trials), public conformity is 84/240 (35%) and drops to 24/240 (10%) when participants write answers privately. What does this 25 percentage-point drop demonstrate?', o: ['Informational social influence (private belief change) drove conformity', 'Normative social influence (public compliance to avoid group rejection) drove most conformity', 'Obedience to an authority figure increased privately', 'Participants could not see the unambiguous line lengths'], a: 1, e: 'Because the lines were unambiguous and conformity collapsed by 25 percentage points once hidden from peers, public compliance (NSI) — not genuine private belief change (ISI) — was dominant.' }
      ]
    },
    culture: {
      title: '2.6 Culture, Acculturation & Integration',
      words: [
        ['Ecological fallacy', 'invalidly stereotyping an individual based solely on a national cultural average'],
        ['Enculturation', 'acquiring your own heritage culture from childhood through observation and participation'],
        ['Acculturation (Berry, 1997)', 'psychological and cultural change after sustained contact with a new host culture'],
        ['Integration (I-A-S-M)', 'maintaining heritage culture AND joining host society; lowest acculturative stress'],
        ['Cultural neuroscience (HL)', 'long-term cultural immersion shaping neural recruitment (e.g. Zhu et al., 2007 mPFC)']
      ],
      qs: [
        { q: 'Mei moves from Kuala Lumpur to London, joins a Malaysian cultural society to celebrate Lunar New Year, and also joins the university rowing club with close British friends. Which Berry (1997) strategy is this, and what key critique applies?', o: ['Assimilation; always causes highest acculturative stress', 'Integration (Yes heritage / Yes host — lowest stress); critique: host discrimination can constrain choice', 'Separation; avoids all contact with British students', 'Enculturation; learning her first heritage culture in childhood'], a: 1, e: 'Maintaining heritage culture (Yes) while participating in host society (Yes) defines Integration (lowest stress), though Berry\'s model can understate how host-society discrimination constrains choice.' },
        { q: 'How does Zhu et al. (2007) serve as an HL bridge between the Biological and Sociocultural approaches?', o: ['It proved national collectivism scores determine every individual\'s behaviour identically', 'fMRI showed medial PFC activation overlapped during self and mother judgements in East Asian participants but separated in Western participants', 'It replaced all behavioural experiments with cross-sectional surveys', 'It showed hormones operate faster than synaptic neurotransmitters'], a: 1, e: 'Zhu et al. (2007) demonstrated that long-term cultural self-construal (interdependent vs independent) shapes medial prefrontal cortex neural representation, uniting Biology and Culture.' }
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

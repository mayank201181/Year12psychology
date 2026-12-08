/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: 'The Pruning Paradox',
      words: [
        ['Synaptic pruning', 'experience-dependent trimming of unused synapses to make active neural circuits faster'],
        ['Imposed etic (HL)', 'exporting a Western test rubric as universal, misreading culturally different caregiving'],
        ['Cohort effect', 'generational differences between birth eras confounding age comparisons in cross-sectional studies'],
        ['Compulsory Context 2', 'FA2027 Human Development integrating Biological, Cognitive and Sociocultural approaches']
      ],
      qs: [
        { q: 'Why is a 2-year-old having more prefrontal synapses than an adult neurologist NOT evidence of losing intelligence with age?', o: ['Synaptic pruning adaptively trims unused pathways while myelination speeds active circuits', 'Adult brains stop growing new myelin after infancy', 'Prefrontal synapses are unrelated to executive control', 'Only sensory cortex undergoes synaptic pruning'], a: 0, e: 'Brain maturation is sculpting: rapid early synaptogenesis (blooming) is refined by experience-dependent pruning and myelination to boost processing efficiency.' },
        { q: 'A 2026 study tests 18-year-olds (mean 84) and 70-year-olds (mean 58) once on a tablet spatial puzzle. Why does this fail to prove ageing destroys spatial IQ?', o: ['Twenty-six points is too small to measure', 'Tablets cannot display spatial puzzles', 'It is a cross-sectional snapshot confounding ageing with generational cohort effects', 'Longitudinal attrition already eliminated the 70-year-olds'], a: 2, e: 'Comparing two different birth cohorts (born ~2008 vs ~1956) at one moment confounds biological ageing with touchscreen familiarity, schooling, nutrition and the Flynn effect.' }
      ]
    },
    brain: {
      title: '4.1 Brain Maturation & Adolescent Risk',
      words: [
        ['Synaptogenesis (blooming)', 'rapid overproduction of neural connections from gestation through ages 2 to 3'],
        ['Myelination', 'insulating active axons with myelin to accelerate neural signal conduction'],
        ['Prefrontal cortex (PFC)', 'frontal brain region governing executive control, planning and impulse inhibition into mid-20s'],
        ['Dual-Systems Model', 'pubertal limbic reward surge outpacing slower prefrontal cognitive-control maturation'],
        ['Ventral striatum', 'subcortical limbic reward centre showing heightened adolescent activation when peers watch']
      ],
      qs: [
        { q: 'In Chein et al. (2011), when did adolescents aged 14–18 take significantly more driving risks accompanied by heightened ventral striatum activation?', o: ['When tested alone in a quiet room on hazard reasoning', 'When two close friends watched them in the driving simulator', 'Only after age 25 once prefrontal pruning finished', 'Equally in both solitary and peer-watched driving trials'], a: 1, e: 'Adolescents matched adults in calm solitary settings, but ran twice as many yellow lights with peers watching alongside heightened ventral striatum reward activity.' },
        { q: 'Which explanation best integrates Biological, Sociocultural and FA2027 Core Concept Change for a 15-year-old cycling recklessly while racing friends?', o: ['Adolescents lack a prefrontal cortex and cannot understand braking physics', 'Biological determinism guarantees identical recklessness in every culture', 'Synaptic pruning permanently damages adolescent decision-making', 'Earlier limbic reward sensitivity interacts with peer approval cues during a transient developmental window'], a: 3, e: 'Under Casey and Steinberg\'s Dual-Systems Model, limbic–PFC asymmetry (Biological) interacts with peer reward cues (Sociocultural) during a transient window of neurodevelopmental Change.' }
      ]
    },
    cognition: {
      title: '4.2 Piaget vs Vygotsky: Building Thought',
      words: [
        ['Assimilation', 'fitting new information into an existing cognitive schema without altering its structure'],
        ['Accommodation', 'modifying or creating a new schema after disequilibrium to restore cognitive balance'],
        ['Object permanence', 'understanding that hidden objects continue to exist even when out of sight'],
        ['Zone of Proximal Development', 'gap between independent mastery and what a learner achieves with an MKO'],
        ['Scaffolding', 'tailored support from a More Knowledgeable Other gradually faded as autonomy grows'],
        ['Guided participation', 'learning cognitive skills through culturally embedded shared activities with skilled partners']
      ],
      qs: [
        { q: 'A 4-year-old calls a whale a "Big fish!" then creates a new "marine mammals" category after learning whales breathe air and feed milk. Which sequence of Piagetian processes occurred?', o: ['Assimilation first, then disequilibrium leading to accommodation', 'Accommodation first, then assimilation', 'Centration first, then egocentrism', 'Private speech first, then inner speech'], a: 0, e: 'Applying an existing "fish" schema to a whale is assimilation; resolving cognitive conflict (disequilibrium) by creating a new "marine mammals" schema is accommodation.' },
        { q: 'How did Baillargeon & DeVos (1991) and Hughes (1975) challenge the Measurement validity of Piaget\'s original stage ages?', o: ['They showed Formal Operational thinking develops by age 3', 'They proved children never use schemas to organise knowledge', 'They revealed object permanence at 3.5 months and 90% preschool perspective-taking on relatable tasks', 'They found children only learn through solo exploration without adults'], a: 2, e: 'Baillargeon\'s tall-carrot looking-time task showed object permanence at 3.5 months and Hughes\'s policeman-doll task saw 90% of 3.5–5-year-olds pass, exposing Piaget\'s verbal and motor task demands.' }
      ]
    },
    attachment: {
      title: '4.3 Attachment, Culture & Early Deprivation',
      words: [
        ['Internal Working Model', 'cognitive schema of self-worth and others\' reliability formed from early caregiving'],
        ['Sensitive period', 'optimal developmental window of high plasticity where later recovery still remains possible'],
        ['Strange Situation', 'Ainsworth\'s 8-episode 20-minute lab observation measuring infant attachment styles'],
        ['Intra-cultural variation', 'differences within one nation, roughly 1.5 times larger than inter-cultural differences'],
        ['Disinhibited attachment', 'overly friendly, indiscriminate behaviour toward strangers after prolonged institutional deprivation'],
        ['Emic vs Etic (HL)', 'culture-specific insider measurement versus assumed universal outsider rubrics']
      ],
      qs: [
        { q: 'In a Strange Situation replication sample of 120 infants, 78 are Type B (Secure), 27 are Type A (Avoidant) and 15 are Type C (Resistant). What are the exact percentages?', o: ['60% Secure, 25% Avoidant, 15% Resistant', '65% Secure, 22.5% Avoidant, 12.5% Resistant', '70% Secure, 20% Avoidant, 10% Resistant', '65% Secure, 27% Avoidant, 8% Resistant'], a: 1, e: 'Divide each count by N = 120 and multiply by 100: 78/120 = 65% Secure, 27/120 = 22.5% Avoidant, and 15/120 = 12.5% Resistant (total = 100%).' },
        { q: 'What did Rutter\'s English and Romanian Adoptees (ERA) longitudinal study conclude about recovery and Causality?', o: ['Institutional deprivation permanently prevents catch-up even when adopted before 6 months', 'Randomly assigning infants to orphanages proved deprivation directly causes autism', 'Romanian orphans adopted after 24 months showed zero attachment difficulties', 'Adoption before 6 months yielded near-complete catch-up, supporting a sensitive period despite natural-experiment confounds'], a: 3, e: 'Orphans adopted before 6 months achieved near-complete catch-up while later adoptees showed higher disinhibited attachment and quasi-autistic features, supporting a sensitive period (with prenatal confounds limiting strict Causality).' }
      ]
    },
    identity: {
      title: '4.4 Identity, Gender, ToM & Resilience',
      words: [
        ['Marcia\'s Identity Statuses', 'Achievement, Moratorium, Foreclosure and Diffusion mapped by Exploration times Commitment'],
        ['Foreclosure', 'low exploration with high commitment, often adaptive in interdependent family cultures'],
        ['Gender Schema Theory', 'cognitive in-group/out-group frameworks distorting attention and counter-stereotypical memory'],
        ['Theory of Mind (ToM)', 'recognising that others hold beliefs and false beliefs distinct from reality'],
        ['Double empathy problem', 'bidirectional communication mismatch between different neurotypes rather than one-sided deficit'],
        ['Resilience', 'positive adaptation despite severe adversity via Biological, Cognitive and Sociocultural protective factors']
      ],
      qs: [
        { q: 'Priya, 17, has never researched other university majors and calmly plans to join her parents\' accountancy firm. How does Marcia classify Priya, and what cultural caveat applies?', o: ['Moratorium; always unhealthy in every society', 'Identity Diffusion; caused solely by prenatal hormones', 'Foreclosure (Low Exploration, High Commitment); viewing it negatively reflects individualistic Western Bias', 'Identity Achievement; impossible before age 25'], a: 2, e: 'Low exploration plus high commitment defines Foreclosure; in interdependent cultures valuing family continuity, Foreclosure often correlates with strong belonging and well-being.' },
        { q: 'In Werner & Smith\'s 40-year Kauai longitudinal study, roughly what share of the 201 high-risk infants thrived as resilient adults, and what enabled this?', o: ['One-third (~72), supported by Biological, Cognitive and Sociocultural protective factors including one caring adult', 'Nearly 0%, proving childhood poverty is strictly deterministic', '100%, because temperament alone eliminates risk', 'Only infants who left Hawaii before age 2'], a: 0, e: 'One-third (~72) of the 201 high-risk infants flourished via easy temperament (Biological), internal locus of control/reading (Cognitive), and at least one stable, caring adult mentor (Sociocultural).' }
      ]
    },
    methods: {
      title: '4.5 Developmental Designs & Child Ethics',
      words: [
        ['Longitudinal design', 'tracks the same cohort over time for true Change, risking attrition and practice effects'],
        ['Cross-sectional design', 'compares different age cohorts once, running fast but confounded by cohort effects'],
        ['Cross-sequential design', 'tracks multiple birth cohorts over time to separate Age from Cohort effects'],
        ['Selective attrition (HL)', 'non-random dropout of stressed participants artificially inflating surviving longitudinal means'],
        ['Child assent & dissent', 'age-appropriate child agreement where child refusal always overrides parental consent'],
        ['Safeguarding duty', 'mandatory ethical responsibility to breach confidentiality if a child discloses abuse']
      ],
      qs: [
        { q: 'A 12-year longitudinal study begins with N0 = 250 six-year-olds and retains Nt = 185 participants at age 18. What is the attrition rate?', o: ['18.5% attrition', '26% attrition (65 divided by baseline 250 times 100)', '35.1% attrition (65 divided by final 185 times 100)', '74% attrition'], a: 1, e: 'Dropouts = 250 - 185 = 65. Always divide by the initial baseline sample N0 = 250: (65 / 250) × 100 = 26% attrition (and 74% retention).' },
        { q: 'Midway through filming 6-year-olds on an unsolvable puzzle, a child says "I want to go back to class" and the researcher urges "Just two more minutes!" Which ethical principles are breached?', o: ['Only anonymity because the puzzle was filmed', 'Neither, because parents already signed legal consent forms', 'Only cross-sequential cohort validity', 'Ongoing child assent / right to withdraw and protection from psychological harm'], a: 3, e: 'Urging a reluctant child to continue overrides active child dissent (which always beats parental consent) and exploits adult power, while unsolvable puzzles risk psychological distress.' }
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

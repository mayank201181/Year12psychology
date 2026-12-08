/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
  "cold": {
    "title": "The Five-to-One Rule",
    "words": [
      [
        "Compulsory Context 3",
        "FA2027 Human Relationships studied by all SL and HL students via Core Concepts"
      ],
      [
        "Triangulation",
        "integrating Biological, Cognitive and Sociocultural approaches to avoid single-level reductionism"
      ],
      [
        "Correlational scan",
        "fMRI or hormone link showing association without proving direct causal determinism"
      ],
      [
        "Superordinate goals",
        "urgent shared tasks neither rival group can solve alone, reducing intergroup hostility"
      ]
    ],
    "qs": [
      {
        "q": "Under the IB Psychology First Assessment May 2027 syllabus, how is Human Relationships positioned and assessed?",
        "o": [
          "As Compulsory Context 3 studied by all SL and HL students through the 6 Core Concepts",
          "As a legacy optional Paper 2 topic chosen only by HL students",
          "As a purely biological module excluding sociocultural research",
          "As a Paper 3 statistical option separate from Core Approaches"
        ],
        "a": 0,
        "e": "In FA2027, Human Relationships is Compulsory Context 3 for every SL and HL student, triangulating Biological, Cognitive and Sociocultural lenses through the 6 Core Concepts."
      },
      {
        "q": "Why did Maya's claim that Piliavin (1969) proved crowded subways stop people helping fail a source-accuracy check?",
        "o": [
          "Piliavin only tested empty subway cars with one passenger",
          "Piliavin found 95% helped cane victims with NO diffusion of responsibility in larger crowds",
          "Piliavin studied online dating apps rather than subway passengers",
          "Piliavin proved diffusion of responsibility occurred in 90.9% of trials"
        ],
        "a": 1,
        "e": "In Piliavin, Rodin & Piliavin's (1969) 103 NYC subway trials, 95% helped the cane victim with no diffusion in larger groups, echoed by Philpot et al.'s (2020) 90.9% CCTV intervention rate."
      }
    ]
  },
  "attraction": {
    "title": "5.1 Attraction: Bio, Cog & Culture",
    "words": [
      [
        "MHC genes",
        "Major Histocompatibility Complex immune genes linked to scent preferences in Wedekind (1995)"
      ],
      [
        "Oxytocin & vasopressin",
        "pair-bonding neuropeptides associated with long-term attachment in Fisher (2005) and Scheele (2012)"
      ],
      [
        "Similarity-attraction",
        "liking people with shared attitudes for consensual validation and cognitive consistency"
      ],
      [
        "Matching Hypothesis",
        "pairing with partners of broadly similar desirability due to real-world rejection risk"
      ],
      [
        "Functional proximity",
        "shared pathways and stairwells driving repeated encounters and mere exposure liking"
      ],
      [
        "Cross-sectional design",
        "comparing different cohorts once, introducing cohort and survivorship confounds"
      ]
    ],
    "qs": [
      {
        "q": "In Wedekind et al.'s (1995) sweaty T-shirt study (49 female, 44 male Swiss students), how did hormonal contraception alter MHC scent preference?",
        "o": [
          "Women off contraceptives preferred MHC-similar scents, while pill users preferred MHC-dissimilar",
          "Both groups showed zero preference for MHC-related odours",
          "Women off contraceptives preferred MHC-dissimilar scents, whereas oral-contraceptive users reversed to MHC-similar",
          "Only male participants showed an MHC-dissimilarity scent reversal"
        ],
        "a": 2,
        "e": "Women not taking hormonal contraception preferred MHC-dissimilar scents (supporting immune diversity), while women taking oral contraceptives reversed to MHC-similar scents, showing hormonal moderation."
      },
      {
        "q": "Why can Gupta & Singh's (1982) study of 50 Jaipur couples NOT prove that arranged marriages cause love to grow over time?",
        "o": [
          "It relied on fMRI scans rather than Rubin's Loving and Liking Scales",
          "It used a cross-sectional snapshot vulnerable to cohort effects, survivorship bias and etic measurement bias",
          "Arranged-marriage couples scored lower than love-marriage couples after Year 5",
          "Participants were randomly assigned to arranged or autonomous marriages"
        ],
        "a": 1,
        "e": "Comparing different couples at 1, 5 and 10+ years is cross-sectional (not longitudinal), introducing cohort differences, survivorship bias and US etic measurement bias from Rubin's scales."
      }
    ]
  },
  "maintenance": {
    "title": "5.2 Maintenance, Conflict & Breakdown",
    "words": [
      [
        "Positive illusions",
        "viewing a partner slightly more favourably than they view themselves, boosting stability"
      ],
      [
        "Gottman 5:1 ratio",
        "stable couples sustain at least 5 positive acts per 1 negative during conflict"
      ],
      [
        "Contempt",
        "mockery, sarcasm or eye-rolling; Gottman's single strongest behavioural predictor of divorce"
      ],
      [
        "Investment Model",
        "Rusbult's formula C = S - A + I predicting commitment over satisfaction alone"
      ],
      [
        "Duck's Phase Model",
        "four staged breakup phases: Intrapsychic, Dyadic, Social and Grave-Dressing"
      ],
      [
        "Accommodation",
        "responding constructively rather than retaliating when a partner behaves badly"
      ]
    ],
    "qs": [
      {
        "q": "During a 15-minute coded conflict, a couple shows 18 positive and 6 negative behaviours, including eye-rolling mockery. What does Gottman's research indicate?",
        "o": [
          "A 3:1 ratio below the 5:1 stability threshold, plus Contempt — the strongest single divorce predictor",
          "A 5:1 ratio showing low risk, plus Criticism as the mildest Horseman",
          "A 3:1 ratio above the stability threshold, plus Stonewalling",
          "A 0.8:1 ratio proving argument frequency always causes divorce"
        ],
        "a": 0,
        "e": "18:6 simplifies to 3:1, below Gottman & Levenson's 5:1 stability threshold; eye-rolling mockery illustrates Contempt, the strongest single predictor of breakdown."
      },
      {
        "q": "Mei feels emotionally unfulfilled after 7 years yet stays because she co-owns a bakery, shares mutual friends and cannot afford solo rent. How does Rusbult explain this?",
        "o": [
          "High satisfaction (S) outweighs low investment (I)",
          "High intrinsic and extrinsic investment (I) plus poor alternatives (A) maintain commitment despite low satisfaction (S)",
          "Mei has already completed Duck's Grave-Dressing phase",
          "Relationship-enhancing attributions erase financial costs"
        ],
        "a": 1,
        "e": "Under C = S - A + I (Le & Agnew, 2003: ~61% variance across 52 studies), substantial investments and low perceived alternatives sustain commitment even when satisfaction is low."
      }
    ]
  },
  "prosocial": {
    "title": "5.3 Prosociality, Kin & Empathy",
    "words": [
      [
        "Prosocial behaviour",
        "umbrella term for voluntary actions intended to benefit others, including rewarded helping"
      ],
      [
        "Altruism",
        "narrower helping motivated by another's welfare at cost with no expected reward"
      ],
      [
        "Hamilton's Rule",
        "kin selection inequality rB > C balancing relatedness times benefit against cost"
      ],
      [
        "Reciprocal altruism",
        "non-kin helping evolving through repeated interaction, memory and cheater detection"
      ],
      [
        "Empathy-Altruism",
        "Batson's model showing high empathy sustains helping even when escape is easy"
      ],
      [
        "Simpatía",
        "cultural norm of warm social harmony predicting higher cross-cultural helping in Levine (2001)"
      ]
    ],
    "qs": [
      {
        "q": "A rescue carries personal cost C = 1.2 units for three first cousins (r = 0.125), each gaining B = 3 units. Does Hamilton's Rule (rB > C) favour the rescue?",
        "o": [
          "Yes, because first cousins have r = 0.25 giving 2.25 > 1.2",
          "Yes, because 3 × 0.5 × 3 = 4.5 > 1.2",
          "No, because 3 × (0.125 × 3) = 1.125, which is less than cost C = 1.2",
          "No, because Hamilton's Rule only applies to identical twins"
        ],
        "a": 2,
        "e": "Each first cousin has r = 0.125, yielding 0.125 × 3 = 0.375; across 3 cousins, total indirect gain is 1.125 < 1.2 (saving 4 cousins would reach 1.5 > 1.2)."
      },
      {
        "q": "What key finding in Batson et al.'s (1981) Elaine shock experiment supported the Empathy-Altruism Hypothesis over purely egoistic escape?",
        "o": [
          "Low-empathy participants took shocks even when leaving was easy",
          "High-empathy participants still volunteered to take Elaine's shocks even when escape was effortless",
          "All participants refused to help once they could leave after two trials",
          "Only genetic relatives volunteered to replace Elaine"
        ],
        "a": 1,
        "e": "Low-empathy participants walked away when escape was easy, whereas high-empathy participants still helped Elaine despite easy escape — supporting empathic altruism (countered by Cialdini, 1987)."
      }
    ]
  },
  "bystander": {
    "title": "5.4 Bystanderism & Real-World Rescue",
    "words": [
      [
        "5-Step Model",
        "Latané & Darley's N-I-R-K-A gates: Notice, Interpret, Responsibility, Know how, Act"
      ],
      [
        "Pluralistic ignorance",
        "Step 2: copying calm strangers in ambiguous events and assuming no emergency"
      ],
      [
        "Diffusion of responsibility",
        "Step 3: dividing personal obligation as 1/N across N witnesses"
      ],
      [
        "Arousal-Cost-Reward",
        "Piliavin's model weighing empathic arousal against costs of helping versus not helping"
      ],
      [
        "Evaluation apprehension",
        "Step 5 barrier where fear of embarrassment in front of onlookers inhibits action"
      ],
      [
        "Digital bystanderism (HL)",
        "online cyberbullying inaction amplified by anonymity, huge N and zero scroll cost"
      ]
    ],
    "qs": [
      {
        "q": "How do pluralistic ignorance (Smoke-Filled Room, 1968) and diffusion of responsibility (Intercom Seizure, 1968) differ in Latané & Darley's model?",
        "o": [
          "Pluralistic ignorance occurs at Step 2 (misinterpreting ambiguity), whereas diffusion occurs at Step 3 (splitting 1/N obligation)",
          "Both happen at Step 5 due to lack of first-aid skills",
          "Diffusion happens only when events are ambiguous, while pluralistic ignorance requires an intercom",
          "Pluralistic ignorance increases helping from 31% to 85% in larger crowds"
        ],
        "a": 0,
        "e": "Step 2 pluralistic ignorance misreads ambiguous smoke via calm confederates (75% alone to 10%); Step 3 diffusion divides 1/N duty during a clear seizure (85% alone to 31% in a 6-person group)."
      },
      {
        "q": "What did Philpot et al. (2020) discover from 219 real-world CCTV public conflicts across the UK, Netherlands and South Africa?",
        "o": [
          "Bystanders intervened in only 10% of public conflicts",
          "Larger crowds completely prevented any bystander from helping",
          "At least one bystander intervened in 90.9% of cases, and likelihood increased with crowd size",
          "Subway riders helped drunk victims more often than cane victims"
        ],
        "a": 2,
        "e": "Philpot et al. (2020) found 90.9% real-world intervention rising with crowd size, showing lab ambiguity exaggerates bystander apathy (Measurement & Change)."
      }
    ]
  },
  "prejudice": {
    "title": "5.5 Prejudice, Conflict & Reduction",
    "words": [
      [
        "Illusory correlation",
        "over-recalling rare minority plus rare negative acts despite identical negative rates"
      ],
      [
        "Out-group homogeneity",
        "perceiving out-group members as all alike while seeing individuality in one's in-group"
      ],
      [
        "Realistic Conflict Theory",
        "Sherif's model explaining how zero-sum competition for scarce resources drives intergroup hostility"
      ],
      [
        "Stereotype threat",
        "diagnostic test framing triggering worry that depletes working memory in targets"
      ],
      [
        "Contact Hypothesis",
        "Allport's 4 conditions (E-C-I-S): Equal status, Common goals, Cooperation, Institutional support"
      ],
      [
        "Jigsaw Classroom",
        "Aronson's interdependent diverse teams where every student holds one essential exam piece"
      ]
    ],
    "qs": [
      {
        "q": "In Hamilton & Gifford (1976), majority Group A had 8 negative of 26 acts and minority Group B had 4 negative of 13 acts. Why did participants rate Group B as less trustworthy?",
        "o": [
          "Group B had a higher percentage of negative acts than Group A",
          "Group A and Group B competed for camp prizes before the reading task",
          "Both groups had an identical 30.8% negative rate, but doubly distinctive rare minority plus rare negative pairs stuck in memory",
          "Participants completed an IAT before reading the 39 statements"
        ],
        "a": 2,
        "e": "8/26 = 4/13 = 30.8% identical negative proportions; illusory correlation occurs because statistically infrequent minority status and infrequent bad acts are doubly distinctive."
      },
      {
        "q": "Two rival school houses sit together at lunch yet taunts continue. Based on Sherif (1961), Allport (1954) and Aronson (1978), what replaces failed mere contact?",
        "o": [
          "Unstructured shared movies with no assigned roles",
          "Mixed-house Jigsaw teams pursuing a teacher-backed superordinate goal meeting all four Allport conditions",
          "One single Implicit Association Test score to screen out prejudiced students",
          "Separating the houses permanently to eliminate out-group homogeneity"
        ],
        "a": 1,
        "e": "Mere pleasant contact failed at Robbers Cave (food fights); Aronson's Jigsaw Classroom operationalises superordinate goals plus Allport's Equal status, Common goals, Cooperation and Institutional support (Pettigrew & Tropp, 2006: r = -0.21)."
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

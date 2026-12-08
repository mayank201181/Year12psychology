/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: 'The Sticky Label',
      words: [
        ['Biomedical model', 'narrow framework treating distress primarily as brain pathology to classify and medicate'],
        ['Biopsychosocial model', 'Engel (1977) model integrating interacting biological, cognitive and sociocultural health factors'],
        ['Compulsory Context 1', 'FA2027 IB Health and Well-being linking all 3 Approaches and 6 Core Concepts'],
        ['Treatment-aetiology fallacy', 'mistakenly assuming a drug working proves its target neurotransmitter caused the disorder']
      ],
      qs: [
        { q: 'How does Engel\'s (1977) Biopsychosocial Model differ from the traditional biomedical model of health?', o: ['It ignores brain chemistry and focuses solely on social inequality', 'It integrates interacting biological, cognitive and sociocultural factors rather than reducing distress to brain pathology alone', 'It proves every mental disorder is caused by one recessive gene', 'It replaces DSM-5-TR and ICD-11 with online self-diagnosis quizzes'], a: 1, e: 'Engel\'s (1977) Biopsychosocial Model rejects narrow biomedical reductionism by showing how biological predispositions, cognitive appraisals and sociocultural contexts dynamically interact.' },
        { q: 'Maya claims that because SSRIs ease depression, depression must be caused solely by low baseline serotonin. Which logical error is she committing?', o: ['Category fallacy', 'Equal environments assumption', 'Treatment-aetiology fallacy and biomedical reductionism', 'Abstinence violation effect'], a: 2, e: 'A treatment relieving symptoms (like water extinguishing a fire) does not prove deficiency of that substance caused the condition — known as the treatment-aetiology fallacy.' }
      ]
    },
    diagnosis: {
      title: '3.1 Diagnosis, Reliability & Validity',
      words: [
        ['Inter-rater reliability', 'agreement between independent clinicians assigning the same diagnosis using the same manual'],
        ['Diagnostic validity', 'accuracy reflecting a coherent construct and predicting prognosis and treatment response'],
        ['Comorbidity', 'simultaneous presence of two or more psychological disorders in the same individual'],
        ['Symptom overlap', 'identical criteria such as insomnia and fatigue appearing across multiple diagnostic categories'],
        ['Cohen\'s kappa (HL)', 'chance-corrected reliability statistic where 0.60 or above marks substantial agreement'],
        ['Category fallacy (HL)', 'Kleinman (1977) error of imposing a Western diagnostic label lacking local validity']
      ],
      qs: [
        { q: 'Two psychiatrists independently evaluate 80 adolescents using DSM-5-TR and agree on the primary diagnosis for 52 patients, mostly splitting between MDD and GAD. What is their percentage concordance and main validity threat?', o: ['52% concordance caused solely by random sampling error', '65% concordance; splits between MDD and GAD reflect symptom overlap and high comorbidity', '80% concordance proving high predictive validity', '65% concordance proving high reliability guarantees validity'], a: 1, e: '(52 / 80) × 100 = 65% raw concordance (with chance-corrected kappa even lower); shared insomnia, fatigue and poor concentration create symptom overlap and frequent comorbidity (>50%).' },
        { q: 'Which balanced FA2027 evaluation of Rosenhan (1973) and Kleinman (1982) best integrates Measurement, Bias and Perspective?', o: ['Rosenhan used DSM-5-TR so confirmation bias never happens in modern clinics', 'Rosenhan illustrated sticky-label confirmation bias but used outdated DSM-II and faced Cahalan (2019) archival critiques, while Kleinman (87% neurasthenia) showed Western etic labels risk category fallacy', 'High inter-rater reliability always prevents cultural category fallacy', 'Kleinman proved Chinese outpatients never meet DSM criteria for depression'], a: 1, e: 'Top-band evaluation pairs Rosenhan\'s confirmation-bias insight with DSM-II temporal limits and Cahalan (2019), alongside Kleinman\'s (1982) finding (87% somatic shenjing shuairuo) showing why emic Cultural Formulation protects validity.' }
      ]
    },
    aetiology: {
      title: '3.2 Biopsychosocial Aetiology of Disorders',
      words: [
        ['Diathesis-stress model', 'underlying vulnerability interacting with environmental stressors to cross a clinical threshold'],
        ['Polygenic vulnerability', 'depression shaped by hundreds of tiny-effect genetic variants rather than one gene'],
        ['Beck\'s Negative Triad', 'self-reinforcing depressogenic schemas viewing Self, World and Future negatively'],
        ['Bidirectional causality', 'ambiguity over whether negative thoughts cause low mood or result from it'],
        ['Provoking agent', 'severe life event triggering depression when combined with Brown & Harris vulnerability factors']
      ],
      qs: [
        { q: 'In a twin study of Major Depressive Disorder, MZ concordance is 44% and DZ concordance is 20%. Alongside Kendler et al. (2006) (~38% heritability) and Border et al. (2019), what should you conclude?', o: ['Depression is 100% determined by the single 5-HTTLPR gene', 'Genes create moderate polygenic vulnerability, while 56% MZ discordance proves environmental stressors and cognitions are essential', 'Identical twins never differ in mental health outcomes', 'DZ twins share more genes than MZ twins'], a: 1, e: 'MZ > DZ (44% vs 20%) shows heritable risk, yet 100% − 44% = 56% MZ discordance proves genes are not deterministic; Border et al. (2019, N > 62,000) refuted a single 5-HTTLPR effect, confirming polygenic vulnerability.' },
        { q: 'How did Alloy et al. (1999) strengthen Beck\'s cognitive model, and what protective buffer stood out in Brown & Harris (1978)?', o: ['Alloy tracked non-depressed students for 2.5 years (17% high-risk vs 1% low-risk developed first MDD), while Brown & Harris found a close confiding relationship buffered risk', 'Alloy tested SSRIs on rats while Brown & Harris studied London taxi drivers', 'Alloy proved negative thoughts only appear after depression starts', 'Brown & Harris found working-class women had lower depression risk after severe events'], a: 0, e: 'Alloy et al.\'s (1999) prospective 2.5-year design addressed bidirectional causality (17% vs 1%), while Brown & Harris (1978) found four vulnerability factors (C-M-3-U) and highlighted a close confiding relationship as protective.' }
      ]
    },
    treatments: {
      title: '3.3 Biomedical (SSRI) vs CBT & Combined',
      words: [
        ['Clinical significance', 'meaningful real-world symptom relief rather than a tiny p < 0.05 difference'],
        ['Presynaptic SERT blockade', 'SSRI mechanism keeping serotonin active longer to trigger downstream BDNF neuroplasticity'],
        ['File-drawer bias', 'publication bias when unfavourable clinical trials stay unpublished, inflating apparent efficacy'],
        ['Cognitive restructuring', 'CBT process identifying automatic negative thoughts and testing them via behavioural experiments'],
        ['Behavioural activation', 'scheduling mastery and pleasure activities to break the withdrawal and low-mood spiral']
      ],
      qs: [
        { q: 'How should an IB Psychology essay balance Kirsch et al. (2008) against Cipriani et al. (2018) when evaluating SSRIs?', o: ['Claim Kirsch proved SSRIs are completely useless placebos for every patient', 'Contrast Kirsch (unpublished FDA trials showing sub-clinical mild-moderate gaps but meaningful severe MDD benefit) with Cipriani (522 RCTs showing all 21 antidepressants beat placebo acutely)', 'State that statistical significance (p < 0.01) automatically guarantees major clinical benefit', 'Argue SSRIs work in 2 hours solely by fixing a proven serotonin deficit'], a: 1, e: 'Kirsch et al. (2008) exposed file-drawer publication bias and questioned mild-moderate clinical significance while noting benefits in very severe MDD; Cipriani et al. (2018, N = 116,477) found small-to-moderate acute efficacy across all 21 drugs.' },
        { q: 'In DeRubeis et al. (2005) and Hollon et al. (2005), how did 12-month relapse after CBT compare with withdrawing SSRIs, and what did Cuijpers et al. (2014) recommend for severe/chronic MDD?', o: ['CBT had higher relapse (76%) than stopping SSRIs (31%)', 'CBT cut 12-month relapse roughly in half (31% vs 76%) via durable skills, while Cuijpers showed combined CBT + SSRI outperformed either alone', 'Elkin proved medication never works for severe depression', 'Combined treatment performed worse than placebo alone'], a: 1, e: 'CBT trains lasting cognitive restructuring and behavioural activation skills (31% vs 76% relapse), while Cuijpers et al. (2014) demonstrated superior outcomes for combined CBT + SSRI in moderate-to-severe and chronic depression.' }
      ]
    },
    community: {
      title: '3.4 Culturally Adapted & Community Care',
      words: [
        ['Cultural adaptation (HL)', 'integrating native language, family norms and emic idioms rather than literal translation'],
        ['Friendship Bench', 'Chibanda et al. (2016) Harare task-shifted therapy delivered by trained community grandmothers'],
        ['Absolute Risk Reduction (ARR)', 'proportion difference in clinical remission between intervention and control groups'],
        ['Number Needed to Treat (NNT)', '1 divided by ARR showing patients treated per 1 additional positive outcome'],
        ['Guided iCBT & CHAT (HL)', 'clinician-supported digital CBT and Singapore youth hubs reducing stigma and access barriers']
      ],
      qs: [
        { q: 'In a community therapy RCT, 68% of intervention patients achieve remission compared with 28% in enhanced usual care. What are the ARR and NNT?', o: ['ARR = 0.28 and NNT = 10', 'ARR = 0.40 (40 percentage points) and NNT = 2.5 (roughly 3 patients)', 'ARR = 0.68 and NNT = 1.5', 'ARR = 0.10 and NNT = 25'], a: 1, e: 'ARR = 0.68 − 0.28 = 0.40; NNT = 1 / 0.40 = 2.5 (rounded clinically to ~3 patients treated for 1 extra remission) — far stronger clinical impact than an SSRI with ARR 0.10 (NNT = 10).' },
        { q: 'What did Chibanda et al. (2016) find in Zimbabwe\'s Friendship Bench cluster RCT (N = 573), and why did Griner & Smith (2006) find d = 0.45?', o: ['Clinical caseness fell to 14% vs 50% at 6 months using Shona kufungisisa problem-solving, confirming Griner & Smith\'s finding that genuine emic cultural adaptation beats unadapted therapy', 'Literal word-for-word translation of English CBT sheets eliminated all mental illness', 'Unguided commercial apps outperformed trained community health workers with zero dropout', 'Friendship Bench required psychiatrists in hospital wards for every session'], a: 0, e: 'Task-shifting 6 problem-solving sessions to trained lay grandmothers using local idioms (kufungisisa) cut 6-month caseness to 14% vs 50%, matching Griner & Smith\'s (2006, 76 studies) advantage for genuine emic adaptation.' }
      ]
    },
    stress: {
      title: '3.5 Stress Pathways, Immunity & Coping',
      words: [
        ['SAM pathway', 'fast neural hypothalamus to adrenal medulla route releasing adrenaline for fight-or-flight'],
        ['HPA axis', 'slow hormonal CRH to pituitary ACTH to adrenal cortex cascade releasing cortisol'],
        ['Allostatic load', 'chronic physiological wear-and-tear from sustained cortisol without recovery'],
        ['Psychoneuroimmunology', 'study of how chronic stress hormones suppress white blood cells and wound healing'],
        ['Tend-and-befriend', 'Taylor et al. (2000) oxytocin-modulated affiliative stress response countering androcentric bias'],
        ['Transactional Model', 'Lazarus & Folkman (1984) primary threat-challenge and secondary coping-resource appraisal model']
      ],
      qs: [
        { q: 'Which gland and pathway release cortisol during chronic stress, and what did Kiecolt-Glaser et al. (1995) find for Alzheimer\'s caregivers\' 3.5 mm skin wounds?', o: ['Adrenal medulla via SAM; wounds healed 24% faster', 'Adrenal cortex via the HPA axis (CRH -> ACTH -> cortisol); caregivers\' wounds took ~24% longer (48.7 vs 39.3 days) with lower IL-1beta', 'Anterior pituitary directly releases adrenaline; zero difference in healing time', 'Adrenal cortex via SAM; wounds healed in 13 days'], a: 1, e: 'Cortisol comes from the adrenal cortex via the hormonal HPA axis. Caregivers took 9.4 days longer (9.4 / 39.3 × 100 ≈ 23.9% ~ 24% longer) with suppressed IL-1β cytokines, though quasi-experimental confounders like sleep loss also matter.' },
        { q: 'According to Lazarus & Folkman (1984), when is emotion-focused coping (such as mindfulness, empathy or acceptance) most adaptive?', o: ['Never — emotion-focused coping is always maladaptive', 'When a stressor is largely uncontrollable, such as bereavement, whereas problem-focused coping fits controllable stressors', 'Only during a 90-second acute fight-or-flight emergency', 'Only when primary appraisal judges an event completely irrelevant'], a: 1, e: 'Problem-focused coping modifies controllable stressors (like making a revision plan), while emotion-focused coping adaptively regulates distress when the stressor itself cannot be changed (like bereavement).' }
      ]
    },
    addiction: {
      title: '3.6 Addiction & Health Promotion',
      words: [
        ['Incentive sensitization (HL)', 'Berridge & Robinson theory where cue-driven dopamine wanting rises while pleasure liking falls'],
        ['Abstinence violation effect', 'cognitive relapse trigger where one minor slip causes total abandonment of quitting'],
        ['Health Belief Model (HBM)', 'Rosenstock (1974) model: susceptibility, severity, benefits minus barriers, cues and self-efficacy'],
        ['Theory of Planned Behaviour', 'Ajzen (1991) chain: attitudes, subjective norms and perceived control predicting intention'],
        ['Intention-behaviour gap', 'mismatch where positive health intentions still fail under stress, cues or barriers'],
        ['Upstream structural policy', 'population-level taxes, Nutri-Grade labels and smoke-free laws avoiding victim-blaming']
      ],
      qs: [
        { q: 'In Berridge & Robinson\'s HL Incentive Sensitization Theory, how do "wanting" and "liking" diverge as addiction develops in the mesolimbic dopamine pathway (VTA -> nucleus accumbens)?', o: ['Both wanting and liking drop to zero after the first exposure', 'Cue-driven dopamine "wanting" becomes hypersensitized and rises steeply even as hedonic "liking" declines due to tolerance', '"Liking" grows infinitely while craving disappears completely', 'Dopamine is released only by the adrenal medulla during sleep'], a: 1, e: 'Repeated reward surges hypersensitize mesolimbic cue-triggered "wanting" (compulsive craving) even while actual pleasure ("liking") drops with tolerance, and avoiding withdrawal reinforces use via negative reinforcement.' },
        { q: 'Why do diseased-lung fear posters alone underperform for adolescent vaping, and what evidence-based Responsibility strategy works better?', o: ['Fear posters fail due to low perceived susceptibility, peer subjective norms and nicotine dopamine widening the intention-behaviour gap; pair peer norm/self-efficacy training with structural flavour bans and taxes', 'Adolescents have zero exposure to peer subjective norms or dopamine pathways', 'The Health Belief Model already accounts completely for poverty and commercial marketing', 'Fear posters guarantee zero intention-behaviour gap across all ages'], a: 0, e: 'Combining TPB peer norm-correction and refusal self-efficacy with upstream structural policies (flavour bans, excise taxes, retail limits — like Singapore\'s Nutri-Grade + ad bans) closes the intention-behaviour gap without victim-blaming.' }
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

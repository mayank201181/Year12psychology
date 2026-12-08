/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: 'Conditioned to Cram',
      words: [
        ['Negative reinforcement', 'removing an unpleasant stimulus to increase the frequency of a behaviour'],
        ['Variable-ratio schedule', 'reinforcing voluntary behaviour after an unpredictable number of responses'],
        ['Illusion of fluency', 'metacognitive bias where smooth passive rereading feels like durable mastery'],
        ['Reconstructive memory', 'active rebuilding of past events using schemas rather than video playback']
      ],
      qs: [
        {
          q: 'Maya solves a quiz to silence her loud study alarm, making her open the app faster each morning. How is this classified in operant conditioning?',
          o: ['Positive punishment', 'Negative punishment', 'Negative reinforcement', 'Classical extinction'],
          a: 2,
          e: 'Behaviour frequency increases (reinforcement) because an unpleasant buzzing alarm is removed (negative). Negative reinforcement is never punishment.'
        },
        {
          q: 'In Roediger & Karpicke (2006), how did four-time rereaders (SSSS) compare to retrieval-practice learners (STTT) one week later?',
          o: ['Rereaders kept 78% as predicted and beat retrieval practice', 'Rereaders dropped to 40% while retrieval practice retained 61%', 'Both groups recalled exactly 50% after one week', 'Retrieval practice dropped to 40% while rereading kept 83%'],
          a: 1,
          e: 'Rereaders predicted 78% recall because reading felt fluent at 5 minutes (83%), yet collapsed to 40% after 1 week while closed-book retrieval held 61%.'
        }
      ]
    },
    classical: {
      title: '6.1 Classical Conditioning & Bio Limits',
      words: [
        ['Conditioned stimulus (CS)', 'formerly neutral cue that triggers a learned reflex after pairing'],
        ['Extinction', 'suppressing a conditioned response via new inhibitory learning, not erasure'],
        ['Spontaneous recovery', 'brief return of an extinguished conditioned response after a rest pause'],
        ['Stimulus generalization', 'emitting a conditioned response to cues similar to the conditioned stimulus'],
        ['Biological preparedness', 'evolutionary constraint making survival-relevant taste-illness links easy to learn']
      ],
      qs: [
        {
          q: 'After four chemotherapy infusions, smelling hospital lemon disinfectant triggers nausea in the waiting room, and lemon dish soap causes queasiness at home. What are the CS and home reaction?',
          o: ['CS = chemotherapy drug; home reaction = discrimination', 'CS = hospital lemon disinfectant; home reaction = stimulus generalization', 'CS = nausea; home reaction = spontaneous recovery', 'CS = lemon dish soap; home reaction = operant shaping'],
          a: 1,
          e: 'Chemotherapy is the UCS and drug nausea is the UCR; hospital lemon disinfectant became the CS triggering waiting-room nausea (CR), and reacting to similar lemon soap at home is stimulus generalization.'
        },
        {
          q: 'What did Garcia & Koelling (1966) demonstrate about classical conditioning in rats?',
          o: ['Any neutral stimulus can be linked equally fast to any consequence', 'Rats easily linked sweet water to delayed nausea but not lights or noise to nausea', 'Extinction permanently deletes the original CS-UCS association', 'Conditioned fear always generalizes to every sound'],
          a: 1,
          e: 'Rats rapidly learned conditioned taste aversion (sweet water to radiation nausea hours later) but failed to link audiovisual cues to nausea, supporting Seligman\'s biological preparedness.'
        }
      ]
    },
    operant: {
      title: '6.2 Operant & Observational Learning',
      words: [
        ['Shaping', 'reinforcing successive approximations to build a complex voluntary skill'],
        ['Variable-ratio (VR)', 'unpredictable response-count schedule producing steepest rate and extinction resistance'],
        ['Fixed-interval (FI)', 'fixed elapsed-time schedule creating a pause-and-surge scalloped response curve'],
        ['Overjustification effect (HL)', 'expected extrinsic rewards crowding out autonomy and lowering intrinsic motivation'],
        ['ARRM mediators', 'Bandura\'s cognitive steps: Attention, Retention, Reproduction and Motivation'],
        ['Mirror neurons', 'premotor cells firing both during action execution and action observation']
      ],
      qs: [
        {
          q: 'A fitness app awards a mystery badge on average after every 6 runs (sometimes 2, sometimes 11), while a teacher gives Friday quizzes every single week. Which schedules match each case?',
          o: ['Fitness app = VR-6 (steepest, resists extinction); Friday quiz = FI (scalloped curve)', 'Fitness app = FI; Friday quiz = VR', 'Fitness app = FR-6; Friday quiz = VI', 'Fitness app = negative punishment; Friday quiz = classical acquisition'],
          a: 0,
          e: 'Counting an unpredictable number of runs around an average of 6 is Variable-Ratio (VR-6), yielding the highest extinction resistance; a predictable weekly clock deadline is Fixed-Interval (FI), creating a scalloped curve.'
        },
        {
          q: '[HL] Why do Deci & Ryan\'s Self-Determination Theory and Lepper et al. (1973) qualify pure Skinnerian reinforcement in classrooms?',
          o: ['Tangible rewards always eliminate working-memory load', 'Expected tangible rewards for enjoyable activities can trigger overjustification, lowering intrinsic motivation afterward', 'Operant conditioning only applies to involuntary reflexes', 'Mirror neurons make reinforcement unnecessary'],
          a: 1,
          e: 'Adding expected extrinsic rewards to an already enjoyable task can undermine perceived autonomy (the overjustification effect), reducing voluntary engagement once rewards stop.'
        }
      ]
    },
    ltpload: {
      title: '6.3 LTP, Cognitive Load & Retrieval',
      words: [
        ['Long-Term Potentiation (LTP)', 'persistent hippocampal synaptic strengthening via glutamate, NMDA Ca2+ influx and AMPA insertion'],
        ['Active systems consolidation', 'slow-wave sleep replaying fragile hippocampal traces into stable neocortical schemas'],
        ['Extraneous cognitive load', 'wasted working-memory effort caused by cluttered slides, split attention or alerts'],
        ['Germane cognitive load', 'productive working-memory effort devoted to building durable long-term schemas'],
        ['Dual Coding Theory', 'pairing concise integrated visuals with narration across parallel working-memory channels'],
        ['Spaced repetition', 'distributing retrieval reviews over time to trigger repeated LTP consolidation']
      ],
      qs: [
        {
          q: 'In a replication of Roediger & Karpicke (2006), rereading yields 40% recall after one week while retrieval practice yields 62%. What are the absolute and relative gains?',
          o: ['Absolute = 22 percentage points; relative improvement = 55%', 'Absolute = 55 percentage points; relative improvement = 22%', 'Absolute = 22 percentage points; relative improvement = 22%', 'Absolute = 40 percentage points; relative improvement = 62%'],
          a: 0,
          e: 'Absolute gain is 62 - 40 = 22 percentage points. Relative percentage improvement divides the gain by the baseline: (22 / 40) x 100 = 55%.'
        },
        {
          q: 'What did Chase & Simon\'s (1973) chess study reveal about expertise and working memory?',
          o: ['Chess masters have twice the raw working-memory capacity of novices', 'Masters excelled on real game positions via LTM schemas but dropped near novices on random layouts', 'Rereading chess textbooks beats active practice', 'Extraneous load increases raw working-memory chunks beyond 4 plus or minus 1'],
          a: 1,
          e: 'When pieces were placed randomly, masters lost their recall edge — proving expertise relies on organized long-term schemas that shrink intrinsic load, not a bigger raw working-memory hard drive.'
        }
      ]
    },
    eyewitness: {
      title: '6.4 Eyewitness Memory & Reform',
      words: [
        ['Post-event misinformation', 'leading words or facts after an event blending into stored memory'],
        ['Weapon focus effect', 'acute threat narrowing visual attention onto a weapon instead of facial cues'],
        ['Own-race bias', 'higher own-race recognition accuracy and higher cross-race false-alarm misidentifications'],
        ['Cognitive Interview (C-R-R-C)', 'Context reinstatement, Report everything, Reverse order and Change perspective'],
        ['Double-blind sequential lineup', 'lineup where the administrator does not know the suspect, preventing cueing']
      ],
      qs: [
        {
          q: 'Why was Experiment 2 of Loftus & Palmer (1974) crucial beyond Experiment 1, and which field study provides a key ecological counterweight?',
          o: ['Exp 2 showed 32% ("smashed") vs 14% ("hit") vs 12% (control) recalled nonexistent broken glass; countered by Yuille & Cutshall (1986)', 'Exp 2 measured heart rate; countered by Pavlov (1927)', 'Exp 2 used real shooting witnesses; countered by Bartlett (1932)', 'Exp 2 proved eyewitness confidence guarantees 100% accuracy; countered by Meissner & Brigham (2001)'],
          a: 0,
          e: 'False broken-glass recall one week later supports genuine memory blending rather than response bias, while Yuille & Cutshall (1986) found 79-84% accuracy among 13 real gun-shop shooting witnesses despite misleading questions.'
        },
        {
          q: 'Which Cognitive Interview pillar specifically disrupts schema-driven script-filling, and what overall gain did Kohnken et al. (1999) find across 55 studies?',
          o: ['Report everything; 10% fewer details', 'Reverse or varied order; roughly 35-41% more correct details', 'Leading speed verbs; 80% more details', 'Single-suspect show-ups; zero inaccurate details'],
          a: 1,
          e: 'Recalling backward from the end disrupts chronological schema script-filling; Kohnken et al. (1999) confirmed ~35-41% more correct details (with a small rise in minor inaccuracies and extra officer training time).'
        }
      ]
    },
    thinking: {
      title: '6.5 Problem Solving & Executive Control',
      words: [
        ['Algorithm vs Heuristic', 'guaranteed high-cost step-by-step rule versus fast fallible mental shortcut'],
        ['Functional fixedness', 'schema barrier locking an object into its customary use only'],
        ['Mental set (Einstellung)', 'rigidly repeating a practiced problem-solving formula despite a simpler shortcut'],
        ['Executive Function (I-F-U)', 'prefrontal Inhibitory control, Cognitive Flexibility and Working-Memory Updating'],
        ['Stroop interference', 'extra reaction time needed to suppress automatic word reading and name ink colour']
      ],
      qs: [
        {
          q: 'In Adamson\'s (1952) replication of Duncker\'s candle problem, why did success jump from 41% (tacks inside box) to 86% (empty box beside tacks)?',
          o: ['Emptying the box broke functional fixedness, allowing Gestalt restructuring of box into shelf', 'Participants used Luchins\'s B - A - 2C water-jar algorithm', 'Empty boxes increased working-memory capacity to 10 chunks', 'Participants received variable-ratio praise'],
          a: 0,
          e: 'Seeing tacks inside the box reinforced the "container" schema (functional fixedness); presenting the empty box helped solvers restructure its affordance as a wall-mounted candle platform.'
        },
        {
          q: 'A participant averages 600 ms on congruent Stroop trials and 780 ms on incongruent trials. What are the Stroop interference effect, percentage slowdown, and Miyake EF component?',
          o: ['180 ms interference, 30% slowdown, measuring inhibitory control', '180 ms interference, 23% slowdown, measuring cognitive flexibility', '120 ms interference, 20% slowdown, measuring WM updating', '600 ms interference, 78% slowdown, measuring Einstellung'],
          a: 0,
          e: 'Interference = 780 - 600 = 180 ms; percentage slowdown = (180 / 600) x 100 = 30%. Suppressing automatic word reading to name ink colour operationalizes inhibitory control.'
        }
      ]
    },
    contexts: {
      title: '6.6 SES, Stereotype & Bilingual Contexts',
      words: [
        ['SES risk mediators', 'chronic HPA cortisol, micronutrient gaps and noisy housing impairing prefrontal development'],
        ['Stereotype threat', 'fear of confirming a group stereotype draining working-memory capacity via anxiety'],
        ['Task impurity (HL)', 'laboratory executive tasks mixing multiple processes, causing low cross-task convergence'],
        ['Publication bias (HL)', 'journals selectively printing positive studies while null replications stay unpublished'],
        ['Effect size / Cohen\'s d (HL)', 'standardized magnitude of group difference checked alongside statistical significance']
      ],
      qs: [
        {
          q: 'Why must psychologists reject genetic determinism when evaluating Farah et al. (2006) and Noble et al. (2015) on low-SES executive-function disparities?',
          o: ['SES is randomly assigned at birth in true experiments', 'SES studies are quasi-experimental, and early-enrichment (Abecedarian) and income-support trials show modifiable neurocognitive Change', 'Cortisol strengthens prefrontal synaptic plasticity', 'Stereotype threat only affects laboratory rats'],
          a: 1,
          e: 'Poverty is a modifiable cluster of environmental stressors (chronic cortisol, iron/iodine gaps, noise); early-enrichment and income-support interventions demonstrate substantial cognitive plasticity and policy Responsibility.'
        },
        {
          q: '[HL] What did Lehtonen et al.\'s (2018) meta-analysis of 152 studies conclude about the domain-general bilingual executive-control advantage?',
          o: ['Bilingualism causes a large universal advantage (d > 0.8) across all ages', 'Correcting for publication bias and SES/immigrant confounds reduced the domain-general advantage to near zero (Hedges\' g ~= 0)', 'Bilingual speakers show impaired inhibitory control on every Stroop trial', 'Monolinguals had higher working-memory updating due to overjustification'],
          a: 1,
          e: 'Once correcting for publication bias (file-drawer null studies) and quasi-experimental SES/immigrant confounds, Lehtonen et al. (2018) found essentially zero domain-general bilingual EF advantage.'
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

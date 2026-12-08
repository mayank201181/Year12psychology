/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: 'The 120-Day Streak',
      words: [
        ['HL Extensions (FA2027)', 'Higher Level lenses examining Culture, Motivation and Technology across core approaches'],
        ['Reward Prediction Error', 'mesolimbic dopamine signal comparing actual versus expected reward outcomes'],
        ['WEIRD sampling bias', 'over-reliance on Western, Educated, Industrialized, Rich and Democratic participants'],
        ['Brain Drain hypothesis', 'silent desk smartphone consuming working memory to inhibit checking urges'],
        ['Variance explained (R²)', 'squaring correlation r to measure practical percentage of variance accounted for']
      ],
      qs: [
        {
          q: 'A headline claims a 300,000-teen study with p < 0.001 and r = -0.06 proves smartphones ruin teen mental health. What percentage of variance does r = -0.06 actually explain?',
          o: ['6.0% of variance in teen well-being', '0.36% of variance, leaving 99.64% elsewhere', '36.0% of variance in teen well-being', '96.0% of variance in teen well-being'],
          a: 1,
          e: 'Squaring r = -0.06 gives R² = (-0.06)² = 0.0036, or just 0.36% of variance; at huge N, p < 0.001 does not indicate a large practical effect.'
        },
        {
          q: 'Why is calling dopamine the "pleasure chemical" inaccurate in IB HL Psychology?',
          o: ['Dopamine is secreted only by the adrenal cortex during stress', 'Dopamine blocks working memory whenever a phone sits on a desk', 'Dopamine fires only when an expected reward is completely omitted', 'Dopamine signals Reward Prediction Error and motivational wanting, distinct from opioid liking'],
          a: 3,
          e: 'Schultz et al. (1997) showed dopamine encodes Reward Prediction Error, and Berridge & Robinson (1998) showed it drives incentive salience (wanting), separate from hedonic liking.'
        }
      ]
    },
    culture: {
      title: '7.1 HL Culture: WEIRD, Emic & Etic',
      words: [
        ['Emic approach', 'studying behaviour from inside one culture using local concepts and idioms'],
        ['Imposed etic', 'exporting one culture\'s theory or test unchanged as a false universal'],
        ['Derived etic', 'building valid cross-cultural comparisons after integrating multiple local emic studies'],
        ['Ecological fallacy', 'assuming a national average score describes every individual in that country'],
        ['Bicultural frame-switching', 'dynamic shifting between dual cultural schemas triggered by contextual cues'],
        ['Reference-group effect', 'Likert self-ratings skewed because people compare themselves against local peers']
      ],
      qs: [
        {
          q: 'In a cross-cultural parenting meta-analysis of 500 participants, 420 come from WEIRD nations (12% of world population). What is the WEIRD percentage and over-representation factor?',
          o: ['84% WEIRD and 7.0× over-representation', '80% WEIRD and 8.0× over-representation', '96% WEIRD and 4.0× over-representation', '16% WEIRD and 1.3× over-representation'],
          a: 0,
          e: 'WEIRD share = (420 / 500) × 100 = 84%. Dividing by the 12% global WEIRD population share gives 84 / 12 = 7.0× over-representation.'
        },
        {
          q: 'In Hong et al. (2000), Chinese-American and Hong Kong biculturals primed with Chinese icons (Great Wall, dragon) made more situational attributions on the fish animation. What does this experimental result demonstrate?',
          o: ['Hofstede national scores rigidly fix every individual\'s personality', 'Culture operates as a dynamic, context-sensitive cognitive schema with causal impact', 'Western and Chinese brains show identical mPFC activation for mother traits', 'Emic inquiry can never be combined into a derived etic'],
          a: 1,
          e: 'Randomly priming biculturals with Chinese vs American icons shifted attributions causally, proving bicultural frame-switching rather than static national essentialism.'
        }
      ]
    },
    dopamine: {
      title: '7.2 HL Motivation: Brain & SDT',
      words: [
        ['Incentive salience (wanting)', 'dopamine-driven cue-triggered craving and pursuit, dissociable from hedonic liking'],
        ['SDT basic needs (CAR)', 'Competence, Autonomy as volitional endorsement, and Relatedness supporting intrinsic drive'],
        ['Overjustification effect', 'expected, tangible, controlling rewards crowding out existing intrinsic motivation'],
        ['IOAM vs SOAM', 'individual self-set achievement goals versus socially oriented in-group achievement goals'],
        ['Growth mindset nuance', 'Sisk et al. (2018) found small average gains (r ≈ 0.10), strongest for at-risk learners']
      ],
      qs: [
        {
          q: 'Pupils averaged 40 minutes per week of voluntary reading before cash-per-book vouchers, dropping to 26 minutes once vouchers stopped. What is the percentage decline and SDT mechanism?',
          o: ['14% decline caused by negative dopamine prediction error', '35% decline caused by controlling external rewards thwarting Autonomy (overjustification)', '65% decline caused by excessive Relatedness and SOAM', '26% decline caused by informational Competence feedback'],
          a: 1,
          e: 'Decrease = 40 - 26 = 14 min; (14 / 40) × 100 = 35% drop. Expected, tangible, controlling vouchers crowded out intrinsic enjoyment under SDT.'
        },
        {
          q: 'In Iyengar & Lepper (1999), Asian-American children showed their highest intrinsic motivation and anagram performance when choices were made by a trusted mother or peers. How does SDT interpret this?',
          o: ['Asian-American children completely lack the psychological need for Autonomy', 'Experimenter-assigned tasks always outperform personal choice across all cultures', 'Voluntarily endorsing trusted others\' choices lets Autonomy and Relatedness work together', 'Personal choice destroys Competence in every cultural group'],
          a: 2,
          e: 'Autonomy means volitional endorsement rather than working alone; under SOAM (Yu & Yang, 1994), endorsing a trusted mother\'s choice unites Autonomy with Relatedness.'
        }
      ]
    },
    offload: {
      title: '7.3 HL Tech: Offloading & Multitasking',
      words: [
        ['Cognitive offloading', 'using digital tools to reduce internal memory and processing demand'],
        ['Transactive memory system', 'remembering where digital facts are stored rather than encoding raw facts'],
        ['Brain Drain (Ward, 2017)', 'silent desk smartphone lowering OSpan working memory versus another room'],
        ['Task-switching cost', 'reaction-time penalty when shifting between competing digital rules or streams'],
        ['Bidirectional causality', 'ambiguity over whether heavy multitasking causes distractibility or vice versa']
      ],
      qs: [
        {
          q: 'A participant responds in 500 ms during single-task rule trials and 640 ms during two-stream switching. What is the percentage switching cost, and what limits Ophir et al. (2009)?',
          o: ['14% cost; small lab sample with random allocation', '28% cost; quasi-experimental grouping cannot exclude reverse causality or third variables', '40% cost; failed replication in Camerer et al. (2018)', '22% cost; participants kept silent phones face-down on desks'],
          a: 1,
          e: 'Latency rise = 640 - 500 = 140 ms; (140 / 500) × 100 = 28%. Because HMM vs LMM is a pre-existing trait, reverse causality and third variables (sleep loss, impulsivity) remain possible.'
        },
        {
          q: 'Why does Ward et al. (2017) offer stronger causal evidence than Ophir et al. (2009), and what caution applies to Sparrow et al. (2011)?',
          o: ['Ward used random allocation of phone location; Camerer et al. (2018) found Sparrow Study 1 did not cleanly replicate', 'Ward used a self-report teen survey; Sparrow used fMRI on bilingual students', 'Ward tested only heavy multitaskers; Camerer replicated every digital-cognition task identically', 'Ward relied on cross-sectional screen hours; Sparrow banned phones from classrooms'],
          a: 0,
          e: 'Ward et al. randomly assigned 548 undergrads to desk, pocket, or another room (strong Causality), while Camerer et al. (2018) showed Sparrow\'s Study 1 word-priming did not cleanly replicate.'
        }
      ]
    },
    socialai: {
      title: '7.4 HL Tech: Social Media & AI Ethics',
      words: [
        ['Specification Curve Analysis', 'testing hundreds of thousands of models to curb researcher cherry-picking bias'],
        ['Displacement hypothesis', 'screen time harming well-being by crowding out sleep and in-person contact'],
        ['Passive vs active use', 'non-interactive scrolling triggering envy versus direct messaging sustaining connection'],
        ['Online Disinhibition Effect', 'anonymity, invisibility and asynchronicity fueling benign openness or toxic hostility'],
        ['Algorithmic echo chamber', 'outrage-optimizing recommender feeds amplifying confirmation bias and polarization'],
        ['WEIRD AI training bias', 'Western datasets causing higher error rates and missing emic cultural distress']
      ],
      qs: [
        {
          q: 'In Orben & Przybylski (2019; N = 355,358), digital technology use explained ~0.4% of teen well-being variance (~eating potatoes). How does Verduyn et al. (2015) refine Measurement here?',
          o: ['Total daily screen hours is the most valid single predictor of mental health', 'Splitting harmful passive scrolling (upward social comparison) from supportive active messaging', 'Replacing all quantitative surveys with MRI brain scans', 'Assuming every p < 0.001 correlation reflects massive practical harm'],
          a: 1,
          e: 'Treating screen time as one number has poor construct validity; Verduyn et al. (2015) showed passive scrolling lowers mood via envy while active direct messaging supports connectedness.'
        },
        {
          q: 'Which three affordances drive Suler\'s (2004) Online Disinhibition Effect, and what are its two contrasting outcomes?',
          o: ['Autonomy, Competence and Relatedness producing IOAM or SOAM', 'WEIRD bias, imposed etic and static essentialism producing derived etics', 'Positive RPE, zero RPE and negative RPE producing liking or wanting', 'Dissociative anonymity, invisibility and asynchronicity producing benign or toxic disinhibition'],
          a: 3,
          e: 'Suler (2004) showed anonymity, invisibility (no facial/vocal cues) and asynchronicity lower social restraints, yielding either benign openness (peer support) or toxic hostility (cyberbullying).'
        }
      ]
    },
    synthesis: {
      title: '7.5 HL Synthesis: 3×3×6 & M-E-C-S',
      words: [
        ['HL 3×3×6 Architecture', 'integrating 3 Extensions across 3 Core Approaches via 6 Core Concepts'],
        ['M-E-C-S paragraph cycle', 'Mechanism, named Evidence, Concept Critique and cross-extension Synthesis Link'],
        ['Temporal validity (Change)', 'whether older tech findings still generalize to rapidly evolving 2027 platforms'],
        ['Construct validity (Measurement)', 'avoiding conflating active educational tools with passive social-media scrolling'],
        ['Ethical Responsibility', 'designing humane, autonomy-supportive EdTech and auditing WEIRD AI bias']
      ],
      qs: [
        {
          q: 'A school cites a 2011 desktop Facebook study to ban collaborative classroom tablets in 2027. Which pair of FA2027 Core Concepts best critiques this policy?',
          o: ['Change (weak temporal validity) and Measurement (conflating passive scrolling with active collaboration)', 'Perspective (mPFC overlap) and Causality (random allocation)', 'Bias (ecological fallacy) and Change (opioid liking)', 'Responsibility (3Rs animal welfare) and Measurement (reference-group effect)'],
          a: 0,
          e: '2011 desktop text feeds fail temporal validity (Change) for 2027 collaborative tablets, and equating educational collaboration with passive scrolling violates construct validity (Measurement).'
        },
        {
          q: 'In an HL extended response analyzing a 120-day gamified language app, what makes the M-E-C-S paragraph cycle top-band?',
          o: ['Listing memorized study years without naming any psychological mechanism', 'Dropping buzzwords like "this shows Bias and Responsibility" in the conclusion', 'Linking a precise mechanism and named study to explicit Core Concept critique and a second HL Extension', 'Discussing only mesolimbic dopamine so the essay stays purely biological'],
          a: 2,
          e: 'M-E-C-S combines Mechanism, Evidence, explicit Concept Critique (explaining how validity or ethics shifts), and a Synthesis Link bridging across Culture, Motivation and Technology.'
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

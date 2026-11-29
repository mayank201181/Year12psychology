import type { MarkBand, Paper } from "../../types.ts";

const BANDS_4: MarkBand[] = [
  {
    band: "0",
    marks: [0, 0],
    descriptor: "The response does not reach a standard described by the descriptors below.",
    indicators: ["No relevant psychological knowledge, terminology, or application."],
  },
  {
    band: "1–2",
    marks: [1, 2],
    descriptor: "Limited knowledge with partial accuracy or superficial links to evidence and context.",
    indicators: [
      "Identifies a relevant concept or study without developing the underlying mechanism.",
      "Application to the scenario or named Core Concept remains brief or descriptive.",
    ],
  },
  {
    band: "3–4",
    marks: [3, 4],
    descriptor: "Clear, accurate psychological explanation well supported by evidence and explicit conceptual linkage.",
    indicators: [
      "Accurately deploys FA2027 terminology and relevant empirical evidence.",
      "Explicitly connects mechanisms and Core Concepts to concrete details of the prompt.",
    ],
  },
];

const BANDS_5: MarkBand[] = [
  {
    band: "0",
    marks: [0, 0],
    descriptor: "The response does not reach a standard described by the descriptors below.",
    indicators: ["No relevant psychological knowledge or evaluation."],
  },
  {
    band: "1–2",
    marks: [1, 2],
    descriptor: "Basic descriptive response naming isolated features without sustained evaluation.",
    indicators: [
      "Lists some features of the protocol with incomplete accuracy or missing evidence.",
      "Evaluation under the named Core Concept is absent or generic.",
    ],
  },
  {
    band: "3–4",
    marks: [3, 4],
    descriptor: "Sound explanation with accurate empirical detail and developing critical balance.",
    indicators: [
      "Accurately outlines core mechanisms and cites supporting research.",
      "Identifies at least one practical or methodological limitation.",
    ],
  },
  {
    band: "5",
    marks: [5, 5],
    descriptor: "Thorough, balanced evaluation seamlessly uniting theory, empirical evidence, trade-offs, and Core Concept.",
    indicators: [
      "Covers all required components accurately with precise empirical benchmarks.",
      "Weighs strengths against concrete practical constraints under Responsibility.",
    ],
  },
];

const BANDS_6: MarkBand[] = [
  {
    band: "0",
    marks: [0, 0],
    descriptor: "The response does not reach a standard described by the descriptors below.",
    indicators: ["No relevant psychological knowledge, evidence, or analysis."],
  },
  {
    band: "1–2",
    marks: [1, 2],
    descriptor: "Basic, largely descriptive account with limited engagement with Core Concepts or empirical nuance.",
    indicators: [
      "Mentions one theory or study with minimal explanation or accuracy gaps.",
      "Little or no explicit evaluation across approaches or concepts.",
    ],
  },
  {
    band: "3–4",
    marks: [3, 4],
    descriptor: "Sound explanation deploying relevant empirical studies with developing critical evaluation.",
    indicators: [
      "Explains mechanisms accurately across at least two cited studies.",
      "Begins evaluating explicitly through the named FA2027 Core Concepts.",
    ],
  },
  {
    band: "5–6",
    marks: [5, 6],
    descriptor: "Focused, critically balanced synthesis integrating empirical studies, mechanisms, and FA2027 Core Concepts.",
    indicators: [
      "Synthesizes multi-level mechanisms with precise empirical detail and counter-evidence.",
      "Sustains explicit evaluation grounded in the named Core Concepts to a reasoned conclusion.",
    ],
  },
];

export const morePapers: Paper[] = [
  // ===========================================================================
  // WRITTEN PAPER 3: Acquisition of Behaviour, LTP & Cognitive Load (10 Qs)
  // ===========================================================================
  {
    id: "6-context-learning-cognition-p3",
    title: "Written Paper 3 — Acquisition of Behaviour, LTP & Cognitive Load",
    level: "SL",
    questions: [
      {
        id: "6-context-learning-cognition-p3-q01",
        kind: "written",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "conditioning-social-learning",
        marks: 2,
        question:
          "Distinguish between **extinction** and **spontaneous recovery** in classical conditioning, stating what spontaneous recovery proves about the original learned association.",
        hints: [
          "Describe what happens to the conditioned response (CR) when the CS is presented repeatedly without the UCS.",
          "Explain what happens after a rest pause, and why that disproves permanent erasure.",
        ],
        modelAnswer:
          "Extinction occurs when repeatedly presenting the conditioned stimulus without the unconditioned stimulus progressively weakens and suppresses the conditioned response. Spontaneous recovery is the brief reappearance of that weakened conditioned response when the conditioned stimulus is presented again after a rest interval, demonstrating that extinction builds new inhibitory learning rather than permanently deleting the original CS–UCS trace.",
        markScheme: [
          {
            point:
              "Defines extinction accurately as presenting the CS repeatedly without the UCS to suppress the CR.",
            keywords: ["without the unconditioned stimulus", "suppresses", "weakens"],
          },
          {
            point:
              "Defines spontaneous recovery (brief return of CR after a rest pause) and explains it proves new inhibitory learning rather than permanent erasure.",
            keywords: ["rest interval", "inhibitory learning", "permanently deleting"],
          },
        ],
        commonError:
          "Writing that extinction permanently erases or unlearns the conditioned reflex — spontaneous recovery directly disproves erasure.",
      },
      {
        id: "6-context-learning-cognition-p3-q02",
        kind: "written",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "conditioning-social-learning",
        marks: 2,
        question:
          "Distinguish between **negative reinforcement** and **positive punishment** in Skinner's operant conditioning framework, providing one concrete everyday example for each.",
        hints: [
          "Always separate *effect on behaviour* (reinforcement increases frequency; punishment decreases frequency) from *stimulus operation* (positive adds; negative removes).",
          "Use two unmistakable everyday examples (such as silencing a car alarm vs paying a speeding ticket).",
        ],
        modelAnswer:
          "Negative reinforcement strengthens and increases the frequency of a behaviour by removing an aversive stimulus — for example, buckling a seatbelt to silence a piercing dashboard chime. By contrast, positive punishment decreases the future frequency of a behaviour by adding an unpleasant consequence — for example, receiving a speeding fine after exceeding the road limit.",
        markScheme: [
          {
            point:
              "Defines negative reinforcement (increases behaviour by removing an aversive stimulus) with an accurate concrete example.",
            keywords: ["removing an aversive", "strengthens", "dashboard chime", "seatbelt"],
          },
          {
            point:
              "Defines positive punishment (decreases behaviour by adding an unpleasant stimulus) with an accurate concrete example.",
            keywords: ["adding an unpleasant", "decreases", "speeding fine"],
          },
        ],
        commonError:
          "Treating negative reinforcement as a mild punishment because the word 'negative' sounds bad; in operant conditioning, 'negative' solely means subtracting a stimulus and reinforcement always increases behaviour.",
      },
      {
        id: "6-context-learning-cognition-p3-q03",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Compare",
        guideRef: "conditioning-social-learning",
        marks: 4,
        question:
          "Compare **Variable-Ratio (VR)** and **Fixed-Interval (FI)** schedules of reinforcement with respect to contingency rule, response pattern, resistance to extinction, and one concrete example of each.",
        hints: [
          "Contrast counting *unpredictable actions* (VR) with waiting for a *predictable clock period* (FI).",
          "Name the exact cumulative curve profiles (steep steady rate vs scalloped pause-and-surge) and compare extinction persistence.",
        ],
        modelAnswer:
          "Variable-ratio schedules deliver rewards after an unpredictable number of actions fluctuating around an average, whereas fixed-interval schedules reward the first response occurring after a constant elapsed clock period. Consequently, VR contingencies generate the steepest, steadiest response rates with minimal pausing, while FI contingencies produce a characteristic scalloped curve — minimal responding right after reinforcement followed by an accelerating surge right before the deadline. Because non-reinforced responses already feel routine under VR, it produces the strongest resistance to extinction, whereas FI habits fade much faster once deadlines stop paying off. Everyday examples include slot machines or mobile loot-box apps (VR) contrasted with weekly Friday quizzes driving last-minute Thursday cramming (FI).",
        markScheme: [
          {
            point:
              "Contrasts contingency rules accurately: unpredictable count of responses (VR) vs fixed elapsed clock time (FI).",
            keywords: ["unpredictable number", "constant elapsed", "clock period"],
          },
          {
            point:
              "Contrasts behavioural response patterns: steepest steady rate (VR) vs scalloped pause-and-surge curve (FI).",
            keywords: ["steepest", "scalloped", "accelerating surge"],
          },
          {
            point:
              "Contrasts resistance to extinction: VR yields highest persistence while FI extinguishes markedly faster.",
            keywords: ["strongest resistance to extinction", "fade much faster"],
          },
          {
            point:
              "Provides an accurate real-world example for both VR (e.g. slot machines/loot-box apps) and FI (e.g. weekly Friday quiz).",
            keywords: ["slot machines", "loot-box", "friday quizzes"],
          },
        ],
        markbands: BANDS_4,
        commonError:
          "Confusing interval schedules (clock time) with ratio schedules (response counts), or claiming that fixed schedules resist extinction longer than variable schedules.",
      },
      {
        id: "6-context-learning-cognition-p3-q04",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Apply",
        guideRef: "conditioning-social-learning",
        marks: 4,
        question:
          "**[Paper 1 Section B Vignette]** A six-year-old receiving weekly allergy injections starts crying as soon as she smells rubbing alcohol in the clinic hallway and soon begins crying when smelling alcohol-based hand sanitizer at home. Meanwhile, her pediatric nurse builds calm clinic visits by awarding star stickers first for sitting on the exam chair, then only for rolling up her sleeve, and finally only for staying still during the injection. Apply **classical conditioning** (including the home reaction) and **operant shaping** to explain these behaviours.",
        hints: [
          "Map UCS (painful injection), UCR (crying/fear to pain), NS→CS (clinic rubbing-alcohol scent), and CR (hallway crying) cleanly.",
          "Identify the home hand-sanitizer reaction as stimulus generalization, and connect the nurse's stepwise sticker milestones to Skinnerian shaping.",
        ],
        modelAnswer:
          "In Pavlovian terms, the painful needle poke operates as the unconditioned stimulus (UCS) naturally eliciting distress and crying (UCR). Because the initially neutral rubbing-alcohol smell repeatedly preceded injections (forward pairing), the clinic odour became a conditioned stimulus (CS) capable of triggering anticipatory crying (CR) before treatment begins. Her distress toward household hand sanitizer illustrates stimulus generalization, where an odour closely resembling the original CS evokes the same conditioned fear reflex outside the clinic. Conversely, the nurse applies Skinnerian shaping — systematically offering positive reinforcement (star stickers) for successive approximations closer to calm stillness while progressively raising the criterion until the full target behaviour is mastered.",
        markScheme: [
          {
            point:
              "Correctly maps UCS (painful needle/injection) and UCR (unlearned crying/distress to pain).",
            keywords: ["unconditioned stimulus", "needle", "painful"],
          },
          {
            point:
              "Correctly maps NS→CS (rubbing-alcohol odour) and CR (anticipatory crying in the hallway).",
            keywords: ["conditioned stimulus", "anticipatory crying", "forward pairing"],
          },
          {
            point:
              "Identifies the home hand-sanitizer crying accurately as stimulus generalization.",
            keywords: ["stimulus generalization", "resembling the original"],
          },
          {
            point:
              "Applies operant shaping via positive reinforcement (stickers) of successive approximations toward staying still.",
            keywords: ["successive approximations", "positive reinforcement", "raising the criterion"],
          },
        ],
        markbands: BANDS_4,
        commonError:
          "Labelling crying in the hallway as UCR instead of CR, or calling the nurse's stepwise reinforcement classical conditioning rather than operant shaping.",
      },
      {
        id: "6-context-learning-cognition-p3-q05",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "conditioning-social-learning",
        marks: 4,
        question:
          "Evaluate the contribution of **mirror-neuron research (Rizzolatti et al., 1996; Iacoboni)** to explaining human observational learning, using the FA2027 Core Concepts of **Measurement** and **Perspective**.",
        hints: [
          "Describe Rizzolatti's macaque ventral premotor (F5) discovery and Iacoboni's human fronto-parietal fMRI findings.",
          "Critique Measurement (invasive single-cell macaque recordings vs correlational fMRI voxels averaging millions of neurons) and Perspective (avoiding biological reductionism by integrating Bandura's ARRM cognitive mediation).",
        ],
        modelAnswer:
          "Rizzolatti et al. (1996) discovered neurons in macaque ventral premotor cortex (area F5) that fired both when monkeys grasped food and when watching an experimenter grasp food, while Iacoboni's human fMRI studies identified an analogous fronto-parietal mirror network — suggesting an evolutionarily conserved neural bridge for action simulation. However, from a Measurement standpoint, direct single-cell recordings derive mainly from non-human primates performing basic grasping, whereas human fMRI voxels average metabolic activity across millions of neurons, preventing proof that identical individual cells fire during observation and execution. From a Perspective lens, treating mirror neurons as a complete account of human imitation risks biological reductionism; Bandura's cognitive ARRM processes (attention, retention, reproduction, motivation), self-efficacy, and sociocultural norms remain indispensable to explain why people imitate selective models.",
        markScheme: [
          {
            point:
              "Accurately describes Rizzolatti et al. (1996) macaque ventral premotor (F5) firing during execution and observation.",
            keywords: ["ventral premotor", "f5", "grasped food", "macaque"],
          },
          {
            point:
              "Notes human fronto-parietal mirror network evidence (Iacoboni) as a supportive biological bridge.",
            keywords: ["fronto-parietal", "mirror network", "action simulation"],
          },
          {
            point:
              "Evaluates Measurement limits: cross-species primate extrapolation and fMRI voxels averaging millions of neurons (correlational).",
            keywords: ["millions of neurons", "voxels", "single-cell"],
          },
          {
            point:
              "Evaluates Perspective: warns against biological reductionism and integrates Bandura's cognitive ARRM / sociocultural mediation.",
            keywords: ["biological reductionism", "arrm", "self-efficacy", "sociocultural norms"],
          },
        ],
        markbands: BANDS_4,
        commonError:
          "Claiming fMRI directly imaged individual human mirror neurons, or presenting mirror neurons as a complete standalone substitute for Bandura's Social Cognitive Theory.",
      },
      {
        id: "6-context-learning-cognition-p3-q06",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "neurobiology-memory-cognitive-load",
        marks: 3,
        question:
          "Explain how **slow-wave sleep (SWS)** stabilizes newly encoded declarative memories according to **Diekelmann & Born (2010)**, explicitly linking your answer to the FA2027 Core Concept of **Change**.",
        hints: [
          "Start with the fragility of fresh hippocampal LTP traces right after daytime study.",
          "Explain active systems consolidation (neural replay during SWS transferring traces into durable neocortical semantic networks) as biological neurocognitive Change.",
        ],
        modelAnswer:
          "Freshly encoded declarative memories initially rely on labile hippocampal Long-Term Potentiation traces that remain vulnerable to rapid forgetting and interference. According to Diekelmann & Born's (2010) active systems consolidation model, deep slow-wave sleep (SWS) repeatedly replays those daytime hippocampal firing patterns in synchrony with cortical rhythms, gradually integrating memories into stable neocortical semantic networks. This sleep-dependent reorganization exemplifies biological Change, transforming temporary synaptic boosts into durable long-term schemas — explaining why overnight sleep protects delayed exam recall far better than all-night cramming.",
        markScheme: [
          {
            point:
              "Identifies that newly formed hippocampal LTP traces are initially labile/fragile and vulnerable to interference.",
            keywords: ["labile", "long-term potentiation", "vulnerable"],
          },
          {
            point:
              "Explains Diekelmann & Born's active systems consolidation: SWS replays hippocampal firing to integrate traces into stable neocortical networks.",
            keywords: ["active systems consolidation", "replays", "neocortical"],
          },
          {
            point:
              "Links explicitly to durable biological Change (stabilizing temporary encodings into lasting LTM schemas).",
            keywords: ["biological change", "reorganization", "durable long-term"],
          },
        ],
        commonError:
          "Stating vaguely that 'sleep rests the brain so students feel alert' without specifying hippocampal-to-neocortical replay during slow-wave sleep (active systems consolidation).",
      },
      {
        id: "6-context-learning-cognition-p3-q07",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Apply",
        guideRef: "neurobiology-memory-cognitive-load",
        marks: 4,
        question:
          "**[Paper 1 Section B Vignette]** A history teacher designs a revision deck on post-war treaties: each slide places 190 words of dense prose on the left, an unlabelled timeline on the right, and bouncing animated flags along the border while the teacher reads a different textbook passage aloud. Identify the specific working-memory bottleneck using **Sweller's Cognitive Load Theory**, and recommend **three** evidence-based redesigns grounded in **CLT** and **Paivio's Dual Coding Theory**.",
        hints: [
          "Diagnose severely elevated *extraneous cognitive load* (split-attention + decorative clutter + verbal channel clash) overwhelming Cowan's ~4±1 WM limit.",
          "Give three distinct, concrete slide fixes targeting integrated labels, removing decorative animation, and aligning concise spoken narration with clean visuals.",
        ],
        modelAnswer:
          "Because human working memory holds roughly 4±1 novel chunks, this deck severely inflates extraneous cognitive load through split-attention between separated prose and timeline, distracting animations, and clashing spoken-versus-written verbal streams — starving headroom for germane schema integration. First, the teacher should integrate brief labels directly onto the timeline itself to eliminate split-attention scanning. Second, removing bouncing flags and dense prose walls strips extraneous visual clutter from the visuospatial sketchpad. Third, pairing the streamlined visual timeline with concise, aligned spoken narration harnesses Paivio's Dual Coding Theory across both visual and phonological channels in parallel, freeing working memory for germane comprehension.",
        markScheme: [
          {
            point:
              "Diagnoses elevated extraneous cognitive load overwhelming limited working memory (split-attention/clutter/channel clash) and starving germane schema building.",
            keywords: ["extraneous cognitive load", "split-attention", "germane"],
          },
          {
            point:
              "Redesign 1: Integrate concise labels directly onto the timeline diagram to eliminate spatial split-attention.",
            keywords: ["integrate brief labels", "directly onto", "eliminate split-attention"],
          },
          {
            point:
              "Redesign 2: Strip decorative bouncing animations and walls of printed prose to declutter visual working memory.",
            keywords: ["removing bouncing flags", "visual clutter", "visuospatial sketchpad"],
          },
          {
            point:
              "Redesign 3: Pair the clean diagram with concise aligned spoken narration (Paivio's Dual Coding engaging visuospatial and phonological channels in parallel).",
            keywords: ["aligned spoken narration", "phonological channels", "parallel"],
          },
        ],
        markbands: BANDS_4,
        commonError:
          "Claiming the redesign lowers *intrinsic* cognitive load (the inherent historical complexity of post-war treaties stays unchanged; redesign cuts *extraneous* load to expand *germane* load).",
      },
      {
        id: "6-context-learning-cognition-p3-q08",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "neurobiology-memory-cognitive-load",
        marks: 4,
        question:
          "Explain **Roediger & Karpicke's (2006) testing effect** — including the contrast between 5-minute and 1-week recall — and explain how **spaced repetition (Cepeda et al., 2006)** counters the metacognitive **Bias** fostered by passive rereading.",
        hints: [
          "State the crossover: rereading slightly edges out testing at 5 minutes (~81% vs 75%), yet testing vastly beats rereading at 1 week (~61% vs 40%).",
          "Explain the illusion of fluency (metacognitive Bias) and why spacing introduces productive slight forgetting + repeated retrieval/LTP sleep cycles.",
        ],
        modelAnswer:
          "Roediger & Karpicke (2006) demonstrated that actively retrieving studied passages from memory dramatically slows long-term forgetting compared with passive repeated reading. Although rereaders held a slight advantage on an immediate five-minute test (~81% versus ~75%), retrieval learners far outperformed them after one week (~61% versus ~40%) because effortful reconstruction strengthens durable retrieval routes. Passive rereading feels smooth and familiar during study, fostering a metacognitive Bias known as the illusion of fluency that tricks learners into overpredicting delayed exam performance. Spaced repetition (Cepeda et al., 2006) breaks that illusion by distributing practice across days, allowing slight inter-session forgetting that forces effortful retrieval alongside intervening slow-wave sleep LTP consolidation.",
        markScheme: [
          {
            point:
              "Explains the testing-effect mechanism: effortful retrieval reconstructs traces and builds durable retrieval routes.",
            keywords: ["effortful reconstruction", "retrieval routes", "long-term forgetting"],
          },
          {
            point:
              "States the 5-minute vs 1-week crossover pattern accurately (~81% vs 75% immediately; ~40% vs 61% at one week).",
            keywords: ["81%", "61%", "40%"],
          },
          {
            point:
              "Identifies the metacognitive Bias of rereading: smooth familiarity creates an illusion of fluency/competence.",
            keywords: ["illusion of fluency", "overpredicting", "familiar"],
          },
          {
            point:
              "Explains spaced repetition (Cepeda et al.): distributing study permits slight forgetting, forcing effortful retrieval and sleep-mediated LTP consolidation.",
            keywords: ["slight inter-session forgetting", "distributing practice", "sleep ltp consolidation"],
          },
        ],
        markbands: BANDS_4,
        commonError:
          "Describing the testing effect as simply 'taking tests helps you memorize' while omitting the 5-minute versus 1-week crossover and the metacognitive illusion of fluency.",
      },
      {
        id: "6-context-learning-cognition-p3-q09",
        kind: "written",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Discuss",
        guideRef: "conditioning-social-learning",
        marks: 6,
        question:
          "**[HL Extension — Motivation & Multi-Perspective Synthesis]** Discuss how **Bandura's Social Cognitive Theory (1961, 1963)** and **Deci & Ryan's Self-Determination Theory (Lepper et al., 1973)** expose key limits of purely Skinnerian operant conditioning in creating lasting behavioural **Change**, referring to **Perspective**.",
        hints: [
          "Acknowledge where Skinnerian operant conditioning succeeds (clear external reinforcement/shaping/schedules).",
          "Use Bandura (1961, 1963: observational imitation without direct rewards, vicarious reinforcement, ARRM, self-efficacy) to add Sociocultural–Cognitive depth.",
          "Use Deci & Ryan / Lepper et al. (1973) overjustification effect (expected tangible rewards undermining autonomy and intrinsic motivation) to evaluate long-term Change through a balanced Perspective.",
        ],
        modelAnswer:
          "Skinner's (1938) operant framework powerfully maps how direct consequences, shaping, and partial schedules like variable-ratio contingencies generate predictable short-term behavioural Change. However, adopting a multi-approach Perspective reveals two major blind spots when relying exclusively on external reinforcement.\n\nFirst, from a Sociocultural–Cognitive lens, Bandura, Ross & Ross (1961) demonstrated in the Bobo doll study that children acquire novel complex behaviours purely by observing adult models without receiving direct personal reinforcement, while Bandura et al. (1963) showed vicarious reinforcement adjusts imitation via observed model consequences. Bandura's ARRM mediational steps (attention, retention, reproduction, motivation) and self-efficacy prove internal cognition filters environmental stimuli rather than responding mechanically.\n\nSecond, from an HL Motivation lens, Deci & Ryan's Self-Determination Theory warns that contingent tangible rewards can backfire once removed: Lepper et al. (1973) demonstrated the overjustification effect, where expected extrinsic prizes for already enjoyable drawing lowered children's later voluntary engagement by undermining perceived autonomy. Therefore, durable behavioural Change requires integrating Skinnerian scaffolding with autonomy-supportive feedback, positive social models, and self-efficacy — underscoring why Perspective guards against behaviourist reductionism.",
        markScheme: [
          {
            point:
              "Acknowledges genuine strengths of Skinnerian operant conditioning (shaping, reinforcement schedules driving observable Change).",
            keywords: ["shaping", "variable-ratio", "direct consequences"],
          },
          {
            point:
              "Applies Bandura (1961, 1963) Bobo doll and vicarious reinforcement showing acquisition without direct personal reward.",
            keywords: ["bobo doll", "vicarious reinforcement", "direct personal reinforcement"],
          },
          {
            point:
              "Integrates Bandura's internal cognitive mediators (ARRM and self-efficacy) challenging strict stimulus–response behaviourism.",
            keywords: ["arrm", "self-efficacy", "internal cognition"],
          },
          {
            point:
              "Applies Self-Determination Theory and Lepper et al.'s (1973) overjustification effect reducing post-reward voluntary engagement.",
            keywords: ["overjustification effect", "voluntary engagement", "autonomy"],
          },
          {
            point:
              "Evaluates implications for lasting behavioural Change once extrinsic contingencies end.",
            keywords: ["once removed", "durable behavioural change", "scaffolding"],
          },
          {
            point:
              "Synthesizes explicitly through the Core Concept of Perspective against behaviourist reductionism.",
            keywords: ["multi-approach perspective", "behaviourist reductionism", "autonomy-supportive"],
          },
        ],
        markbands: BANDS_6,
        commonError:
          "Dismissing Skinnerian operant conditioning as completely disproven rather than evaluating both its genuine strengths and the specific cognitive/motivational limits revealed by Bandura and SDT.",
      },
      {
        id: "6-context-learning-cognition-p3-q10",
        kind: "written",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Evaluate",
        guideRef: "neurobiology-memory-cognitive-load",
        marks: 6,
        question:
          "**[HL Synthesis — Technology, Measurement & Responsibility]** Evaluate how **cognitive offloading (Sparrow et al., 2011)** and **smartphone proximity ('brain drain'; Ward et al., 2017)** affect student working memory and long-term encoding, incorporating **Measurement** (including **Cohen's d** vs p-values) and **Responsibility**.",
        hints: [
          "Explain Sparrow et al. (2011) transactive memory ('where' over 'what' bypassing effortful retrieval-practice LTP).",
          "Explain Ward et al. (2017) silent smartphone presence draining finite working memory via extraneous inhibitory effort.",
          "Evaluate Measurement (statistical significance p < 0.05 in huge samples vs practical Cohen's d effect size, plus lab vs authentic classroom limits) and digital Responsibility.",
        ],
        modelAnswer:
          "Digital tools reshape both immediate attention and durable memory consolidation across adolescent study environments. Sparrow et al. (2011) demonstrated the 'Google Effect': when students expect facts to remain saved digitally, cognitive offloading shifts encoding into external transactive memory — prioritizing *where* to retrieve files rather than effortfully encoding content itself, which bypasses retrieval-practice LTP and weakens independent LTM schema growth. Complementing this, Ward et al. (2017) showed that merely keeping a silent smartphone visible on the desk impaired working-memory span compared with placing it in another room; continuously inhibiting the urge to check a personally salient device imposes extraneous cognitive load within Cowan's narrow 4±1 chunk limit.\n\nFrom a Measurement perspective, however, evaluating educational technology claims requires checking effect sizes (Cohen's d = (M₁ − M₂) / SD_pooled) alongside p-values: large-sample app trials can reach p < 0.05 with trivial practical gains (d < 0.15), whereas small controlled lab tasks like Ward's may overestimate everyday effects when students use digital tools intentionally for spaced retrieval (e.g. Anki). Finally, under ethical Responsibility, schools and learners should pair phone-free study windows with intentional closed-book retrieval practices rather than banning technology indiscriminately or assuming constant device access is cognitively cost-free.",
        markScheme: [
          {
            point:
              "Explains Sparrow et al. (2011) cognitive offloading into digital transactive memory (recalling file locations over factual content).",
            keywords: ["google effect", "transactive memory", "file", "where"],
          },
          {
            point:
              "Links reduced factual encoding to missed retrieval-practice LTP / weaker LTM schema building.",
            keywords: ["retrieval-practice ltp", "schema growth", "effortfully encoding"],
          },
          {
            point:
              "Explains Ward et al. (2017) silent smartphone proximity imposing extraneous WM load via continuous inhibitory effort.",
            keywords: ["silent smartphone", "extraneous cognitive load", "inhibiting the urge"],
          },
          {
            point:
              "Evaluates Measurement using Cohen's d vs p-values (distinguishing statistical significance from practical magnitude).",
            keywords: ["sd_pooled", "p < 0.05", "practical gains", "effect sizes"],
          },
          {
            point:
              "Provides balanced nuance contrasting digital distraction with beneficial evidence-based tools (e.g. spaced-retrieval apps like Anki) and lab-to-classroom limits.",
            keywords: ["anki", "overestimate", "spaced retrieval"],
          },
          {
            point:
              "Concludes with concrete Responsibility recommendations (phone-free study zones paired with closed-book retrieval).",
            keywords: ["phone-free study", "closed-book retrieval", "ethical responsibility"],
          },
        ],
        markbands: BANDS_6,
        commonError:
          "Treating all technology as purely harmful without distinguishing passive offloading/distraction from active spaced-retrieval tools, or omitting how Cohen's d qualifies p-value claims.",
      },
    ],
  },

  // ===========================================================================
  // WRITTEN PAPER 4: Eyewitness Reliability, Executive Function & Contexts (10 Qs)
  // ===========================================================================
  {
    id: "6-context-learning-cognition-p4",
    title: "Written Paper 4 — Eyewitness Reliability, Executive Function & Contexts",
    level: "SL",
    questions: [
      {
        id: "6-context-learning-cognition-p4-q01",
        kind: "written",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Outline",
        guideRef: "eyewitness-memory-reliability",
        marks: 2,
        question:
          "Outline **Bartlett's (1932)** concept of **reconstructive memory** and explain why a memory system designed to update schemas adaptively becomes vulnerable in legal eyewitness contexts.",
        hints: [
          "Contrast verbatim video-recording playback with active schema-guided reconstruction.",
          "Explain why integrating post-event information helps daily learning yet lets leading police phrasing contaminate forensic testimony.",
        ],
        modelAnswer:
          "Bartlett (1932) proposed that remembering is an active reconstructive process guided by cultural schemas rather than literal video playback, meaning gaps are routinely filled using prior expectations. Although updating schemas with fresh post-event facts adaptively refines everyday world models, that same malleability becomes a courtroom hazard when leading police questions inject inaccurate details into a fragile episodic trace.",
        markScheme: [
          {
            point:
              "Outlines Bartlett's reconstructive memory as active schema-guided recall (filling gaps with cultural expectations rather than literal playback).",
            keywords: ["cultural schemas", "video playback", "prior expectations"],
          },
          {
            point:
              "Contrasts everyday adaptive schema updating with courtroom vulnerability when leading questions inject false post-event details.",
            keywords: ["everyday world models", "leading police questions", "fragile episodic trace"],
          },
        ],
        commonError:
          "Describing reconstructive memory purely as a flaw or bug without recognizing why schema updating is adaptive outside forensic settings.",
      },
      {
        id: "6-context-learning-cognition-p4-q02",
        kind: "written",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "problem-solving-environmental-cognition",
        marks: 2,
        question:
          "Distinguish between an **algorithm** and a **heuristic** as problem-solving strategies, highlighting one accuracy-versus-working-memory trade-off between them.",
        hints: [
          "Define algorithm (guaranteed step-by-step formal procedure) vs heuristic (fast mental rule of thumb such as means–ends analysis).",
          "State the exact trade-off: guaranteed certainty at high WM/time cost versus speed and low WM cost with fallibility.",
        ],
        modelAnswer:
          "An algorithm is a formal, exhaustive step-by-step procedure — such as long division or testing every possible PIN — guaranteed to reach the correct answer if executed properly, whereas a heuristic is a fast mental shortcut like means–ends analysis or working backward. Consequently, algorithms deliver high accuracy at steep working-memory and time cost, while heuristics operate efficiently within narrow working-memory limits but remain fallible.",
        markScheme: [
          {
            point:
              "Defines algorithm (formal step-by-step guaranteed procedure) and heuristic (fast rule-of-thumb shortcut) accurately.",
            keywords: ["step-by-step", "guaranteed", "shortcut", "means-ends"],
          },
          {
            point:
              "Explicitly states the accuracy-vs-working-memory trade-off (certainty/high WM cost vs speed/low WM cost/fallibility).",
            keywords: ["high accuracy", "working-memory", "fallible"],
          },
        ],
        commonError:
          "Claiming heuristics are 'wrong guesses' rather than adaptive, low-load shortcuts that usually succeed under limited working memory and time pressure.",
      },
      {
        id: "6-context-learning-cognition-p4-q03",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Compare",
        guideRef: "eyewitness-memory-reliability",
        marks: 4,
        question:
          "Compare **Loftus & Palmer's (1974)** laboratory experiments (Experiments 1 and 2) with **Yuille & Cutshall's (1986)** Canadian gun-shop field study using the FA2027 Core Concepts of **Causality** and **Measurement**.",
        hints: [
          "Cite key empirical details for both: Loftus & Palmer Exp 1 (40.8 vs 31.8 mph) & Exp 2 (32% vs 14% vs 12% broken glass) vs Yuille & Cutshall (13 real shooting witnesses, 4–5 months later, ~79–84% accuracy despite misleading questions).",
          "Contrast Causality (random IV verb assignment establishing high internal validity vs uncontrolled naturalistic crime scene) and Measurement (low-stakes film ecological validity limits vs real-world salience).",
        ],
        modelAnswer:
          "Both studies investigated whether misleading post-event questions distort eyewitness memory, yet their methods and findings diverged sharply. Loftus & Palmer (1974) randomly assigned university students watching brief accident clips to varied verb conditions, shifting mean speed estimates from 31.8 mph ('contacted') to 40.8 mph ('smashed') in Experiment 1 and causing 32% of 'smashed' witnesses (versus 12% controls) to falsely report broken glass one week later in Experiment 2. By contrast, Yuille & Cutshall (1986) interviewed 13 actual witnesses 4–5 months after a fatal Canadian gun-shop robbery and observed ~79–84% accuracy despite inserting two misleading questions.\n\nRegarding Causality, Loftus & Palmer's tight laboratory control and random verb manipulation offered high internal validity to isolate post-event wording as a causal factor, whereas Yuille & Cutshall's naturalistic design lacked control over viewing angle, post-event co-witness talk, or baseline stress. Regarding Measurement, however, Yuille & Cutshall exposed the low ecological validity of passive low-stakes student clips, demonstrating that personally salient real-life events can sometimes resist laboratory-style misinformation.",
        markScheme: [
          {
            point:
              "Accurately reports Loftus & Palmer (1974) Exp 1 (40.8 vs 31.8 mph) AND Exp 2 (32% vs 12% broken glass) findings.",
            keywords: ["40.8", "31.8", "32%", "broken glass"],
          },
          {
            point:
              "Accurately reports Yuille & Cutshall (1986) field study (13 real shooting witnesses, 4–5 months later, ~79–84% accuracy despite misleading questions).",
            keywords: ["13", "79", "84%", "4-5 months"],
          },
          {
            point:
              "Compares Causality: Loftus's high internal validity via random IV verb control vs Yuille & Cutshall's uncontrolled naturalistic confounds.",
            keywords: ["high internal validity", "randomly assigned", "naturalistic"],
          },
          {
            point:
              "Compares Measurement: Yuille & Cutshall's high ecological validity challenging low-stakes student video clips.",
            keywords: ["ecological validity", "low-stakes", "personally salient"],
          },
        ],
        markbands: BANDS_4,
        commonError:
          "Dropping a one-line 'Loftus lacked ecological validity' without citing Experiment 2's broken-glass data or contrasting it directly against Yuille & Cutshall's specific 79–84% field accuracy.",
      },
      {
        id: "6-context-learning-cognition-p4-q04",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "eyewitness-memory-reliability",
        marks: 4,
        question:
          "Explain the **own-race bias (cross-race effect)** in eyewitness identification, incorporating **Meissner & Brigham's (2001)** meta-analytic findings and both **perceptual expertise** and **social categorization** mechanisms.",
        hints: [
          "Cite Meissner & Brigham's (2001) exact ratios across 39 studies (~5,000 participants): 1.40× own-race recognition vs 1.56× other-race false alarms.",
          "Explain perceptual expertise (contact-driven facial feature discrimination) AND social categorization (individuating in-group faces vs broad category-level encoding of out-group faces).",
        ],
        modelAnswer:
          "Own-race bias (the cross-race effect) refers to the robust pattern whereby witnesses recognize faces from their own racial group more accurately than faces from other racial groups. In a landmark meta-analysis of 39 studies (~5,000 participants), Meissner & Brigham (2001) found witnesses were 1.40× more likely to accurately recognize own-race faces and 1.56× more likely to make false-alarm misidentifications of other-race suspects — creating serious wrongful-conviction risks under Responsibility.\n\nTwo complementary mechanisms drive this sociocultural–cognitive Bias. First, differential perceptual expertise arises from everyday social contact: routinely interacting with own-race peers tunes visual processing to fine diagnostic facial variations, whereas limited cross-group contact leaves out-group discrimination coarser. Second, social categorization prompts witnesses to process in-group members individually by unique facial traits while encoding out-group faces quickly through broad racial-category features.",
        markScheme: [
          {
            point:
              "Defines own-race bias accurately as superior own-race facial recognition paired with elevated cross-race misidentification.",
            keywords: ["own racial group", "more accurately", "cross-race"],
          },
          {
            point:
              "Cites Meissner & Brigham's (2001) 39-study meta-analysis with accurate 1.40× hit and 1.56× false-alarm ratios.",
            keywords: ["39 studies", "1.40", "1.56", "false-alarm"],
          },
          {
            point:
              "Explains differential perceptual expertise driven by routine everyday visual contact with diagnostic facial variations.",
            keywords: ["everyday social contact", "diagnostic facial", "coarser"],
          },
          {
            point:
              "Explains social categorization: individuating in-group faces vs broad category-level processing of out-group faces.",
            keywords: ["in-group", "individually", "out-group", "category"],
          },
        ],
        markbands: BANDS_4,
        commonError:
          "Explaining own-race bias solely as explicit racial prejudice or biological genetics rather than combining contact-driven perceptual expertise with social-cognitive categorization.",
      },
      {
        id: "6-context-learning-cognition-p4-q05",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "eyewitness-memory-reliability",
        marks: 5,
        question:
          "Evaluate the forensic utility of **Fisher & Geiselman's (1992) Cognitive Interview**, outlining its four memory-grounded pillars and weighing the empirical strengths and practical limitations reported by **Köhnken et al. (1999)** under **Responsibility**.",
        hints: [
          "Briefly explain all four pillars (C-R-R-C: mental reinstatement of context, report everything, recall in reverse/varied order, change perspective) grounded in Tulving's encoding specificity.",
          "Cite Köhnken et al.'s (1999) 55-study meta-analysis (~35–41% more accurate details) AND weigh practical trade-offs (small rise in minor inaccuracies, officer time/training costs, caution on 'change perspective').",
        ],
        modelAnswer:
          "Grounded in Tulving's encoding specificity and associative network theory, Fisher & Geiselman's (1992) Cognitive Interview replaces rapid, leading police questioning with four structured retrieval pillars: (1) mental reinstatement of physical and emotional encoding context; (2) reporting everything without self-censoring so fragments cue richer details; (3) recalling in reverse or varied temporal order to disrupt forward schema script-filling; and (4) changing perspective to another observer's vantage point to unlock alternate retrieval routes.\n\nEmpirically, Köhnken et al.'s (1999) meta-analysis of 55 studies confirmed major forensic strength: the protocol elicits roughly 35–41% more correct details than standard police interviews while avoiding suggestive phrasing. However, practical Measurement and policing constraints temper its universal use: lowering witness censoring slightly elevates minor inaccurate details, 'change perspective' must be applied sparingly to prevent speculative guessing, and full administration demands lengthy interviews and specialist officer training. Balancing substantial accuracy gains against these safeguards — alongside double-blind sequential lineups — exemplifies applied psychological Responsibility.",
        markScheme: [
          {
            point:
              "Accurately outlines mental reinstatement of context (grounded in Tulving's encoding specificity) and reporting everything.",
            keywords: ["encoding specificity", "reinstatement", "self-censoring"],
          },
          {
            point:
              "Accurately outlines reverse/varied temporal order (disrupting schema scripts) and changing perspective.",
            keywords: ["reverse", "script-filling", "vantage point"],
          },
          {
            point:
              "Cites Köhnken et al.'s (1999) 55-study meta-analysis confirming ~35–41% more correct details.",
            keywords: ["55 studies", "35", "41%", "correct details"],
          },
          {
            point:
              "Identifies accuracy trade-offs: modest rise in minor inaccurate details and speculative-guessing risk from changing perspective.",
            keywords: ["minor inaccurate", "speculative guessing", "sparingly"],
          },
          {
            point:
              "Evaluates real-world policing costs (time/training) and anchors CI + double-blind lineups in legal Responsibility.",
            keywords: ["specialist officer training", "lengthy interviews", "double-blind"],
          },
        ],
        markbands: BANDS_5,
        commonError:
          "Listing the four CI pillar names without explaining how each works cognitively, or claiming the Cognitive Interview eliminates 100% of witness errors.",
      },
      {
        id: "6-context-learning-cognition-p4-q06",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Apply",
        guideRef: "problem-solving-environmental-cognition",
        marks: 4,
        question:
          "**[Paper 1 Section B Vignette]** During a school engineering challenge, Maya mechanically applies a six-step truss formula practiced on earlier tasks to a simple bridge joint solvable in one step, while her teammate Leo spends fifteen minutes hunting for a counterweight while overlooking a heavy iron padlock resting beside him. After taking a twenty-minute lunch walk, Leo suddenly realizes the padlock works as a counterweight. Apply **three** cognitive problem-solving concepts (with supporting research where appropriate) to explain Maya and Leo's experiences.",
        hints: [
          "Map Maya's rigid repetition of the six-step formula to Luchins's (1942) mental set / Einstellung.",
          "Map Leo overlooking the padlock's alternate affordance to Duncker's (1945) / Adamson's (1952) functional fixedness.",
          "Map Leo's lunch-walk breakthrough to incubation fading fixated cues and Gestalt insight (representational restructuring).",
        ],
        modelAnswer:
          "Maya displays mental set (Einstellung), where repeated practice with a complex procedure creates rigid cognitive inertia that blinds her to a trivial one-step shortcut — directly mirroring Luchins's (1942) Water-Jar study, in which over 80% of trained solvers persisted with the lengthy B − A − 2C formula instead of the simple A − C solution. Meanwhile, Leo suffers from functional fixedness: viewing the padlock exclusively through its customary 'security lock' schema prevented seeing its physical weight affordance, paralleling Duncker's (1945) and Adamson's (1952) candle-and-tack-box findings (41% solved with a filled box vs 86% with an empty box). Finally, Leo's lunch break enabled incubation — letting fixated object assumptions fade away — triggering sudden Gestalt insight (representational restructuring) upon returning.",
        markScheme: [
          {
            point:
              "Applies mental set (Einstellung) accurately to Maya repeating the six-step formula instead of spotting the shortcut.",
            keywords: ["einstellung", "mental set", "cognitive inertia"],
          },
          {
            point:
              "Supports Maya's barrier with Luchins's (1942) Water-Jar study (B − A − 2C vs A − C; >80% persistence).",
            keywords: ["luchins", "water-jar", "80%"],
          },
          {
            point:
              "Applies functional fixedness to Leo overlooking the padlock's weight affordance, supported by Duncker (1945) / Adamson (1952).",
            keywords: ["functional fixedness", "duncker", "41%", "86%"],
          },
          {
            point:
              "Applies incubation (fading fixated assumptions during the break) and Gestalt insight (representational restructuring) to Leo's breakthrough.",
            keywords: ["incubation", "gestalt insight", "representational restructuring"],
          },
        ],
        markbands: BANDS_4,
        commonError:
          "Swapping Duncker and Luchins — remember functional fixedness concerns a physical *object's* customary use (Leo's padlock), whereas mental set/Einstellung concerns a memorized *strategy/formula* (Maya's truss equation).",
      },
      {
        id: "6-context-learning-cognition-p4-q07",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "problem-solving-environmental-cognition",
        marks: 4,
        question:
          "Explain the relationship between **socioeconomic status (SES)** and children's prefrontal executive function (**Farah et al., 2006; Noble et al., 2015**), detailing modifiable environmental mediators and explaining why early-enrichment trials counter biological determinism under **Causality** and **Change**.",
        hints: [
          "Describe Farah et al. (2006) & Noble et al. (2015) findings (steepest SES disparities in language and prefrontal/hippocampal executive systems).",
          "Detail modifiable biological/environmental mediators (chronic HPA-axis cortisol, iron/iodine nutrition per Grantham-McGregor, crowded noise, reduced cognitive scaffolding).",
          "Highlight Causality limits (correlational/quasi-experimental SES data) and Change evidence (Abecedarian Project & unconditional income-support trials).",
        ],
        modelAnswer:
          "Neurodevelopmental studies by Farah et al. (2006) and Noble et al. (2015) found that socioeconomic disparities are steepest in language and prefrontal executive-function networks, including reduced prefrontal and hippocampal cortical surface area among severely under-resourced children. Crucially, environmental pathways mediate this pattern: prolonged economic adversity drives chronic HPA-axis cortisol elevation that dampens prefrontal synaptic plasticity, compounded by iron and iodine micronutrient deficits (Grantham-McGregor), crowded noisy housing, and scarce cognitive scaffolding.\n\nFrom a Causality lens, SES neuroimaging studies are correlational and quasi-experimental because poverty cannot be randomly assigned, making genetic or biological determinism scientifically invalid. Demonstrating neurocognitive Change, randomized enrichment interventions like the Abecedarian Project and unconditional income-support trials produce measurable executive-function gains — proving poverty is a modifiable environmental risk cluster demanding policy Responsibility.",
        markScheme: [
          {
            point:
              "Accurately reports Farah et al. (2006) / Noble et al. (2015): steepest SES gaps in language and prefrontal/hippocampal executive systems.",
            keywords: ["language", "surface area", "hippocampal", "under-resourced"],
          },
          {
            point:
              "Explains modifiable biological/environmental mediators (chronic HPA-axis cortisol impairing PFC plasticity, iron/iodine nutrition, noise/scaffolding).",
            keywords: ["hpa-axis cortisol", "synaptic plasticity", "iron", "scaffolding"],
          },
          {
            point:
              "Evaluates Causality: SES studies are correlational/quasi-experimental, refuting fixed genetic/biological determinism.",
            keywords: ["correlational", "quasi-experimental", "determinism"],
          },
          {
            point:
              "Cites intervention evidence for neurocognitive Change (Abecedarian Project and/or unconditional income-support trials).",
            keywords: ["abecedarian", "income-support", "modifiable environmental"],
          },
        ],
        markbands: BANDS_4,
        commonError:
          "Treating Noble et al.'s (2015) cortical surface-area correlation as evidence of permanent genetic deficits rather than modifiable stress- and resource-mediated plasticity.",
      },
      {
        id: "6-context-learning-cognition-p4-q08",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Apply",
        guideRef: "eyewitness-memory-reliability",
        marks: 4,
        question:
          "**[Paper 1 Section B Quantitative & Methodological Prompt]** In a classroom simulation of **Loftus, Loftus & Messo (1987)**, **36%** of witnesses shown slides of a suspect holding a notebook correctly identified the suspect from a lineup, compared with **12%** shown slides of the same suspect holding a knife. Calculate both the **percentage-point drop** and the **relative accuracy ratio** (notebook rate ÷ knife rate), explain the cognitive mechanism behind this decline, and state one **Measurement** limitation of generalizing slide simulations to real armed robberies.",
        hints: [
          "Check both calculations carefully: 36% − 12% = 24 percentage points; 36% ÷ 12% = 3.0×.",
          "Anchor the cognitive mechanism in weapon focus and Easterbrook's cue-utilization hypothesis (attentional narrowing away from facial features).",
          "Evaluate ecological/construct Measurement limits of viewing calm laboratory slides compared to genuine life-threatening crime.",
        ],
        modelAnswer:
          "Lineup accuracy dropped by 24 percentage points (36% − 12%), meaning notebook witnesses achieved a 3.0× higher identification rate (36% ÷ 12%) than knife witnesses. This replicates the weapon focus effect: guided by Easterbrook's cue-utilization hypothesis, perceiving an unexpected threatening weapon narrows attentional bandwidth and draws prolonged visual fixations onto the knife at the expense of encoding peripheral facial features. However, from a Measurement standpoint, watching static laboratory slide sequences in a safe room lacks ecological validity compared with genuine armed robberies, where genuine physiological terror, dynamic movement, and longer or briefer exposure windows can further alter stress and attentional narrowing.",
        markScheme: [
          {
            point: "Correctly calculates the 24 percentage-point accuracy drop (36% − 12%).",
            keywords: ["24 percentage points", "24"],
          },
          {
            point: "Correctly calculates the 3.0× relative accuracy ratio (36% ÷ 12%).",
            keywords: ["3.0", "3 times", "triple"],
          },
          {
            point:
              "Explains the weapon focus cognitive mechanism via Easterbrook's cue-utilization attentional narrowing onto threat cues over facial features.",
            keywords: ["easterbrook", "attentional bandwidth", "fixations", "peripheral facial"],
          },
          {
            point:
              "States a concrete Measurement limitation of slide simulations (low ecological validity vs authentic threat arousal and dynamic real-world scenes).",
            keywords: ["ecological validity", "static", "safe room", "dynamic"],
          },
        ],
        markbands: BANDS_4,
        commonError:
          "Reporting only the percentage-point drop (24) while omitting the relative ratio (3.0×), or failing to tie weapon focus explicitly to Easterbrook's attentional-narrowing mechanism.",
      },
      {
        id: "6-context-learning-cognition-p4-q09",
        kind: "written",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Evaluate",
        guideRef: "problem-solving-environmental-cognition",
        marks: 6,
        question:
          "**[HL Replication & Meta-Analysis Audit]** Evaluate the scientific controversy surrounding the **bilingual executive-function advantage** (**Bialystok et al., 2004, 2009** versus **Paap & Greenberg, 2013** and **Lehtonen et al., 2018**), structuring your evaluation explicitly around **Bias**, **Causality**, and **Measurement**.",
        hints: [
          "Present Bialystok's initial theoretical rationale (continuously inhibiting a non-target language and switching trains domain-general EF).",
          "Structure critical evaluation cleanly into three pillars: Measurement (Paap & Greenberg's failed replications & low cross-task convergent validity / task impurity), Bias (Lehtonen et al.'s 152-study meta-analysis exposing publication bias / file-drawer effect reducing Hedges' g to ~0), and Causality (quasi-experimental SES and immigrant-status confounds).",
          "Reach a balanced conclusion distinguishing null domain-general EF claims from the clear linguistic and cultural benefits of bilingualism.",
        ],
        modelAnswer:
          "Bialystok et al. (2004, 2009) influentially proposed that continuously inhibiting a non-target language while switching between linguistic systems trains domain-general prefrontal inhibitory control and cognitive flexibility. However, rigorous replication audits across three FA2027 Core Concepts have largely overturned claims of a robust universal executive advantage.\n\nFirst, under Measurement, Paap & Greenberg (2013) failed to replicate bilingual advantages across multiple executive paradigms (Simon, Flanker, colour–shape switching) and uncovered strikingly low inter-task correlations, exposing severe task impurity and weak convergent construct validity. Second, under Causality, bilingualism cannot be randomly assigned in real life; naturally occurring bilingual and monolingual cohorts frequently differ in socioeconomic status (SES), parental education, and healthy-immigrant selection factors that act as powerful third-variable confounds. Third, under Bias, Lehtonen et al.'s (2018) landmark meta-analysis of 152 studies revealed pronounced publication bias — journals preferentially accepting small significant positive findings while null replications remained hidden in researchers' file drawers — and once publication bias and confounds were corrected, the domain-general advantage shrank essentially to zero (Hedges' g ≈ 0).\n\nIn conclusion, while speaking multiple languages carries immense communicative, academic, and cultural value, scientific self-correction shows little credible evidence that it causally upgrades domain-general executive function.",
        markScheme: [
          {
            point:
              "Explains Bialystok et al.'s (2004, 2009) rationale: continuous non-target language inhibition and switching training domain-general EF.",
            keywords: ["non-target language", "switching", "domain-general"],
          },
          {
            point:
              "Evaluates Measurement via Paap & Greenberg (2013): multi-task replication failures, task impurity, and weak convergent validity.",
            keywords: ["task impurity", "convergent", "inter-task correlations"],
          },
          {
            point:
              "Evaluates Causality: quasi-experimental inability to randomly assign bilingualism creates SES and immigrant-selection confounds.",
            keywords: ["randomly assigned", "socioeconomic status", "immigrant", "third-variable"],
          },
          {
            point:
              "Evaluates Bias via Lehtonen et al.'s (2018) 152-study meta-analysis exposing publication bias / file-drawer effect.",
            keywords: ["152 studies", "publication bias", "file drawers"],
          },
          {
            point:
              "States the bias-corrected meta-analytic outcome accurately: domain-general advantage drops essentially to zero (Hedges' g ≈ 0).",
            keywords: ["essentially to zero", "hedges", "shrank"],
          },
          {
            point:
              "Reaches a nuanced synthesis affirming scientific self-correction without misclaiming bilingualism harms cognition.",
            keywords: ["scientific self-correction", "communicative", "cultural value"],
          },
        ],
        markbands: BANDS_6,
        commonError:
          "Misinterpreting Lehtonen et al.'s (2018) null finding (g ≈ 0) as evidence that bilingualism *harms* executive function, or mentioning publication bias without linking to SES confounds and task impurity.",
      },
      {
        id: "6-context-learning-cognition-p4-q10",
        kind: "written",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Discuss",
        guideRef: "problem-solving-environmental-cognition",
        marks: 6,
        question:
          "**[HL Synthesis — Sociocultural & Cognitive Interaction]** Discuss how **stereotype threat (Steele & Aronson, 1995; Schmader & Johns, 2003)** and **socioeconomic environments (Farah et al., 2006; Noble et al., 2015)** interact with **prefrontal executive function and working memory**, evaluating practical **Responsibility** for educators and assessment designers.",
        hints: [
          "Connect Sociocultural identity/threat (Steele & Aronson diagnostic framing) directly to Cognitive working-memory depletion (Schmader & Johns anxious self-monitoring).",
          "Connect chronic socioeconomic adversity (Farah/Noble cortisol stress, noise, nutrition) to Biological prefrontal executive maturation (Miyake's triad).",
          "Evaluate Measurement caveats (smaller, context-sensitive real-world stereotype-threat effects; correlational SES limits) and propose concrete Responsibility reforms (non-threatening exam framing, cutting extraneous load, nutrition/early-enrichment support).",
        ],
        modelAnswer:
          "Higher-order reasoning depends on finite prefrontal executive resources — Miyake et al.'s (2000) inhibitory control, set-shifting, and working-memory updating — which remain highly sensitive to sociocultural environments rather than operating in a biological vacuum.\n\nAcutely during testing, Steele & Aronson (1995) showed that framing identical demanding verbal items as diagnostic of intellectual ability depressed performance among stereotyped students, and Schmader & Johns (2003) traced this Sociocultural → Cognitive pathway directly to working memory: physiological stress and anxious self-monitoring hijack executive bandwidth needed for complex problem solving. Chronically across development, Farah et al. (2006) and Noble et al. (2015) linked severe socioeconomic disadvantage to steeper gaps in prefrontal executive systems and cortical surface area, mediated by prolonged HPA-axis cortisol stress, micronutrient deficiencies (iron/iodine), and noisy environments.\n\nCritical Measurement evaluation demands nuance: later field meta-analyses find real-world stereotype-threat effects are smaller and more context-sensitive than lab demonstrations, and correlational SES studies cannot imply immutable genetic limits given positive executive Change in enrichment trials like the Abecedarian Project. Under educational Responsibility, schools and exam boards should reduce extraneous cognitive load, avoid threat-triggering test framing, and invest in equitable nutrition and early-learning scaffolding so assessments measure true mastery rather than environmental stress.",
        markScheme: [
          {
            point:
              "Anchors higher-order cognition in Miyake's prefrontal executive-function triad and finite working-memory capacity.",
            keywords: ["miyake", "inhibitory control", "set-shifting", "working-memory updating"],
          },
          {
            point:
              "Explains acute stereotype threat via Steele & Aronson (1995) diagnostic framing and Schmader & Johns's (2003) WM depletion through anxious self-monitoring.",
            keywords: ["diagnostic", "anxious self-monitoring", "hijack"],
          },
          {
            point:
              "Explains chronic SES–prefrontal pathways via Farah / Noble (cortisol stress, iron/iodine nutrition, noisy housing).",
            keywords: ["hpa-axis cortisol", "micronutrient", "cortical surface area"],
          },
          {
            point:
              "Evaluates Measurement nuance for stereotype threat (smaller, context-sensitive real-world field meta-analytic effect sizes).",
            keywords: ["field meta-analyses", "context-sensitive", "smaller"],
          },
          {
            point:
              "Evaluates Causality / Change for SES via enrichment plasticity (Abecedarian Project refuting genetic determinism).",
            keywords: ["abecedarian", "immutable genetic", "correlational"],
          },
          {
            point:
              "Recommends concrete Responsibility actions for educators/test designers (non-threatening framing, lowering extraneous load, equitable nutrition/scaffolding).",
            keywords: ["threat-triggering", "extraneous cognitive load", "equitable nutrition"],
          },
        ],
        markbands: BANDS_6,
        commonError:
          "Treating stereotype threat and low SES as disconnected bullet lists instead of uniting them through shared prefrontal working-memory/stress pathways and evaluating real-world Measurement limits.",
      },
    ],
  },
];

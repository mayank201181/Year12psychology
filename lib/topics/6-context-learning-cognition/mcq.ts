import type { Paper } from "../../types.ts";

export const mcqPapers: Paper[] = [
  // =========================================================================
  // MCQ PAPER 1 — Foundations of Conditioning, LTP, Load & Memory Reliability
  // =========================================================================
  {
    id: "6-context-learning-cognition-m1",
    title: "MCQ Paper 1 — Conditioning, Plasticity & Cognitive Architecture",
    level: "SL",
    questions: [
      {
        id: "6-context-learning-cognition-m1-q01",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "conditioning-social-learning",
        question:
          "After several painful dental procedures accompanied by the high-pitched whine of a drill, a patient begins sweating and tensing up the moment they hear the drill's whine alone. In classical conditioning, what is the drill's whine after learning?",
        options: [
          "The unconditioned stimulus (UCS) that triggers a reflex automatically",
          "The neutral stimulus (NS) that remains biologically meaningless",
          "The conditioned stimulus (CS) that elicits a learned anticipatory fear",
          "The conditioned response (CR) produced by the sympathetic nervous system",
        ],
        answerIndex: 2,
        hints: [
          "Distinguish between a stimulus (something perceived in the environment) and a response (the bodily reaction).",
          "Before dental pain, the whine triggered no anxiety; after pairing with pain, it triggers fear on its own.",
        ],
        explanation:
          "The drill's whine began as a neutral stimulus (NS) and, through pairing with painful drilling (UCS), became a **conditioned stimulus (CS)** capable of eliciting the conditioned fear response (CR) on its own. Sweating and tensing up are responses rather than stimuli.",
      },
      {
        id: "6-context-learning-cognition-m1-q02",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "conditioning-social-learning",
        question:
          "A driver fastens their seatbelt promptly every trip because doing so immediately silences an irritating dashboard chime. Which operant conditioning process maintains this seatbelt-fastening habit?",
        options: [
          "Negative reinforcement, because removing an aversive sound strengthens buckling",
          "Positive punishment, because the harsh chime discourages unsafe driving habits",
          "Negative punishment, because silencing the chime removes an expected reward",
          "Positive reinforcement, because fastening the belt adds a pleasant sensation",
        ],
        answerIndex: 0,
        hints: [
          "First ask: does fastening the seatbelt *increase* or *decrease* in frequency?",
          "Next ask: is a stimulus being *added* (+) or *removed* (−) when the belt clicks in?",
        ],
        explanation:
          "Buckling the seatbelt *increases* in frequency (reinforcement) because it *removes* an aversive buzzing chime (negative), making it **negative reinforcement**. Punishment always *decreases* behaviour frequency, so calling the chime removal punishment is a classic misconception.",
      },
      {
        id: "6-context-learning-cognition-m1-q03",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "conditioning-social-learning",
        question:
          "In Garcia & Koelling's (1966) taste-aversion experiment, rats rapidly learned to avoid sweetened water paired with radiation-induced nausea hours later, yet failed to avoid water paired with bright lights and noise before nausea. Which principle does this demonstrate?",
        options: [
          "Equipotentiality, showing any neutral cue pairs equally with any reflex",
          "Spontaneous recovery, showing extinguished aversions rebound after rest",
          "Stimulus generalization, showing nausea spreads across sensory channels",
          "Biological preparedness, showing evolutionary constraints bias associations",
        ],
        answerIndex: 3,
        hints: [
          "Traditional behaviourists assumed any stimulus could be conditioned equally easily to any outcome.",
          "Think about why linking taste (not lights) to internal stomach illness improves survival.",
        ],
        explanation:
          "Garcia & Koelling (1966) refuted strict equipotentiality by demonstrating **biological preparedness**: evolutionary selection wired organisms to rapidly associate ingested flavours with delayed internal illness (and audiovisual cues with external shock), illustrating the Biological **Perspective** in learning.",
      },
      {
        id: "6-context-learning-cognition-m1-q04",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "conditioning-social-learning",
        question:
          "Which Skinnerian reinforcement schedule typically produces a 'scalloped' cumulative response pattern — low activity immediately after reinforcement followed by an accelerating burst right before the next reward becomes available?",
        options: [
          "Variable-ratio (VR) schedule based on unpredictable response counts",
          "Fixed-interval (FI) schedule based on predictable elapsed clock time",
          "Variable-interval (VI) schedule based on unpredictable waiting periods",
          "Fixed-ratio (FR) schedule based on fixed counts of completed actions",
        ],
        answerIndex: 1,
        hints: [
          "Think of how students cram right before a weekly Friday quiz and relax on Saturday morning.",
          "Predictable clock deadlines create time-based pauses followed by last-minute surges.",
        ],
        explanation:
          "A **fixed-interval (FI)** schedule rewards the first response after a predictable period of time, producing characteristic scalloping (minimal effort right after reinforcement, then rapid acceleration approaching the deadline). Variable-ratio schedules instead yield steep, pause-free linear rates.",
      },
      {
        id: "6-context-learning-cognition-m1-q05",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Describe",
        guideRef: "neurobiology-memory-cognitive-load",
        question:
          "During hippocampal Long-Term Potentiation (LTP), what crucial molecular event occurs at postsynaptic NMDA receptors once repeated AMPA depolarization clears their Mg²⁺ block?",
        options: [
          "Calcium ions (Ca²⁺) enter and trigger insertion of extra AMPA receptors",
          "Serotonin molecules re-enter presynaptic vesicles to silence neural firing",
          "Cortisol binds postsynaptic DNA to prune active dendritic spine networks",
          "Potassium ions flood inward and permanently hyperpolarize the resting synapse",
        ],
        answerIndex: 0,
        hints: [
          "NMDA receptors act as coincidence detectors requiring both glutamate and strong depolarization.",
          "Which divalent ion enters through unblocked NMDA channels to activate intracellular plasticity cascades?",
        ],
        explanation:
          "When depolarization expels Mg²⁺ from NMDA channels, **Ca²⁺ influx** activates intracellular kinases that insert additional AMPA receptors into the postsynaptic membrane and promote dendritic spine growth, durably strengthening synaptic transmission. Cortisol-driven pruning and hyperpolarization instead weaken neural responsiveness.",
      },
      {
        id: "6-context-learning-cognition-m1-q06",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "neurobiology-memory-cognitive-load",
        question:
          "An IB student struggles to understand a biology handout because the diagram sits on page 2 while its dense explanatory paragraphs sit on page 4, forcing constant page-flipping. According to Sweller's Cognitive Load Theory, what is unnecessarily elevated?",
        options: [
          "Intrinsic load, caused by the inherent difficulty of the topic itself",
          "Germane load, caused by productive integration into long-term schemas",
          "Extraneous load, caused by split-attention layout draining working memory",
          "Semantic load, caused by excessive storage inside long-term memory banks",
        ],
        answerIndex: 2,
        hints: [
          "Does the page-flipping stem from the biology concept itself or from how the handout was formatted?",
          "Recall Sweller's three loads: inherent complexity, poor instructional design, and schema construction.",
        ],
        explanation:
          "Forcing learners to hold text in working memory while flipping pages to match a separated figure exemplifies the split-attention effect, which inflates **extraneous load**. Intrinsic load depends on conceptual complexity, whereas germane load is desirable schema construction.",
      },
      {
        id: "6-context-learning-cognition-m1-q07",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "neurobiology-memory-cognitive-load",
        question:
          "In a replication of Roediger & Karpicke (2006), students who reread a passage four times recalled 40% of idea units after one week, whereas students who practised free recall remembered 58%. What is the **relative percentage improvement** of retrieval practice over rereading?",
        options: [
          "18% relative improvement over the rereading baseline",
          "31% relative improvement over the rereading baseline",
          "40% relative improvement over the rereading baseline",
          "45% relative improvement over the rereading baseline",
        ],
        answerIndex: 3,
        hints: [
          "18 is the *percentage-point* difference (58 − 40), NOT the relative percentage improvement.",
          "Divide the gain (18) by the baseline rereading score (40) and multiply by 100.",
        ],
        explanation:
          "Relative improvement = {{(58 - 40)/40 * 100 = 18/40 * 100 = 45%}}. Selecting 18% confuses absolute percentage-point gain with relative percentage change, while 31% mistakenly divides by 58 instead of the 40% baseline.",
      },
      {
        id: "6-context-learning-cognition-m1-q08",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "neurobiology-memory-cognitive-load",
        question:
          "In Chase & Simon's (1973) chess expertise study, masters recalled mid-game board positions far better than novices, yet performed almost no better than novices when chess pieces were scattered randomly. What does this prove about expertise?",
        options: [
          "Experts possess genetically larger raw working-memory slot capacities",
          "Experts rely on domain-specific LTM schemas to chunk meaningful patterns",
          "Random boards trigger acute stress hormones that block visual perception",
          "Novices outperform experts whenever retrieval tasks lack visual colour",
        ],
        answerIndex: 1,
        hints: [
          "If experts simply had a bigger raw working-memory capacity, how should they perform on random boards?",
          "Why does a meaningful mid-game board occupy fewer working-memory chunks for a master?",
        ],
        explanation:
          "Because masters' recall advantage disappeared on random placements, Chase & Simon demonstrated that expertise stems from organized **long-term memory schemas** that compress multi-piece patterns into single chunks — dramatically reducing intrinsic working-memory load rather than enlarging raw WM hardware.",
      },
      {
        id: "6-context-learning-cognition-m1-q09",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "eyewitness-memory-reliability",
        question:
          "Why was Experiment 2 of Loftus & Palmer (1974) — testing false recall of 'broken glass' one week later — theoretically more decisive than Experiment 1's speed estimates alone?",
        options: [
          "It used real highway crash witnesses instead of university student clips",
          "It eliminated every leading word by switching to neutral silent surveys",
          "It showed the verb altered memory traces rather than just demand guessing",
          "It demonstrated that high emotional arousal improves visual recall scores",
        ],
        answerIndex: 2,
        hints: [
          "A sceptic of Experiment 1 could say students simply guessed a bigger number because 'smashed' sounds faster.",
          "Does guessing a speed number explain why 32% vividly reported nonexistent broken glass a week later?",
        ],
        explanation:
          "Experiment 1 alone could reflect response bias (picking a higher speed to match the verb's phrasing). Experiment 2 showed **32%** of *smashed* witnesses (vs 14% *hit* and 12% control) falsely recalled nonexistent broken glass a week later, supporting genuine **reconstructive memory alteration**.",
      },
      {
        id: "6-context-learning-cognition-m1-q10",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "eyewitness-memory-reliability",
        question:
          "How does Yuille & Cutshall's (1986) Canadian gun-shop shooting field study challenge the conclusions drawn from Loftus & Palmer's (1974) laboratory experiments?",
        options: [
          "Real-crime witnesses remained highly accurate months later despite leading questions",
          "Real-crime witnesses forgot nearly all central details within forty-eight hours",
          "Real-crime witnesses showed double the false-memory rate seen in video labs",
          "Real-crime witnesses refused to answer any open-ended forensic interviews",
        ],
        answerIndex: 0,
        hints: [
          "Recall the contrast between laboratory film clips (high internal validity) and witnessing an actual violent robbery.",
          "Did the 13 gun-shop witnesses collapse under the two misleading questions inserted by researchers?",
        ],
        explanation:
          "Yuille & Cutshall (1986) interviewed 13 real shooting witnesses 4–5 months later and found ~79–84% accuracy despite inserted misleading questions, highlighting the **low ecological validity** limitation of low-stakes lab film studies (**Measurement**).",
      },
      {
        id: "6-context-learning-cognition-m1-q11",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "eyewitness-memory-reliability",
        question:
          "During a forensic interview, a detective asks an eyewitness to picture the rain, streetlamp glow, and exact emotions they felt while waiting at the bus stop before describing the suspect. Which Cognitive Interview component is being applied?",
        options: [
          "Change perspective, shifting to another bystander's viewpoint",
          "Mental reinstatement of context, reactivating encoding cues",
          "Reverse temporal order, blocking chronological schema scripts",
          "Weapon focus mitigation, narrowing attention onto facial traits",
        ],
        answerIndex: 1,
        hints: [
          "Notice the detective asks the witness to mentally rebuild environmental and internal conditions from encoding.",
          "This technique directly draws on Tulving's encoding specificity principle.",
        ],
        explanation:
          "Asking witnesses to recreate physical surroundings and emotional states applies **mental reinstatement of context** (Fisher & Geiselman, 1992), leveraging encoding specificity to unlock context-dependent retrieval pathways.",
      },
      {
        id: "6-context-learning-cognition-m1-q12",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "problem-solving-environmental-cognition",
        question:
          "A carpenter struggles for ten minutes to tighten a loose screw because they have no screwdriver — overlooking a sturdy coin in their pocket that would turn the slot easily. Which specific problem-solving barrier does this illustrate?",
        options: [
          "Algorithmic overload, systematically testing every possible tool combination",
          "Working-memory updating failure, forgetting the goal mid-way through action",
          "Functional fixedness, restricting an object mentally to its customary role",
          "Own-race perceptual bias, mistaking familiar tools for unfamiliar objects",
        ],
        answerIndex: 2,
        hints: [
          "Does the barrier involve repeating an algebraic formula or seeing a physical object only for its usual job?",
          "Connect this to Duncker's (1945) candle-and-tack-box problem.",
        ],
        explanation:
          "**Functional fixedness** (Duncker, 1945) occurs when an object's typical schema (*coin = currency*) prevents recognizing an alternative physical affordance (*coin = makeshift screwdriver*). Algorithms guarantee solutions rather than blocking creative tool use.",
      },
      {
        id: "6-context-learning-cognition-m1-q13",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Evaluate",
        guideRef: "conditioning-social-learning",
        question:
          "[HL] A school introduces cash vouchers for every book primary pupils read during summer holidays, but once vouchers end in autumn, pupils who previously loved reading voluntarily read *less* than before. Which HL Motivation mechanism best explains this operant limitation?",
        options: [
          "Spontaneous recovery, reviving previously extinguished avoidance habits",
          "Biological preparedness, preventing humans from learning verbal tasks",
          "Stimulus discrimination, limiting book reading strictly to school rooms",
          "Overjustification effect, where expected rewards undermine intrinsic autonomy",
        ],
        answerIndex: 3,
        hints: [
          "Think about Deci & Ryan's Self-Determination Theory and Lepper et al. (1973).",
          "What happens to internal enjoyment when an expected tangible reward reframes play as paid work?",
        ],
        explanation:
          "In the **overjustification effect** (Lepper et al., 1973; Self-Determination Theory), contingent extrinsic rewards for an intrinsically motivating activity shift perceived locus of causality outward, eroding autonomy and reducing post-reward voluntary behaviour — a vital HL qualification to pure Skinnerian reinforcement.",
      },
      {
        id: "6-context-learning-cognition-m1-q14",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Analyse",
        guideRef: "problem-solving-environmental-cognition",
        question:
          "[HL] Why did Lehtonen et al.'s (2018) meta-analysis of 152 studies cast doubt on claims that bilingualism causes a large domain-general executive-function advantage?",
        options: [
          "Correcting for publication bias and SES confounds reduced effects to near zero",
          "Bilingual participants suffered severe working-memory damage on Stroop tasks",
          "Monolingual samples were never included as control groups in prior research",
          "Neuroimaging confirmed bilingual brains lack functional prefrontal pathways",
        ],
        answerIndex: 0,
        hints: [
          "Consider what happens when journals disproportionately accept significant positive results while null replications go unpublished.",
          "Link to the FA2027 Core Concepts of **Bias** and **Causality**.",
        ],
        explanation:
          "Lehtonen et al. (2018) demonstrated strong **publication bias** (the file-drawer effect) alongside quasi-experimental SES/immigrant confounds; after statistical bias adjustment, domain-general bilingual executive advantages shrank effectively to zero (Hedges' g ≈ 0).",
      },
      {
        id: "6-context-learning-cognition-m1-q15",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Apply",
        guideRef: "neurobiology-memory-cognitive-load",
        question:
          "[HL] A university study finds students who keep their silent smartphone face-down on their desk score significantly worse on working-memory span tests than students whose phones sit in another room (Ward et al., 2017). How does Cognitive Load Theory interpret this HL Technology finding?",
        options: [
          "The smartphone directly increases the intrinsic complexity of the exam items",
          "Suppressing the urge to check the salient phone consumes extraneous WM capacity",
          "Phone proximity accelerates hippocampal LTP and blocks episodic consolidation",
          "Keeping a phone visible expands germane load through multimodal dual coding",
        ],
        answerIndex: 1,
        hints: [
          "Ward's 'brain drain' hypothesis focuses on limited attentional/WM resources.",
          "Does resisting a high-salience distractor build schemas (germane) or drain cognitive bandwidth (extraneous)?",
        ],
        explanation:
          "Even when silent, a personally salient smartphone automatically attracts monitoring resources; actively inhibiting the urge to check it imposes **extraneous cognitive load**, shrinking available working-memory capacity for the primary cognitive task.",
      },
      {
        id: "6-context-learning-cognition-m1-q16",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "eyewitness-memory-reliability",
        question:
          "When university students retell an unfamiliar folk tale across successive weeks, they shorten strange episodes and unconsciously swap unfamiliar objects for familiar everyday equivalents. Which foundational principle established by Bartlett (1932) does this demonstrate?",
        options: [
          "Flashbulb photographic encoding that preserves stories verbatim",
          "Biological preparedness restricting recall to survival threats",
          "Conditioned extinction erasing unfamiliar vocabulary automatically",
          "Reconstructive memory shaped actively by cultural schemas",
        ],
        answerIndex: 3,
        hints: [
          "Notice that students are not merely forgetting randomly — they are reshaping details to fit familiar expectations.",
          "What mental frameworks did Bartlett (1932) argue guide how people reconstruct past events?",
        ],
        explanation:
          "Bartlett (1932) showed that recall is not a verbatim playback but **reconstructive memory** actively shaped by existing cultural **schemas**. Treating memory as photographic flashbulb recording is a common misconception that ignores schema-driven distortion.",
      },
      {
        id: "6-context-learning-cognition-m1-q17",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "eyewitness-memory-reliability",
        question:
          "During a Cognitive Interview, an investigator urges a burglary witness to share even faint, seemingly trivial fragments — such as a brief cologne scent or partial coat stitching — without self-editing. Why does this *'report everything'* pillar improve retrieval?",
        options: [
          "Minor recalled fragments act as associative cues unlocking fuller memories",
          "Reporting trivial guesses forces witnesses to follow chronological scripts",
          "Describing faint scents eliminates own-race bias during later lineups",
          "Speaking nonstop raises cortisol to strengthen hippocampal consolidation",
        ],
        answerIndex: 0,
        hints: [
          "Think of memory as an interconnected associative network rather than isolated file folders.",
          "Even an apparently minor impression can spark recall of a more diagnostic central detail.",
        ],
        explanation:
          "Under Fisher & Geiselman's (1992) **report everything** pillar, lowering self-censorship allows small fragments to serve as associative cues that activate linked episodic details. Confusing this with script-filling overlooks that schema scripts are disrupted by *reverse-order* recall instead.",
      },
      {
        id: "6-context-learning-cognition-m1-q18",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Apply",
        guideRef: "problem-solving-environmental-cognition",
        question:
          "An architect stuck on an awkward hallway layout steps away for a 30-minute walk; upon returning, she suddenly sees the corridor as a shared open atrium rather than wasted passage space. Which cognitive pair best explains this breakthrough?",
        options: [
          "Algorithmic exhaustive search paired with working-memory updating",
          "Perseverative mental set paired with positive reinforcement",
          "Incubation fading fixated cues followed by Gestalt insight restructuring",
          "Conditioned taste aversion paired with stimulus generalization",
        ],
        answerIndex: 2,
        hints: [
          "Notice two stages: stepping away from the stuck problem, followed by a sudden reframing of its assumptions.",
          "What Gestalt term describes a sudden 'Aha!' reorganization of a problem's mental representation?",
        ],
        explanation:
          "Taking a break allows **incubation**, letting unhelpful fixated assumptions fade so **Gestalt insight** (sudden representational restructuring) can reframe the hallway as an atrium. Exhaustive algorithms rely on slow step-by-step computation rather than sudden perceptual reframing.",
      },
      {
        id: "6-context-learning-cognition-m1-q19",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "problem-solving-environmental-cognition",
        question:
          "To complete a 2,200-word IB Psychology research proposal before the spring deadline, a student maps the gap between her current outline and the finished paper into weekly intermediate milestones, reducing the remaining distance step by step. Which specific heuristic is she applying?",
        options: [
          "Exhaustive algorithmic search checking every possible wording combination",
          "Functional fixedness confining familiar tools to a single traditional task",
          "Einstellung mental set mechanically repeating an outdated maths rule",
          "Means–ends analysis breaking the distance to a goal into sub-goals",
        ],
        answerIndex: 3,
        hints: [
          "She compares her current state against the final goal state and chooses actions that shrink that difference.",
          "Which classic problem-solving heuristic reduces goal distance iteratively via sub-goals?",
        ],
        explanation:
          "**Means–ends analysis** is a heuristic that repeatedly measures the gap between the current state and target goal and creates sub-goals to close it efficiently under working-memory limits. An exhaustive algorithm would instead test every possible sequence systematically at prohibitive cognitive cost.",
      },
      {
        id: "6-context-learning-cognition-m1-q20",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Evaluate",
        guideRef: "problem-solving-environmental-cognition",
        question:
          "[HL] Longitudinal early-enrichment programmes such as the Abecedarian Project and unconditional income-support trials report measurable cognitive or brain-development gains among children from low-income households. Which FA2027 Core Concept conclusion does this evidence best substantiate?",
        options: [
          "Socioeconomic gaps reflect immutable genetic ceilings resistant to policy",
          "Neurocognitive Change is achievable because poverty risks are modifiable",
          "Publication bias proves childhood nutrition has zero effect on cognition",
          "Prefrontal development completes fully before age two regardless of stress",
        ],
        answerIndex: 1,
        hints: [
          "Contrast correlational SES brain studies with intervention trials that actively alter resources and stress.",
          "If enriching a child's environment improves executive scores, what does that disprove about biological determinism?",
        ],
        explanation:
          "Intervention trials like the Abecedarian Project demonstrate **neurocognitive Change**: socioeconomic disparities reflect modifiable environmental risk clusters (chronic stress, nutrition, cognitive scaffolding) rather than fixed genetic determinism, highlighting societal **Responsibility**. Assuming low-SES averages prove immutable genetic deficits is a major misconception.",
      },
    ],
  },

  // =========================================================================
  // MCQ PAPER 2 — Eyewitness Science, Executive Function & Core Concepts
  // =========================================================================
  {
    id: "6-context-learning-cognition-m2",
    title: "MCQ Paper 2 — Eyewitness Reliability, Reasoning & Environmental Contexts",
    level: "SL",
    questions: [
      {
        id: "6-context-learning-cognition-m2-q01",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "eyewitness-memory-reliability",
        question:
          "In Loftus, Loftus & Messo's (1987) eye-tracking experiment, participants who viewed a customer holding a handgun instead of a cheque showed far poorer subsequent facial lineup accuracy (11.1% vs 38.9%). What cognitive mechanism best accounts for this drop?",
        options: [
          "Post-event verbal contamination introduced by leading courtroom lawyers",
          "Weapon focus attentional narrowing drawing fixations away from the face",
          "Proactive interference from familiar friends resembling the armed suspect",
          "Spontaneous recovery of childhood phobias triggered by seeing cash registers",
        ],
        answerIndex: 1,
        hints: [
          "Eye-tracking revealed where participants spent their visual fixations during encoding.",
          "Connect this to Easterbrook's cue-utilization hypothesis under perceived threat.",
        ],
        explanation:
          "The **weapon focus effect** occurs because an unexpected, threatening weapon captures disproportionate visual fixations and narrows attentional bandwidth (Easterbrook's hypothesis), starving facial encoding of processing resources.",
      },
      {
        id: "6-context-learning-cognition-m2-q02",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "eyewitness-memory-reliability",
        question:
          "In a replication of Loftus & Pickrell's (1995) 'Lost in the Mall' study, 14 out of 50 adult participants partially or fully endorsed a fabricated childhood memory supplied by a relative. What percentage of participants developed a false memory?",
        options: [
          "14% of participants endorsed the false episode",
          "20% of participants endorsed the false episode",
          "36% of participants endorsed the false episode",
          "28% of participants endorsed the false episode",
        ],
        answerIndex: 3,
        hints: [
          "Use the false-memory rate formula: (false endorsers ÷ total sample) × 100.",
          "Notice 14/50 doubles cleanly to a denominator of 100.",
        ],
        explanation:
          "False-memory rate = {{14/50 * 100 = 28%}}. Selecting 14% forgets to divide by sample size (50), and 36% counts the remaining non-endorsers (36 participants) rather than calculating the percentage.",
      },
      {
        id: "6-context-learning-cognition-m2-q03",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "eyewitness-memory-reliability",
        question:
          "Meissner & Brigham's (2001) meta-analysis found witnesses are approximately 1.56× more likely to falsely identify other-race suspects than own-race suspects. Which combined Sociocultural–Cognitive account best explains this own-race bias?",
        options: [
          "Lower perceptual expertise with out-group faces plus broad category encoding",
          "Permanent genetic differences in retinal cone density across human regions",
          "Higher working-memory capacity exclusively when viewing familiar clothing",
          "Complete absence of episodic encoding whenever witnesses view strangers",
        ],
        answerIndex: 0,
        hints: [
          "Think about both routine everyday visual contact (expertise) and Social Identity in-group/out-group categorization.",
          "Rule out biologically deterministic or absolute 'complete absence' claims.",
        ],
        explanation:
          "**Own-race bias** arises from unequal **perceptual expertise** (greater routine experience distinguishing diagnostic features among own-race faces) combined with social-cognitive categorization (processing in-group faces individually while encoding out-group faces via broader category features).",
      },
      {
        id: "6-context-learning-cognition-m2-q04",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "conditioning-social-learning",
        question:
          "Why does Watson & Rayner's (1920) 'Little Albert' study remain a foundational benchmark for the FA2027 Core Concept of **Responsibility**?",
        options: [
          "It tested too many infant participants without using random group allocation",
          "It relied on brain imaging technology that exposed infants to loud magnets",
          "It deliberately induced lasting fear without right to withdraw or deconditioning",
          "It paid parents excessive cash bonuses that biased observational checklists",
        ],
        answerIndex: 2,
        hints: [
          "Recall the core ethical safeguards required when studying vulnerable child participants.",
          "What happened (or failed to happen) after researchers conditioned Albert to cry at furry objects?",
        ],
        explanation:
          "Watson & Rayner deliberately induced distress in an 11-month-old infant, did not halt despite obvious crying, and never deconditioned his fear before Albert left the hospital — violating protection from psychological harm, informed withdrawal, and debriefing (**Responsibility**).",
      },
      {
        id: "6-context-learning-cognition-m2-q05",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "conditioning-social-learning",
        question:
          "In Bandura's Social Cognitive Theory, a student watches a peer successfully deliver an improvised speech and remembers every rhetorical move, yet still refuses to volunteer because they doubt their own speaking ability. Which mediational factor is missing?",
        options: [
          "Attention, because the student failed to watch the peer's presentation",
          "Retention, because the student forgot the peer's rhetorical structure",
          "Extinction, because the peer's speech was never paired with a reflex",
          "Motivation and self-efficacy, because low confidence inhibits performance",
        ],
        answerIndex: 3,
        hints: [
          "The stem explicitly states the student watched carefully (Attention) and remembered every move (Retention).",
          "Which of Bandura's ARRM components governs whether a retained behaviour is actually chosen?",
        ],
        explanation:
          "Bandura distinguished *acquisition* (Attention + Retention) from *performance* (Reproduction + **Motivation / self-efficacy**). Low self-efficacy reduces motivation to enact an already learned behaviour.",
      },
      {
        id: "6-context-learning-cognition-m2-q06",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "problem-solving-environmental-cognition",
        question:
          "In Luchins's (1942) Water-Jar experiment, participants who solved five jars using the complex rule B − A − 2C blindly applied that same lengthy rule to a sixth jar easily solved in one step (A − C). What cognitive phenomenon is this?",
        options: [
          "Functional fixedness, restricting physical tools to one conventional use",
          "Mental set (Einstellung), mechanically reusing a familiar strategy over shortcuts",
          "Incubation insight, spontaneously solving puzzles after stepping away",
          "Dual coding interference, confusing verbal formulas with visual containers",
        ],
        answerIndex: 1,
        hints: [
          "Here participants fixated on a *formula/strategy* rather than an *object's* everyday function.",
          "What German-origin term names rigid persistence with a previously successful procedure?",
        ],
        explanation:
          "Luchins (1942) demonstrated **mental set (Einstellung)** — cognitive inertia where repeated success with one algorithm blinds solvers to a simpler shortcut. Functional fixedness specifically concerns rigid assumptions about an *object's* function (Duncker).",
      },
      {
        id: "6-context-learning-cognition-m2-q07",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "problem-solving-environmental-cognition",
        question:
          "During the Wisconsin Card Sorting Test (WCST), the hidden sorting rule silently switches from 'colour' to 'shape', yet a patient with prefrontal damage keeps sorting by colour for 15 consecutive trials. Which executive function is primarily impaired?",
        options: [
          "Cognitive flexibility (set-shifting), updating strategies when rules change",
          "Sensory registration, perceiving basic geometric shapes on printed cards",
          "Procedural conditioning, acquiring involuntary reflexes through pairing",
          "Episodic flashbulb encoding, recalling vivid autobiographical trauma",
        ],
        answerIndex: 0,
        hints: [
          "Recall Miyake et al.'s (2000) three core executive functions: inhibitory control, cognitive flexibility, and WM updating.",
          "Continuing an outdated rule after feedback signals a change is called a *perseverative error*.",
        ],
        explanation:
          "Persisting with an outdated sorting criterion (perseveration) on the WCST directly operationalizes impaired **cognitive flexibility (set-shifting)** within Miyake's prefrontal executive-function triad.",
      },
      {
        id: "6-context-learning-cognition-m2-q08",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "problem-solving-environmental-cognition",
        question:
          "A participant's mean reaction time on congruent Stroop trials is 500 ms and on incongruent trials is 650 ms. What are the Stroop interference effect and the percentage slowdown?",
        options: [
          "150 ms interference and 23.1% slowdown relative to incongruent speed",
          "150 ms interference and 15.0% slowdown relative to congruent speed",
          "150 ms interference and 30.0% slowdown relative to congruent speed",
          "250 ms interference and 50.0% slowdown relative to congruent speed",
        ],
        answerIndex: 2,
        hints: [
          "First subtract congruent RT from incongruent RT: 650 − 500.",
          "Then divide the interference latency by the *congruent* baseline (500 ms) × 100.",
        ],
        explanation:
          "Interference = {{650 - 500 = 150}} ms; percentage slowdown = {{150/500 * 100 = 30.0%}}. Dividing 150 by 650 gives 23.1%, which erroneously uses the incongruent latency as the denominator.",
      },
      {
        id: "6-context-learning-cognition-m2-q09",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "problem-solving-environmental-cognition",
        question:
          "According to Schmader, Johns & Forbes's (2008) integrated process model, through which immediate cognitive pathway does stereotype threat depress performance on challenging problem-solving tests?",
        options: [
          "It erases semantic facts permanently from cortical long-term memory stores",
          "It eliminates visual acuity so examinees misread printed exam equations",
          "It prevents hippocampal sleep replay during the night prior to testing",
          "Anxious self-monitoring and stress consume finite working-memory capacity",
        ],
        answerIndex: 3,
        hints: [
          "Remember how Sociocultural threat interacts with Cognitive architecture during the exam itself.",
          "What happens to working memory when part of it is occupied worrying about confirming a negative stereotype?",
        ],
        explanation:
          "Schmader & Johns (2003) showed that reduced working-memory capacity mediates stereotype-threat deficits, and Schmader, Johns & Forbes (2008) proposed that physiological stress, vigilance, and active suppression of anxious thoughts siphon off **working-memory capacity**, leaving insufficient executive bandwidth for complex reasoning.",
      },
      {
        id: "6-context-learning-cognition-m2-q10",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "neurobiology-memory-cognitive-load",
        question:
          "Why does **spaced repetition** (Cepeda et al., 2006) consistently outperform massed cramming on delayed exams even when both strategies use identical total study minutes?",
        options: [
          "Massed practice triggers immediate NMDA receptor destruction across cortex",
          "Spacing allows partial forgetting, requiring effortful retrieval and sleep replay",
          "Spaced sessions eliminate intrinsic conceptual complexity from exam topics",
          "Cramming works exclusively for motor habits and never stores verbal facts",
        ],
        answerIndex: 1,
        hints: [
          "Think about both the cognitive benefit of effortful retrieval after a delay and the biological benefit of sleep between sessions.",
          "Does spacing remove intrinsic complexity, or does it strengthen consolidation?",
        ],
        explanation:
          "Spacing introduces slight forgetting between sessions, turning each review into effortful retrieval practice while allowing intervening **slow-wave sleep consolidation** to stabilize hippocampal LTP traces into neocortical schemas.",
      },
      {
        id: "6-context-learning-cognition-m2-q11",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "eyewitness-memory-reliability",
        question:
          "Köhnken et al.'s (1999) meta-analysis of 55 studies evaluating the Cognitive Interview found roughly 35–41% more correct witness details than standard police interviews. What practical limitation did the same meta-analysis highlight?",
        options: [
          "Witnesses completely refused to narrate events in reverse temporal order",
          "Accurate detail gains occurred only when witnesses were children under ten",
          "CI interviews take longer, require training, and slightly raise minor errors",
          "CI interviews eliminated own-race bias across every cross-cultural lineup",
        ],
        answerIndex: 2,
        hints: [
          "When witnesses are encouraged to 'report everything' and lower their censoring threshold, what small trade-off occurs?",
          "Consider real-world policing constraints as well as accuracy trade-offs.",
        ],
        explanation:
          "While the Cognitive Interview substantially boosts accurate recall, Köhnken et al. (1999) noted a modest increase in minor inaccurate details alongside greater officer training and interview-time demands — an important **Measurement** and **Responsibility** trade-off.",
      },
      {
        id: "6-context-learning-cognition-m2-q12",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "problem-solving-environmental-cognition",
        question:
          "Noble et al. (2015) reported positive correlations between family socioeconomic status (SES) and children's prefrontal cortical surface area and executive-function scores. Which FA2027 **Causality** conclusion is scientifically valid?",
        options: [
          "Low income directly causes irreversible genetic damage to cortical neurons",
          "High SES automatically guarantees superior memory regardless of schooling",
          "SES disparities exist only in lab tests and never appear in classrooms",
          "Correlational data show an association mediated by modifiable stress and resources",
        ],
        answerIndex: 3,
        hints: [
          "Can researchers randomly assign infants to live in chronic poverty?",
          "Distinguish correlational environmental risk bundles from fixed biological determinism.",
        ],
        explanation:
          "Because SES cannot be randomly assigned, neuroimaging correlations cannot isolate a single cause or imply fixed genetic limits; rather, poverty bundles modifiable environmental stressors (chronic cortisol, nutrition, cognitive resources) amenable to policy **Change** and **Responsibility**.",
      },
      {
        id: "6-context-learning-cognition-m2-q13",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Analyse",
        guideRef: "neurobiology-memory-cognitive-load",
        question:
          "[HL] A meta-analysis comparing Dual Coding slides against text-heavy slides reports Cohen's d = 0.72 (p < 0.001) across 40 classrooms, whereas a software plugin study reports d = 0.09 (p = 0.04, N = 6,000). How should an HL student interpret this?",
        options: [
          "Dual Coding yields a strong practical gain, whereas d = 0.09 is trivial despite p < 0.05",
          "Both interventions are equally impactful because both achieved p < 0.05",
          "The software plugin is more trustworthy solely because its sample is larger",
          "Cohen's d = 0.72 implies 72% of students scored perfectly on the post-test",
        ],
        answerIndex: 0,
        hints: [
          "Distinguish statistical significance (p-value, sensitive to large N) from practical magnitude (Cohen's d).",
          "Recall benchmarks: d ≈ 0.2 small, 0.5 medium, 0.8 large.",
        ],
        explanation:
          "With N = 6,000, even a tiny, practically negligible difference (d = 0.09) reaches p < 0.05. By contrast, d = 0.72 represents a medium-to-large **practical effect size**, demonstrating why HL **Measurement** evaluation requires pairing p-values with effect sizes.",
      },
      {
        id: "6-context-learning-cognition-m2-q14",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "neurobiology-memory-cognitive-load",
        question:
          "[HL] In Sparrow et al.'s (2011) 'Google Effect' experiments, participants who expected trivia facts to remain saved in a computer folder recalled *where* to find files better than the facts themselves. How does this HL Technology study connect to learning & cognition?",
        options: [
          "Search engines physically enlarge hippocampal volume within one afternoon",
          "Digital storage removes all extraneous cognitive load from academic writing",
          "Cognitive offloading shifts encoding from factual content to transactive retrieval paths",
          "Using computers prevents learners from forming any procedural motor habits",
        ],
        answerIndex: 2,
        hints: [
          "Think of Wegner's concept of *transactive memory* applied to digital devices.",
          "When learners assume an external tool will store facts, what do they encode instead?",
        ],
        explanation:
          "Sparrow et al. (2011) showed **cognitive offloading** into digital **transactive memory**: expecting future digital access lowers effortful factual encoding (bypassing retrieval-practice LTP) while prioritizing memory for *file locations*.",
      },
      {
        id: "6-context-learning-cognition-m2-q15",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Evaluate",
        guideRef: "eyewitness-memory-reliability",
        question:
          "[HL] Why do cross-cultural forensic researchers warn against assuming Western lab eyewitness norms generalize universally (an **etic** overreach in HL Culture)?",
        options: [
          "Non-Western witnesses lack functional episodic retrieval networks for events",
          "Cultural norms of authority deference and holistic attention alter suggestibility",
          "Post-event misinformation operates exclusively in English-language verb tenses",
          "Double-blind lineups work only inside individualistic courtroom jurisdictions",
        ],
        answerIndex: 1,
        hints: [
          "Think about how cultural power distance (deference to police authority) and holistic vs analytic visual attention might shape eyewitness reporting.",
          "Avoid stereotyping or claiming cognitive distortion exists only in one language.",
        ],
        explanation:
          "Applying WEIRD laboratory norms as universal (**imposed etic**) ignores how cultural norms — such as deference to authority figures (power distance) or holistic attention to background context — modulate conformity to misleading questions and encoding focus (**Perspective & Bias**).",
      },
      {
        id: "6-context-learning-cognition-m2-q16",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "conditioning-social-learning",
        question:
          "A medical-alert dog trained to warn its diabetic owner learns to nudge the owner exclusively upon hearing a 900 Hz glucose-sensor beep while ignoring similar microwave beeps and phone chimes. Which classical conditioning process is demonstrated?",
        options: [
          "Stimulus discrimination, responding only to the specific conditioned cue",
          "Stimulus generalization, transferring fear to all similar kitchen tones",
          "Spontaneous recovery, reviving an extinguished reflex after a break",
          "Negative punishment, losing treats whenever a household chime sounds",
        ],
        answerIndex: 0,
        hints: [
          "Notice the dog distinguishes the exact target beep from similar-sounding distractions.",
          "Contrast spreading a response across similar cues with narrowing a response to one exact CS.",
        ],
        explanation:
          "**Stimulus discrimination** occurs when an organism learns to emit the conditioned response selectively to the specific CS (900 Hz beep) while withholding it from similar non-reinforced tones. Students often confuse this with *stimulus generalization*, which would cause the dog to alert to every household beep.",
      },
      {
        id: "6-context-learning-cognition-m2-q17",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "conditioning-social-learning",
        question:
          "A psychology teacher gives unannounced pop quizzes at unpredictable intervals averaging once every two weeks (sometimes after 4 days, sometimes after 23 days), sustaining steady moderate revision throughout the term. Which reinforcement schedule operates here?",
        options: [
          "Fixed-interval (FI) schedule tied to predictable calendar deadlines",
          "Fixed-ratio (FR) schedule tied to a fixed count of completed chapters",
          "Variable-interval (VI) schedule tied to unpredictable elapsed time",
          "Variable-ratio (VR) schedule tied to unpredictable counts of responses",
        ],
        answerIndex: 2,
        hints: [
          "Check first whether pop-quiz arrival depends on *elapsed time* or on *number of student responses*.",
          "Next check whether the waiting period between quizzes is constant or unpredictable.",
        ],
        explanation:
          "Because reinforcement availability depends on unpredictable *elapsed time* rather than a response count, unannounced pop quizzes follow a **variable-interval (VI)** schedule — producing steady moderate studying with solid extinction resistance. Confusing VI with variable-ratio (VR) is a frequent trap when students miss that time, not action count, governs availability.",
      },
      {
        id: "6-context-learning-cognition-m2-q18",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "conditioning-social-learning",
        question:
          "In Bandura et al. (1963), children who watched a filmed adult praised and handed treats for punching a Bobo doll subsequently imitated far more aggression than children who saw the adult scolded for the exact same acts. What mechanism did this contrast isolate?",
        options: [
          "Vicarious reinforcement, where observed model outcomes alter motivation",
          "Classical forward conditioning pairing an involuntary reflex with treats",
          "Direct negative punishment removing toys from each watching child",
          "Biological preparedness genetically programming toy-punching scripts",
        ],
        answerIndex: 0,
        hints: [
          "Did the children themselves receive treats or scolding before entering the playroom?",
          "What term describes learning from the consequences observed happening to *someone else*?",
        ],
        explanation:
          "Because the children received no direct reward or punishment themselves, Bandura et al. (1963) isolated **vicarious reinforcement** (and vicarious punishment): witnessing the model's outcomes cognitively shifted observers' motivation to perform the retained behaviour. Direct operant conditioning cannot explain this shift because the children experienced zero personal contingencies beforehand.",
      },
      {
        id: "6-context-learning-cognition-m2-q19",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Describe",
        guideRef: "neurobiology-memory-cognitive-load",
        question:
          "During hippocampal Long-Term Potentiation (LTP), how does **late LTP** sustain durable synaptic strengthening over weeks compared with **early LTP**?",
        options: [
          "Late LTP suppresses presynaptic glutamate release to conserve energy",
          "Late LTP permanently blocks NMDA receptors with magnesium plugs",
          "Late LTP relocates episodic traces exclusively into retinal photoreceptors",
          "Late LTP activates gene transcription and structural dendritic spine growth",
        ],
        answerIndex: 3,
        hints: [
          "Early LTP relies mainly on kinases like CaMKII inserting existing AMPA receptors into the membrane.",
          "What deeper protein-synthesis and anatomical remodelling turns a short-term synaptic boost into lasting structural Change?",
        ],
        explanation:
          "While early LTP strengthens synapses rapidly by inserting additional AMPA receptors via CaMKII signalling, **late LTP** triggers **gene transcription and physical dendritic spine growth** to cement durable biological **Change**. Blocking NMDA receptors with Mg²⁺ would instead prevent LTP induction altogether.",
      },
      {
        id: "6-context-learning-cognition-m2-q20",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Analyse",
        guideRef: "neurobiology-memory-cognitive-load",
        question:
          "[HL] A novice chess learner struggles to remember 12 isolated piece coordinates simultaneously and suffers cognitive overload, whereas a grandmaster encodes the identical mid-game board effortlessly as 3 unified tactical patterns. How do Cowan (2001) and Sweller (1988) jointly explain this gap?",
        options: [
          "Grandmasters disable germane schema processing to save cortical energy",
          "Novices exceed the ~4±1 chunk WM limit while schemas compress load for experts",
          "Novices experience extraneous split-attention because chessboards are square",
          "Grandmasters possess genetically tripled short-term storage slot limits",
        ],
        answerIndex: 1,
        hints: [
          "Recall Cowan's (2001) working-memory bottleneck estimate for novel unchunked elements.",
          "How do organized long-term memory schemas change the number of working-memory chunks required by the same board?",
        ],
        explanation:
          "Under Cowan (2001), working memory holds roughly **4±1 novel chunks**, so 12 unrelated piece locations overwhelm a novice; under Sweller (1988) and Chase & Simon (1973), grandmasters retrieve organized LTM **schemas** as single low-cost chunks, sharply reducing intrinsic load. Assuming experts possess physically larger raw working-memory capacity is a classic misconception refuted by random-board trials.",
      },
    ],
  },

  // =========================================================================
  // MCQ PAPER 3 — Integrated FA2027 Synthesis & Applied Vignettes
  // =========================================================================
  {
    id: "6-context-learning-cognition-m3",
    title: "MCQ Paper 3 — FA2027 Multi-Perspective & Core Concepts Synthesis",
    level: "SL",
    questions: [
      {
        id: "6-context-learning-cognition-m3-q01",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Predict",
        guideRef: "conditioning-social-learning",
        question:
          "A dog's conditioned salivation to a 500 Hz tone has been completely extinguished after 25 tone-only trials. Two days later, the researcher plays the 500 Hz tone once with no food, and the dog briefly salivates again. What does this demonstrate?",
        options: [
          "Stimulus generalization to an unrelated visual cue inside the laboratory",
          "Negative punishment suppressing salivation permanently during rest days",
          "Operant shaping building a brand-new motor sequence without reinforcement",
          "Spontaneous recovery, proving extinction suppressed rather than erased learning",
        ],
        answerIndex: 3,
        hints: [
          "Notice the dog received *no* new food pairings during the two-day break.",
          "What phenomenon revives a weakened CR after a rest interval following extinction?",
        ],
        explanation:
          "**Spontaneous recovery** is the temporary reappearance of an extinguished CR after a rest period, proving that extinction creates competing inhibitory learning rather than permanently deleting the original CS–UCS trace.",
      },
      {
        id: "6-context-learning-cognition-m3-q02",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Apply",
        guideRef: "conditioning-social-learning",
        question:
          "A coach teaches a beginner gymnast to perform a handspring by praising a solid lunge first, then praising only a lunge-plus-handstand, and finally praising only the full rotation. Which operant technique is the coach using?",
        options: [
          "Extinction bursts, ignoring every successful practice attempt until fatigue",
          "Shaping, reinforcing successive approximations toward the target skill",
          "Classical forward pairing, linking an involuntary reflex to a whistle sound",
          "Negative punishment, revoking gym privileges whenever a lunge wobbles",
        ],
        answerIndex: 1,
        hints: [
          "A complete handspring rarely happens spontaneously on attempt one, so the coach rewards stepwise closer versions.",
          "What is Skinner's term for reinforcing gradual steps toward a complex behaviour?",
        ],
        explanation:
          "**Shaping** builds complex novel behaviours by selectively reinforcing *successive approximations* closer to the final target performance while progressively raising the reward criterion.",
      },
      {
        id: "6-context-learning-cognition-m3-q03",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "conditioning-social-learning",
        question:
          "Why must IB psychologists exercise caution when citing Rizzolatti's macaque mirror-neuron discoveries as the complete explanation for human observational learning?",
        options: [
          "Macaques cannot perform motor movements when food is placed nearby",
          "Bandura proved human children never learn behaviours by watching models",
          "Single-cell primate findings cannot establish causality for complex human culture",
          "Human brains possess zero premotor or parietal cortical activation zones",
        ],
        answerIndex: 2,
        hints: [
          "Compare single-neuron electrodes in macaques with indirect fMRI voxels in humans.",
          "Consider FA2027 **Causality**, **Measurement**, and avoiding biological reductionism.",
        ],
        explanation:
          "Direct single-cell recordings were conducted in macaques for simple grasping actions; human evidence relies largely on correlational fMRI voxels. Equating mirror-neuron firing with complex human social learning ignores Bandura's cognitive **ARRM** processes and cultural context (**Perspective**).",
      },
      {
        id: "6-context-learning-cognition-m3-q04",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "neurobiology-memory-cognitive-load",
        question:
          "A medical student stays awake all night before an anatomy exam after learning 120 new muscle names. Based on Diekelmann & Born's (2010) consolidation model, why will their one-week retention suffer compared with sleeping 8 hours?",
        options: [
          "Slow-wave sleep deprivation blocks hippocampal replay into neocortical schemas",
          "Sleep deprivation prevents visual cones from detecting printed anatomy terms",
          "Staying awake causes immediate retrograde erasure of childhood memories",
          "Awake studying automatically converts all semantic facts into motor reflexes",
        ],
        answerIndex: 0,
        hints: [
          "What happens to freshly formed hippocampal LTP traces during deep slow-wave sleep?",
          "Recall active systems consolidation.",
        ],
        explanation:
          "During **slow-wave sleep (SWS)**, active systems consolidation replays fragile hippocampal LTP traces so they stabilize inside durable neocortical networks. Skipping sleep truncates this biological consolidation window (**Change**).",
      },
      {
        id: "6-context-learning-cognition-m3-q05",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Apply",
        guideRef: "neurobiology-memory-cognitive-load",
        question:
          "A physics teacher replaces a silent wall of 200 printed words with a clean force diagram paired with concise spoken narration explaining each arrow. Which pair of cognitive principles explains why students learn faster?",
        options: [
          "Classical extinction and spontaneous recovery reducing study fatigue",
          "Weapon focus narrowing and own-race bias filtering irrelevant arrows",
          "Functional fixedness and mental set locking students into one formula",
          "Dual Coding and Cognitive Load reduction utilizing verbal and visual channels",
        ],
        answerIndex: 3,
        hints: [
          "Notice the teacher uses *spoken* narration (phonological loop) + *visual* diagram (visuospatial sketchpad) while stripping clutter.",
          "Connect Paivio's theory with Sweller's working-memory model.",
        ],
        explanation:
          "Pairing clean visuals with brief spoken narration harnesses **Paivio's Dual Coding** across separate visual and auditory working-memory channels while slashing split-attention **extraneous cognitive load** (Sweller), freeing capacity for germane schema building.",
      },
      {
        id: "6-context-learning-cognition-m3-q06",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "eyewitness-memory-reliability",
        question:
          "In a courtroom study, witnesses who heard *'Did you see **the** broken headlight?'* falsely reported a broken headlight at **36%**, whereas witnesses asked *'Did you see **a** broken headlight?'* falsely reported it at **12%**. What is the relative risk ratio of the presuppositional wording?",
        options: [
          "3.0 times more likely to report the nonexistent headlight",
          "2.4 times more likely to report the nonexistent headlight",
          "24.0 times more likely to report the nonexistent headlight",
          "0.33 times more likely to report the nonexistent headlight",
        ],
        answerIndex: 0,
        hints: [
          "Relative risk ratio = (rate in leading group) ÷ (rate in neutral/control group).",
          "Compute 36% divided by 12%.",
        ],
        explanation:
          "Relative risk = {{36 / 12 = 3.0}}. The definite article *'the'* presupposes the headlight existed (mirroring Loftus & Zanni, 1975), tripling false reports; 24 is the percentage-point difference rather than the ratio.",
      },
      {
        id: "6-context-learning-cognition-m3-q07",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "eyewitness-memory-reliability",
        question:
          "Why does asking an eyewitness to narrate a robbery **in reverse chronological order** during a Cognitive Interview reduce schema-based distortion?",
        options: [
          "It increases adrenaline enough to replay memories like a video camera",
          "It completely prevents the witness from mentioning any true details",
          "It disrupts forward event scripts that otherwise auto-fill missing gaps",
          "It guarantees 100% facial recognition accuracy across different races",
        ],
        answerIndex: 2,
        hints: [
          "Our robbery schema runs forward chronologically (enter → demand money → flee).",
          "What happens to script-driven guessing when you break chronological forward flow?",
        ],
        explanation:
          "Event schemas are organized forward in time; **reverse-order recall** disrupts automatic script-filling so witnesses must retrieve genuine episodic traces rather than plausible expectations.",
      },
      {
        id: "6-context-learning-cognition-m3-q08",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "eyewitness-memory-reliability",
        question:
          "To eliminate inadvertent officer hints during a police photo lineup (where an officer who knows the suspect might subtly smile or pause), which procedural safeguard embodies FA2027 **Responsibility**?",
        options: [
          "Showing only a single photo of the prime suspect to save witness effort",
          "Telling the witness 'Great job, you picked our guy!' right after choice",
          "Asking witnesses to guess quickly before they forget peripheral clothing",
          "Using a double-blind sequential lineup with neutral unbiased instructions",
        ],
        answerIndex: 3,
        hints: [
          "Think of how researchers prevent experimenter expectancy effects in psychological experiments.",
          "Neither the witness nor the lineup administrator should know which photo is the police suspect.",
        ],
        explanation:
          "A **double-blind sequential lineup** ensures the administering officer does not know which photograph is the suspect, eliminating subtle expectancy cues and post-identification confidence inflation.",
      },
      {
        id: "6-context-learning-cognition-m3-q09",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "problem-solving-environmental-cognition",
        question:
          "During a 2-back task, participants see a stream of letters and press a key whenever the current letter matches the letter shown two steps earlier, continuously dropping older letters and tracking new ones. Which Miyake executive function is primarily tested?",
        options: [
          "Cognitive flexibility, switching between alternating sorting rules",
          "Working-memory updating, monitoring and refreshing active online items",
          "Inhibitory control, suppressing an automatic word-reading colour habit",
          "Conditioned discrimination, separating two closely spaced audio tones",
        ],
        answerIndex: 1,
        hints: [
          "Notice the task requires continuously discarding outdated items and replacing them with incoming letters.",
          "Match the n-back paradigm to Miyake et al.'s (2000) three components.",
        ],
        explanation:
          "The **n-back task** is the classic operational **Measurement** of **working-memory updating** — dynamically replacing obsolete information with newly relevant items in active storage.",
      },
      {
        id: "6-context-learning-cognition-m3-q10",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "problem-solving-environmental-cognition",
        question:
          "How does chronic childhood poverty physiologically threaten prefrontal executive function according to an integrated Biological–Sociocultural **Perspective**?",
        options: [
          "Prolonged HPA-axis cortisol stress and poor nutrition impair PFC plasticity",
          "Poverty eliminates sensory receptors inside the visual and auditory cortices",
          "Low-income households never expose children to observational learning models",
          "Chronic stress permanently doubles working-memory capacity across childhood",
        ],
        answerIndex: 0,
        hints: [
          "Connect chronic environmental adversity to stress hormones (HPA axis) and brain regions governing executive control.",
          "Avoid extreme claims like 'never expose' or 'eliminates sensory receptors'.",
        ],
        explanation:
          "Chronic economic insecurity elevates prolonged **HPA-axis cortisol** and often coincides with micronutrient deficits (iron/iodine) and noise stress, dampening **prefrontal cortex** dendritic plasticity and executive function — pathways reversible through supportive intervention (**Change**).",
      },
      {
        id: "6-context-learning-cognition-m3-q11",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "problem-solving-environmental-cognition",
        question:
          "When repairing a router, Technician A systematically checks every possible setting in an exhaustive 20-step checklist, whereas Technician B immediately reboots the device first because that usually fixes 80% of faults. What strategies are they using?",
        options: [
          "Technician A uses insight restructuring; Technician B uses classical conditioning",
          "Technician A uses functional fixedness; Technician B uses an algorithm",
          "Technician A uses an algorithm; Technician B uses a fast heuristic",
          "Technician A uses a heuristic; Technician B uses perseverative mental set",
        ],
        answerIndex: 2,
        hints: [
          "Which strategy guarantees finding the answer via exhaustive steps, and which is an efficient shortcut?",
          "Match Technician A first, then Technician B.",
        ],
        explanation:
          "Technician A follows an **algorithm** (exhaustive, guaranteed but slow), whereas Technician B applies a **heuristic** (fast rule of thumb that saves time and WM load, though not guaranteed to work every time).",
      },
      {
        id: "6-context-learning-cognition-m3-q12",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "neurobiology-memory-cognitive-load",
        question:
          "In Roediger & Karpicke's (2006) testing-effect experiments, why did students who reread passages four times predict higher one-week recall than students who completed retrieval practice?",
        options: [
          "Rereading actually produced stronger one-week retention than free recall",
          "Easy fluent rereading created a metacognitive illusion of durable mastery",
          "Students in the testing group were told their scores would be lowered",
          "Passive rereading stimulated significantly greater NMDA calcium influx",
        ],
        answerIndex: 1,
        hints: [
          "How does effortless familiarity during study trick our metacognitive judgments?",
          "Compare short-term ease of processing with long-term retention.",
        ],
        explanation:
          "Repeated reading feels smooth and familiar in the moment, triggering a **metacognitive illusion of competence (Bias)** — misleading learners to undervalue effortful retrieval practice despite its massive one-week retention superiority.",
      },
      {
        id: "6-context-learning-cognition-m3-q13",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Analyse",
        guideRef: "conditioning-social-learning",
        question:
          "[HL] A mobile study app combines unpredictable mystery chests (VR schedule), streak-loss warnings, and social leaderboards. Which HL synthesis best evaluates its dual **Motivation** and **Responsibility** trade-off?",
        options: [
          "VR rewards maximize engagement while eliminating all risk of extrinsic crowding-out",
          "Streak-loss alerts act as positive reinforcement that permanently builds autonomy",
          "Social leaderboards guarantee uniform intrinsic curiosity across every culture",
          "VR contingencies boost tapping frequency yet risk compulsive habits and autonomy loss",
        ],
        answerIndex: 3,
        hints: [
          "Combine Skinnerian VR persistence with Self-Determination Theory (autonomy/overjustification) and tech ethics.",
          "Watch out for absolute words like 'eliminating all risk' or 'guarantee uniform'.",
        ],
        explanation:
          "Variable-ratio gamification drives high engagement frequency, but **HL Motivation & Technology** analysis warns that manipulative loss-aversion streaks and contingent rewards can crowd out intrinsic autonomy and encourage compulsive checking — requiring ethical design **Responsibility**.",
      },
      {
        id: "6-context-learning-cognition-m3-q14",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Evaluate",
        guideRef: "problem-solving-environmental-cognition",
        question:
          "[HL] Why did Paap & Greenberg (2013) criticize relying on a single lab task (such as the Simon task alone) to claim bilinguals possess superior 'inhibitory control'?",
        options: [
          "Different EF tasks showed weak inter-correlations, revealing low convergent validity",
          "The Simon task requires spoken vocabulary rather than button-press reaction times",
          "Bilingual participants refused to complete reaction-time tasks in quiet labs",
          "Inhibitory control cannot be measured quantitatively in adult populations",
        ],
        answerIndex: 0,
        hints: [
          "If two tests (e.g., Simon and Flanker) both claim to measure the same construct ('inhibitory control'), what should their scores correlate like?",
          "Connect to the FA2027 Core Concept of **Measurement**.",
        ],
        explanation:
          "Paap & Greenberg (2013) found strikingly low correlations between supposedly equivalent inhibitory tasks (Simon, Flanker, Stroop), exposing **task impurity** and poor **convergent construct validity (Measurement)**.",
      },
      {
        id: "6-context-learning-cognition-m3-q15",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Evaluate",
        guideRef: "neurobiology-memory-cognitive-load",
        question:
          "[HL] When applying findings from Bliss & Lømo's (1973) rabbit hippocampal LTP recordings to teenage IB revision classrooms, which two FA2027 Core Concepts are MOST central to critical evaluation?",
        options: [
          "Own-race bias and stereotype threat invalidating mammalian neuron anatomy",
          "Extraneous visual clutter and reverse-order questioning during surgery",
          "Causality/generalization limits across species and 3Rs animal-research Responsibility",
          "Publication bias and file-drawer effects hiding negative rabbit cell studies",
        ],
        answerIndex: 2,
        hints: [
          "Think about generalizing invasive animal electrophysiology to complex human semantic studying.",
          "Which ethical framework governs animal experimentation in IB Psychology?",
        ],
        explanation:
          "Moving from recordings in anaesthetized rabbits' hippocampi to human academic learning requires evaluating cross-species generalization/**Causality** alongside **Responsibility** under the **3Rs** (Replacement, Reduction, Refinement) of animal ethics.",
      },
      {
        id: "6-context-learning-cognition-m3-q16",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "conditioning-social-learning",
        question:
          "During Pavlovian acquisition trials, why does **forward conditioning** (sounding a metronome tone slightly *before* presenting food powder) build a far stronger conditioned reflex than sounding the tone *after* food has already been delivered?",
        options: [
          "Backward presentation converts involuntary reflexes into operant shaping",
          "Forward timing gives the neutral cue predictive signal value for the UCS",
          "Forward timing prevents stimulus generalization across any auditory tone",
          "Backward timing triggers immediate spontaneous recovery during acquisition",
        ],
        answerIndex: 1,
        hints: [
          "Think about why classical conditioning evolved to help organisms anticipate biologically meaningful events.",
          "Does a tone presented *after* food has already arrived help the dog predict anything?",
        ],
        explanation:
          "In **forward conditioning** ({{NS -> UCS}}), the conditioned stimulus reliably predicts the imminent arrival of the biologically potent UCS, driving rapid acquisition of an anticipatory CR. Confusing backward timing with spontaneous recovery overlooks that spontaneous recovery only occurs *after* extinction and a rest pause.",
      },
      {
        id: "6-context-learning-cognition-m3-q17",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Apply",
        guideRef: "neurobiology-memory-cognitive-load",
        question:
          "During a revision lecture on memory consolidation, an instructor projects slides packed with 160 printed words and reads every single sentence aloud verbatim — producing poorer test recall than presenting uncluttered diagrams with concise narration. Under Sweller's CLT, why did verbatim slide reading backfire?",
        options: [
          "Reading text aloud increased the inherent element interactivity of sleep",
          "Projected paragraphs blocked visual photoreceptors from reaching cortex",
          "Verbatim slides reduced germane schema construction intentionally to zero",
          "Redundant text and verbatim audio overloaded verbal working memory",
        ],
        answerIndex: 3,
        hints: [
          "Both reading printed sentences silently and listening to identical spoken sentences compete for the phonological channel.",
          "Which of Sweller's cognitive loads rises when poorly designed presentation forces redundant dual-channel competition?",
        ],
        explanation:
          "Displaying dense paragraphs while reading them verbatim creates **redundant extraneous load**, forcing the verbal working-memory channel to reconcile simultaneous printed and spoken prose instead of freeing capacity for germane schema building. Calling this higher *intrinsic* load confuses poor slide formatting with the inherent difficulty of the subject.",
      },
      {
        id: "6-context-learning-cognition-m3-q18",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "eyewitness-memory-reliability",
        question:
          "At a criminal trial, an eyewitness declares with 100% courtroom confidence that she clearly recognizes the defendant, weeks after a non-blind detective praised her photo choice during the police lineup. Why do memory researchers warn jurors against equating confidence with accuracy here?",
        options: [
          "Post-identification feedback inflates certainty without improving memory accuracy",
          "High courtroom confidence proves the witness experienced zero weapon focus",
          "Certainty scores correlate perfectly with accurate recall after one week",
          "Taking a courtroom oath reverses any prior reconstructive schema blending",
        ],
        answerIndex: 0,
        hints: [
          "Notice what happened right after the witness picked a photo at the police station.",
          "Does feeling 100% sure guarantee that a memory trace escaped contamination?",
        ],
        explanation:
          "Empirical research demonstrates that **confidence correlates weakly with accuracy** once post-event misinformation or confirming officer feedback intervenes; false memories can feel just as vivid and certain as accurate ones (**Bias & Responsibility**). Assuming 100% certainty proves accuracy is one of the most dangerous courtroom misconceptions.",
      },
      {
        id: "6-context-learning-cognition-m3-q19",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "eyewitness-memory-reliability",
        question:
          "In Loftus & Palmer's (1974) Experiment 1, randomly assigning 45 students to five verb conditions produced monotonically declining speed estimates from *smashed* (40.8 mph) down to *contacted* (31.8 mph). What primary methodological strength did this laboratory design deliver?",
        options: [
          "High ecological validity matching real high-stakes violent street crimes",
          "High internal validity isolating verb wording as a causal driver of bias",
          "Elimination of WEIRD student sampling bias across diverse legal cultures",
          "Longitudinal proof that verb wording erases visual cortex neurons permanently",
        ],
        answerIndex: 1,
        hints: [
          "Why did all five groups watch the exact same 7 accident clips while differing in only *one single word*?",
          "Connect standardized control and random assignment to the FA2027 Core Concept of **Causality**.",
        ],
        explanation:
          "Tight control over the films and random assignment to a single manipulated verb yielded **high internal validity**, establishing **Causality** between leading post-event wording and systematic speed-estimate distortion. Claiming *high ecological validity* confuses controlled lab precision with real-world realism (challenged by Yuille & Cutshall, 1986).",
      },
      {
        id: "6-context-learning-cognition-m3-q20",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Evaluate",
        guideRef: "problem-solving-environmental-cognition",
        question:
          "[HL] In Adamson's (1952) replication of Duncker's candle-and-tack-box problem, **86%** of solvers succeeded when thumbtacks lay beside an empty box compared with **41%** when thumbtacks filled the box. Which cognitive explanation best accounts for this 45-percentage-point jump?",
        options: [
          "Empty boxes eliminated the need to track sub-goals in working memory",
          "Filled boxes induced Luchins's Einstellung mathematical formula habit",
          "Presenting the box empty weakened its container schema, easing fixedness",
          "Empty boxes increased raw short-term chunk capacity beyond seven items",
        ],
        answerIndex: 2,
        hints: [
          "Compare what schema the box activates when it is visibly holding tacks versus sitting empty on the table.",
          "Remember the distinction between Duncker's object-based barrier and Luchins's strategy-based barrier.",
        ],
        explanation:
          "Presenting the box empty reduced the salience of its customary *container* schema, weakening **functional fixedness** (Duncker, 1945; Adamson, 1952) so more than twice as many solvers restructured the box as a wall-mounted candle platform. Attributing this to *Einstellung* mistakenly mixes up rigid formula repetition (Luchins) with rigid object schemas (Duncker).",
      },
    ],
  },

  // =========================================================================
  // MCQ PAPER 4 — Conditioning Dynamics, LTP & Cognitive Load (20 Qs)
  // =========================================================================
  {
    id: "6-context-learning-cognition-m4",
    title: "MCQ Paper 4 — Conditioning Dynamics, LTP & Cognitive Load",
    level: "SL",
    questions: [
      {
        id: "6-context-learning-cognition-m4-q01",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "conditioning-social-learning",
        question:
          "Placed inside a wooden puzzle box, a hungry cat accidentally steps on a latch that opens the door to fish; across repeated trials, the cat hits the latch steadily faster. Which foundational pre-Skinnerian principle explains how satisfying outcomes strengthen voluntary actions?",
        options: [
          "Pavlov's forward stimulus pairing for involuntary reflexes",
          "Gestalt representational restructuring through incubation",
          "Thorndike's Law of Effect linking satisfaction to habit strength",
          "Sweller's germane schema integration inside working memory",
        ],
        answerIndex: 2,
        hints: [
          "Skinner's operant conditioning built directly upon an earlier animal-learning law using puzzle boxes.",
          "Which law states that behaviours followed by satisfying consequences are more likely to recur?",
        ],
        explanation:
          "**Thorndike's Law of Effect** established that voluntary behaviours followed by satisfying outcomes strengthen in frequency, laying the direct conceptual foundation for Skinner's (1938) operant conditioning. Pavlov's forward pairing instead explains involuntary associative reflexes rather than consequence-driven instrumental habits.",
      },
      {
        id: "6-context-learning-cognition-m4-q02",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "conditioning-social-learning",
        question:
          "A commuter who speeds past a red traffic signal receives an automated $200 fine in the mail and subsequently stops running red lights. Which Skinnerian operant quadrant explains this behavioural decrease?",
        options: [
          "Positive punishment, because adding an aversive fine decreases speeding",
          "Negative punishment, because paying money increases cautious driving",
          "Negative reinforcement, because receiving a fine removes traffic delays",
          "Positive reinforcement, because an automated ticket adds legal clarity",
        ],
        answerIndex: 0,
        hints: [
          "Step 1: Running red lights *decreases* in frequency — is that reinforcement or punishment?",
          "Step 2: An aversive stimulus (a speeding fine) is *presented/added* after the behaviour.",
        ],
        explanation:
          "Because running red lights *decreases* (punishment) following the *addition* of an aversive penalty (positive), this exemplifies **positive punishment**. Labelling a fine as *negative reinforcement* is a classic trap that confuses 'negative' with 'unpleasant' and ignores that reinforcement always *increases* behaviour.",
      },
      {
        id: "6-context-learning-cognition-m4-q03",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Predict",
        guideRef: "conditioning-social-learning",
        question:
          "A customer-service representative earns a $40 bonus strictly after completing every 15th verified support ticket (FR-15). Based on Skinner's reinforcement schedule research, what response pattern is most characteristic of this contingency?",
        options: [
          "Slow scalloped inertia right after payment surging only near midnight",
          "Moderate flat response pace dictated purely by unpredictable wait clocks",
          "Immediate spontaneous recovery followed by permanent task extinction",
          "High steady ticket completion interrupted by a brief post-reinforcement pause",
        ],
        answerIndex: 3,
        hints: [
          "Because faster work directly speeds up reaching the 15th ticket, response rate stays high.",
          "What briefly happens right after completing ticket #15 when ticket #30 feels far away?",
        ],
        explanation:
          "A **fixed-ratio (FR)** schedule generates a high, brisk response rate punctuated by a characteristic **post-reinforcement pause** right after each reward before resuming rapid work. Confusing this with the time-based *scalloped curve* mistakes FR (response count) for fixed-interval (FI) clock deadlines.",
      },
      {
        id: "6-context-learning-cognition-m4-q04",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Apply",
        guideRef: "conditioning-social-learning",
        question:
          "An oncology patient experiences vomiting after intravenous chemotherapy infusions and later feels strong nausea merely upon smelling the clinic's pine disinfectant in the corridor. Why do IB examiners penalize labelling *both* nausea episodes simply as 'UCR'?",
        options: [
          "Clinic nausea is an operant punishment shaped by voluntary avoidance",
          "Drug-induced nausea is the unlearned UCR, whereas scent-triggered nausea is the CR",
          "Pine disinfectant naturally triggers an unconditioned vomiting reflex in humans",
          "Both episodes should be labelled as neutral stimuli until extinction finishes",
        ],
        answerIndex: 1,
        hints: [
          "Always anchor every response label to the specific *triggering stimulus* that elicited it.",
          "Which stimulus causes nausea biologically without learning, and which triggers it only after repeated clinic pairings?",
        ],
        explanation:
          "In classical conditioning, nausea elicited biologically by the chemotherapy drug (UCS) is the **UCR**, whereas anticipatory nausea elicited solely by the paired disinfectant smell (CS) is the **CR**. Labelling both identically without linking each response to its triggering stimulus is a frequent exam mistake.",
      },
      {
        id: "6-context-learning-cognition-m4-q05",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "conditioning-social-learning",
        question:
          "A seven-year-old watches a world-champion diver perform a triple somersault, watches intently, and can accurately describe every tuck and twist from memory, yet cannot execute the dive at the local pool. Which mediational component in Bandura's ARRM framework constrains performance here?",
        options: [
          "Reproduction, because the child lacks physical motor capacity to enact it",
          "Attention, because the child failed to observe the diver's movements",
          "Retention, because the child forgot the visual sequence immediately",
          "Extinction, because no lifeguard reinforced watching the television",
        ],
        answerIndex: 0,
        hints: [
          "Check which ARRM steps are already clearly present in the scenario (watched intently, accurately describes from memory).",
          "Which step requires translating a stored mental image into coordinated bodily action?",
        ],
        explanation:
          "The child displays both Attention and Retention, so **Reproduction** — possessing the physical strength and motor coordination needed to convert a retained representation into action — is the limiting bottleneck in Bandura's ARRM model. Confusing this with *Retention* ignores that the child remembers every step verbally.",
      },
      {
        id: "6-context-learning-cognition-m4-q06",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "neurobiology-memory-cognitive-load",
        question:
          "When two interconnected hippocampal neurons fire repeatedly in close synchrony, the efficiency of synaptic transmission between them increases durably. Which 1949 theoretical principle predicted this cellular basis of learning?",
        options: [
          "Tulving's encoding specificity matching mood cues during retrieval",
          "Easterbrook's cue-utilization narrowing attention under acute threat",
          "Hebb's rule proposing that neurons firing together strengthen wiring",
          "Thorndike's Law of Effect reinforcing escape from wooden puzzle boxes",
        ],
        answerIndex: 2,
        hints: [
          "Think of the famous neuroscience motto: 'neurons that fire together wire together'.",
          "Bliss & Lømo (1973) later provided direct physiological proof of this 1949 postulate via LTP.",
        ],
        explanation:
          "**Donald Hebb (1949)** proposed that repeated co-activation strengthens synaptic connections (*'neurons that fire together wire together'*), a biological **Change** principle directly confirmed in rabbit hippocampi by Bliss & Lømo's (1973) discovery of LTP. Tulving's encoding specificity instead addresses cognitive retrieval cue-matching.",
      },
      {
        id: "6-context-learning-cognition-m4-q07",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Describe",
        guideRef: "neurobiology-memory-cognitive-load",
        question:
          "In the cellular cascade of hippocampal Long-Term Potentiation (LTP), what excitatory event must occur *immediately before* the magnesium ion (Mg²⁺) plug is expelled from postsynaptic NMDA channels?",
        options: [
          "Cortisol binds postsynaptic DNA to trigger dendritic spine shrinking",
          "Glutamate binds AMPA receptors, admitting Na⁺ to depolarize the membrane",
          "Potassium ions exit NMDA pores to hyperpolarize the resting dendrite",
          "Slow-wave sleep silences presynaptic vesicles across the synaptic cleft",
        ],
        answerIndex: 1,
        hints: [
          "What force pushes the positively charged Mg²⁺ ion out of the NMDA channel pore?",
          "Recall which neurotransmitter and first postsynaptic receptor start membrane depolarization.",
        ],
        explanation:
          "High-frequency presynaptic firing releases **glutamate**, which binds **AMPA receptors** and admits **Na⁺** to strongly depolarize the postsynaptic membrane — the electrical shift required to expel the Mg²⁺ plug from NMDA channels. Confusing hyperpolarization with depolarization reverses the electrical condition needed to open NMDA pores.",
      },
      {
        id: "6-context-learning-cognition-m4-q08",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "neurobiology-memory-cognitive-load",
        question:
          "After examining two streamlined worked examples of inferential hypothesis testing, a student actively compares their logic aloud and sketches a cause-and-effect diagram linking them to existing revision notes. Which component of Sweller's Cognitive Load Theory is being productively engaged?",
        options: [
          "Extraneous load, reflecting wasted mental friction from cluttered slides",
          "Intrinsic overload, proving the worked examples exceed four raw chunks",
          "Episodic flashbulb load, capturing emotional stress during statistics",
          "Germane load, devoting cognitive effort directly to building LTM schemas",
        ],
        answerIndex: 3,
        hints: [
          "Notice the student is using freed working-memory capacity for self-explanation and schema linking.",
          "Which of Sweller's three loads represents *productive* schema construction?",
        ],
        explanation:
          "Comparing worked examples, self-explaining, and mapping causal links exemplify **germane cognitive load** — productive effort directly integrating concepts into durable long-term schemas. Mistaking all mental effort for harmful *extraneous load* reflects the common misconception that good teaching should feel completely effortless.",
      },
      {
        id: "6-context-learning-cognition-m4-q09",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "neurobiology-memory-cognitive-load",
        question:
          "In a 10-day classroom memory trial, students who passively highlighted notes recalled **32%** of key definitions, whereas students practising closed-book flashcards recalled **52%**. What are the absolute percentage-point gain and the **relative percentage improvement**?",
        options: [
          "20 percentage points and 20.0% relative improvement",
          "20 percentage points and 62.5% relative improvement",
          "20 percentage points and 38.5% relative improvement",
          "52 percentage points and 62.5% relative improvement",
        ],
        answerIndex: 1,
        hints: [
          "Absolute gain = 52% − 32% = 20 percentage points.",
          "For *relative* percentage improvement, divide the gain (20) by the *highlighting baseline* (32) and multiply by 100.",
        ],
        explanation:
          "Absolute gain = {{52 - 32 = 20}} percentage points; relative improvement = {{(52 - 32)/32 * 100 = 20/32 * 100 = 62.5%}}. Reporting 20.0% confuses percentage points with relative gain, while 38.5% commits the common trap of dividing 20 by the new score (52) instead of the baseline (32).",
      },
      {
        id: "6-context-learning-cognition-m4-q10",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "neurobiology-memory-cognitive-load",
        question:
          "In Roediger & Karpicke (2006), repeated reading outperformed repeated retrieval practice on an *immediate* 5-minute test (~83% vs ~71%), yet fell far behind one week later (~40% vs ~61%). What does this time-delay crossover reveal about revision strategies?",
        options: [
          "Retrieval practice damages short-term reading comprehension permanently",
          "Rereading works only when learners also highlight every paragraph twice",
          "Crammed familiarity fades rapidly, whereas retrieval builds durable recall",
          "Memory traces consolidate identically after five minutes and seven days",
        ],
        answerIndex: 2,
        hints: [
          "Compare how much each group *forgot* between 5 minutes and 1 week (83%→40% vs 71%→61%).",
          "Why does a quick boost right after rereading trick students preparing for delayed exams?",
        ],
        explanation:
          "Rereading creates transient surface fluency that aids a 5-minute quiz but decays steeply over a week (83% → 40%), whereas effortful **retrieval practice** dramatically slows forgetting (71% → 61%) by strengthening retrieval routes. Judging a study technique solely by immediate post-study ease fuels the **illusion of fluency (Bias)**.",
      },
      {
        id: "6-context-learning-cognition-m4-q11",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "eyewitness-memory-reliability",
        question:
          "Which cognitive memory theory directly underpins Fisher & Geiselman's (1992) instruction for eyewitnesses to mentally recreate the physical lighting, sounds, and emotional state experienced during a crime?",
        options: [
          "Tulving's encoding specificity matching retrieval cues to original context",
          "Seligman's biological preparedness biasing nausea toward sweet flavours",
          "Skinner's variable-ratio contingency sustaining resistance to extinction",
          "Miyake's working-memory updating refreshing active digits in sequence",
        ],
        answerIndex: 0,
        hints: [
          "Recall why matching internal and environmental conditions at retrieval to those at encoding boosts recall.",
          "Which memory researcher formulated the encoding specificity principle?",
        ],
        explanation:
          "Mental reinstatement of context applies **Tulving's encoding specificity principle**: memory retrieval succeeds best when external and internal cues during recall overlap closely with those present during original encoding. Biological preparedness instead governs evolutionary constraints on classical conditioning.",
      },
      {
        id: "6-context-learning-cognition-m4-q12",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "eyewitness-memory-reliability",
        question:
          "In a forensic video simulation testing post-event misinformation, **26 out of 80** witnesses asked whether a delivery van *'crashed violently'* later falsely remembered a cracked side mirror, compared with **10 out of 80** neutral-prompt control witnesses. What is the **relative risk ratio** of the leading wording?",
        options: [
          "1.6× higher false-memory risk in the leading-wording group",
          "2.0× higher false-memory risk in the leading-wording group",
          "20.0× higher false-memory risk in the leading-wording group",
          "2.6× higher false-memory risk in the leading-wording group",
        ],
        answerIndex: 3,
        hints: [
          "First convert each group to a percentage (or compare counts directly since both groups have N = 80).",
          "Divide the leading rate (32.5%) by the control rate (12.5%).",
        ],
        explanation:
          "Leading rate = {{26/80 * 100 = 32.5%}} and control rate = {{10/80 * 100 = 12.5%}}, so Relative Risk = {{32.5 / 12.5 = 2.6}}. Selecting 20.0× mistakes the absolute percentage-point gap (32.5% − 12.5% = 20 pp) for a multiplicative ratio.",
      },
      {
        id: "6-context-learning-cognition-m4-q13",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "eyewitness-memory-reliability",
        question:
          "Forensic trainers advise officers to apply the *'change perspective'* pillar of the Cognitive Interview cautiously — especially with anxious or suggestible witnesses. What specific distortion hazard motivates this guideline?",
        options: [
          "Switching angles triggers retrograde weapon focus across prior days",
          "Imagining another seat permanently deletes context reinstatement cues",
          "Speculating from another viewpoint can encourage schema-based guessing",
          "Changing perspective forces officers to abandon double-blind lineups",
        ],
        answerIndex: 2,
        hints: [
          "Notice that a witness never literally stood in another bystander's shoes.",
          "What risk arises when a witness tries to *imagine* what someone else might have seen?",
        ],
        explanation:
          "Although changing perspective can unlock alternate associative pathways, asking witnesses to imagine another observer's vantage point risks inviting **speculative guessing** and schema-driven confabulation — highlighting **Responsibility** in forensic practice. It does not erase earlier context cues or force non-blind lineups.",
      },
      {
        id: "6-context-learning-cognition-m4-q14",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "eyewitness-memory-reliability",
        question:
          "How does the **Yerkes–Dodson inverted-U relationship** clarify why mild stress can sharpen witness observation whereas extreme life-threatening terror impairs facial identification?",
        options: [
          "Zero physiological arousal produces maximum encoding of rapid crime scenes",
          "Moderate arousal optimizes alertness, while extreme threat disrupts PFC encoding",
          "Accuracy rises linearly without limit as amygdala and cortisol levels climb",
          "High cortisol enhances hippocampal LTP selectively during armed robberies",
        ],
        answerIndex: 1,
        hints: [
          "Picture an upside-down U curve plotting arousal on the x-axis against encoding performance on the y-axis.",
          "What happens biologically to prefrontal and hippocampal systems past the optimal peak of arousal?",
        ],
        explanation:
          "Along the **Yerkes–Dodson inverted-U**, moderate arousal boosts attentive vigilance, but extreme threat floods the amygdala and elevates cortisol, impairing prefrontal encoding and hippocampal consolidation (Deffenbacher et al., 2004). Assuming stress always improves memory linearly ignores severe high-arousal decline.",
      },
      {
        id: "6-context-learning-cognition-m4-q15",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Evaluate",
        guideRef: "eyewitness-memory-reliability",
        question:
          "[HL] Early US DNA exoneration records indicate eyewitness misidentification contributed to roughly two-thirds of wrongful convictions, yet Yuille & Cutshall (1986) found ~79–84% detail accuracy among real shooting witnesses. How should an HL psychologist reconcile both datasets using **Measurement** and **Responsibility**?",
        options: [
          "Central event recall can stay accurate while stressful lineups still cause grave ID errors",
          "DNA exoneration records prove real eyewitnesses never recall crime details accurately",
          "Yuille & Cutshall proved laboratory misinformation never occurs inside real police cases",
          "Wrongful convictions happen solely when investigators use the Cognitive Interview",
        ],
        answerIndex: 0,
        hints: [
          "Distinguish recalling broad central crime actions from accurately picking a stranger's face in a suggestive lineup.",
          "Avoid extreme all-or-nothing conclusions in either direction.",
        ],
        explanation:
          "Reconciling both sources shows nuanced **Measurement** and **Responsibility**: personally involved witnesses may retain strong memory for central actions (Yuille & Cutshall), yet facial recognition under weapon focus, stress, own-race bias, and suggestive non-blind lineups still drives devastating wrongful identifications requiring procedural reform. Dismissing either real-world accuracy or courtroom risk commits an overgeneralization fallacy.",
      },
      {
        id: "6-context-learning-cognition-m4-q16",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "problem-solving-environmental-cognition",
        question:
          "In a computerized laboratory task, participants must tap a key immediately whenever a green circle flashes (80% of trials) but hold back from tapping whenever a rare red square appears (20% of trials). Which Miyake executive function does this **Go/No-Go** task primarily measure?",
        options: [
          "Cognitive flexibility switching between colour and shape sorting rules",
          "Working-memory updating tracking matches two items earlier in a list",
          "Episodic context reinstatement recalling environmental lighting cues",
          "Inhibitory control suppressing a prepotent automatic tapping impulse",
        ],
        answerIndex: 3,
        hints: [
          "Because 80% of trials demand tapping, pressing the key becomes an automatic prepotent habit.",
          "Which component of Miyake et al.'s (2000) triad suppresses automatic impulses?",
        ],
        explanation:
          "Like the Stroop task, the **Go/No-Go** paradigm operationalizes **inhibitory control** by forcing prefrontal networks to suppress a dominant, prepotent motor response on rare No-Go trials. Confusing this with *cognitive flexibility* misses that the task rule never silently switches as it does in the WCST.",
      },
      {
        id: "6-context-learning-cognition-m4-q17",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "problem-solving-environmental-cognition",
        question:
          "During a class Stroop practical, a Year 12 student averages **480 ms** on congruent trials and **600 ms** on incongruent trials. What are the student's Stroop interference latency and percentage slowdown relative to congruent baseline?",
        options: [
          "120 ms interference and 20.0% slowdown",
          "120 ms interference and 25.0% slowdown",
          "120 ms interference and 40.0% slowdown",
          "240 ms interference and 50.0% slowdown",
        ],
        answerIndex: 1,
        hints: [
          "Interference = 600 − 480 = 120 ms.",
          "Divide 120 ms by the *congruent* baseline (480 ms) and multiply by 100.",
        ],
        explanation:
          "Stroop interference = {{600 - 480 = 120}} ms; percentage slowdown = {{120/480 * 100 = 25.0%}}. Picking 20.0% falls into the frequent calculation trap of dividing 120 by the incongruent latency (600 ms) instead of the congruent baseline (480 ms).",
      },
      {
        id: "6-context-learning-cognition-m4-q18",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "problem-solving-environmental-cognition",
        question:
          "Why does repeating a spoken list of digits in **reverse order** (backward digit span) measure executive function more directly than repeating the digits in their original forward order?",
        options: [
          "Reversing digits requires active working-memory updating and manipulation",
          "Forward digit repetition measures cognitive flexibility across card rules",
          "Reversing digits eliminates the four-chunk working-memory bottleneck",
          "Backward repetition relies purely on classical stimulus generalization",
        ],
        answerIndex: 0,
        hints: [
          "Think about the difference between passively echoing sounds versus mentally reordering items held online.",
          "Which of Miyake's three executive functions handles active online monitoring and manipulation?",
        ],
        explanation:
          "**Backward digit span** (alongside n-back tasks) operationalizes **working-memory updating** because learners must actively manipulate and reorder stored representations online rather than passively rehearsing a phonological echo. Confusing it with *cognitive flexibility* overlooks that no external sorting rule shifts during digit reversal.",
      },
      {
        id: "6-context-learning-cognition-m4-q19",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "problem-solving-environmental-cognition",
        question:
          "[HL] In a pre-registered bilingual replication on a Flanker task, bilinguals average **510 ms** and monolinguals average **522 ms**, with a pooled standard deviation of **60 ms**. What is the magnitude of **Cohen's d** and its conventional benchmark?",
        options: [
          "d = 0.05, indicating a negligible practical difference",
          "d = 0.50, indicating a medium practical difference",
          "d = 0.80, indicating a large practical difference",
          "d = 0.20, indicating a small practical difference",
        ],
        answerIndex: 3,
        hints: [
          "Apply the effect-size formula: d = |M₁ − M₂| ÷ SD_pooled.",
          "Recall Cohen's benchmarks: small ≈ 0.2, medium ≈ 0.5, large ≈ 0.8.",
        ],
        explanation:
          "Using {{d = (522 - 510) / 60 = 12 / 60 = 0.20}}, the result falls exactly at Cohen's **small** effect-size benchmark (0.2). Misreading 12 ms divided by 60 ms as 0.50 or 0.80 overstates practical magnitude — a crucial **Measurement** skill in HL replication audits.",
      },
      {
        id: "6-context-learning-cognition-m4-q20",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Evaluate",
        guideRef: "problem-solving-environmental-cognition",
        question:
          "[HL] Beyond publication bias, why do methodologists critique early bilingual executive-function studies that compared immigrant bilingual families against non-immigrant local monolingual families?",
        options: [
          "Immigrant participants cannot comprehend computerized button instructions",
          "Monolingual children lack anatomical prefrontal–striatal neural pathways",
          "SES and immigrant-selection confounds prevent isolating bilingual causality",
          "Randomly assigning infants to bilingual households guarantees null scores",
        ],
        answerIndex: 2,
        hints: [
          "Can researchers randomly assign families to immigrate or speak two languages?",
          "Connect naturally occurring group differences to the FA2027 Core Concept of **Causality**.",
        ],
        explanation:
          "Because language status cannot be randomly assigned, comparing immigrant bilinguals with non-immigrant monolinguals introduces **SES and immigrant-selection confounds** that threaten **Causality** (Paap & Greenberg, 2013; Lehtonen et al., 2018). Claiming researchers randomly assign infants to bilingualism misunderstands why these studies are inherently quasi-experimental.",
      },
    ],
  },

  // =========================================================================
  // MCQ PAPER 5 — Forensic Memory, Biases & Executive Control (20 Qs)
  // =========================================================================
  {
    id: "6-context-learning-cognition-m5",
    title: "MCQ Paper 5 — Forensic Memory, Biases & Executive Control",
    level: "SL",
    questions: [
      {
        id: "6-context-learning-cognition-m5-q01",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "eyewitness-memory-reliability",
        question:
          "Sceptics evaluating Loftus & Palmer's (1974) Experiment 1 argued that the verb *'smashed'* did not genuinely alter participants' visual crash memory, but simply nudged them to pick a higher speed guess to satisfy the question's phrasing. What is this rival explanation called?",
        options: [
          "Memory-alteration blending fusing post-event phrasing into the trace",
          "Response-bias hypothesis attributing speed shifts to demand guessing",
          "Active systems consolidation shifting crash scenes into neocortex",
          "Biological preparedness priming humans to overestimate car velocity",
        ],
        answerIndex: 1,
        hints: [
          "Experiment 2's broken-glass finding was specifically designed to rule out this 'superficial guessing' critique.",
          "Contrast true trace distortion with simply adjusting an answer to match experimenter expectations.",
        ],
        explanation:
          "The **response-bias (demand-characteristic) hypothesis** claimed Experiment 1's speed differences reflected mere verbal guessing rather than altered memory; Loftus & Palmer ran Experiment 2 (broken glass one week later) to support the competing **memory-alteration (blending) hypothesis** instead. Confusing those two rival hypotheses reverses what Experiment 2 actually tested.",
      },
      {
        id: "6-context-learning-cognition-m5-q02",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "eyewitness-memory-reliability",
        question:
          "Meissner & Brigham's (2001) meta-analysis of 39 studies (~5,000 participants) found witnesses are **1.40×** more likely to correctly identify own-race faces and **1.56×** more likely to commit false alarms on other-race faces. Why is the **1.56× false-alarm ratio** especially grave from an FA2027 **Responsibility** standpoint?",
        options: [
          "It demonstrates that cross-race witnesses deliberately fabricate testimony",
          "It means 156% of cross-race witnesses fail every standard lineup test",
          "It occurs exclusively when police administer the Cognitive Interview",
          "False alarms directly increase wrongful identification of innocent suspects",
        ],
        answerIndex: 3,
        hints: [
          "What is a *false alarm* in a police suspect lineup — missing a guilty culprit or mistakenly accusing an innocent person?",
          "Connect elevated cross-race false alarms to justice and wrongful conviction risk.",
        ],
        explanation:
          "In forensic lineups, a **false alarm** means misidentifying an innocent person as the perpetrator; a **1.56×** elevation for cross-race suspects directly escalates wrongful-conviction risk, underscoring legal **Responsibility** for double-blind sequential lineups and juror cautions. Reading 1.56× as '156% of witnesses' confuses a relative ratio with an impossible percentage.",
      },
      {
        id: "6-context-learning-cognition-m5-q03",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "eyewitness-memory-reliability",
        question:
          "How do **Loftus, Loftus & Messo's (1987)** weapon focus effect and **Loftus & Palmer's (1974)** leading-verb effect differ in the stage of memory processing they primarily compromise?",
        options: [
          "Weapon focus impairs initial encoding, whereas leading verbs distort post-event reconstruction",
          "Weapon focus alters courtroom questioning, whereas leading verbs block retinal fixation",
          "Weapon focus erases semantic schemas, whereas leading verbs boost slow-wave sleep",
          "Both effects operate solely during post-crime lineups after encoding finishes cleanly",
        ],
        answerIndex: 0,
        hints: [
          "Ask *when* the gun captures eye fixations versus *when* the researcher asks the leading question.",
          "Contrast *encoding* during the witnessed event with *post-event* storage and retrieval.",
        ],
        explanation:
          "In **weapon focus**, threat narrows eye fixations onto the weapon *during encoding*, starving initial facial registration; in **post-event misinformation**, leading verbs enter *after* the event, reshaping reconstructive retrieval and storage. Treating all eyewitness error as post-event questioning overlooks severe encoding-stage vulnerabilities.",
      },
      {
        id: "6-context-learning-cognition-m5-q04",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "eyewitness-memory-reliability",
        question:
          "In a municipal police audit, witnesses interviewed with standard closed questions reported a mean of **25** accurate crime details, whereas witnesses interviewed with the Cognitive Interview reported **35** accurate details. What percentage gain did the Cognitive Interview achieve, and how does it compare with Köhnken et al.'s (1999) benchmark (~35–41%)?",
        options: [
          "10% gain, falling substantially below Köhnken et al.'s meta-analytic range",
          "28.6% gain, falling moderately below Köhnken et al.'s meta-analytic range",
          "40% gain, aligning closely within Köhnken et al.'s 35–41% benchmark",
          "140% gain, more than tripling Köhnken et al.'s meta-analytic benchmark",
        ],
        answerIndex: 2,
        hints: [
          "Compute the gain: 35 − 25 = 10 details.",
          "Divide 10 by the *standard-interview baseline* (25) and multiply by 100.",
        ],
        explanation:
          "Relative gain = {{(35 - 25)/25 * 100 = 10/25 * 100 = 40%}}, which matches Köhnken et al.'s (1999) 55-study benchmark of **35–41%** more accurate details. Choosing 10% uses the raw detail difference instead of a percentage, while 28.6% erroneously divides 10 by 35 rather than the baseline of 25.",
      },
      {
        id: "6-context-learning-cognition-m5-q05",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "eyewitness-memory-reliability",
        question:
          "Why do forensic reviewers caution against using Loftus & Pickrell's (1995) *'Lost in the Mall'* study (25% false-memory endorsement) as definitive proof that interviewers can effortlessly implant memories of severe violent trauma?",
        options: [
          "The researchers accidentally recruited 2,400 witnesses from a single police station",
          "Family relatives refused to confirm which childhood anecdotes were genuine",
          "Participants recalled zero true childhood memories during all three interviews",
          "Getting briefly lost in a mall is a plausible mundane script unlike severe trauma",
        ],
        answerIndex: 3,
        hints: [
          "Consider the ecological/construct **Measurement** difference between a common childhood fear (wandering off in a shop) and extreme physical violence.",
          "Recall the sample size of Loftus & Pickrell (1995) was small (N = 24), not 2,400.",
        ],
        explanation:
          "Getting briefly lost in a shopping mall is a highly **plausible, familiar childhood script** that meshes easily with existing schemas; critics note this limits **Measurement** generalization to bizarre or severely traumatic crimes (alongside the small N = 24 sample). Assuming false-memory rates are identical regardless of event plausibility oversimplifies reconstructive theory.",
      },
      {
        id: "6-context-learning-cognition-m5-q06",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "conditioning-social-learning",
        question:
          "Whenever a Year 12 chemistry class completes its weekly laboratory safety checks with zero mistakes, the teacher cancels Friday's tedious glassware scrubbing duty — causing error-free checks to rise sharply. Which operant quadrant maintains the students' careful safety checks?",
        options: [
          "Positive reinforcement, because adding glassware duty improves lab safety",
          "Negative reinforcement, because removing an aversive chore strengthens checks",
          "Negative punishment, because cancelling cleanup decreases safety compliance",
          "Positive punishment, because tedious chores discourage classroom mistakes",
        ],
        answerIndex: 1,
        hints: [
          "First check effect on behaviour: careful safety checks *increased* → reinforcement.",
          "Next check stimulus operation: an unpleasant chore (scrubbing glassware) was *removed* → negative.",
        ],
        explanation:
          "Careful safety checks *increase* (reinforcement) because performing them *removes* an aversive obligation (negative), defining **negative reinforcement**. Students frequently misclassify any 'good outcome' as *positive reinforcement*, forgetting that positive vs negative refers strictly to *adding* vs *removing* a stimulus.",
      },
      {
        id: "6-context-learning-cognition-m5-q07",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "conditioning-social-learning",
        question:
          "A student overcomes conditioned anxiety toward the exam-hall chime after twenty calm, non-exam exposures, yet feels a sharp pang of dread upon returning to the hall after summer holidays. Why does classical conditioning theory predict this relapse?",
        options: [
          "Extinction permanently erases NMDA calcium pathways from the hippocampus",
          "Summer holidays convert classical anxiety into operant positive punishment",
          "Extinction creates new inhibitory learning rather than deleting the original trace",
          "Exam chimes elicit biological taste aversion across multi-month delays",
        ],
        answerIndex: 2,
        hints: [
          "Remember what spontaneous recovery reveals about what happens to the original CS–UCS link during extinction.",
          "Is the old fear association completely deleted, or suppressed by newer safety learning?",
        ],
        explanation:
          "Classical **extinction** forms *new inhibitory learning* that suppresses the CR rather than permanently erasing the original CS–UCS memory trace — explaining why rest intervals trigger **spontaneous recovery**. Assuming extinction deletes learned associations completely is a widespread student misconception.",
      },
      {
        id: "6-context-learning-cognition-m5-q08",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Apply",
        guideRef: "conditioning-social-learning",
        question:
          "Some oncology clinics give patients an unusual, rarely eaten flavour of candy right before chemotherapy infusions so that conditioned nausea binds to the novel candy ('scapegoat') rather than staple everyday meals. Which empirical principle directly justifies this intervention?",
        options: [
          "Garcia & Koelling's biological preparedness linking nausea selectively to tastes",
          "Skinner's fixed-interval scalloping accelerating eating right before clinics",
          "Bandura's vicarious reinforcement showing patients copy clinic nurses",
          "Chase & Simon's schema chunking compressing candy flavours in memory",
        ],
        answerIndex: 0,
        hints: [
          "Why does chemotherapy nausea attach so rapidly and selectively to an ingested flavour even after a delay?",
          "Connect oncology taste-aversion prevention to evolutionary constraints on classical conditioning.",
        ],
        explanation:
          "**Garcia & Koelling (1966)** demonstrated **biological preparedness**: organisms rapidly and selectively associate ingested flavours with delayed internal nausea, so pairing chemotherapy with a salient novel flavour shields everyday foods from conditioned taste aversion. Operant scalloping and observational modelling do not explain this involuntary flavour–nausea reflex.",
      },
      {
        id: "6-context-learning-cognition-m5-q09",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "conditioning-social-learning",
        question:
          "How did **Bandura, Ross & Ross's (1961)** Bobo doll experiment fundamentally expand explanations of behavioural acquisition beyond Skinner's (1938) strict operant framework?",
        options: [
          "Children required continuous food tokens before imitating each mallet blow",
          "Children developed involuntary salivation reflexes to aggressive verbal cues",
          "Children ignored adult models whenever toys were visible in the playroom",
          "Children acquired and reproduced novel aggression without direct reinforcement",
        ],
        answerIndex: 3,
        hints: [
          "Did the children in the 1961 Bobo doll rooms receive any praise, tokens, or penalties while watching the adult?",
          "Contrast direct trial-and-error reinforcement with cognitive social modelling.",
        ],
        explanation:
          "Bandura, Ross & Ross (1961) demonstrated that children learned and imitated specific novel aggressive acts purely through observing a model, with **zero direct personal reinforcement** — showing social observation and internal cognitive mediation (ARRM) operate beyond Skinner's direct consequence shaping. Claiming children needed food tokens conflates observational learning with direct operant shaping.",
      },
      {
        id: "6-context-learning-cognition-m5-q10",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Evaluate",
        guideRef: "conditioning-social-learning",
        question:
          "[HL] Although Iacoboni's human fMRI studies show fronto-parietal activation both when people grasp objects and when they watch others grasp them, what **Measurement** constraint prevents fMRI alone from proving single-cell mirror neurons exist in humans?",
        options: [
          "Each fMRI voxel averages millions of neurons, unable to isolate identical cells",
          "MRI scanners cannot detect blood-oxygen activity inside frontal premotor regions",
          "Human volunteers cannot watch action videos safely while lying inside scanners",
          "fMRI directly records individual axonal spikes only in macaque ventral cortex",
        ],
        answerIndex: 0,
        hints: [
          "Compare spatial resolution: a microelectrode touching *one* macaque F5 neuron vs an fMRI voxel spanning millimetres of cortex.",
          "Could two *separate* intermingled neuron populations inside the same voxel produce overlapping BOLD signal?",
        ],
        explanation:
          "An fMRI voxel averages haemodynamic signals across **millions of neurons**, so overlapping voxel activation during execution and observation could reflect separate neighbouring populations rather than single dual-purpose mirror neurons (**Measurement & Causality**). Believing fMRI records single axonal spikes confuses coarse neuroimaging with invasive single-cell electrophysiology.",
      },
      {
        id: "6-context-learning-cognition-m5-q11",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "neurobiology-memory-cognitive-load",
        question:
          "Under Sweller's Cognitive Load Theory, how can an experienced psychology teacher effortlessly read and evaluate a dense research abstract despite human working memory holding only roughly 4±1 novel chunks?",
        options: [
          "Reading fluent text bypasses working memory completely without processing",
          "Organized long-term memory schemas are retrieved as unified low-cost chunks",
          "Long-term memory holds fewer items than working memory to conserve energy",
          "Experienced readers increase the intrinsic element interactivity of prose",
        ],
        answerIndex: 1,
        hints: [
          "Contrast the tiny capacity of working memory for *novel* items with the vast capacity of long-term memory.",
          "What happens to working-memory cost when familiar technical concepts are already bound together inside LTM schemas?",
        ],
        explanation:
          "Sweller (1988) emphasized that vast organized **schemas** stored in long-term memory can be pulled into working memory as single low-cost chunks, dramatically easing the 4±1 chunk bottleneck (Cowan, 2001). Claiming reading bypasses working memory altogether misses that retrieved schemas are still actively manipulated inside working memory.",
      },
      {
        id: "6-context-learning-cognition-m5-q12",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "neurobiology-memory-cognitive-load",
        question:
          "Why does **Paivio's Dual Coding Theory** predict stronger comprehension when a teacher pairs a clear labelled neuron diagram with concise spoken narration instead of presenting the exact same explanation solely as dense written paragraphs?",
        options: [
          "Spoken narration permanently suppresses long-term schema retrieval during class",
          "Visual diagrams bypass hippocampal slow-wave sleep consolidation altogether",
          "Processing splits across the visuospatial sketchpad and phonological loop in parallel",
          "Dense written prose cannot enter human working memory under any condition",
        ],
        answerIndex: 2,
        hints: [
          "Recall Baddeley's two modality-specific subsystems referenced alongside Paivio's Dual Coding in the guide.",
          "What happens when visual diagrams and brief speech share the workload instead of jamming everything into one text channel?",
        ],
        explanation:
          "Combining crisp visuals with brief spoken explanations engages both the **visuospatial sketchpad** and the **phonological loop** in parallel without overloading either single channel, complementing Sweller's extraneous-load reduction. Claiming diagrams skip hippocampal consolidation misunderstands that dual coding aids initial WM encoding, not bypassing biological storage.",
      },
      {
        id: "6-context-learning-cognition-m5-q13",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "neurobiology-memory-cognitive-load",
        question:
          "A school coordinator proposes making revision lessons feel completely effortless by cutting out all self-testing prompts and worked-example comparisons to 'eliminate cognitive load'. Why does Sweller's theory reject this proposal?",
        options: [
          "Instruction should cut extraneous clutter, while germane effort is vital for schemas",
          "Sweller argued educators should maximize extraneous split-attention on slides",
          "Effortless lessons overload postsynaptic NMDA receptors with excess calcium",
          "Germane cognitive load is identical to phone-notification multitasking distraction",
        ],
        answerIndex: 0,
        hints: [
          "Check the key misconception about Cognitive Load Theory: are *all* three types of load undesirable?",
          "Which load represents desirable effort devoted to building durable LTM schemas?",
        ],
        explanation:
          "Sweller's CLT targets reducing **extraneous load** (poor layout/distraction), NOT **germane load**: productive mental effort — such as self-explanation and desirable difficulty during retrieval practice — is essential for schema construction. Equating good teaching with zero mental effort is a major misconception.",
      },
      {
        id: "6-context-learning-cognition-m5-q14",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "neurobiology-memory-cognitive-load",
        question:
          "In a classroom replication of Cepeda et al. (2006), students who crammed 60 minutes of vocabulary in one night recalled **50%** two weeks later, while students who spaced 15 minutes across four separate days recalled **68%**. What is the **relative percentage improvement** from spacing?",
        options: [
          "18.0% relative improvement over massed cramming",
          "26.5% relative improvement over massed cramming",
          "68.0% relative improvement over massed cramming",
          "36.0% relative improvement over massed cramming",
        ],
        answerIndex: 3,
        hints: [
          "First find the absolute gain: 68% − 50% = 18 percentage points.",
          "Divide the gain (18) by the massed-cramming baseline (50) and multiply by 100.",
        ],
        explanation:
          "Relative percentage improvement = {{(68 - 50)/50 * 100 = 18/50 * 100 = 36.0%}}. Selecting 18.0% confuses percentage-point difference with relative gain, and 26.5% mistakenly divides 18 by 68 instead of the 50% baseline.",
      },
      {
        id: "6-context-learning-cognition-m5-q15",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Evaluate",
        guideRef: "neurobiology-memory-cognitive-load",
        question:
          "[HL] Because invasive hippocampal LTP electrode recordings cannot ethically be performed on healthy adolescents, how do cognitive neuroscientists strengthen **Causality** and **Measurement** when linking cellular plasticity to human classroom learning?",
        options: [
          "By assuming rabbit hippocampal recordings transfer directly to human essay writing",
          "By triangulating human neuroimaging and sleep-EEG data with controlled trials",
          "By replacing randomized classroom retention studies with animal maze tasks",
          "By removing control groups from revision experiments to boost sample size",
        ],
        answerIndex: 1,
        hints: [
          "Think about *methodological triangulation* across biological and cognitive levels in IB Psychology.",
          "Which non-invasive human methods pair with animal cellular models to test sleep consolidation and retrieval learning?",
        ],
        explanation:
          "Extrapolating animal cellular LTP to human studying requires converging **non-invasive human neuroimaging**, **sleep-EEG replay studies** (Diekelmann & Born, 2010), and **randomized behavioural retention experiments** (**Measurement & Perspective**). Assuming rabbit recordings generalize directly ignores cross-species biological reductionism.",
      },
      {
        id: "6-context-learning-cognition-m5-q16",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "problem-solving-environmental-cognition",
        question:
          "An oncologist figures out how to destroy a deep brain tumour using multiple weak intersecting radiation beams after remembering a fable in which a general captured a fortress by splitting an army down several small roads to converge at the gate. Which heuristic did the doctor use?",
        options: [
          "Exhaustive algorithmic search calculating every possible beam intensity",
          "Luchins's Einstellung mechanically applying a memorized water-jar rule",
          "Analogical transfer mapping a known solution structure onto a new problem",
          "Negative punishment withdrawing radiation whenever healthy cells react",
        ],
        answerIndex: 2,
        hints: [
          "Notice the doctor borrowed the underlying *relational solution* from a completely different story domain.",
          "Which heuristic transfers a structural strategy from a familiar source problem to an unfamiliar target problem?",
        ],
        explanation:
          "**Analogical transfer** solves a novel problem by mapping the structural logic of a familiar source problem (converging small armies) onto a new target domain (converging low-intensity beams). Confusing this with *Einstellung* misses that mental set rigidly blocks better solutions, whereas analogy unlocks insight.",
      },
      {
        id: "6-context-learning-cognition-m5-q17",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "problem-solving-environmental-cognition",
        question:
          "In Steele & Aronson's (1995) experiment, stereotyped college students scored significantly lower on identical demanding verbal items when the test was introduced as *'diagnostic of intellectual ability'* versus *'a non-diagnostic lab problem-solving exercise'*. What did manipulating only the test framing establish?",
        options: [
          "Verbal reasoning scores reflect fixed traits unaffected by social framing",
          "Non-diagnostic instructions enlarge raw working-memory capacity permanently",
          "Diagnostic test labels boost effortful retrieval practice across all groups",
          "Situational stereotype threat can causally depress cognitive performance",
        ],
        answerIndex: 3,
        hints: [
          "Notice the actual test items were 100% identical across both randomized conditions — only one instructional sentence changed.",
          "What does a randomized framing manipulation prove about situational Sociocultural → Cognitive **Causality**?",
        ],
        explanation:
          "Because identical test items yielded sharply lower scores solely when framed as diagnostic of a stereotyped trait, Steele & Aronson (1995) established that **situational stereotype threat** — not fixed group ability — causally depresses performance by draining working memory (Schmader & Johns, 2003). Treating test gaps as fixed traits ignores situational sociocultural context.",
      },
      {
        id: "6-context-learning-cognition-m5-q18",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "problem-solving-environmental-cognition",
        question:
          "A neuropsychologist administers two assessments: (1) computing `RT_incongruent − RT_congruent` on a colour–word interference task, and (2) counting perseverative errors after an unannounced rule switch during card sorting. Which pair of Miyake's executive functions do (1) and (2) respectively operationalize?",
        options: [
          "Working-memory updating (1) and inhibitory control (2)",
          "Inhibitory control (1) and cognitive flexibility / set-shifting (2)",
          "Cognitive flexibility (1) and working-memory updating (2)",
          "Episodic retrieval (1) and biological preparedness (2)",
        ],
        answerIndex: 1,
        hints: [
          "Metric (1) is the Stroop interference penalty; metric (2) comes from the Wisconsin Card Sorting Test (WCST).",
          "Match Stroop first, then WCST, against Miyake's I-F-U triad (Inhibit, Flex, Update).",
        ],
        explanation:
          "Stroop interference latency ({{RT_incongruent - RT_congruent}}) measures **inhibitory control** (suppressing automatic word reading), while WCST perseverative errors after a rule shift measure **cognitive flexibility (set-shifting)** (**Measurement**). Reversing the two conflates suppressing a prepotent impulse with adapting to a changed contingency.",
      },
      {
        id: "6-context-learning-cognition-m5-q19",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "problem-solving-environmental-cognition",
        question:
          "Alongside chronic HPA-axis cortisol elevation, which cluster of modifiable environmental mediators helps explain lower average prefrontal executive scores in severely under-resourced households (Farah et al., 2006; Grantham-McGregor)?",
        options: [
          "Iron/iodine micronutrient deficits, noisy crowded housing, and less scaffolding",
          "Overexposure to dual-coded classroom flowcharts and spaced flashcards",
          "Inherited inability to acquire Pavlovian classical reflexes during infancy",
          "Absence of mirror-neuron circuits inside ventral premotor cortex area F5",
        ],
        answerIndex: 0,
        hints: [
          "Focus on material, nutritional, and sensory-stress conditions linked to low socioeconomic status.",
          "Recall Grantham-McGregor's nutrition research cited in the guide.",
        ],
        explanation:
          "SES–cognition pathways bundle chronic cortisol stress with **micronutrient deficiencies (iron and iodine)**, crowded/noisy living conditions, and reduced cognitive scaffolding — all modifiable environmental factors rather than fixed genetic defects (**Causality & Responsibility**). Attributing SES gaps to inherited inability to learn reflexes repeats biological determinism.",
      },
      {
        id: "6-context-learning-cognition-m5-q20",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Evaluate",
        guideRef: "problem-solving-environmental-cognition",
        question:
          "[HL] While laboratory experiments by Steele & Aronson (1995) and Schmader & Johns (2003) demonstrated clear stereotype-threat deficits, what nuanced **Measurement** caveat do subsequent field meta-analyses highlight?",
        options: [
          "Laboratory trials never detected working-memory depletion under threat",
          "Stereotype threat operates exclusively in non-Western school curricula",
          "Real-world field effect sizes are typically smaller and context-sensitive",
          "Field evaluations proved stereotype threat raises high-stakes exam scores",
        ],
        answerIndex: 2,
        hints: [
          "Consider the recurring IB Psychology tension between tightly controlled lab demonstrations and complex real-world classrooms.",
          "Do later field meta-analyses claim stereotype threat is universally huge, zero everywhere, or smaller and context-dependent?",
        ],
        explanation:
          "Contemporary field meta-analyses emphasize **Measurement** and ecological nuance: while laboratory manipulations reliably isolate working-memory depletion, real-world classroom effect sizes tend to be **smaller and context-sensitive** depending on domain identification and test climate. Claiming lab trials never found WM depletion contradicts Schmader & Johns (2003).",
      },
    ],
  },

  // =========================================================================
  // MCQ PAPER 6 — Multi-Perspective Synthesis & HL Research Evaluation (20 Qs)
  // =========================================================================
  {
    id: "6-context-learning-cognition-m6",
    title: "MCQ Paper 6 — Multi-Perspective Synthesis & HL Research Evaluation",
    level: "SL",
    questions: [
      {
        id: "6-context-learning-cognition-m6-q01",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "conditioning-social-learning",
        question:
          "A puppy flinches involuntarily whenever dark storm clouds precede a thunderclap, whereas the same puppy voluntarily sits patiently to receive a biscuit from its trainer. How do classical and operant conditioning distinguish these two behaviours?",
        options: [
          "Flinching reflects operant shaping, whereas sitting reflects classical pairing",
          "Both behaviours require fixed-interval clock schedules to stay acquired",
          "Sitting is an involuntary reflex, whereas flinching is positive punishment",
          "Flinching is an involuntary reflex to a CS, whereas sitting is shaped by consequences",
        ],
        answerIndex: 3,
        hints: [
          "Compare *involuntary reflexes elicited by a preceding cue* with *voluntary actions governed by what follows them*.",
          "Match Pavlov (1927) to the storm flinch and Skinner (1938) to earning a biscuit.",
        ],
        explanation:
          "Classical conditioning (Pavlov) explains **involuntary reflexes** triggered by an antecedent conditioned stimulus (clouds predicting thunder), whereas operant conditioning (Skinner) explains **voluntary behaviours** strengthened or weakened by following consequences (sitting earning a biscuit). Reversing the two confuses antecedent stimulus pairing with consequence-driven learning.",
      },
      {
        id: "6-context-learning-cognition-m6-q02",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Predict",
        guideRef: "conditioning-social-learning",
        question:
          "Two dogs learn to ring a door bell to go outside: Dog A is let out after *every single* ring (continuous reinforcement), whereas Dog B is let out after an unpredictable count of rings averaging four (VR-4). If the owner stops opening the door entirely, what does Skinner's research predict?",
        options: [
          "Dog A rings far longer because continuous rewards prevent extinction fully",
          "Dog A extinguishes rapidly, whereas Dog B persists much longer under VR",
          "Both dogs stop ringing on the exact same unrewarded trial automatically",
          "Dog B shifts into a slow scalloped curve driven by fixed clock intervals",
        ],
        answerIndex: 1,
        hints: [
          "For which dog is the sudden stoppage of rewards immediately obvious on the very first unrewarded ring?",
          "Which reinforcement schedule creates the highest resistance to extinction?",
        ],
        explanation:
          "Under continuous reinforcement (Dog A), the first unrewarded rings immediately signal that reinforcement has ended, causing rapid extinction; under a **variable-ratio (VR)** schedule (Dog B), unrewarded trials already felt normal, yielding **maximal resistance to extinction**. Assuming continuous rewards resist extinction longest is a classic intuitive misconception.",
      },
      {
        id: "6-context-learning-cognition-m6-q03",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "conditioning-social-learning",
        question:
          "Setting aside its severe ethical breaches, why does Watson & Rayner's (1920) 'Little Albert' case score poorly under the FA2027 Core Concept of **Measurement**?",
        options: [
          "An unblinded single-infant observation (N = 1) risks bias and poor generalizability",
          "Testing 500 randomized infants masked individual emotional crying patterns",
          "Using fMRI neuroimaging on an infant introduced severe magnetic noise",
          "Researchers forgot to test whether fear generalized to any furry objects",
        ],
        answerIndex: 0,
        hints: [
          "Recall how many participants Watson & Rayner conditioned and who judged Albert's fear responses.",
          "Think about external generalizability and experimenter expectancy bias.",
        ],
        explanation:
          "From a **Measurement** lens, conditioning a single infant (N = 1) with qualitative, unblinded observations makes Little Albert highly vulnerable to **experimenter bias** and weak population generalizability. Claiming they never checked generalization overlooks their follow-up tests with a rabbit and fur coat.",
      },
      {
        id: "6-context-learning-cognition-m6-q04",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Apply",
        guideRef: "conditioning-social-learning",
        question:
          "During a debating workshop, a quiet student who previously never raised her hand suddenly reproduces a sophisticated rebuttal technique modelled by a visiting speaker three weeks earlier once bonus house points are announced. Which feature of Bandura's Social Cognitive Theory accounts for this delayed display?",
        options: [
          "Observational learning cannot occur without immediate direct food rewards",
          "Classical extinction erased the student's hesitation during the three weeks",
          "Behaviours can be acquired via Attention and Retention before Motivation triggers action",
          "Biological preparedness limits verbal debating skills strictly to older teens",
        ],
        answerIndex: 2,
        hints: [
          "Notice the student learned the technique *three weeks earlier* without ever practising it out loud until an incentive appeared.",
          "How does Bandura separate cognitive *acquisition* from overt *performance*?",
        ],
        explanation:
          "Bandura's ARRM framework distinguishes cognitive **acquisition** (**Attention + Retention**) from behavioural **performance** (**Reproduction + Motivation**): the student encoded the rebuttal three weeks earlier and enacted it only once incentives raised motivation. Assuming learning requires immediate direct reinforcement reflects strict behaviourism rather than Social Cognitive Theory.",
      },
      {
        id: "6-context-learning-cognition-m6-q05",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Evaluate",
        guideRef: "conditioning-social-learning",
        question:
          "[HL] According to Deci & Ryan's Self-Determination Theory, why does specific informational feedback (*'Your operational definition of extraneous load is crisp'*) sustain intrinsic study motivation better than paying students a cash bonus per worksheet?",
        options: [
          "Cash bonuses automatically trigger conditioned taste aversion to revision",
          "Informational feedback supports competence and autonomy without overjustification",
          "Informational feedback eliminates all operant conditioning across classrooms",
          "Cash bonuses permanently enlarge hippocampal dendritic spines during sleep",
        ],
        answerIndex: 1,
        hints: [
          "Compare how controlling tangible rewards versus competence-supporting praise affect perceived autonomy.",
          "Connect this directly to Lepper et al.'s (1973) overjustification effect.",
        ],
        explanation:
          "In Self-Determination Theory, non-controlling **informational feedback** strengthens perceived competence while preserving internal **autonomy**, whereas expected tangible bonuses can trigger the **overjustification effect** (Lepper et al., 1973) and depress voluntary motivation once rewards stop. Claiming praise eliminates all operant effects overstates the critique.",
      },
      {
        id: "6-context-learning-cognition-m6-q06",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "neurobiology-memory-cognitive-load",
        question:
          "Why do neuroscientists call the postsynaptic **NMDA receptor** a cellular 'coincidence detector' in hippocampal Long-Term Potentiation (LTP)?",
        options: [
          "It admits calcium spontaneously whenever a neuron rests during waking study",
          "It detects simultaneous visual and auditory words inside occipital cortex",
          "It opens only when cortisol and adrenaline bind the postsynaptic dendrite",
          "It admits Ca²⁺ only when glutamate binding coincides with AMPA depolarization",
        ],
        answerIndex: 3,
        hints: [
          "What *two* conditions must coincide at the exact same moment to unblock and open an NMDA channel?",
          "Recall how presynaptic glutamate binding and postsynaptic depolarization clearing Mg²⁺ embody Hebb's rule.",
        ],
        explanation:
          "An **NMDA receptor** requires *both* presynaptic **glutamate** binding *and* strong postsynaptic **AMPA depolarization** (to expel the Mg²⁺ plug) simultaneously before permitting **Ca²⁺** influx — making it the molecular coincidence detector for Hebbian *'fire together, wire together'* plasticity. Thinking glutamate alone opens NMDA pores misses the crucial voltage-dependent Mg²⁺ block.",
      },
      {
        id: "6-context-learning-cognition-m6-q07",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Apply",
        guideRef: "neurobiology-memory-cognitive-load",
        question:
          "An IB teacher notices Year 12 beginners master statistical effect-size calculations faster when first studying two annotated worked examples than when immediately thrown into unguided trial-and-error practice. How does Sweller's Cognitive Load Theory explain this advantage?",
        options: [
          "Unguided novice trial-and-error drains WM with extraneous search rather than germane schemas",
          "Annotated worked examples intentionally maximize extraneous split-attention across slides",
          "Trial-and-error practice triggers classical spontaneous recovery during maths exams",
          "Studying worked examples expands raw working-memory capacity from four to twelve chunks",
        ],
        answerIndex: 0,
        hints: [
          "What occupies a beginner's 4±1 working-memory chunks when they have no LTM schema yet and must guess steps blindly?",
          "Connect worked examples to minimizing extraneous search so germane schema formation can occur.",
        ],
        explanation:
          "For novices lacking LTM schemas, unguided trial-and-error floods limited working memory with **extraneous search load**, leaving zero headroom for learning; studying clean **worked examples** cuts extraneous strain so learners can devote **germane load** to extracting underlying schemas. Claiming worked examples expand raw WM capacity to twelve chunks contradicts Cowan's fixed WM limit.",
      },
      {
        id: "6-context-learning-cognition-m6-q08",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Apply",
        guideRef: "neurobiology-memory-cognitive-load",
        question:
          "Adaptive flashcard platforms such as Anki schedule each psychology card for closed-book recall right before forgetting sets in across successive nights. Which multi-approach **Perspective** explains why this beats highlighting a chapter in one evening?",
        options: [
          "Flashcards eliminate intrinsic conceptual difficulty across every IB topic",
          "Single-evening highlighting produces stronger NMDA calcium influx and replay",
          "Spaced retrieval strengthens cognitive routes while nightly SWS stabilizes LTP",
          "Partial forgetting between sessions permanently erases hippocampal schemas",
        ],
        answerIndex: 2,
        hints: [
          "Combine the Cognitive benefits (Roediger & Karpicke; Cepeda) with the Biological benefits (Bliss & Lømo LTP; Diekelmann & Born SWS).",
          "Why is *slight* forgetting between nights actually helpful rather than harmful?",
        ],
        explanation:
          "Adaptive spaced flashcards integrate Cognitive **retrieval practice** (Roediger & Karpicke, 2006) and **spacing** (Cepeda et al., 2006) with Biological **LTP reactivation** and intervening **slow-wave sleep consolidation** (Diekelmann & Born, 2010), producing durable **Change**. Treating slight inter-session forgetting as permanent erasure overlooks that effortful reconstruction is precisely what strengthens retrieval routes.",
      },
      {
        id: "6-context-learning-cognition-m6-q09",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "neurobiology-memory-cognitive-load",
        question:
          "On a 50-item psychology test one week after study, a massed-rereading group averages **16 / 50** correct while a spaced-retrieval group averages **28 / 50** correct. What is the spaced-retrieval group's **relative percentage improvement** over the rereading baseline?",
        options: [
          "75.0% relative improvement over rereading",
          "24.0% relative improvement over rereading",
          "42.9% relative improvement over rereading",
          "12.0% relative improvement over rereading",
        ],
        answerIndex: 0,
        hints: [
          "Compute raw gain = 28 − 16 = 12 items (or in percentages: 56% − 32% = 24 percentage points).",
          "Divide the gain (12) by the rereading baseline (16) and multiply by 100.",
        ],
        explanation:
          "Relative improvement = {{(28 - 16)/16 * 100 = 12/16 * 100 = 75.0%}} (equivalently {{(56 - 32)/32 * 100 = 75.0%}}). Choosing 24.0% reports the absolute percentage-point gap (56% − 32%), while 42.9% mistakenly divides 12 by 28 instead of the baseline 16.",
      },
      {
        id: "6-context-learning-cognition-m6-q10",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Apply",
        guideRef: "neurobiology-memory-cognitive-load",
        question:
          "[HL] When an institutional ethics board evaluates a modern rodent LTP experiment building on Bliss & Lømo (1973), which protocol best operationalizes the **3Rs** framework of animal-research **Responsibility**?",
        options: [
          "Repeating trials three times, randomizing rooms, and recording three regions",
          "Removing control rodents completely to shorten laboratory budgets by half",
          "Recruiting untrained volunteers instead of rodents for invasive brain slicing",
          "Using cell/computational models when viable, minimizing sample size, and refining analgesia",
        ],
        answerIndex: 3,
        hints: [
          "Recall the exact three words behind the 3Rs in animal-research ethics.",
          "Replacement, Reduction, and Refinement — match each to concrete laboratory safeguards.",
        ],
        explanation:
          "The **3Rs** stand for **Replacement** (using computational or in-vitro alternatives where possible), **Reduction** (using the minimum statistically powered number of animals), and **Refinement** (minimizing distress through superior anaesthesia/analgesia and housing). Confusing 3Rs with experimental design steps like randomization or replication is a classic exam slip.",
      },
      {
        id: "6-context-learning-cognition-m6-q11",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "eyewitness-memory-reliability",
        question:
          "If reconstructive memory makes eyewitnesses susceptible to courtroom misinformation, why does cognitive psychology treat memory malleability as an *adaptive* everyday design feature rather than a pure evolutionary defect?",
        options: [
          "Human cortex lacks any cellular mechanism capable of storing factual scenes",
          "Reconstructive memory evolved specifically to prevent police convictions",
          "Updating schemas with new post-event facts refines predictive models of the world",
          "Photographic video-camera storage requires zero metabolic glucose in cortex",
        ],
        answerIndex: 2,
        hints: [
          "Think about everyday learning outside a courtroom: is updating old mental models with fresh information usually useful?",
          "Why does a flexible schema system aid prediction and generalization in daily life?",
        ],
        explanation:
          "Reconstructive flexibility is **adaptive for everyday learning**: integrating newly encountered facts into existing schemas constantly refines our predictive models of the world. That same updating mechanism becomes a legal vulnerability only when leading questions inject inaccurate post-event information into a fragile episodic trace.",
      },
      {
        id: "6-context-learning-cognition-m6-q12",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "eyewitness-memory-reliability",
        question:
          "Why does **Deffenbacher et al.'s (2004)** meta-analysis across 27 facial-identification studies offer stronger **Measurement** evidence regarding high-stress eyewitness decline than a single small laboratory study?",
        options: [
          "Meta-analyses automatically eliminate every ecological validity concern",
          "Pooling effect sizes across 27 independent studies boosts statistical power and reliability",
          "Meta-analyses randomly assign real armed robberies to volunteer witnesses",
          "Pooling studies proved extreme amygdala activation sharpens facial recall",
        ],
        answerIndex: 1,
        hints: [
          "What advantage do you gain by statistically combining results from 27 separate studies rather than trusting one sample?",
          "Be careful not to claim that meta-analyses magically fix every underlying lab limitation.",
        ],
        explanation:
          "By statistically synthesizing **27 independent facial-identification studies**, Deffenbacher et al. (2004) achieved far higher statistical power and verified that high stress consistently degrades accurate identification across varied paradigms (**Measurement**). Claiming a meta-analysis *automatically eliminates* all ecological limitations is a common evaluation overstatement.",
      },
      {
        id: "6-context-learning-cognition-m6-q13",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Apply",
        guideRef: "eyewitness-memory-reliability",
        question:
          "After a late-night hit-and-run, Officer A knows the prime suspect, displays six photos simultaneously, and asks *'Was the reckless driver going around 60 mph?'* Officer B has an uninvolved colleague show photos one at a time after letting the witness narrate uninterrupted from the end backward. Why does Officer B's protocol better uphold FA2027 **Responsibility**?",
        options: [
          "Simultaneous arrays eliminate own-race bias across all unfamiliar faces",
          "Suggesting 60 mph activates Tulving's encoding specificity retrieval cues",
          "Reverse narration guarantees 100% photographic speed accuracy every time",
          "Double-blind sequential lineups curb officer cueing while reverse free recall curbs bias",
        ],
        answerIndex: 3,
        hints: [
          "Match each element of Officer B's procedure to evidence-based forensic safeguards.",
          "Notice Officer A introduces *two* classic hazards: leading post-event wording ('reckless', '60 mph') and non-blind simultaneous presentation.",
        ],
        explanation:
          "Officer B pairs a **double-blind sequential lineup** (blocking subtle administrator expectancy hints) with **reverse-order uninterrupted recall** from the Cognitive Interview (disrupting schema scripts and avoiding leading-question misinformation), directly exemplifying applied psychological **Responsibility**. Claiming reverse narration delivers 100% perfection ignores Köhnken et al.'s note of minor error trade-offs.",
      },
      {
        id: "6-context-learning-cognition-m6-q14",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "eyewitness-memory-reliability",
        question:
          "In a false-memory experiment modelled on Loftus & Pickrell (1995), **14 of 40** adults endorsed a fabricated childhood story after repeated family-backed interviews, compared with **4 of 40** after a single neutral prompt. What are the percentage-point difference and the **relative risk ratio**?",
        options: [
          "25 percentage points higher and a 3.5× relative risk ratio",
          "10 percentage points higher and a 2.5× relative risk ratio",
          "25 percentage points higher and a 2.5× relative risk ratio",
          "35 percentage points higher and a 10.0× relative risk ratio",
        ],
        answerIndex: 0,
        hints: [
          "Convert both counts out of 40 into percentages: 14/40 = 35%, 4/40 = 10%.",
          "Subtract for percentage-point difference (35 − 10) and divide for relative risk (35 ÷ 10).",
        ],
        explanation:
          "Repeated-interview endorsement = {{14/40 * 100 = 35%}} vs single-prompt = {{4/40 * 100 = 10%}}, giving a **25 percentage-point** difference ({{35 - 10}}) and a **3.5×** relative risk ratio ({{35 / 10 = 3.5}}). Selecting 10 percentage points uses the raw headcount gap (14 − 4) instead of converting to percentages first.",
      },
      {
        id: "6-context-learning-cognition-m6-q15",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Evaluate",
        guideRef: "eyewitness-memory-reliability",
        question:
          "[HL] Why might Nisbett's cross-cultural contrast between **holistic** and **analytic** visual attention complicate treating Western laboratory weapon-focus findings as an invariant universal law (an **imposed etic**)?",
        options: [
          "Analytic Western observers are physiologically unable to detect handheld weapons",
          "Holistic visual attention eliminates reconstructive memory distortion completely",
          "Holistic attention distributes gaze more broadly across context, moderating narrowing",
          "Cultural differences in gaze arise strictly from retinal cone pigment genetics",
        ],
        answerIndex: 2,
        hints: [
          "Contrast analytic focus on a single salient foreground object with holistic attention to background context and relationships.",
          "Consider how broader contextual gaze might alter extreme fixation narrowing onto one weapon.",
        ],
        explanation:
          "In **HL Culture**, learners socialized toward **holistic attention** distribute visual fixations more broadly across background context and peripheral elements than **analytic** focal-object observers, potentially moderating the magnitude of weapon-focus narrowing and questioning uncritical **imposed etic** generalizations from WEIRD samples (**Perspective & Bias**). Attributing cultural attention styles to retinal genetics confuses sociocultural socialization with biological determinism.",
      },
      {
        id: "6-context-learning-cognition-m6-q16",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "problem-solving-environmental-cognition",
        question:
          "Which primary cortical region works in concert with parietal and striatal loops to orchestrate Miyake et al.'s (2000) top-down executive functions — inhibitory control, cognitive flexibility, and working-memory updating?",
        options: [
          "The primary occipital visual cortex processing edge orientation",
          "The prefrontal cortex (PFC) coordinating goal-directed control",
          "The olfactory sensory bulb transducing airborne chemical cues",
          "The spinal reflex arc governing involuntary startle withdrawal",
        ],
        answerIndex: 1,
        hints: [
          "This anterior frontal-lobe network matures slowly across childhood and is especially sensitive to chronic HPA-axis cortisol.",
          "Recall which brain region is damaged in patients showing severe perseverative errors on the WCST.",
        ],
        explanation:
          "Miyake's executive-function triad is anchored in **prefrontal cortex (PFC)** networks interacting with parietal and striatal loops, enabling top-down override of automatic habits. Confusing executive control with primary sensory regions (occipital/olfactory) misses the integrative anterior frontal architecture.",
      },
      {
        id: "6-context-learning-cognition-m6-q17",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Apply",
        guideRef: "problem-solving-environmental-cognition",
        question:
          "After solving six consecutive physics exercises with a four-step algebra derivation, most Year 12 students fail to notice that Problem 7 can be answered in two seconds simply by reading the intercept directly off the provided graph. Which barrier and executive remedy apply best?",
        options: [
          "Mental set (Einstellung), countered by inhibitory control and cognitive flexibility",
          "Functional fixedness, countered by repeating the four-step algebra even faster",
          "Weapon focus narrowing, countered by mental reinstatement of exam-room lighting",
          "Spontaneous recovery, countered by massed rereading of the physics textbook",
        ],
        answerIndex: 0,
        hints: [
          "Notice students are mechanically repeating a *previously successful formula* while overlooking an easy shortcut (mirroring Luchins, 1942).",
          "Which Miyake executive functions suppress an automatic routine and shift to a fresh strategy?",
        ],
        explanation:
          "Blindly persisting with a multi-step formula when a trivial shortcut exists exemplifies **mental set (Einstellung)** (Luchins, 1942), which is broken by prefrontal **inhibitory control** (suppressing the automatic algebra habit) and **cognitive flexibility** (shifting to graph inspection). Labelling this *functional fixedness* confuses rigid strategy repetition with rigid assumptions about a physical *object's* use.",
      },
      {
        id: "6-context-learning-cognition-m6-q18",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "problem-solving-environmental-cognition",
        question:
          "In a stereotype-threat experiment, control students average **500 ms** on congruent Stroop trials and **600 ms** on incongruent trials, whereas threat-condition students average **500 ms** (congruent) and **675 ms** (incongruent). By how many **percentage points** did stereotype threat increase the Stroop percentage slowdown?",
        options: [
          "75 percentage points higher under stereotype threat",
          "20 percentage points higher under stereotype threat",
          "15 percentage points higher under stereotype threat",
          "35 percentage points higher under stereotype threat",
        ],
        answerIndex: 2,
        hints: [
          "Calculate percentage slowdown separately for each group: Control = (600 − 500)/500 × 100; Threat = (675 − 500)/500 × 100.",
          "Then subtract the control slowdown percentage from the threat slowdown percentage.",
        ],
        explanation:
          "Control slowdown = {{(600 - 500)/500 * 100 = 20%}}; threat slowdown = {{(675 - 500)/500 * 100 = 35%}}; increase = {{35 - 20 = 15}} percentage points. Selecting 75 confuses raw millisecond increase (675 − 600 = 75 ms) with percentage points, while 35 gives the threat group's total slowdown rather than the *increase* over controls.",
      },
      {
        id: "6-context-learning-cognition-m6-q19",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "problem-solving-environmental-cognition",
        question:
          "Why do experienced problem solvers routinely deploy heuristics such as *working backward* rather than exhaustive algorithms during complex timed exams?",
        options: [
          "Heuristics guarantee 100% mathematically error-free solutions on every item",
          "Heuristics conserve scarce working-memory bandwidth and time under cognitive limits",
          "Algorithms cannot legally be applied to quantitative or formal exam tasks",
          "Working backward intentionally maximizes functional fixedness during problem solving",
        ],
        answerIndex: 1,
        hints: [
          "Contrast the accuracy-vs-efficiency trade-off between algorithms and heuristics under Cowan's limited WM.",
          "Watch out for absolute wording claiming heuristics *guarantee* error-free answers.",
        ],
        explanation:
          "**Heuristics** (such as working backward or means–ends analysis) trade guaranteed certainty for speed and lower **working-memory cost**, making them practical when exhaustive algorithms would overwhelm time and WM capacity. Believing heuristics *guarantee* right answers confuses them with formal algorithms.",
      },
      {
        id: "6-context-learning-cognition-m6-q20",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Analyse",
        guideRef: "problem-solving-environmental-cognition",
        question:
          "[HL] Across the bilingual executive-control debate, how do **Bialystok et al. (2004, 2009)**, **Paap & Greenberg (2013)**, and **Lehtonen et al. (2018)** jointly illustrate scientific self-correction through FA2027 Core Concepts?",
        options: [
          "Later meta-analyses doubled Bialystok's advantage after dropping SES controls",
          "Paap & Greenberg confirmed a single Simon score proves universal self-control",
          "Lehtonen et al. proved speaking two languages damages prefrontal synapses",
          "Early positive claims faced multi-task Measurement audits and Bias/Causality meta-corrections",
        ],
        answerIndex: 3,
        hints: [
          "Trace the chronological arc: initial positive small-sample claims → multi-task replication failure → 152-study bias-adjusted meta-analysis.",
          "Link Paap & Greenberg to **Measurement** (convergent validity) and Lehtonen et al. to **Bias** (publication bias) and **Causality** (SES confounds).",
        ],
        explanation:
          "Early positive findings (Bialystok et al.) prompted rigorous multi-task replications exposing poor convergent **Measurement** validity (Paap & Greenberg, 2013) and a 152-study meta-analysis revealing that correcting **publication Bias** and **SES/immigrant Causality confounds** shrinks domain-general bilingual EF advantages to near zero (Lehtonen et al., 2018). Claiming Lehtonen showed bilingualism *harms* the brain confuses a null domain-general EF difference with cognitive impairment.",
      },
    ],
  },
];

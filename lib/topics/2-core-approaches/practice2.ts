import type { MarkBand, Paper } from "../../types.ts";

// Reusable IB-aligned analytical markband templates for FA 2027 written responses (2–6 marks).
const BANDS_2: MarkBand[] = [
  { band: "0", marks: [0, 0], descriptor: "Response does not reach a standard described by the descriptors below." },
  {
    band: "1",
    marks: [1, 1],
    descriptor: "Accurate identification of one core point or partial distinction without complete accuracy or supporting example.",
    indicators: ["Correctly outlines one half of the distinction or concept"],
  },
  {
    band: "2",
    marks: [2, 2],
    descriptor: "Clear, accurate, and concise response addressing both required elements with precise psychological terminology.",
    indicators: ["Accurately contrasts or outlines both required elements", "Uses precise IB terminology/examples"],
  },
];

const BANDS_3: MarkBand[] = [
  { band: "0", marks: [0, 0], descriptor: "Response does not reach a standard described by the descriptors below." },
  {
    band: "1",
    marks: [1, 1],
    descriptor: "Basic recall of isolated terminology with significant omissions or inaccuracies.",
    indicators: ["Names relevant model/terms superficially"],
  },
  {
    band: "2",
    marks: [2, 2],
    descriptor: "Mostly accurate explanation covering two key elements cleanly, with one component incomplete or imprecise.",
    indicators: ["Accurate core definitions", "Minor gap in quantitative benchmark or study linkage"],
  },
  {
    band: "3",
    marks: [3, 3],
    descriptor: "Complete, well-structured explanation accurately specifying all three required elements with exact terminology.",
    indicators: ["Covers all three analytical points with precision"],
  },
];

const BANDS_4: MarkBand[] = [
  { band: "0", marks: [0, 0], descriptor: "Response does not reach a standard described by the descriptors below." },
  {
    band: "1–2",
    marks: [1, 2],
    descriptor: "Partial knowledge of the psychological theory or mechanism; empirical link is vague, absent, or weakly connected to the prompt.",
    indicators: ["Identifies the relevant approach/term", "Limited mechanism detail or missing study link"],
  },
  {
    band: "3–4",
    marks: [3, 4],
    descriptor: "Accurate, clear explanation of the psychological mechanism explicitly supported by appropriate empirical evidence and precise terminology.",
    indicators: ["Explains *how* the mechanism operates", "Links a named study's findings directly to the prompt"],
  },
];

const BANDS_5: MarkBand[] = [
  { band: "0", marks: [0, 0], descriptor: "Response does not reach a standard described by the descriptors below." },
  {
    band: "1–2",
    marks: [1, 2],
    descriptor: "Descriptive outline with basic terminology and weak connection to empirical research or the command term.",
    indicators: ["Basic definitions only", "Study or evaluation underdeveloped"],
  },
  {
    band: "3–4",
    marks: [3, 4],
    descriptor: "Clear, accurate psychological knowledge supported by empirical evidence and developing analytical/conceptual engagement.",
    indicators: ["Accurate mechanisms and study findings", "Begins to address conceptual nuance or critique"],
  },
  {
    band: "5",
    marks: [5, 5],
    descriptor: "Thorough, focused response cleanly integrating mechanisms, named empirical studies, and sharp conceptual evaluation.",
    indicators: ["All five analytical elements clearly substantiated", "Explicit Core Concept integration"],
  },
];

const BANDS_6: MarkBand[] = [
  { band: "0", marks: [0, 0], descriptor: "Response does not reach a standard described by the descriptors below." },
  {
    band: "1–2",
    marks: [1, 2],
    descriptor: "Descriptive outline with superficial terminology; little connection between theory, empirical study, and the command term.",
    indicators: ["Basic definitions only", "Study described without linking to the psychological principle"],
  },
  {
    band: "3–4",
    marks: [3, 4],
    descriptor: "Clear knowledge and understanding with accurate empirical support; some analysis or evaluation, though underdeveloped or uneven.",
    indicators: ["Accurate mechanism + named study findings", "Begins to apply a Core Concept or methodological critique"],
  },
  {
    band: "5–6",
    marks: [5, 6],
    descriptor: "Focused, well-structured, and critical response integrating precise mechanisms, relevant research, and explicit conceptual evaluation.",
    indicators: ["Explicitly addresses the command term throughout", "Weaves Core Concept evaluation into findings cleanly"],
  },
];

export const morePapers: Paper[] = [
  // ===========================================================================
  // WRITTEN PAPER 3 — BIOLOGICAL & COGNITIVE FOUNDATIONS (10 Qs, 2–6 marks)
  // ===========================================================================
  {
    id: "2-core-approaches-p3",
    title: "Written Paper 3 — Biological & Cognitive Foundations",
    level: "SL",
    questions: [
      {
        id: "2-core-approaches-p3-q01",
        kind: "written",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "biological-approach",
        marks: 2,
        markbands: BANDS_2,
        strategy: "Contrast net postsynaptic effect of agonists vs antagonists and attach one named drug to each",
        question:
          "Distinguish between a synaptic **agonist** and a synaptic **antagonist**, giving **one named exogenous example** of each. *(2 marks)*",
        modelAnswer:
          "A synaptic agonist amplifies postsynaptic firing either by mimicking a native neurotransmitter at receptor sites or by increasing its cleft availability (for example, SSRIs such as fluoxetine block serotonin reuptake transporters, or L-DOPA boosts dopamine signalling). By contrast, a synaptic antagonist binds to postsynaptic receptors without activating them — blocking the endogenous neurotransmitter and dampening postsynaptic firing (for example, scopolamine blocking muscarinic acetylcholine receptors or haloperidol blocking dopamine D2 receptors).",
        markScheme: [
          {
            point: "Accurately defines an agonist (mimics NT or increases cleft availability to amplify postsynaptic firing) with a valid example (SSRIs/fluoxetine, L-DOPA, cocaine).",
            keywords: ["amplifies", "mimicking", "reuptake", "ssris", "fluoxetine", "l-dopa"],
          },
          {
            point: "Accurately defines an antagonist (occupies/blocks receptors without activation, reducing postsynaptic firing) with a valid example (scopolamine, haloperidol).",
            keywords: ["dampening", "blocking", "scopolamine", "haloperidol", "muscarinic"],
          },
        ],
        commonError:
          "Misclassifying SSRIs as antagonists simply because the name contains the word 'inhibitor', forgetting that blocking presynaptic reuptake increases postsynaptic serotonin activation.",
        hints: [
          "Focus on the *net effect* at the postsynaptic membrane (increases firing vs decreases firing), and pair each class with a drug from the neurotransmitter table.",
        ],
      },
      {
        id: "2-core-approaches-p3-q02",
        kind: "written",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Outline",
        guideRef: "cognitive-memory-schemas",
        marks: 3,
        markbands: BANDS_3,
        strategy: "Specify coding, capacity, and duration cleanly across Sensory Register, STM, and LTM",
        question:
          "Outline the three structural stores of **Atkinson & Shiffrin's (1968) Multi-Store Model** by identifying each store's primary **coding**, **capacity**, and **duration**. *(3 marks)*",
        modelAnswer:
          "First, the Sensory Register uses modality-specific coding (iconic visual and echoic auditory), holds a very large capacity, and lasts roughly 0.25 to 2 seconds unless selective attention moves input forward. Second, Short-Term Memory relies primarily on acoustic coding, has a limited capacity of 7 ± 2 chunks (Miller, 1956), and retains information for about 18 to 30 seconds without maintenance rehearsal. Third, Long-Term Memory relies primarily on semantic coding (meaning), possesses an effectively unlimited capacity, and can endure up to a lifetime.",
        markScheme: [
          {
            point: "Accurately outlines the Sensory Register (modality-specific iconic/echoic coding, very large capacity, ~0.25–2 s duration).",
            keywords: ["modality-specific", "iconic", "echoic", "0.25", "sensory register"],
          },
          {
            point: "Accurately outlines Short-Term Memory (acoustic coding, 7 ± 2 chunks capacity, ~18–30 s duration).",
            keywords: ["acoustic", "chunks", "18", "30 seconds", "miller"],
          },
          {
            point: "Accurately outlines Long-Term Memory (semantic coding, effectively unlimited capacity, up to a lifetime).",
            keywords: ["semantic", "unlimited", "lifetime", "meaning"],
          },
        ],
        commonError:
          "Swapping acoustic coding (STM) with semantic coding (LTM), or omitting the duration/capacity benchmarks (~0.25–2 s, 7 ± 2 chunks, ~18–30 s).",
        hints: [
          "Dedicate one clear sentence to each store — Sensory Register, STM, and LTM — naming coding, capacity, and duration for all three.",
        ],
      },
      {
        id: "2-core-approaches-p3-q03",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "biological-approach",
        marks: 4,
        markbands: BANDS_4,
        strategy: "Define endocrine pathway → specify hormone mechanism → cite Newcomer (1999), Cahill & McGaugh (1995), or Kosfeld (2005)",
        question:
          "Explain how **one hormone** modulates human memory or social behaviour, supporting your response with **one empirical study**. *(4 marks — IB Paper 1 Section A SAQ)*",
        modelAnswer:
          "Hormones are chemical messengers secreted by endocrine glands into the bloodstream, producing slower and broader systemic modulation than synaptic neurotransmitters. Cortisol is secreted by the adrenal cortex via the HPA axis during stress to mobilize glucose; however, because the hippocampus contains dense glucocorticoid receptors, prolonged elevated cortisol disrupts hippocampal consolidation and declarative memory retrieval. In Newcomer et al. (1999), healthy adult volunteers were randomly assigned in a double-blind placebo-controlled experiment to receive high-dose synthetic cortisol, low-dose cortisol, or a placebo tablet for four days before completing verbal paragraph-recall tests. Participants in the high-dose cortisol condition recalled significantly fewer declarative paragraph details than both low-dose and placebo controls, though performance recovered once cortisol levels returned to baseline — demonstrating causal hormonal disruption of declarative memory.",
        markScheme: [
          {
            point: "Defines hormones accurately as endocrine bloodstream messengers acting more slowly/broadly than neurotransmitters.",
            keywords: ["endocrine", "bloodstream", "slower", "glands"],
          },
          {
            point: "Explains the physiological mechanism of one named hormone (cortisol/HPA→hippocampus, adrenaline/SAM→amygdala, or oxytocin/pituitary→amygdala/trust).",
            keywords: ["cortisol", "adrenal", "hippocampus", "glucocorticoid", "adrenaline", "amygdala", "oxytocin"],
          },
          {
            point: "Accurately outlines the experimental procedure of one matching study (Newcomer 1999, Cahill & McGaugh 1995, or Kosfeld 2005 / Baumgartner 2008).",
            keywords: ["newcomer", "four days", "paragraph", "placebo", "cahill", "kosfeld", "baumgartner"],
          },
          {
            point: "Links the empirical finding explicitly back to how the hormone modulates memory or social behaviour.",
            keywords: ["declarative", "recalled", "fewer", "baseline", "consolidation", "trust", "betrayal"],
          },
        ],
        commonError:
          "Writing about a fast synaptic neurotransmitter (such as acetylcholine or serotonin) instead of an endocrine bloodstream hormone (cortisol, adrenaline, or oxytocin).",
        hints: [
          "Make sure you choose a *hormone* (cortisol, adrenaline, or oxytocin) rather than a neurotransmitter.",
          "Explain *how* the hormone acts on a target brain region (e.g. cortisol on hippocampal receptors in Newcomer et al., 1999) before giving the study results.",
        ],
      },
      {
        id: "2-core-approaches-p3-q04",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "biological-approach",
        marks: 4,
        markbands: BANDS_4,
        strategy: "Define G×E interaction → explain 5-HTT alleles → outline Caspi et al. (2003) longitudinal data → refute determinism",
        question:
          "Explain how **Caspi et al.'s (2003)** research on the **5-HTT** gene supports a **Gene × Environment (G×E) interaction** model of depression rather than genetic determinism. *(4 marks)*",
        modelAnswer:
          "A Gene × Environment (G×E) interaction proposes that inherited DNA variants create probabilistic vulnerability whose behavioural expression depends on environmental stressors, refuting genetic determinism. The 5-HTT gene regulates the serotonin transporter protein responsible for synaptic serotonin reuptake, occurring in short and long allelic forms. In a longitudinal cohort study tracking 847 New Zealanders into adulthood, Caspi et al. (2003) genotyped participants for 5-HTT alleles and recorded severe stressful life events alongside clinical depressive episodes. Carriers of one or two short alleles showed sharply elevated depression rates only when exposed to multiple severe stressors, whereas short-allele carriers experiencing low stress showed no elevated risk — proving that genetic predisposition interacts dynamically with life adversity rather than determining depression automatically.",
        markScheme: [
          {
            point: "Defines G×E interaction as probabilistic genetic vulnerability activated by environmental stressors (contrasting genetic determinism).",
            keywords: ["probabilistic", "vulnerability", "adversity", "determinism", "stressors"],
          },
          {
            point: "Identifies the biological role of the 5-HTT gene (serotonin transporter regulating synaptic reuptake; short vs long alleles).",
            keywords: ["serotonin transporter", "reuptake", "short", "long", "alleles"],
          },
          {
            point: "Accurately outlines Caspi et al.'s (2003) longitudinal cohort study of 847 New Zealanders measuring life stress and depression.",
            keywords: ["longitudinal", "847", "new zealanders", "cohort", "genotyped"],
          },
          {
            point: "Explains the core interaction result: short alleles elevated depression risk *only* after multiple severe stressors, not under low stress.",
            keywords: ["only", "multiple severe", "low stress", "elevated", "dynamically"],
          },
        ],
        commonError:
          "Claiming that carrying the short 5-HTT allele directly causes depression by itself, rather than emphasizing that short-allele carriers without severe stressors had normal low rates.",
        hints: [
          "State what protein the 5-HTT gene codes for (serotonin transporter) and distinguish short versus long alleles.",
          "Highlight the crucial comparison: short-allele carriers under *high stress* versus short-allele carriers under *low stress*.",
        ],
      },
      {
        id: "2-core-approaches-p3-q05",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Compare",
        guideRef: "biological-approach",
        marks: 4,
        markbands: BANDS_4,
        strategy: "Compare static anatomy vs live BOLD activity, link spatial/temporal Measurement traits, and cite one MRI/fMRI study",
        question:
          "Compare **structural MRI** and **functional MRI (fMRI)** in psychological research, referring to the Core Concept of **Measurement** and **one empirical study**. *(4 marks)*",
        modelAnswer:
          "Both structural MRI and fMRI are non-invasive neuroimaging tools using strong magnetic fields rather than ionizing radiation to provide high spatial resolution of cortical and subcortical brain regions. However, they differ fundamentally in what they measure: structural MRI captures static high-resolution anatomy such as regional grey-matter volume, whereas fMRI tracks dynamic blood-oxygen-level-dependent (BOLD) haemodynamic changes to infer neural activation while a participant performs a live cognitive or emotional task. For instance, Draganski et al. (2004) used longitudinal structural MRI to document grey-matter expansion in visual-motion area V5/hMT after juggling practice, while Antonova et al. (2011) used fMRI to show reduced hippocampal BOLD activity during VR spatial encoding under scopolamine. From a Measurement perspective, fMRI introduces an indirect blood-flow signal that lags neural activity by ~4–6 seconds and remains correlational unless paired with an experimental manipulation.",
        markScheme: [
          {
            point: "Identifies a valid similarity (both are non-invasive magnetic-field neuroimaging tools offering strong spatial resolution).",
            keywords: ["non-invasive", "magnetic", "spatial resolution", "radiation"],
          },
          {
            point: "Contrasts what each measures: structural MRI captures static anatomy/grey-matter volume vs fMRI tracking live BOLD blood-oxygen activity.",
            keywords: ["static", "grey-matter", "bold", "blood-oxygen", "haemodynamic"],
          },
          {
            point: "Integrates at least one accurate empirical study linking the technique to its measured outcome (e.g. Maguire 2000 / Draganski 2004 / Antonova 2011 / Zhu 2007).",
            keywords: ["draganski", "maguire", "antonova", "v5", "hippocampal", "zhu"],
          },
          {
            point: "Applies Measurement explicitly (indirect BOLD signal lagging neural activity by ~4–6 s, statistical thresholding, or correlational nature without IV manipulation).",
            keywords: ["lag", "4–6", "seconds", "indirect", "correlational", "temporal"],
          },
        ],
        commonError:
          "Only listing differences without stating a similarity (violating the IB command term 'Compare'), or claiming MRI exposes participants to harmful X-ray radiation.",
        hints: [
          "For 'Compare', include *both* a shared methodological strength and a sharp contrast in what each scan measures.",
          "Include an explicit **Measurement** detail for fMRI (BOLD indirect blood flow, lagging neural activity by ~4–6 s) alongside a named study.",
        ],
      },
      {
        id: "2-core-approaches-p3-q06",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "cognitive-memory-schemas",
        marks: 4,
        markbands: BANDS_4,
        strategy: "Explain U-shaped immediate curve → explain 30 s counting distractor → link selective loss of recency to distinct STM & LTM",
        question:
          "Explain how **Glanzer & Cunitz's (1966)** serial-position experiment provides empirical support for **Atkinson & Shiffrin's Multi-Store Model**. *(4 marks)*",
        modelAnswer:
          "In Glanzer and Cunitz (1966), participants heard a 15-word list and completed free recall either immediately or after a 30-second backwards-counting distractor task. During immediate free recall, participants produced a U-shaped curve: early words showed high recall (the primacy effect) because they received ample maintenance rehearsal to transfer into Long-Term Memory, while final words also showed strong recall (the recency effect) because they remained active in Short-Term Memory, leaving middle words poorly remembered. Crucially, inserting the 30-second counting delay blocked rehearsal and exceeded STM's ~18–30 second duration, wiping out the recency effect while leaving the primacy effect intact. This selective elimination of recency without harming primacy confirmed that STM and LTM operate as structurally separate memory stores.",
        markScheme: [
          {
            point: "Outlines the experimental conditions (15-word list free recall immediately vs after a 30-second backwards-counting distractor).",
            keywords: ["15-word", "30-second", "counting", "distractor", "free recall"],
          },
          {
            point: "Explains the primacy effect (early words rehearsed sufficiently to transfer into LTM).",
            keywords: ["primacy", "early", "rehearsal", "transfer", "long-term"],
          },
          {
            point: "Explains the recency effect (final words still active inside limited-duration STM during immediate recall).",
            keywords: ["recency", "final", "active", "short-term", "u-shaped"],
          },
          {
            point: "Links the selective disappearance of recency after the 30 s delay (while primacy survives) directly to proving separate STM and LTM stores.",
            keywords: ["wiping out", "intact", "separate", "18–30", "selective"],
          },
        ],
        commonError:
          "Saying the 30-second counting delay erased *both* primacy and recency, or reversing which end of the word list reflects STM versus LTM.",
        hints: [
          "Explain why *both* ends of the list are remembered well in immediate recall (primacy = LTM, recency = STM).",
          "Then explain why a 30-second counting task specifically wipes out recency while leaving primacy unaffected.",
        ],
      },
      {
        id: "2-core-approaches-p3-q07",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Apply",
        guideRef: "cognitive-memory-schemas",
        marks: 4,
        markbands: BANDS_4,
        strategy: "Define schema reconstruction → apply levelling, sharpening & assimilation concretely using Bartlett (1932)",
        question:
          "Apply **Bartlett's (1932)** three reconstructive distortion processes — **levelling**, **sharpening**, and **assimilation** — to explain why repeated retellings of an unfamiliar narrative systematically change over time. *(4 marks)*",
        modelAnswer:
          "Bartlett argued that memory is actively reconstructed using stored cultural schemas rather than replayed verbatim like video footage, causing systematic bias across repeated reproductions. First, through levelling, narrators shorten the tale and drop unfamiliar or peripheral elements — just as British university students in The War of the Ghosts omitted supernatural threads so recalls shrank from roughly 330 words to under 150 words. Second, through sharpening, speakers selectively highlight, elaborate, or exaggerate specific memorable or dramatic details that anchor their storyline. Third, through assimilation (cultural rationalization), narrators replace culturally foreign concepts with familiar schema equivalents — such as transforming 'canoes' into 'boats' and 'hunting seals' into 'going fishing' — making the narrative coherent with their own cultural expectations.",
        markScheme: [
          {
            point: "Frames memory as active schema-driven reconstruction (not literal video playback), linking to systematic Bias.",
            keywords: ["reconstructed", "schemas", "verbatim", "video", "bias"],
          },
          {
            point: "Accurately applies levelling (shortening story / omitting unfamiliar details, e.g. ~330 words shrinking under 150 in War of the Ghosts).",
            keywords: ["shorten", "omitted", "supernatural", "330", "150", "peripheral"],
          },
          {
            point: "Accurately applies sharpening (emphasizing, highlighting, or exaggerating selected salient details).",
            keywords: ["highlight", "exaggerate", "dramatic", "memorable", "elaborate"],
          },
          {
            point: "Accurately applies assimilation / rationalization (replacing unfamiliar cultural concepts with familiar equivalents such as canoes→boats / hunting seals→going fishing).",
            keywords: ["rationalization", "canoes", "boats", "seals", "fishing", "equivalents"],
          },
        ],
        commonError:
          "Mixing up levelling (deleting/shortening) with assimilation (swapping unfamiliar cultural terms for familiar ones), or forgetting concrete War of the Ghosts examples.",
        hints: [
          "Anchor your response in Schema Theory's core claim that memory is *reconstructive*, not photographic.",
          "Give a clear definition AND a concrete narrative example (from *The War of the Ghosts*) for levelling, sharpening, and assimilation.",
        ],
      },
      {
        id: "2-core-approaches-p3-q08",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "cognitive-thinking-biases",
        marks: 5,
        markbands: BANDS_5,
        strategy: "Contrast recall fluency vs prototype similarity → pair 1973 letter-K & 1983 Linda studies → tie explicitly to Bias",
        question:
          "Distinguish between the **availability heuristic** and the **representativeness heuristic**, supporting each with **one study by Tversky & Kahneman** and explaining how each produces systematic **Bias**. *(5 marks)*",
        modelAnswer:
          "Both heuristics are fast System 1 mental shortcuts that save cognitive effort at the cost of predictable statistical Bias, yet they rely on different judgment cues. The availability heuristic estimates probability or frequency by how rapidly and vividly examples can be retrieved from memory; in Tversky and Kahneman (1973), most participants falsely judged English words starting with K to be more common than words with K in the third position (despite third-letter K words being twice as common) because initial-letter examples come to mind far more easily. By contrast, the representativeness heuristic estimates probability by how closely a person or event resembles a mental stereotype while neglecting objective base rates. In Tversky and Kahneman's (1983) Linda problem, 85% judged 'bank teller and active feminist' more probable than 'bank teller' alone because Linda's sketch matched a feminist prototype — violating the mathematical conjunction rule P(A ∩ B) <= P(A) and committing the conjunction fallacy. Thus availability is biased by memory salience and media vividness, whereas representativeness is biased by stereotype similarity and base-rate neglect.",
        markScheme: [
          {
            point: "Defines the availability heuristic via ease/vividness of recalling examples from memory.",
            keywords: ["vividly", "retrieved", "come to mind", "salience", "recall"],
          },
          {
            point: "Supports availability accurately with Tversky & Kahneman (1973) letter-K frequency task (1st-letter vs 3rd-letter K, 2× more common).",
            keywords: ["1973", "third", "twice", "letter", "starting with k"],
          },
          {
            point: "Defines the representativeness heuristic via prototype/stereotype matching while ignoring statistical base rates.",
            keywords: ["stereotype", "prototype", "base rates", "base-rate", "resembles"],
          },
          {
            point: "Supports representativeness with Tversky & Kahneman (1983) Linda problem (85%, conjunction fallacy violating P(A ∩ B) <= P(A)).",
            keywords: ["1983", "linda", "85%", "conjunction fallacy", "bank teller"],
          },
          {
            point: "Explicitly contrasts the distinct mechanisms of Bias produced by each shortcut (memory retrieval fluency vs prototype/base-rate distortion).",
            keywords: ["fluency", "shortcuts", "statistical", "vividness", "neglect"],
          },
        ],
        commonError:
          "Treating availability and representativeness as interchangeable, or citing the Linda problem as an example of the availability heuristic instead of representativeness.",
        hints: [
          "Memory check: **Availability** = ease of retrieving vivid instances (1973 letter-K task); **Representativeness** = matching a stereotype while ignoring base rates (1983 Linda problem).",
          "Close with a direct sentence contrasting the *type of systematic Bias* generated by each heuristic.",
        ],
      },
      {
        id: "2-core-approaches-p3-q09",
        kind: "written",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "biological-approach",
        marks: 6,
        markbands: BANDS_6,
        strategy: "Explain evolutionary adaptation logic → apply Fessler et al. (2005) → critique falsifiability, Causality & proximal/cultural alternatives",
        question:
          "Evaluate **evolutionary explanations** of human behaviour using **Fessler et al. (2005)**, referring explicitly to the Core Concepts of **Causality** and **Measurement**. *(6 marks)*",
        modelAnswer:
          "Evolutionary psychology proposes that psychological traits and emotional responses persisted via natural selection because they enhanced survival or reproductive fitness in ancestral environments. A notable empirical illustration is Fessler et al. (2005), who surveyed pregnant women across trimesters and found significantly heightened pathogen-disgust sensitivity during the first trimester — the exact developmental window when maternal immunity is suppressed and the embryo is most vulnerable to foodborne pathogens. A strength of this evolutionary framework is that it generates testable directional predictions linking biological vulnerability to adaptive behavioural avoidance.\n\nHowever, evolutionary accounts face severe Causality and Measurement limitations. Because researchers cannot experimentally manipulate ancestral selection pressures across prehistoric environments, evolutionary claims rely on post-hoc correlational inference and are notoriously difficult to falsify. Moreover, self-report disgust questionnaires introduce subjective Measurement bias and cannot rule out alternative proximal explanations — such as heightened nausea being a non-adaptive side effect of early-pregnancy hormonal surges or culturally transmitted food taboos. Consequently, while Fessler et al. (2005) offers a compelling adaptive hypothesis, evolutionary explanations must be evaluated cautiously alongside proximal physiological and sociocultural evidence.",
        markScheme: [
          {
            point: "Explains the core premise of evolutionary psychology (adaptive traits enhancing survival/reproductive fitness via natural selection).",
            keywords: ["natural selection", "survival", "reproductive fitness", "ancestral"],
          },
          {
            point: "Accurately outlines Fessler et al. (2005) findings (elevated pathogen-disgust sensitivity in first-trimester pregnancy protecting vulnerable embryo).",
            keywords: ["first trimester", "disgust", "pathogen", "embryo", "immunity"],
          },
          {
            point: "Identifies a genuine strength (generates coherent, testable predictions linking biology and protective behaviour).",
            keywords: ["testable", "predictions", "avoidance", "strength"],
          },
          {
            point: "Evaluates Causality limitation: ancestral environments cannot be manipulated experimentally, creating post-hoc correlational inference.",
            keywords: ["manipulate", "post-hoc", "correlational", "prehistoric"],
          },
          {
            point: "Evaluates Measurement limitation: difficult to falsify scientifically and relies on self-report disgust scales.",
            keywords: ["falsify", "self-report", "questionnaires", "subjective"],
          },
          {
            point: "Proposes plausible alternative proximal/sociocultural explanations (non-adaptive hormonal side effects or cultural food taboos) in a balanced conclusion.",
            keywords: ["proximal", "hormonal", "taboos", "sociocultural", "side effect"],
          },
        ],
        commonError:
          "Only describing Fessler et al. (2005) without evaluating falsifiability (**Measurement**) or explaining why ancestral selection cannot be tested experimentally (**Causality**).",
        hints: [
          "Present the evolutionary rationale and Fessler et al.'s (2005) first-trimester disgust finding as a strength first.",
          "Then evaluate **Causality** (impossible to manipulate ancestral environments) and **Measurement** (falsifiability + self-report scales + proximal hormonal/cultural alternatives).",
        ],
      },
      {
        id: "2-core-approaches-p3-q10",
        kind: "written",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Evaluate",
        guideRef: "cognitive-thinking-biases",
        marks: 6,
        markbands: BANDS_6,
        strategy: "Define anchoring & insufficient adjustment → pair Tversky & Kahneman (1974) + Englich et al. (2006) → weigh lab vs real-world Bias & Responsibility",
        question:
          "Evaluate the role of **anchoring bias** in human judgement by integrating **Tversky & Kahneman (1974)** and **Englich et al. (2006)** with the Core Concepts of **Bias** and **Responsibility**. *(6 marks — HL Evaluation)*",
        modelAnswer:
          "Anchoring and adjustment is a System 1 heuristic in which decision-makers rely disproportionately on an initial reference number — even a patently arbitrary one — and adjust insufficiently away from it, generating systematic numerical Bias. In Tversky and Kahneman's (1974) classic laboratory experiment, participants spun a rigged wheel of fortune landing on 10 or 65 before estimating the percentage of African nations in the United Nations; medians shifted sharply from 25% to 45% (a 20 percentage-point gap). Although critics argued this artificial trivia task with university novices lacked ecological validity, Englich et al. (2006) powerfully addressed that limitation by showing that experienced German trial judges who rolled rigged dice showing 3 or 9 assigned significantly longer criminal prison sentences after rolling 9.\n\nNonetheless, anchoring is moderated by contextual boundaries: domain familiarity, explicit accountability, and deliberate System 2 scrutiny can narrow anchor distortion, and experimental sentencing vignettes still omit multi-judge deliberation and real courtroom appeals. From a Responsibility standpoint, demonstrating that irrelevant numbers sway trained legal experts compels justice systems, clinicians, and regulators to build institutional safeguards — such as structured sentencing guidelines, transparent base-rate checklists, and blinding evaluators to arbitrary opening demands.",
        markScheme: [
          {
            point: "Accurately defines anchoring and insufficient adjustment as a System 1 source of numerical Bias.",
            keywords: ["system 1", "arbitrary", "insufficiently", "reference number"],
          },
          {
            point: "Cites Tversky & Kahneman (1974) wheel-of-fortune study accurately (10 vs 65 → 25% vs 45% African UN nations).",
            keywords: ["wheel", "10", "65", "25%", "45%", "african"],
          },
          {
            point: "Evaluates lab ecological validity critique and explains how Englich et al. (2006) German judges + loaded dice (3 vs 9) strengthens real-world transfer.",
            keywords: ["ecological validity", "german", "judges", "dice", "sentences"],
          },
          {
            point: "Identifies nuanced limitations/moderators (vignettes lack multi-judge appeals; deliberate System 2 accountability/expertise can reduce anchoring).",
            keywords: ["vignettes", "deliberation", "system 2", "accountability", "moderated"],
          },
          {
            point: "Connects anchoring explicitly to systemic/legal Responsibility (structured sentencing guidelines, checklists, or blinding arbitrary opening anchors).",
            keywords: ["guidelines", "safeguards", "checklists", "blinding", "justice"],
          },
          {
            point: "Synthesizes both studies coherently into a balanced evaluative argument rather than isolated descriptions.",
            keywords: ["addressed", "limitation", "boundaries", "trained"],
          },
        ],
        commonError:
          "Summarizing both studies back-to-back without explaining *how* Englich et al. (2006) overcomes the ecological-validity critique of the wheel-of-fortune lab task or omitting concrete legal **Responsibility** reforms.",
        hints: [
          "Link the two studies as an evaluative dialogue: Tversky & Kahneman (1974) establishes the lab effect (25% vs 45%), then Englich et al. (2006) tests whether real experts (German judges) remain vulnerable.",
          "Include moderating limits (vignette realism / System 2 checks) and close with concrete institutional **Responsibility** safeguards.",
        ],
      },
    ],
  },

  // ===========================================================================
  // WRITTEN PAPER 4 — COGNITIVE CONTROL, SOCIOCULTURAL & INTEGRATION (10 Qs, 2–6 marks)
  // ===========================================================================
  {
    id: "2-core-approaches-p4",
    title: "Written Paper 4 — Cognitive Control, Sociocultural Processes & Integration",
    level: "SL",
    questions: [
      {
        id: "2-core-approaches-p4-q01",
        kind: "written",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Outline",
        guideRef: "cognitive-thinking-biases",
        marks: 2,
        markbands: BANDS_2,
        strategy: "State the four-card result (<10% turn E & 7) and contrast verification vs falsification",
        question:
          "Outline the key finding of **Wason's (1966) four-card selection task** and state what it reveals about **confirmation bias**. *(2 marks)*",
        modelAnswer:
          "When asked to test the rule 'If a card has a vowel on one side, it has an even number on the other' across cards showing E, K, 4, and 7, fewer than 10% of participants correctly turned E and 7 (the only checks capable of falsifying the rule); most mistakenly turned E and 4. This reveals confirmation bias because humans instinctively seek verifying instances that match the rule rather than hunting for disconfirming counter-examples.",
        markScheme: [
          {
            point: "Accurately states Wason's (1966) empirical finding (<10% correctly turn vowel + odd card E & 7; majority mistakenly turn E & 4).",
            keywords: ["10%", "vowel", "even", "7", "4"],
          },
          {
            point: "Explains the cognitive implication: seeking verifying evidence instead of attempting falsification / disconfirming tests.",
            keywords: ["verifying", "falsifying", "disconfirming", "counter-examples"],
          },
        ],
        commonError:
          "Incorrectly claiming that turning card E and card 4 is the right solution, falling into the exact verification trap Wason exposed.",
        hints: [
          "Recall which two cards test for *falsification* (vowel + odd number) versus which two cards most participants mistakenly pick.",
        ],
      },
      {
        id: "2-core-approaches-p4-q02",
        kind: "written",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "sociocultural-approach",
        marks: 3,
        markbands: BANDS_3,
        strategy: "Contrast motivation, task ambiguity, and compliance vs internalization across NSI and ISI",
        question:
          "Distinguish between **Normative Social Influence (NSI)** and **Informational Social Influence (ISI)** in conformity, referring to **Asch (1951)** or **Deutsch & Gerard (1955)**. *(3 marks)*",
        modelAnswer:
          "Deutsch and Gerard (1955) differentiated two social motives behind conformity. Normative Social Influence occurs when individuals yield to group pressure to gain social approval and avoid rejection, typically resulting in temporary public compliance even while privately disagreeing — as demonstrated in Asch's (1951) unambiguous line-length task where participants conformed on 32–37% of critical trials publicly yet conformed far less when writing answers privately. By contrast, Informational Social Influence occurs in ambiguous or uncertain situations where individuals assume the group possesses accurate knowledge, leading to genuine private internalization of the group's view.",
        markScheme: [
          {
            point: "Defines Normative Social Influence accurately (desire for approval / avoiding rejection → public compliance).",
            keywords: ["approval", "rejection", "compliance", "public"],
          },
          {
            point: "Defines Informational Social Influence accurately (ambiguous situation / desire to be right → private internalization).",
            keywords: ["ambiguous", "accurate", "internalization", "uncertain"],
          },
          {
            point: "Supports the distinction accurately with Asch (1951) (~32–37% public conformity on unambiguous lines) and/or Deutsch & Gerard (1955).",
            keywords: ["32", "unambiguous", "privately", "line-length"],
          },
        ],
        commonError:
          "Claiming Asch's (1951) line-matching study was ambiguous and primarily measured Informational Social Influence, when the lines were blatantly obvious (<1% error alone) and mainly triggered NSI.",
        hints: [
          "Contrast *fitting in* (NSI → public compliance) with *being right in uncertainty* (ISI → private internalization), and anchor NSI to Asch's obvious line trials.",
        ],
      },
      {
        id: "2-core-approaches-p4-q03",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "cognitive-memory-schemas",
        marks: 4,
        markbands: BANDS_4,
        strategy: "Explain Central Executive supervisory role → explain 2000 Episodic Buffer integration → evaluate Central Executive homunculus Measurement limit",
        question:
          "Explain the roles of the **Central Executive** and the **Episodic Buffer** in **Baddeley's (2000)** updated Working Memory Model, including **one Measurement limitation** of the Central Executive. *(4 marks)*",
        modelAnswer:
          "In Baddeley's updated Working Memory Model, the Central Executive acts as a modality-free, strictly limited-capacity attentional controller linked to prefrontal networks; it allocates cognitive resources to the slave subsystems, coordinates task switching, and inhibits irrelevant distractors. Because the original 1974 model could not explain how separate auditory and visual inputs merge into coherent memories or interact smoothly with Long-Term Memory, Baddeley (2000) added the Episodic Buffer — a limited-capacity multimodal integrator that binds verbal, visual, and chronological details into unified episodes linked directly to LTM. However, from a Measurement standpoint, the Central Executive remains the least precisely specified component: critics raise the 'homunculus' critique, arguing it functions like an unexplained mini-manager whose sub-processes are difficult to operationalize cleanly or falsify experimentally.",
        markScheme: [
          {
            point: "Accurately explains the Central Executive (modality-free limited-capacity attentional controller: resource allocation, task switching, inhibition).",
            keywords: ["modality-free", "attentional", "switching", "inhibits", "prefrontal"],
          },
          {
            point: "Identifies why Baddeley (2000) added the Episodic Buffer (original 1974 model lacked multimodal binding / direct LTM interface).",
            keywords: ["1974", "merge", "long-term memory", "ltm", "coherence"],
          },
          {
            point: "Explains the Episodic Buffer's function (limited-capacity multimodal integrator binding verbal, visual, and chronological details into episodes).",
            keywords: ["multimodal", "binds", "chronological", "episodes", "integrator"],
          },
          {
            point: "Evaluates the Measurement limitation of the Central Executive ('homunculus' critique — vague specification, hard to operationalize or falsify).",
            keywords: ["homunculus", "operationalize", "falsify", "vague", "unexplained"],
          },
        ],
        commonError:
          "Describing the Central Executive as a storage box for visual or acoustic memories (which belong to the slave systems) or forgetting to name the 'homunculus' operationalization critique.",
        hints: [
          "Remember that the Central Executive does *control/attention* (not modality-specific storage), whereas the Episodic Buffer (2000) is a *multimodal storage integrator*.",
          "For the **Measurement** critique, recall the 'homunculus' problem regarding how vague the Central Executive is to test falsifiably.",
        ],
      },
      {
        id: "2-core-approaches-p4-q04",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "sociocultural-approach",
        marks: 4,
        markbands: BANDS_4,
        strategy: "Outline Bandura (1965) 3 consequence conditions → show incentive reveal → link to Motivation & vicarious reinforcement",
        question:
          "Explain how **Bandura (1965)** distinguished between observational **acquisition (learning)** and **performance**, linking your explanation to **Social Cognitive Theory**. *(4 marks)*",
        modelAnswer:
          "In Social Cognitive Theory, observational learning requires four mediational stages: Attention, Retention, Motor Reproduction, and Motivation. In Bandura (1965), preschool children watched a film of an adult behaving aggressively toward a Bobo doll who was then either rewarded, punished, or given no consequence. Initially, children who witnessed vicarious punishment imitated significantly fewer aggressive acts spontaneously than those who saw the model rewarded or unpunished. Crucially, however, when the researcher subsequently offered all children direct positive incentives (such as juice and stickers) to show what the adult had done, children from the model-punished group immediately reproduced the aggressive behaviours at high levels. This proved that vicarious punishment had not prevented mental acquisition (Attention and Retention had occurred); rather, it had temporarily suppressed the Motivation mediator governing overt performance.",
        markScheme: [
          {
            point: "Situates acquisition vs performance within Bandura's ARRM cognitive mediational processes (Attention, Retention, Reproduction, Motivation).",
            keywords: ["attention", "retention", "reproduction", "motivation"],
          },
          {
            point: "Accurately outlines Bandura's (1965) three filmed consequence conditions (model rewarded, punished, or no consequence).",
            keywords: ["rewarded", "punished", "bobo", "consequence"],
          },
          {
            point: "Reports both key empirical outcomes: low spontaneous imitation after seeing punishment, followed by immediate full reproduction once incentives (juice/stickers) were offered.",
            keywords: ["spontaneously", "incentives", "juice", "stickers", "reproduced"],
          },
          {
            point: "Explicitly explains the theoretical conclusion: vicarious reinforcement/punishment modulates Motivation (performance) independently of mental retention (acquisition).",
            keywords: ["vicarious", "suppressed", "overt", "independently", "prevented"],
          },
        ],
        commonError:
          "Writing that children in the model-punished condition failed to learn the aggressive actions, missing the decisive post-incentive test that proved learning had already taken place.",
        hints: [
          "Describe what happened *before* incentives were offered AND what changed *after* juice/stickers were offered to the model-punished children.",
          "Tie mental storage to Attention/Retention (acquisition) and overt enactment to vicarious reinforcement and Motivation (performance).",
        ],
      },
      {
        id: "2-core-approaches-p4-q05",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "sociocultural-approach",
        marks: 4,
        markbands: BANDS_4,
        strategy: "Define enculturation → detail Odden & Rochat (2004) Samoan observational participation → evaluate naturalistic emic strength",
        question:
          "Explain how **Odden & Rochat (2004)** investigated **enculturation** in Samoa, and identify **one methodological strength** of their research through the Core Concept of **Perspective**. *(4 marks)*",
        modelAnswer:
          "Enculturation is the developmental process of acquiring and internalizing the norms, skills, and values of one's own heritage culture from childhood. Odden and Rochat (2004) conducted a longitudinal naturalistic observational study in a Samoan village to examine how children acquired two core cultural competencies: practical line-fishing skills and complex chief-system hierarchical rank etiquette. Rather than receiving formal step-by-step adult lectures, Samoan children mastered both domains predominantly through everyday observational participation — watching older peers and elders, experimenting independently, and absorbing social rank norms naturally through community immersion, aligning with Bandura's Social Cognitive Theory. Through the lens of Perspective, a major methodological strength is its naturalistic emic approach: studying authentic behaviour inside a non-WEIRD culture provides high ecological validity and counters Western cultural Bias about how childhood learning must occur.",
        markScheme: [
          {
            point: "Defines enculturation clearly as acquiring the norms/skills of one's own heritage culture from childhood.",
            keywords: ["heritage", "internalizing", "childhood", "own"],
          },
          {
            point: "Accurately outlines Odden & Rochat's (2004) longitudinal observation of Samoan children learning line-fishing and hierarchical rank etiquette.",
            keywords: ["line-fishing", "fishing", "rank", "hierarchical", "village"],
          },
          {
            point: "Explains the key finding: mastery emerged via observational participation with peers/elders rather than direct adult lecturing (linking SCT).",
            keywords: ["observational participation", "lectures", "elders", "bandura", "immersion"],
          },
          {
            point: "Evaluates one methodological strength linked to Perspective (emic non-WEIRD cultural insight, high ecological validity, countering WEIRD Bias).",
            keywords: ["emic", "non-weird", "ecological validity", "western", "bias"],
          },
        ],
        commonError:
          "Confusing enculturation (learning one's first/heritage culture) with acculturation (adapting to a second host culture after migration).",
        hints: [
          "Recall the two specific Samoan cultural domains Odden & Rochat tracked: practical *line-fishing* and social *hierarchical rank norms*.",
          "For **Perspective**, highlight *emic* non-WEIRD ecological validity contrasting with artificial Western lab studies.",
        ],
      },
      {
        id: "2-core-approaches-p4-q06",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "sociocultural-approach",
        marks: 4,
        markbands: BANDS_4,
        strategy: "Define agentic vs autonomous state → cite ≥2 Milgram situational shifts (65% → 47.5%, 20.5%, 10%) → connect to avoiding fundamental attribution error",
        question:
          "Explain how situational variations in **Milgram's (1963)** obedience experiments support the **agentic state** explanation and challenge the **fundamental attribution error**. *(4 marks)*",
        modelAnswer:
          "Milgram explained destructive obedience through the agentic shift: rather than acting in a self-directed autonomous state of personal moral accountability, individuals enter an agentic state in which they perceive themselves merely as instruments executing a legitimate authority's orders. In the baseline Yale University laboratory, 65% of ordinary male participants delivered the maximum labelled 450 V shock. Crucially, altering purely situational authority cues dramatically changed obedience within the same population: relocating to a rundown Bridgeport office reduced obedience to 47.5%, delivering commands remotely by telephone cut obedience to 20.5%, and introducing two disobedient rebel peers slashed obedience to just 10% by restoring autonomous social support. Because ordinary people obeyed or defied sharply depending on institutional prestige, proximity, and peer dissent, Milgram's variations refute the fundamental attribution error — the bias of blaming cruel behaviour solely on evil personality traits while overlooking powerful situational pressures.",
        markScheme: [
          {
            point: "Accurately defines the agentic state (viewing oneself as an authority's instrument, shedding personal responsibility) contrasted with the autonomous state.",
            keywords: ["autonomous", "instruments", "accountability", "legitimate authority"],
          },
          {
            point: "Reports Milgram's Yale baseline rate (65% reaching 450 V) alongside at least two accurate situational variation percentages (47.5% rundown office, 20.5% phone, or 10% rebel peers).",
            keywords: ["65%", "450", "47.5%", "20.5%", "10%"],
          },
          {
            point: "Explains *why* those shifts altered obedience (weakening perceived authority prestige/proximity or providing peer social support that broke the agentic state).",
            keywords: ["prestige", "proximity", "peers", "support", "restoring"],
          },
          {
            point: "Links situational power explicitly to refuting the fundamental attribution error (over-blaming internal personality/dispositions while ignoring context).",
            keywords: ["personality", "dispositions", "overlooking", "pressures", "cruel"],
          },
        ],
        commonError:
          "Citing only the 65% Yale baseline without reporting Milgram's situational variations (47.5%, 20.5%, 10%) that actually prove situational control over dispositional personality.",
        hints: [
          "Contrast the **agentic state** with the **autonomous state**, then cite exact percentages from at least two Milgram variations (rundown office 47.5%, telephone 20.5%, rebel peers 10%).",
          "Define the **fundamental attribution error** explicitly to show why dispositional explanations fail.",
        ],
      },
      {
        id: "2-core-approaches-p4-q07",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "cognitive-memory-schemas",
        marks: 5,
        markbands: BANDS_5,
        strategy: "State Loftus & Palmer (1974) lab findings → critique ecological validity → contrast with Yuille & Cutshall (1986) → apply forensic Responsibility",
        question:
          "Evaluate the **ecological validity** of **Loftus & Palmer's (1974)** misinformation research by contrasting it with **Yuille & Cutshall (1986)**, and explain **one legal Responsibility implication**. *(5 marks)*",
        modelAnswer:
          "In Loftus and Palmer (1974), university participants watched brief car-crash videos and heard leading verbs: 'smashed' produced a mean estimate of 40.8 mph versus 31.8 mph for 'contacted', and one week later 32% of the 'smashed' group falsely recalled broken glass compared with 14% for 'hit' and 12% for controls. While this laboratory design established strong causal control over post-event misinformation Bias, it suffered low ecological validity: watching short video clips carried no genuine emotional arousal, personal threat, or real legal consequences. Challenging that lab generalization, Yuille and Cutshall (1986) interviewed real eyewitnesses to a fatal armed robbery outside a gun shop four months later and found witnesses remained highly accurate on central details and resisted two misleading questions inserted by researchers — showing high-salience real events can buffer memory against suggestibility. Nevertheless, because peripheral details and stressed witnesses remain vulnerable, the Core Concept of Responsibility has motivated police forces to replace leading interrogations with open-ended Cognitive Interviews and double-blind photo line-ups to prevent wrongful convictions.",
        markScheme: [
          {
            point: "Accurately summarizes Loftus & Palmer's (1974) findings (40.8 vs 31.8 mph; 32% vs 14%/12% broken glass) and strong internal control.",
            keywords: ["40.8", "31.8", "32%", "broken glass", "causal"],
          },
          {
            point: "Identifies concrete ecological validity limitations of Loftus & Palmer's lab video clips (lack of real emotional arousal, stress, or consequences).",
            keywords: ["video", "arousal", "consequences", "threat", "university"],
          },
          {
            point: "Accurately contrasts with Yuille & Cutshall (1986) real-world armed-robbery witnesses (high accuracy after four months and resistance to misleading questions).",
            keywords: ["robbery", "four months", "accurate", "resisted", "gun shop"],
          },
          {
            point: "Synthesizes a balanced ecological judgement (real-world salience buffers central memory without disproving suggestibility for weaker/peripheral traces).",
            keywords: ["central", "peripheral", "buffer", "salience", "suggestibility"],
          },
          {
            point: "Explains a concrete forensic Responsibility reform (Cognitive Interview, non-leading open prompts, or double-blind photo line-ups).",
            keywords: ["cognitive interview", "double-blind", "line-ups", "wrongful", "open-ended"],
          },
        ],
        commonError:
          "Claiming either that Loftus & Palmer proves all eyewitnesses are useless, or that Yuille & Cutshall completely disproves the misinformation effect — both miss balanced evaluation.",
        hints: [
          "Contrast *artificial lab traffic clips* (low personal stakes) with *real armed-robbery witnesses* four months later (Yuille & Cutshall, 1986).",
          "Close with a real-world police reform linked explicitly to **Responsibility** (e.g. Cognitive Interview or double-blind line-ups).",
        ],
      },
      {
        id: "2-core-approaches-p4-q08",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "sociocultural-approach",
        marks: 5,
        markbands: BANDS_5,
        strategy: "Define cultural dimensions & self-construals → cite Bond & Smith (1996) group trend → define ecological fallacy → explain within-culture variation",
        question:
          "Explain why assuming a student from a **collectivist** country will automatically conform more than a student from an **individualist** country commits the **ecological fallacy**, referring to **cultural dimensions** and **conformity research**. *(5 marks)*",
        modelAnswer:
          "Cross-cultural psychologists such as Hofstede and Markus and Kitayama (1991) mapped cultural dimensions contrasting Individualism (valuing personal autonomy and an independent self-construal) with Collectivism (valuing social harmony, duty, and an interdependent self-construal). At the aggregate national level, Bond and Smith's (1996) meta-analysis of 133 Asch replications across 17 countries found significantly higher mean conformity rates in collectivist societies than in individualist societies (and declining US conformity since the 1950s). However, national dimension indices represent statistical group averages rather than deterministic traits shared uniformly by every citizen. Treating a country-level average as an automatic prediction for one specific individual commits the ecological fallacy. In reality, substantial within-culture variation arises from individual personality, socioeconomic background, task ambiguity, and situational norms — meaning many individual students from collectivist nations resist peer pressure strongly while many students from individualist nations conform readily.",
        markScheme: [
          {
            point: "Accurately defines Individualism (autonomy / independent self-construal) and Collectivism (harmony / interdependent self-construal) referencing Hofstede or Markus & Kitayama (1991).",
            keywords: ["hofstede", "markus", "independent", "interdependent", "autonomy", "harmony"],
          },
          {
            point: "Cites supporting aggregate cross-cultural conformity research accurately (Bond & Smith 1996: 133 studies, 17 countries; or Berry 1967 Temne vs Inuit).",
            keywords: ["bond", "133", "17 countries", "meta-analysis", "berry", "temne"],
          },
          {
            point: "Clarifies that cultural dimensions measure population-level statistical averages, not deterministic personal laws.",
            keywords: ["averages", "aggregate", "group", "deterministic"],
          },
          {
            point: "Defines the ecological fallacy precisely as inferring an individual's trait/behaviour directly from a group-level statistic.",
            keywords: ["group-level", "inferring", "prediction", "specific individual"],
          },
          {
            point: "Explains concrete sources of within-culture variance (personality, socioeconomic context, task ambiguity, situational cues) illustrating cultural Bias avoidance.",
            keywords: ["within-culture", "personality", "socioeconomic", "ambiguity", "resist"],
          },
        ],
        commonError:
          "Rejecting cross-cultural conformity research altogether (claiming culture has zero effect) instead of distinguishing valid *group-average trends* from invalid *individual predictions*.",
        hints: [
          "Acknowledge the real *group-average* pattern first (Hofstede / Markus & Kitayama + Bond & Smith, 1996).",
          "Then show why jumping from a *national mean* to a *single individual* ignores wide within-culture variation (the ecological fallacy).",
        ],
      },
      {
        id: "2-core-approaches-p4-q09",
        kind: "written",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Analyse",
        guideRef: "biological-approach",
        marks: 6,
        markbands: BANDS_6,
        strategy: "Explain Maguire (2000) cross-sectional strength & Causality gap → show how Woollett & Maguire (2011) closed it → link to lifelong Change & limits",
        question:
          "Analyse how **Maguire et al. (2000)** and **Woollett & Maguire (2011)** together strengthened causal inference about adult **neuroplasticity**, integrating the Core Concepts of **Causality** and **Change**. *(6 marks — HL Analysis)*",
        modelAnswer:
          "Maguire et al. (2000) used structural MRI to compare licensed London taxi drivers — who memorize 25,000 streets for 'The Knowledge' — with age-matched non-drivers, finding significantly larger posterior hippocampi in drivers plus a positive correlation between posterior hippocampal volume and years spent driving. Although the correlation with experience hinted at experience-driven neural branching, this single cross-sectional quasi-experiment could not establish Causality on its own: reverse causality and selection bias remained plausible, since individuals naturally born with larger posterior hippocampi might simply pass the difficult licensing exam more readily.\n\nWoollett and Maguire (2011) directly resolved this causal ambiguity using a longitudinal MRI design that scanned trainee taxi drivers at baseline before training and again three to four years later. All groups began with equivalent hippocampal volumes, yet only trainees who successfully qualified showed posterior hippocampal grey-matter expansion — whereas unsuccessful trainees and non-driver controls showed no structural growth. Together, the two studies establish temporal precedence for Causality and demonstrate profound structural Change in healthy adult brains via prolonged spatial navigation demands, even while non-random real-world attrition (self-selection of trainees who persisted) prevents the strict randomization achieved in laboratory trials like Draganski et al. (2004).",
        markScheme: [
          {
            point: "Accurately details Maguire et al. (2000) structural MRI findings (larger posterior hippocampi + positive correlation with years driving).",
            keywords: ["posterior", "years", "correlation", "25,000", "structural mri"],
          },
          {
            point: "Analyses Maguire et al.'s (2000) Causality gap (cross-sectional quasi-experiment cannot rule out pre-existing differences / selection bias / reverse causality).",
            keywords: ["cross-sectional", "selection bias", "reverse causality", "pre-existing"],
          },
          {
            point: "Accurately outlines Woollett & Maguire's (2011) longitudinal baseline-and-follow-up MRI design across 3–4 years.",
            keywords: ["longitudinal", "baseline", "trainees", "three to four", "qualified"],
          },
          {
            point: "Reports the decisive group comparison (equal baseline volumes; posterior grey-matter growth occurred *only* in qualifying trainees, not failed trainees or controls).",
            keywords: ["equivalent", "unsuccessful", "controls", "expansion", "grey-matter"],
          },
          {
            point: "Integrates Core Concept of Change explicitly (lifelong experience-driven structural plasticity/branching in healthy adulthood).",
            keywords: ["experience-driven", "adulthood", "branching", "temporal precedence"],
          },
          {
            point: "Adds nuanced HL Causality evaluation (real-world non-random self-selection/attrition contrasts with randomized experiments like Draganski et al., 2004).",
            keywords: ["attrition", "randomization", "draganski", "self-selection"],
          },
        ],
        commonError:
          "Treating Maguire et al. (2000) alone as proof of causality, or failing to explain *why* scanning unsuccessful trainees alongside qualifying trainees in 2011 ruled out pre-existing brain differences.",
        hints: [
          "Explain *exactly* why Maguire et al. (2000) was correlational/quasi-experimental despite the positive correlation with years driven.",
          "Show how Woollett & Maguire's (2011) pre/post longitudinal scans across *qualified vs failed* trainees established temporal precedence — then add one nuanced HL limit contrasting with Draganski (2004).",
        ],
      },
      {
        id: "2-core-approaches-p4-q10",
        kind: "written",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Discuss",
        guideRef: "sociocultural-approach",
        marks: 6,
        markbands: BANDS_6,
        strategy: "Integrate Biological (HPA cortisol/amygdala) + Cognitive (schemas/WMM overload) + Sociocultural (norms/SIT/culture) on exam anxiety → synthesize Perspective",
        question:
          "Discuss how integrating **Biological**, **Cognitive**, and **Sociocultural** approaches provides a fuller explanation of **acute exam anxiety** than any single approach alone, explicitly applying the Core Concept of **Perspective**. *(6 marks — HL Synthesis)*",
        modelAnswer:
          "Applying the Core Concept of Perspective demonstrates why acute exam anxiety cannot be captured completely through one reductionist lens. At the Biological level, perceiving an oral exam as a threat triggers amygdala activation and endocrine stress cascades — acute adrenaline (SAM pathway) drives racing heart rate while elevated cortisol (HPA axis) binds to hippocampal receptors and disrupts declarative memory retrieval, consistent with Newcomer et al. (1999). At the Cognitive level, negative self-schemas and catastrophizing appraisals trigger anxious intrusive thoughts that consume limited Central Executive and Phonological Loop bandwidth in Baddeley and Hitch's Working Memory Model, impairing recall and analytical System 2 reasoning. At the Sociocultural level, evaluative pressure stems from peer comparison, Social Identity Theory fear of losing in-group academic standing, and internalized cultural norms — for instance, interdependent family honour and expectations documented across cultural self-construal research (Markus & Kitayama, 1991).\n\nCrucially, these three levels interact bidirectionally: cultural expectations intensify cognitive threat appraisal, which drives physiological cortisol release that further disrupts hippocampal and working-memory processing. While a purely biological lens risks reductionism and a purely cognitive or sociocultural lens omits physiological mechanics, combining all three into a biopsychosocial Perspective guides far more effective multifaceted interventions.",
        markScheme: [
          {
            point: "Integrates Biological mechanisms accurately (amygdala threat detection, HPA cortisol impairing hippocampal declarative retrieval — e.g. Newcomer 1999 — and/or SAM adrenaline).",
            keywords: ["amygdala", "cortisol", "hippocampal", "newcomer", "adrenaline"],
          },
          {
            point: "Integrates Cognitive mechanisms accurately (catastrophizing schemas / intrusive thoughts overloading Working Memory's Central Executive/Phonological Loop or impairing System 2).",
            keywords: ["catastrophizing", "schemas", "working memory", "phonological", "central executive"],
          },
          {
            point: "Integrates Sociocultural mechanisms accurately (evaluative peer pressure, SIT status/belonging, or cultural self-construal norms such as Markus & Kitayama).",
            keywords: ["peer", "social identity", "interdependent", "markus", "norms"],
          },
          {
            point: "Explains explicit cross-level bidirectional interaction (how sociocultural expectations shape cognitive appraisal, which triggers biological stress impairing cognition).",
            keywords: ["bidirectionally", "appraisal", "cascades", "interact"],
          },
          {
            point: "Critiques single-approach reductionism explicitly under the Core Concept of Perspective.",
            keywords: ["reductionist", "reductionism", "biopsychosocial", "omits"],
          },
          {
            point: "Concludes with a practical/theoretical synthesis showing why combining lenses improves understanding or multifaceted intervention.",
            keywords: ["multifaceted", "interventions", "fuller", "combining"],
          },
        ],
        commonError:
          "Writing three isolated mini-paragraphs ('Biological says X; Cognitive says Y; Sociocultural says Z') without explicitly showing how the three levels *interact* dynamically under **Perspective**.",
        hints: [
          "Anchor each of the three approaches with a concrete mechanism/study (e.g. cortisol/Newcomer, Working Memory overload/schemas, SIT/cultural norms).",
          "Earn top-band **Perspective** marks by showing *bidirectional interaction* across levels and critiquing single-level reductionism.",
        ],
      },
    ],
  },
];

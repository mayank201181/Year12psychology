import type { Paper } from "../../types";

export const mcqPapers: Paper[] = [
  {
    id: "7-hl-extensions-m1",
    title: "MCQ Paper 1 · Culture, Emic–Etic Lenses & Globalization (HL)",
    level: "HL",
    questions: [
      {
        id: "7-hl-extensions-m1-q01",
        kind: "mcq",
        level: "HL",
        difficulty: "warmup",
        commandTerm: "Distinguish",
        guideRef: "hl-culture-emic-etic",
        strategy: "Emic vs Etic lens check",
        question:
          "A clinical psychologist lives in a rural highland community for two years to document how local residents conceptualize and name somatic grief reactions in their own language before creating any assessment guide. Which research tradition does this approach exemplify?",
        options: [
          "An imposed-etic approach exporting standardized Western diagnostic criteria",
          "A quasi-experimental approach testing universal neural correlates of mood",
          "An emic approach examining behaviour through local insider meanings",
          "A derived-etic approach averaging national scores across thirty countries",
        ],
        answerIndex: 2,
        hints: [
          "Notice the researcher starts from inside a single cultural system using local language rather than importing an external checklist.",
        ],
        explanation:
          "An **emic** approach investigates psychological phenomena from *within* one culture using indigenous concepts and terminology. An imposed etic would import a foreign diagnostic tool unchanged, while a derived etic only emerges after integrating multiple emic studies across cultures.",
      },
      {
        id: "7-hl-extensions-m1-q02",
        kind: "mcq",
        level: "HL",
        difficulty: "warmup",
        commandTerm: "Identify",
        guideRef: "hl-culture-emic-etic",
        strategy: "WEIRD benchmark recall (Henrich et al., 2010)",
        question:
          "In Henrich, Heine, and Norenzayan's (2010) landmark review (drawing on Arnett's 2008 audit of top psychology journals), approximately what proportion of world population vs research participants came from WEIRD societies?",
        options: [
          "About 12% of the world population, yet roughly 96% of study participants",
          "About 48% of the world population, yet roughly 62% of study participants",
          "About 25% of the world population, yet roughly 50% of study participants",
          "About 5% of the world population, yet roughly 38% of study participants",
        ],
        answerIndex: 0,
        hints: [
          "Henrich et al. (2010) showed an roughly eightfold over-representation of WEIRD samples.",
        ],
        explanation:
          "Henrich et al. (2010) reported that WEIRD (Western, Educated, Industrialized, Rich, Democratic) populations represent only about **12%** of humanity yet supply roughly **96%** of samples in top psychology journals (with ~68% from the United States alone), creating an **8×** over-representation.",
      },
      {
        id: "7-hl-extensions-m1-q03",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Apply",
        guideRef: "hl-culture-emic-etic",
        strategy: "Berry's Imposed Etic vs Derived Etic",
        question:
          "Psychologists translate a North American assertiveness scale directly into Japanese without modifying items that equate contradicting a supervisor aloud with high self-esteem, then conclude Japanese workers have 'low self-esteem'. Which methodological error best characterizes this design?",
        options: [
          "Demand-characteristic bias triggered by single-blind allocation",
          "Attrition bias caused by longitudinal participant drop-out",
          "Derived-etic synthesis grounded in culturally equivalent idioms",
          "Imposed-etic bias undermining cross-cultural construct validity",
        ],
        answerIndex: 3,
        hints: [
          "Ask whether the scale was built locally or exported unchanged from one culture to another.",
          "In Berry's framework, treating one culture's construct operationalization as universal without adaptation has a specific name.",
        ],
        explanation:
          "Exporting a North American scale unchanged into a higher power-distance or harmony-valuing cultural context is a textbook **imposed etic**. It threatens **construct validity** (**Measurement** & **Bias**) because silence toward a supervisor may signal respect rather than low self-esteem.",
      },
      {
        id: "7-hl-extensions-m1-q04",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Explain",
        guideRef: "hl-culture-emic-etic",
        strategy: "Cultural neuroscience (Zhu et al., 2007)",
        question:
          "In Zhu et al.'s (2007) fMRI study of self-referential trait judgements, what neural pattern differentiated Chinese participants from Western participants?",
        options: [
          "Western participants showed zero amygdala activation during self-judgements",
          "Chinese participants activated the mPFC comparably for both self and mother",
          "Chinese participants activated the occipital lobe instead of prefrontal areas",
          "Western participants activated the mPFC identically for self and public figures",
        ],
        answerIndex: 1,
        hints: [
          "Focus on the medial prefrontal cortex (mPFC), a hub for self-referential representation.",
          "Think about how interdependent vs independent self-construal maps close family members onto the neural self.",
        ],
        explanation:
          "Zhu et al. (2007) found that Western participants recruited the **medial prefrontal cortex (mPFC)** distinctively for *self* judgements, whereas Chinese participants showed overlapping mPFC activation for **both self and mother**, demonstrating that cultural norms shape neural representation through **Change** (neuroplasticity).",
      },
      {
        id: "7-hl-extensions-m1-q05",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Identify",
        guideRef: "hl-culture-emic-etic",
        strategy: "Ecological fallacy check",
        question:
          "A corporate trainer reads that Nation Y has a Hofstede Power Distance score of 80/100 and therefore forbids a junior engineer from Nation Y from speaking openly during brainstorming, assuming she prefers strict hierarchy. Which logical error is the trainer committing?",
        options: [
          "Confirmation bias caused by selective memory of past meetings",
          "Illusory correlation linking two statistically rare workplace events",
          "The ecological fallacy of applying a national mean to an individual",
          "The overjustification effect of replacing praise with strict rules",
        ],
        answerIndex: 2,
        hints: [
          "Hofstede's cultural dimensions measure aggregate country-level averages.",
          "What is the error of projecting a group-level statistical average directly onto one specific member of that group?",
        ],
        explanation:
          "Assuming a country-level dimension score describes every individual citizen commits the **ecological fallacy**. Within-country variance often exceeds between-country variance, so national averages cannot predict a single person's preferences.",
      },
      {
        id: "7-hl-extensions-m1-q06",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Analyse",
        guideRef: "hl-culture-emic-etic",
        strategy: "Bicultural frame-switching (Hong et al., 2000)",
        question:
          "In Hong et al. (2000), Chinese-American bicultural participants viewed either Chinese cultural icons or American cultural icons before interpreting an animation of one fish swimming ahead of a group. What did this experiment demonstrate?",
        options: [
          "Cultural values become permanently fixed after early childhood enculturation",
          "Cultural priming shifts attributions dynamically between situational and dispositional frames",
          "Bicultural individuals always average Western and Eastern norms into a static midpoint",
          "Visual perception of fish motion depends solely on carpentered urban environments",
        ],
        answerIndex: 1,
        hints: [
          "Recall how American primes vs Chinese primes affected whether participants saw the lone fish as 'leading' or 'being chased'.",
          "Consider what experimental priming proves about whether culture is static or situationally activated.",
        ],
        explanation:
          "Hong et al. (2000) demonstrated **bicultural frame-switching**: American icons elicited more internal/dispositional attributions (the fish is leading), whereas Chinese icons elicited more external/situational attributions (the fish is being chased), showing culture operates as dynamic, accessible cognitive schemas.",
      },
      {
        id: "7-hl-extensions-m1-q07",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Calculate",
        guideRef: "hl-culture-emic-etic",
        strategy: "WEIRD percentage & over-representation math",
        question:
          "A psychology review synthesizes 200 participants across four trials: 180 are university students in the UK and USA, and 20 are adults in Kenya. Relative to the 12% global WEIRD population share, what is the WEIRD over-representation factor in this review?",
        options: [
          "7.5× over-represented (90% WEIRD sample divided by 12%)",
          "9.0× over-represented (180 participants divided by 20)",
          "1.5× over-represented (18% sample gap divided by 12%)",
          "15.0× over-represented (180 WEIRD students divided by 12)",
        ],
        answerIndex: 0,
        hints: [
          "First convert 180 out of 200 into a percentage of the sample.",
          "Next divide that WEIRD sample percentage by the 12% global WEIRD population share.",
        ],
        explanation:
          "WEIRD sample share = {{(180 / 200) * 100 = 90%}}. Dividing by the 12% global population share gives {{90 / 12 = 7.5}}, so WEIRD participants are over-represented by **7.5×**. Dividing 180 by 20 gives the ratio of WEIRD to non-WEIRD participants in the sample, not the over-representation relative to global population.",
      },
      {
        id: "7-hl-extensions-m1-q08",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Evaluate",
        guideRef: "hl-culture-emic-etic",
        strategy: "Reference-group effect in Measurement",
        question:
          "Heine et al. (2002) observed that Japanese and North American students rated themselves unexpectedly similarly on self-report collectivism Likert scales, even though behavioural observations showed clear differences. Which **Measurement** artefact best explains this paradox?",
        options: [
          "Practice effects from completing the same behavioural test twice",
          "Observer expectancy bias contaminating qualitative field notes",
          "Floor effects caused by using a seven-point numerical rating scale",
          "The reference-group effect of judging oneself against local cultural peers",
        ],
        answerIndex: 3,
        hints: [
          "When someone answers 'I am very conscientious' on a 1–7 scale, who are they mentally comparing themselves to?",
          "Local peer standards shift the subjective anchor point of Likert ratings across cultures.",
        ],
        explanation:
          "Under the **reference-group effect** (Heine et al., 2002), respondents judge traits relative to norms within their *own* cultural group rather than a global benchmark, distorting direct cross-cultural comparisons of Likert means.",
      },
      {
        id: "7-hl-extensions-m1-q09",
        kind: "mcq",
        level: "HL",
        difficulty: "warmup",
        commandTerm: "Define",
        guideRef: "hl-culture-emic-etic",
        strategy: "Derived etic synthesis",
        question:
          "How does a researcher achieve a **derived etic** understanding of emotional resilience across four distinct cultures?",
        options: [
          "Conduct separate emic investigations locally first, then identify verified shared patterns",
          "Administer one English-language resilience scale globally after back-translation alone",
          "Exclude non-Western samples to hold cultural extraneous variables constant",
          "Assign each participant their country's published Hofstede Uncertainty Avoidance score",
        ],
        answerIndex: 0,
        hints: [
          "Think of Berry's progression: local insider depth comes *before* cross-cultural generalization.",
        ],
        explanation:
          "A **derived etic** synthesizes multiple independent **emic** inquiries to distinguish genuinely shared universal dimensions from culture-specific expressions. Back-translation alone still risks leaving an **imposed etic** if the underlying construct does not match local lived reality.",
      },
      {
        id: "7-hl-extensions-m1-q10",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Explain",
        guideRef: "hl-culture-emic-etic",
        strategy: "Ecological perception (Müller-Lyer illusion)",
        question:
          "Why did Henrich et al. (2010) highlight the stark contrast between US undergraduates and Kalahari San foragers on the Müller-Lyer optical illusion?",
        options: [
          "It showed genetic differences in retinal cone density determine visual illusions",
          "It confirmed visual perception is immune to environmental experience after infancy",
          "It showed even low-level visual perception varies with cultural ecology and built spaces",
          "It proved cross-cultural field studies cannot control visual stimulus brightness",
        ],
        answerIndex: 2,
        hints: [
          "Consider the 'carpentered world' hypothesis regarding rectangular corners vs circular landscapes.",
          "If basic visual perception varies across ecologies, what happens to the assumption that lab findings are automatic human universals?",
        ],
        explanation:
          "The **carpentered-world** explanation shows that lifelong visual experience with right-angled architecture tunes depth heuristics behind the Müller-Lyer illusion. Even supposedly 'hardwired' visual perception is modulated by cultural ecology, challenging uncritical WEIRD universalism.",
      },
      {
        id: "7-hl-extensions-m1-q11",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Evaluate",
        guideRef: "hl-culture-emic-etic",
        strategy: "Causality in Hong et al. vs correlational cultural studies",
        question:
          "Why does Hong et al.'s (2000) cultural priming paradigm strengthen **Causality** claims compared to cross-national surveys comparing China and the United States?",
        options: [
          "It eliminates the need for any operationalization of cognitive attributions",
          "Randomly assigning cultural primes within one bicultural sample isolates cognitive causation",
          "It uses fMRI neurofeedback to confirm permanent structural cortical differences",
          "It samples over ten thousand citizens from every rural province in both countries",
        ],
        answerIndex: 1,
        hints: [
          "When you compare two different countries directly, what confounding variables differ besides cultural schemas?",
          "What methodological feature of Hong et al.'s design controls GDP, language, and schooling differences?",
        ],
        explanation:
          "Cross-national comparisons confound culture with GDP, climate, schooling, and genetics. By **randomly assigning** Chinese vs American cultural primes to the *same* bicultural population, Hong et al. (2000) isolated accessible cultural knowledge as a causal trigger of attribution shifts.",
      },
      {
        id: "7-hl-extensions-m1-q12",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Distinguish",
        guideRef: "hl-culture-emic-etic",
        strategy: "Enculturation vs Acculturation vs Globalization",
        question:
          "According to Arnett (2002), how does **globalization** uniquely complicate identity development for many contemporary adolescents compared to classic migration-based acculturation?",
        options: [
          "It erases all heritage cultural practices within a single developmental year",
          "It prevents adolescents from developing any bicultural frame-switching capacity",
          "It restricts cultural learning strictly to parents and immediate village elders",
          "It fosters a bicultural local-plus-global identity even without physically migrating",
        ],
        answerIndex: 3,
        hints: [
          "Think about how global digital media, English-language culture, and consumer norms reach youth who never leave their home country.",
          "Contrast physical immigration with mediated cultural contact via global connectivity.",
        ],
        explanation:
          "Arnett (2002) argued that globalization allows youth to develop a **bicultural identity** combining their local heritage culture with an emerging global culture via media and education — even without physically migrating to another country.",
      },
      {
        id: "7-hl-extensions-m1-q13",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Analyse",
        guideRef: "hl-culture-emic-etic",
        strategy: "Chiao et al. (2009) cultural neuroscience",
        question:
          "Chiao et al. (2009) scanned Japanese and Caucasian-American adults while making general vs contextual self-judgements. What key **Perspective** insight did their findings add beyond simple East-vs-West country comparisons?",
        options: [
          "Neural self-representation depends exclusively on native spoken language grammar",
          "Endorsed individualistic vs collectivistic values predicted mPFC activity beyond nationality",
          "Brain imaging proved cultural identity cannot change once adolescence ends",
          "Only collectivistic participants recruited the prefrontal cortex during self-reflection",
        ],
        answerIndex: 1,
        hints: [
          "Recall how Chiao et al. avoided equating nationality directly with cultural orientation.",
          "Did participants' *individual endorsement* of cultural values predict their mPFC activation pattern?",
        ],
        explanation:
          "Chiao et al. (2009) showed that participants' personally endorsed **individualistic vs collectivistic values** predicted whether mPFC responded more to general or contextual self-descriptions — avoiding the **ecological fallacy** and uniting Biological and Sociocultural perspectives.",
      },
      {
        id: "7-hl-extensions-m1-q14",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Evaluate",
        guideRef: "hl-culture-emic-etic",
        strategy: "Core Concept Responsibility in cross-cultural research",
        question:
          "An international NGO uses an unadapted Western trauma questionnaire after a monsoon disaster in South Asia, labelling normal communal mourning rituals as 'pathological dependency'. Which pair of FA2027 Core Concepts is most acutely violated?",
        options: [
          "Measurement (construct validity) and Responsibility (preventing diagnostic stigma)",
          "Change (synaptic pruning) and Causality (single-blind placebo controls)",
          "Causality (reverse directionality) and Change (attrition across cohorts)",
          "Perspective (animal 3Rs ethics) and Measurement (inter-observer coding speed)",
        ],
        answerIndex: 0,
        hints: [
          "Ask first: Does the Western scale accurately measure trauma in this community?",
          "Ask second: What ethical harm occurs when healthy cultural rituals are mislabelled as pathology?",
        ],
        explanation:
          "Pathologizing healthy local mourning via an imposed-etic checklist violates **Measurement** (poor cross-cultural construct validity) and **Responsibility** (causing avoidable stigma and misdirected clinical interventions).",
      },
      {
        id: "7-hl-extensions-m1-q15",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Compare",
        guideRef: "hl-culture-emic-etic",
        strategy: "Evaluating Hofstede's methodology",
        question:
          "Which critique targets BOTH the **temporal validity (Change)** and **population validity (Bias)** of Hofstede's original cultural-dimensions dataset?",
        options: [
          "It used invasive EEG helmets that induced demand characteristics in schools",
          "It relied exclusively on qualitative ethnography from a single rural village",
          "It surveyed IBM employees in the 1960s–70s, limiting generalization across eras and classes",
          "It randomly allocated participants to national cultures, violating ecological realism",
        ],
        answerIndex: 2,
        hints: [
          "Remember who Hofstede originally surveyed and in which decade.",
          "Connect a single multinational corporation in the 1960s–70s to modern cross-class, globalized societies.",
        ],
        explanation:
          "Hofstede's original dataset sampled **IBM corporate employees in the late 1960s and 1970s** — mostly educated, male, corporate workers — limiting **population validity (Bias)** across socioeconomic groups and **temporal validity (Change)** in rapidly globalizing 21st-century societies.",
      },
      {
        id: "7-hl-extensions-m1-q16",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Apply",
        guideRef: "hl-culture-emic-etic",
        strategy: "Emic idioms of distress (hikikomori)",
        question:
          "A clinical researcher investigating prolonged social withdrawal among young adults in Japan avoids forcing cases into a North American agoraphobia checklist and instead studies local meanings of *hikikomori* alongside family expectations. What specific validity strength does this emic strategy preserve?",
        options: [
          "It guarantees universal population generalization across every global region without replication",
          "It eliminates all need for future derived-etic comparisons across different clinical settings",
          "It proves genetic differences in neurotransmitter density uniquely cause withdrawal in Japan",
          "It preserves local construct validity by capturing culture-specific idioms without imposed-etic bias",
        ],
        answerIndex: 3,
        hints: [
          "Recall how indigenous idioms such as *hikikomori* or *shenjing shuairuo* carry meanings missed by imported checklists.",
          "Think about which form of validity suffers when a Western diagnostic rubric is applied unchanged.",
        ],
        explanation:
          "Investigating *hikikomori* from within Japanese cultural and family meanings protects **construct validity** (**Measurement**) by avoiding an **imposed etic**. A common student trap is claiming emic research guarantees universal generalization — in fact, pure emic work prioritizes insider validity and trades off direct cross-cultural generalization until integrated into a derived etic.",
      },
      {
        id: "7-hl-extensions-m1-q17",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Calculate",
        guideRef: "hl-culture-emic-etic",
        strategy: "WEIRD sample share & over-representation factor",
        question:
          "A cross-cultural decision-making review pools 500 participants: 330 from North America and Western Europe, and 170 from East Asia and Latin America. Relative to WEIRD societies' 12% share of world population, what are the WEIRD sample percentage and over-representation factor?",
        options: [
          "66% WEIRD sample share and a 5.5× over-representation factor",
          "34% WEIRD sample share and a 2.8× over-representation factor",
          "66% WEIRD sample share and a 1.9× over-representation factor",
          "88% WEIRD sample share and a 7.3× over-representation factor",
        ],
        answerIndex: 0,
        hints: [
          "First compute the WEIRD share: (330 ÷ 500) × 100%.",
          "Next divide that WEIRD percentage by the 12% global WEIRD population share.",
        ],
        explanation:
          "WEIRD share = {{(330 / 500) * 100 = 66%}}, and over-representation factor = {{66 / 12 = 5.5}}×. A frequent trap is dividing WEIRD by non-WEIRD participants ({{330 / 170 = 1.94}}, giving 1.9×) or reporting the non-WEIRD share (34%) instead of benchmarking WEIRD% against the 12% global population baseline.",
      },
      {
        id: "7-hl-extensions-m1-q18",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Analyse",
        guideRef: "hl-culture-emic-etic",
        strategy: "WEIRD statistical outliers (Henrich et al., 2010)",
        question:
          "Across fairness tasks such as the Ultimatum Game and analytic versus holistic object-sorting experiments, American undergraduates frequently respond very differently from small-scale non-Western societies. What overarching conclusion did Henrich et al. (2010) draw from this pattern?",
        options: [
          "Non-Western adults lack mature prefrontal circuits for evaluating fairness or taxonomic rules",
          "Economic games and visual categorization tasks cannot achieve test-retest reliability outside universities",
          "WEIRD populations are often extreme statistical outliers rather than representative human baselines",
          "Holistic categorization is caused purely by low formal literacy rather than cultural norms",
        ],
        answerIndex: 2,
        hints: [
          "Consider where WEIRD samples sit on global distributions of perception, fairness, and reasoning.",
          "Henrich et al. argued WEIRD groups are not merely narrow — they often occupy an extreme tail of human diversity.",
        ],
        explanation:
          "Henrich et al. (2010) demonstrated that WEIRD participants are frequently **statistical outliers** at the extreme edge of human psychological diversity on fairness (Ultimatum Game), spatial/visual illusions, and analytic vs holistic reasoning — making them a risky default baseline. Students often fall into the trap of assuming non-Western divergence reflects deficit or low literacy rather than genuine cultural variation.",
      },
      {
        id: "7-hl-extensions-m1-q19",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Evaluate",
        guideRef: "hl-culture-emic-etic",
        strategy: "Zhu et al. (2007) control baseline & fMRI Measurement critique",
        question:
          "Why did Zhu et al. (2007) include trait judgements about a well-known **public figure** alongside *self* and *mother* during fMRI scanning, and what **Measurement** limitation still applies to their neuroimaging evidence?",
        options: [
          "Public-figure trials eliminated WEIRD sampling bias, yet fMRI cannot detect any prefrontal blood flow",
          "Public-figure trials controlled for general familiarity, yet fMRI BOLD signals remain indirect neural proxies",
          "Public-figure trials randomized cultural identity, yet participants could not read trait adjectives accurately",
          "Public-figure trials isolated amygdala fear circuits, yet Western students refused to rate political leaders",
        ],
        answerIndex: 1,
        hints: [
          "Ask why researchers needed a well-known non-family comparison target inside the scanner.",
          "Recall how the HL Measurement lens critiques fMRI BOLD signals as indirect correlates rather than direct mind-reading.",
        ],
        explanation:
          "Including a **public figure** control condition showed that Chinese participants' mPFC overlap for *mother* reflected interdependent self-representation rather than mere semantic familiarity with any well-known person. Still, under **Measurement**, fMRI BOLD activation is an **indirect haemodynamic correlate**, not direct mind-reading, and does not prove causal direction by itself — countering the trap of treating brain scans as randomized causal proof.",
      },
      {
        id: "7-hl-extensions-m1-q20",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Evaluate",
        guideRef: "hl-culture-emic-etic",
        strategy: "Within-culture variance & refuting static essentialism",
        question:
          "A cross-cultural team surveys parenting values among wealthy urban families in Tokyo and rural farming families in southern Japan, discovering larger value differences *between* those two Japanese subgroups than between urban Tokyo and urban London families. Which cultural critique does this finding most directly reinforce?",
        options: [
          "Derived-etic designs forbid comparing socioeconomic subgroups inside the same national border",
          "Reference-group effects make quantitative Likert surveys completely impossible within urban cities",
          "Bicultural frame-switching operates exclusively among cross-border migrants living abroad",
          "Within-culture variance driven by SES and urbanicity refutes treating nationality as a static essence",
        ],
        answerIndex: 3,
        hints: [
          "Compare variation *within* a single country against variation *between* two countries.",
          "Recall the critique of static essentialism in Hofstede-style national-label comparisons.",
        ],
        explanation:
          "Finding larger differences between urban and rural Japanese groups than between Tokyo and London exposes **static essentialism**: culture is not a uniform trait fixed by nationality, because **within-culture variance** (across socioeconomic status, urban–rural ecologies, and generational **Change**) frequently exceeds between-nation differences. A common misconception is assuming bicultural switching or cultural diversity occurs only across national borders.",
      },
    ],
  },
  {
    id: "7-hl-extensions-m2",
    title: "MCQ Paper 2 · Motivation, Dopamine & Self-Determination (HL)",
    level: "HL",
    questions: [
      {
        id: "7-hl-extensions-m2-q01",
        kind: "mcq",
        level: "HL",
        difficulty: "warmup",
        commandTerm: "Describe",
        guideRef: "hl-motivation-reward-sdt",
        strategy: "Reward Prediction Error (Schultz et al., 1997)",
        question:
          "In Schultz et al.'s (1997) electrophysiological recordings of midbrain dopamine neurons, how do VTA dopamine neurons respond when a **well-learned, fully expected** juice reward is **omitted** after its predictive cue?",
        options: [
          "They fire an intense phasic burst identical to an unexpected reward",
          "Their firing dips sharply below baseline, encoding a negative prediction error",
          "They permanently stop responding to all future cues through synaptic pruning",
          "They maintain steady baseline firing because the cue already delivered pleasure",
        ],
        answerIndex: 1,
        hints: [
          "Recall the equation RPE = R_actual − R_expected when actual reward is 0 and expected reward is positive.",
        ],
        explanation:
          "When an expected reward fails to arrive, `R_actual < R_expected`, creating a **negative Reward Prediction Error (−RPE)**: dopamine firing drops **below baseline**, signalling disappointment and driving updating of expectations.",
      },
      {
        id: "7-hl-extensions-m2-q02",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Distinguish",
        guideRef: "hl-motivation-reward-sdt",
        strategy: "Wanting vs Liking (Berridge & Robinson, 1998)",
        question:
          "According to Berridge and Robinson's (1998) incentive-salience theory, why can a person feel a powerful urge to keep checking a gambling or social app even while reporting that they no longer enjoy using it?",
        options: [
          "Prefrontal serotonin depletion eliminates memory of recent boredom",
          "Hippocampal consolidation erases negative affective feedback during scrolling",
          "Cortisol surges directly convert unpleasant stimuli into sensory enjoyment",
          "Mesolimbic dopamine drives 'wanting' independently of opioid-mediated 'liking'",
        ],
        answerIndex: 3,
        hints: [
          "Separate motivational craving from hedonic sensory pleasure.",
          "Which neurochemical system powers cue-triggered pursuit vs pleasure?",
        ],
        explanation:
          "Berridge and Robinson (1998) showed that mesolimbic dopamine mediates **incentive salience ('wanting')**, whereas distinct opioid/endocannabinoid hotspots mediate hedonic **'liking'**. Cue-sensitized 'wanting' can therefore persist powerfully even after subjective 'liking' collapses.",
      },
      {
        id: "7-hl-extensions-m2-q03",
        kind: "mcq",
        level: "HL",
        difficulty: "warmup",
        commandTerm: "Identify",
        guideRef: "hl-motivation-reward-sdt",
        strategy: "SDT 3 Basic Psychological Needs (CAR)",
        question:
          "Which triad represents the three innate basic psychological needs proposed by Deci and Ryan's Self-Determination Theory (SDT)?",
        options: [
          "Autonomy, Competence, and Relatedness",
          "Self-actualization, Esteem, and Safety",
          "Mastery, Conformity, and Extrinsic Reward",
          "Independence, Dominance, and Arousal",
        ],
        answerIndex: 0,
        hints: [
          "Use the CAR mnemonic for Deci & Ryan's core SDT needs.",
        ],
        explanation:
          "Self-Determination Theory posits **Autonomy** (volition/ownership), **Competence** (feeling effective), and **Relatedness** (meaningful connection) as the three universal basic psychological needs fueling internalized and intrinsic motivation.",
      },
      {
        id: "7-hl-extensions-m2-q04",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Analyse",
        guideRef: "hl-motivation-reward-sdt",
        strategy: "Lepper, Greene & Nisbett (1973) conditions",
        question:
          "In Lepper, Greene, and Nisbett's (1973) classic drawing study, why did the **Unexpected Award** group NOT show the same drop in later free-choice drawing as the **Expected Award** group?",
        options: [
          "Unexpected awards triggered stronger mesolimbic cortisol suppression during play",
          "Unexpected awards carried larger monetary value than expected certificates",
          "Unexpected awards were not perceived as controlling the children's original decision to draw",
          "Children in the unexpected group were prevented from seeing the coloured markers later",
        ],
        answerIndex: 2,
        hints: [
          "Think about how the child attributes *why* they drew during the session.",
          "If a reward is a surprise *after* drawing, does it feel like an external bribe controlling their choice?",
        ],
        explanation:
          "Because the certificate arrived *afterwards* by surprise, children in the Unexpected Award group still attributed their drawing to intrinsic enjoyment rather than external control, preserving **Autonomy** and avoiding the **overjustification effect**.",
      },
      {
        id: "7-hl-extensions-m2-q05",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Apply",
        guideRef: "hl-motivation-reward-sdt",
        strategy: "SDT Internalization Continuum",
        question:
          "A Year 12 student dislikes memorizing statistical formulas, yet practises them diligently because she deeply values becoming a clinical psychologist and views research literacy as essential to her chosen career. Where does her motivation sit on the SDT continuum?",
        options: [
          "Amotivation — lacking any intentional link between action and outcome",
          "External regulation — complying solely to avoid immediate detention",
          "Introjected regulation — acting primarily out of guilt and fragile ego pride",
          "Identified regulation — endorsing a behaviour because its goal is personally valued",
        ],
        answerIndex: 3,
        hints: [
          "She does not enjoy the drills intrinsically, so eliminate pure intrinsic motivation.",
          "Contrast acting out of guilt/shame (introjected) with consciously valuing the personal utility of the goal (identified).",
        ],
        explanation:
          "**Identified regulation** is an autonomous form of extrinsic motivation where a person consciously values the goal behind a task even if the task itself is not inherently fun. Introjected regulation would involve internal guilt or ego anxiety rather than endorsed personal value.",
      },
      {
        id: "7-hl-extensions-m2-q06",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Calculate",
        guideRef: "hl-motivation-reward-sdt",
        strategy: "Overjustification percentage drop calculation",
        question:
          "In a school intervention testing the overjustification effect, students initially spent an average of 60 minutes per week on voluntary coding challenges. After a controlling point-for-prizes scheme ended, voluntary coding dropped to 42 minutes per week. What was the percentage decrease?",
        options: [
          "18% decrease in voluntary coding engagement",
          "30% decrease in voluntary coding engagement",
          "43% decrease in voluntary coding engagement",
          "70% decrease in voluntary coding engagement",
        ],
        answerIndex: 1,
        hints: [
          "Find the raw reduction in minutes: 60 − 42.",
          "Divide the reduction by the original baseline (60), then multiply by 100.",
        ],
        explanation:
          "Reduction = {{60 - 42 = 18}} minutes. Percentage drop = {{(18 / 60) * 100 = 30%}}. Subtracting without dividing by the baseline gives the common trap of 18%, while 70% is the remaining share rather than the drop.",
      },
      {
        id: "7-hl-extensions-m2-q07",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Evaluate",
        guideRef: "hl-motivation-reward-sdt",
        strategy: "Sisk et al. (2018) meta-analysis of Dweck's mindset",
        question:
          "What nuanced conclusion emerged from Sisk et al.'s (2018) large-scale meta-analysis (N > 365,000) of growth mindset and academic achievement?",
        options: [
          "Growth mindset explained over 40% of variance in standardized exam scores worldwide",
          "Growth mindset interventions harmed academic motivation in every secondary school sample",
          "Overall correlations and intervention effects were very small, with larger gains for at-risk students",
          "Fixed mindset consistently outperformed growth mindset in longitudinal university cohorts",
        ],
        answerIndex: 2,
        hints: [
          "Recall the distinction between an overall modest average effect (r ≈ 0.10, d ≈ 0.08) and specific subgroup benefits.",
          "Which learners benefited most meaningfully from mindset interventions in Sisk et al. (2018)?",
        ],
        explanation:
          "Sisk et al. (2018) found weak average associations (`r ≈ 0.10`) and small overall intervention effects (`d ≈ 0.08`), tempering early hype, while documenting **meaningfully larger gains for academically at-risk and lower-SES students**.",
      },
      {
        id: "7-hl-extensions-m2-q08",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Explain",
        guideRef: "hl-motivation-reward-sdt",
        strategy: "Iyengar & Lepper (1999) cultural choice study",
        question:
          "In Iyengar and Lepper's (1999) anagram experiment comparing Anglo-American and Asian-American children, which pattern directly challenged the assumption that individual choice universally maximizes intrinsic motivation?",
        options: [
          "Asian-American children showed highest motivation when a trusted mother or peer chose the task",
          "Anglo-American children performed best when an unfamiliar experimenter assigned every anagram",
          "Both cultural groups lost all intrinsic motivation whenever any adult entered the classroom",
          "Asian-American children refused to complete puzzles unless promised tangible cash rewards",
        ],
        answerIndex: 0,
        hints: [
          "Compare the three conditions: Personal Choice, Experimenter Choice, and Mother/In-group Peer Choice.",
          "Think about how interdependent cultural norms link trusted in-group choices to belonging and motivation.",
        ],
        explanation:
          "While Anglo-American children thrived most under **Personal Choice**, Asian-American children displayed the **highest intrinsic motivation and performance** when a **trusted mother or in-group peer** made the choice, highlighting cultural variation in how Autonomy interacts with Relatedness.",
      },
      {
        id: "7-hl-extensions-m2-q09",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Distinguish",
        guideRef: "hl-motivation-reward-sdt",
        strategy: "IOAM vs SOAM (Yu & Yang)",
        question:
          "According to Yu and Yang (1994), how does **Socially Oriented Achievement Motivation (SOAM)** differ from **Individual-Oriented Achievement Motivation (IOAM)**?",
        options: [
          "SOAM relies purely on cash prizes, whereas IOAM relies purely on dopamine bursts",
          "SOAM eliminates competence needs, whereas IOAM eliminates all social relatedness",
          "SOAM occurs only in team sports, whereas IOAM occurs only in solo laboratory tests",
          "SOAM defines success through fulfilling expectations of significant in-groups rather than self-set standards",
        ],
        answerIndex: 3,
        hints: [
          "Compare who defines the standard of excellence and whose approval carries moral weight.",
          "Notice SOAM is prominent in interdependent/Confucian-heritage contexts where family honour is internalized.",
        ],
        explanation:
          "In **SOAM**, achievement goals, standards, and pride are anchored in fulfilling the expectations and honour of valued in-groups (such as family or community), whereas **IOAM** centres on self-selected standards and individual mastery.",
      },
      {
        id: "7-hl-extensions-m2-q10",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Analyse",
        guideRef: "hl-motivation-reward-sdt",
        strategy: "Informational vs Controlling feedback in Cognitive Evaluation Theory",
        question:
          "A debate coach gives students detailed, unexpected praise highlighting how their new counter-argument structure strengthened their rebuttal, without tying points to prizes. How does Cognitive Evaluation Theory predict this feedback affects intrinsic motivation?",
        options: [
          "It triggers overjustification because any verbal praise shifts locus of causality outward",
          "It supports Competence without thwarting Autonomy, sustaining or boosting intrinsic motivation",
          "It creates introjected regulation by making students fearful of disappointing the coach",
          "It induces a negative dopamine prediction error because no tangible certificate was given",
        ],
        answerIndex: 1,
        hints: [
          "Is specific strategy praise controlling or informational?",
          "Recall which of the three SDT needs is nurtured by constructive mastery feedback.",
        ],
        explanation:
          "Under Cognitive Evaluation Theory, **informational feedback** affirms **Competence** without feeling coercive, leaving **Autonomy** intact and sustaining or enhancing intrinsic motivation — unlike expected, controlling tangible rewards.",
      },
      {
        id: "7-hl-extensions-m2-q11",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Explain",
        guideRef: "hl-motivation-reward-sdt",
        strategy: "Why variable-ratio schedules exploit dopamine RPE",
        question:
          "Why do unpredictable **variable-ratio** loot boxes and social-media 'like' feeds sustain stronger compulsive engagement than predictable **fixed-ratio** rewards?",
        options: [
          "Uncertainty keeps Reward Prediction Error positive on wins, repeatedly firing VTA–NAc dopamine",
          "Predictable rewards activate opioid hotspots too intensely, causing immediate boredom",
          "Variable-ratio schedules satisfy SDT Autonomy by letting users code the payout algorithm",
          "Fixed-ratio schedules prevent associative learning by suppressing cue-triggered firing",
        ],
        answerIndex: 0,
        hints: [
          "Remember what Schultz et al. (1997) found happens to dopamine firing when a reward becomes 100% predictable.",
          "Connect uncertainty to repeated positive prediction errors (+RPE).",
        ],
        explanation:
          "Fully predictable rewards settle toward **zero RPE** at delivery, whereas **unpredictable variable-ratio** outcomes repeatedly generate **positive RPE (+RPE)** bursts in the VTA–NAc pathway whenever a surprise reward lands, supercharging incentive salience ('wanting').",
      },
      {
        id: "7-hl-extensions-m2-q12",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Apply",
        guideRef: "hl-motivation-reward-sdt",
        strategy: "Introjected vs External regulation",
        question:
          "A marathon runner drags herself out to train in pouring rain not because anyone is paying or watching her, nor because she enjoys running today, but solely because she would feel intense **guilt and self-disgust** if she skipped a workout. Which SDT regulation type is operating?",
        options: [
          "Intrinsic motivation fuelled by pure sensory flow",
          "External regulation driven by tangible coaches' rewards",
          "Introjected regulation driven by internal guilt and self-esteem pressure",
          "Amotivation reflecting learned helplessness toward training",
        ],
        answerIndex: 2,
        hints: [
          "Notice the pressure is *internal* (guilt/shame), not an external bribe, yet it still feels controlling rather than freely valued.",
          "Which stage on the SDT continuum captures internal guilt, shame, or ego-contingent pride?",
        ],
        explanation:
          "**Introjected regulation** occurs when external pressures have been partially swallowed so that behaviour is policed internally through **guilt, shame, or conditional self-worth** — making it a *controlled* form of extrinsic motivation.",
      },
      {
        id: "7-hl-extensions-m2-q13",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Evaluate",
        guideRef: "hl-motivation-reward-sdt",
        strategy: "SDT defense against cultural universalism critique",
        question:
          "How do Self-Determination Theory researchers reconcile Iyengar and Lepper's (1999) mother-choice findings with SDT's claim that **Autonomy** is a universal psychological need?",
        options: [
          "By arguing that Asian-American children did not actually feel motivated during the task",
          "By removing Autonomy from SDT and replacing it solely with Relatedness in Asia",
          "By claiming Iyengar and Lepper's laboratory task measured motor reflex rather than drive",
          "By clarifying Autonomy means volitional endorsement, not isolated individualism",
        ],
        answerIndex: 3,
        hints: [
          "Distinguish 'acting alone / independence' from 'acting with wholehearted volitional endorsement'.",
          "Can you freely and autonomously endorse a choice made by someone you deeply trust?",
        ],
        explanation:
          "SDT distinguishes **Autonomy** (acting with volition and genuine endorsement) from **Independence** (acting separately from others). When children willingly endorse a trusted mother's choice, **Autonomy** and **Relatedness** operate synergistically rather than in opposition.",
      },
      {
        id: "7-hl-extensions-m2-q14",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Evaluate",
        guideRef: "hl-motivation-reward-sdt",
        strategy: "Core Concept Responsibility applied to mindset interventions",
        question:
          "An underfunded school district slashes tutoring budgets and replaces them with a single 45-minute 'growth mindset' assembly, telling struggling students their grades depend purely on effort. Which **Responsibility** concern does this policy raise?",
        options: [
          "It violates double-blind random allocation required in educational trials",
          "It infringes animal-welfare 3Rs guidelines for motivational neuroscience",
          "It individualizes structural inequities, blaming disadvantaged learners for systemic barriers",
          "It induces an imposed-etic reference-group effect across classroom seating",
        ],
        answerIndex: 2,
        hints: [
          "Think about Sisk et al. (2018) showing small overall mindset effects that cannot substitute for resources.",
          "What ethical harm happens when psychological mindset slogans replace material educational support?",
        ],
        explanation:
          "Treating growth mindset as a cheap substitute for funding and tutoring raises serious **Responsibility** concerns: it obscures structural poverty and implicitly blames under-resourced students when effort alone cannot overcome systemic barriers.",
      },
      {
        id: "7-hl-extensions-m2-q15",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Analyse",
        guideRef: "hl-motivation-reward-sdt",
        strategy: "Cue-transfer in Schultz et al. (1997)",
        question:
          "Once a monkey in Schultz et al. (1997) reliably learns that a tone predicts juice two seconds later, when does the phasic dopamine burst predominantly occur?",
        options: [
          "Only after the monkey finishes swallowing the entire juice reward",
          "At the onset of the predictive tone cue rather than at juice delivery",
          "Randomly throughout the inter-trial interval regardless of cues",
          "Exclusively when the experimenter enters the laboratory room",
        ],
        answerIndex: 1,
        hints: [
          "Once the cue predicts the reward reliably, which event is now the *unexpected* positive news?",
          "Trace how the +RPE shifts backward in time from the outcome to the earliest reliable predictor.",
        ],
        explanation:
          "After associative learning, the **predictive cue** becomes the unexpected good news (+RPE), so the phasic VTA–NAc dopamine burst **shifts backward to the cue**, while delivery of the fully expected juice elicits baseline (0 RPE) firing — explaining why phone notification chimes trigger instant checking urges!",
      },
      {
        id: "7-hl-extensions-m2-q16",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Apply",
        guideRef: "hl-motivation-reward-sdt",
        strategy: "Zero Reward Prediction Error (Schultz et al., 1997)",
        question:
          "A laboratory primate has thoroughly learned that a blue light always predicts exactly 5 ml of juice two seconds later. When the expected 5 ml of juice actually arrives on schedule, how do VTA dopamine neurons respond at the moment of delivery?",
        options: [
          "Firing stays at baseline because actual reward matches expected reward, giving zero prediction error",
          "Firing spikes intensely above baseline because sweet juice always triggers hedonic dopamine release",
          "Firing plunges sharply below baseline because fully predicted rewards signal disappointment",
          "Firing stops permanently across the mesolimbic tract because associative conditioning has ceased",
        ],
        answerIndex: 0,
        hints: [
          "Substitute R_actual = 5 ml and R_expected = 5 ml into Schultz's formula RPE = R_actual − R_expected.",
          "Remember what happens to motivational spark when a reward becomes completely routine and predictable.",
        ],
        explanation:
          "When an expected reward arrives exactly as predicted (`R_actual = R_expected`), **Reward Prediction Error equals zero**, so VTA dopamine firing remains flat at **baseline** — explaining why routine predictable rewards lose motivational spark. The classic student trap is assuming sweet juice triggers a dopamine spike at delivery because of the 'pleasure chemical' myth.",
      },
      {
        id: "7-hl-extensions-m2-q17",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Distinguish",
        guideRef: "hl-motivation-reward-sdt",
        strategy: "Integrated regulation on the SDT continuum",
        question:
          "A student volunteers every Saturday restoring local wetlands — even on freezing, muddy mornings that she does not find intrinsically fun — because ecological stewardship is woven deeply into her core identity and ethical values. Where does her motivation sit on the SDT internalization continuum?",
        options: [
          "External regulation — participating solely to obtain required credits and avoid school penalties",
          "Introjected regulation — acting out of anxious guilt to avoid appearing selfish to classmates",
          "Amotivation — performing routine motions without perceiving any connection between effort and impact",
          "Integrated regulation — the most autonomous extrinsic form, fully aligned with personal identity",
        ],
        answerIndex: 3,
        hints: [
          "She does not find the muddy work inherently fun (ruling out pure intrinsic motivation), yet she acts with full volition.",
          "Recall the stage sitting directly below Intrinsic motivation where valued goals harmonize completely with personal identity.",
        ],
        explanation:
          "**Integrated regulation** sits directly beside intrinsic motivation as the highest form of autonomous extrinsic motivation, where a behaviour is fully assimilated into one's **core identity and values**. A frequent trap is confusing it with introjected regulation (which is driven by internal guilt or fragile ego pride rather than harmonious identity alignment).",
      },
      {
        id: "7-hl-extensions-m2-q18",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Calculate",
        guideRef: "hl-motivation-reward-sdt",
        strategy: "Quantitative positive RPE & neural direction",
        question:
          "Using Schultz's model `RPE = R_actual − R_expected`, a player expects a routine daily chest to yield 20 gold coins, yet the chest unexpectedly drops 55 gold coins. What is the numerical RPE and its predicted mesolimbic response?",
        options: [
          "RPE = −35, causing VTA dopamine firing to dip sharply below baseline",
          "RPE = +75, saturating opioid hedonic hotspots while silencing VTA neurons",
          "RPE = +35, eliciting a phasic VTA–NAc dopamine burst that strengthens approach",
          "RPE = +35, leaving VTA firing flat at baseline because opening was voluntary",
        ],
        answerIndex: 2,
        hints: [
          "Compute R_actual − R_expected = 55 − 20 carefully, paying attention to the sign.",
          "Match a positive RPE value to the correct direction of VTA–NAc dopamine firing.",
        ],
        explanation:
          "Substituting into the formula gives {{RPE = 55 - 20 = +35}}. Because actual reward exceeded expectation, a **positive RPE (+RPE)** triggers a sharp **phasic VTA–NAc dopamine burst**, driving associative learning and approach. Students often invert the subtraction to get −35 or confuse adding the two numbers (+75) with computing the prediction error.",
      },
      {
        id: "7-hl-extensions-m2-q19",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Distinguish",
        guideRef: "hl-motivation-reward-sdt",
        strategy: "Dweck's Achievement Goal Theory (mastery vs performance goals)",
        question:
          "After receiving a disappointing mock-exam essay score, Student A asks the teacher how to strengthen counter-arguments for next time, whereas Student B drops optional challenging debates so classmates will not see her make mistakes. According to Dweck's Achievement Goal Theory, what orientations do they display?",
        options: [
          "Student A displays mastery goals tied to growth mindset; Student B displays performance goals tied to fixed mindset",
          "Student A displays external regulation tied to prizes; Student B displays integrated regulation tied to autonomy",
          "Student A displays Socially Oriented Achievement Motivation; Student B displays pure classroom amotivation",
          "Student A displays performance goals seeking top rank; Student B displays mastery goals conserving energy",
        ],
        answerIndex: 0,
        hints: [
          "Notice Student A treats setbacks as feedback for learning and skill growth.",
          "Notice Student B avoids challenge primarily to protect appearances and avoid looking incapable.",
        ],
        explanation:
          "In Dweck's **Achievement Goal Theory**, **mastery goals** focus on learning and self-improvement (associated with a **growth mindset** believing ability is malleable), whereas **performance goals** focus on proving ability or avoiding looking incapable (associated with a **fixed mindset**). Confusing Student B's avoidance of embarrassment with amotivation misses that she still cares intensely about others' judgements of her fixed ability.",
      },
      {
        id: "7-hl-extensions-m2-q20",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Evaluate",
        guideRef: "hl-motivation-reward-sdt",
        strategy: "Cognitive Evaluation Theory — controlling quotas vs surprise informational praise",
        question:
          "A science department replaces unexpected end-of-term teacher notes praising students' experimental curiosity with a mandatory quota paying one snack voucher per worksheet finished. Why does Cognitive Evaluation Theory predict intrinsic interest will drop under the voucher quota?",
        options: [
          "Food vouchers silence mesolimbic dopamine pathways permanently, whereas written notes boost opioid pleasure",
          "Expected tangible quotas shift perceived control outward and thwart Autonomy, unlike surprise informational praise",
          "Any form of teacher recognition triggers overjustification equally regardless of whether rewards are expected",
          "Mandatory worksheet quotas eliminate peer Relatedness while strengthening students' perceived Autonomy",
        ],
        answerIndex: 1,
        hints: [
          "Compare the three features required for overjustification: expected, tangible, and perceived as controlling.",
          "Contrast how unexpected informational praise affects Competence vs how mandatory quotas affect Autonomy.",
        ],
        explanation:
          "Under **Cognitive Evaluation Theory** (Deci, 1971; Lepper et al., 1973), **expected, tangible, task-contingent quotas** feel controlling, shifting perceived causality outward and undermining **Autonomy** (the **overjustification effect**). A common student misconception is claiming *all* extrinsic recognition ruins intrinsic drive, overlooking that unexpected **informational praise** supports **Competence** without controlling choice.",
      },
    ],
  },
  {
    id: "7-hl-extensions-m3",
    title: "MCQ Paper 3 · Technology, AI & HL Concept Synthesis (HL)",
    level: "HL",
    questions: [
      {
        id: "7-hl-extensions-m3-q01",
        kind: "mcq",
        level: "HL",
        difficulty: "warmup",
        commandTerm: "Describe",
        guideRef: "hl-technology-cognition-social",
        strategy: "Sparrow, Liu & Wegner (2011) Google Effect",
        question:
          "In Sparrow, Liu, and Wegner's (2011) experiments on the 'Google effect', how did believing typed trivia facts would be **saved** on a computer change participants' memory performance?",
        options: [
          "They forgot both the trivia facts and the folder names due to cognitive overload",
          "They remembered every trivia fact verbatim because typing boosted dual coding",
          "They recalled fewer facts only when smartphone alerts interrupted typing",
          "They recalled fewer trivia facts themselves but remembered where the files were saved",
        ],
        answerIndex: 3,
        hints: [
          "Connect Sparrow et al. (2011) to Wegner's concept of a transactive memory system.",
        ],
        explanation:
          "Sparrow et al. (2011) found that expecting facts to remain digitally saved prompted **cognitive offloading**: participants encoded *where* to retrieve the information (folder locations) rather than memorizing the facts internally.",
      },
      {
        id: "7-hl-extensions-m3-q02",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Explain",
        guideRef: "hl-technology-cognition-social",
        strategy: "Ward et al. (2017) Brain Drain mechanism",
        question:
          "In Ward et al. (2017), why did leaving a **completely silenced** smartphone face-down on the desk reduce working-memory capacity compared to placing it in another room?",
        options: [
          "Radiofrequency signals directly slowed synaptic transmission in the hippocampus",
          "Inhibiting the habitual urge to check a high-salience phone consumed central-executive resources",
          "Participants secretly unlocked their phones whenever the experimenter looked away",
          "Phones placed on desks caused peripheral glare that reduced visual acuity on matrices",
        ],
        answerIndex: 1,
        hints: [
          "No notifications buzzed and nobody touched their phone — so the mechanism must be internal attentional control.",
          "Which limited-capacity cognitive system must work continuously to suppress checking habits?",
        ],
        explanation:
          "Ward et al.'s **'Brain Drain'** hypothesis proposes that a personally salient smartphone automatically attracts orientation; actively inhibiting the urge to check it continuously drains limited **central executive** working-memory capacity.",
      },
      {
        id: "7-hl-extensions-m3-q03",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Calculate",
        guideRef: "hl-technology-cognition-social",
        strategy: "Task-switching RT % cost calculation",
        question:
          "A student takes 480 ms per item on a focused single-task test and 600 ms per item when alternating between a chat window and the test. What is the **percentage task-switching reaction-time cost**?",
        options: [
          "20% reaction-time cost relative to focused performance",
          "120% reaction-time cost relative to focused performance",
          "25% reaction-time cost relative to focused performance",
          "80% reaction-time cost relative to focused performance",
        ],
        answerIndex: 2,
        hints: [
          "Find the extra time added by switching: 600 − 480 = 120 ms.",
          "Divide the increase by the single-task baseline (480 ms), NOT by 600 ms.",
        ],
        explanation:
          "Switching increase = {{600 - 480 = 120}} ms. Percentage cost = {{(120 / 480) * 100 = 25%}}. Dividing by 600 ms produces the classic 20% denominator trap.",
      },
      {
        id: "7-hl-extensions-m3-q04",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Evaluate",
        guideRef: "hl-technology-cognition-social",
        strategy: "Ophir, Nass & Wagner (2009) findings & Causality",
        question:
          "Which statement accurately summarizes BOTH the main finding and a core methodological limitation of Ophir, Nass, and Wagner's (2009) study of Heavy vs Light Media Multitaskers?",
        options: [
          "Heavy multitaskers filtered distractors worse, but the quasi-experimental design cannot prove causation",
          "Heavy multitaskers switched rules faster, but the sample included only primary-school pupils",
          "Light multitaskers showed greater switching costs, proving media multitasking trains attention",
          "Randomly assigning multitasking for one hour permanently impaired working memory",
        ],
        answerIndex: 0,
        hints: [
          "Did Heavy Media Multitaskers perform better or worse on distractor filtering?",
          "Were participants randomly assigned to become heavy media multitaskers over years, or grouped by pre-existing habits?",
        ],
        explanation:
          "Ophir et al. (2009) found **Heavy Media Multitaskers (HMMs)** performed *worse* at ignoring irrelevant distractors and switching tasks. However, because multitasking habits were pre-existing (quasi-experimental / correlational), **Causality** remains uncertain — distractible individuals may self-select into heavy multitasking.",
      },
      {
        id: "7-hl-extensions-m3-q05",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Calculate",
        guideRef: "hl-technology-cognition-social",
        strategy: "Variance explained R² from correlation r (Orben nuance)",
        question:
          "A national survey of 250,000 teenagers reports a statistically significant correlation of r = −0.08 (p < 0.001) between daily screen hours and life satisfaction. What percentage of variance in life satisfaction is explained by screen hours?",
        options: [
          "8.00% of variance in adolescent life satisfaction",
          "0.64% of variance in adolescent life satisfaction",
          "6.40% of variance in adolescent life satisfaction",
          "0.08% of variance in adolescent life satisfaction",
        ],
        answerIndex: 1,
        hints: [
          "To convert Pearson r into variance explained, square r first: R² = r².",
          "Multiply R² by 100 to express the proportion as a percentage: (−0.08)² × 100.",
        ],
        explanation:
          "Variance explained = {{(-0.08)^2 * 100 = 0.0064 * 100 = 0.64%}}. Like **Orben & Przybylski (2019)** (~0.4%), this highlights the gap between **statistical significance** (driven by huge N) and **practical significance** (**Measurement**).",
      },
      {
        id: "7-hl-extensions-m3-q06",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Explain",
        guideRef: "hl-technology-cognition-social",
        strategy: "Specification Curve Analysis (Orben & Przybylski, 2019)",
        question:
          "Why did Orben and Przybylski (2019) use **Specification Curve Analysis** across 355,358 adolescents rather than running one single regression model?",
        options: [
          "To force the correlation between smartphones and depression to exceed r = −0.50",
          "To convert qualitative teen interview transcripts into fMRI activation maps",
          "To ensure participants were randomly allocated to screen-free homes for five years",
          "To test tens of thousands of valid analytical choices and prevent researcher cherry-picking",
        ],
        answerIndex: 3,
        hints: [
          "In huge survey datasets, researchers can choose dozens of different screen-time and well-being items.",
          "How does running *all* defensible model combinations reduce confirmation **Bias**?",
        ],
        explanation:
          "**Specification Curve Analysis** runs every theoretically defensible combination of variables and controls to counter **researcher degrees of freedom / analytical cherry-picking (Bias)**, revealing a median digital-tech effect of only ~0.4% variance explained.",
      },
      {
        id: "7-hl-extensions-m3-q07",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Distinguish",
        guideRef: "hl-technology-cognition-social",
        strategy: "Active vs Passive social media use (Verduyn et al., 2015)",
        question:
          "How does Verduyn et al.'s (2015) distinction between **passive** and **active** social-media use improve the **Measurement** validity of teen mental-health research?",
        options: [
          "It separates envy-inducing passive browsing from supportive active social interaction",
          "It measures total daily screen minutes with exact millisecond GPS tracking",
          "It replaces psychological self-report scales entirely with salivary cortisol assays",
          "It proves that active posting always causes clinical depression within twenty minutes",
        ],
        answerIndex: 0,
        hints: [
          "Think about what psychological process happens during silent scrolling through idealized highlight reels vs chatting with a close friend.",
          "Why is raw 'total screen hours' a weak construct operationalization?",
        ],
        explanation:
          "Verduyn et al. (2015) demonstrated that **passive scrolling** lowers affective well-being via **upward social comparison** and envy, whereas **active interpersonal exchange** can strengthen social connectedness — exposing total 'screen hours' as a blunt construct.",
      },
      {
        id: "7-hl-extensions-m3-q08",
        kind: "mcq",
        level: "HL",
        difficulty: "warmup",
        commandTerm: "Identify",
        guideRef: "hl-technology-cognition-social",
        strategy: "Suler's (2004) Online Disinhibition Effect",
        question:
          "A normally shy teenager posts cruel, aggressive comments under an anonymous forum username that she would never voice face-to-face. Which mechanism from Suler (2004) best explains this shift?",
        options: [
          "Cognitive offloading reducing retrieval of polite social scripts",
          "Derived-etic socialization removing cross-cultural empathy norms",
          "Toxic online disinhibition fuelled by anonymity, invisibility, and asynchronicity",
          "The overjustification effect replacing polite conduct with leaderboard rewards",
        ],
        answerIndex: 2,
        hints: [
          "Notice the absence of eye contact, real-name accountability, and immediate facial feedback.",
        ],
        explanation:
          "Suler (2004) identified **dissociative anonymity**, **invisibility** (lack of non-verbal emotional cues), and **asynchronicity** as key drivers of **toxic online disinhibition**, lowering everyday social restraints.",
      },
      {
        id: "7-hl-extensions-m3-q09",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Evaluate",
        guideRef: "hl-technology-cognition-social",
        strategy: "Replication nuance (Camerer et al., 2018)",
        question:
          "What does the mixed replication of Sparrow et al.'s (2011) Study 1 in the Camerer et al. (2018) Social Sciences Replication Project illustrate about the FA2027 Core Concept of **Change**?",
        options: [
          "Digital technology permanently erased human long-term semantic memory after 2011",
          "Replication failures prove cognitive offloading cannot exist in any real-world setting",
          "Psychological science is self-correcting, refining early claims as methods and tech contexts evolve",
          "Experimental psychology should abandon randomized lab tasks in favour of anecdotes",
        ],
        answerIndex: 2,
        hints: [
          "Think about how science updates confidence when multi-lab replications test original findings.",
          "Consider also how ubiquity of Google between 2011 and 2018 may alter priming tasks.",
        ],
        explanation:
          "**Change** applies not only to human development and tech platforms, but to **scientific self-correction**: Camerer et al. (2018) showed that subtle word-priming effects in Sparrow's Study 1 did not cleanly replicate, prompting stronger multi-lab designs and nuanced claims about offloading.",
      },
      {
        id: "7-hl-extensions-m3-q10",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Analyse",
        guideRef: "hl-synthesizing-extensions",
        strategy: "Cross-extension synthesis: Tech × Motivation × Biology",
        question:
          "A revision app replaces open-ended study goals with randomized mystery loot chests, public countdown clocks, and urgent late-night streak alerts. Which **multi-approach HL synthesis** best evaluates this design?",
        options: [
          "Variable-ratio chests trigger dopamine +RPE ('wanting'), while controlling streaks risk SDT overjustification and sleep loss",
          "Mystery chests eliminate mesolimbic dopamine firing while boosting unconditional Autonomy and sleep quality",
          "Countdown clocks strengthen long-term semantic offloading by preventing any emotional arousal during study",
          "Public streak alerts eliminate all cultural variation by enforcing universal individualist competition",
        ],
        answerIndex: 0,
        hints: [
          "Trace the biological effect of random chests (Schultz / Berridge) alongside the cognitive SDT effect of controlling streaks (Deci & Ryan).",
          "Add the health/displacement cost of urgent late-night alerts.",
        ],
        explanation:
          "Synthesizing across approaches shows that random mystery chests exploit **mesolimbic dopamine +RPE / 'wanting'** (Biological), controlling streak pressures risk **SDT overjustification** by thwarting Autonomy (Cognitive), and late-night alerts risk circadian **sleep displacement**.",
      },
      {
        id: "7-hl-extensions-m3-q11",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Evaluate",
        guideRef: "hl-synthesizing-extensions",
        strategy: "AI Responsibility × WEIRD Cultural Bias",
        question:
          "A multinational employer adopts an AI video-interview screener trained on facial-expression clips of American executives to score 'enthusiasm and leadership' for candidates across 20 nations. Which pair of HL concepts best exposes its primary flaw?",
        options: [
          "Cognitive offloading and benign online disinhibition in job applicants",
          "Bicultural frame-switching and positive dopamine prediction errors",
          "The displacement hypothesis and heavy media-multitasking switching costs",
          "WEIRD algorithmic training bias creating an imposed-etic violation of Responsibility",
        ],
        answerIndex: 3,
        hints: [
          "Look at *who* the AI training dataset represents and what happens when US emotional display rules are applied worldwide.",
          "Connect cultural **Bias** and **Measurement** invalidity to ethical **Responsibility** in hiring.",
        ],
        explanation:
          "Training an AI screener solely on US executives bakes **WEIRD sampling bias** into an automated **imposed etic**, unfairly penalizing candidates from cultures with calmer facial display rules — a direct failure of **Bias**, **Measurement**, and ethical **Responsibility**.",
      },
      {
        id: "7-hl-extensions-m3-q12",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Explain",
        guideRef: "hl-technology-cognition-social",
        strategy: "Algorithmic echo chambers & confirmation bias",
        question:
          "How do engagement-maximizing social-media recommender algorithms interact with human cognitive biases to create **echo chambers**?",
        options: [
          "They randomly display opposing viewpoints equally to maximize working-memory load",
          "They amplify high-arousal, identity-confirming content that reinforces confirmation bias",
          "They hide all social feedback cues so users experience zero social comparison",
          "They require users to verify primary peer-reviewed citations before sharing posts",
        ],
        answerIndex: 1,
        hints: [
          "What kinds of content keep users clicking and commenting longest?",
          "Link algorithmic personalization to the cognitive tendency to seek belief-consistent information.",
        ],
        explanation:
          "Recommender algorithms optimize watch time and engagement by prioritizing high-arousal (often outrage-provoking) posts aligned with past clicks, interacting with human **confirmation bias** and in-group identity to deepen polarization.",
      },
      {
        id: "7-hl-extensions-m3-q13",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Analyse",
        guideRef: "hl-synthesizing-extensions",
        strategy: "Bidirectional Causality in Tech × Motivation × Well-being",
        question:
          "A longitudinal study finds that teenagers with higher baseline social anxiety scroll social media passively more often three months later, AND heavier passive scrolling predicts slightly higher anxiety six months later. Which **Causality** model best fits these data?",
        options: [
          "Bidirectional causality where pre-existing distress and passive scrolling reinforce one another",
          "Pure unidirectional biological causation from smartphone light to clinical anxiety",
          "Complete statistical independence showing zero longitudinal link in either direction",
          "Single-factor cultural causation driven entirely by Hofstede's Power Distance",
        ],
        answerIndex: 0,
        hints: [
          "Notice influence flows in *both* temporal directions across waves of the study.",
          "What term describes two variables mutually influencing each other over time?",
        ],
        explanation:
          "When Variable A predicts later Variable B *and* Variable B predicts later Variable A, the data indicate **bidirectional (reciprocal) causality** — demonstrating why cross-sectional snapshots cannot untangle digital well-being pathways.",
      },
      {
        id: "7-hl-extensions-m3-q14",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Evaluate",
        guideRef: "hl-synthesizing-extensions",
        strategy: "Culture × Motivation × Technology synthesis",
        question:
          "An EdTech company launches an identical solo-competition XP leaderboard in both New York and Seoul secondary schools. Students in Seoul disengage until the company adds collaborative 'class study-group quests' endorsed by teachers and peers. Which HL synthesis best explains this turnaround?",
        options: [
          "Seoul students lacked mesolimbic dopamine receptors for individual XP points",
          "Group quests eliminated all working-memory switching costs during smartphone study",
          "Collaborative quests abolished the ecological fallacy across both metropolitan regions",
          "Group quests aligned digital incentives with Relatedness and Socially Oriented Achievement Motivation",
        ],
        answerIndex: 3,
        hints: [
          "Connect Deci & Ryan's SDT need of Relatedness with Yu & Yang's SOAM / Iyengar & Lepper (1999).",
          "Avoid claiming biological differences or falling into cultural stereotyping — focus on motivational alignment.",
        ],
        explanation:
          "Adding collaborative quests bridged **Technology**, **Motivation**, and **Culture**: it supported **Relatedness** (SDT) and resonated with **Socially Oriented Achievement Motivation (SOAM)** without claiming rigid biological differences.",
      },
      {
        id: "7-hl-extensions-m3-q15",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Justify",
        guideRef: "hl-synthesizing-extensions",
        strategy: "Evaluating trade-offs between Core Concepts",
        question:
          "A researcher leaves silent smartphones on desks inside a tightly controlled university lab (Ward et al., 2017) rather than observing teens using phones naturally in cafés. Which trade-off between FA2027 Core Concepts does this design illustrate?",
        options: [
          "Sacrificing statistical calculation accuracy in order to expand WEIRD sample variety",
          "Gaining strong ethical Responsibility at the expense of eliminating all debriefing",
          "Gaining strong internal Causality at the expense of real-world ecological Measurement validity",
          "Eliminating all researcher confirmation bias while guaranteeing cross-cultural derived-etic depth",
        ],
        answerIndex: 2,
        hints: [
          "What does random allocation inside a controlled lab maximize?",
          "What does a sterile lab setting sacrifice compared to everyday smartphone environments?",
        ],
        explanation:
          "Tightly controlled laboratory experiments maximize **Causality** (high internal validity via random allocation and standardized tasks) while trading off some ecological **Measurement** validity (cafés involve active notifications, social norms, and self-chosen tasks).",
      },
      {
        id: "7-hl-extensions-m3-q16",
        kind: "mcq",
        level: "HL",
        difficulty: "warmup",
        commandTerm: "Identify",
        guideRef: "hl-technology-cognition-social",
        strategy: "Benign online disinhibition (Suler, 2004)",
        question:
          "An adolescent living with a chronic illness feels too embarrassed to speak about his anxiety at school, yet joins a moderated peer-support forum where anonymity enables him to share openly and receive empathetic encouragement. Which aspect of Suler's (2004) model does this illustrate?",
        options: [
          "Toxic online disinhibition driven by hostile outrage toward anonymous strangers",
          "Benign online disinhibition facilitating empathic self-disclosure and peer support",
          "Passive upward social comparison lowering mood through curated peer profiles",
          "Cognitive deskilling erasing emotional vocabulary through digital text offloading",
        ],
        answerIndex: 1,
        hints: [
          "Notice that lowered social restraints online can lead to constructive, supportive openness as well as hostility.",
        ],
        explanation:
          "Suler (2004) explicitly distinguished **benign online disinhibition** (constructive self-disclosure, empathy, and emotional support aided by anonymity and invisibility) from **toxic disinhibition** (cyberbullying and hostility). A common student trap is assuming online disinhibition is exclusively negative or synonymous with cyberbullying.",
      },
      {
        id: "7-hl-extensions-m3-q17",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Calculate",
        guideRef: "hl-technology-cognition-social",
        strategy: "Fluid-intelligence score after Brain-Drain drop (Ward et al., 2017)",
        question:
          "During a fluid-intelligence assessment modelled on Ward et al. (2017), high-dependence smartphone users average **40 correct items** on Raven's Matrices when devices remain locked outside the testing hall. Placing silent devices beside their monitors produces a **15%** Brain-Drain drop. How many correct items do they average in the desk condition?",
        options: [
          "34 correct items on Raven's Matrices",
          "25 correct items on Raven's Matrices",
          "6 correct items on Raven's Matrices",
          "35 correct items on Raven's Matrices",
        ],
        answerIndex: 0,
        hints: [
          "First find 15% of 40 items to calculate how many items are lost to Brain Drain.",
          "Subtract that loss from the 40-item baseline (or multiply 40 by 0.85).",
        ],
        explanation:
          "Items lost = {{0.15 * 40 = 6}} items, leaving {{40 - 6 = 34}} correct items on Raven's Matrices (equivalently {{40 * 0.85 = 34}}). Classic calculation traps include subtracting 15 directly from 40 (giving 25), reporting the lost items (6) instead of the remaining score, or dividing 40 by 1.15 (≈ 35) rather than taking 15% of the baseline.",
      },
      {
        id: "7-hl-extensions-m3-q18",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Apply",
        guideRef: "hl-technology-cognition-social",
        strategy: "Displacement hypothesis (Twenge et al., 2018)",
        question:
          "According to the **displacement hypothesis** discussed alongside Twenge et al. (2018), through which indirect pathway does heavy late-evening smartphone use most plausibly impair adolescent well-being?",
        options: [
          "Blue screen light directly destroys hippocampal synapses within a single evening",
          "Evening browsing permanently eliminates mesolimbic dopamine receptors in teenagers",
          "Using smartphones after dinner triggers an overjustification drop in school friendships",
          "Extended screen engagement crowds out restorative sleep and face-to-face social time",
        ],
        answerIndex: 3,
        hints: [
          "Focus on the literal meaning of 'displacement': time spent on one activity pushes out time for protective activities.",
          "Recall which daily health and social habits Twenge et al. argued screens crowd out.",
        ],
        explanation:
          "The **displacement hypothesis** argues that heavy screen time harms well-being indirectly by crowding out protective behaviours — especially **sleep** and **in-person social interaction**. A common trap is attributing the displacement hypothesis to direct neurological screen damage or overjustification rather than lost restorative time.",
      },
      {
        id: "7-hl-extensions-m3-q19",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Apply",
        guideRef: "hl-synthesizing-extensions",
        strategy: "M-E-C-S HL essay paragraph structure",
        question:
          "In an HL Paper 1 essay paragraph, a candidate cites Ward et al.'s (2017) random-allocation desk-vs-other-room scores, evaluates its laboratory **Measurement** ecological validity, and links smartphone pull to variable-ratio dopamine feeds across cultures. Which element of the **M-E-C-S** cycle is missing if she omits *how* resisting phone-checking depletes central-executive capacity?",
        options: [
          "Evidence — grounding the argument in a named empirical study, design, and key finding",
          "Mechanism — stating the precise cognitive process explaining why the variable causes the effect",
          "Concept Critique — interrogating methodological limits through one or more FA2027 Core Concepts",
          "Synthesis Link — bridging the analysis explicitly to a second HL Extension or Core Approach",
        ],
        answerIndex: 1,
        hints: [
          "Unpack each letter of M-E-C-S: Mechanism, Evidence, Concept Critique, Synthesis Link.",
          "Identify which specific step explains *how* silent phone proximity reduces working memory.",
        ],
        explanation:
          "The **M-E-C-S** paragraph structure requires **Mechanism** → **Evidence** → **Concept Critique** → **Synthesis Link**. Leaving out how inhibiting habitual checking consumes central-executive working memory omits the **Mechanism**, whereas Ward et al. supplies Evidence, ecological validity supplies Concept Critique, and dopamine feeds supply the Synthesis Link. A common exam mistake is jumping straight to study findings without stating the underlying mechanism.",
      },
      {
        id: "7-hl-extensions-m3-q20",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Evaluate",
        guideRef: "hl-synthesizing-extensions",
        strategy: "3×3×6 synthesis: Remote/hybrid learning across cultures",
        question:
          "During an international hybrid seminar linking high- and low-Power-Distance cohorts, instructors notice students from higher Power Distance contexts rarely interrupt professors on camera yet post sharp questions in anonymous live Q&A chat — while students toggling across five browser tabs miss instructions. Which 3×3×6 synthesis best explains these dual patterns?",
        options: [
          "High Power Distance blocks dopamine prediction errors, while anonymous chat drives toxic disinhibition",
          "Cognitive offloading erases cultural schemas online, while live Q&A introduces Likert reference-group bias",
          "Online disinhibition lowers Power Distance speaking barriers, while media multitasking imposes switching costs",
          "Derived-etic priming expands working memory, while passive scrolling eliminates circadian sleep displacement",
        ],
        answerIndex: 2,
        hints: [
          "Match the anonymous Q&A participation boost to Suler's benign disinhibition interacting with Power Distance.",
          "Match the five-tab comprehension drop to Ophir et al.'s (2009) media-multitasking switching costs.",
        ],
        explanation:
          "Applying the **3×3×6 HL synthesis grid** to remote/hybrid learning shows **benign online disinhibition** (Suler, 2004) easing hierarchical **Power Distance** barriers in Q&A chat (Sociocultural × Technology), while rapid tab-toggling introduces **task-switching costs** and distractor interference (Ophir et al., 2009; Cognitive). A common trap is assuming anonymity online always produces *toxic* disinhibition.",
      },
    ],
  },
  {
    id: "7-hl-extensions-m4",
    title: "MCQ Paper 4 · Cross-Cultural Validity, Neuroscience & Identity (HL)",
    level: "HL",
    questions: [
      {
        id: "7-hl-extensions-m4-q01",
        kind: "mcq",
        level: "HL",
        difficulty: "warmup",
        commandTerm: "Identify",
        guideRef: "hl-culture-emic-etic",
        strategy: "Imposed etic in developmental psychology (Berry)",
        question:
          "When Ainsworth's Strange Situation was applied unchanged in Japan, infants who rarely experienced maternal separation cried intensely and were scored as 'insecure-resistant' under Western criteria. Which Berry (1969, 1989) concept best diagnoses this error?",
        options: [
          "Derived etic — integrating multiple local attachment taxonomies after verification",
          "Emic ethnography — privileging indigenous childcare norms over standardized tasks",
          "Imposed etic — exporting a culturally specific Western rubric as if universally valid",
          "Bicultural frame-switching — alternating between Japanese and American attachment scripts",
        ],
        answerIndex: 2,
        hints: [
          "Ask whether the attachment rubric was co-created from Japanese infant-care norms or imported directly from a WEIRD context.",
        ],
        explanation:
          "Scoring normal Japanese infant distress during unfamiliar maternal separation as 'insecure-resistant' using unmodified Western Strange Situation criteria is Berry's classic example of an **imposed etic**. Students frequently confuse this with a **derived etic**, which only emerges *after* independent emic validation establishes cultural equivalence.",
      },
      {
        id: "7-hl-extensions-m4-q02",
        kind: "mcq",
        level: "HL",
        difficulty: "warmup",
        commandTerm: "Explain",
        guideRef: "hl-culture-emic-etic",
        strategy: "Emic idioms of distress (shenjing shuairuo)",
        question:
          "Researchers in China study *shenjing shuairuo* (a local somatic idiom of nervous exhaustion and distress) using participants' own symptom language rather than forcing responses onto a US depression checklist. What is the central aim of this emic approach?",
        options: [
          "Understanding distress from within one cultural system using indigenous meanings and idioms",
          "Proving that biological mood disorders never occur outside North American clinics",
          "Averaging questionnaire scores across fifty nations to uncover universal factor loadings",
          "Eliminating qualitative interviews in favour of standardized international neuroimaging scans",
        ],
        answerIndex: 0,
        hints: [
          "Recall the contrast between an 'insider' emic perspective and an 'outsider' universalist etic perspective.",
        ],
        explanation:
          "An **emic** investigation examines behaviour from *within* a single cultural framework using local language and indigenous concepts such as *shenjing shuairuo*. A common trap is assuming emic research rejects biology altogether — instead, it ensures local symptom meanings are understood accurately before attempting cross-cultural comparisons.",
      },
      {
        id: "7-hl-extensions-m4-q03",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Calculate",
        guideRef: "hl-culture-emic-etic",
        strategy: "WEIRD & US sample share audit (Henrich et al., 2010)",
        question:
          "A meta-analysis of 600 participants includes 408 from the United States, 102 from Western Europe, and 90 from Sub-Saharan Africa and South Asia. What are the total WEIRD sample share and US sample share, and how does the US share compare with Henrich et al.'s (2010) journal benchmark?",
        options: [
          "68% WEIRD share and 17% US share, falling far below Henrich et al.'s US benchmark",
          "15% WEIRD share and 68% US share, reversing Henrich et al.'s global skew pattern",
          "85% WEIRD share and 51% US share, sitting well below Henrich et al.'s ~68% US benchmark",
          "85% WEIRD share and 68% US share, directly matching Henrich et al.'s ~68% US benchmark",
        ],
        answerIndex: 3,
        hints: [
          "Add US (408) and Western Europe (102) participants to get total WEIRD count, then divide by 600.",
          "Divide 408 by 600 to find the US share and compare it to Henrich et al.'s ~68% benchmark.",
        ],
        explanation:
          "Total WEIRD participants = {{408 + 102 = 510}}, giving {{(510 / 600) * 100 = 85%}} WEIRD share. The US share alone is {{(408 / 600) * 100 = 68%}}, matching **Henrich et al.'s (2010)** finding that roughly **68%** of top-journal participants came from the United States. A common slip is forgetting to combine Western Europe with the US when computing total WEIRD share.",
      },
      {
        id: "7-hl-extensions-m4-q04",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Explain",
        guideRef: "hl-culture-emic-etic",
        strategy: "4,000× US undergraduate sampling skew (Henrich et al., 2010)",
        question:
          "Henrich et al. (2010) calculated that a randomly chosen American undergraduate is over **4,000 times** more likely to appear in a psychology study than a randomly chosen person living outside the West. Which core methodological threat does this statistic highlight?",
        options: [
          "Observer expectancy bias contaminating qualitative participant diaries in remote field sites",
          "Severe population-validity Bias created by relying on convenient university WEIRD cohorts",
          "Longitudinal participant attrition eroding statistical power across five-decade cohort studies",
          "Ecological-fallacy distortion caused by assigning students their professors' personality scores",
        ],
        answerIndex: 1,
        hints: [
          "Consider who actually sits inside university psychology subject pools.",
          "Connect a 4,000-fold selection skew to whether findings generalize to all of humanity.",
        ],
        explanation:
          "The **4,000×** probability gap exposes extreme **WEIRD sampling bias** (**Bias**): heavy reliance on convenient American undergraduate pools narrows age, educational, socioeconomic, and cultural diversity, severely restricting **population validity**. Students sometimes misclassify this as attrition or observer bias, which occur *during* a study rather than during sample recruitment.",
      },
      {
        id: "7-hl-extensions-m4-q05",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Apply",
        guideRef: "hl-culture-emic-etic",
        strategy: "Berry's I-E-D progression toward derived etic",
        question:
          "An international team wants to measure 'gratitude' validly across Brazil, Japan, and Kenya without introducing Western bias. Which research sequence best follows Berry's **derived-etic** standard?",
        options: [
          "Conduct separate emic studies locally first, verify shared dimensions, then build a comparative scale",
          "Translate an existing American gratitude questionnaire literally and average scores across all three nations",
          "Exclude Kenya and Japan from the comparison so cultural variables remain tightly standardized",
          "Assign every respondent their nation's Hofstede Individualism score as a proxy for personal gratitude",
        ],
        answerIndex: 0,
        hints: [
          "Recall the I-E-D mnemonic: avoid Imposed etic, start with Emic depth, then build Derived etic.",
          "What must happen *before* comparing scores across Brazil, Japan, and Kenya?",
        ],
        explanation:
          "A **derived etic** requires conducting independent **emic** inquiries within Brazil, Japan, and Kenya first, verifying conceptual and linguistic equivalence, and only then synthesizing shared dimensions into a comparative instrument. Literal translation of a US scale is a common trap that leaves an **imposed etic** intact.",
      },
      {
        id: "7-hl-extensions-m4-q06",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Analyse",
        guideRef: "hl-culture-emic-etic",
        strategy: "Reference-group effect (Heine et al., 2002)",
        question:
          "Even though Dutch adults are objectively taller on average than Filipino adults, both groups rate themselves very similarly on a subjective 1–7 scale reading 'I am tall' — paralleling Heine et al.'s (2002) paradox on cross-cultural collectivism ratings. Why does this **Measurement** distortion occur?",
        options: [
          "Participants deliberately falsify Likert items to conceal national demographic traits",
          "Seven-point numerical scales lack mathematical linearity outside European classrooms",
          "Respondents evaluate themselves relative to local cultural peers rather than an absolute standard",
          "Translation across Indo-European and Austronesian languages reverses all scalar adjectives",
        ],
        answerIndex: 2,
        hints: [
          "Think about *whom* a person mentally compares themselves against when judging whether they are 'tall' or 'collectivistic'.",
          "Name the specific Likert-scale artefact documented by Heine et al. (2002).",
        ],
        explanation:
          "Heine et al.'s (2002) **reference-group effect** explains why subjective Likert scales fail across cultures: respondents anchor words like 'tall' or 'collectivistic' against familiar **peers in their own society** rather than a global yardstick. Blaming deliberate dishonesty or simple translation errors overlooks this deeper comparative anchor shift.",
      },
      {
        id: "7-hl-extensions-m4-q07",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Apply",
        guideRef: "hl-culture-emic-etic",
        strategy: "Ecological fallacy on Hofstede's Uncertainty Avoidance",
        question:
          "Because Nation M scores 88/100 on Hofstede's **Uncertainty Avoidance** index, a university academic advisor assumes an incoming student from Nation M will feel anxious in open-ended inquiry seminars and assigns him exclusively to structured rote drills. Why is this decision scientifically flawed?",
        options: [
          "Uncertainty Avoidance applies strictly to monetary savings rather than educational habits",
          "Hofstede's cultural dimensions were derived exclusively from adolescent neuroimaging trials",
          "Structured rote drills automatically create a positive Reward Prediction Error in all learners",
          "It commits the ecological fallacy by projecting an aggregate national mean onto one individual",
        ],
        answerIndex: 3,
        hints: [
          "Distinguish a group-level statistical summary from a single person's actual preferences.",
          "Recall how wide within-culture individual variation is relative to national means.",
        ],
        explanation:
          "Assuming a single student shares his country's average Uncertainty Avoidance score commits the **ecological fallacy**. Because within-country diversity is substantial (and may exceed between-country averages), national indices can never diagnose an individual's preferences. Students sometimes mistakenly think the error is only that Hofstede's index does not apply to education, missing the deeper aggregate-to-individual logical error.",
      },
      {
        id: "7-hl-extensions-m4-q08",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Explain",
        guideRef: "hl-culture-emic-etic",
        strategy: "Cultural neuroplasticity & Core Concept Change (Zhu et al., 2007)",
        question:
          "How does Zhu et al.'s (2007) finding that Chinese participants activate the medial prefrontal cortex (mPFC) comparably for *self* and *mother* connect **Culture** directly to the FA2027 Core Concept of **Change**?",
        options: [
          "It proves genetic mutations in the frontal lobe separate East Asian and Western brains at birth",
          "It shows sustained cultural experience physically shapes neural circuitry through neuroplasticity",
          "It demonstrates that adult prefrontal circuits rewire irreversibly after a five-minute quiz",
          "It reveals that brain imaging technologies have remained unchanged since the 1960s",
        ],
        answerIndex: 1,
        hints: [
          "Ask *how* cultural norms such as interdependent self-construal become embedded inside the brain.",
          "Connect lifelong enculturation to the biological process of experience-dependent brain reorganization.",
        ],
        explanation:
          "Zhu et al. (2007) show that culture is not merely an external backdrop: sustained enculturation in interdependent vs independent norms physically shapes functional mPFC organization via **neuroplasticity** (**Change**). A dangerous student misconception is attributing the Chinese–Western mPFC difference to innate genetics rather than experience-dependent plasticity.",
      },
      {
        id: "7-hl-extensions-m4-q09",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Apply",
        guideRef: "hl-culture-emic-etic",
        strategy: "Predicting attribution direction in Hong et al. (2000)",
        question:
          "A Chinese-American bicultural student spends several minutes viewing images of the US Capitol and Superman before watching an ambiguous clip of a single cyclist riding far ahead of a group. Based on Hong et al. (2000), which attribution is she more likely to make than a peer primed with the Great Wall and a dragon?",
        options: [
          "An external situational attribution that the pack is chasing or pushing the cyclist away",
          "A purely biological attribution that visual depth illusions distorted the cyclists' spacing",
          "An internal dispositional attribution that the lone cyclist is confident and leading the pack",
          "A neutral midpoint attribution averaging Western individualism and Eastern interdependence",
        ],
        answerIndex: 2,
        hints: [
          "Check which cultural network the US Capitol and Superman icons activate.",
          "Recall how American vs Chinese cultural primes shifted interpretations of the lone fish in Hong et al. (2000).",
        ],
        explanation:
          "In **Hong et al. (2000)**, American icons activated an independent cultural schema, increasing **internal/dispositional** attributions ('leading the group'), whereas Chinese icons elicited **external/situational** attributions ('being chased'). A frequent misconception is expecting biculturals to blend both cultures into a static midpoint rather than switching dynamically.",
      },
      {
        id: "7-hl-extensions-m4-q10",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Evaluate",
        guideRef: "hl-culture-emic-etic",
        strategy: "Evaluating pure emic vs derived etic (Perspective)",
        question:
          "In a class debate, a student argues that psychologists should abandon all etic methods completely because only emic studies are culturally valid. What is the strongest HL counter-argument from Berry's framework?",
        options: [
          "Pure emic work sacrifices cross-cultural comparability, whereas a derived etic combines local validity with comparison",
          "Etic research never requires any adaptation because psychological constructs are biologically identical everywhere",
          "Emic studies cannot study language or distress idioms because they lack quantitative reaction times",
          "Imposed-etic scales are always preferable whenever researchers face tight university funding deadlines",
        ],
        answerIndex: 0,
        hints: [
          "Recall the trade-off between pure emic inquiry and cross-cultural comparison.",
          "How does Berry's derived-etic lens preserve *both* local meaning and valid comparison?",
        ],
        explanation:
          "While **imposed etic** exports create cultural bias, pure **emic** research examines one culture in isolation and cannot test genuinely shared cross-cultural patterns. Berry's **derived etic** bridges both traditions (**Perspective**) by grounding cross-cultural comparison in verified emic foundations. Claiming all etic methods are inherently biased — or that imposed etics are acceptable — misses this essential synthesis.",
      },
      {
        id: "7-hl-extensions-m4-q11",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Calculate",
        guideRef: "hl-culture-emic-etic",
        strategy: "Change in WEIRD over-representation factor after diversifying sample",
        question:
          "A developmental study initially recruits 180 WEIRD participants and 20 non-WEIRD participants (N = 200). To reduce sampling **Bias**, the team recruits 100 additional non-WEIRD participants (new N = 300). Relative to humanity's 12% WEIRD share, by how much does the WEIRD over-representation factor **decrease**?",
        options: [
          "It decreases by 3.0× (dropping from 9.0× down to 6.0×)",
          "It decreases by 2.5× (dropping from 7.5× down to 5.0×)",
          "It decreases by 1.5× (dropping from 6.5× down to 5.0×)",
          "It decreases by 5.0× (dropping from 7.5× down to 2.5×)",
        ],
        answerIndex: 1,
        hints: [
          "First compute the initial WEIRD% (180 ÷ 200) and divide by 12% to get the initial factor.",
          "Next compute the updated WEIRD% (180 ÷ 300), divide by 12%, and subtract the new factor from the old factor.",
        ],
        explanation:
          "Initially, WEIRD share = {{(180 / 200) * 100 = 90%}}, giving a factor of {{90 / 12 = 7.5}}×. After adding 100 non-WEIRD participants, WEIRD share = {{(180 / 300) * 100 = 60%}}, giving {{60 / 12 = 5.0}}×. The reduction is {{7.5 - 5.0 = 2.5}}×. A classic calculation trap is reporting the *new* factor (5.0×) rather than the *decrease*, or mistakenly dividing 180 by 20 (9.0×) at baseline.",
      },
      {
        id: "7-hl-extensions-m4-q12",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Distinguish",
        guideRef: "hl-culture-emic-etic",
        strategy: "Globalization & local-plus-global bicultural identity (Arnett, 2002)",
        question:
          "A 16-year-old who has lived her entire life in Nairobi speaks Kikuyu and Swahili with her family while actively participating in global online science forums and international youth culture. How does Arnett (2002) characterize this developmental trajectory?",
        options: [
          "Complete cultural assimilation erasing all heritage norms through passive media exposure",
          "Classic migration-based acculturation requiring physical relocation to a Western nation",
          "Static essentialism proving urban teenagers reject local values after learning English",
          "Globalization-driven biculturalism integrating a local heritage identity with a global identity",
        ],
        answerIndex: 3,
        hints: [
          "Notice she has never physically migrated, yet she navigates both local heritage and global media worlds daily.",
          "Recall Arnett's (2002) central claim about how globalization transforms adolescent identity.",
        ],
        explanation:
          "Arnett (2002) showed that **globalization** via media, education, and cross-border flows enables adolescents to form a **bicultural (or multicultural) identity** blending heritage enculturation with a global identity — *without* physical migration. Assuming global engagement erases heritage culture completely reflects a false assimilation trap.",
      },
      {
        id: "7-hl-extensions-m4-q13",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Analyse",
        guideRef: "hl-culture-emic-etic",
        strategy: "Chiao et al. (2009) general vs contextual self-judgements",
        question:
          "In Chiao et al.'s (2009) fMRI investigation, participants endorsing collectivistic values showed greater mPFC activation for *contextual* self-descriptions ('When talking to my mother, I am respectful'), whereas individualistic endorsers activated mPFC more for *general* traits ('In general, I am honest'). What theoretical conclusion does this support?",
        options: [
          "Endorsed cultural values shape whether the neural self is encoded as context-embedded or trait-general",
          "Nationality strictly determines mPFC wiring regardless of a participant's personal cultural values",
          "Collectivistic participants cannot process abstract personality adjectives inside laboratory scanners",
          "Individualistic self-construals rely exclusively on occipital perception rather than prefrontal networks",
        ],
        answerIndex: 0,
        hints: [
          "Notice the key predictor in Chiao et al. (2009) was *endorsed* cultural values rather than passport nationality alone.",
          "Contrast context-specific relational self-schemas with cross-situational general traits.",
        ],
        explanation:
          "Chiao et al. (2009) demonstrated that personally endorsed **individualistic vs collectivistic values** predicted whether the **mPFC** responded preferentially to general vs contextual self-descriptions. This bridges Biological and Sociocultural perspectives while avoiding the trap of equating passport nationality automatically with neural self-construal.",
      },
      {
        id: "7-hl-extensions-m4-q14",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Evaluate",
        guideRef: "hl-culture-emic-etic",
        strategy: "Overcoming Likert reference-group effects (Measurement)",
        question:
          "Because Heine et al. (2002) demonstrated that cross-cultural self-report Likert scales are distorted by reference-group effects, which methodological improvement best strengthens **Measurement** validity when comparing interdependence across two cultures?",
        options: [
          "Extending the self-report Likert scale from five points to eleven points without altering item wording",
          "Replacing all non-Western participants with bilingual undergraduates living in North America",
          "Triangulating behavioural tasks or experimental priming with locally grounded emic indicators",
          "Calculating each sample's score directly from Hofstede's 1970s national index instead of testing",
        ],
        answerIndex: 2,
        hints: [
          "If subjective self-ratings shift with local peer standards, what other types of data avoid pure peer-anchored self-ratings?",
          "Think about combining behavioural/experimental measures (like Hong et al.) with local emic validity.",
        ],
        explanation:
          "Triangulating **behavioural tasks** or **experimental cultural priming** with locally validated **emic** measures overcomes the subjective peer-anchoring bias of raw Likert scales (**Heine et al., 2002**), directly strengthening **Measurement** validity. Simply adding more scale points leaves the reference-group anchor untouched, while substituting 1970s Hofstede averages invites the ecological fallacy.",
      },
      {
        id: "7-hl-extensions-m4-q15",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Apply",
        guideRef: "hl-synthesizing-extensions",
        strategy: "Culture × Motivation synthesis (IOAM vs SOAM)",
        question:
          "A secondary school in a Confucian-heritage community notices students respond lukewarmly to an individual 'Top Solo Scholar' plaque, yet voluntary revision rises sharply when the school introduces study-group recognition shared with parents and classmates. Which HL Culture × Motivation synthesis best explains this shift?",
        options: [
          "Group recognition abolished all mesolimbic dopamine prediction errors during classroom testing",
          "Shared recognition aligned goals with Socially Oriented Achievement Motivation and SDT Relatedness",
          "Solo trophies violated Berry's derived-etic sequence by removing all linguistic back-translation",
          "Students lacked capacity for Autonomy and could respond only to external tangible prizes",
        ],
        answerIndex: 1,
        hints: [
          "Connect Yu and Yang's (1994) distinction between IOAM and SOAM to Deci and Ryan's need for Relatedness.",
          "Remember that valuing family and peer recognition does not mean lacking Autonomy.",
        ],
        explanation:
          "Shared group-and-family recognition resonated with **Socially Oriented Achievement Motivation (SOAM)** (Yu & Yang, 1994) and supported **Relatedness** within **Self-Determination Theory**, unlike solo **IOAM** rankings. A frequent student trap is claiming interdependent learners lack Autonomy — as **Iyengar & Lepper (1999)** and SDT show, volitional endorsement of valued social goals harmonizes Autonomy with Relatedness.",
      },
      {
        id: "7-hl-extensions-m4-q16",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Evaluate",
        guideRef: "hl-synthesizing-extensions",
        strategy: "Culture × Technology: WEIRD-trained AI mental-health chatbot",
        question:
          "A digital-health company deploys an AI mental-health chatbot trained predominantly on US university counselling transcripts into East Asian secondary schools. The bot routinely under-flags distressed students who describe fatigue and bodily tension (*shenjing shuairuo*) rather than Western mood labels. Which conceptual diagnosis is most accurate?",
        options: [
          "Benign online disinhibition improved diagnostic accuracy while eliminating reference-group bias",
          "Cognitive offloading caused students to forget their own somatic symptoms during text chats",
          "Task-switching reaction-time costs prevented the algorithm from parsing East Asian grammar",
          "WEIRD training-data Bias created an imposed-etic Measurement failure breaching ethical Responsibility",
        ],
        answerIndex: 3,
        hints: [
          "Look at who generated the training dataset and what cultural idiom of distress the chatbot failed to recognize.",
          "Connect algorithmic cultural Bias to clinical Measurement error and ethical Responsibility.",
        ],
        explanation:
          "Training an AI mental-health tool mainly on WEIRD transcripts automates an **imposed etic** (**Bias**): failing to detect local emic idioms of distress like *shenjing shuairuo* ruins diagnostic **Measurement** validity and breaches ethical **Responsibility** toward vulnerable youth. Blaming student memory offloading misses the upstream algorithmic training bias.",
      },
      {
        id: "7-hl-extensions-m4-q17",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Evaluate",
        guideRef: "hl-culture-emic-etic",
        strategy: "Causality comparison: Zhu et al. (2007) vs Hong et al. (2000)",
        question:
          "Why can Zhu et al.'s (2007) fMRI comparison of Western and Chinese university students NOT, on its own, prove with certainty that cultural norms alone caused the observed mPFC differences?",
        options: [
          "fMRI scanners cannot record signals from the prefrontal cortex during silent reading tasks",
          "Comparing pre-existing national groups is quasi-experimental and confounds culture with language and schooling",
          "Chinese participants were randomly assigned to forget their mothers prior to entering the scanner",
          "Western students had never heard of the public figures included in the baseline condition",
        ],
        answerIndex: 1,
        hints: [
          "Ask whether researchers could randomly assign participants at birth to grow up in China versus the West.",
          "Contrast quasi-experimental cross-national comparisons with randomized cultural priming (Hong et al., 2000).",
        ],
        explanation:
          "Because nationality is a **pre-existing quasi-experimental variable**, Zhu et al. (2007) cannot fully separate cultural self-construal from confounding factors such as native language, schooling, or environment (**Causality**). That is why triangulating with randomized cultural priming (**Hong et al., 2000**) and value-endorsement analyses (**Chiao et al., 2009**) is vital — avoiding the trap of treating brain imaging as automatic causal proof.",
      },
      {
        id: "7-hl-extensions-m4-q18",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Apply",
        guideRef: "hl-culture-emic-etic",
        strategy: "Ethical Responsibility & ecological-fallacy stereotyping",
        question:
          "A clinic director reads that Country K scores high on Hofstede's Power Distance index and therefore instructs physicians not to offer treatment choices to patients born in Country K, assuming they prefer doctors to decide unilaterally. Why does this policy violate FA2027 **Responsibility**?",
        options: [
          "Acting on an ecological-fallacy stereotype strips individual patients of informed autonomy and fair care",
          "Hofstede's Power Distance index applies exclusively to smartphone use rather than healthcare settings",
          "Patients from high Power Distance nations always suffer negative dopamine prediction errors in clinics",
          "Offering treatment choices triggers an imposed-etic reference-group effect on medical consent forms",
        ],
        answerIndex: 0,
        hints: [
          "Identify the logical error of stereotyping an individual patient from a country average.",
          "Connect that stereotyping directly to the ethical duty to respect each patient's informed consent.",
        ],
        explanation:
          "Withholding medical choices based on a national Hofstede score turns the **ecological fallacy** into real-world ethical harm, violating **Responsibility** by stereotyping patients and undermining informed consent and autonomy. A common trap is confusing respect for cultural diversity with stripping away individual choice without asking the patient.",
      },
      {
        id: "7-hl-extensions-m4-q19",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Analyse",
        guideRef: "hl-culture-emic-etic",
        strategy: "Bicultural frame-switching in everyday international school contexts",
        question:
          "A multilingual IB student in Singapore debates assertively during an English seminar yet uses deferential indirect communication at a Mandarin family dinner that same evening. Why does Hong et al.'s (2000) model explain this better than claiming the student has an 'inconsistent personality'?",
        options: [
          "She has lost all heritage enculturation and relies solely on Western classroom norms",
          "Her behaviour reflects fixed genetic essentialism switching unpredictably with evening fatigue",
          "She averages both cultures into a single static behavioural score across every setting",
          "Language and social context dynamically activate distinct internalized cultural knowledge networks",
        ],
        answerIndex: 3,
        hints: [
          "Recall how Hong et al. conceptualized culture inside bicultural minds: fixed single trait or dual accessible schemas?",
          "Look at the situational cues (language, classroom vs family table) triggering each communication style.",
        ],
        explanation:
          "Under **Hong et al.'s (2000)** dynamic constructivist model, biculturals hold **dual internalized cultural networks** that shift flexibly via **bicultural frame-switching** when cued by language, icons, or social setting. Labelling context-sensitive adaptation as 'inconsistency' or expecting a single static blend reflects an essentialist misconception.",
      },
      {
        id: "7-hl-extensions-m4-q20",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Evaluate",
        guideRef: "hl-synthesizing-extensions",
        strategy: "Perspective triangulation across Bio, Cog & Soc in Culture",
        question:
          "Why does the IB FA2027 HL framework require integrating Biological (Zhu et al., 2007), Cognitive (Hong et al., 2000), and Sociocultural (Berry; Henrich et al., 2010) evidence when evaluating how **Culture** shapes human behaviour?",
        options: [
          "Biological fMRI studies alone prove cultural norms are unchangeable once adulthood begins",
          "Sociocultural surveys are invalid unless every participant also completes an optical-illusion test",
          "Triangulating levels via Perspective captures neural, schema, and social forces without reductionism",
          "Cognitive priming replaces the need to audit WEIRD sampling bias in cross-cultural journals",
        ],
        answerIndex: 2,
        hints: [
          "Recall how the Core Concept of Perspective guards against single-level reductionism.",
          "Notice what each of the three approaches adds: mPFC plasticity, dynamic schema priming, and macro/sampling critique.",
        ],
        explanation:
          "Deploying **Perspective** across Biological, Cognitive, and Sociocultural evidence demonstrates that culture operates simultaneously as neuroplastic brain organization (**Zhu et al., 2007**), context-activated cognitive schemas (**Hong et al., 2000**), and macro-level norms and measurement frameworks (**Berry; Henrich et al., 2010**). Relying on a single approach falls into biological reductionism or ignores cognitive mechanisms.",
      },
    ],
  },
  {
    id: "7-hl-extensions-m5",
    title: "MCQ Paper 5 · Reward Circuits, SDT & Achievement Motivation (HL)",
    level: "HL",
    questions: [
      {
        id: "7-hl-extensions-m5-q01",
        kind: "mcq",
        level: "HL",
        difficulty: "warmup",
        commandTerm: "Identify",
        guideRef: "hl-motivation-reward-sdt",
        strategy: "Anatomy of the mesolimbic dopamine pathway",
        question:
          "Which neural projection forms the primary **mesolimbic dopamine pathway** central to human and animal motivational pursuit?",
        options: [
          "From the primary visual cortex to the cerebellum and occipital association lobe",
          "From the ventral tegmental area (VTA) to the nucleus accumbens (NAc) and prefrontal cortex",
          "From the hippocampus exclusively to the brainstem medulla and spinal motor neurons",
          "From the somatosensory strip to the temporal auditory cortex and corpus callosum",
        ],
        answerIndex: 1,
        hints: [
          "Recall the midbrain starting nucleus (abbreviated VTA) and the ventral striatal target (abbreviated NAc).",
        ],
        explanation:
          "The **mesolimbic dopamine pathway** projects from the **ventral tegmental area (VTA)** in the midbrain to the **nucleus accumbens (NAc)** and **prefrontal cortex (PFC)**, signalling reward prediction errors and incentive salience. A common exam mistake is naming sensory-motor pathways or treating dopamine as a hormone circulating in blood rather than a targeted neural tract.",
      },
      {
        id: "7-hl-extensions-m5-q02",
        kind: "mcq",
        level: "HL",
        difficulty: "warmup",
        commandTerm: "Distinguish",
        guideRef: "hl-motivation-reward-sdt",
        strategy: "Neurochemical dissociation of 'wanting' vs 'liking'",
        question:
          "In Berridge and Robinson's (1998) incentive-salience model, mesolimbic dopamine drives motivational **'wanting'**. Which distinct neurochemical systems primarily mediate sensory hedonic **'liking'**?",
        options: [
          "Adrenaline and noradrenaline projections originating in the adrenal medulla",
          "Acetylcholine neuromuscular junctions controlling voluntary skeletal muscles",
          "Cortisol and melatonin receptors regulated by the circadian suprachiasmatic nucleus",
          "Opioid and endocannabinoid 'hedonic hotspots' separate from dopamine craving tracts",
        ],
        answerIndex: 3,
        hints: [
          "Recall which two classes of neurochemicals act in specialized 'hedonic hotspots' to generate pleasure.",
        ],
        explanation:
          "Berridge and Robinson (1998) distinguished dopamine-driven **'wanting'** (craving and cue-triggered pursuit) from sensory **'liking'** (pleasure), which depends primarily on **opioid and endocannabinoid hedonic hotspots**. Students often fall into the textbook trap of calling dopamine itself the 'pleasure hormone' or confusing pleasure circuits with stress hormones like cortisol.",
      },
      {
        id: "7-hl-extensions-m5-q03",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Apply",
        guideRef: "hl-motivation-reward-sdt",
        strategy: "Mapping 0 RPE, −RPE, and +RPE across trials (Schultz et al., 1997)",
        question:
          "A student opens a study app expecting its routine daily 10-point bonus. On Monday she receives 10 points; on Tuesday a glitch delivers 0 points; on Wednesday a surprise event awards 50 points. In what exact order do VTA dopamine neurons respond across Monday, Tuesday, and Wednesday?",
        options: [
          "Baseline firing (zero RPE) Monday, dip below baseline (−RPE) Tuesday, sharp burst (+RPE) Wednesday",
          "Sharp burst (+RPE) Monday, baseline firing (zero RPE) Tuesday, dip below baseline (−RPE) Wednesday",
          "Dip below baseline (−RPE) Monday, sharp burst (+RPE) Tuesday, baseline firing (zero RPE) Wednesday",
          "Sharp burst (+RPE) on all three days because opening a digital app always releases dopamine",
        ],
        answerIndex: 0,
        hints: [
          "Apply RPE = R_actual − R_expected separately to Monday (10 − 10), Tuesday (0 − 10), and Wednesday (50 − 10).",
          "Match zero RPE to baseline, negative RPE to a dip below baseline, and positive RPE to a phasic burst.",
        ],
        explanation:
          "Monday yields {{10 - 10 = 0}} (**zero RPE**, baseline firing); Tuesday yields {{0 - 10 = -10}} (**negative RPE**, firing dips below baseline); Wednesday yields {{50 - 10 = +40}} (**positive RPE**, sharp dopamine burst). A classic trap is expecting a dopamine spike on Monday simply because 10 points were received, forgetting that fully predicted rewards produce zero RPE.",
      },
      {
        id: "7-hl-extensions-m5-q04",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Calculate",
        guideRef: "hl-motivation-reward-sdt",
        strategy: "Overjustification engagement drop (%) calculation",
        question:
          "In a music-school experiment, children who intrinsically enjoyed guitar averaged 50 minutes per week of voluntary practice before a controlling cash-per-song program began. After payments ended, voluntary practice fell to 32 minutes per week. What was the **percentage drop** in voluntary practice?",
        options: [
          "18% decrease in voluntary guitar practice time",
          "64% decrease in voluntary guitar practice time",
          "36% decrease in voluntary guitar practice time",
          "56% decrease in voluntary guitar practice time",
        ],
        answerIndex: 2,
        hints: [
          "Find the raw drop in minutes: 50 − 32 = 18 minutes.",
          "Divide the drop (18) by the original 50-minute baseline, then multiply by 100.",
        ],
        explanation:
          "Drop = {{50 - 32 = 18}} minutes. Percentage decrease = {{(18 / 50) * 100 = 36%}}. Common traps include stopping at the raw minute difference (18%), reporting the remaining share ({{32 / 50 = 64%}}), or dividing by the post-reward value ({{18 / 32 = 56.25%}}) instead of the baseline.",
      },
      {
        id: "7-hl-extensions-m5-q05",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Apply",
        guideRef: "hl-motivation-reward-sdt",
        strategy: "Identifying Amotivation on the SDT continuum",
        question:
          "A Year 12 pupil believes no amount of effort can raise her physics mark, feels zero intention to revise, and hands in blank worksheets without experiencing guilt or chasing any external prizes. Where does she sit on Deci and Ryan's **SDT internalization continuum**?",
        options: [
          "External regulation — working solely to earn rewards or evade immediate punishment",
          "Amotivation — lacking intentionality and perceiving no link between action and outcome",
          "Introjected regulation — pushing herself reluctantly to escape internal shame or anxiety",
          "Identified regulation — endorsing physics revision as useful for a distant career aim",
        ],
        answerIndex: 1,
        hints: [
          "Look at the far left end of the SDT continuum where intentional motivation is absent altogether.",
          "Notice she neither chases rewards (external) nor feels internal guilt (introjected).",
        ],
        explanation:
          "**Amotivation** occupies the non-self-determined anchor of Deci and Ryan's continuum, defined by a complete lack of intention to act or belief that effort produces outcomes. Students sometimes mistake passive disengagement for external or introjected regulation, both of which still involve active — albeit controlled — behavioural effort.",
      },
      {
        id: "7-hl-extensions-m5-q06",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Apply",
        guideRef: "hl-motivation-reward-sdt",
        strategy: "Contrasting External vs Identified regulation (SDT)",
        question:
          "Two students attend an after-school robotics club: Maya attends strictly because her parents pay her $20 per session and threaten to take her console if she skips; Liam finds soldering tedious yet attends willingly because he values becoming a biomedical engineer. Which SDT pair accurately classifies them?",
        options: [
          "Maya displays controlled external regulation; Liam displays autonomous identified regulation",
          "Maya displays introjected regulation; Liam displays pure sensory intrinsic motivation",
          "Maya displays amotivation; Liam displays controlled external regulation for grades",
          "Maya displays integrated regulation; Liam displays guilt-driven introjected regulation",
        ],
        answerIndex: 0,
        hints: [
          "Maya acts for explicit money and punishment avoidance; Liam acts for a personally valued career goal despite finding the task tedious.",
          "Remember that finding a task tedious rules out pure intrinsic motivation.",
        ],
        explanation:
          "Maya exemplifies **external regulation** (chasing tangible rewards and avoiding punishment), whereas Liam exemplifies **identified regulation** (autonomously endorsing a non-fun task because its outcome aligns with personally valued goals). A frequent trap is labelling Liam 'intrinsically motivated' even though he finds soldering tedious — intrinsic motivation requires enjoying the activity itself.",
      },
      {
        id: "7-hl-extensions-m5-q07",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Distinguish",
        guideRef: "hl-motivation-reward-sdt",
        strategy: "SDT Basic Need of Competence",
        question:
          "A swimming coach breaks freestyle turns into step-by-step challenges calibrated just above each athlete's current skill and provides clear, constructive video feedback highlighting measurable technical gains. Which single **SDT basic psychological need** is most directly nurtured?",
        options: [
          "Relatedness — building affectionate interpersonal solidarity across team rivalries",
          "Autonomy — allowing swimmers to skip structured training whenever they prefer",
          "Introjection — tying self-worth to winning medals so athletes avoid public shame",
          "Competence — fostering mastery and effectiveness through optimal challenge and feedback",
        ],
        answerIndex: 3,
        hints: [
          "Focus on 'optimal challenge', 'measurable gains', and 'constructive feedback'.",
          "Match those instructional features to one letter of Deci & Ryan's CAR triad.",
        ],
        explanation:
          "Calibrated optimal challenge paired with constructive mastery feedback directly satisfies **Competence** (feeling capable, effective, and growing) in **Self-Determination Theory**. Students sometimes pick Autonomy whenever a coach behaves supportively, even when the exact mechanism described is skill mastery rather than choice.",
      },
      {
        id: "7-hl-extensions-m5-q08",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Apply",
        guideRef: "hl-motivation-reward-sdt",
        strategy: "SDT Basic Need of Relatedness",
        question:
          "After transferring to a new school, a quiet student joins a collaborative biology group where peers genuinely listen to her reasoning and celebrate shared progress; her voluntary study hours double even though grading criteria remain unchanged. Which **SDT basic psychological need** best explains this rise in motivation?",
        options: [
          "Amotivation — removing external exam stakes so studying feels effortless",
          "Competence — receiving automated algorithmic scores after each textbook quiz",
          "Relatedness — experiencing meaningful connection, respect, and care from peers",
          "Autonomy — studying completely alone without any teacher or peer input",
        ],
        answerIndex: 2,
        hints: [
          "Notice grading rules and task difficulty did not change — what shifted was social belonging and respect.",
          "Identify which element of the CAR triad captures feeling cared for and connected.",
        ],
        explanation:
          "Experiencing genuine respect, belonging, and interpersonal care directly satisfies **Relatedness**, one of Deci and Ryan's three universal basic psychological needs fueling internalized motivation. A common trap is misidentifying supportive group work as thwarting Autonomy — in SDT, Autonomy means volition, not working in isolation.",
      },
      {
        id: "7-hl-extensions-m5-q09",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Evaluate",
        guideRef: "hl-motivation-reward-sdt",
        strategy: "Exact conditions triggering overjustification (Deci, 1971; Lepper et al., 1973)",
        question:
          "According to **Cognitive Evaluation Theory** (Deci, 1971; Lepper et al., 1973), which specific set of reward characteristics most reliably produces the **overjustification effect**?",
        options: [
          "Rewards that are expected in advance, tangible, and perceived as controlling behaviour",
          "Rewards that are unexpected surprises delivered verbally to affirm growing skill",
          "Informational written comments explaining why a student's strategy improved accuracy",
          "Intrinsic curiosity cues combined with warm peer recognition during group projects",
        ],
        answerIndex: 0,
        hints: [
          "Recall the exact three adjectives in the guide describing rewards that crowd out intrinsic drive.",
          "Eliminate unexpected bonuses and informational feedback, which preserve Autonomy.",
        ],
        explanation:
          "Under **Cognitive Evaluation Theory**, external rewards undermine intrinsic motivation only when they are **expected, tangible, and perceived as controlling**, thereby thwarting **Autonomy**. Claiming that unexpected verbal praise or informational feedback triggers overjustification is a widespread exam misconception.",
      },
      {
        id: "7-hl-extensions-m5-q10",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Calculate",
        guideRef: "hl-motivation-reward-sdt",
        strategy: "Converting Sisk et al. (2018) correlation to R² variance explained",
        question:
          "Sisk et al.'s (2018) meta-analysis of 273 effect sizes (N > 365,000) reported an average correlation of approximately `r = 0.10` between growth mindset and academic achievement. Approximately what percentage of variance (`R² × 100%`) in achievement does growth mindset explain on average?",
        options: [
          "10.0% of variance in academic achievement",
          "1.0% of variance in academic achievement",
          "0.1% of variance in academic achievement",
          "20.0% of variance in academic achievement",
        ],
        answerIndex: 1,
        hints: [
          "Square the correlation coefficient first: R² = (0.10)².",
          "Multiply R² by 100 to convert the decimal proportion into a percentage.",
        ],
        explanation:
          "Variance explained = {{0.10^2 * 100 = 0.01 * 100 = 1.0%}}. Squaring `r` demonstrates quantitatively why Sisk et al. (2018) urged caution against overselling mindset as a universal cure-all (**Measurement**). The most common student trap is multiplying `r` by 100 without squaring first, falsely inflating 1% into 10%.",
      },
      {
        id: "7-hl-extensions-m5-q11",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Analyse",
        guideRef: "hl-motivation-reward-sdt",
        strategy: "Critiquing biological reductionism in motivation (Perspective)",
        question:
          "A pop-science article declares: 'Human school motivation is nothing more than mesolimbic dopamine bursts.' Which pair of empirical studies most powerfully refutes this biologically reductionist claim?",
        options: [
          "Zhu et al. (2007) and Chiao et al. (2009), showing prefrontal blood flow rises during sleep",
          "Schultz et al. (1997) and Berridge & Robinson (1998), proving opioids control exam scores",
          "Sparrow et al. (2011) and Ward et al. (2017), showing silent phones alter trivia folder recall",
          "Lepper et al. (1973) and Iyengar & Lepper (1999), showing perceived control and cultural norms reshape drive",
        ],
        answerIndex: 3,
        hints: [
          "Look for motivational research demonstrating cognitive appraisals (Autonomy) and cultural meanings (SOAM / mother choice) drive engagement.",
          "Eliminate pairs that come from memory/perception rather than motivation.",
        ],
        explanation:
          "**Lepper et al. (1973)** showed cognitive appraisals of controlling rewards alter intrinsic motivation, while **Iyengar & Lepper (1999)** showed cultural norms moderate whether personal vs trusted-mother choice maximizes drive — proving motivation cannot be reduced solely to dopamine firing (**Perspective**). Confusing digital-memory studies with motivational refutations misses the exact construct.",
      },
      {
        id: "7-hl-extensions-m5-q12",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Apply",
        guideRef: "hl-motivation-reward-sdt",
        strategy: "Experimenter Choice condition in Iyengar & Lepper (1999)",
        question:
          "In Iyengar and Lepper's (1999) anagram study comparing Anglo-American and Asian-American 7-to-9-year-olds, why did **neither** cultural group reach peak intrinsic motivation in the **Experimenter Choice** condition?",
        options: [
          "The experimenter gave children unsolvable anagrams that induced immediate learned helplessness",
          "Both cultural groups only responded when offered expected cash payments for solving puzzles",
          "Having an unfamiliar stranger dictate the task lacked both personal Autonomy and trusted in-group Relatedness",
          "Anagrams activated reference-group Likert bias that prevented children from reading instructions",
        ],
        answerIndex: 2,
        hints: [
          "Compare 'Experimenter Choice' against 'Personal Choice' (best for Anglo-American children) and 'Mother/Peer Choice' (best for Asian-American children).",
          "Ask what psychological bond an unfamiliar experimenter lacks compared to oneself or one's trusted mother.",
        ],
        explanation:
          "When an **unfamiliar experimenter** dictated the anagrams, Anglo-American children lost personal **Autonomy**, while Asian-American children lacked the trusted in-group **Relatedness** and voluntary endorsement present in the Mother/Peer condition. A common misconception is assuming Asian-American children preferred *any* adult authority figure rather than specifically *trusted in-group* figures.",
      },
      {
        id: "7-hl-extensions-m5-q13",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Evaluate",
        guideRef: "hl-motivation-reward-sdt",
        strategy: "Generalizing animal neuroscience (Berridge & Robinson, 1998) to humans",
        question:
          "When citing Berridge and Robinson's (1998) dopamine-depletion sucrose experiments to explain compulsive smartphone checking in IB teenagers, which methodological evaluation point is most essential?",
        options: [
          "Rodent experiments suffer from severe Likert reference-group effects across laboratory cages",
          "Extrapolating animal neurochemistry directly to human digital habits overlooks symbolic SDT and cultural goals",
          "Depleting dopamine in laboratory animals lacked experimental control over sucrose delivery",
          "Hedonic tongue-licking reactions prove human teenagers experience zero sensory pleasure online",
        ],
        answerIndex: 1,
        hints: [
          "Think about the gap between rodent sucrose-seeking in a lab and human adolescents navigating social status, streaks, and cultural norms.",
          "Connect animal-to-human generalization to **Perspective** and ecological **Measurement**.",
        ],
        explanation:
          "Although Berridge and Robinson's (1998) animal experiments provide high causal precision (**Causality**), generalizing directly from rodent sucrose pursuit to adolescent app checking risks **biological reductionism**, overlooking higher-order symbolic goals, **SDT** needs, and cultural norms (**Perspective**). Claiming their animal design lacked control gets the methodological trade-off backwards.",
      },
      {
        id: "7-hl-extensions-m5-q14",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Evaluate",
        guideRef: "hl-motivation-reward-sdt",
        strategy: "Causality comparison: Lepper et al. (1973) vs correlational mindset studies",
        question:
          "From a **Causality** standpoint, why does Lepper, Greene, and Nisbett's (1973) preschool drawing study provide stronger causal proof of the overjustification effect than cross-sectional growth-mindset surveys do for grade gains?",
        options: [
          "Lepper randomly allocated already-interested children across reward conditions, isolating reward expectation",
          "Lepper surveyed over 365,000 pupils across 273 countries, eliminating all cultural sampling bias",
          "Mindset surveys never compute statistical significance values when correlating beliefs with school marks",
          "Lepper used fMRI scans to prove gold-star certificates directly blocked VTA dopamine receptors",
        ],
        answerIndex: 0,
        hints: [
          "Compare randomized experimental manipulation (Expected vs Unexpected vs No Award) against observational correlation.",
          "Remember what random allocation controls regarding pre-existing individual differences.",
        ],
        explanation:
          "By selecting children with baseline interest in drawing and **randomly allocating** them to Expected Award, Unexpected Award, or No-Award conditions, **Lepper et al. (1973)** isolated expected controlling rewards as the causal trigger of later free-choice drops (**Causality**). By contrast, correlational mindset data cannot rule out reverse causality (higher grades fostering growth beliefs) or socioeconomic third variables.",
      },
      {
        id: "7-hl-extensions-m5-q15",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Apply",
        guideRef: "hl-motivation-reward-sdt",
        strategy: "Refuting the 'Autonomy = working alone' misconception",
        question:
          "A student writes in a mock essay: 'Because East Asian students often study cooperatively to honour their families, Deci and Ryan's need for Autonomy does not apply outside Western countries.' Which conceptual flaw undermines this argument?",
        options: [
          "Confusing Competence with Reward Prediction Error in mesolimbic dopamine neurons",
          "Assuming Yu and Yang's Socially Oriented Achievement Motivation operates only in sports",
          "Equating SDT Autonomy with isolated individualism rather than volitional endorsement of choices",
          "Forgetting that Deci and Ryan restricted SDT exclusively to preschool drawing experiments",
        ],
        answerIndex: 2,
        hints: [
          "Re-read SDT's precise definition of Autonomy: does it mean 'working alone' or 'acting with volition and ownership'?",
          "Recall how SDT interprets Asian-American children endorsing a trusted mother's choice in Iyengar & Lepper (1999).",
        ],
        explanation:
          "In **Self-Determination Theory**, **Autonomy** means experiencing **volition and wholehearted endorsement**, NOT isolated individualism or working alone. When students willingly endorse family or community goals (**SOAM**), Autonomy and **Relatedness** reinforce each other rather than clashing — exposing a classic IB exam misconception.",
      },
      {
        id: "7-hl-extensions-m5-q16",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Evaluate",
        guideRef: "hl-motivation-reward-sdt",
        strategy: "Evidence-based mindset policy (Sisk et al., 2018; Measurement & Responsibility)",
        question:
          "Synthesizing Sisk et al.'s (2018) meta-analysis (`d ≈ 0.08` overall, yet meaningfully larger gains among academically at-risk and lower-SES students), which school-district policy best reflects **Measurement** and **Responsibility**?",
        options: [
          "Cancel remedial tutoring and devote the entire district budget to weekly mindset posters",
          "Ban all growth-mindset vocabulary permanently because overall average effects were under d = 0.50",
          "Mandate growth-mindset quizzes solely for top-scoring wealthy students who already earn high marks",
          "Offer targeted mindset support for at-risk learners as a supplement alongside material tutoring resources",
        ],
        answerIndex: 3,
        hints: [
          "Avoid both extremes: neither overselling a small overall effect nor discarding genuine subgroup benefits.",
          "Pair targeted psychological support with structural educational resources.",
        ],
        explanation:
          "Because Sisk et al. (2018) found tiny average effects (`d ≈ 0.08`) yet meaningful gains for **academically at-risk and lower-SES students**, responsible policy targets low-cost mindset support to those groups **alongside** structural funding and tutoring — honoring both **Measurement** accuracy and ethical **Responsibility** against blaming learners for systemic disadvantage.",
      },
      {
        id: "7-hl-extensions-m5-q17",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Apply",
        guideRef: "hl-synthesizing-extensions",
        strategy: "Gamified streak-loss warnings (Bio −RPE × Cog Introjected Regulation)",
        question:
          "At 11:30 pm, a language-learning app flashes a crying mascot warning: 'Finish one drill in 29 minutes or lose your 140-day streak!' Which multi-approach HL synthesis best explains why an exhausted user opens the app despite no longer enjoying the drills?",
        options: [
          "Threatened streak loss evokes negative RPE avoidance (Biological) and guilt-driven introjected regulation (Cognitive)",
          "Streak alerts satisfy pure intrinsic curiosity (Cognitive) while elevating opioid hedonic pleasure (Biological)",
          "Late-night mascot icons trigger bicultural frame-switching (Sociocultural) that eliminates sleep displacement (Biological)",
          "Countdown clocks convert external regulation into harmonious integrated regulation (Cognitive) via zero RPE (Biological)",
        ],
        answerIndex: 0,
        hints: [
          "Biologically, losing an expected 140-day streak threatens a sharp negative RPE (−RPE).",
          "Cognitively, obeying an internal guilt/anxiety tug without genuine enjoyment matches which controlled SDT stage?",
        ],
        explanation:
          "Threatened loss of a prized streak pairs anticipated **negative Reward Prediction Error (−RPE)** and cue-triggered 'wanting' (Biological) with guilt- and anxiety-policed **introjected regulation** on the SDT continuum (Cognitive), sustaining late-night checking even when hedonic enjoyment ('liking') has vanished. Mistaking streak guilt for intrinsic or integrated motivation is a common trap.",
      },
      {
        id: "7-hl-extensions-m5-q18",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Calculate",
        guideRef: "hl-motivation-reward-sdt",
        strategy: "Reverse calculation of remaining voluntary time after overjustification drop",
        question:
          "A school reading club records a baseline average of 120 minutes per week of voluntary reading. After a controlling voucher program causes a **35%** overjustification drop once vouchers end, how many minutes per week of voluntary reading remain?",
        options: [
          "42 minutes per week of voluntary reading remain",
          "85 minutes per week of voluntary reading remain",
          "78 minutes per week of voluntary reading remain",
          "90 minutes per week of voluntary reading remain",
        ],
        answerIndex: 2,
        hints: [
          "First find 35% of 120 minutes to compute how many minutes were lost.",
          "Subtract the lost minutes from the 120-minute baseline (or multiply 120 by 0.65).",
        ],
        explanation:
          "Minutes lost = {{0.35 * 120 = 42}} minutes; remaining voluntary reading = {{120 - 42 = 78}} minutes (equivalently {{120 * 0.65 = 78}}). Two classic calculation traps appear here: reporting the *lost* amount (42 minutes) instead of what remains, or subtracting 35 directly from 120 to get 85.",
      },
      {
        id: "7-hl-extensions-m5-q19",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Evaluate",
        guideRef: "hl-motivation-reward-sdt",
        strategy: "Sampling & species generalizability limits (Bias / Perspective)",
        question:
          "What shared generalizability caution (**Bias** and **Perspective**) must an HL student note when applying classic evidence from **Lepper et al. (1973)** and **Schultz et al. (1997)** to modern global secondary classrooms?",
        options: [
          "Both studies relied exclusively on cross-sectional teen surveys with N > 300,000, inflating p-values",
          "Narrow WEIRD preschool samples and non-human primate recordings require diverse human classroom replication",
          "Neither study measured any quantitative behavioural or neural variable under controlled conditions",
          "Both experiments used smartphone notification chimes that have lost temporal validity since 2011",
        ],
        answerIndex: 1,
        hints: [
          "Check *who* (or *what species*) participated in Lepper et al. (1973) and Schultz et al. (1997).",
          "Consider developmental age, cultural setting, and species differences when generalizing to global adolescents.",
        ],
        explanation:
          "**Lepper et al. (1973)** tested WEIRD preschool children in a US nursery setting, while **Schultz et al. (1997)** recorded midbrain dopamine neurons in non-human primates. Extending both cleanly to diverse global adolescents therefore requires cross-cultural human replication (**Bias** & **Perspective**) — avoiding the trap of dismissing their internal experimental controls while still acknowledging population limits.",
      },
      {
        id: "7-hl-extensions-m5-q20",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Evaluate",
        guideRef: "hl-synthesizing-extensions",
        strategy: "Ethical Responsibility of dark-pattern gamification for youth",
        question:
          "Why do HL psychologists frame dark-pattern variable-ratio loot boxes and guilt-inducing streak warnings inside apps marketed to 13-year-olds as an urgent ethical **Responsibility** concern rather than benign motivation?",
        options: [
          "Variable-ratio schedules completely abolish sensory opioid activity during adolescent brain development",
          "Streak alerts violate Hofstede's Power Distance index exclusively within North American classrooms",
          "Gamified apps eliminate all working-memory capacity permanently even when phones are powered off",
          "Exploiting mesolimbic +RPE craving and introjected guilt undermines adolescent autonomy for commercial gain",
        ],
        answerIndex: 3,
        hints: [
          "Connect dark-pattern variable-ratio rewards (Schultz / Berridge) and streak pressure (SDT) to adolescent vulnerability.",
          "Recall how the guide defines tech designers' ethical Responsibility toward youth.",
        ],
        explanation:
          "Under **Responsibility**, designers owe heightened ethical protection to minors: engineering dark-pattern variable-ratio feeds and streak guilt deliberately hijacks mesolimbic **+RPE / 'wanting'** and erodes **SDT Autonomy** to maximize commercial screen time. Overclaiming permanent brain damage or abolishing opioid activity is an inaccurate trap that weakens an otherwise strong ethical evaluation.",
      },
    ],
  },
  {
    id: "7-hl-extensions-m6",
    title: "MCQ Paper 6 · Digital Cognition, AI Ethics & 3×3×6 HL Synthesis (HL)",
    level: "HL",
    questions: [
      {
        id: "7-hl-extensions-m6-q01",
        kind: "mcq",
        level: "HL",
        difficulty: "warmup",
        commandTerm: "Define",
        guideRef: "hl-technology-cognition-social",
        strategy: "Transactive memory system (Sparrow, Liu & Wegner, 2011)",
        question:
          "In Sparrow, Liu, and Wegner's (2011) analysis of the 'Google effect', what specifically makes the internet function as a **transactive memory system**?",
        options: [
          "Users store duplicate photographic copies of every webpage inside long-term episodic memory",
          "Search engines automatically upload neural traces directly into human working memory",
          "Typing facts on keyboards prevents any forgetting by strengthening phonological rehearsal",
          "People encode where and how to retrieve external facts rather than memorizing facts internally",
        ],
        answerIndex: 3,
        hints: [
          "Recall what participants remembered *better* when they believed typed trivia files would be saved.",
        ],
        explanation:
          "In a **transactive memory system** (**Sparrow, Liu & Wegner, 2011**), memory responsibility is shared with an external partner — here the computer or internet — so users encode *where* to locate information (e.g. which folder) rather than the facts themselves. A common trap is assuming cognitive offloading strengthens internal verbatim recall rather than redirecting it toward retrieval pathways.",
      },
      {
        id: "7-hl-extensions-m6-q02",
        kind: "mcq",
        level: "HL",
        difficulty: "warmup",
        commandTerm: "Identify",
        guideRef: "hl-technology-cognition-social",
        strategy: "Ward et al. (2017) dependent variables & dependence moderator",
        question:
          "In Ward et al.'s (2017) 'Brain Drain' experiment, which two cognitive capacities declined when a silenced smartphone sat on the desk, and which participants experienced the steepest drop?",
        options: [
          "Long-term autobiographical recall and colour naming, steepest among light phone users",
          "Available working memory (OSpan) and fluid intelligence (Raven's Matrices), steepest in high-dependence users",
          "Visual depth perception and lexical fluency, steepest among participants using desktop laptops",
          "Implicit procedural typing speed and empathy ratings, steepest in zero-dependence phone users",
        ],
        answerIndex: 1,
        hints: [
          "Recall the two standardized lab tasks (OSpan and Raven's Matrices) and who felt the strongest automatic checking pull.",
        ],
        explanation:
          "Ward et al. (2017) found that desk proximity of a silent phone impaired both **available working memory (OSpan)** and **fluid intelligence (Raven's Matrices)**, with the steepest cognitive cost among participants reporting **high smartphone dependence**. Students sometimes assume low-dependence users are more distracted because phones are novel to them, whereas habitual high-dependence users must expend more inhibitory effort.",
      },
      {
        id: "7-hl-extensions-m6-q03",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Analyse",
        guideRef: "hl-technology-cognition-social",
        strategy: "Ophir, Nass & Wagner (2009) cognitive-control tasks",
        question:
          "In Ophir, Nass, and Wagner's (2009) laboratory experiments comparing Heavy Media Multitaskers (HMMs) and Light Media Multitaskers (LMMs), what specific cognitive-control deficits did HMMs exhibit?",
        options: [
          "HMMs reacted faster on rule switches yet forgot every single red target rectangle immediately",
          "HMMs ignored blue distractors effortlessly yet failed to recognize printed alphabet letters",
          "HMMs struggled to filter irrelevant blue distractors and carried lingering prior rule sets across switches",
          "HMMs outperformed LMMs on both filtering and task switching once smartphone alerts were muted",
        ],
        answerIndex: 2,
        hints: [
          "Recall the two laboratory paradigms in Ophir et al. (2009): tracking red while ignoring blue rectangles, and switching between letter and number rules.",
          "Did Heavy Media Multitaskers filter irrelevant information better or worse than Light Media Multitaskers?",
        ],
        explanation:
          "Contrary to the 'digital native' myth, **Ophir et al. (2009)** found that **Heavy Media Multitaskers** were more disrupted by irrelevant blue rectangles and incurred larger **task-switching reaction-time costs** on letter–number shifts because previous rule sets lingered in working memory. Selecting superior HMM switching reflects the textbook misconception that frequent multitasking trains attentional control.",
      },
      {
        id: "7-hl-extensions-m6-q04",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Calculate",
        guideRef: "hl-technology-cognition-social",
        strategy: "Task-switching reaction-time cost (%) calculation",
        question:
          "In a cognitive-control lab modelled on Ophir et al. (2009), a student averages **550 ms** per trial on a single-task rule block and **715 ms** per trial when switching between two digital streams. What is the **percentage task-switching reaction-time cost**?",
        options: [
          "30.0% reaction-time cost relative to the single-task baseline",
          "23.1% reaction-time cost relative to the single-task baseline",
          "16.5% reaction-time cost relative to the single-task baseline",
          "130.0% reaction-time cost relative to the single-task baseline",
        ],
        answerIndex: 0,
        hints: [
          "Subtract the focused single-task baseline (550 ms) from the switching time (715 ms).",
          "Divide the extra latency (165 ms) by the single-task baseline (550 ms), then multiply by 100.",
        ],
        explanation:
          "Extra latency = {{715 - 550 = 165}} ms. Percentage cost = {{(165 / 550) * 100 = 30%}}. Common traps include dividing by the slower switching time ({{165 / 715 = 23.1%}}) or reporting the full ratio ({{715 / 550 = 130%}}) instead of the added cost.",
      },
      {
        id: "7-hl-extensions-m6-q05",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Calculate",
        guideRef: "hl-technology-cognition-social",
        strategy: "Comparing R² variance explained across teen well-being predictors",
        question:
          "In a large adolescent cohort study, raw daily screen time correlates with well-being at `r = −0.06` (`R² = 0.36%`), whereas regular peer bullying correlates at `r = −0.18`. What percentage of well-being variance does peer bullying explain, and how many times larger is it than raw screen time?",
        options: [
          "18.00% of well-being variance, making it 50 times larger than raw screen time",
          "1.80% of well-being variance, making it 5 times larger than raw screen time",
          "3.24% of well-being variance, making it 3 times larger than raw screen time",
          "3.24% of well-being variance, making it 9 times larger than raw screen time",
        ],
        answerIndex: 3,
        hints: [
          "Square r = −0.18 and multiply by 100 to find the % variance explained by bullying.",
          "Divide bullying's R²% by screen time's R²% (0.36%) — notice that tripling |r| increases R² by 3² = 9×!",
        ],
        explanation:
          "Peer bullying explains {{(-0.18)^2 * 100 = 3.24%}} of variance. Comparing ratios gives {{3.24 / 0.36 = 9}}× larger variance explained than raw screen time (`0.36%`). A classic quantitative trap is comparing the raw `r` values ({{0.18 / 0.06 = 3}}×) rather than the squared variance ratios (`3² = 9×`), matching Orben & Przybylski's point that bullying dwarfs total screen hours.",
      },
      {
        id: "7-hl-extensions-m6-q06",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Evaluate",
        guideRef: "hl-technology-cognition-social",
        strategy: "Statistical significance (p < 0.001) vs practical effect size (R²)",
        question:
          "A newspaper commentator insists that because a survey of 350,000 teenagers yielded `p < 0.001` between screen hours and mood, digital media must be the dominant driver of youth distress. Which **Measurement** principle directly exposes this flaw?",
        options: [
          "A p-value under 0.001 automatically proves reversed biological causation in surveys",
          "Massive sample sizes make tiny correlations statistically significant, so effect size (R²) is essential",
          "Self-report surveys with over 100,000 teenagers cannot calculate valid Pearson r coefficients",
          "Statistical significance requires an experimental effect to explain at least 50% of variance",
        ],
        answerIndex: 1,
        hints: [
          "Ask what happens to p-values when sample size N reaches hundreds of thousands.",
          "Distinguish whether an effect is non-zero (p-value) from whether it is practically large (R² effect size).",
        ],
        explanation:
          "With `N = 350,000`, even trivial correlations (`r ≈ −0.06`, `R² ≈ 0.4%`) easily reach `p < 0.001`. Under **Measurement**, **statistical significance** indicates reliability against sampling noise, whereas **effect size (`R²`)** evaluates real-world practical importance (**Orben & Przybylski, 2019**). Confusing a tiny p-value with a massive practical effect is one of the most frequent exam traps.",
      },
      {
        id: "7-hl-extensions-m6-q07",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Apply",
        guideRef: "hl-technology-cognition-social",
        strategy: "Active vs Passive use with identical screen-time totals (Verduyn et al., 2015)",
        question:
          "Teenager A spends 45 minutes silently scrolling curated luxury-travel photos without commenting, while Teenager B spends 45 minutes exchanging voice notes and jokes with two close friends. Based on Verduyn et al. (2015), why do identical 45-minute 'screen time' totals predict opposite affective outcomes?",
        options: [
          "Passive scrolling triggers upward social comparison and envy, whereas active messaging sustains connectedness",
          "Active voice notes cause immediate working-memory Brain Drain, whereas silent scrolling restores sleep",
          "Passive scrolling strengthens intrinsic Autonomy, whereas direct messaging induces toxic disinhibition",
          "Both 45-minute totals produce identical affective drops because total duration alone drives teen mood",
        ],
        answerIndex: 0,
        hints: [
          "Contrast the psychological mechanism of silently consuming idealized feeds vs directly interacting with close friends.",
          "Recall how Verduyn et al. (2015) refined raw 'screen time' Measurement.",
        ],
        explanation:
          "**Verduyn et al. (2015)** demonstrated through experimental and experience-sampling studies that **passive use** (silently scrolling curated feeds) depresses affective well-being via **upward social comparison** and envy, whereas **active use** (direct messaging close friends) can nurture social connectedness. Treating two identical 45-minute totals as equivalent illustrates the blunt **Measurement** flaw of undifferentiated 'screen time'.",
      },
      {
        id: "7-hl-extensions-m6-q08",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Distinguish",
        guideRef: "hl-technology-cognition-social",
        strategy: "Suler (2004) features operating even without anonymity",
        question:
          "On a school discussion board where every student posts under their real full name, arguments still grow sharper than in person because speakers cannot see frowns or hear tone of voice and post replies hours later without immediate emotional reaction. Which two mechanisms from Suler (2004) explain this shift?",
        options: [
          "Dissociative anonymity and variable-ratio dopamine prediction errors",
          "Algorithmic echo chambers and reference-group Likert scale bias",
          "Invisibility (missing facial/vocal cues) and asynchronicity (delayed feedback)",
          "Cognitive offloading and imposed-etic cross-cultural construct drift",
        ],
        answerIndex: 2,
        hints: [
          "Notice real names are visible — so rule out dissociative anonymity right away!",
          "Identify the two remaining Suler (2004) cues describing absent non-verbal feedback and delayed reply timing.",
        ],
        explanation:
          "Even when real names remove **dissociative anonymity**, **Suler (2004)** noted that **invisibility** (absence of facial expressions, posture, and vocal tone) and **asynchronicity** (time-delayed interaction freeing posters from immediate emotional reactions) still lower social inhibitions. Students often fall into the trap of thinking online disinhibition happens *only* when accounts are anonymous.",
      },
      {
        id: "7-hl-extensions-m6-q09",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Evaluate",
        guideRef: "hl-technology-cognition-social",
        strategy: "Cognitive deskilling from uncritical generative-AI offloading",
        question:
          "When university students routinely paste every assigned journal article into a generative-AI summarizer and copy its bullet points verbatim without reading or synthesizing arguments themselves, which long-term cognitive risk highlighted in the HL Technology guide emerges?",
        options: [
          "Enhanced neural plasticity automatically doubling fluid intelligence scores on Raven's Matrices",
          "Benign online disinhibition increasing empathic self-disclosure in academic tutorials",
          "Overjustification boosting intrinsic reading enjoyment through surprise algorithmic praise",
          "Cognitive deskilling, as uncritical offloading weakens internal analytical reasoning and deep encoding",
        ],
        answerIndex: 3,
        hints: [
          "Consider what happens to a cognitive skill when reasoning and synthesis are continually outsourced without active practice.",
          "Recall the specific term used in the AI Responsibility section for eroding internal reasoning.",
        ],
        explanation:
          "While strategic **cognitive offloading** frees working memory, uncritically outsourcing comprehension and reasoning to generative AI risks **cognitive deskilling** — weakening deep semantic encoding and independent analytical skills (**Change** & **Responsibility**). Mistaking rapid AI output for genuine internal skill growth is a frequent student misconception.",
      },
      {
        id: "7-hl-extensions-m6-q10",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Evaluate",
        guideRef: "hl-technology-cognition-social",
        strategy: "WEIRD-trained facial AI bias & ethical Responsibility",
        question:
          "Commercial facial-analysis systems trained predominantly on WEIRD light-skinned datasets consistently show higher diagnostic and classification error rates on darker skin tones. Which combination of FA2027 Core Concepts best captures why deploying such systems in public services is unacceptable?",
        options: [
          "Training-data Bias degrades Measurement accuracy unequally, breaching ethical Responsibility to prevent harm",
          "Neuroplastic Change reverses skin-tone perception, violating experimental Causality inside classrooms",
          "Reference-group Likert Perspective prevents facial cameras from computing valid reaction-time costs",
          "Benign disinhibition improves algorithmic Measurement while eliminating WEIRD sampling Bias automatically",
        ],
        answerIndex: 0,
        hints: [
          "Identify the root cause (unrepresentative WEIRD training data), the technical consequence (unequal accuracy), and the ethical duty breached.",
          "Link Bias → Measurement → Responsibility coherently.",
        ],
        explanation:
          "Unrepresentative WEIRD training datasets embed demographic **Bias** directly into algorithmic systems, lowering **Measurement** validity for darker-skinned individuals and violating ethical **Responsibility** to prevent discriminatory real-world errors in clinics, policing, or schools. Framing this solely as a minor technical glitch misses the structural link between WEIRD bias and human harm.",
      },
      {
        id: "7-hl-extensions-m6-q11",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Evaluate",
        guideRef: "hl-synthesizing-extensions",
        strategy: "Temporal validity & technological obsolescence (Core Concept Change)",
        question:
          "Why should an HL psychologist exercise caution when using a 2011 study of desktop Facebook walls to predict the psychological impact of 2027 AI-curated short-form video feeds on adolescents?",
        options: [
          "Desktop keyboards in 2011 had zero capacity to store folder locations in transactive memory",
          "Adolescents in 2011 lacked mesolimbic dopamine prediction-error circuits entirely",
          "Rapid technological Change reshapes platform affordances and algorithms, weakening temporal validity",
          "Cross-sectional correlations published before 2015 automatically become mathematically invalid",
        ],
        answerIndex: 2,
        hints: [
          "Compare desktop websites in 2011 with smartphone-first infinite scroll, push notifications, and AI recommendation feeds in 2027.",
          "Name the specific validity threat linked to the Core Concept of Change.",
        ],
        explanation:
          "Under **Change**, rapid technological evolution alters notification frequency, mobility, passive short-form feeds, and algorithmic targeting, eroding the **temporal validity** of older platform studies (such as 2011 desktop Facebook research). A common error is assuming historical psychology studies become mathematically wrong rather than recognizing why shifting platform ecologies constrain generalization.",
      },
      {
        id: "7-hl-extensions-m6-q12",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Calculate",
        guideRef: "hl-technology-cognition-social",
        strategy: "Brain-Drain working-memory loss (%) — hallway lockers vs desk",
        question:
          "In a classroom experiment modelled on Ward et al. (2017), students average **80 points** on a reasoning task when their smartphones remain locked in hallway lockers, compared to **64 points** when silenced smartphones rest face-down on desks. What is the **percentage working-memory loss**?",
        options: [
          "16% working-memory loss relative to the hallway-locker baseline",
          "20% working-memory loss relative to the hallway-locker baseline",
          "25% working-memory loss relative to the hallway-locker baseline",
          "80% working-memory loss relative to the hallway-locker baseline",
        ],
        answerIndex: 1,
        hints: [
          "Compute the raw point drop: 80 − 64 = 16 points.",
          "Divide the drop (16) by the hallway-locker baseline (80), then multiply by 100.",
        ],
        explanation:
          "Raw drop = {{80 - 64 = 16}} points. Percentage loss = {{(16 / 80) * 100 = 20%}}. Students commonly fall for reporting the raw difference (16%), dividing by the lower desk score ({{16 / 64 = 25%}}), or reporting the remaining proportion (80%).",
      },
      {
        id: "7-hl-extensions-m6-q13",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Evaluate",
        guideRef: "hl-technology-cognition-social",
        strategy: "Nuanced evaluation of Sparrow et al. (2011) + Camerer et al. (2018)",
        question:
          "When evaluating **Sparrow, Liu, and Wegner (2011)** alongside **Camerer et al. (2018)** in an HL extended response, which conclusion demonstrates top-band scientific nuance?",
        options: [
          "Camerer et al. proved digital cognitive offloading never occurs anywhere in human memory",
          "Sparrow et al.'s original findings remain unquestionable because all four experiments had small samples",
          "Camerer et al. confirmed Study 1's word-priming reaction-time effect grew fivefold by 2018",
          "Failure of Study 1's subtle word-priming effect to cleanly replicate calls for cautious multi-lab testing of offloading",
        ],
        answerIndex: 3,
        hints: [
          "Notice *which specific* experiment from Sparrow et al. (2011) Camerer et al. (2018) tested (Experiment 1 word-priming reaction times).",
          "Avoid all-or-nothing extremes: distinguish questioning one subtle priming task from rejecting all offloading phenomena.",
        ],
        explanation:
          "In the **Camerer et al. (2018)** Social Sciences Replication Project, Sparrow et al.'s **Experiment 1** (computer-term word-priming reaction times after hard questions) did not cleanly replicate — reminding HL students to evaluate **Measurement** construct validity and scientific self-correction (**Change**) without jumping to the extreme trap of declaring all real-world cognitive offloading nonexistent.",
      },
      {
        id: "7-hl-extensions-m6-q14",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Analyse",
        guideRef: "hl-technology-cognition-social",
        strategy: "Reverse causality & self-selection in Ophir et al. (2009)",
        question:
          "After reading Ophir, Nass, and Wagner (2009), a school board announces: 'This study proves switching between media streams damaged our teenagers' attentional filters.' Which causal critique exposes why this announcement overreaches?",
        options: [
          "Ophir et al. randomly assigned high-schoolers to six months of forced media switching",
          "Heavy Media Multitaskers actually scored higher on filtering out blue distractor rectangles than Light Multitaskers",
          "Pre-existing distractibility may drive people to seek multiple streams (self-selection / reverse causality)",
          "Reaction times measured in milliseconds cannot detect differences in working-memory switching costs",
        ],
        answerIndex: 2,
        hints: [
          "Check whether Ophir et al. (2009) manipulated multitasking habits experimentally or compared pre-existing groups.",
          "Ask whether attentional distractibility could be the *cause* rather than the *effect* of heavy multitasking.",
        ],
        explanation:
          "Because **Ophir et al. (2009)** used a **quasi-experimental / correlational** comparison of pre-existing Heavy vs Light Media Multitaskers, it cannot prove unidirectional **Causality**: individuals who already struggle with attentional filtering may self-select into juggling multiple media streams (**bidirectional causality / self-selection**). Treating correlational findings as settled proof of harm is a classic exam mistake.",
      },
      {
        id: "7-hl-extensions-m6-q15",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Apply",
        guideRef: "hl-synthesizing-extensions",
        strategy: "School phone-free pouches: Ward et al. × SDT Autonomy & Relatedness",
        question:
          "A secondary school introduces lockable phone pouches during lessons to recover working memory (**Ward et al., 2017**). Students initially rebel against the ban, yet compliance and engagement climb once student council co-designs respectful phone-free study norms. Which HL synthesis explains why co-design succeeded?",
        options: [
          "Co-designing norms supported SDT Autonomy and peer Relatedness while still removing smartphone salience",
          "Phone pouches doubled mesolimbic +RPE bursts by hiding unpredictable notifications inside students' bags",
          "Student-council debates eliminated cultural differences by enforcing universal Hofstede Power Distance",
          "Lockable pouches stopped cognitive offloading permanently even when students worked on home laptops",
        ],
        answerIndex: 0,
        hints: [
          "Separate the *cognitive* benefit of locking away a salient phone (Ward et al.) from the *motivational* shift of student co-design (SDT).",
          "Recall how feeling controlled vs experiencing volitional endorsement shapes adolescent cooperation.",
        ],
        explanation:
          "Removing phones from desks preserved **Ward et al.'s (2017)** working-memory gain (Technology × Cognitive), while inviting students to co-design norms fostered volitional **Autonomy** and peer **Relatedness** under **Self-Determination Theory** (Motivation × Sociocultural). Top-down bans can feel controlling and trigger pushback even when cognitively sound.",
      },
      {
        id: "7-hl-extensions-m6-q16",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Evaluate",
        guideRef: "hl-synthesizing-extensions",
        strategy: "Youth data privacy & informed consent in AI EdTech (Responsibility)",
        question:
          "An adaptive AI study platform silently tracks secondary students' webcam gaze patterns and keystroke hesitations to build behavioural ad-targeting profiles without clear opt-out consent from students or parents. Which FA2027 Core Concept is most fundamentally breached?",
        options: [
          "Change — failing to track longitudinal neuroplastic shifts across adult retirement years",
          "Responsibility — violating informed consent, youth data privacy, and protection of vulnerable minors",
          "Perspective — failing to include Kalahari San visual-illusion trials inside the school platform",
          "Causality — omitting a double-blind placebo control group from classroom homework worksheets",
        ],
        answerIndex: 1,
        hints: [
          "Notice the covert surveillance of minors without transparent informed consent for commercial profiling.",
          "Which Core Concept specifically governs data privacy, informed consent, and protecting youth?",
        ],
        explanation:
          "Covert biometric and behavioural profiling of minors without informed consent directly violates **Responsibility** — specifically duties governing **informed consent, youth data privacy**, and safeguarding vulnerable learners from commercial exploitation. Confusing ethical governance failures with experimental control issues (**Causality**) misses the central violation.",
      },
      {
        id: "7-hl-extensions-m6-q17",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Analyse",
        guideRef: "hl-synthesizing-extensions",
        strategy: "Algorithmic outrage echo chambers across Bio, Cog & Soc approaches",
        question:
          "A video platform's recommender algorithm optimizes purely for watch time, progressively serving teenagers high-arousal clips mocking rival cultural communities. Which three-approach HL synthesis best traces how this architecture escalates polarization?",
        options: [
          "Opioid pleasure drops (Biological), transactive folder recall improves (Cognitive), and derived-etic norms grow (Sociocultural)",
          "Cortisol vanishes (Biological), growth mindset strengthens (Cognitive), and Power Distance falls (Sociocultural)",
          "High-arousal cues drive dopamine checking (Biological), reinforcing confirmation bias (Cognitive) and out-group echo chambers (Sociocultural)",
          "mPFC self-overlap freezes (Biological), active messaging surges (Cognitive), and reference-group effects vanish (Sociocultural)",
        ],
        answerIndex: 2,
        hints: [
          "Map Biological (arousal / unpredictable dopamine-rewarded scrolling), Cognitive (confirmation bias), and Sociocultural (echo chambers & out-group polarization).",
          "Eliminate options claiming positive outcomes like reduced bias or stronger growth mindset.",
        ],
        explanation:
          "Synthesizing all three approaches shows engagement algorithms pair high-arousal variable feeds triggering **dopamine cue-checking** (Biological) with selective belief validation amplifying **confirmation bias** (Cognitive) and isolating users inside polarized **out-group echo chambers** (Sociocultural). Treating echo chambers as purely social ignores the cognitive and neurobiological feedback loops locking users in.",
      },
      {
        id: "7-hl-extensions-m6-q18",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Evaluate",
        guideRef: "hl-synthesizing-extensions",
        strategy: "Complementary strengths: Ward et al. (2017) vs Orben & Przybylski (2019)",
        question:
          "How do **Ward et al. (2017)** and **Orben and Przybylski (2019)** complement each other when evaluating digital technology through the FA2027 Core Concepts of **Causality** and **Bias**?",
        options: [
          "Ward eliminates all WEIRD sampling Bias globally, while Orben proves unidirectional causation in lab rooms",
          "Ward tests 355,358 UK adolescents longitudinally, while Orben manipulates silent desk placement randomly",
          "Both studies use qualitative emic interviews to avoid numerical statistics and p-values altogether",
          "Ward's random allocation isolates immediate cognitive Causality, while Orben's Specification Curve curbs analytical Bias at population scale",
        ],
        answerIndex: 3,
        hints: [
          "Match Ward et al. (2017) to its laboratory experimental strength (random allocation).",
          "Match Orben & Przybylski (2019) to Specification Curve Analysis across N = 355,358 adolescents.",
        ],
        explanation:
          "**Ward et al. (2017)** uses **random allocation** to establish high internal **Causality** for acute working-memory drain, while **Orben & Przybylski (2019)** deploy **Specification Curve Analysis** across 355,358 adolescents to curb researcher analytical **Bias** and gauge real-world population effect size (~0.4%). Swapping their methods or claiming Orben proves unidirectional causation is a common methodological mix-up.",
      },
      {
        id: "7-hl-extensions-m6-q19",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Apply",
        guideRef: "hl-synthesizing-extensions",
        strategy: "3×3×6 Synthesis Case: AI Mental-Health Chatbots Globally",
        question:
          "A national health ministry pilots a global AI mental-health chatbot that tracks physiological stress markers, auto-summarizes users' emotional journals, and flags distress using US English sentiment training data. Applying the HL **3 × 3 × 6** synthesis matrix, which dual critique is sharpest?",
        options: [
          "Offloading personal reflection risks cognitive deskilling, while WEIRD training data misreads emic idioms of distress",
          "Journal summaries guarantee neuroplastic mPFC expansion, while English sentiment rules prevent all imposed-etic errors",
          "Tracking stress markers proves universal derived-etic validity, while auto-summaries satisfy SDT Relatedness completely",
          "Chatbots eliminate algorithmic confirmation bias entirely, while forcing users into heavy media multitasking",
        ],
        answerIndex: 0,
        hints: [
          "Consult the Cognitive and Sociocultural columns of the AI Mental-Health Chatbots case in the 3×3×6 matrix.",
          "Link uncritical offloading of self-reflection (Cognitive) with WEIRD training-data Bias missing emic idioms (Sociocultural).",
        ],
        explanation:
          "In the HL **3 × 3 × 6** synthesis matrix, global AI mental-health chatbots pose intersecting risks: **cognitive offloading** of personal reflection and poorly calibrated trust (Cognitive) combined with **WEIRD training-data Bias** misinterpreting non-Western **emic idioms of distress** (Sociocultural), creating **Measurement** and **Responsibility** challenges. Assuming English sentiment algorithms achieve automatic derived-etic validity is a classic imposed-etic trap.",
      },
      {
        id: "7-hl-extensions-m6-q20",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Evaluate",
        guideRef: "hl-synthesizing-extensions",
        strategy: "Synthesizing Orben (~0.4%) with Verduyn & dark-pattern Responsibility",
        question:
          "If Orben and Przybylski (2019) demonstrated that total digital-technology hours explain only ~0.4% of variance in adolescent well-being overall, why do HL psychologists STILL insist tech platforms bear substantial ethical **Responsibility**?",
        options: [
          "Because Orben's 0.4% figure actually equals a 40% drop in clinical mood once squared into R²",
          "Because small averages for raw hours mask targeted harms from passive comparison, cyberbullying, sleep loss, and dark-pattern algorithms",
          "Because Specification Curve Analysis proved eating potatoes causes severe depression when paired with smartphones",
          "Because ethical Responsibility applies only when correlational effect sizes are smaller than 1% of variance",
        ],
        answerIndex: 1,
        hints: [
          "Distinguish a blunt population average for *total hours* from specific high-risk digital mechanisms.",
          "Integrate Verduyn (passive upward comparison), Twenge (sleep displacement), Suler (toxic disinhibition), and Schultz/SDT (dark-pattern feeds).",
        ],
        explanation:
          "Orben & Przybylski's ~0.4% figure evaluates crude **total hours** averaged across all adolescents; it does **not** excuse targeted harms from **passive upward social comparison** (Verduyn et al., 2015), **toxic disinhibition/cyberbullying** (Suler, 2004), late-night **sleep displacement**, or **dark-pattern variable-ratio algorithms** exploiting youth Autonomy (**Responsibility**). Misreading 0.4% as '40%' or as 'tech platforms can do no harm' misses the heart of HL synthesis.",
      },
    ],
  },
];

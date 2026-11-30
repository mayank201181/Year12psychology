import type { Paper } from "../../types.ts";

export const mcqPapers: Paper[] = [
  // ===========================================================================
  // PAPER M1: Diagnosis, Classification, Bias & Biopsychosocial Aetiology
  // answerIndex sequence: [2, 0, 3, 1, 2, 1, 3, 0, 1, 3, 0, 2, 0, 3, 1, 2, 0, 3, 2, 1] -> [5,5,5,5]
  // ===========================================================================
  {
    id: "3-context-health-wellbeing-m1",
    title: "MCQ Paper 1: Diagnosis, Bias & Biopsychosocial Aetiology",
    level: "SL",
    questions: [
      {
        id: "3-context-health-wellbeing-m1-q01",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "diagnosis-classification-bias",
        question:
          "Three clinicians using the same manual consistently diagnose every stressed migrant worker with Major Depressive Disorder, even though the workers are experiencing culturally normative grief and exhaustion. Which measurement profile best describes this outcome?",
        options: [
          "Low inter-rater reliability combined with high predictive validity",
          "Low inter-rater reliability combined with low concurrent validity",
          "High inter-rater reliability combined with low diagnostic validity",
          "High test–retest reliability combined with high construct validity",
        ],
        answerIndex: 2,
        explanation:
          "Because the clinicians consistently reach the same label, **inter-rater reliability** is high. However, because the label misrepresents culturally normative grief, **diagnostic validity** is low — demonstrating that reliability is necessary but never sufficient for validity.",
        hints: [
          "Separate clinician consistency (agreement) from diagnostic accuracy (capturing true distress).",
          "Consistent agreement on a flawed or culturally biased label is a classic 'High Reliability, Low Validity' profile.",
        ],
      },
      {
        id: "3-context-health-wellbeing-m1-q02",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "diagnosis-classification-bias",
        question:
          "Which key distinction separates the **ICD-11** from the **DSM-5-TR** in global clinical practice?",
        options: [
          "ICD-11 covers both physical and mental health worldwide, whereas DSM-5-TR covers mental disorders only",
          "ICD-11 excludes all dimensional severity ratings, whereas DSM-5-TR removes categorical criteria entirely",
          "ICD-11 relies exclusively on blood biomarkers, whereas DSM-5-TR relies exclusively on brain imaging scans",
          "ICD-11 was authored by the American Psychiatric Association, whereas DSM-5-TR is published by the WHO",
        ],
        answerIndex: 0,
        explanation:
          "The World Health Organization publishes **ICD-11** to classify all physical and mental health conditions globally, whereas the American Psychiatric Association publishes **DSM-5-TR** specifically for mental disorders. Neither manual has single diagnostic blood or neuroimaging biomarkers for depression or anxiety.",
        hints: [
          "Check which global organization publishes ICD-11 versus DSM-5-TR.",
          "Remember that 'International Classification of Diseases' includes every branch of medicine, not only psychiatry.",
        ],
      },
      {
        id: "3-context-health-wellbeing-m1-q03",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "diagnosis-classification-bias",
        question:
          "Why do **symptom overlap** and high **comorbidity** between Major Depressive Disorder (MDD) and Generalized Anxiety Disorder (GAD) challenge categorical diagnostic manuals?",
        options: [
          "They show that psychiatric manuals rely too heavily on laboratory neuroimaging rather than clinical interviews",
          "They prove that antidepressant pharmacotherapy cannot reduce anxiety symptoms in comorbid adult patients",
          "They demonstrate that test–retest reliability always exceeds construct validity in hospital outpatient clinics",
          "They blur category boundaries when shared criteria like insomnia and fatigue reduce agreement and specificity",
        ],
        answerIndex: 3,
        explanation:
          "When overlapping symptoms such as sleep disruption, fatigue, irritability, and poor concentration appear in both MDD and GAD, two clinicians can assign different labels (lowering inter-rater reliability) and single-disorder categories lose construct and predictive validity.",
        hints: [
          "List symptoms that appear in both MDD and GAD criteria (such as insomnia, fatigue, and concentration difficulty).",
          "Think about how shared criteria affect whether two diagnostic categories truly represent distinct conditions.",
        ],
      },
      {
        id: "3-context-health-wellbeing-m1-q04",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "diagnosis-classification-bias",
        question:
          "Two psychiatrists independently assess 60 outpatients using structured DSM-5-TR interviews and assign the identical primary diagnosis to 45 patients. What is their raw percentage inter-rater concordance?",
        options: ["60%", "75%", "80%", "85%"],
        answerIndex: 1,
        explanation:
          "Percentage inter-rater concordance = {{(45 / 60) * 100}} = **75%**. Distractors like 60% confuse total sample size with percentage, while 80% and 85% miscalculate the ratio.",
        hints: [
          "Divide the number of agreed cases by the total number of patients assessed.",
          "Simplify {{45 / 60}} to {{3 / 4}}, then convert to a percentage.",
        ],
      },
      {
        id: "3-context-health-wellbeing-m1-q05",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "diagnosis-classification-bias",
        question:
          "In **Rosenhan's (1973)** pseudopatient study, hospital nurses documented a pseudopatient's normal field journaling as 'patient engages in writing behaviour'. Which cognitive bias does this best illustrate, and what is a key modern critique of applying the study today?",
        options: [
          "Availability heuristic; modern hospitals no longer allow patients to keep personal journals on wards",
          "Fundamental attribution error; Rosenhan used double-blind placebo pills that distorted nurse notes",
          "Confirmation bias from a sticky label; Rosenhan used DSM-II criteria and Cahalan noted archival issues",
          "Hindsight bias from discharge summaries; Rosenhan tested only adolescent patients in European clinics",
        ],
        answerIndex: 2,
        explanation:
          "Once the label 'schizophrenia' was applied, staff interpreted ordinary note-taking to fit that schema (**confirmation bias**). Modern evaluation notes low **temporal validity** (DSM-II lacked explicit structured criteria compared with DSM-5-TR/ICD-11) alongside **Cahalan's (2019)** archival investigation questioning consistency in Rosenhan's original records.",
        hints: [
          "Which bias causes observers to interpret ambiguous or ordinary behaviour as evidence supporting an existing label?",
          "Consider how diagnostic manuals changed since 1973 (DSM-II vs DSM-5-TR) and recent archival critiques.",
        ],
      },
      {
        id: "3-context-health-wellbeing-m1-q06",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Apply",
        guideRef: "diagnosis-classification-bias",
        question:
          "In **Kleinman's (1982)** research in Hunan, China, 87% of outpatients diagnosed locally with *shenjing shuairuo* (neurasthenia) met DSM criteria for depression despite emphasizing physical pain and fatigue over sadness. What methodological pitfall did Kleinman warn against?",
        options: [
          "Sampling attrition caused by longitudinal follow-ups in rural Chinese primary care hospitals",
          "Category fallacy — imposing a Western etic diagnostic label onto a culture with distinct emic idioms",
          "Order effects created when patients complete somatic questionnaires before clinical interviews",
          "Biological reductionism caused by measuring peripheral cortisol levels in outpatient hospital wards",
        ],
        answerIndex: 1,
        explanation:
          "**Category fallacy** occurs when clinicians assume a Western (*etic*) category is universally valid across cultures, overlooking *emic* **cultural concepts of distress** in which emotional suffering is legitimately experienced and communicated somatically.",
        hints: [
          "Connect Kleinman's work to the HL Culture concepts of *etic* (imposed outsider) vs *emic* (insider cultural) frameworks.",
          "Which term specifically names the mistake of assuming a Western diagnostic category carries identical validity in another culture?",
        ],
      },
      {
        id: "3-context-health-wellbeing-m1-q07",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "aetiology-mental-health",
        question:
          "Which statement best reflects contemporary evidence regarding **Caspi et al.'s (2003)** finding on the **5-HTTLPR** serotonin-transporter gene and depression?",
        options: [
          "Carrying two short 5-HTTLPR alleles deterministically causes depression even without life stressors",
          "Large genome-wide studies confirmed 5-HTTLPR explains more than 70% of all genetic risk for MDD",
          "The 5-HTTLPR gene regulates adrenaline release in the adrenal medulla rather than synaptic serotonin",
          "Large meta-analyses failed to replicate a single candidate-gene interaction; MDD risk is polygenic",
        ],
        answerIndex: 3,
        explanation:
          "While **Caspi et al. (2003)** pioneered gene × environment research, massive replications (**Culverhouse et al., 2018**; **Border et al., 2019**, N > 62,000) found no robust single candidate-gene effect for 5-HTTLPR. Genetic vulnerability to MDD is **polygenic** — the cumulative effect of many tiny-impact variants interacting with environment.",
        hints: [
          "Recall how modern large-sample GWAS and meta-analyses (such as Border et al., 2019) tested single candidate genes.",
          "Think about the Core Concepts of Measurement (sample size / replication) and Causality (polygenic vs single-gene determinism).",
        ],
      },
      {
        id: "3-context-health-wellbeing-m1-q08",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "aetiology-mental-health",
        question:
          "What did **Moncrieff et al.'s (2022)** umbrella review conclude about the traditional serotonin-deficiency hypothesis of depression?",
        options: [
          "There is no consistent evidence that depression is caused directly by lowered serotonin concentration",
          "Low baseline serotonin levels reliably diagnose Major Depressive Disorder on standard blood tests",
          "Elevated cortical serotonin is the sole biological cause of panic attacks and specific phobias",
          "Serotonin pathways play zero role in emotional processing, sleep regulation, or neural plasticity",
        ],
        answerIndex: 0,
        explanation:
          "**Moncrieff et al. (2022)** reviewed decades of serotonin biomarker, genetic, and depletion studies and found no consistent evidence that depression stems simply from a baseline chemical deficiency of serotonin — pushing modern neuroscience toward neuroplasticity (BDNF), HPA dysregulation, and emotional-processing models.",
        hints: [
          "Distinguish 'simple chemical deficiency causes MDD' from 'serotonin is completely unrelated to brain function'.",
          "Avoid extreme statements claiming blood tests can diagnose MDD or that serotonin has zero brain role.",
        ],
      },
      {
        id: "3-context-health-wellbeing-m1-q09",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Apply",
        guideRef: "aetiology-mental-health",
        question:
          "After receiving a B on one essay, Liam concludes: *'I am completely incompetent, teachers are out to fail me, and I will never get into university.'* Which cognitive framework does this exemplify?",
        options: [
          "Lazarus and Folkman's problem-focused secondary coping appraisal",
          "Beck's negative cognitive triad combined with overgeneralization",
          "Berridge and Robinson's mesolimbic incentive sensitization model",
          "Rosenstock's Health Belief Model perceived susceptibility construct",
        ],
        answerIndex: 1,
        explanation:
          "Liam displays negative views of the **Self** (*'incompetent'*), the **World** (*'teachers are out to fail me'*), and the **Future** (*'never get into university'*) — the exact three corners of **Beck's negative cognitive triad**, triggered by overgeneralizing from a single B grade.",
        hints: [
          "Notice the three targets of Liam's negative beliefs: himself, others/his surroundings, and what lies ahead.",
          "Which cognitive theorist mapped depression onto negative schemas about Self, World, and Future?",
        ],
      },
      {
        id: "3-context-health-wellbeing-m1-q10",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "aetiology-mental-health",
        question:
          "How did **Alloy et al.'s (1999)** Temple–Wisconsin longitudinal project strengthen causal evidence for Beck's cognitive model of depression?",
        options: [
          "It randomly assigned healthy students to take high-dose cortisol tablets over a 12-week trial",
          "It used MRI scans to prove that depressogenic schemas are located exclusively in the cerebellum",
          "It interviewed already depressed hospital inpatients about childhood memories from twenty years earlier",
          "It tracked non-depressed students prospectively and found high cognitive risk predicted first MDD onset",
        ],
        answerIndex: 3,
        explanation:
          "Cross-sectional correlations suffer **bidirectional causality** (does negative thinking cause depression or vice versa?). By screening *currently non-depressed* students and following them for 2.5 years, **Alloy et al. (1999)** showed **17%** of the high-cognitive-risk group developed a first MDD episode vs **1%** of the low-risk group.",
        hints: [
          "What methodological problem prevents a simple correlation from proving that negative thoughts *precede* depression?",
          "A prospective longitudinal design measures cognitive risk *before* anyone becomes depressed.",
        ],
      },
      {
        id: "3-context-health-wellbeing-m1-q11",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "aetiology-mental-health",
        question:
          "In **Abramson et al.'s (1978)** reformulated learned-helplessness model, which attributional style for negative life events creates the greatest vulnerability to hopelessness depression?",
        options: [
          "Internal, stable, and global attributions for negative events",
          "External, unstable, and specific attributions for negative events",
          "External, stable, and specific attributions for positive events",
          "Internal, unstable, and specific attributions for negative events",
        ],
        answerIndex: 0,
        explanation:
          "Blaming oneself (**internal**), expecting the cause to persist permanently (**stable**), and assuming it ruins every life domain (**global**) generates severe helplessness and depression. By contrast, external–unstable–specific attributions buffer mood after setbacks.",
        hints: [
          "Compare 'I failed because I am permanently stupid at everything' with 'I failed because this one test had an unfair question today'.",
          "Match each of the three dimensions: self vs situation, lasting vs temporary, everything vs one area.",
        ],
      },
      {
        id: "3-context-health-wellbeing-m1-q12",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "aetiology-mental-health",
        question:
          "A twin study finds Major Depressive Disorder concordance is **42%** for monozygotic (MZ) twins and **19%** for dizygotic (DZ) twins. What is the **MZ discordance rate**, and what does it demonstrate about causality?",
        options: [
          "23%; proving that genetic risk fully accounts for half of all childhood stressors",
          "42%; proving that shared family environments are more powerful than unique stressors",
          "58%; proving that genetic vulnerability is non-deterministic and requires environmental interaction",
          "81%; proving that monozygotic twins inherit entirely different neurotransmitter receptor genes",
        ],
        answerIndex: 2,
        explanation:
          "MZ discordance = {{100 - 42}} = **58%**. Because MZ twins share ~100% of their segregating genes yet differ in MDD status more than half the time, genes confer **probabilistic vulnerability** rather than deterministic causality — supporting the diathesis–stress model.",
        hints: [
          "Concordance + discordance = 100% for the MZ twin pairs.",
          "If two genetically identical individuals often have opposite mental-health outcomes, can genes alone cause the disorder?",
        ],
      },
      {
        id: "3-context-health-wellbeing-m1-q13",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "aetiology-mental-health",
        question:
          "In **Brown & Harris's (1978)** Camberwell study of the social origins of depression, which factor acted as a key **protective factor** buffering women against a severe provoking life event?",
        options: [
          "Having a close, warm, confiding relationship with a partner or friend",
          "Having three or more young children under the age of fourteen at home",
          "Experiencing early maternal bereavement prior to the age of eleven years",
          "Living in a working-class household without paid employment outside home",
        ],
        answerIndex: 0,
        explanation:
          "**Brown & Harris (1978)** found that a close, confiding relationship dramatically lowered depression onset even after a severe provoking event, whereas having 3+ children under 14, early maternal loss before age 11, and lack of employment outside the home were **vulnerability factors**.",
        hints: [
          "Recall the C-M-3-U vulnerability factors — three options here are vulnerability factors, and one is the opposite.",
          "Which social resource buffers chronic adversity by providing emotional support?",
        ],
      },
      {
        id: "3-context-health-wellbeing-m1-q14",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Compare",
        guideRef: "aetiology-mental-health",
        question:
          "In **Ryder et al.'s (2008)** cross-cultural study of depressed outpatients in Changsha (China) and Toronto (Canada), what pattern emerged regarding symptom reporting?",
        options: [
          "Euro-Canadian outpatients reported exclusively physical symptoms and denied experiencing any low mood",
          "Chinese outpatients showed zero depressive symptoms when evaluated with structured clinical interviews",
          "Both clinical groups reported identical proportions of guilt and chest pain across every assessment tool",
          "Chinese outpatients emphasized somatic symptoms spontaneously, whereas Euro-Canadians emphasized affective distress",
        ],
        answerIndex: 3,
        explanation:
          "**Ryder et al. (2008)** found that while both groups experienced psychological and somatic distress, Chinese outpatients spontaneously emphasized **somatic** complaints (sleep, appetite, fatigue), whereas Euro-Canadian outpatients emphasized **psychological/affective** complaints (sadness, guilt), mediated by cultural norms of emotional expression.",
        hints: [
          "Think about how cultural scripts shape *which* symptoms are most salient and socially acceptable to report first.",
          "Eliminate extreme options claiming one group experienced zero psychological or zero physical symptoms.",
        ],
      },
      {
        id: "3-context-health-wellbeing-m1-q15",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Apply",
        guideRef: "aetiology-mental-health",
        question:
          "According to **Clark's cognitive model of panic** integrated with biological arousal, how is a panic attack maintained once a person notices a slight increase in heart rate?",
        options: [
          "Low amygdala activity suppresses sympathetic output until slow HPA cortisol clears the blood",
          "Catastrophic misinterpretation of benign bodily sensations triggers further adrenaline and escalates fear",
          "Increased presynaptic serotonin reuptake immediately shuts down threat vigilance in the prefrontal cortex",
          "Problem-focused coping eliminates conditioned avoidance by reinforcing safety behaviours during distress",
        ],
        answerIndex: 1,
        explanation:
          "In **Clark's panic loop**, interpreting normal physiological arousal (e.g. a faster pulse from caffeine or stairs) catastrophically (*'I am having a heart attack'*) amplifies perceived threat, triggering additional sympathetic adrenaline, faster heart rate, and escalating panic — illustrating biological × cognitive interaction.",
        hints: [
          "Trace the feedback loop between a benign physical cue, a catastrophic thought, and autonomic arousal.",
          "Note that safety behaviours and avoidance maintain anxiety via negative reinforcement rather than extinguishing it.",
        ],
      },
      {
        id: "3-context-health-wellbeing-m1-q16",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "diagnosis-classification-bias",
        question:
          "In **Rosenhan's (1973)** follow-up challenge, a teaching hospital was warned that pseudopatients would attempt admission over three months, and staff judged **41 of 193** genuine patients to be suspected impostors even though **zero** pseudopatients were sent. What diagnostic error does this demonstrate?",
        options: [
          "Type II errors caused by refusing admission to individuals reporting auditory hallucinations",
          "High concurrent validity between nursing intake checklists and structured medical interviews",
          "Expectancy-driven false positives showing clinical judgment shifts under strong contextual bias",
          "Biological reductionism caused by relying on blood biomarkers rather than clinical interviews",
        ],
        answerIndex: 2,
        explanation:
          "Warning staff created a powerful **expectancy bias** that flipped their diagnostic threshold from over-diagnosing illness to falsely flagging genuine patients as impostors (high **false-positive** suspicion errors). A common student trap is confusing this follow-up with the original hospital admissions or assuming staff failed to admit genuine patients solely due to biological testing.",
        hints: [
          "Notice that zero impostors were actually sent, yet clinicians confidently flagged 41 real patients.",
          "Think about how a strong prior expectation can reverse the direction of clinician diagnostic error.",
        ],
      },
      {
        id: "3-context-health-wellbeing-m1-q17",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "diagnosis-classification-bias",
        question:
          "A research team checks whether patients diagnosed with Major Depressive Disorder via a DSM-5-TR clinical interview also score above the clinical cut-off on the **Beck Depression Inventory** completed the same afternoon. Which psychometric property are they assessing?",
        options: [
          "Concurrent validity — agreement between two different assessment instruments at the same time",
          "Test–retest reliability — stability of the same diagnostic checklist across two separate months",
          "Predictive validity — accuracy of a baseline label in forecasting twelve-month treatment relapse",
          "Inter-rater reliability — concordance between two independent clinicians using identical criteria",
        ],
        answerIndex: 0,
        explanation:
          "**Concurrent validity** evaluates whether two different measurement tools administered at the same point in time converge on the same clinical status (here, a DSM-5-TR interview and a self-report BDI score). Students frequently confuse concurrent validity with **inter-rater reliability**, which involves two clinicians applying the *same* diagnostic manual rather than comparing *two distinct instruments*.",
        hints: [
          "Pay attention to two clues: *two different tools* administered on the *same afternoon*.",
          "Match 'same time' to the validity subtype whose Latin root means 'running together'.",
        ],
      },
      {
        id: "3-context-health-wellbeing-m1-q18",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Apply",
        guideRef: "diagnosis-classification-bias",
        question:
          "A 20-year-old resident in Japan has remained isolated inside his bedroom for eight months following intense academic shame, avoiding family and employment. How does the DSM-5-TR framework of **Cultural Concepts of Distress** guide a clinician evaluating this presentation?",
        options: [
          "By excluding social context so diagnosis relies purely on universal biological brain-scan criteria",
          "By translating every cultural idiom automatically into psychotic schizophrenia for rapid admission",
          "By concluding that acute social withdrawal cannot be assessed using any structured clinical guidance",
          "By examining local idioms such as hikikomori through an emic perspective to avoid misdiagnosis",
        ],
        answerIndex: 3,
        explanation:
          "DSM-5-TR highlights **Cultural Concepts of Distress** — including *hikikomori* (prolonged, severe social withdrawal documented in Japan and globally), *ataque de nervios*, and *khyâl cap* — so clinicians adopt an **emic** insider **Perspective** rather than forcing distress into a mismatched *etic* Western label. A common mistake is thinking cultural formulation abandons structured assessment altogether rather than refining its validity.",
        hints: [
          "Identify the specific Japanese-documented cultural idiom of prolonged social withdrawal mentioned in the guide.",
          "Contrast rigid outsider (*etic*) labelling with culturally informed insider (*emic*) clinical formulation.",
        ],
      },
      {
        id: "3-context-health-wellbeing-m1-q19",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "aetiology-mental-health",
        question:
          "Which neurobiological profile best characterizes heightened physiological alarm in **anxiety disorders** such as Generalized Anxiety Disorder and specific phobias?",
        options: [
          "Hypoactive amygdala circuits paired with excessive ventromedial prefrontal inhibition and GABA",
          "Depleted mesolimbic dopamine receptors inside the cerebellum paired with elevated melatonin output",
          "Overactive amygdala threat detection, weaker vmPFC top-down inhibition, and altered GABA signalling",
          "Complete blockade of adrenal medulla adrenaline receptors paired with hippocampal growth surges",
        ],
        answerIndex: 2,
        explanation:
          "Anxiety disorders are linked to heightened **amygdala** threat reactivity, reduced top-down inhibitory regulation from the **ventromedial prefrontal cortex (vmPFC)**, and altered **GABA** (inhibitory neurotransmitter) signalling. Students often reverse the direction of prefrontal control — stronger vmPFC inhibition *calms* threat alarm, whereas weaker regulation lets amygdala alarm persist.",
        hints: [
          "Identify the brain structure responsible for threat detection and the prefrontal region that normally calms it.",
          "Remember that GABA is the brain's main *inhibitory* calming neurotransmitter.",
        ],
      },
      {
        id: "3-context-health-wellbeing-m1-q20",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "aetiology-mental-health",
        question:
          "When evaluating large twin studies of depression such as **Kendler et al. (2006)**, why does violating the **equal environments assumption (EEA)** threaten the **Measurement** validity of heritability estimates?",
        options: [
          "It guarantees that monozygotic twins share fewer genes than same-sex dizygotic twin pairs",
          "If parents treat MZ twins more similarly than DZ twins, shared nurture inflates heritability scores",
          "It prevents researchers from recruiting opposite-sex sibling pairs from national health registries",
          "If DZ twins experience more stressful life events than MZ twins, cortisol levels cannot be measured",
        ],
        answerIndex: 1,
        explanation:
          "Twin studies assume MZ and DZ pairs raised together experience equally similar environments so any higher MZ concordance reflects genes. If parents, peers, or teachers treat identical (MZ) twins more alike than fraternal (DZ) twins, environmental similarity gets misattributed to genetics, **inflating heritability estimates**. A frequent error is assuming EEA violation reduces genetic sharing itself, which remains ~100% for MZ twins regardless of parenting.",
        hints: [
          "Ask what twin studies assume is held constant between MZ twins reared together and DZ twins reared together.",
          "If identical twins are dressed alike and share the exact same friend group more often than fraternal twins, which estimate gets exaggerated?",
        ],
      },
    ],
  },

  // ===========================================================================
  // PAPER M2: Treatments, Chronic Stress, Addiction & Health Promotion
  // answerIndex sequence: [1, 3, 0, 2, 0, 3, 2, 1, 3, 0, 2, 1, 2, 0, 3, 1, 0, 2, 1, 3] -> [5,5,5,5]
  // ===========================================================================
  {
    id: "3-context-health-wellbeing-m2",
    title: "MCQ Paper 2: Interventions, Stress Pathways, Addiction & Health Promotion",
    level: "SL",
    questions: [
      {
        id: "3-context-health-wellbeing-m2-q01",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "treatments-interventions",
        question:
          "What is the immediate synaptic mechanism of a **Selective Serotonin Reuptake Inhibitor (SSRI)**, and why does clinical mood improvement usually take 2–6 weeks?",
        options: [
          "It destroys postsynaptic serotonin receptors; mood improves only once those neurons regenerate fully",
          "It blocks presynaptic SERT reuptake transporters; delayed relief reflects BDNF plasticity and receptor change",
          "It inhibits adrenal cortisol synthesis directly; delayed relief reflects gradual weight and sleep restoration",
          "It stimulates rapid dopamine synthesis in the cerebellum; delayed relief reflects motor-habit learning",
        ],
        answerIndex: 1,
        explanation:
          "SSRIs immediately block presynaptic **SERT** reuptake transporters, keeping serotonin in the synaptic cleft longer. Because therapeutic mood relief lags by 2–6 weeks, researchers attribute clinical **Change** to downstream receptor adaptation, **BDNF** neuroplasticity, and positive emotional-bias shifts.",
        hints: [
          "Look closely at the name 'Selective Serotonin Reuptake Inhibitor' — which protein does it block?",
          "Why would mood take weeks to shift if synaptic serotonin rises within hours of the first dose?",
        ],
      },
      {
        id: "3-context-health-wellbeing-m2-q02",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "treatments-interventions",
        question:
          "Why was **Kirsch et al.'s (2008)** meta-analysis of antidepressant trials methodologically influential regarding the Core Concept of **Bias**?",
        options: [
          "It relied solely on qualitative patient diaries rather than standardized depression rating scales",
          "It excluded severe depression trials so that SSRIs would appear equivalent to cognitive therapy",
          "It compared SSRIs exclusively against herbal supplements rather than inert placebo control pills",
          "It obtained unpublished FDA trial datasets to correct publication bias and test clinical significance",
        ],
        answerIndex: 3,
        explanation:
          "Pharmaceutical companies selectively published positive trials while leaving null trials in the 'file drawer' (**publication bias**). Using the Freedom of Information Act to include **unpublished FDA trials**, Kirsch et al. showed drug–placebo gains reached clinical significance mainly in **very severe** depression.",
        hints: [
          "What happens to a meta-analysis if only positive trials are printed in journals while null trials remain hidden?",
          "Recall how Kirsch accessed both published and unpublished antidepressant data from the FDA.",
        ],
      },
      {
        id: "3-context-health-wellbeing-m2-q03",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Compare",
        guideRef: "treatments-interventions",
        question:
          "How did **Cipriani et al.'s (2018)** network meta-analysis of 522 double-blind RCTs add nuance to the antidepressant efficacy debate?",
        options: [
          "It showed all 21 antidepressants beat placebo overall in acute adult MDD, with modest effect sizes",
          "It showed placebo outperformed every SSRI across severe hospital inpatient samples worldwide",
          "It proved that antidepressants eliminate long-term relapse completely after discontinuation at 8 weeks",
          "It concluded that side-effect profiles and dropout rates were identical across all 21 tested drugs",
        ],
        answerIndex: 0,
        explanation:
          "**Cipriani et al. (2018)** analysed 522 RCTs (N = 116,477, including unpublished data) and found all 21 tested antidepressants were more effective than placebo for acute adult MDD (small-to-moderate effect sizes), while differing considerably in tolerability/acceptability.",
        hints: [
          "Balance Kirsch (2008) with the largest modern network meta-analysis (522 RCTs, >116,000 participants).",
          "Eliminate extreme claims that SSRIs prevent all relapse or that all 21 drugs have identical side effects.",
        ],
      },
      {
        id: "3-context-health-wellbeing-m2-q04",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "treatments-interventions",
        question:
          "In a randomized controlled trial of combined CBT + SSRI therapy versus usual care, **54%** of combined-care patients achieve remission compared with **34%** of usual-care patients. What is the **Number Needed to Treat (NNT)**?",
        options: ["2", "4", "5", "20"],
        answerIndex: 2,
        explanation:
          "Absolute benefit increase (ARR) = {{0.54 - 0.34}} = **0.20** (20 percentage points). Therefore NNT = {{1 / 0.20}} = **5** — treating 5 patients with combined care yields 1 extra remission beyond usual care. Answering 20 confuses the percentage-point difference with NNT.",
        hints: [
          "First convert the remission percentages to proportions and subtract to find ARR.",
          "Use NNT = {{1 / \"ARR\"}}.",
        ],
      },
      {
        id: "3-context-health-wellbeing-m2-q05",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "treatments-interventions",
        question:
          "In **DeRubeis et al. (2005)** and **Hollon et al. (2005)**, why did patients who completed **Cognitive Behavioural Therapy (CBT)** experience substantially lower 12-month relapse rates than patients who stopped SSRI medication?",
        options: [
          "CBT teaches enduring cognitive-restructuring and behavioural skills that persist after sessions end",
          "CBT permanently blocks presynaptic serotonin transporters for twelve months after final sessions",
          "Patients assigned to CBT trials had significantly milder baseline depression than medication patients",
          "SSRI patients were forbidden from seeking social support or exercising during the follow-up year",
        ],
        answerIndex: 0,
        explanation:
          "Hollon et al. (2005) found 12-month relapse was **31%** after prior CBT versus **76%** after withdrawing SSRIs, because CBT equips clients with transferable cognitive and behavioural coping tools (**enduring Change**), whereas discontinuing medication leaves underlying schemas unmodified.",
        hints: [
          "What remains with a patient *after* therapy ends versus *after* a prescription stops?",
          "Connect this to the FA2027 Core Concept of durable psychological Change.",
        ],
      },
      {
        id: "3-context-health-wellbeing-m2-q06",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "treatments-interventions",
        question:
          "What made Zimbabwe's **Friendship Bench** (**Chibanda et al., 2016**) a landmark demonstration of **Perspective** and **Responsibility** in mental-health intervention?",
        options: [
          "It shipped expensive fMRI scanners to rural primary clinics to replace structured verbal screening",
          "It delivered unadapted English-language CBT manuals strictly inside locked psychiatric hospitals",
          "It replaced all medical clinics with unmonitored smartphone apps requiring paid monthly subscriptions",
          "It trained lay community workers to deliver culturally adapted problem-solving therapy on park benches",
        ],
        answerIndex: 3,
        explanation:
          "By task-shifting structured problem-solving therapy to trained local lay health workers ('grandmothers') using Shona cultural idioms (*kufungisisa*) on community park benches, **Chibanda et al. (2016)** overcame specialist shortages and stigma, cutting 6-month clinical caseness to **14% vs 50%** in enhanced usual care.",
        hints: [
          "Consider how low-resource communities overcome both psychiatrist shortages and psychiatric stigma.",
          "Recall who delivered the sessions and where they took place in Harare.",
        ],
      },
      {
        id: "3-context-health-wellbeing-m2-q07",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "stress-addiction-health-promotion",
        question:
          "Which sequence accurately describes the **slow HPA axis** response to sustained psychosocial stress?",
        options: [
          "Hypothalamus → Sympathetic nerves → Adrenal medulla → Adrenaline release within two seconds",
          "Hippocampus → Parasympathetic nerves → Thyroid gland → Melatonin release during deep sleep",
          "Hypothalamus (CRH) → Anterior pituitary (ACTH) → Adrenal cortex → Cortisol secretion",
          "Amygdala (GABA) → Posterior pituitary (Oxytocin) → Adrenal medulla → Dopamine secretion",
        ],
        answerIndex: 2,
        explanation:
          "In the **HPA axis**, the hypothalamus releases **CRH**, prompting the **anterior pituitary** to secrete **ACTH** into the bloodstream, which stimulates the **adrenal cortex** to release **cortisol**. By contrast, the fast SAM pathway runs via sympathetic nerves to the adrenal medulla to release adrenaline.",
        hints: [
          "Match the three letters H–P–A to the three anatomical structures in order.",
          "Remember: adrenal **medulla** = adrenaline (SAM); adrenal **cortex** = cortisol (HPA).",
        ],
      },
      {
        id: "3-context-health-wellbeing-m2-q08",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "stress-addiction-health-promotion",
        question:
          "In **Kiecolt-Glaser et al.'s (1984)** study of 75 medical students, natural killer (NK) cell activity dropped significantly during final exams — and dropped **most sharply** among students reporting high loneliness. Which FA2027 insight does this interaction highlight?",
        options: [
          "Acute examination stress enhances immune cell proliferation when students isolate themselves to study",
          "Sociocultural social isolation interacts with biological HPA stress to intensify immune suppression",
          "Correlational blood samples prove that low NK-cell counts cause medical students to withdraw socially",
          "Biological immunity operates completely independently of cognitive appraisal and social relationships",
        ],
        answerIndex: 1,
        explanation:
          "The sharpest NK-cell drop occurred when examination stress combined with **loneliness**, demonstrating a classic **biopsychosocial interaction** in psychoneuroimmunology — social support acts as a biological buffer against stress-induced immunosuppression.",
        hints: [
          "Notice that two factors were measured together: an academic stressor and a social variable (loneliness).",
          "How do social relationships moderate physiological HPA-axis impact on immune function?",
        ],
      },
      {
        id: "3-context-health-wellbeing-m2-q09",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "stress-addiction-health-promotion",
        question:
          "Why did **Taylor et al. (2000)** propose the **tend-and-befriend** model as a critique of traditional fight-or-flight stress theory?",
        options: [
          "Classic stress studies proved females lack functional sympathetic adrenal medulla pathways",
          "Classic stress studies used only longitudinal diaries and never measured blood hormone levels",
          "Classic stress studies underestimated how quickly adrenaline degrades during physical exercise",
          "Classic stress studies showed androcentric sampling bias and overlooked oxytocin-mediated affiliation",
        ],
        answerIndex: 3,
        explanation:
          "**Taylor et al. (2000)** documented that early physiological stress research disproportionately studied male animals and men (**androcentric sampling bias**), overlooking affiliative **tend-and-befriend** responses modulated by **oxytocin** and protective social networks.",
        hints: [
          "Connect Taylor et al. (2000) directly to the FA2027 Core Concept of **Bias** (gender / sampling bias).",
          "Which hormone is associated with caregiving, social bonding, and stress buffering?",
        ],
      },
      {
        id: "3-context-health-wellbeing-m2-q10",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Apply",
        guideRef: "stress-addiction-health-promotion",
        question:
          "Following a permanent sports injury that ended her gymnastics career, Ananya practises mindful acceptance and talks through her grief with teammates. Under **Lazarus & Folkman's (1984)** model, why is this coping choice adaptive?",
        options: [
          "Emotion-focused coping is well suited to managing distress when a stressor is uncontrollable",
          "Problem-focused coping always worsens psychological health after physical or academic setbacks",
          "Primary appraisal eliminates physiological cortisol release without requiring secondary appraisal",
          "Avoidance coping removes negative emotions permanently by erasing traumatic episodic memories",
        ],
        answerIndex: 0,
        explanation:
          "Under **Lazarus & Folkman (1984)**, **problem-focused coping** excels for controllable stressors, whereas healthy **emotion-focused coping** (acceptance, reappraisal, seeking empathy) is adaptive when an event cannot be undone — such as a permanent injury or bereavement.",
        hints: [
          "Ask first: can Ananya directly reverse the permanent injury, or is the stressor uncontrollable?",
          "Distinguish healthy emotion-focused coping (acceptance, emotional support) from maladaptive avoidance.",
        ],
      },
      {
        id: "3-context-health-wellbeing-m2-q11",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "stress-addiction-health-promotion",
        question:
          "In a psychoneuroimmunology study modelling **Kiecolt-Glaser et al. (1995)**, chronically stressed caregivers' skin wounds take a mean of **45 days** to heal compared with **36 days** for matched controls. By what percentage did caregivers' healing time increase?",
        options: ["9%", "20%", "25%", "80%"],
        answerIndex: 2,
        explanation:
          "Increase = {{45 - 36}} = 9 days. Percentage increase over control baseline = {{(9 / 36) * 100}} = **25%**. Dividing by 45 instead of the control baseline 36 gives the trap answer 20%.",
        hints: [
          "Subtract the control baseline from the stressed group mean to find the extra days.",
          "Always divide the difference by the **baseline (control)** value (36), not the larger stressed value (45).",
        ],
      },
      {
        id: "3-context-health-wellbeing-m2-q12",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "stress-addiction-health-promotion",
        question:
          "According to **Berridge & Robinson's Incentive Sensitization Theory**, why does a long-term smoker or compulsive gambler keep craving the behaviour even after reporting that it no longer feels enjoyable?",
        options: [
          "Serotonin depletion permanently eliminates classical conditioning to environmental triggers",
          "Mesolimbic dopamine sensitization amplifies cue-driven 'wanting' even as hedonic 'liking' declines",
          "Prefrontal executive control strengthens with repeated exposure, overriding subcortical reward signals",
          "Adrenal medulla adrenaline replaces dopamine in the nucleus accumbens after tolerance develops",
        ],
        answerIndex: 1,
        explanation:
          "Repeated addictive reward surges hypersensitize the **mesolimbic dopamine pathway** (VTA → nucleus accumbens), driving intense cue-triggered **'wanting'** (motivational craving) even while tolerance reduces subjective **'liking'** (hedonic pleasure) — directly linking Context 1 to HL **Motivation**.",
        hints: [
          "Recall the distinction between motivational craving ('wanting') and hedonic pleasure ('liking').",
          "Which neural reward pathway becomes hypersensitized to addiction-related cues?",
        ],
      },
      {
        id: "3-context-health-wellbeing-m2-q13",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Apply",
        guideRef: "stress-addiction-health-promotion",
        question:
          "A teenager knows skin cancer is deadly (high severity) and sunscreen works (high benefits), yet skips sunscreen because she believes *'only older adults get skin cancer'* and finds lotions greasy. Under the **Health Belief Model**, which two constructs are blocking action?",
        options: [
          "High self-efficacy and excessive external cues to action",
          "Low perceived severity and absent subjective peer norms",
          "Low perceived susceptibility and high perceived barriers",
          "High perceived behavioural control and strong attitudes",
        ],
        answerIndex: 2,
        explanation:
          "Thinking *'only older adults get it'* reflects **low perceived susceptibility** (personal vulnerability), and finding sunscreen greasy reflects **high perceived barriers** — two core HBM constructs that suppress preventive action even when severity and benefits are recognized.",
        hints: [
          "Match *'only older adults get it'* to personal vulnerability, and *'greasy lotion'* to practical obstacles.",
          "Remember that subjective norms and perceived behavioural control belong to TPB, not the core HBM.",
        ],
      },
      {
        id: "3-context-health-wellbeing-m2-q14",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "stress-addiction-health-promotion",
        question:
          "What major limitation affects both the **Health Belief Model (HBM)** and **Ajzen's Theory of Planned Behaviour (TPB)** when used to design public-health campaigns?",
        options: [
          "They assume rational individual decisions and struggle to close the intention–behaviour gap",
          "They focus exclusively on government taxation and ignore individuals' personal attitudes",
          "They apply strictly to genetic screening and cannot be tested on diet, smoking, or exercise",
          "They forbid combining cognitive education with community peer support or clinical coaching",
        ],
        answerIndex: 0,
        explanation:
          "Both HBM and TPB are rational-cognitive expectancy models: people frequently form strong intentions (*'I will eat healthier this week'*) yet fail to act due to habits, emotional stress, marketing cues, or poverty — the **intention–behaviour gap**.",
        hints: [
          "Think about New Year's resolutions: why do strong intentions often fail in everyday life?",
          "Compare individual cognitive models with structural environmental factors like pricing, habits, and stress.",
        ],
      },
      {
        id: "3-context-health-wellbeing-m2-q15",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "stress-addiction-health-promotion",
        question:
          "Why do public-health psychologists argue that combining **front-of-pack labels** (like Singapore's Nutri-Grade) with **upstream structural policies** (such as sugar reformulation rules and safe parks) better upholds **Responsibility** than education leaflets alone?",
        options: [
          "Structural policies remove all individual autonomy and eliminate the need for health literacy",
          "Education leaflets increase cortisol directly, whereas nutrition labels reduce adrenaline levels",
          "Upstream policies benefit only high-income households who already read detailed nutrition tables",
          "Reshaping the default choice environment reduces socioeconomic inequities and avoids victim-blaming",
        ],
        answerIndex: 3,
        explanation:
          "Information-only campaigns disproportionately benefit affluent, health-literate groups and risk **victim-blaming** people living in food deserts or chronic stress. Upstream structural policies and salient nudges reshape defaults across the entire population, advancing equitable health **Responsibility**.",
        hints: [
          "Consider who has the time, money, and cognitive bandwidth to act on an information leaflet alone.",
          "Link environmental/structural interventions to equity and avoiding victim-blaming.",
        ],
      },
      {
        id: "3-context-health-wellbeing-m2-q16",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "treatments-interventions",
        question:
          "In a randomized trial of 2,400 adults with mild depression, an SSRI beats placebo by **1.8 points** on the Hamilton Depression Rating Scale (*p* < 0.01). Applying **Kirsch et al. (2008)**, why might a clinician question prescribing this drug as first-line care?",
        options: [
          "A p-value below 0.01 indicates the sample size was too small to detect true medication effects",
          "Large samples make tiny gains statistically significant even when they fall below clinical significance",
          "Any statistically significant gap automatically guarantees zero side effects and permanent remission",
          "Hamilton Depression Rating Scale scores cannot measure mild-to-moderate depressive symptom change",
        ],
        answerIndex: 1,
        explanation:
          "With a huge sample (*N* = 2,400), even a tiny 1.8-point HAM-D difference reaches **statistical significance** (*p* < 0.01) while falling short of **clinical significance** (typically ≥ 3 HAM-D points of meaningful real-world relief). A major exam mistake is equating *p* < 0.01 with a large clinical benefit rather than checking effect size and side-effect trade-offs.",
        hints: [
          "Distinguish whether a result is unlikely due to chance (*p* < 0.01) from whether patients actually feel meaningfully better.",
          "Recall the typical HAM-D threshold (~3 points) cited in Kirsch et al. (2008) for clinical significance.",
        ],
      },
      {
        id: "3-context-health-wellbeing-m2-q17",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "treatments-interventions",
        question:
          "What primary outcome emerged from the NIMH Treatment of Depression Collaborative Research Program (**Elkin et al., 1989**, *N* = 250) comparing CBT, Interpersonal Therapy (IPT), and antidepressant medication (imipramine)?",
        options: [
          "All three achieved comparable results in mild-to-moderate MDD, with drugs acting slightly faster in severe cases",
          "CBT eliminated relapse completely in every severity tier while imipramine showed zero benefit over placebo",
          "Interpersonal Therapy outperformed both CBT and medication across mild, moderate, and severe inpatients",
          "Antidepressant medication prevented patients from forming a warm alliance during psychotherapy sessions",
        ],
        answerIndex: 0,
        explanation:
          "**Elkin et al. (1989)** found that CBT, IPT, and imipramine delivered broadly comparable recovery in mild-to-moderate depression, while medication showed slightly faster initial action in severe depression — also raising the **common factors** debate about therapeutic alliance. Students sometimes misattribute Hollon et al.'s (2005) post-withdrawal relapse advantage exclusively to Elkin et al.'s acute trial.",
        hints: [
          "Compare outcomes across *mild-to-moderate* versus *severe* depression in the classic NIMH three-way trial.",
          "Eliminate extreme options claiming one treatment achieved zero benefit or 100% permanent cure.",
        ],
      },
      {
        id: "3-context-health-wellbeing-m2-q18",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "treatments-interventions",
        question:
          "According to **Harmer et al.'s (2009)** neuropsychological model, how do SSRIs bridge immediate synaptic SERT blockade with gradual mood improvement across 2–6 weeks?",
        options: [
          "By erasing explicit autobiographical memories of negative childhood experiences within forty-eight hours",
          "By suppressing all sympathetic adrenaline output until patients complete twelve CBT homework worksheets",
          "By inducing early shifts toward positive emotional appraisal that gradually re-tune mood through daily experience",
          "By halting cortisol synthesis permanently inside the anterior pituitary gland after the first capsule",
        ],
        answerIndex: 2,
        explanation:
          "**Harmer et al. (2009)** proposed that alongside downstream **BDNF** neuroplasticity, SSRIs trigger rapid shifts in implicit **positive emotional processing** (e.g. recognizing positive facial expressions more readily), which gradually translate into conscious mood recovery as the individual interacts with everyday social environments. A common misconception is assuming SSRIs work either instantaneously on mood or by wiping out painful memories.",
        hints: [
          "Connect a biological synaptic change (SERT blockade) to a subtle *cognitive-emotional* shift that unfolds before full mood lift.",
          "Think about how viewing everyday social cues slightly more positively could gradually reshape overall mood over several weeks.",
        ],
      },
      {
        id: "3-context-health-wellbeing-m2-q19",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Apply",
        guideRef: "stress-addiction-health-promotion",
        question:
          "Two IB students face the exact same timed oral examination. Noor thinks, *'This is a great chance to sharpen my speaking skills,'* whereas Leo thinks, *'If I stumble, my entire diploma is ruined.'* Under **Lazarus & Folkman (1984)**, which appraisal distinction explains their contrasting stress levels?",
        options: [
          "Secondary emotion-focused avoidance versus autonomic parasympathetic rebound",
          "Primary challenge appraisal versus primary threat appraisal of the same external event",
          "Positive reinforcement schedules versus classical conditioned cue extinction",
          "High perceived susceptibility versus high perceived barriers in the Health Belief Model",
        ],
        answerIndex: 1,
        explanation:
          "In **Lazarus & Folkman's (1984)** Transactional Model, **primary appraisal** classifies a demanding event as harm/loss, **threat** (potential damage, as in Leo's reaction), or **challenge** (potential mastery and growth, as in Noor's reaction), proving stress resides in the cognitive transaction rather than the event alone. Students often confuse primary threat/challenge appraisal with **secondary appraisal**, which specifically evaluates available coping resources.",
        hints: [
          "Focus on how each student initially interprets the *meaning* of the exam itself (opportunity for growth vs impending danger).",
          "Recall the three stressful categories of primary appraisal: harm/loss, threat, and challenge.",
        ],
      },
      {
        id: "3-context-health-wellbeing-m2-q20",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "stress-addiction-health-promotion",
        question:
          "Once biological **tolerance** develops in chronic nicotine or opioid dependence, how does **negative reinforcement** trap an individual in compulsive continued use?",
        options: [
          "Punishing fines from health authorities automatically strengthen cravings through classical generalization",
          "Each dose produces progressively stronger euphoric pleasure than the very first experimental exposure",
          "Removing environmental trigger cues eliminates mesolimbic dopamine activity permanently within hours",
          "Repeated use temporarily removes aversive withdrawal distress, reinforcing further consumption",
        ],
        answerIndex: 3,
        explanation:
          "**Negative reinforcement** strengthens a behaviour when it removes an unpleasant state: once tolerance sets in, taking the substance relieves painful physiological and psychological **withdrawal** symptoms, locking the user into compulsive maintenance even after euphoric 'liking' declines. Students routinely mistake negative reinforcement for **punishment**, whereas reinforcement always *increases* the likelihood of the behaviour.",
        hints: [
          "Remember what 'negative' means in operant conditioning: *subtracting/removing* an aversive experience to strengthen a behaviour.",
          "Think about what uncomfortable physical and emotional state subsides right after a dependent user consumes another dose.",
        ],
      },
    ],
  },

  // ===========================================================================
  // PAPER M3: Unseen Vignettes, Core Concepts & HL Extension Synthesis
  // answerIndex sequence: [3, 1, 2, 0, 3, 2, 0, 1, 2, 1, 3, 0, 1, 2, 0, 3, 1, 3, 2, 0] -> [5,5,5,5]
  // ===========================================================================
  {
    id: "3-context-health-wellbeing-m3",
    title: "MCQ Paper 3: Unseen Vignettes, Core Concepts & HL Synthesis",
    level: "SL",
    questions: [
      {
        id: "3-context-health-wellbeing-m3-q01",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Apply",
        guideRef: "diagnosis-classification-bias",
        question:
          "A patient with a documented diagnosis of bipolar disorder visits an emergency room complaining of persistent chest pain, and the triage nurse quickly attributes the pain to 'psychiatric anxiety' without ordering an ECG. Which specific clinical hazard is illustrated?",
        options: [
          "Comorbidity confounding across DSM-5-TR severity specifiers",
          "Low test–retest reliability of hospital emergency checklists",
          "Cultural category fallacy between somatic and affective idioms",
          "Diagnostic overshadowing driven by a prior psychiatric label",
        ],
        answerIndex: 3,
        explanation:
          "**Diagnostic overshadowing** occurs when clinicians misattribute genuine physical symptoms to a patient's pre-existing psychiatric diagnosis — a dangerous form of labelling **Bias** with serious ethical **Responsibility** consequences.",
        hints: [
          "Notice that a *physical* complaint is being eclipsed by an existing *mental-health* label.",
          "Which exact clinical bias term describes a psychiatric label obscuring physical health problems?",
        ],
      },
      {
        id: "3-context-health-wellbeing-m3-q02",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "aetiology-mental-health",
        question:
          "Two siblings share similar family genetic risk for anxiety. After both experience a stressful relocation, Sibling A develops panic disorder while Sibling B adapts smoothly with help from a supportive sports coach and balanced self-talk. Which model best explains this divergence?",
        options: [
          "Pure biomedical determinism predicting uniform outcomes from shared genes",
          "Biopsychosocial diathesis–stress moderated by cognitive and social buffers",
          "Classical monoamine hypothesis attributing panic solely to low serotonin",
          "Single-factor behavioural conditioning ignoring biological vulnerability",
        ],
        answerIndex: 1,
        explanation:
          "Both siblings share biological vulnerability and the same provoking stressor, yet protective cognitive reappraisal and a confiding social mentor buffer Sibling B below the clinical threshold — the essence of the **biopsychosocial diathesis–stress model**.",
        hints: [
          "Identify which factors are shared (genes + relocation) and which factors differ (coach support + self-talk).",
          "Look for the option that integrates vulnerability, stressor, and protective buffers.",
        ],
      },
      {
        id: "3-context-health-wellbeing-m3-q03",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "treatments-interventions",
        question:
          "In a double-blind SSRI trial, 70% of patients in the active-drug arm correctly guess they are taking the real SSRI because they notice dry mouth and mild nausea. Why does this threaten **internal validity**?",
        options: [
          "It reduces sample size so drastically that no statistical significance test can be computed",
          "It proves the drug failed to cross the blood–brain barrier to block SERT transporters",
          "Functional unblinding inflates expectancy/placebo gains in the active arm over inert placebo",
          "It prevents researchers from calculating percentage improvement between baseline and week 12",
        ],
        answerIndex: 2,
        explanation:
          "When recognizable side effects break blinding (**functional unblinding**), patients in the active-drug arm gain boosted positive **expectancy effects** compared with inert-placebo controls, artificially widening the apparent drug–placebo gap. Using an **active placebo** (producing mild benign side effects) helps counter this **Measurement** bias.",
        hints: [
          "What is the entire purpose of double-blinding in a clinical RCT?",
          "If active-arm patients realize they received the real drug, how does expectation affect their symptom reports?",
        ],
      },
      {
        id: "3-context-health-wellbeing-m3-q04",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Apply",
        guideRef: "treatments-interventions",
        question:
          "A clinician working with a severely depressed client who cannot get out of bed begins with an SSRI and gradually introduces **behavioural activation** and **cognitive restructuring** once sleep and energy stabilize. Which evidence-based rationale supports this strategy?",
        options: [
          "Combined pharmacotherapy and CBT outperforms monotherapy in severe/chronic depression (Cuijpers, 2014)",
          "SSRIs require simultaneous CBT homework before SERT reuptake blockade can begin in the synapse",
          "Behavioural activation works only when serotonin receptors are first deactivated by medication",
          "Combined therapy eliminates all potential medication side effects and guarantees zero relapse",
        ],
        answerIndex: 0,
        explanation:
          "**Cuijpers et al. (2014)** demonstrated that **combined/eclectic treatment** yields superior outcomes for severe or chronic depression: pharmacotherapy alleviates acute biological inertia enough for clients to engage effectively in CBT's long-term cognitive and behavioural **Change**.",
        hints: [
          "Why is standard CBT hard to start when someone is severely immobilized by depression?",
          "Recall Cuijpers et al.'s (2014) meta-analysis comparing monotherapy against combined care.",
        ],
      },
      {
        id: "3-context-health-wellbeing-m3-q05",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Apply",
        guideRef: "stress-addiction-health-promotion",
        question:
          "During a sudden fire alarm, Ravi's heart races within seconds; once the all-clear sounds five minutes later, his heart rate returns to normal. Which physiological systems operated in sequence?",
        options: [
          "HPA axis cortisol surge followed by sympathetic adrenal medulla shutoff",
          "Adrenal cortex ACTH surge followed by mesolimbic dopamine recovery",
          "Parasympathetic excitation followed by hypothalamic CRH secretion",
          "SAM sympathetic adrenaline surge followed by parasympathetic homeostasis",
        ],
        answerIndex: 3,
        explanation:
          "A sudden acute alarm activates the fast **SAM** sympathetic pathway (adrenal medulla → adrenaline) within seconds; once threat ends, the **parasympathetic nervous system** slows heart rate and restores baseline homeostasis.",
        hints: [
          "Check the timescale: seconds-to-minutes acute threat uses the fast neural pathway, not the slow hormonal axis.",
          "Which autonomic branch slows heart rate back down after danger passes?",
        ],
      },
      {
        id: "3-context-health-wellbeing-m3-q06",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Evaluate",
        guideRef: "treatments-interventions",
        question:
          "A university rolls out an unguided commercial mental-health chatbot app for stressed students without human follow-up or independent clinical trials, and 82% of users stop opening the app within ten days. Which FA2027 HL **Technology** critique is most accurate?",
        options: [
          "Digital interventions are inherently less valid than antidepressants for every mild stress complaint",
          "High app dropout proves students lack sufficient perceived susceptibility to use smartphone tools",
          "Unguided apps suffer poor adherence and raise ethical Responsibility risks over clinical validation and privacy",
          "Guided internet-based CBT shows identical 82% dropout rates because screens block therapeutic alliance",
        ],
        answerIndex: 2,
        explanation:
          "Research distinguishes **guided iCBT** (human clinician check-ins → strong adherence and efficacy) from **unguided commercial apps** (steep dropout, limited RCT validation, and sensitive mental-health data privacy concerns — key **Responsibility** and **Measurement** issues in HL Technology).",
        hints: [
          "Contrast *guided* digital CBT (with human support) against *unguided* commercial apps.",
          "Think about both retention/efficacy (Measurement) and safeguarding/privacy (Responsibility).",
        ],
      },
      {
        id: "3-context-health-wellbeing-m3-q07",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "treatments-interventions",
        question:
          "A group of adolescents completes 14 weeks of culturally adapted CBT. Their mean Beck Depression Inventory (BDI-II) score drops from **32** at baseline to **16** post-treatment. What is their percentage symptom improvement?",
        options: ["50%", "32%", "16%", "200%"],
        answerIndex: 0,
        explanation:
          "Percentage improvement = {{((32 - 16) / 32) * 100}} = {{(16 / 32) * 100}} = **50%**. Sixteen is the raw point reduction rather than the percentage reduction.",
        hints: [
          "Compute the point drop: baseline minus post-treatment.",
          "Divide the drop by the baseline score (32) and multiply by 100.",
        ],
      },
      {
        id: "3-context-health-wellbeing-m3-q08",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Analyse",
        guideRef: "stress-addiction-health-promotion",
        question:
          "A mobile sports-betting app uses unpredictable bonus notifications, near-miss animations, and instant one-tap wagers. Integrating Context 1 with **HL Motivation & Technology**, why does this design accelerate behavioural addiction?",
        options: [
          "Predictable fixed-interval rewards suppress VTA dopamine and strengthen prefrontal inhibitory control",
          "Variable-ratio schedules and salient digital cues sensitize mesolimbic dopamine 'wanting' and lower friction",
          "Near-miss graphics activate parasympathetic recovery and lower perceived susceptibility to financial loss",
          "Instant notifications increase intrinsic autonomy under Self-Determination Theory and prevent tolerance",
        ],
        answerIndex: 1,
        explanation:
          "Unpredictable **variable-ratio reinforcement** produces maximal mesolimbic dopamine prediction-error spikes, while push notifications act as conditioned cues driving **incentive sensitization ('wanting')** and one-tap design strips away friction that normally lets prefrontal inhibitory control intervene.",
        hints: [
          "Which reinforcement schedule (unpredictable payoffs) produces the highest resistance to extinction and strongest dopamine spikes?",
          "Connect salient digital triggers to cue reactivity and 'wanting' in the mesolimbic pathway.",
        ],
      },
      {
        id: "3-context-health-wellbeing-m3-q09",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Apply",
        guideRef: "stress-addiction-health-promotion",
        question:
          "After six weeks smoke-free, Marcus smokes a single cigarette at a stressful wedding and immediately thinks: *'I've blown my whole quit attempt — I have zero willpower, so I might as well buy a pack.'* Which cognitive relapse mechanism is this?",
        options: [
          "Primary challenge appraisal under Lazarus and Folkman's transactional model",
          "Negative feedback shutoff along the hypothalamic–pituitary–adrenal axis",
          "The abstinence violation effect driven by all-or-nothing thinking and low self-efficacy",
          "Diagnostic overshadowing caused by labelling nicotine dependence in ICD-11",
        ],
        answerIndex: 2,
        explanation:
          "The **abstinence violation effect** (Marlatt) occurs when a minor lapse is interpreted through internal, stable, all-or-nothing beliefs (*'I have zero willpower'*), collapsing **self-efficacy** and turning a single slip into full relapse. Relapse-prevention CBT explicitly trains clients to reframe lapses as temporary learning cues.",
        hints: [
          "Notice how one minor lapse triggers global self-blame and immediate abandonment of recovery.",
          "Which cognitive addiction term specifically describes turning one slip into a full relapse?",
        ],
      },
      {
        id: "3-context-health-wellbeing-m3-q10",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "stress-addiction-health-promotion",
        question:
          "Why can **Kiecolt-Glaser et al.'s (1995)** caregiver wound-healing study not establish **pure experimental causality** with 100% certainty?",
        options: [
          "Skin biopsies were never standardized in diameter across caregivers and control volunteers",
          "Caregiving is a naturally occurring variable that cannot be randomly assigned, leaving lifestyle confounds",
          "The study used zero biological immune measures and relied solely on self-rated healing diaries",
          "Caregivers were on average thirty years younger than matched non-caregiving control volunteers",
        ],
        answerIndex: 1,
        explanation:
          "Because researchers obviously cannot ethically randomly assign volunteers to care for a relative with Alzheimer's (**Responsibility**), the study is a **quasi-experiment**: even with age/income matching, caregivers may sleep less, eat worse, or exercise less — lifestyle mediators that could partly account for slower healing alongside HPA cortisol.",
        hints: [
          "Can researchers randomly assign someone to have a spouse with dementia?",
          "Think about third variables (like sleep deprivation or nutrition) in quasi-experimental stress research.",
        ],
      },
      {
        id: "3-context-health-wellbeing-m3-q11",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Apply",
        guideRef: "stress-addiction-health-promotion",
        question:
          "A national campaign aims to boost annual flu vaccination among young adults. Under **Ajzen's Theory of Planned Behaviour (TPB)**, which intervention directly targets **Subjective Norms** and **Perceived Behavioural Control (PBC)**?",
        options: [
          "Displaying medical textbooks explaining viral RNA replication inside university lecture halls",
          "Showing alarming statistics on hospitalization rates strictly to adults aged over seventy-five",
          "Offering free vitamins alongside posters warning that untreated influenza is very severe",
          "Sharing peer stories showing most classmates get vaccinated plus setting up 5-minute walk-in campus booths",
        ],
        answerIndex: 3,
        explanation:
          "Peer stories highlighting that classmates approve and get vaccinated boost **Subjective Norms**, while effortless 5-minute walk-in campus booths raise **Perceived Behavioural Control (PBC)** by removing logistical friction — directly bridging intention to action.",
        hints: [
          "Subjective norms = perceived social approval/behaviour of valued peers; PBC = how easy and feasible the action feels.",
          "Find the option containing *both* a peer-norm element and a practical convenience/access element.",
        ],
      },
      {
        id: "3-context-health-wellbeing-m3-q12",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "diagnosis-classification-bias",
        question:
          "In a diagnostic reliability trial, two clinicians show observed agreement {{P_o = 0.80}}, while agreement expected by chance alone is {{P_e = 0.50}}. Using Cohen's kappa {{kappa = (P_o - P_e) / (1 - P_e)}}, what is κ?",
        options: ["0.60", "0.30", "0.40", "0.80"],
        answerIndex: 0,
        explanation:
          "Substitute into Cohen's kappa: {{kappa = (0.80 - 0.50) / (1 - 0.50) = 0.30 / 0.50 = 0.60}} (substantial chance-corrected inter-rater reliability). Answering 0.30 forgets to divide by {{(1 - P_e)}}.",
        hints: [
          "First calculate the numerator: observed agreement minus chance agreement ({{0.80 - 0.50}}).",
          "Divide that difference by {{1 - 0.50 = 0.50}}.",
        ],
      },
      {
        id: "3-context-health-wellbeing-m3-q13",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Evaluate",
        guideRef: "treatments-interventions",
        question:
          "In **Griner & Smith's (2006)** meta-analysis of 76 studies (N = 25,225), culturally adapted mental-health interventions achieved a mean effect size of *d* = 0.45 relative to comparison conditions, with even larger gains when delivered in clients' native language. Which FA2027 concept pairing best frames this finding?",
        options: [
          "Causality and Biological Reductionism — showing language alters presynaptic SERT density directly",
          "Perspective and Responsibility — showing emic cultural fit improves therapeutic Change and equity",
          "Measurement and Placebo — showing native-language delivery invalidates double-blind random allocation",
          "Bias and Determinism — showing Western CBT can never produce measurable gains outside North America",
        ],
        answerIndex: 1,
        explanation:
          "Adapting therapy to clients' language, cultural idioms, and family systems honours cultural **Perspective** and ethical **Responsibility** (equitable, non-stigmatizing care), translating directly into stronger real-world clinical **Change**.",
        hints: [
          "Avoid extreme statements claiming Western CBT never works or that language alters SERT proteins directly.",
          "Which two Core Concepts cover honouring cultural viewpoints and delivering equitable care?",
        ],
      },
      {
        id: "3-context-health-wellbeing-m3-q14",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "diagnosis-classification-bias",
        question:
          "Before assessing a recently arrived international student, a school psychologist administers the DSM-5-TR **Cultural Formulation Interview (CFI)**. What is the primary purpose of the CFI?",
        options: [
          "To replace all diagnostic validity criteria with informal unstructured group conversations",
          "To force non-Western students to translate somatic discomfort into Western guilt vocabulary",
          "To elicit the client's cultural understanding of distress, social context, and preferred supports",
          "To calculate exact Cohen's kappa values between school teachers and hospital psychiatrists",
        ],
        answerIndex: 2,
        explanation:
          "Introduced in DSM-5 and refined in DSM-5-TR, the **Cultural Formulation Interview (CFI)** is a 16-question semi-structured tool that explores how the individual defines their distress, cultural causes, coping resources, and barriers — actively reducing **Bias** and enriching **Perspective**.",
        hints: [
          "Think about how clinicians prevent cultural category fallacy during an initial clinical interview.",
          "The CFI centres the *client's own* cultural meanings and support networks.",
        ],
      },
      {
        id: "3-context-health-wellbeing-m3-q15",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "aetiology-mental-health",
        question:
          "Why does the FA2027 IB Psychology syllabus integrate **Biological**, **Cognitive**, and **Sociocultural** approaches within Compulsory Context 1 (Health and Well-being) rather than examining them in isolation?",
        options: [
          "Health outcomes emerge from dynamic interactions across neurobiology, appraisal, and social context",
          "Each approach studies an unrelated organ system so findings from one approach never affect another",
          "Sociocultural research has replaced genetic and neurochemical research in modern clinical guidelines",
          "Cognitive schemas operate identically across all cultures regardless of poverty, trauma, or stigma",
        ],
        answerIndex: 0,
        explanation:
          "Mental and physical well-being arise from **biopsychosocial interaction**: social stressors (Brown & Harris, poverty, loneliness) shape HPA-axis cortisol and immunity (Kiecolt-Glaser), while cognitive schemas (Beck, Lazarus & Folkman) moderate how biology and environment translate into resilience or illness.",
        hints: [
          "Think about the Core Concept of **Perspective** and why Engel's biopsychosocial model dominates modern health psychology.",
          "Look for the option emphasizing dynamic interaction across all three levels.",
        ],
      },
      {
        id: "3-context-health-wellbeing-m3-q16",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Apply",
        guideRef: "diagnosis-classification-bias",
        question:
          "A fatigued shift worker tells a clinic doctor he cannot sleep due to mandatory overnight rosters and constant worry about losing his job. The doctor prescribes sleeping tablets alone without exploring workplace stress or bedtime cognitions. Applying **Engel (1977)**, what limitation does this approach reflect?",
        options: [
          "Cultural relativism that exaggerates emic idioms over physiological sleep disruption",
          "Construct validity failure caused by administering the Beck Depression Inventory twice",
          "Social-ecological overreach that ignores biological neurotransmitter mechanisms entirely",
          "Narrow biomedical reductionism treating distress purely as physical pathology to medicate",
        ],
        answerIndex: 3,
        explanation:
          "**Engel's (1977) Biopsychosocial Model** critiques the narrow **biomedical model** for treating human distress solely as physical/brain pathology to medicate while neglecting cognitive appraisals (catastrophic worry) and sociocultural environments (shift-work stress). A tempting distractor confuses biomedical reductionism with sociocultural overreach, which makes the exact opposite mistake of ignoring biology.",
        hints: [
          "Contrast the traditional medical approach of prescribing pills alone against Engel's three-part framework.",
          "Notice that the doctor ignored *both* cognitive worry and sociocultural shift-work conditions.",
        ],
      },
      {
        id: "3-context-health-wellbeing-m3-q17",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Apply",
        guideRef: "aetiology-mental-health",
        question:
          "Priya earns 92% on her biology internal assessment with glowing praise for her data analysis, yet fixates all weekend on one minor formatting remark and concludes her entire work was substandard. Which of **Beck's cognitive distortions** does this specifically illustrate?",
        options: [
          "External attribution — blaming the teacher's marking rubric for every small mistake",
          "Selective abstraction — focusing on one negative detail while filtering out broader positive evidence",
          "Problem-focused reappraisal — using constructive critique to build an organized revision timetable",
          "Secondary appraisal — estimating whether personal coping resources match an upcoming deadline",
        ],
        answerIndex: 1,
        explanation:
          "**Selective abstraction** (mental filtering) occurs when a depressogenic schema isolates a single minor flaw out of context while ignoring overwhelming positive evidence (92% and strong analysis). Students frequently confuse selective abstraction with **external attribution**, which shifts blame onto outside circumstances rather than zooming in on one negative detail.",
        hints: [
          "Notice how Priya pulls *one* small negative remark out of a very positive overall evaluation.",
          "Match 'pulling out one negative piece and ignoring the rest' to its exact Beck distortion term.",
        ],
      },
      {
        id: "3-context-health-wellbeing-m3-q18",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "treatments-interventions",
        question:
          "A community outreach therapist notices that standard Western CBT worksheets asking an evicted single parent to 'challenge catastrophic thoughts about housing' leave the client feeling blamed and unheard. Which limitation of CBT does this illustrate?",
        options: [
          "CBT relies exclusively on pharmacological SERT blockade rather than active problem-solving",
          "CBT cannot be delivered in fewer than fifty weekly sessions inside outpatient hospital clinics",
          "CBT eliminates therapeutic rapport automatically whenever structured homework tasks are assigned",
          "Western individualistic bias risks treating realistic structural hardship as distorted private thinking",
        ],
        answerIndex: 3,
        explanation:
          "While CBT excels at modifying irrational distortions, critics highlight a potential **Western individualistic bias**: encouraging clients to simply reframe realistic distress caused by poverty, eviction, or discrimination can feel invalidating and overlook structural sociocultural causes. A common student trap is blaming CBT's session length (standard CBT is actually brief, typically 12–20 weeks) rather than its individualistic framing.",
        hints: [
          "Ask whether fear of homelessness after an eviction notice is truly an 'irrational cognitive distortion'.",
          "Link the critique to how Western individual therapy can overlook structural sociocultural stressors.",
        ],
      },
      {
        id: "3-context-health-wellbeing-m3-q19",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "stress-addiction-health-promotion",
        question:
          "Under prolonged, uncontrollable psychosocial stress, why does the **HPA axis** fail to switch off cleanly, accelerating **allostatic load** (McEwen)?",
        options: [
          "Adrenal medulla adrenaline permanently replaces anterior pituitary ACTH inside the bloodstream",
          "Parasympathetic nerve impulses stimulate continuous CRH release from the adrenal cortex",
          "Hippocampal and hypothalamic cortisol receptors desensitize, disrupting negative-feedback shutoff",
          "Elevated natural killer cell proliferation blocks cortisol molecules from crossing cell membranes",
        ],
        answerIndex: 2,
        explanation:
          "Normally, rising cortisol binds to receptors in the **hippocampus** and **hypothalamus**, triggering **negative feedback** to halt CRH and ACTH secretion. Under chronic uncontrollable stress, prolonged cortisol exposure desensitizes these receptors and causes hippocampal dendritic atrophy, weakening shutoff and sustaining immunosuppression (**allostatic load**). Students often mistakenly attribute chronic cortisol elevation to adrenaline or parasympathetic activity, which actually restores calm.",
        hints: [
          "Recall how a healthy thermostat shuts off a heater once room temperature reaches target — what happens if the sensor desensitizes?",
          "Which two brain structures monitor cortisol levels to turn the HPA axis off?",
        ],
      },
      {
        id: "3-context-health-wellbeing-m3-q20",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Apply",
        guideRef: "stress-addiction-health-promotion",
        question:
          "For years, 48-year-old Farid knew high cholesterol could cause severe heart disease, yet never booked a blood test. After his older brother suffers a mild heart attack and Farid's clinic texts a one-click Saturday booking link, Farid schedules the test immediately. Under the **Health Belief Model**, what tipped him into action?",
        options: [
          "Salient cues to action paired with lowered perceived barriers and stronger self-efficacy",
          "A sudden decline in perceived severity paired with negative reinforcement from withdrawal",
          "Decreased perceived susceptibility paired with higher financial and logistical barriers",
          "Elimination of subjective social norms paired with mandatory upstream excise taxation",
        ],
        answerIndex: 0,
        explanation:
          "His brother's heart attack and the clinic text message acted as powerful **cues to action** (while raising perceived susceptibility), and the one-click Saturday link cut **perceived barriers** and boosted **self-efficacy**. A common trap is overlooking cues to action and assuming Farid only just learned that heart disease is severe — the vignette states he already knew its severity for years.",
        hints: [
          "Farid already understood the seriousness of heart disease for years — identify the specific *triggers* that prompted him to act now.",
          "Also check how the one-click Saturday link affected practical obstacles (barriers) and his confidence to complete the booking.",
        ],
      },
    ],
  },

  // ===========================================================================
  // PAPER M4: Clinical Measurement, Diagnostic Bias & Aetiology
  // answerIndex sequence: [1, 3, 0, 2, 3, 0, 1, 2, 0, 3, 1, 2, 3, 0, 2, 1, 0, 3, 1, 2] -> [5,5,5,5]
  // ===========================================================================
  {
    id: "3-context-health-wellbeing-m4",
    title: "MCQ Paper 4: Clinical Measurement, Diagnostic Bias & Aetiology",
    level: "SL",
    questions: [
      {
        id: "3-context-health-wellbeing-m4-q01",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "diagnosis-classification-bias",
        question:
          "In the **DSM-5 field trials**, inter-rater reliability reached **κ = 0.67** for PTSD but fell to **κ = 0.28** for Major Depressive Disorder. Against standard clinical Measurement benchmarks (κ ≥ 0.60 substantial), what does this disparity indicate?",
        options: [
          "Major Depressive Disorder achieved higher inter-rater agreement than Post-Traumatic Stress Disorder",
          "PTSD showed substantial chance-corrected agreement, whereas MDD fell far below acceptable reliability",
          "Both disorders surpassed the 0.60 benchmark because any positive kappa value proves diagnostic validity",
          "PTSD lacks construct validity entirely because kappa scores above 0.60 signal clinician confirmation bias",
        ],
        answerIndex: 1,
        explanation:
          "Using the clinical benchmark **κ ≥ 0.60** for substantial chance-corrected inter-rater reliability, PTSD (κ = 0.67) achieved solid clinician consistency whereas MDD (κ = 0.28) proved disappointingly unreliable — largely due to symptom overlap and vague boundary criteria. A frequent misconception is treating any positive kappa (like 0.28) as adequate or mistaking high kappa itself for confirmation bias.",
        hints: [
          "Compare each disorder's kappa value directly against the standard threshold of **0.60**.",
          "Remember that higher Cohen's kappa indicates stronger agreement beyond chance between independent clinicians.",
        ],
      },
      {
        id: "3-context-health-wellbeing-m4-q02",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "diagnosis-classification-bias",
        question:
          "A patient meets full ICD-11 criteria for Major Depressive Disorder in January, completes 16 weeks of CBT and combined care, and no longer meets criteria when re-assessed in May. Why would calling this outcome 'low test–retest reliability' be a **Measurement** error?",
        options: [
          "Test–retest reliability applies exclusively to biological blood tests rather than clinical interviews",
          "ICD-11 diagnoses can only be evaluated using percentage concordance between two separate clinics",
          "CBT always invalidates diagnostic manuals by replacing quantitative scores with verbal self-report",
          "Test–retest reliability requires stability only when the patient's underlying condition has not changed",
        ],
        answerIndex: 3,
        explanation:
          "**Test–retest reliability** measures consistency across two time points *assuming the person's underlying clinical state has not genuinely changed*. When effective therapy produces real clinical **Change** between January and May, a different score reflects sensitivity to recovery rather than measurement instability — a subtle Measurement trap students often miss on exam data questions.",
        hints: [
          "Read the exact definition of test–retest reliability: what must remain constant between Time 1 and Time 2?",
          "Ask whether the patient's mood remained unchanged between January and May, or genuinely improved after 16 weeks of treatment.",
        ],
      },
      {
        id: "3-context-health-wellbeing-m4-q03",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "diagnosis-classification-bias",
        question:
          "On the 2×2 diagnostic accuracy matrix, why is **'Low Reliability, High Validity'** considered logically impossible for a psychiatric assessment tool?",
        options: [
          "If clinicians consistently disagree on who has a disorder, the label cannot accurately reflect a coherent reality",
          "Clinicians must reach 100% raw concordance before any ethical committee allows diagnostic interviews",
          "Low reliability automatically transforms categorical checklists into dimensional spectrum scoring models",
          "High validity requires only strong predictive treatment outcomes regardless of whether clinicians agree",
        ],
        answerIndex: 0,
        explanation:
          "Reliability is a **necessary** (though not sufficient) foundation for validity: if two clinicians using the same manual cannot agree on whether a patient has MDD or GAD, the diagnostic process is noisy and cannot consistently hit the bullseye of true underlying distress or predict prognosis. Students often fall for the trap of thinking a tool can somehow remain valid despite poor agreement.",
        hints: [
          "Picture darts scattered randomly all over a dartboard (low reliability) — can they simultaneously cluster on the bullseye (high validity)?",
          "Apply the golden Measurement rule: reliability is necessary, but not sufficient, for validity.",
        ],
      },
      {
        id: "3-context-health-wellbeing-m4-q04",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Apply",
        guideRef: "diagnosis-classification-bias",
        question:
          "Epidemiological studies report that **over 50%** of individuals diagnosed with Major Depressive Disorder also meet full criteria for an anxiety disorder. Which specific type of diagnostic validity is most directly challenged by this finding?",
        options: [
          "Test–retest reliability across two consecutive mornings inside an inpatient hospital ward",
          "Ecological validity of administering structured interviews inside university psychology laboratories",
          "Construct validity — questioning whether MDD and anxiety are genuinely distinct underlying entities",
          "Population validity — proving North American manuals cannot be translated into European languages",
        ],
        answerIndex: 2,
        explanation:
          "**Construct validity** asks whether a diagnostic category captures a real, coherent, separable psychological construct rather than an arbitrary cluster of symptoms. When more than half of MDD cases co-occur with an anxiety disorder (**comorbidity**), researchers question whether current manuals carve distress into genuinely separate disorders. A common mistake is labelling this problem 'ecological validity' rather than construct validity.",
        hints: [
          "Which validity subtype asks whether a category actually represents a real, coherent, distinct psychological entity?",
          "Connect 'over 50% overlap between two supposedly separate labels' to whether those two constructs are truly discrete.",
        ],
      },
      {
        id: "3-context-health-wellbeing-m4-q05",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "diagnosis-classification-bias",
        question:
          "Two psychologists independently evaluate **120** adolescent referrals using ICD-11 criteria and **disagree** on the primary diagnosis for **30** patients. What is their raw percentage inter-rater concordance?",
        options: ["25%", "30%", "70%", "75%"],
        answerIndex: 3,
        explanation:
          "Agreed cases = {{120 - 30}} = 90 patients. Raw percentage concordance = {{(90 / 120) * 100}} = **75%**. The most common student trap is dividing the 30 *disagreements* by 120 to get 25% (the disagreement rate) or subtracting 30 directly from 100 to get 70%.",
        hints: [
          "Read carefully: 30 is the number of *disagreements*, not agreements!",
          "First find the agreed cases ({{120 - 30}}), then divide by 120 and multiply by 100.",
        ],
      },
      {
        id: "3-context-health-wellbeing-m4-q06",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "diagnosis-classification-bias",
        question:
          "In a psychiatric clinic audit, observed inter-rater agreement between two clinicians is {{P_o = 0.72}} and chance agreement is {{P_e = 0.30}}. Using {{kappa = (P_o - P_e) / (1 - P_e)}}, what is Cohen's kappa (κ)?",
        options: ["0.60", "0.42", "0.70", "0.52"],
        answerIndex: 0,
        explanation:
          "Compute numerator: {{0.72 - 0.30 = 0.42}}. Compute denominator: {{1 - 0.30 = 0.70}}. Therefore {{kappa = 0.42 / 0.70 = 0.60}}, right on the benchmark for substantial chance-corrected reliability. Selecting 0.42 stops after subtracting {{P_e}} without dividing by {{1 - P_e}}, while 0.70 reports only the denominator.",
        hints: [
          "Calculate the numerator ({{P_o - P_e}}) and denominator ({{1 - P_e}}) separately first.",
          "Divide {{0.42}} by {{0.70}} (equivalent to {{42 / 70}} = {{6 / 10}}).",
        ],
      },
      {
        id: "3-context-health-wellbeing-m4-q07",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "diagnosis-classification-bias",
        question:
          "Why does psychiatric diagnosis create an ethical **Responsibility** dilemma between clinical access and **self-stigma**?",
        options: [
          "Diagnostic labels abolish all insurance coverage while completely removing social prejudice",
          "A formal diagnosis unlocks funded therapy and communication, yet internalizing a label can lower self-efficacy",
          "Self-stigma occurs only in patients misdiagnosed via DSM-II and never occurs under modern ICD-11 manuals",
          "Formal diagnoses eliminate symptom overlap automatically but prevent clients from attending group CBT",
        ],
        answerIndex: 1,
        explanation:
          "Classification serves genuine practical **Responsibility** by standardizing clinical communication and unlocking treatment access or school accommodations — yet patients may internalize negative stereotypes (**self-stigma**), eroding self-esteem, hope, and help-seeking. A common error is taking an all-or-nothing stance (claiming diagnosis is either purely harmful or completely stigma-free under modern manuals).",
        hints: [
          "Weigh one genuine clinical *benefit* of receiving a formal diagnosis against one psychological *harm* of internalizing a label.",
          "Look for the balanced answer connecting treatment access with internalized self-stigma.",
        ],
      },
      {
        id: "3-context-health-wellbeing-m4-q08",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "diagnosis-classification-bias",
        question:
          "How does **Rosenhan's (1973)** pseudopatient field study illustrate an ethical **Responsibility** trade-off in psychological research?",
        options: [
          "Hospital staff signed full informed consent forms beforehand, eliminating every ethical concern",
          "Pseudopatients received irreversible surgery without debriefing in twelve European teaching clinics",
          "Covert deception breached staff consent and used hospital beds, yet aimed to expose institutional harm",
          "Rosenhan breached patient confidentiality by publishing the real legal names of all eight pseudopatients",
        ],
        answerIndex: 2,
        explanation:
          "Rosenhan used covert **deception** without obtaining hospital staff consent and occupied real psychiatric resources (ethical costs), yet argued the deception was necessary to uncover institutional dehumanization and labelling **Bias** in the public interest (**Responsibility**). Students sometimes confuse ethical critiques of Rosenhan with the archival accuracy critique raised decades later by Cahalan (2019).",
        hints: [
          "Consider both sides of an ethics review board's debate over covert hospital participant observation.",
          "Contrast the harm of deceiving clinicians/using beds with the public-interest benefit of exposing flawed institutional care.",
        ],
      },
      {
        id: "3-context-health-wellbeing-m4-q09",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Evaluate",
        guideRef: "diagnosis-classification-bias",
        question:
          "Compared with strict binary checklists ('disordered vs healthy'), what is a key strength and a practical challenge of **dimensional severity specifiers** (introduced in ICD-11 and frameworks like HiTOP)?",
        options: [
          "They capture symptom continuums more accurately, yet complicate binary decisions for insurance or school support",
          "They eliminate every need for clinical interviews, yet prohibit clinicians from prescribing SSRIs or CBT",
          "They guarantee 100% inter-rater concordance globally, yet erase all cultural concepts of distress completely",
          "They treat depression purely as a single-gene trait, yet increase symptom overlap across physical diseases",
        ],
        answerIndex: 0,
        explanation:
          "Dimensional approaches (such as ICD-11 severity specifiers for personality disorders or spectrum models like HiTOP) improve **Measurement** fidelity by reflecting gradations of severity rather than arbitrary yes/no cut-offs, yet create practical **Responsibility** hurdles when insurers, hospitals, or schools require binary eligibility thresholds. A common trap is assuming dimensional models replace clinical interviews altogether.",
        hints: [
          "Contrast continuous spectrum measurement (mild → moderate → severe) with yes/no categorical cut-offs.",
          "Think about what healthcare insurers or school exam-accommodation offices need in order to approve funding.",
        ],
      },
      {
        id: "3-context-health-wellbeing-m4-q10",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Apply",
        guideRef: "diagnosis-classification-bias",
        question:
          "WHO's **ICD-11** formally recognized **Gaming Disorder** as a behavioural addiction. Which critical **Measurement** and **Bias** concern do psychologists raise regarding this category?",
        options: [
          "ICD-11 forbids measuring screen time because behavioural addictions lack any mesolimbic dopamine activity",
          "Classifying gaming guarantees every teenager who plays video games daily will develop severe clinical depression",
          "Gaming Disorder appears exclusively in DSM-5-TR and was explicitly rejected by the World Health Organization",
          "Imprecise diagnostic thresholds risk pathologizing normal youth leisure unless severe functional impairment is proven",
        ],
        answerIndex: 3,
        explanation:
          "While formal ICD-11 recognition helps severely impaired individuals access care, critics warn that loose diagnostic cut-offs risk **pathologizing** passionate but healthy youth leisure (**Bias** & **Measurement** validity) unless persistent impaired control and major life harm are clearly established. Note the factual trap claiming WHO rejected it — **ICD-11 (WHO)** explicitly included Gaming Disorder.",
        hints: [
          "Consider the boundary between an enthusiastic hobby and a genuine clinical behavioural addiction.",
          "Check which manual formally added Gaming Disorder (WHO's ICD-11) and what ethical risk arises if criteria are too broad.",
        ],
      },
      {
        id: "3-context-health-wellbeing-m4-q11",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "aetiology-mental-health",
        question:
          "In **Kendler et al.'s (2006)** Swedish Twin Registry study of **42,161** twins, what did the researchers find regarding the heritability of Major Depressive Disorder?",
        options: [
          "Heritability was nearly 95% across both sexes, proving environmental stress plays negligible causal roles",
          "Overall heritability was about 38% (42% in females, 29% in males), indicating moderate genetic plus major environmental influence",
          "Heritability was 0% in males and 100% in females, proving depression is controlled solely by one chromosome",
          "Dizygotic twins showed double the concordance of monozygotic twins, refuting any biological predisposition",
        ],
        answerIndex: 1,
        explanation:
          "**Kendler et al. (2006)** estimated overall MDD heritability at **~38%** — specifically **42% in females** and **29% in males** — demonstrating substantial polygenic predisposition alongside >60% environmental and unique life-experience variance. Students frequently exaggerate twin-study heritability to >80% (biological determinism) or forget that MZ concordance far exceeds DZ concordance.",
        hints: [
          "Recall the headline heritability percentage from the 42,161-twin Swedish registry (~38%).",
          "Remember that heritability well below 100% proves *both* genetics and environment matter.",
        ],
      },
      {
        id: "3-context-health-wellbeing-m4-q12",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "aetiology-mental-health",
        question:
          "In **Caspi et al.'s (2003)** original Dunedin cohort report (*N* = 847), short-allele (**s**) carriers of 5-HTTLPR showed elevated depression (33% vs 17% in **l/l** homozygotes) *only* after **four or more** stressful life events, with no group difference when stress was absent. What causal principle did this pattern model?",
        options: [
          "Direct single-gene determinism acting independently of life experience",
          "Pure environmental conditioning showing biological traits play zero moderating role",
          "Gene × environment (diathesis–stress) interaction, though later mega-analyses refuted a single-gene effect",
          "Reverse causality proving depressive episodes chemically mutate 5-HTTLPR alleles during adulthood",
        ],
        answerIndex: 2,
        explanation:
          "Because genotype mattered only under high cumulative stress (4+ life events), Caspi et al. (2003) famously modelled a **gene × environment (diathesis–stress)** interaction — even though subsequent large replications (**Culverhouse et al., 2018**; **Border et al., 2019**) showed MDD is **polygenic** rather than driven by 5-HTTLPR alone. A common trap is confusing interaction with genetic determinism (which would raise risk even at zero stressors).",
        hints: [
          "Notice that carrying the short allele made *no difference* when stressful life events equalled zero.",
          "Identify the model where vulnerability activates only when paired with environmental stress — while keeping modern polygenic critique in mind.",
        ],
      },
      {
        id: "3-context-health-wellbeing-m4-q13",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "aetiology-mental-health",
        question:
          "A student argues: *'Because Moncrieff et al. (2022) found no consistent evidence that low serotonin causes depression, SSRIs cannot possibly help severely depressed patients.'* What conceptual fallacy does this argument commit?",
        options: [
          "Category fallacy — applying a Western genetic study to East Asian clinical samples",
          "Confirmation bias — ignoring positive clinical trials hidden inside unpublished FDA files",
          "Ecological fallacy — generalizing single twin-pair discordance to entire national populations",
          "Equating aetiology with mechanism of change — a treatment can work via downstream plasticity even without a baseline deficit",
        ],
        answerIndex: 3,
        explanation:
          "What *causes* a condition (**aetiology**) does not have to mirror how a treatment induces **Change** (aspirin relieves headaches even though headaches aren't caused by an aspirin deficiency). Even without a simple baseline serotonin deficit (**Moncrieff et al., 2022**), SSRIs can still assist severe MDD (**Cipriani et al., 2018**) via downstream **BDNF** neuroplasticity and emotional-appraisal shifts (**Harmer et al., 2009**). Students often over-simplify Moncrieff (2022) as proof that SSRIs have zero biological action.",
        hints: [
          "Compare *why a fire started* (aetiology) with *how water extinguishes it* (mechanism of change).",
          "Does a drug have to fix an original 'chemical deficiency' in order to stimulate neuroplasticity or positive emotional processing?",
        ],
      },
      {
        id: "3-context-health-wellbeing-m4-q14",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "aetiology-mental-health",
        question:
          "How does chronic **HPA-axis cortisol** hypersecretion contribute biologically to depressive symptoms and memory difficulties?",
        options: [
          "Sustained cortisol impairs hippocampal neurogenesis and disrupts negative-feedback shutoff",
          "Sustained cortisol stimulates rapid presynaptic serotonin synthesis inside the adrenal medulla",
          "Sustained cortisol thickens prefrontal white matter and blocks amygdala threat detection permanently",
          "Sustained cortisol eliminates genetic vulnerability by upregulating BDNF across every cortical lobe",
        ],
        answerIndex: 0,
        explanation:
          "Prolonged elevation of **cortisol** damages hippocampal neurons, suppresses **BDNF** and **hippocampal neurogenesis**, and impairs negative-feedback regulation of the HPA axis — linking chronic psychosocial stress directly to low mood and memory impairment. A frequent mistake is reversing cortisol's effect on BDNF (chronic cortisol *suppresses* BDNF, whereas SSRIs and aerobic exercise upregulate it).",
        hints: [
          "Which memory-critical brain structure is especially vulnerable to chronic cortisol exposure?",
          "Check whether chronic cortisol increases or impairs hippocampal neurogenesis and BDNF.",
        ],
      },
      {
        id: "3-context-health-wellbeing-m4-q15",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Apply",
        guideRef: "aetiology-mental-health",
        question:
          "When Maya's friend does not reply to a text message for fifteen minutes, Maya immediately concludes, *'She is angry with me and never wants to speak to me again,'* despite having zero evidence of conflict. Which **Beck cognitive distortion** is this?",
        options: [
          "Problem-focused secondary appraisal",
          "Protective external–unstable attribution",
          "Arbitrary inference — drawing a negative conclusion without supporting evidence",
          "Behavioural activation — scheduling pleasurable social contact during low mood",
        ],
        answerIndex: 2,
        explanation:
          "**Arbitrary inference** occurs when a person jumps to a sweeping negative conclusion with no factual evidence — or even contrary to available evidence. Students sometimes confuse arbitrary inference with **selective abstraction**, which involves zooming in on one real minor negative detail out of a positive whole rather than inventing a conclusion from an ambiguous gap.",
        hints: [
          "Notice the exact cue: jumping to a negative conclusion with *zero supporting evidence*.",
          "Which Beck cognitive distortion translates literally to 'drawing an unsupported conclusion'?",
        ],
      },
      {
        id: "3-context-health-wellbeing-m4-q16",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Apply",
        guideRef: "aetiology-mental-health",
        question:
          "After narrowly failing his first driving test, Samir thinks: *'The sudden thunderstorm made visibility awful on that one hill today; I'll pass next month.'* Under **Abramson et al.'s (1978)** attributional model, why does this thinking buffer Samir against depression?",
        options: [
          "It uses internal, stable, and global attributions that lower autonomic heart rate immediately",
          "It uses external, unstable, and specific attributions that preserve hope and perceived control",
          "It relies on dichotomous all-or-nothing schemas that prevent emotional Stroop interference",
          "It replaces primary challenge appraisal with maladaptive emotion-focused denial of driving rules",
        ],
        answerIndex: 1,
        explanation:
          "Attributing a setback to an **external** (*thunderstorm*), **unstable** (*today only*), and **specific** (*that one hill*) cause protects self-esteem and future optimism — the exact inverse of the depressogenic **internal–stable–global** attributional style. A common error is assuming Samir is in unhealthy denial rather than demonstrating resilient, adaptive causal reasoning.",
        hints: [
          "Classify each phrase: 'thunderstorm' (self vs outside), 'today' (forever vs temporary), and 'that one hill' (everything vs one situation).",
          "Contrast those three dimensions with the helplessness triad (internal, stable, global).",
        ],
      },
      {
        id: "3-context-health-wellbeing-m4-q17",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "aetiology-mental-health",
        question:
          "How do experimental tasks such as the **emotional Stroop** and **dot-probe paradigm** support cognitive explanations of anxiety disorders?",
        options: [
          "They demonstrate hypervigilant attentional bias toward threat-related words or faces in anxious individuals",
          "They directly quantify presynaptic SERT transporter density inside the ventromedial prefrontal cortex",
          "They measure long-term salivary cortisol slopes across twelve weeks of workplace bereavement stress",
          "They prove that individuals with Generalized Anxiety Disorder have lower IQ than non-anxious controls",
        ],
        answerIndex: 0,
        explanation:
          "In the **emotional Stroop** (slower colour-naming of threat words) and **dot-probe** (faster detection of probes appearing where threat cues just flashed) tasks, anxious individuals automatically allocate attention toward perceived danger — providing objective experimental **Measurement** of cognitive **attentional bias toward threat**. Students sometimes confuse these reaction-time cognitive tasks with neuroimaging or hormone assays.",
        hints: [
          "Recall what cognitive process Stroop and dot-probe reaction times are designed to capture.",
          "Think about how anxious brains scan the environment for danger words or fearful faces.",
        ],
      },
      {
        id: "3-context-health-wellbeing-m4-q18",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "aetiology-mental-health",
        question:
          "A student with social anxiety repeatedly fakes illness to skip class speeches and feels instant relief each time she stays home. How does this behaviour maintain her anxiety disorder over time?",
        options: [
          "Positive punishment weakens avoidance every time the student misses a graded classroom speech",
          "Classical extinction rapidly erases threat schemas whenever feared classrooms are avoided completely",
          "Behavioural activation strengthens mastery beliefs by keeping sympathetic adrenaline permanently low",
          "Immediate tension relief negatively reinforces avoidance and prevents disconfirming catastrophic beliefs",
        ],
        answerIndex: 3,
        explanation:
          "Escaping a feared situation removes unpleasant autonomic arousal (**negative reinforcement**), strengthening future avoidance — and crucially prevents the student from discovering that giving a speech is survivable, locking catastrophic schemas intact. A common misconception is thinking avoidance 'extinguishes' fear by giving the brain a rest; in reality, avoidance *maintains* anxiety.",
        hints: [
          "What happens immediately after she skips the speech? (Her anxiety drops!)",
          "If she never stays through a speech, can her brain ever gather evidence that her worst fear doesn't come true?",
        ],
      },
      {
        id: "3-context-health-wellbeing-m4-q19",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "aetiology-mental-health",
        question:
          "In **Brown & Harris's (1978)** Camberwell study of **458** London women, working-class women facing a severe life event were roughly **four times** more likely to develop depression than middle-class women facing comparable events. What explained this socioeconomic disparity?",
        options: [
          "Working-class women carried significantly higher rates of single-gene 5-HTTLPR mutations",
          "Clustered structural vulnerability factors stripped away protective buffers against acute provoking agents",
          "Middle-class women were systematically excluded from diagnostic interviews unless already hospitalized",
          "Working-class women scored uniformly lower on Beck's cognitive triad prior to experiencing any stressors",
        ],
        answerIndex: 1,
        explanation:
          "**Brown & Harris (1978)** showed that socioeconomic hardship clustered their four **vulnerability factors** (lacking a close confiding relationship, early maternal loss, 3+ children under 14 at home, lack of employment outside home), leaving working-class women with far fewer buffers when an acute **provoking agent** struck. Students often miss that both classes faced severe events — the fourfold gap came from unequal background vulnerability and social protection.",
        hints: [
          "Compare how an identical acute stressor hits someone with strong protective buffers versus multiple background vulnerabilities.",
          "Remember Brown & Harris was a *sociocultural* interview study (not a genetic or Beck questionnaire trial).",
        ],
      },
      {
        id: "3-context-health-wellbeing-m4-q20",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "aetiology-mental-health",
        question:
          "In **Ryder et al.'s (2008)** comparison of depressed outpatients in Changsha (China) and Toronto (Canada), what sociocultural mechanism **mediated** Chinese patients' stronger spontaneous emphasis on somatic complaints?",
        options: [
          "Complete biological absence of limbic emotional circuits in East Asian clinical samples",
          "Lower literacy rates preventing Changsha patients from understanding translated questionnaire items",
          "Cultural norms encouraging externally oriented thinking and emotional restraint in clinical expression",
          "Universal rejection of all psychological symptoms even when clinicians asked structured follow-up questions",
        ],
        answerIndex: 2,
        explanation:
          "**Ryder et al. (2008)** found that Changsha outpatients *did* acknowledge psychological distress when explicitly probed, but spontaneously foregrounded somatic complaints (fatigue, insomnia, appetite loss) — statistically mediated by cultural scripts favouring **externally oriented thinking** and **emotional restraint**. A major trap is stereotyping Chinese patients as incapable of feeling or recognizing sadness rather than communicating distress through culturally normative idioms.",
        hints: [
          "Eliminate biological stereotypes or claims that Changsha patients denied *all* psychological feelings even when asked.",
          "Recall the exact cultural cognitive style (externally oriented thinking / emotional restraint) identified as the mediator.",
        ],
      },
    ],
  },

  // ===========================================================================
  // PAPER M5: Therapeutic Change, Evidence Quality & Community Care
  // answerIndex sequence: [2, 0, 3, 1, 0, 2, 3, 1, 2, 0, 3, 0, 1, 2, 3, 1, 3, 2, 0, 1] -> [5,5,5,5]
  // ===========================================================================
  {
    id: "3-context-health-wellbeing-m5",
    title: "MCQ Paper 5: Therapeutic Change, Evidence Quality & Community Care",
    level: "SL",
    questions: [
      {
        id: "3-context-health-wellbeing-m5-q01",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "treatments-interventions",
        question:
          "Which cluster of clinical drawbacks requires careful ethical **Responsibility** and informed consent when prescribing **SSRIs** for depression?",
        options: [
          "Permanent memory erasure, elevated natural killer cell surges, and instant elimination of social stress",
          "Complete inability to combine drugs with psychotherapy and zero biological efficacy in severe MDD",
          "Side effects like nausea, insomnia, sexual dysfunction, emotional blunting, and discontinuation withdrawal",
          "Immediate physical addiction driven by mesolimbic variable-ratio dopamine surges within twenty-four hours",
        ],
        answerIndex: 2,
        explanation:
          "SSRIs carry well-documented tolerability risks — including **nausea, insomnia, sexual dysfunction, emotional blunting**, and **withdrawal symptoms** upon abrupt discontinuation — alongside high post-stop relapse because schemas remain unmodified. Students often confuse physiological discontinuation withdrawal with classical **mesolimbic reward addiction**, which is a distinct pharmacological mechanism.",
        hints: [
          "Recall the specific side effects and discontinuation challenges listed for SSRIs in the guide.",
          "Eliminate exaggerated claims such as permanent memory erasure or mesolimbic gambling-style addiction.",
        ],
      },
      {
        id: "3-context-health-wellbeing-m5-q02",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "treatments-interventions",
        question:
          "In **Kirsch et al.'s (2008)** analysis of published and unpublished FDA antidepressant datasets, why did the drug–placebo gap become clinically meaningful mainly in **very severe** depression?",
        options: [
          "Placebo response dropped sharply in very severe cases while antidepressant response remained steady",
          "Mildly depressed patients were given triple doses of inert placebo pills containing active fluoxetine",
          "SSRIs failed to cross the blood–brain barrier in patients with mild-to-moderate baseline HAM-D scores",
          "Severe depression trials excluded all patients who had previously experienced any stressful life events",
        ],
        answerIndex: 0,
        explanation:
          "A crucial nuance in **Kirsch et al. (2008)** is that drug improvement changed relatively little across baseline severity — rather, **placebo response fell sharply** in very severe depression, widening the drug–placebo separation past clinical significance. A frequent misconception is assuming SSRIs suddenly produce massive extra biological surges only in severe patients, or claiming Kirsch proved SSRIs never work at all.",
        hints: [
          "Look closely at *which arm* (active drug vs placebo) changed dramatically as baseline severity became very severe.",
          "Remember that Kirsch found clinically meaningful benefits in *very severe* MDD, not zero benefit everywhere.",
        ],
      },
      {
        id: "3-context-health-wellbeing-m5-q03",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "treatments-interventions",
        question:
          "Following **Turner et al.'s (2008)** exposure of unpublished negative antidepressant trials, how did mandatory public trial pre-registration (such as **ClinicalTrials.gov**) strengthen psychological **Measurement**?",
        options: [
          "By banning randomized controlled trials from comparing active medications against placebo groups",
          "By requiring every pharmaceutical trial to recruit at least 50,000 monozygotic twin pairs worldwide",
          "By replacing quantitative depression rating scales with unstructured qualitative diaries from patients",
          "By creating an auditable public record of initiated trials so unfavourable results cannot vanish into the file drawer",
        ],
        answerIndex: 3,
        explanation:
          "Mandatory pre-registration on registries like **ClinicalTrials.gov** logs clinical trials and primary outcome measures *before* results are known, exposing suppressed null studies and countering **publication bias (the file-drawer problem)**. A common trap is confusing pre-registration with banning placebo arms — placebo comparisons remain central to clinical RCTs when ethically monitored.",
        hints: [
          "Recall the exact research bias exposed when drug companies published positive trials and hid null ones.",
          "How does forcing researchers to declare a trial publicly *before* data collection stop selective hiding later?",
        ],
      },
      {
        id: "3-context-health-wellbeing-m5-q04",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "treatments-interventions",
        question:
          "Clinical audit data show that Intervention Alpha has a **Number Needed to Treat (NNT) of 4**, whereas Intervention Beta has an **NNT of 10** for six-month remission over usual care. Which conclusion is mathematically and clinically accurate?",
        options: [
          "Intervention Beta is more impactful because ten patients benefit for every single patient treated",
          "Intervention Alpha has stronger clinical impact (25 percentage-point ARR vs 10 percentage-point ARR)",
          "Both interventions produce identical absolute benefit because NNT depends solely on total sample size",
          "Intervention Alpha is weaker because clinicians must treat four times as many people to see one remission",
        ],
        answerIndex: 1,
        explanation:
          "Because {{ \"NNT\" = 1 / \"ARR\" }}, a **lower NNT** reflects a **larger absolute benefit**: NNT = 4 corresponds to ARR = {{1 / 4 = 0.25}} (25 percentage points), whereas NNT = 10 corresponds to ARR = {{1 / 10 = 0.10}} (10 percentage points). The single biggest student trap with NNT is inverting its direction and mistakenly assuming a bigger number means a better treatment.",
        hints: [
          "Remember the definition of NNT: how many patients must receive the therapy to gain *one* extra remission over control?",
          "Convert each NNT back to ARR using {{ \"ARR\" = 1 / \"NNT\" }}: compare {{1 / 4}} with {{1 / 10}}.",
        ],
      },
      {
        id: "3-context-health-wellbeing-m5-q05",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "treatments-interventions",
        question:
          "After 16 weeks of guided internet-based CBT, an outpatient cohort's mean **Beck Depression Inventory (BDI-II)** score falls from **40** at intake to **22** at discharge. What is their **percentage symptom improvement**?",
        options: ["45%", "18%", "55%", "82%"],
        answerIndex: 0,
        explanation:
          "Raw drop = {{40 - 22 = 18}} points. Percentage improvement = {{(18 / 40) * 100 = 45}}%. Selecting 18% reports only the raw point reduction, 55% reports the *remaining* percentage of intake severity ({{22 / 40}}), and 82% mistakenly divides the drop by the discharge score ({{18 / 22}}).",
        hints: [
          "First find the symptom point drop ({{S_\"pre\" - S_\"post\"}}).",
          "Divide the drop (18) by the *starting intake score* (40), then multiply by 100.",
        ],
      },
      {
        id: "3-context-health-wellbeing-m5-q06",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "treatments-interventions",
        question:
          "Why do methodological critics recommend using an **active placebo** (an inert pill causing mild dry mouth or drowsiness) rather than a plain sugar pill in double-blind SSRI trials?",
        options: [
          "Active placebos increase presynaptic serotonin levels directly to match fluoxetine's neurobiology",
          "Active placebos eliminate the need for random assignment across mild and severe baseline groups",
          "Active placebos mask treatment allocation by mimicking side effects, reducing functional unblinding bias",
          "Active placebos guarantee zero participant dropout across twelve-month longitudinal follow-up studies",
        ],
        answerIndex: 2,
        explanation:
          "When standard sugar pills cause zero bodily sensations, active-drug patients often guess their assignment from side effects (**functional unblinding**), inflating positive expectancy in the drug arm. An **active placebo** mimics benign side effects so blinding stays intact, providing a cleaner **Measurement** of pharmacological efficacy. Students sometimes wrongly assume an active placebo contains a small dose of antidepressant.",
        hints: [
          "Think about how participants accidentally figure out whether they got the real SSRI or a sugar pill.",
          "How does adding mild benign side effects to the control pill preserve true double-blinding?",
        ],
      },
      {
        id: "3-context-health-wellbeing-m5-q07",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Apply",
        guideRef: "treatments-interventions",
        question:
          "During CBT for social anxiety, a student believes, *'If I ask one clarifying question in seminar, everyone will mock me.'* Her therapist agrees to test this prediction by having her ask one planned question next lesson and log peers' actual reactions. Which specific CBT technique is this?",
        options: [
          "Negative reinforcement via complete classroom avoidance",
          "Psychoneuroimmunological cytokine baseline measurement",
          "Classical cue sensitization to amplify emotional arousal",
          "A behavioural experiment testing automatic negative thoughts empirically",
        ],
        answerIndex: 3,
        explanation:
          "In Beck's **cognitive restructuring**, therapists pair thought records with **behavioural experiments** — real-world empirical tests designed to gather direct disconfirming evidence against catastrophic predictions. Students occasionally mislabel this as negative reinforcement, which would involve *escaping* the seminar to relieve anxiety rather than confronting and testing the belief.",
        hints: [
          "Notice that the student is acting like a scientist: stating a hypothesis and collecting real-world evidence to test it.",
          "Recall the two-word CBT technique inside cognitive restructuring that tests distorted predictions in action.",
        ],
      },
      {
        id: "3-context-health-wellbeing-m5-q08",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Apply",
        guideRef: "treatments-interventions",
        question:
          "Why does **graded exposure** in CBT for phobias and panic disorder require clients to drop **safety behaviours** (such as gripping a friend's arm or carrying emergency escape charms) while gradually facing feared cues?",
        options: [
          "Safety behaviours block hippocampal cortisol receptors and prevent adrenaline from declining",
          "Keeping safety behaviours lets clients credit the ritual for survival, preventing threat beliefs from updating",
          "Dropping safety behaviours replaces cognitive appraisal with pure biomedical medication compliance",
          "Graded exposure relies on sudden overwhelming flooding rather than step-by-step mastery",
        ],
        answerIndex: 1,
        explanation:
          "If a client survives a feared elevator ride while clutching a safety charm, their schema concludes *'I only survived because of the charm'*, leaving catastrophic threat expectations intact. Dropping **safety behaviours** during **graded exposure** allows direct disconfirmation of fear and breaks the negative-reinforcement avoidance loop. Students frequently confuse *graded* (step-by-step) exposure with abrupt flooding.",
        hints: [
          "Imagine facing a fear while holding a 'lucky escape crutch' — what do you attribute your survival to afterward?",
          "Connect dropping safety rituals to testing and updating catastrophic schemas.",
        ],
      },
      {
        id: "3-context-health-wellbeing-m5-q09",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "treatments-interventions",
        question:
          "When trials such as **Elkin et al. (1989)** find that distinct talk therapies (CBT and Interpersonal Therapy) produce very similar symptom reductions, which **Measurement** confound does this raise for evaluating CBT?",
        options: [
          "Publication bias proving that zero clinical trials of Interpersonal Therapy were ever printed",
          "Biological determinism showing talk therapy works exclusively in clients carrying short 5-HTTLPR alleles",
          "Therapist-alliance confounding — warm rapport and common factors may drive gains beyond CBT techniques",
          "Category fallacy proving Western clients cannot distinguish between depression and generalized anxiety",
        ],
        answerIndex: 2,
        explanation:
          "Because very different structured psychotherapies often yield comparable outcomes, researchers highlight **therapist-alliance confounding (common factors)**: empathic rapport, structured hope, and client expectancy account for a substantial portion of therapeutic **Change** alongside CBT's specific cognitive restructuring techniques. A common error is jumping to the conclusion that CBT techniques have zero value rather than recognizing shared common factors.",
        hints: [
          "If two therapies using *different* specific techniques achieve *similar* recovery rates, what feature do both share?",
          "Recall the 'warm therapeutic rapport' confound highlighted in the CBT evaluation section of the guide.",
        ],
      },
      {
        id: "3-context-health-wellbeing-m5-q10",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "treatments-interventions",
        question:
          "In **Chibanda et al.'s (2016)** Friendship Bench cluster RCT (*N* = 573), the proportion of patients still above the clinical depression/anxiety threshold at 6 months was **14%** in the Friendship Bench group versus **50%** in enhanced usual care. What was the **Absolute Risk Reduction (ARR)** and approximate **NNT** (rounded to the nearest whole number)?",
        options: [
          "ARR = 36 percentage points (0.36); NNT ≈ 3 patients",
          "ARR = 64 percentage points (0.64); NNT ≈ 2 patients",
          "ARR = 14 percentage points (0.14); NNT ≈ 7 patients",
          "ARR = 36 percentage points (0.36); NNT ≈ 36 patients",
        ],
        answerIndex: 0,
        explanation:
          "Absolute Risk Reduction = {{0.50 - 0.14 = 0.36}} (36 percentage points fewer remaining above threshold). Therefore NNT = {{1 / 0.36}} ≈ 2.78, which rounds to **3 patients** — an extraordinarily powerful community intervention effect. Selecting NNT ≈ 36 mistakes the percentage-point reduction directly for NNT, while 64% mistakenly adds 50% + 14%.",
        hints: [
          "Subtract the intervention caseness rate (14%) from the usual-care caseness rate (50%) to get ARR.",
          "Convert ARR to a decimal (0.36) and compute {{1 / 0.36}}.",
        ],
      },
      {
        id: "3-context-health-wellbeing-m5-q11",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Distinguish",
        guideRef: "treatments-interventions",
        question:
          "A hospital clinic takes an English CBT workbook written in London and runs it through literal word-for-word translation into Shona without altering examples, delivery location, or conceptual terms. Based on **Griner & Smith (2006)** and **Chibanda et al. (2016)**, why is this insufficient?",
        options: [
          "Word-for-word translation automatically lowers inter-rater reliability below Cohen's kappa of 0.20",
          "Translated worksheets work only when paired with intravenous cortisol blockers in rural clinics",
          "Culturally adapted care forbids using structured problem-solving steps in non-Western communities",
          "Genuine cultural adaptation integrates emic idioms, local family structures, and trusted community settings",
        ],
        answerIndex: 3,
        explanation:
          "A key HL Culture misconception is equating cultural adaptation with literal translation. **Griner & Smith (2006)** (*d* = 0.45) and **Chibanda et al. (2016)** (using Shona *kufungisisa* — 'thinking too much' — on park benches with local grandmothers) show genuine adaptation embeds **emic** idioms, family norms, and non-stigmatizing delivery contexts rather than simply translating Western worksheets.",
        hints: [
          "Think beyond surface language words: what deeper cultural elements made the Friendship Bench resonate in Harare?",
          "Contrast literal worksheet translation with embedding *emic* idioms of distress and trusted community roles.",
        ],
      },
      {
        id: "3-context-health-wellbeing-m5-q12",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Apply",
        guideRef: "treatments-interventions",
        question:
          "How does a youth stepped-care hub such as Singapore's **CHAT (Community Health Assessment Team)** — offering free, confidential mental-health checks outside psychiatric hospitals — advance both **Change** and **Responsibility**?",
        options: [
          "It lowers stigma and financial barriers for early help-seeking while routing severe cases to specialist care",
          "It eliminates clinical assessment standards by replacing trained counsellors with unmonitored chatbots",
          "It restricts services exclusively to adolescents already admitted to locked inpatient psychiatric wards",
          "It mandates immediate SSRI prescriptions before exploring academic, family, or peer stressors",
        ],
        answerIndex: 0,
        explanation:
          "**CHAT** exemplifies youth **stepped care**: free, confidential, non-hospital access directly reduces **perceived barriers** and psychiatric stigma so distressed young people seek early support, while matching intensity (from community counselling up to specialist clinics) to clinical need. A common trap is confusing stepped community hubs with unguided commercial apps or hospital-only inpatient models.",
        hints: [
          "Think about *why* putting a free, confidential youth hub outside a psychiatric hospital encourages earlier visits.",
          "Recall how 'stepped care' matches mild distress to light support and escalates severe distress to specialists.",
        ],
      },
      {
        id: "3-context-health-wellbeing-m5-q13",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Compare",
        guideRef: "treatments-interventions",
        question:
          "In **HL Technology** evaluations of digital mental-health care, why does **guided internet-based CBT (iCBT)** generally outperform standalone **unguided self-help apps**?",
        options: [
          "Unguided apps block presynaptic serotonin reuptake too slowly to affect adolescent anxiety scores",
          "Periodic human clinician check-ins sustain motivation, accountability, and safe clinical oversight",
          "Guided iCBT requires zero internet connectivity and never collects personal mental-health data",
          "Standalone apps achieve 95% completion rates but are prohibited from using cognitive restructuring",
        ],
        answerIndex: 1,
        explanation:
          "**Guided iCBT** blends scalable digital modules with scheduled human therapist check-ins, providing accountability, tailored feedback, and safeguarding (**Responsibility**) that counteract the steep dropout rates and weak validation typical of unguided commercial apps. Students often oversimplify digital care as either 'all bad' or 'all equal' instead of separating guided from unguided formats.",
        hints: [
          "Focus on the exact difference indicated by the word *guided* versus *unguided*.",
          "Think about how human accountability affects dropout rates and clinical safety.",
        ],
      },
      {
        id: "3-context-health-wellbeing-m5-q14",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "treatments-interventions",
        question:
          "Globally, **over 75%** of people needing mental-health care in low- and middle-income countries receive none. How does **task-shifting** (demonstrated in Harare's Friendship Bench) address this treatment gap?",
        options: [
          "By requiring every primary clinic to import specialist psychiatrists before offering psychological support",
          "By reserving clinical diagnosis strictly for high-income urban hospitals with neuroimaging scanners",
          "By training supervised lay community workers to deliver structured, evidence-based psychological care locally",
          "By replacing structured therapy with passive public posters explaining monoamine neurochemistry",
        ],
        answerIndex: 2,
        explanation:
          "**Task-shifting** trains and supervises trusted lay community workers (such as Harare's 'grandmothers' in **Chibanda et al., 2016**) to deliver brief, structured problem-solving interventions where psychiatrists are scarce — dramatically improving scalable access and equitable **Responsibility**. A common error is assuming task-shifting means untrained, unstructured advice rather than manualized, supervised care.",
        hints: [
          "Look at the term 'task-shifting': clinical tasks are shifted *from* scarce specialists *to* whom?",
          "Connect this directly to how the Friendship Bench scaled in Zimbabwe despite a severe psychiatrist shortage.",
        ],
      },
      {
        id: "3-context-health-wellbeing-m5-q15",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "diagnosis-classification-bias",
        question:
          "Two patients receive the exact same DSM-5-TR diagnosis of Major Depressive Disorder, yet one recovers rapidly with behavioural activation while the other deteriorates until receiving trauma-focused care and an SSRI. Which measurement limitation does this heterogeneity expose?",
        options: [
          "Low inter-rater concordance between the intake nurse and the hospital billing office",
          "Excessive test–retest stability across two unrelated outpatient hospital appointments",
          "High cultural category fallacy caused strictly by non-English translation errors",
          "Limited predictive validity — a single broad category may poorly forecast individualized treatment response",
        ],
        answerIndex: 3,
        explanation:
          "**Predictive validity** assesses how accurately a diagnostic label forecasts prognosis and optimal treatment response. When patients sharing one categorical label respond oppositely to standard treatments, the category shows constrained **predictive validity** — motivating biopsychosocial formulation beyond a bare diagnostic code. Students often misidentify this as 'low inter-rater reliability', even though clinicians *agreed* on the label.",
        hints: [
          "Clinicians did not disagree on the diagnosis here — instead, the shared label failed to forecast *which treatment works*.",
          "Which validity subtype specifically evaluates forecasting prognosis and treatment response?",
        ],
      },
      {
        id: "3-context-health-wellbeing-m5-q16",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Apply",
        guideRef: "aetiology-mental-health",
        question:
          "Growing up with harsh perfectionistic criticism, Elena internalized the core belief *'I am only worthy if I never fail.'* She functions happily through early secondary school until losing a music scholarship triggers relentless automatic negative thoughts and depressive withdrawal. How does **Beck's (1967, 1976)** model explain this delayed onset?",
        options: [
          "Depressogenic schemas guarantee continuous clinical depression from early childhood regardless of stress",
          "Latent depressogenic schemas formed early remain dormant until a matching life stressor activates them",
          "Automatic negative thoughts precede schema formation only after hippocampal neurogenesis halts",
          "External–unstable attributions suppress early schemas until genetic serotonin synthesis declines",
        ],
        answerIndex: 1,
        explanation:
          "In **Beck's cognitive diathesis–stress model**, early adverse experiences build **latent depressogenic schemas** that may sit dormant during low-stress periods until a matching stressor (losing a scholarship) activates them, unleashing cognitive distortions and the negative triad. A frequent trap is assuming anyone holding a vulnerability schema must be continuously depressed from childhood.",
        hints: [
          "Notice that Elena functioned happily for years *until* a failure-related event matched her perfectionistic belief.",
          "What does it mean for a cognitive vulnerability schema to remain *latent* until triggered?",
        ],
      },
      {
        id: "3-context-health-wellbeing-m5-q17",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "aetiology-mental-health",
        question:
          "How does contemporary health psychology link sociocultural **minority stress**, chronic poverty, and housing insecurity directly to biological vulnerability for depression and physical illness?",
        options: [
          "Sociocultural stressors rewrite inherited DNA sequences across all monozygotic twin pairs within weeks",
          "Housing insecurity acts solely through acute sympathetic adrenaline bursts lasting under ninety seconds",
          "Chronic discrimination prevents individuals from experiencing subjective norms or attitudes under TPB",
          "Persistent structural adversity sustains elevated HPA-axis cortisol and cumulative allostatic load",
        ],
        answerIndex: 3,
        explanation:
          "Chronic poverty, housing insecurity, discrimination (**minority stress**), and social isolation maintain relentless activation of the slow **HPA axis**, driving cumulative **allostatic load** (sustained cortisol, immune suppression, and impaired hippocampal BDNF) — proving Sociocultural and Biological levels interact continuously rather than operating in silos. Students often wrongly confine chronic hardship to the fast 90-second SAM adrenaline response.",
        hints: [
          "Bridge the Sociocultural level (discrimination, poverty) to the *slow* biological stress system.",
          "Recall the exact term for cumulative physiological wear and tear from chronic HPA cortisol activation.",
        ],
      },
      {
        id: "3-context-health-wellbeing-m5-q18",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Apply",
        guideRef: "diagnosis-classification-bias",
        question:
          "A Cambodian refugee resettled in Melbourne experiences sudden dizziness, neck soreness, and dread that 'wind-like' pressure (*khyâl*) is rising toward her heart, triggering intense distress. How should a culturally competent psychologist apply DSM-5-TR guidance?",
        options: [
          "Dismiss the complaint as non-clinical because the patient did not use English panic-disorder terminology",
          "Record delusional psychosis immediately without exploring her migration history or cultural beliefs",
          "Recognize khyâl cap as a Cultural Concept of Distress and use the Cultural Formulation Interview",
          "Insist the client abandon cultural explanations before beginning standardized Western exposure sheets",
        ],
        answerIndex: 2,
        explanation:
          "DSM-5-TR explicitly describes ***khyâl cap*** (a Cambodian cultural concept of distress involving fear of rising 'wind' causing dizziness and bodily panic) alongside the **Cultural Formulation Interview (CFI)** so clinicians validate *emic* meaning rather than mislabelling cultural idioms as psychosis or dismissing them. A common trap is mistaking culturally unfamiliar bodily metaphors for psychotic delusions (**category fallacy**).",
        hints: [
          "Recall the three specific DSM-5-TR Cultural Concepts of Distress named in the guide (*ataque de nervios*, *khyâl cap*, *hikikomori*).",
          "Choose the response that respects an *emic* Perspective and uses DSM-5-TR's built-in cultural interview tool.",
        ],
      },
      {
        id: "3-context-health-wellbeing-m5-q19",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "treatments-interventions",
        question:
          "In **Cipriani et al.'s (2018)** network meta-analysis of 522 RCTs (*N* = 116,477), all 21 antidepressants outperformed placebo in acute adult MDD (odds ratios **1.37–2.13**), yet differed markedly in **tolerability**. How should this shape ethical prescribing (**Responsibility**)?",
        options: [
          "Clinicians must balance efficacy against side-effect dropout and individual acceptability, not efficacy alone",
          "Clinicians should always prescribe the single highest-odds-ratio drug regardless of withdrawal or insomnia",
          "Wide tolerability variation proves that every antidepressant falls below placebo in real-world clinics",
          "Small-to-moderate odds ratios prohibit combining pharmacotherapy with CBT in chronic severe depression",
        ],
        answerIndex: 0,
        explanation:
          "Because patients frequently discontinue medications that cause intolerable nausea, insomnia, or emotional blunting, **Cipriani et al. (2018)** evaluated both *efficacy* (odds ratios 1.37–2.13) and *acceptability/tolerability* — guiding shared clinical **Responsibility** rather than blindly picking the highest raw efficacy score. Students often miss tolerability and focus solely on efficacy odds ratios.",
        hints: [
          "What happens to real-world therapeutic **Change** if a potent drug has severe side effects that cause patients to stop taking it?",
          "Look for the balanced answer integrating both efficacy and tolerability/acceptability.",
        ],
      },
      {
        id: "3-context-health-wellbeing-m5-q20",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "aetiology-mental-health",
        question:
          "A large registry twin study of panic disorder reports **40%** concordance in monozygotic (MZ) twins and **15%** concordance in dizygotic (DZ) twins. What is the **MZ discordance rate**, and what causal inference follows?",
        options: [
          "25% MZ discordance; proving shared family diet explains all anxiety variance",
          "60% MZ discordance; showing heritable risk exists (MZ > DZ) yet non-genetic factors remain essential",
          "85% MZ discordance; proving panic disorder has zero polygenic or biological predisposition",
          "40% MZ discordance; proving monozygotic twins inherit entirely non-overlapping amygdala traits",
        ],
        answerIndex: 1,
        explanation:
          "MZ discordance = {{100 - 40 = 60}}%. Simultaneously, MZ concordance (40%) substantially exceeds DZ concordance (15%), supporting moderate genetic vulnerability — while 60% MZ discordance confirms biological **Causality** is probabilistic and interacts with stressors and cognitive appraisal. Answering 25% confuses the MZ–DZ *difference* ({{40 - 15}}) with MZ discordance, while 85% computes DZ discordance instead.",
        hints: [
          "Calculate MZ discordance using {{100 - \"MZ Concordance %\"}}.",
          "Be careful not to subtract DZ from MZ (that gives the 25-percentage-point MZ–DZ gap, not MZ discordance!).",
        ],
      },
    ],
  },

  // ===========================================================================
  // PAPER M6: Chronic Stress, Addiction & Public Health Promotion
  // answerIndex sequence: [0, 2, 1, 3, 2, 1, 0, 3, 1, 2, 0, 3, 1, 3, 0, 2, 1, 0, 3, 2] -> [5,5,5,5]
  // ===========================================================================
  {
    id: "3-context-health-wellbeing-m6",
    title: "MCQ Paper 6: Chronic Stress, Addiction & Public Health Promotion",
    level: "SL",
    questions: [
      {
        id: "3-context-health-wellbeing-m6-q01",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "stress-addiction-health-promotion",
        question:
          "Seconds after a cyclist swerves to avoid an oncoming bus, sympathetic impulses stimulate the **adrenal medulla** to release adrenaline and noradrenaline. Which cluster of immediate physiological changes supports survival?",
        options: [
          "Elevated heart rate and blood pressure, dilated bronchioles, blood diverted to muscles, glucose released",
          "Slowed heart rate, constricted airways, blood diverted to digestion, and hippocampal BDNF surges",
          "Anterior pituitary ACTH release, suppressed glucose mobilization, and increased deep-sleep melatonin",
          "Elevated oxytocin release, reduced blood pressure, and immediate suppression of skeletal muscle tone",
        ],
        answerIndex: 0,
        explanation:
          "The fast **SAM pathway** mobilizes rapid survival energy within seconds: **adrenaline** and **noradrenaline** raise heart rate and blood pressure, dilate bronchioles for oxygen uptake, divert blood to skeletal muscles, and release stored glucose. Students often confuse these sympathetic effects with **parasympathetic** rest-and-digest recovery (slowed heart rate, blood routed back to digestion) or the slower HPA ACTH cascade.",
        hints: [
          "Picture what your muscles, lungs, and heart need in the next five seconds to dodge a bus.",
          "Distinguish acute sympathetic SAM mobilization from parasympathetic rest-and-digest recovery.",
        ],
      },
      {
        id: "3-context-health-wellbeing-m6-q02",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "stress-addiction-health-promotion",
        question:
          "In **Kiecolt-Glaser et al.'s (1995)** study of **13** female Alzheimer's caregivers and **13** matched controls given standardized 3.5 mm skin punch biopsies, caregivers' wounds healed **24% more slowly** (48.7 vs 39.3 days). Which specific immune mechanism mediated this delay?",
        options: [
          "Elevated sympathetic adrenaline caused excessive blood clotting that sealed the biopsies within two days",
          "Chronic loneliness eliminated oxytocin receptors inside the adrenal medulla, blocking red blood cells",
          "Sustained HPA cortisol suppressed interleukin-1β (IL-1β) cytokine production needed for early repair",
          "Low baseline serotonin prevented caregivers' skin cells from dividing without daily SSRI capsules",
        ],
        answerIndex: 2,
        explanation:
          "Alongside slower visible healing (48.7 vs 39.3 days), **Kiecolt-Glaser et al. (1995)** measured reduced **interleukin-1β (IL-1β)** pro-inflammatory cytokine production — demonstrating how chronic HPA-axis **cortisol** suppresses essential early immune repair signals (**psychoneuroimmunology**). A common student trap is assuming immune suppression only lowers NK cells (their 1984 exam study) while forgetting cytokine suppression in the 1995 wound-healing study.",
        hints: [
          "Recall the specific pro-inflammatory immune messenger (cytokine) measured in Kiecolt-Glaser et al. (1995).",
          "Connect chronic caregiving stress to the slow HPA-axis hormone (cortisol), not fast SAM adrenaline.",
        ],
      },
      {
        id: "3-context-health-wellbeing-m6-q03",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "stress-addiction-health-promotion",
        question:
          "In **Kiecolt-Glaser et al. (1984)**, blood was drawn from the same **75** medical students one month before exams and again during final exams. What is one methodological **strength** and one remaining **Causality** limitation of this repeated-measures natural-stressor design?",
        options: [
          "Strength: random assignment of exam failure; Limitation: zero biological blood markers were measured",
          "Strength: controls individual baseline immunity differences; Limitation: exam-week sleep loss or caffeine may confound results",
          "Strength: eliminates all demand characteristics; Limitation: sample contained only three isolated volunteers",
          "Strength: proves loneliness causes exam failure directly; Limitation: blood tests lack concurrent validity",
        ],
        answerIndex: 1,
        explanation:
          "Testing the *same* 75 students at low-stress baseline and during final exams (**repeated-measures**) controls individual genetic differences in baseline NK-cell activity, strengthening internal **Measurement** — yet because exam stress occurs naturally, lifestyle shifts during exam week (sleep deprivation, poor diet, high caffeine) remain plausible mediating confounds. A frequent error is calling this a true lab experiment with random assignment.",
        hints: [
          "What advantage comes from comparing each student's exam blood sample against *their own* baseline sample a month earlier?",
          "What else changes during final-exam week besides psychological stress alone (e.g. sleep, meals, caffeine)?",
        ],
      },
      {
        id: "3-context-health-wellbeing-m6-q04",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "stress-addiction-health-promotion",
        question:
          "In a university psychoneuroimmunology study, mean natural killer (NK) cell activity falls from **50 units** during term break (baseline) to **36 units** during final examinations. What is the **percentage decrease** in NK cell activity?",
        options: ["14%", "20%", "39%", "28%"],
        answerIndex: 3,
        explanation:
          "Raw decrease = {{50 - 36 = 14}} units. Percentage decrease relative to baseline = {{(14 / 50) * 100 = 28}}%. Selecting 14% reports only the raw unit drop without converting to a percentage, while 39% mistakenly divides 14 by the stressed score (36) instead of the baseline (50).",
        hints: [
          "Subtract the exam-week score (36) from the baseline score (50).",
          "Divide the drop (14) by the *baseline* (50), then multiply by 100.",
        ],
      },
      {
        id: "3-context-health-wellbeing-m6-q05",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Apply",
        guideRef: "stress-addiction-health-promotion",
        question:
          "Overwhelmed by three overlapping coursework deadlines, Chloe breaks each task into daily milestones and negotiates a 48-hour laboratory draft extension with her teacher. Under **Lazarus & Folkman (1984)**, why is this coping strategy optimal here?",
        options: [
          "Maladaptive emotion-focused avoidance removes academic pressure without requiring any planning",
          "Primary harm/loss appraisal permanently suppresses sympathetic adrenaline before deadlines arrive",
          "Problem-focused coping directly modifies the stressor and is most adaptive when stressors are controllable",
          "Secondary appraisal forbids seeking external extensions when perceived resources appear temporarily low",
        ],
        answerIndex: 2,
        explanation:
          "Because coursework scheduling and requesting a teacher extension can alter the source of stress directly (**controllable stressor**), **problem-focused coping** is the most adaptive match under **Lazarus & Folkman's (1984)** Transactional Model. Students sometimes mislabel asking a teacher for an extension as 'emotion-focused coping', whereas emotion-focused coping targets *internal emotional distress* rather than changing the external workload.",
        hints: [
          "Ask whether Chloe is trying to soothe her feelings internally or directly reshape the external deadline workload.",
          "Match controllable stressors (revision plans, deadline negotiation) to the right Lazarus & Folkman coping category.",
        ],
      },
      {
        id: "3-context-health-wellbeing-m6-q06",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "stress-addiction-health-promotion",
        question:
          "Which pairing correctly distinguishes **adaptive emotion-focused coping** from **maladaptive emotion-focused coping** under Lazarus & Folkman's (1984) stress framework?",
        options: [
          "Adaptive: drafting a structured revision timetable; Maladaptive: asking a counsellor for study coaching",
          "Adaptive: mindfulness and cognitive reappraisal after grief; Maladaptive: binge drinking or denial to numb distress",
          "Adaptive: substance use to suppress acute panic; Maladaptive: seeking empathy from trusted close friends",
          "Adaptive: avoiding every difficult conversation forever; Maladaptive: practising slow breathing before exams",
        ],
        answerIndex: 1,
        explanation:
          "**Emotion-focused coping** is not inherently bad: strategies like **mindfulness, cognitive reappraisal, and seeking empathy** helpfully regulate uncontrollable grief or distress, whereas **avoidance, denial, or substance use** are maladaptive emotion-focused responses that compound long-term harm. A classic exam error is treating *all* emotion-focused coping as inferior to problem-focused coping, or misclassifying revision timetables (problem-focused) as emotion-focused.",
        hints: [
          "Remember that *both* halves of the answer must be **emotion-focused** (targeting feelings, not modifying an external timetable).",
          "Separate healthy emotional regulation (mindfulness, reappraisal) from harmful avoidance (substance misuse, denial).",
        ],
      },
      {
        id: "3-context-health-wellbeing-m6-q07",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "stress-addiction-health-promotion",
        question:
          "While **Taylor et al.'s (2000) tend-and-befriend** model powerfully corrected **androcentric bias** in stress physiology, what critical nuance should IB students apply when evaluating its **Perspective**?",
        options: [
          "Both females and males can engage fight-or-flight and affiliative coping depending on social context, avoiding rigid gender essentialism",
          "Taylor et al. proved that oxytocin completely disables the HPA cortisol axis in all adult female humans",
          "Tend-and-befriend applies exclusively to laboratory rodents and lacks any link to human social support",
          "Fight-or-flight never occurs in women because female adrenal medullas secrete oxytocin instead of adrenaline",
        ],
        answerIndex: 0,
        explanation:
          "Evaluating **Taylor et al. (2000)** rigorously means crediting its exposure of **androcentric sampling bias** and oxytocin-mediated affiliation while avoiding **essentialist gender stereotyping** — humans of all genders possess intact SAM/HPA fight-or-flight *and* affiliative caregiving capacities moderated by culture and context. Students frequently overstate Taylor et al. by claiming women do not experience fight-or-flight or cortisol responses.",
        hints: [
          "Credit Taylor et al. for correcting male-only sampling bias, while checking against overgeneralizing rigid binary sex stereotypes.",
          "Eliminate biologically false claims (such as oxytocin replacing adrenaline in the adrenal medulla).",
        ],
      },
      {
        id: "3-context-health-wellbeing-m6-q08",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Apply",
        guideRef: "stress-addiction-health-promotion",
        question:
          "Four months after quitting vaping, Devon walks past the corner café where he used to vape with friends and instantly feels an overwhelming physiological urge to inhale nicotine. Which cognitive-behavioural addiction mechanism explains this sudden craving?",
        options: [
          "Abstinence violation effect triggered after smoking a single cigarette at a social event",
          "Physical tolerance preventing mesolimbic receptors from firing in the nucleus accumbens",
          "Secondary appraisal lowering perceived severity of cardiovascular nicotine harm",
          "Classical cue reactivity — a conditioned environmental trigger eliciting involuntary craving",
        ],
        answerIndex: 3,
        explanation:
          "Repeated pairing of nicotine hits with a specific café turns the café into a conditioned stimulus (**classical cue reactivity**) that triggers rapid mesolimbic dopamine 'wanting' and craving even months after acute withdrawal ends. Students often confuse cue reactivity with the **abstinence violation effect**, which happens *after* a lapse (e.g. taking one puff and giving up completely) rather than before any slip occurs.",
        hints: [
          "Notice that Devon has *not* slipped or vaped — simply seeing an associated location sparked the sudden urge.",
          "Match 'environmental trigger paired with past drug use → automatic craving' to its exact addiction mechanism.",
        ],
      },
      {
        id: "3-context-health-wellbeing-m6-q09",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Apply",
        guideRef: "stress-addiction-health-promotion",
        question:
          "A heavy weekend drinker consistently tells himself, *'Just two drinks will melt my social anxiety and make me witty,'* yet repeatedly loses track and drinks eight glasses despite promising to stop at two. Which pair of cognitive addiction mechanisms is illustrated?",
        options: [
          "Problem-focused coping paired with heightened ventromedial prefrontal braking",
          "Biased positive outcome expectancies paired with impaired prefrontal inhibitory control",
          "High self-efficacy paired with elevated perceived susceptibility under the Health Belief Model",
          "External–unstable attributions paired with classical extinction of conditioned alcohol cues",
        ],
        answerIndex: 1,
        explanation:
          "Believing alcohol reliably delivers relaxation and social charm reflects **biased positive outcome expectancies**, while repeatedly failing to halt after two drinks reflects **impaired prefrontal inhibitory control** over sensitized mesolimbic impulses. A common mistake is labelling overconfident drinking beliefs as 'high self-efficacy' — in health psychology, self-efficacy means confidence in *refusing or regulating* unhealthy use.",
        hints: [
          "Identify both parts: first, the exaggerated belief about what alcohol will do for him; second, his inability to put on the brakes at two drinks.",
          "Recall which brain region provides top-down executive braking that becomes weakened in addiction.",
        ],
      },
      {
        id: "3-context-health-wellbeing-m6-q10",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Analyse",
        guideRef: "stress-addiction-health-promotion",
        question:
          "How does **Bandura's Social Cognitive Theory** combine with targeted commercial marketing to explain adolescent initiation of vaping or gambling?",
        options: [
          "Adolescents ignore peer behaviour completely unless they carry two short 5-HTTLPR alleles",
          "Commercial marketing works exclusively by activating slow HPA-axis interleukin-1β cytokines",
          "Observing valued peers or influencers rewarded for use fosters vicarious modelling and permissive norms",
          "Social Cognitive Theory predicts zero peer influence whenever front-of-pack warning text is printed",
        ],
        answerIndex: 2,
        explanation:
          "Under **Bandura's Social Cognitive Theory**, adolescents learn health-risk behaviours through **peer modelling** and vicarious reinforcement — amplified when commercial flavours, influencer promotions, and cultural norms portray vaping or betting as glamorous and low-risk (**Sociocultural** × **HL Motivation**). Students often overlook how commercial environments actively manufacture permissive peer norms before biological dependence even begins.",
        hints: [
          "Recall Bandura's core mechanism: learning by observing valued models receive social reward.",
          "Connect peer observation to commercial marketing and cultural drinking/vaping norms.",
        ],
      },
      {
        id: "3-context-health-wellbeing-m6-q11",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "stress-addiction-health-promotion",
        question:
          "In **Rosenstock's Health Belief Model (HBM)**, once a person recognizes a health threat, which cost–benefit balance directly determines the perceived **net value** of taking preventive action?",
        options: [
          "Perceived benefits minus perceived barriers (such as cost, stigma, inconvenience, or side-effect fears)",
          "Subjective peer norms minus absolute risk reduction calculated from randomized clinical trials",
          "Perceived severity minus physiological adrenaline secreted during an acute sympathetic alarm",
          "Behavioural intention minus mesolimbic dopamine tolerance measured after repeated cue exposure",
        ],
        answerIndex: 0,
        explanation:
          "In the **Health Belief Model**, perceived threat (susceptibility + severity) works alongside **Net Value = Perceived Benefits − Perceived Barriers** (practical costs, travel time, embarrassment, or side-effect anxiety), plus cues to action and self-efficacy. A common student trap is importing **subjective norms** or **behavioural intention** into HBM — those constructs belong to Ajzen's **Theory of Planned Behaviour (TPB)**.",
        hints: [
          "Recall the HBM mnemonic SS-BB-CS: the second pair weighs positives against practical obstacles.",
          "Keep HBM constructs strictly separate from TPB constructs (subjective norms and intention).",
        ],
      },
      {
        id: "3-context-health-wellbeing-m6-q12",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Compare",
        guideRef: "stress-addiction-health-promotion",
        question:
          "Why does **Ajzen's Theory of Planned Behaviour (TPB, 1991)** generally show stronger predictive power than the core **Health Belief Model (HBM)** for socially embedded youth health behaviours like exercise or refusing alcohol?",
        options: [
          "TPB ignores individual beliefs entirely and relies strictly on mandatory government sugar taxes",
          "TPB replaces self-report intentions with mandatory blood tests for cortisol and dopamine",
          "HBM applies exclusively to infectious diseases and never includes self-efficacy or cues to action",
          "TPB explicitly adds subjective social norms and perceived behavioural control shaping behavioural intention",
        ],
        answerIndex: 3,
        explanation:
          "While core HBM focuses heavily on individual threat and cost–benefit appraisals (omitting peer pressure), **TPB** explicitly integrates **subjective norms** (what valued peers/family approve of) and **perceived behavioural control (PBC)** alongside attitudes to predict **behavioural intention** — capturing social context far better. Students sometimes misremember HBM as excluding self-efficacy (later HBM *does* include self-efficacy, but still omits subjective norms).",
        hints: [
          "Ask what major *social* variable is central to teenager choices (exercise, drinking) that TPB includes and core HBM leaves out.",
          "Recall the three predictors feeding into Behavioural Intention in Ajzen's TPB chain.",
        ],
      },
      {
        id: "3-context-health-wellbeing-m6-q13",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "stress-addiction-health-promotion",
        question:
          "In **Ajzen's Theory of Planned Behaviour (TPB)**, why is **Perceived Behavioural Control (PBC)** drawn with both an indirect path through **Intention** AND a **direct arrow** to **Behaviour**?",
        options: [
          "Because PBC automatically erases negative attitudes whenever subjective norms are moderately positive",
          "Because when perceived control accurately reflects real-world constraints or skills, it directly enables or blocks action",
          "Because PBC represents physiological adrenaline surges that bypass prefrontal cortical deliberation entirely",
          "Because Ajzen concluded behavioural intentions never predict preventive health actions in adult populations",
        ],
        answerIndex: 1,
        explanation:
          "In **TPB**, high **PBC** strengthens motivation (**Intention**), *and* exerts a **direct effect** on **Behaviour** whenever perceived control mirrors actual external constraints (e.g. safe cycling lanes, affordable produce, clinic access) or skill capacity — even two equally motivated people diverge if one lacks actual control. A common trap is assuming TPB says intentions don't matter at all rather than recognizing PBC operates through both pathways.",
        hints: [
          "Think of two people with identical 10/10 intentions to cycle to school: one has a bike and safe path, the other does not.",
          "Connect perceived behavioural control to *actual structural constraints* that directly govern whether intention becomes behaviour.",
        ],
      },
      {
        id: "3-context-health-wellbeing-m6-q14",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "stress-addiction-health-promotion",
        question:
          "Why do graphic fear-only public-health posters (e.g. shocking images of diseased organs) frequently fail — or even backfire — when used without complementary support?",
        options: [
          "Shocking posters reduce perceived severity below zero by making illnesses appear harmless",
          "Graphic images permanently disable mesolimbic dopamine pathways, preventing positive attitude change",
          "Fear campaigns work reliably only when perceived barriers are doubled and clinic hours are cut",
          "High fear without self-efficacy, supportive norms, or low barriers often triggers defensive avoidance and denial",
        ],
        answerIndex: 3,
        explanation:
          "When health campaigns crank up **fear/threat** without strengthening **self-efficacy** (*'How can I realistically quit?'*), supportive **subjective norms**, or low **perceived barriers**, recipients frequently manage the uncomfortable anxiety through **defensive avoidance** (looking away, minimizing personal susceptibility) rather than behavioural **Change**. Students often assume stronger fear always equals stronger motivation.",
        hints: [
          "Think about what people do emotionally when frightened about a bad habit they feel powerless to quit.",
          "Recall the exact misconception in the guide about fear-based health posters alone.",
        ],
      },
      {
        id: "3-context-health-wellbeing-m6-q15",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "stress-addiction-health-promotion",
        question:
          "Although upstream **excise taxes** on tobacco and sugary drinks reliably reduce population consumption, which ethical **Responsibility** critique must policymakers address to protect health equity?",
        options: [
          "Flat excise taxes can be financially regressive for low-income households unless revenue funds free cessation and affordable healthy options",
          "Excise taxes raise sugary-drink sales among affluent families while decreasing perceived susceptibility among teenagers",
          "Structural taxation violates double-blind clinical trial rules because consumers know the price on the shelf",
          "Excise taxes eliminate the need for front-of-pack nutrition labelling or youth norm-correction workshops",
        ],
        answerIndex: 0,
        explanation:
          "Balanced **Responsibility** evaluation critiques *both* sides: while excise taxes curb population intake and counter commercial exploitation, flat taxes take a larger share of low-income budgets (**regressive financial burden**) unless governments reinvest tax revenue into free smoking-cessation clinics, subsidies for healthy food, and supportive environments — alongside libertarian debates over **paternalism**. A common essay weakness is praising structural policies uncritically with zero counter-arguments.",
        hints: [
          "Ask who bears a heavier proportional financial hit from a flat $3 cigarette tax: a billionaire or a low-wage dependent smoker?",
          "Look for the nuanced critique pairing regressive tax burden with equitable revenue reinvestment.",
        ],
      },
      {
        id: "3-context-health-wellbeing-m6-q16",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "stress-addiction-health-promotion",
        question:
          "How does Singapore's mandatory **Nutri-Grade** programme (A–D colour-coded sugar labels plus advertising bans on Grade D beverages) combine cognitive **nudges** with **upstream structural** change?",
        options: [
          "It requires shoppers to complete an HBM questionnaire before purchasing bottled drinks at supermarkets",
          "It bans all sweetened beverages outright while eliminating every form of consumer choice at checkout",
          "Colour labels act as salient front-of-pack cues to action while ad bans push companies to reformulate recipes lower in sugar",
          "It focuses solely on teaching consumers biology formulas for calculating salivary cortisol after meals",
        ],
        answerIndex: 2,
        explanation:
          "Singapore's **Nutri-Grade** leverages two levels simultaneously: salient colour-coded A–D badges serve as low-effort choice-architecture **nudges / cues to action** at the point of purchase, while Grade D advertising bans exert **upstream structural pressure** prompting beverage manufacturers to reformulate products with less sugar — reaching the entire population equitably. A common misconception is mistaking Nutri-Grade for a total prohibition ban.",
        hints: [
          "Identify both targets of Nutri-Grade: what guides the *consumer* at the shelf, and what pressures *beverage companies* upstream?",
          "Notice that Grade D drinks are still sold, so eliminate any claim of an outright ban.",
        ],
      },
      {
        id: "3-context-health-wellbeing-m6-q17",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "stress-addiction-health-promotion",
        question:
          "In a longitudinal HPA-axis biomarker study, university students' mean morning salivary **cortisol** rises from **16 nmol/L** during mid-year holiday baseline to **22 nmol/L** during chronic final-year examination strain. What is the **relative percentage increase** in cortisol?",
        options: ["6.0%", "37.5%", "27.3%", "72.7%"],
        answerIndex: 1,
        explanation:
          "Cortisol rise = {{22 - 16 = 6}} nmol/L. Relative percentage increase over holiday baseline = {{(6 / 16) * 100 = 37.5}}%. Dividing 6 by the stressed reading (22) yields the classic denominator trap of 27.3%, while 6.0% reports raw nmol/L change without scaling to baseline.",
        hints: [
          "Find the raw cortisol rise: stressed reading minus holiday baseline ({{22 - 16}}).",
          "Always divide the change by the **baseline value (16)**, never by the stressed value (22).",
        ],
      },
      {
        id: "3-context-health-wellbeing-m6-q18",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Apply",
        guideRef: "treatments-interventions",
        question:
          "In **relapse-prevention CBT** for smoking or gambling addiction, how does a therapist specifically neutralize the **abstinence violation effect** after a client experiences a single slip?",
        options: [
          "By reframing the single slip as a temporary, specific learning cue rather than proof of permanent personal failure",
          "By encouraging dichotomous all-or-nothing rules so any minor slip automatically restarts total abstinence from zero",
          "By prescribing short-term sympathetic adrenaline injections to erase conditioned café triggers immediately",
          "By instructing the client to rely solely on unguided smartphone streak counters without human support",
        ],
        answerIndex: 0,
        explanation:
          "Because the **abstinence violation effect** turns one lapse into full relapse through internal, stable, all-or-nothing self-blame (*'I've ruined everything'*), relapse-prevention CBT trains clients to reframe a slip as an **external/temporary learning signal** (e.g. identifying a high-risk trigger and updating coping plans), protecting **self-efficacy** and enduring **Change**. Students sometimes wrongly think stricter all-or-nothing perfectionism prevents relapse, when it actually fuels the abstinence violation effect.",
        hints: [
          "Recall what distorted thinking turns *one slip* into *giving up completely* (internal–stable–all-or-nothing blame).",
          "Choose the cognitive reframe that protects self-efficacy and treats a lapse as useful feedback.",
        ],
      },
      {
        id: "3-context-health-wellbeing-m6-q19",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "aetiology-mental-health",
        question:
          "Which sequence best illustrates **bidirectional biopsychosocial causality** linking chronic socioeconomic stress, physical physiology, and clinical depression?",
        options: [
          "A single recessive gene causes housing eviction directly, which then eliminates all cognitive appraisal",
          "Brief 60-second fight-or-flight adrenaline causes permanent memory loss without affecting mood or support",
          "Positive subjective norms instantly reset hippocampal cortisol receptors without altering social deprivation",
          "Chronic financial stress elevates HPA cortisol and lowers BDNF, biasing threat schemas that worsen social withdrawal",
        ],
        answerIndex: 3,
        explanation:
          "In FA2027 Context 1, **Causality** is probabilistic and **bidirectional** across levels: sociocultural deprivation elevates chronic HPA **cortisol** and reduces **BDNF**, which primes negative cognitive threat biases and hopelessness, prompting withdrawal that deepens isolation and sustains physiological stress. Students often fall into reductionist traps that chain events in one rigid direction from a single gene or brief acute adrenaline.",
        hints: [
          "Look for the option that seamlessly weaves **Sociocultural → Biological → Cognitive → Sociocultural** feedback.",
          "Eliminate single-gene determinism and brief 60-second SAM adrenaline claims.",
        ],
      },
      {
        id: "3-context-health-wellbeing-m6-q20",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Evaluate",
        guideRef: "diagnosis-classification-bias",
        question:
          "To achieve **both High Reliability and High Validity** when assessing culturally diverse adolescents for depression or anxiety, which clinical assessment protocol is best supported by Context 1 evidence?",
        options: [
          "Relying strictly on unstructured intuition so clinicians never consult standardized diagnostic criteria",
          "Applying a rigid Western checklist word-for-word without exploring somatic idioms or social context",
          "Combining structured DSM-5-TR/ICD-11 diagnostic interviews with the Cultural Formulation Interview (CFI)",
          "Replacing all clinical assessment with single-gene 5-HTTLPR saliva screens and baseline serotonin blood tests",
        ],
        answerIndex: 2,
        explanation:
          "Standardized **structured interviews** anchored in explicit DSM-5-TR/ICD-11 criteria boost **inter-rater reliability**, while pairing them with the **Cultural Formulation Interview (CFI)** captures *emic* cultural idioms of distress and social context to safeguard **diagnostic validity** — reaching the target 'High Reliability, High Validity' quadrant. Note the traps: unstructured intuition yields low reliability, rigid Western checklists give 'High Reliability, Low Validity' (**category fallacy**), and no valid 5-HTTLPR or serotonin blood test exists for MDD.",
        hints: [
          "Identify which element raises *reliability* (explicit structured criteria) and which element safeguards cross-cultural *validity* (emic cultural formulation).",
          "Eliminate biological biomarkers that Border (2019) and Moncrieff (2022) explicitly debunked for clinical diagnosis.",
        ],
      },
    ],
  },
];

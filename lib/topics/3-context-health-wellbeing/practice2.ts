import type { Paper } from "../../types.ts";

export const morePapers: Paper[] = [
  // ===========================================================================
  // WRITTEN PAPER 3: Diagnosis, Measurement & Biopsychosocial Aetiology (10 Qs)
  // ===========================================================================
  {
    id: "3-context-health-wellbeing-p3",
    title: "Written Paper 3: Diagnosis, Measurement & Biopsychosocial Aetiology",
    level: "SL",
    questions: [
      {
        id: "3-context-health-wellbeing-p3-q01",
        kind: "written",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "diagnosis-classification-bias",
        marks: 2,
        question:
          "Distinguish between **test–retest reliability** and **concurrent validity** in psychiatric assessment, providing one concrete clinical example for each.",
        modelAnswer:
          "Test-retest reliability assesses whether a diagnostic tool yields consistent outcomes across two separate occasions when a patient's underlying clinical status has remained stable — for example, assigning the same anxiety rating on Monday and two weeks later before any therapy starts. Concurrent validity assesses whether two different assessment tools administered around the same time agree with one another — for example, a structured DSM-5-TR clinical interview aligning closely with an individual's Beck Depression Inventory score.",
        markScheme: [
          {
            point:
              "Defines test–retest reliability (consistency across two time points when the condition has not genuinely changed) with a relevant example.",
            keywords: ["two separate occasions", "stable", "two weeks later", "consistent outcomes"],
          },
          {
            point:
              "Defines concurrent validity (agreement between two different assessment instruments at the same time) with a relevant example (e.g. DSM-5-TR interview vs BDI).",
            keywords: ["two different assessment", "beck depression inventory", "agree with one another", "aligning"],
          },
        ],
        commonError:
          "Students frequently confuse test–retest reliability with inter-rater reliability (two clinicians) or misinterpret genuine clinical recovery after therapy as evidence of poor test–retest reliability.",
        hints: [
          "Focus on what is repeated in test–retest (the *same tool* across *time*) versus what is compared in concurrent validity (*two different tools* at the *same time*).",
          "Include the vital caveat for test–retest: the patient's underlying condition must not have genuinely changed between assessments.",
        ],
      },
      {
        id: "3-context-health-wellbeing-p3-q02",
        kind: "written",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Outline",
        guideRef: "diagnosis-classification-bias",
        marks: 3,
        question:
          "Outline **Engel's (1977) Biopsychosocial Model** and explain why it provides a stronger clinical **Perspective** on health and well-being than the traditional biomedical model.",
        modelAnswer:
          "Engel's framework proposes that mental and physical health emerge from dynamic interactions among biological predispositions (genetics, neurochemistry, stress hormones), cognitive processes (appraisals, schemas, coping), and sociocultural environments (relationships, poverty, cultural norms). By contrast, the narrow biomedical paradigm treats distress primarily as isolated brain pathology to classify and medicate. Integrating all three domains prevents biological reductionism and reveals both vulnerability and resilience pathways across diverse populations.",
        markScheme: [
          {
            point:
              "Accurately identifies all three interacting domains of Engel's model (biological, cognitive/psychological, and sociocultural).",
            keywords: ["dynamic interactions", "neurochemistry", "schemas", "sociocultural environments"],
          },
          {
            point:
              "Contrasts this with the traditional biomedical model's narrow focus on brain pathology and medication.",
            keywords: ["isolated brain pathology", "medicate", "narrow biomedical"],
          },
          {
            point:
              "Explains the Perspective advantage: avoids reductionism and captures how resilience and vulnerability arise across levels.",
            keywords: ["reductionism", "resilience", "vulnerability"],
          },
        ],
        commonError:
          "Listing biological, cognitive, and sociocultural factors as three disconnected silos without explaining their dynamic interaction or contrasting Engel directly against biomedical reductionism.",
        hints: [
          "Name all three interacting domains and give a concrete example inside each.",
          "Contrast Engel's broad Perspective directly with the traditional biomedical assumption that distress is purely brain pathology.",
        ],
      },
      {
        id: "3-context-health-wellbeing-p3-q03",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "diagnosis-classification-bias",
        marks: 4,
        question:
          "In the DSM-5 field trials, Major Depressive Disorder recorded **κ = 0.28** whereas PTSD reached **κ = 0.67**. Explain what **Cohen's kappa (κ)** captures beyond raw percentage concordance, and explain **two** clinical reasons why depression achieved markedly lower diagnostic reliability.",
        modelAnswer:
          "Unlike raw percentage concordance, Cohen's kappa statistically corrects for agreement expected purely by chance, establishing a stricter Measurement benchmark where scores of 0.60 or above reflect substantial clinical consistency — meaning PTSD passed while MDD fell disappointingly short. First, heavy symptom overlap blurs diagnostic boundaries because insomnia, fatigue, irritability, and poor concentration appear across both depression and generalized anxiety, prompting clinicians to apply different primary labels. Second, high comorbidity (over half of depressed individuals also meet anxiety criteria) combined with the absence of objective biological biomarkers forces clinicians to rely on subjective self-report interpretation.",
        markScheme: [
          {
            point:
              "Explains that Cohen's kappa corrects observed agreement for chance agreement (unlike raw percentage concordance).",
            keywords: ["corrects for agreement", "purely by chance", "chance"],
          },
          {
            point:
              "Interprets the field-trial values against the κ ≥ 0.60 substantial reliability threshold (PTSD substantial vs MDD poor).",
            keywords: ["0.60", "substantial", "short"],
          },
          {
            point:
              "Reason 1: Symptom overlap across categories (shared insomnia, fatigue, irritability, poor concentration between MDD and GAD).",
            keywords: ["symptom overlap", "insomnia", "fatigue", "boundaries"],
          },
          {
            point:
              "Reason 2: High comorbidity (>50% MDD with anxiety) and/or lack of objective biomarkers forcing subjective clinical interpretation.",
            keywords: ["comorbidity", "biomarkers", "subjective", "over half"],
          },
        ],
        markbands: [
          {
            band: "0",
            marks: [0, 0],
            descriptor: "Response does not reach a standard described below.",
          },
          {
            band: "1–2",
            marks: [1, 2],
            descriptor:
              "Identifies that 0.28 is lower than 0.67 or names one clinical factor superficially without explaining chance correction.",
            indicators: ["Omits how kappa adjusts for chance agreement or gives vague explanations for MDD disagreement."],
          },
          {
            band: "3–4",
            marks: [3, 4],
            descriptor:
              "Accurately defines chance-corrected kappa against the 0.60 benchmark and clearly explains two distinct clinical threats lowering MDD reliability.",
            indicators: [
              "Explicitly links shared criteria (insomnia, fatigue, concentration) to symptom overlap.",
              "Integrates comorbidity or lack of biomarkers clearly.",
            ],
          },
        ],
        commonError:
          "Stating simply that 'MDD is harder to spot' without explaining chance correction in Cohen's kappa or naming specific overlapping criteria shared with GAD.",
        hints: [
          "Explain *why* statisticians prefer Cohen's kappa over simple percentage agreement (what does {{P_e}} subtract out?).",
          "Benchmark 0.28 and 0.67 against the 0.60 standard, then cite two specific diagnostic threats from Section 1 (symptom overlap, comorbidity, lack of biomarkers).",
        ],
      },
      {
        id: "3-context-health-wellbeing-p3-q04",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "diagnosis-classification-bias",
        marks: 4,
        question:
          "Six months after receiving an official diagnosis of Generalized Anxiety Disorder, 24-year-old Clara gains funded CBT sessions through her insurer — yet stops applying for promotions because she thinks *'people with psychiatric labels cannot handle leadership,'* and her GP dismisses her persistent abdominal pain as *'just anxiety'* without ordering tests. Analyse the dual consequences of psychiatric labelling in Clara's case with reference to **Bias** and **Responsibility**.",
        modelAnswer:
          "Clara's case illustrates the central ethical tension of psychiatric classification. Positively, formal DSM-5-TR or ICD-11 diagnosis fulfills practical Responsibility by standardizing clinical communication and unlocking funded access to evidence-based psychotherapy. However, two documented labelling harms undermine her well-being: first, internalizing stereotypes about psychiatric patients produces self-stigma, eroding her self-efficacy and career ambition. Second, her GP's dismissal of genuine abdominal pain commits diagnostic overshadowing — a sticky confirmation bias echoing Rosenhan's (1973) warning that psychiatric labels distort clinical perception — creating serious medical risk and breaching ethical duty of care.",
        markScheme: [
          {
            point:
              "Identifies the positive clinical utility of diagnosis in the vignette (standardizing communication and unlocking funded access to CBT).",
            keywords: ["funded access", "communication", "unlocking", "psychotherapy"],
          },
          {
            point:
              "Identifies self-stigma accurately and links it to Clara withdrawing from promotions / lowered self-efficacy.",
            keywords: ["self-stigma", "internalizing", "self-efficacy", "stereotypes"],
          },
          {
            point:
              "Identifies diagnostic overshadowing accurately (GP misattributing real abdominal symptoms to GAD without medical testing).",
            keywords: ["diagnostic overshadowing", "dismissal", "medical risk", "distort"],
          },
          {
            point:
              "Connects cleanly to Bias (sticky label / confirmation bias echoing Rosenhan, 1973) and ethical Responsibility (duty of care to investigate physical complaints thoroughly).",
            keywords: ["confirmation bias", "rosenhan", "duty of care", "sticky"],
          },
        ],
        markbands: [
          {
            band: "0",
            marks: [0, 0],
            descriptor: "Response does not reach a standard described below.",
          },
          {
            band: "1–2",
            marks: [1, 2],
            descriptor:
              "Mentions stigma or medical error loosely without naming self-stigma, diagnostic overshadowing, or balancing diagnosis benefits.",
            indicators: ["Focuses only on negative stigma while ignoring funded treatment access."],
          },
          {
            band: "3–4",
            marks: [3, 4],
            descriptor:
              "Balances funded access utility against precisely mapped self-stigma and diagnostic overshadowing, integrating confirmation Bias (Rosenhan) and ethical Responsibility.",
            indicators: [
              "Explicitly distinguishes internalized self-stigma from clinician diagnostic overshadowing.",
              "Links GP negligence directly to ethical duty of care.",
            ],
          },
        ],
        commonError:
          "Writing a one-sided critique that ignores the real benefit in the vignette (funded CBT access) or confusing internalized self-stigma with clinician-driven diagnostic overshadowing.",
        hints: [
          "Notice the prompt asks for *dual* consequences — include the concrete benefit of diagnosis (funded CBT access) alongside two distinct harms.",
          "Separate *internal* label harm (self-stigma lowering Clara's career confidence) from *external* clinician Bias (diagnostic overshadowing of her abdominal pain).",
        ],
      },
      {
        id: "3-context-health-wellbeing-p3-q05",
        kind: "written",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Discuss",
        guideRef: "diagnosis-classification-bias",
        marks: 6,
        question:
          "**HL Culture Bridge:** Discuss how **Cultural Concepts of Distress** (such as *ataque de nervios*, *khyâl cap*, or *hikikomori*) challenge *etic* diagnostic manuals and how integrating an *emic* **Perspective** strengthens diagnostic validity and ethical **Responsibility**.",
        modelAnswer:
          "Western classification manuals historically assumed an etic template — treating Euro-American affective symptom checklists as universally valid. Kleinman (1977) warned this imposes category fallacy whenever clinicians project Western labels onto societies whose lived idioms differ, as illustrated in his 1982 study where 87% of Chinese outpatients locally diagnosed with shenjing shuairuo met DSM depression criteria despite presenting predominantly physical fatigue and headaches. DSM-5-TR Cultural Concepts of Distress — including ataque de nervios in Latin American communities, khyâl cap among Cambodian refugees, and hikikomori prolonged social withdrawal documented in Japan and globally — show that distress is shaped deeply by local bodily metaphors and social roles. Adopting an emic insider Perspective via the DSM-5-TR Cultural Formulation Interview improves construct and predictive validity by uncovering culturally meaningful causes and preferred family supports, upholding ethical Responsibility by preventing stigmatizing misdiagnosis (such as mistaking khyâl cap for psychosis). However, balanced evaluation notes that completely abandoning standardized etic frameworks would hinder global public-health epidemiology (ICD-11) and cross-national treatment comparisons; therefore combining structured criteria with emic cultural formulation offers the strongest clinical synthesis.",
        markScheme: [
          {
            point:
              "Explains etic universalism and Kleinman's (1977) category fallacy accurately.",
            keywords: ["category fallacy", "universally valid", "project", "kleinman"],
          },
          {
            point:
              "Integrates empirical evidence (e.g. Kleinman 1982 shenjing shuairuo 87% somatic presentation, or Ryder et al. 2008).",
            keywords: ["shenjing shuairuo", "87%", "physical fatigue", "somatic"],
          },
          {
            point:
              "Accurately contextualizes at least two Cultural Concepts of Distress (ataque de nervios, khyâl cap, hikikomori).",
            keywords: ["latin american", "cambodian", "social withdrawal", "metaphors"],
          },
          {
            point:
              "Explains how an emic Perspective via the DSM-5-TR Cultural Formulation Interview raises construct/predictive validity.",
            keywords: ["cultural formulation interview", "construct", "predictive validity", "insider"],
          },
          {
            point:
              "Connects to ethical Responsibility: prevents stigmatizing misdiagnosis and aligns care with culturally safe supports.",
            keywords: ["stigmatizing", "misdiagnosis", "psychosis", "preferred family"],
          },
          {
            point:
              "Provides balanced 'Discuss' counter-perspective: retaining standardized frameworks (ICD-11) aids global epidemiology and communication, recommending etic + emic integration.",
            keywords: ["epidemiology", "icd-11", "balanced", "synthesis"],
          },
        ],
        markbands: [
          {
            band: "0",
            marks: [0, 0],
            descriptor: "Response does not reach a standard described below.",
          },
          {
            band: "1–2",
            marks: [1, 2],
            descriptor:
              "Mentions that culture affects mental health generally without accurately explaining category fallacy, specific idioms, or emic/etic tensions.",
            indicators: ["Lists idiom names without explaining their cultural context or clinical implications."],
          },
          {
            band: "3–4",
            marks: [3, 4],
            descriptor:
              "Clearly explains category fallacy and specific Cultural Concepts of Distress with empirical backing (Kleinman/Ryder), linking emic formulation to validity and Responsibility.",
            indicators: ["May remain one-sided by rejecting standardized manuals entirely without weighing global utility."],
          },
          {
            band: "5–6",
            marks: [5, 6],
            descriptor:
              "Rich, balanced discussion weaving Kleinman's category fallacy, accurately contextualized DSM-5-TR idioms, CFI-driven validity and Responsibility gains, and the pragmatic value of combining etic standards with emic formulation.",
            indicators: [
              "Explicitly balances emic cultural safety against etic epidemiological/communication utility.",
              "Integrates Cultural Formulation Interview and Kleinman (1982) seamlessly.",
            ],
          },
        ],
        commonError:
          "Treating 'Discuss' as a one-sided attack on DSM-5-TR/ICD-11 rather than weighing both the danger of etic category fallacy and the practical public-health utility of shared international standards.",
        hints: [
          "Anchor your argument in Kleinman's (1977/1982) **category fallacy** and explain at least two specific cultural idioms accurately.",
          "Show how the **Cultural Formulation Interview (CFI)** protects both **Measurement** validity and ethical **Responsibility**.",
          "Because the command term is **Discuss**, end by balancing *emic* sensitivity with why *etic* global standards (like ICD-11 reporting) still hold practical value.",
        ],
      },
      {
        id: "3-context-health-wellbeing-p3-q06",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "aetiology-mental-health",
        marks: 3,
        question:
          "Explain the neurobiological mechanisms contributing to heightened physiological alarm in **anxiety disorders**, referring specifically to the **amygdala**, **ventromedial prefrontal cortex (vmPFC)**, and **GABA**.",
        modelAnswer:
          "In anxiety disorders such as GAD, panic disorder, and specific phobias, the amygdala shows hyper-reactive threat detection, firing false or exaggerated alarm signals in response to ambiguous cues. Simultaneously, weaker top-down inhibitory regulation from the ventromedial prefrontal cortex fails to dampen amygdala excitation once danger proves absent. At the synaptic level, altered signalling of GABA — the brain's chief inhibitory neurotransmitter — reduces neural calming across limbic fear circuits, sustaining chronic physiological arousal.",
        markScheme: [
          {
            point:
              "Explains amygdala overactivity / hyper-reactive threat detection triggering exaggerated alarm responses.",
            keywords: ["hyper-reactive", "threat detection", "alarm signals", "exaggerated"],
          },
          {
            point:
              "Explains reduced top-down inhibitory control from the ventromedial prefrontal cortex failing to calm amygdala excitation.",
            keywords: ["top-down", "inhibitory regulation", "dampen", "weaker"],
          },
          {
            point:
              "Explains altered GABA (chief inhibitory neurotransmitter) signalling reducing neural calming across fear circuits.",
            keywords: ["inhibitory neurotransmitter", "calming", "synaptic", "limbic"],
          },
        ],
        commonError:
          "Reversing the role of the vmPFC or GABA — mistakenly claiming heightened prefrontal inhibition or excess GABA causes anxiety, rather than reduced inhibition failing to brake amygdala alarm.",
        hints: [
          "Picture the amygdala as the brain's threat *accelerator* and the vmPFC + GABA as the *braking system*.",
          "State explicitly what happens at each of the three biological levels when anxiety persists.",
        ],
      },
      {
        id: "3-context-health-wellbeing-p3-q07",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "aetiology-mental-health",
        marks: 4,
        question:
          "Evaluate the use of **twin studies** (such as **Kendler et al., 2006**) for investigating genetic **Causality** in Major Depressive Disorder, addressing **one** methodological strength and **two** limitations.",
        modelAnswer:
          "Large population twin registries such as Kendler et al. (2006), examining 42,161 Swedish twins, provide a major strength: comparing genetically identical monozygotic pairs against fraternal dizygotic pairs sharing roughly half their segregating genes offers high statistical power and quantifies moderate heritability (~38%; 42% in females and 29% in males) while demonstrating non-determinism through substantial MZ discordance. However, a key limitation is potential violation of the equal environments assumption: if parents and peers treat identical twins more similarly than fraternal twins, shared environmental influence gets misattributed to genes, inflating heritability estimates. Second, twin concordance remains correlational and cannot pinpoint specific biological mechanisms or polygenic pathways, nor generalize automatically across non-Swedish cultural contexts.",
        markScheme: [
          {
            point:
              "Accurately cites Kendler et al. (2006) findings (42,161 Swedish twins, ~38% heritability / 42% female vs 29% male) and MZ vs DZ comparison logic.",
            keywords: ["42,161", "38%", "monozygotic", "dizygotic"],
          },
          {
            point:
              "Identifies a clear strength (large statistical power / natural quasi-genetic control / demonstrates non-deterministic probabilistic causality via MZ discordance).",
            keywords: ["statistical power", "discordance", "non-determinism", "moderate heritability"],
          },
          {
            point:
              "Limitation 1: Explains violation of the equal environments assumption (MZ pairs treated more similarly than DZ pairs → inflated heritability).",
            keywords: ["equal environments assumption", "more similarly", "inflating"],
          },
          {
            point:
              "Limitation 2: Correlational design cannot identify specific polygenic/biological mechanisms, or limited cross-cultural generalizability from a Swedish registry.",
            keywords: ["correlational", "polygenic", "mechanisms", "generalize"],
          },
        ],
        markbands: [
          {
            band: "0",
            marks: [0, 0],
            descriptor: "Response does not reach a standard described below.",
          },
          {
            band: "1–2",
            marks: [1, 2],
            descriptor:
              "States basic twin logic ('MZ share 100% genes') without accurately citing Kendler et al. or explaining specific methodological limitations.",
            indicators: ["Omits the equal environments assumption and treats twin heritability as fixed proof."],
          },
          {
            band: "3–4",
            marks: [3, 4],
            descriptor:
              "Integrates Kendler et al.'s specific data with one sharp methodological strength and two well-explained limitations (including EEA inflation).",
            indicators: [
              "Clearly explains *why* violating the equal environments assumption inflates heritability.",
              "Links twin findings cleanly to probabilistic Causality.",
            ],
          },
        ],
        commonError:
          "Stating 'twins share the same environment so genetics cannot be separated' without explaining the exact MZ-versus-DZ logic or how violating the equal environments assumption specifically inflates heritability.",
        hints: [
          "Explain *why* comparing MZ (~100% genes) against DZ (~50% genes) reared together isolates heritable risk — and cite Kendler et al.'s (~38%, N = 42,161) data.",
          "For your two limitations, unpack the **equal environments assumption (EEA)** and the fact that twin registries cannot identify specific polygenic mechanisms or guarantee global transferability.",
        ],
      },
      {
        id: "3-context-health-wellbeing-p3-q08",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Apply",
        guideRef: "aetiology-mental-health",
        marks: 4,
        question:
          "After receiving one constructive note on a strong draft essay, 17-year-old Daniel thinks, *'I missed one citation detail, so my entire essay is worthless and I will always be terrible at academic writing.'* Apply **Beck's cognitive model** and **Abramson et al.'s (1978) attributional model** to analyse Daniel's thinking.",
        modelAnswer:
          "Under Beck's model, Daniel exhibits selective abstraction by isolating a single minor critique while filtering out the essay's overall strength, alongside dichotomous all-or-nothing thinking that brands the whole piece 'worthless'. This feeds into Beck's negative cognitive triad, specifically generating a bleak view of the self and a hopeless forecast of the future ('always be terrible'). Under Abramson et al.'s (1978) reformulated learned-helplessness framework, Daniel makes an internal attribution (blaming personal inadequacy), a stable attribution ('always', expecting permanence across time), and a global attribution (generalizing one missed citation to all academic writing), which heightens hopelessness vulnerability.",
        markScheme: [
          {
            point:
              "Identifies a specific Beck cognitive distortion (selective abstraction and/or dichotomous all-or-nothing thinking / overgeneralization) linked directly to Daniel's quote.",
            keywords: ["selective abstraction", "all-or-nothing", "dichotomous", "filtering"],
          },
          {
            point:
              "Connects Daniel's statement to Beck's negative cognitive triad (negative view of self and/or future).",
            keywords: ["negative cognitive triad", "hopeless forecast", "view of the self"],
          },
          {
            point:
              "Maps internal and stable attributions from Abramson et al. (1978) directly onto Daniel's phrasing ('I missed', 'always').",
            keywords: ["internal attribution", "stable attribution", "permanence", "personal inadequacy"],
          },
          {
            point:
              "Maps global attribution (stretching one citation mistake across all academic writing) and links this triad to learned helplessness / hopelessness.",
            keywords: ["global attribution", "learned-helplessness", "helplessness", "hopelessness"],
          },
        ],
        markbands: [
          {
            band: "0",
            marks: [0, 0],
            descriptor: "Response does not reach a standard described below.",
          },
          {
            band: "1–2",
            marks: [1, 2],
            descriptor:
              "Names Beck or attributions generally with weak mapping onto Daniel's specific phrasing.",
            indicators: ["Confuses stable (permanence across time) with global (scope across domains)."],
          },
          {
            band: "3–4",
            marks: [3, 4],
            descriptor:
              "Precisely maps specific Beck distortions, triad elements, and all three Abramson attributional dimensions onto Daniel's quotes.",
            indicators: [
              "Distinguishes selective abstraction / dichotomous thinking cleanly.",
              "Links internal, stable, and global directly to quoted evidence.",
            ],
          },
        ],
        commonError:
          "Mixing up 'stable' (lasting forever across time: *'always'*) with 'global' (spreading across domains: one citation → *all academic writing*), or failing to quote specific phrases from the vignette.",
        hints: [
          "Spot two distinct Beck distortions in Daniel's reaction: focusing only on one small flaw in a strong draft, and jumping straight to 'worthless'.",
          "Break Abramson's three dimensions down individually: self-blame (internal), 'always' (stable), and 'all academic writing' (global).",
        ],
      },
      {
        id: "3-context-health-wellbeing-p3-q09",
        kind: "written",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Examine",
        guideRef: "aetiology-mental-health",
        marks: 5,
        question:
          "Examine how contemporary evidence on **HPA-axis cortisol dysregulation**, **BDNF neuroplasticity**, and **Moncrieff et al. (2022)** has updated the traditional monoamine (serotonin-deficit) explanation of depression.",
        modelAnswer:
          "The traditional monoamine hypothesis claimed Major Depressive Disorder stemmed straightforwardly from depleted synaptic serotonin concentrations. However, Moncrieff et al.'s (2022) landmark umbrella review synthesized decades of biomarker, genetic, and tryptophan-depletion literature and found no consistent empirical support for a simple baseline chemical deficiency causing depression. Contemporary biological psychiatry instead emphasizes neuroplasticity: serotonin signalling modulates emotional processing and downstream expression of brain-derived neurotrophic factor (BDNF), supporting hippocampal synapse repair and neurogenesis. Simultaneously, chronic psychosocial stress drives HPA-axis hypersecretion of cortisol, which suppresses BDNF, triggers hippocampal dendritic atrophy, and disrupts negative-feedback shutoff — directly linking sustained stress to low mood and memory impairment. Nevertheless, even this updated neurobiological model remains probabilistic rather than deterministic, requiring integration with cognitive schemas and sociocultural buffers to avoid reductionism.",
        markScheme: [
          {
            point:
              "States the traditional monoamine (serotonin-deficit) claim clearly (low synaptic serotonin directly causes MDD).",
            keywords: ["depleted synaptic", "low synaptic", "monoamine hypothesis", "chemical deficiency"],
          },
          {
            point:
              "Accurately cites Moncrieff et al.'s (2022) umbrella review finding no consistent evidence that depression is caused by lowered baseline serotonin.",
            keywords: ["umbrella review", "no consistent", "baseline", "empirical support"],
          },
          {
            point:
              "Explains the updated neuroplasticity model: downstream BDNF upregulation, hippocampal neurogenesis, and emotional-processing modulation.",
            keywords: ["brain-derived neurotrophic", "neurogenesis", "emotional processing", "synapse repair"],
          },
          {
            point:
              "Explains HPA-axis cortisol dysregulation impairing hippocampal structure/BDNF and breaking negative-feedback shutoff.",
            keywords: ["hypersecretion", "dendritic atrophy", "negative-feedback", "suppresses bdnf"],
          },
          {
            point:
              "Provides critical 'Examine' synthesis: updated biology remains probabilistic and must integrate cognitive and sociocultural levels to avoid reductionism.",
            keywords: ["probabilistic", "deterministic", "reductionism", "sociocultural buffers"],
          },
        ],
        markbands: [
          {
            band: "0",
            marks: [0, 0],
            descriptor: "Response does not reach a standard described below.",
          },
          {
            band: "1–2",
            marks: [1, 2],
            descriptor:
              "States that 'low serotonin is outdated' without unpacking Moncrieff et al.'s scope, BDNF plasticity, or HPA cortisol mechanisms.",
            indicators: ["Concludes wrongly that biology or serotonin play zero role in brain mood regulation."],
          },
          {
            band: "3–4",
            marks: [3, 4],
            descriptor:
              "Accurately integrates Moncrieff et al. (2022), BDNF/hippocampal neuroplasticity, and HPA cortisol dysregulation.",
            indicators: ["Clear biological mechanics, though critical synthesis with non-biological perspectives may be brief."],
          },
          {
            band: "5",
            marks: [5, 5],
            descriptor:
              "Authoritative examination contrasting classic monoamine reductionism against Moncrieff (2022), BDNF plasticity, HPA feedback breakdown, and a non-deterministic biopsychosocial conclusion.",
            indicators: [
              "Explicitly links chronic cortisol to suppressed BDNF and hippocampal atrophy.",
              "Frames biological updates as probabilistic rather than standalone causes.",
            ],
          },
        ],
        commonError:
          "Over-correcting from Moncrieff et al. (2022) by claiming biological factors or serotonin play zero role in depression, instead of explaining the shift from a simplistic 'chemical deficit' toward BDNF neuroplasticity and HPA dysregulation.",
        hints: [
          "Start by stating what the old serotonin hypothesis claimed, then contrast it directly with Moncrieff et al.'s (2022) umbrella review.",
          "Explain *both* updated biological pillars: BDNF/hippocampal neuroplasticity AND chronic HPA cortisol suppressing BDNF and breaking negative feedback.",
          "Finish an 'Examine' response by noting that even modern neuroscience must integrate cognitive and sociocultural levels.",
        ],
      },
      {
        id: "3-context-health-wellbeing-p3-q10",
        kind: "written",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Discuss",
        guideRef: "aetiology-mental-health",
        marks: 6,
        question:
          "A regional public-health report finds substantially higher rates of Major Depressive Disorder among low-income shift workers facing housing insecurity and social isolation. Discuss how **sociocultural adversity** interacts with **biological** and **cognitive** pathways to precipitate clinical depression (**Causality** & **Perspective**).",
        modelAnswer:
          "Explaining elevated depression among insecure, isolated shift workers requires moving beyond isolated silos to model probabilistic, bidirectional biopsychosocial Causality. Socioculturally, Brown and Harris's (1978) Camberwell research showed that structural hardship and the absence of a close confiding relationship act as potent vulnerability factors multiplying depression risk fourfold when an acute provoking agent such as eviction threat occurs. Biologically, relentless housing insecurity and night-shift disruption sustain chronic HPA-axis cortisol hypersecretion (allostatic load), which interacts with polygenic vulnerability (Kendler et al., 2006, ~38% heritability) to suppress hippocampal BDNF neuroplasticity and sleep regulation. Cognitively, chronic uncontrollable adversity activates latent depressogenic schemas (Beck's negative triad of self, world, and future) and internal-stable-global attributions (Abramson et al., 1978), supported prospectively by Alloy et al. (1999). Crucially, causality loops bidirectionally: cognitive hopelessness discourages help-seeking and deepens social isolation, further elevating cortisol. Yet balanced Perspective also emphasizes resilience — strong community ties, stable wages, or confiding peer support can buffer workers below the clinical diathesis-stress threshold despite biological predisposition.",
        markScheme: [
          {
            point:
              "Applies sociocultural aetiology accurately (Brown & Harris, 1978 vulnerability factors, lack of confiding relationship, provoking agent, ~4× socioeconomic risk).",
            keywords: ["brown and harris", "confiding", "provoking agent", "fourfold"],
          },
          {
            point:
              "Links sociocultural hardship directly to biological pathways (chronic HPA cortisol / allostatic load, BDNF suppression, and/or polygenic risk via Kendler et al., 2006).",
            keywords: ["allostatic load", "cortisol", "kendler", "polygenic"],
          },
          {
            point:
              "Integrates cognitive pathways (Beck's negative triad / latent schemas and/or internal–stable–global attributions, backed by Alloy et al., 1999).",
            keywords: ["negative triad", "latent", "alloy", "attributions"],
          },
          {
            point:
              "Demonstrates explicit cross-level interaction and bidirectional Causality (hopelessness worsening isolation → sustaining HPA cortisol).",
            keywords: ["bidirectional", "loops", "help-seeking", "probabilistic"],
          },
          {
            point:
              "Applies the diathesis–stress threshold explicitly to explain why adversity precipitates clinical episodes.",
            keywords: ["diathesis-stress", "threshold", "precipitate"],
          },
          {
            point:
              "Provides balanced Perspective noting protective buffers / resilience (community ties, confiding support, stable conditions keeping vulnerable workers resilient).",
            keywords: ["resilience", "buffer", "community ties", "protective"],
          },
        ],
        markbands: [
          {
            band: "0",
            marks: [0, 0],
            descriptor: "Response does not reach a standard described below.",
          },
          {
            band: "1–2",
            marks: [1, 2],
            descriptor:
              "Describes financial stress, biology, or negative thoughts in separate general statements with minimal empirical studies or interaction.",
            indicators: ["Treats Bio, Cog, and Socio as three unconnected bullet paragraphs."],
          },
          {
            band: "3–4",
            marks: [3, 4],
            descriptor:
              "Integrates accurate studies across Sociocultural, Biological, and Cognitive approaches linked to shift-worker hardship, with partial analysis of bidirectional causality or buffers.",
            indicators: ["Uses Brown & Harris, HPA cortisol, and Beck cleanly."],
          },
          {
            band: "5–6",
            marks: [5, 6],
            descriptor:
              "Cohesive, multi-level biopsychosocial synthesis demonstrating explicit cross-level feedback loops, accurate empirical evidence (Brown & Harris, Kendler, Alloy), probabilistic/bidirectional Causality, and protective resilience Perspective.",
            indicators: [
              "Explicitly models how structural insecurity feeds cortisol, schemas, and further isolation.",
              "Balances risk pathways with protective resilience buffers.",
            ],
          },
        ],
        commonError:
          "Writing three isolated mini-paragraphs ('Biologically...', 'Cognitively...', 'Socioculturally...') without showing how shift-work poverty actually drives cortisol and cognitive hopelessness in a bidirectional loop.",
        hints: [
          "Anchor Sociocultural risk in **Brown & Harris (1978)** (vulnerability factors + lack of confiding support + provoking agent).",
          "Trace explicit causal bridges: structural insecurity → chronic HPA **cortisol / allostatic load** (+ Kendler polygenic vulnerability) → **Beck's schemas / Alloy** → deeper withdrawal.",
          "Close with balanced **Perspective**: show how protective buffers keep workers below the **diathesis–stress** threshold.",
        ],
      },
    ],
  },

  // ===========================================================================
  // WRITTEN PAPER 4: Interventions, Stress, Addiction & Health Promotion (10 Qs)
  // ===========================================================================
  {
    id: "3-context-health-wellbeing-p4",
    title: "Written Paper 4: Interventions, Chronic Stress, Addiction & Health Promotion",
    level: "SL",
    questions: [
      {
        id: "3-context-health-wellbeing-p4-q01",
        kind: "written",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Outline",
        guideRef: "treatments-interventions",
        marks: 2,
        question:
          "Outline the immediate synaptic mechanism of an **SSRI** and state **one** downstream biological or cognitive process explaining why clinical mood improvement typically takes 2–6 weeks.",
        modelAnswer:
          "Immediately upon dosing, an SSRI binds to and blocks presynaptic serotonin transporter (SERT) proteins, inhibiting rapid reuptake so serotonin remains active longer in the synaptic cleft and increases postsynaptic receptor binding. Clinical symptom relief lags by 2–6 weeks because enduring change depends on slower downstream receptor adaptation, increased BDNF expression driving hippocampal neuroplasticity, and gradual shifts toward positive emotional appraisal (Harmer et al., 2009).",
        markScheme: [
          {
            point:
              "Accurately describes immediate presynaptic SERT blockade prolonging serotonin availability in the synaptic cleft.",
            keywords: ["sert", "presynaptic", "reuptake", "synaptic cleft"],
          },
          {
            point:
              "States a valid downstream mechanism for the 2–6 week delay (receptor adaptation, BDNF/hippocampal neuroplasticity, or Harmer et al.'s early shifts in positive emotional appraisal).",
            keywords: ["bdnf", "neuroplasticity", "receptor adaptation", "harmer"],
          },
        ],
        commonError:
          "Writing that SSRIs 'create new serotonin' or 'destroy postsynaptic receptors' rather than blocking presynaptic SERT reuptake transporters.",
        hints: [
          "Unpack the acronym itself: *Selective Serotonin Reuptake Inhibitor* — which presynaptic protein does it block?",
          "Name at least one downstream process (BDNF neuroplasticity, receptor adaptation, or Harmer et al.'s positive appraisal shift) that takes weeks.",
        ],
      },
      {
        id: "3-context-health-wellbeing-p4-q02",
        kind: "written",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Describe",
        guideRef: "treatments-interventions",
        marks: 3,
        question:
          "Describe how **cognitive restructuring** and **graded exposure** in CBT work together to treat anxiety disorders.",
        modelAnswer:
          "In cognitive restructuring, clients log automatic catastrophic thoughts using thought records and empirically evaluate supporting and contradicting evidence through behavioural experiments, replacing exaggerated threat distortions with balanced appraisals. In graded exposure, clients construct a step-by-step hierarchy of feared triggers and confront each level progressively while dropping safety behaviours. Combining both techniques breaks the negative-reinforcement avoidance cycle and proves directly through lived experience that anticipated disasters do not occur.",
        markScheme: [
          {
            point:
              "Describes cognitive restructuring accurately (thought records / behavioural experiments challenging catastrophic distortions into balanced appraisals).",
            keywords: ["thought records", "behavioural experiments", "balanced appraisals", "catastrophic"],
          },
          {
            point:
              "Describes graded exposure accurately (step-by-step confrontation of feared cues while dropping safety behaviours).",
            keywords: ["step-by-step", "hierarchy", "safety behaviours", "progressively"],
          },
          {
            point:
              "Explains their combined therapeutic mechanism (breaking negative-reinforcement avoidance and disconfirming threat beliefs directly).",
            keywords: ["negative-reinforcement", "avoidance cycle", "disasters", "lived experience"],
          },
        ],
        commonError:
          "Confusing graded exposure with abrupt overwhelming flooding, or forgetting to mention dropping safety behaviours so threat schemas can genuinely update.",
        hints: [
          "Explain the cognitive step (thought records + behavioural experiments) and the behavioural step (step-by-step hierarchy *without* safety behaviours).",
          "Connect both steps to breaking the negative-reinforcement avoidance loop.",
        ],
      },
      {
        id: "3-context-health-wellbeing-p4-q03",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "treatments-interventions",
        marks: 4,
        question:
          "Evaluate evidence from **Elkin et al. (1989)** and **DeRubeis et al. (2005) / Hollon et al. (2005)** comparing psychotherapy and antidepressant medication in terms of acute efficacy versus enduring **Change**.",
        modelAnswer:
          "In the NIMH collaborative trial (N = 250), Elkin et al. (1989) found CBT, Interpersonal Therapy, and imipramine achieved comparable outcomes for mild-to-moderate depression, though pharmacotherapy acted slightly faster in severe cases — suggesting common therapeutic factors (such as warm alliance) partly explain talk-therapy gains. Extending this to moderate-to-severe depression, DeRubeis et al. (2005) demonstrated that skilled CBT matched SSRIs acutely, while Hollon et al.'s (2005) 12-month follow-up proved prior CBT slashed post-treatment relapse by more than half (31% vs 76% after withdrawing medication) because clients retained durable cognitive-restructuring skills. However, CBT outcomes depended heavily on high therapist expertise and client homework energy, highlighting why combined treatment (Cuijpers et al., 2014) is often optimal for chronic or acutely immobilized patients.",
        markScheme: [
          {
            point:
              "Accurately reports Elkin et al. (1989) NIMH findings (N = 250; CBT, IPT, imipramine comparable in mild–moderate MDD; medication slightly faster in severe cases).",
            keywords: ["nimh", "imipramine", "interpersonal therapy", "mild-to-moderate"],
          },
          {
            point:
              "Accurately reports DeRubeis et al. (2005) & Hollon et al. (2005) findings (CBT matched SSRIs in moderate–severe MDD and cut 12-month relapse to 31% vs 76%).",
            keywords: ["31%", "76%", "relapse", "moderate-to-severe"],
          },
          {
            point:
              "Explains the enduring Change mechanism: CBT equips clients with transferable cognitive/behavioural skills that outlast sessions, unlike stopped medication.",
            keywords: ["durable", "skills", "withdrawing", "retained"],
          },
          {
            point:
              "Provides balanced evaluation (therapist-alliance/common factors confounding, reliance on skilled clinicians/homework energy, or Cuijpers 2014 combined care).",
            keywords: ["common therapeutic factors", "alliance", "expertise", "cuijpers"],
          },
        ],
        markbands: [
          {
            band: "0",
            marks: [0, 0],
            descriptor: "Response does not reach a standard described below.",
          },
          {
            band: "1–2",
            marks: [1, 2],
            descriptor:
              "Summarizes CBT vs medication generically without specific findings from Elkin or DeRubeis/Hollon or evaluation of limitations.",
            indicators: ["Claims CBT always beats SSRIs without noting severity, therapist skill, or alliance confounds."],
          },
          {
            band: "3–4",
            marks: [3, 4],
            descriptor:
              "Accurately contrasts acute results (Elkin, DeRubeis) with 12-month relapse protection (Hollon 31% vs 76%), explaining enduring Change and methodological/clinical caveats.",
            indicators: [
              "Cites specific empirical benchmarks (31% vs 76%, N = 250, IPT/imipramine).",
              "Integrates common factors / therapist expertise or Cuijpers combined care.",
            ],
          },
        ],
        commonError:
          "Conflating acute short-term efficacy with long-term relapse prevention, or praising CBT uncritically without acknowledging therapist-alliance confounding and cognitive energy demands in severe depression.",
        hints: [
          "Separate **acute symptom drop** (Elkin 1989; DeRubeis 2005) from **12-month post-discontinuation relapse** (Hollon 2005: 31% vs 76%).",
          "Include an evaluative nuance: warm therapeutic alliance (common factors), therapist skill/homework demands, and Cuijpers et al.'s (2014) case for combined care.",
        ],
      },
      {
        id: "3-context-health-wellbeing-p4-q04",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "treatments-interventions",
        marks: 4,
        question:
          "A hospital formulary committee compares two SSRIs for acute adult Major Depressive Disorder: Drug A yields an **NNT of 5** over placebo yet causes a **32%** dropout rate from severe insomnia and nausea; Drug B yields an **NNT of 6** with an **8%** dropout rate, and both companies previously omitted null trials until public registries intervened. Explain how the committee should weigh **efficacy**, **tolerability**, and **open-science pre-registration** (**Measurement** & **Responsibility**).",
        modelAnswer:
          "First, translating NNT into absolute benefit reveals that Drug A (ARR = 20 percentage points) holds only a tiny efficacy edge over Drug B (ARR = 16.7 percentage points), echoing Cipriani et al.'s (2018) network meta-analysis of 522 RCTs showing modest efficacy differences across antidepressants alongside wide variation in acceptability. Second, Drug A's fourfold higher dropout rate from insomnia and nausea severely undermines real-world adherence and risks abrupt discontinuation withdrawal, so ethical Responsibility favours choosing better-tolerated Drug B as first-line care. Third, because both manufacturers previously hid unfavourable null studies — the file-drawer publication bias documented by Turner et al. (2008) and visible in the unpublished FDA trials that Kirsch et al. (2008) analysed — the committee must audit mandatory pre-registered registries such as ClinicalTrials.gov to safeguard Measurement integrity before approving either compound.",
        markScheme: [
          {
            point:
              "Translates NNT accurately into absolute benefit (ARR = 20% vs ~16.7%), showing Drug A's raw efficacy advantage is very small.",
            keywords: ["20 percentage", "16.7", "tiny efficacy", "absolute benefit"],
          },
          {
            point:
              "Links to Cipriani et al. (2018) (522 RCTs, wide variation in tolerability/acceptability alongside modest efficacy odds ratios).",
            keywords: ["cipriani", "522", "acceptability", "variation"],
          },
          {
            point:
              "Applies ethical Responsibility to tolerability: Drug A's 32% dropout harms real-world adherence and raises withdrawal risks, favouring better-tolerated Drug B.",
            keywords: ["adherence", "withdrawal", "better-tolerated", "first-line"],
          },
          {
            point:
              "Explains how mandatory pre-registration (ClinicalTrials.gov) counters publication bias / the file-drawer problem (Kirsch et al., 2008) to protect Measurement validity.",
            keywords: ["file-drawer", "publication bias", "kirsch", "clinicaltrials.gov"],
          },
        ],
        markbands: [
          {
            band: "0",
            marks: [0, 0],
            descriptor: "Response does not reach a standard described below.",
          },
          {
            band: "1–2",
            marks: [1, 2],
            descriptor:
              "Recommends Drug B based simply on lower side effects without translating NNT, citing Cipriani/Kirsch, or explaining trial pre-registration.",
            indicators: ["Misinterprets NNT = 6 as higher efficacy than NNT = 5."],
          },
          {
            band: "3–4",
            marks: [3, 4],
            descriptor:
              "Integrates quantitative NNT→ARR comparison, Cipriani's tolerability evidence, withdrawal/adherence Responsibility, and pre-registration against Kirsch's publication bias.",
            indicators: [
              "Correctly identifies that lower NNT (5) equals higher ARR (20% vs 16.7%), yet explains why tolerability tips the decision to Drug B.",
              "Connects ClinicalTrials.gov explicitly to countering the file-drawer problem.",
            ],
          },
        ],
        commonError:
          "Thinking NNT = 6 means Drug B is *more* efficacious than NNT = 5 (inverting NNT direction), or focusing purely on side effects without linking hidden null trials to Kirsch's publication bias and pre-registration.",
        hints: [
          "Convert both NNTs to Absolute Risk Reduction ({{1 / \"NNT\"}}): 1/5 = 20% vs 1/6 ≈ 16.7% — remember *lower* NNT means slightly higher efficacy!",
          "Weigh that small 3.3-point gap against a 4× higher dropout rate using **Cipriani et al. (2018)** tolerability and withdrawal **Responsibility**.",
          "Explain why auditing **ClinicalTrials.gov** pre-registration prevents **Kirsch et al.'s (2008)** file-drawer **publication bias**.",
        ],
      },
      {
        id: "3-context-health-wellbeing-p4-q05",
        kind: "written",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Examine",
        guideRef: "treatments-interventions",
        marks: 6,
        question:
          "**HL Culture & Technology Bridge:** Examine how **culturally adapted community care** (**Griner & Smith, 2006**; **Chibanda et al., 2016**) and **digital/youth stepped care** (guided iCBT and hubs such as **CHAT**) widen equitable access while managing **Responsibility** risks.",
        modelAnswer:
          "Because over 75% of people needing mental-health care in low- and middle-income nations receive none — and minority or youth groups everywhere face stigma and cost obstacles — broadening intervention delivery is central to global Responsibility. Griner and Smith's (2006) meta-analysis of 76 studies (N = 25,225) showed culturally adapted therapies delivered in clients' native language and aligned with local family structures produced a moderately strong benefit over comparison conditions (d = 0.45). Demonstrating scalable task-shifting in Harare, Chibanda et al.'s (2016) Friendship Bench cluster RCT (N = 573) trained local community grandmothers to provide six structured problem-solving sessions framed around Shona kufungisisa ('thinking too much') on park benches, cutting six-month clinical caseness to 14% versus 50% in enhanced usual care. Complementing physical community models, youth stepped-care hubs such as Singapore's CHAT offer free, confidential non-hospital screening that lowers perceived barriers, while guided internet-based CBT expands geographical reach with human clinician check-ins. However, critical examination exposes vital Responsibility constraints: unguided commercial wellness apps suffer steep dropout, weak RCT validation, and sensitive data-privacy threats, while community task-shifting requires ongoing clinical supervision and referral pathways for severe or suicidal presentations.",
        markScheme: [
          {
            point:
              "Contextualizes the global treatment gap (>75% in LMICs) and stigma/access barriers motivating equitable Responsibility.",
            keywords: ["75%", "low- and middle-income", "stigma", "cost obstacles"],
          },
          {
            point:
              "Integrates Griner & Smith (2006) accurately (76 studies, N = 25,225, d = 0.45; native language and family alignment beyond literal translation).",
            keywords: ["76 studies", "25,225", "0.45", "native language"],
          },
          {
            point:
              "Integrates Chibanda et al.'s (2016) Friendship Bench accurately (Harare cluster RCT, N = 573, lay grandmothers, kufungisisa, 14% vs 50%).",
            keywords: ["harare", "grandmothers", "kufungisisa", "14%"],
          },
          {
            point:
              "Explains youth stepped care / CHAT (free, confidential non-hospital early checks) and guided iCBT (clinician check-ins improving retention).",
            keywords: ["non-hospital", "confidential", "clinician check-ins", "geographical"],
          },
          {
            point:
              "Critiques HL Technology Responsibility risks: unguided commercial apps face steep dropout, weak clinical validation, and data-privacy concerns.",
            keywords: ["unguided", "dropout", "data-privacy", "validation"],
          },
          {
            point:
              "Notes balanced community-care caveat: task-shifting still demands sustained supervision and specialist referral pathways for severe cases.",
            keywords: ["supervision", "referral pathways", "severe", "suicidal"],
          },
        ],
        markbands: [
          {
            band: "0",
            marks: [0, 0],
            descriptor: "Response does not reach a standard described below.",
          },
          {
            band: "1–2",
            marks: [1, 2],
            descriptor:
              "Mentions community counselling or therapy apps broadly without empirical figures or nuanced Responsibility critiques.",
            indicators: ["Treats all digital apps identically or equates cultural adaptation with word-for-word translation."],
          },
          {
            band: "3–4",
            marks: [3, 4],
            descriptor:
              "Accurately explains Griner & Smith, Friendship Bench, and digital/CHAT stepped care with at least one clear Responsibility caveat.",
            indicators: ["Separates guided iCBT from unguided commercial apps."],
          },
          {
            band: "5–6",
            marks: [5, 6],
            descriptor:
              "Comprehensive HL synthesis integrating global gap statistics, Griner & Smith (d = 0.45), Chibanda (14% vs 50%, kufungisisa), CHAT + guided iCBT, and sharp dual Responsibility critiques (app dropout/privacy + task-shifting supervision/escalation).",
            indicators: [
              "Cites exact research metrics accurately across both culture and technology strands.",
              "Evaluates safeguarding limits of *both* digital apps and lay community models.",
            ],
          },
        ],
        commonError:
          "Lumping guided iCBT together with unguided commercial apps, or forgetting to mention that community task-shifting still requires ongoing supervision and medical escalation for severe cases.",
        hints: [
          "Anchor HL Culture in **Griner & Smith (2006)** (*d* = 0.45, 76 studies) and **Chibanda et al. (2016)** (Friendship Bench, *kufungisisa*, 14% vs 50%).",
          "Anchor HL Technology & stepped care in **Singapore's CHAT** and **guided iCBT** vs **unguided apps** (dropout, weak RCTs, data privacy).",
          "Finish with a balanced safeguarding point about supervision and severe-case referrals.",
        ],
      },
      {
        id: "3-context-health-wellbeing-p4-q06",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "stress-addiction-health-promotion",
        marks: 4,
        question:
          "Distinguish between the **SAM (Sympathomedullary) pathway** and the **HPA (Hypothalamic–Pituitary–Adrenal) axis** in terms of anatomical pathway, key hormones, timescale, and physiological effects under acute versus chronic stress.",
        modelAnswer:
          "The fast SAM pathway operates neurally within seconds: the hypothalamus sends sympathetic impulses directly to the adrenal medulla, releasing adrenaline (epinephrine) and noradrenaline. These trigger adaptive short-term fight-or-flight mobilization — elevated heart rate, dilated bronchioles, glucose release, and blood diverted to skeletal muscles — before the parasympathetic nervous system restores homeostasis. By contrast, the slower HPA axis operates hormonally over minutes to hours: the hypothalamus secretes CRH, prompting the anterior pituitary to release ACTH into the bloodstream, stimulating the adrenal cortex to secrete cortisol. While initially mobilizing glucose for sustained energy, chronic cortisol desensitizes hippocampal negative-feedback receptors, causing immune suppression (lower NK cells and slower wound healing, Kiecolt-Glaser et al., 1984/1995) and allostatic load.",
        markScheme: [
          {
            point:
              "Correctly identifies SAM anatomy and hormones: hypothalamus → sympathetic NS → adrenal medulla → adrenaline/noradrenaline.",
            keywords: ["adrenal medulla", "adrenaline", "noradrenaline", "sympathetic"],
          },
          {
            point:
              "Correctly identifies SAM timescale (seconds) and acute survival effects + parasympathetic homeostasis recovery.",
            keywords: ["seconds", "bronchioles", "parasympathetic", "homeostasis"],
          },
          {
            point:
              "Correctly identifies HPA hormonal cascade: hypothalamus (CRH) → anterior pituitary (ACTH) → adrenal cortex → cortisol.",
            keywords: ["crh", "anterior pituitary", "acth", "adrenal cortex", "cortisol"],
          },
          {
            point:
              "Explains chronic HPA consequences (desensitized negative feedback, immune suppression / Kiecolt-Glaser evidence, allostatic load).",
            keywords: ["negative-feedback", "immune suppression", "kiecolt-glaser", "allostatic load"],
          },
        ],
        markbands: [
          {
            band: "0",
            marks: [0, 0],
            descriptor: "Response does not reach a standard described below.",
          },
          {
            band: "1–2",
            marks: [1, 2],
            descriptor:
              "Names adrenaline and cortisol accurately but mixes up adrenal medulla/cortex or omits the CRH–ACTH cascade and chronic immune impacts.",
            indicators: ["Swaps adrenal medulla with adrenal cortex."],
          },
          {
            band: "3–4",
            marks: [3, 4],
            descriptor:
              "Cleanly separates both pathways across anatomy, hormones, speed (neural seconds vs hormonal cascade), acute recovery, and chronic cortisol immunosuppression.",
            indicators: [
              "Explicitly distinguishes adrenal medulla (SAM) from adrenal cortex (HPA).",
              "Links chronic cortisol to negative-feedback failure and psychoneuroimmunology.",
            ],
          },
        ],
        commonError:
          "Swapping the two layers of the adrenal gland — claiming the adrenal cortex releases adrenaline or the adrenal medulla releases cortisol — or forgetting CRH and ACTH in the HPA cascade.",
        hints: [
          "Use the memory anchor: **SAM** = Speed, Adrenaline, **Medulla**; **HPA** = Hormonal (CRH → ACTH), **Cortex**, **Cortisol**.",
          "Contrast acute recovery (parasympathetic rest-and-digest) with chronic HPA wear (immune suppression and Kiecolt-Glaser evidence).",
        ],
      },
      {
        id: "3-context-health-wellbeing-p4-q07",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "stress-addiction-health-promotion",
        marks: 4,
        question:
          "Two IB students receive the same demanding extended-essay deadline. Student A views the project as a growth opportunity, builds a weekly milestone plan, and meets her supervisor; Student B views it as guaranteed failure, feels helpless to cope, and binge-watches shows nightly to escape thinking about it. Analyse both students using **Lazarus & Folkman's (1984) Transactional Model**.",
        modelAnswer:
          "Lazarus and Folkman's model demonstrates that stress arises from the cognitive transaction between person and environment rather than the deadline alone. In primary appraisal, Student A classifies the deadline as a positive challenge inviting mastery, whereas Student B frames the exact same demand as a severe threat anticipating harm and failure. In secondary appraisal, Student A judges her planning skills and supervisor access as sufficient coping resources, whereas Student B perceives coping resources as overwhelmed by threat, driving peak physiological stress. Consequently, because an academic deadline is controllable, Student A selects adaptive problem-focused coping (scheduling milestones and consulting her supervisor directly), whereas Student B resorts to maladaptive emotion-focused avoidance (binge-watching), which numbs anxiety briefly without solving the impending deadline.",
        markScheme: [
          {
            point:
              "Contrasts primary appraisal cleanly: Student A appraises the demand as a challenge versus Student B appraising it as a threat.",
            keywords: ["primary appraisal", "challenge", "threat", "mastery"],
          },
          {
            point:
              "Contrasts secondary appraisal cleanly: Student A perceives adequate coping resources/control whereas Student B perceives threat exceeding coping resources.",
            keywords: ["secondary appraisal", "coping resources", "overwhelmed", "sufficient"],
          },
          {
            point:
              "Identifies Student A's strategy as adaptive problem-focused coping suited to a controllable stressor.",
            keywords: ["problem-focused", "controllable", "milestones", "directly"],
          },
          {
            point:
              "Identifies Student B's strategy as maladaptive emotion-focused avoidance and explains why it fails to resolve the controllable stressor.",
            keywords: ["maladaptive", "emotion-focused", "avoidance", "numbs"],
          },
        ],
        markbands: [
          {
            band: "0",
            marks: [0, 0],
            descriptor: "Response does not reach a standard described below.",
          },
          {
            band: "1–2",
            marks: [1, 2],
            descriptor:
              "Labels problem-focused vs emotion-focused coping generally without unpacking primary and secondary appraisal for both students.",
            indicators: ["Omits secondary appraisal or fails to link controllability to strategy choice."],
          },
          {
            band: "3–4",
            marks: [3, 4],
            descriptor:
              "Systematically contrasts both students across primary appraisal (challenge vs threat), secondary resource appraisal, and adaptive problem-focused vs maladaptive emotion-focused avoidance.",
            indicators: [
              "Explicitly notes the deadline is a *controllable* stressor.",
              "Distinguishes *maladaptive* emotion-focused avoidance from healthy emotion-focused coping.",
            ],
          },
        ],
        commonError:
          "Describing emotion-focused coping as universally bad rather than specifying that Student B uses *maladaptive avoidance* for a *controllable* stressor, or skipping secondary appraisal completely.",
        hints: [
          "Walk systematically through all three stages of Lazarus & Folkman for *both* students: Primary Appraisal → Secondary Appraisal → Coping Strategy.",
          "Highlight that an essay deadline is **controllable**, making problem-focused coping ideal and escapist binge-watching maladaptive emotion-focused avoidance.",
        ],
      },
      {
        id: "3-context-health-wellbeing-p4-q08",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "stress-addiction-health-promotion",
        marks: 4,
        question:
          "Evaluate **Taylor et al.'s (2000) tend-and-befriend** model as a critique of classical fight-or-flight stress research, explicitly addressing **Bias** and **Perspective**.",
        modelAnswer:
          "Taylor et al. (2000) exposed pervasive androcentric sampling Bias in traditional physiological stress literature, which had overwhelmingly studied male animals and men while generalizing fight-or-flight as a universal human norm. Broadening biological and evolutionary Perspective, they proposed tend-and-befriend — nurturing dependents ('tending') and forging protective social alliances ('befriending') — modulated by oxytocin and affiliative bonding that buffer cortisol and sympathetic strain. This model aligns well with psychoneuroimmunology findings (such as Kiecolt-Glaser et al., 1984) showing social support protects immune function under stress. However, critical evaluation cautions against rigid gender essentialism: humans of all genders possess intact SAM fight-or-flight and affiliative caregiving systems, and coping expression depends heavily on cultural roles and situational context rather than biological sex alone.",
        markScheme: [
          {
            point:
              "Applies Bias accurately: exposes androcentric sampling bias in classic fight-or-flight research (overwhelmingly male animal/human samples generalized universally).",
            keywords: ["androcentric", "male animals", "sampling bias", "universal"],
          },
          {
            point:
              "Accurately defines tend-and-befriend and its biological mechanism (oxytocin-modulated caregiving and social affiliation buffering stress).",
            keywords: ["oxytocin", "affiliative", "nurturing", "alliances"],
          },
          {
            point:
              "Connects to broader Perspective / corroborating evidence (evolutionary protection or psychoneuroimmunology social-buffering evidence such as Kiecolt-Glaser).",
            keywords: ["kiecolt-glaser", "evolutionary", "immune function", "buffer"],
          },
          {
            point:
              "Provides balanced evaluation warning against gender essentialism/stereotyping (both sexes use fight-or-flight and affiliation depending on culture and context).",
            keywords: ["essentialism", "both sexes", "all genders", "cultural roles"],
          },
        ],
        markbands: [
          {
            band: "0",
            marks: [0, 0],
            descriptor: "Response does not reach a standard described below.",
          },
          {
            band: "1–2",
            marks: [1, 2],
            descriptor:
              "Describes tend-and-befriend briefly without linking it to androcentric sampling bias, oxytocin, or balanced critical limits.",
            indicators: ["Claims females never experience fight-or-flight responses."],
          },
          {
            band: "3–4",
            marks: [3, 4],
            descriptor:
              "Clearly evaluates Taylor et al.'s exposure of androcentric Bias, explains oxytocin-mediated affiliation and Perspective gains, and cautions against binary gender essentialism.",
            indicators: [
              "Explicitly links male-only historical samples to androcentric bias.",
              "Balances praise with a nuanced cultural/non-essentialist critique.",
            ],
          },
        ],
        commonError:
          "Overstating Taylor et al. by writing that women do not exhibit fight-or-flight adrenaline or cortisol responses, rather than framing tend-and-befriend as a vital complementary affiliative stress response.",
        hints: [
          "Begin with **Bias**: who was sampled in most early fight-or-flight lab studies?",
          "Unpack the biological mechanism (**oxytocin** + social affiliation) and finish with a balanced critique avoiding rigid binary gender stereotyping.",
        ],
      },
      {
        id: "3-context-health-wellbeing-p4-q09",
        kind: "written",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "stress-addiction-health-promotion",
        marks: 5,
        question:
          "**HL Motivation Bridge:** Explain how **biological** mechanisms (**Incentive Sensitization** and withdrawal) and **cognitive** mechanisms (cue reactivity, outcome expectancies, and the **abstinence violation effect**) interact to maintain substance or behavioural addiction.",
        modelAnswer:
          "Biologically, repeated surges from drugs or unpredictable digital rewards hijack the mesolimbic dopamine pathway running from the ventral tegmental area (VTA) to the nucleus accumbens. Under Berridge and Robinson's Incentive Sensitization Theory, neural sensitization intensifies cue-driven 'wanting' (compulsive craving) even while tolerance reduces hedonic 'liking' (actual pleasure). Simultaneously, avoiding painful physiological or emotional withdrawal locks users into negative reinforcement. Cognitively, classical cue reactivity pairs everyday locations, notifications, or cigarette packs with dopamine surges so environmental triggers provoke involuntary craving, reinforced by biased positive outcome expectancies ('one drink will relax me') and weakened prefrontal inhibitory control. During recovery, low self-efficacy fuels the abstinence violation effect: interpreting one minor slip through all-or-nothing self-blame ('I ruined everything') collapses motivation and precipitates full relapse.",
        markScheme: [
          {
            point:
              "Identifies the mesolimbic dopamine pathway accurately (ventral tegmental area / VTA projecting to nucleus accumbens).",
            keywords: ["mesolimbic", "ventral tegmental", "nucleus accumbens", "dopamine"],
          },
          {
            point:
              "Explains Berridge & Robinson's Incentive Sensitization Theory accurately: sensitized cue-driven 'wanting' outstrips declining hedonic 'liking' as tolerance builds.",
            keywords: ["berridge", "wanting", "liking", "tolerance"],
          },
          {
            point:
              "Explains withdrawal maintenance via negative reinforcement (consuming to escape aversive distress).",
            keywords: ["negative reinforcement", "aversive", "painful", "escape"],
          },
          {
            point:
              "Explains classical cue reactivity alongside biased positive outcome expectancies and/or impaired prefrontal inhibitory control.",
            keywords: ["classical cue", "biased positive", "prefrontal inhibitory", "involuntary craving"],
          },
          {
            point:
              "Explains the abstinence violation effect accurately (low self-efficacy + all-or-nothing blame turning one lapse into full relapse).",
            keywords: ["self-efficacy", "all-or-nothing", "minor slip", "full relapse"],
          },
        ],
        markbands: [
          {
            band: "0",
            marks: [0, 0],
            descriptor: "Response does not reach a standard described below.",
          },
          {
            band: "1–2",
            marks: [1, 2],
            descriptor:
              "Mentions dopamine or cravings vaguely without separating wanting vs liking, negative reinforcement, or specific cognitive relapse mechanisms.",
            indicators: ["Equates dopamine strictly with hedonic pleasure rather than motivational wanting."],
          },
          {
            band: "3–4",
            marks: [3, 4],
            descriptor:
              "Accurately explains mesolimbic wanting vs liking, withdrawal negative reinforcement, and at least two cognitive maintenance mechanisms.",
            indicators: ["Clear biological and cognitive integration."],
          },
          {
            band: "5",
            marks: [5, 5],
            descriptor:
              "Seamless biopsychosocial-cognitive explanation covering VTA→nucleus accumbens, Berridge & Robinson's wanting>liking + tolerance, withdrawal negative reinforcement, cue reactivity + expectancies/prefrontal inhibition, and the abstinence violation effect.",
            indicators: [
              "Explicitly links environmental cues to mesolimbic craving.",
              "Unpacks all-or-nothing self-efficacy collapse in the abstinence violation effect.",
            ],
          },
        ],
        commonError:
          "Describing dopamine purely as the 'pleasure chemical' (missing Berridge & Robinson's critical distinction between motivational 'wanting' and declining 'liking') or confusing negative reinforcement with punishment.",
        hints: [
          "Structure cleanly across two biological mechanisms (VTA→nucleus accumbens **wanting > liking** + **negative reinforcement** of withdrawal) and three cognitive mechanisms.",
          "Spell out exactly how the **abstinence violation effect** turns a single minor lapse into full relapse via all-or-nothing thinking and collapsed **self-efficacy**.",
        ],
      },
      {
        id: "3-context-health-wellbeing-p4-q10",
        kind: "written",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "stress-addiction-health-promotion",
        marks: 6,
        question:
          "Evaluate the effectiveness of combining **Ajzen's Theory of Planned Behaviour (TPB)** with **behavioural nudges** (such as Singapore's **Nutri-Grade** labels) and **upstream structural policies** (taxation, advertising bans) to reduce population sugar intake, referring explicitly to **Change** and **Responsibility**.",
        modelAnswer:
          "Ajzen's Theory of Planned Behaviour (1991) maps how personal attitudes, subjective social norms, and perceived behavioural control (PBC) shape behavioural intention and action, offering a testable cognitive framework for school norm campaigns and self-efficacy coaching. However, individual cognitive persuasion alone struggles to close the wide intention-behaviour gap under daily fatigue, habit, and ubiquitous sugary-drink marketing, and relying solely on willpower risks victim-blaming lower-income groups. Pairing TPB with choice-architecture nudges (Thaler & Sunstein) such as Singapore's Nutri-Grade A–D colour labels creates instant front-of-pack cues to action, while upstream structural policies — Grade D advertising bans and sugar excise taxes — prompt manufacturer reformulation and shift whole-population defaults equitably without widening socioeconomic disparities. Even so, balanced Responsibility evaluation recognizes structural trade-offs: libertarian critics challenge paternalism when choice environments are steered, and flat excise taxes can impose a regressive burden on poorer households unless revenues subsidize affordable healthy alternatives and community education. Therefore, multi-level synergy — reshaping upstream defaults while reinforcing supportive norms and PBC — produces the most durable and ethically defensible population Change.",
        markScheme: [
          {
            point:
              "Accurately outlines TPB constructs (attitudes, subjective norms, perceived behavioural control → intention → behaviour) and a clear strength (testable cognitive/norm target).",
            keywords: ["subjective social norms", "perceived behavioural control", "intention", "testable"],
          },
          {
            point:
              "Critiques standalone cognitive campaigns via the intention–behaviour gap and ethical victim-blaming.",
            keywords: ["intention-behaviour gap", "victim-blaming", "willpower", "fatigue"],
          },
          {
            point:
              "Explains behavioural nudges / choice architecture accurately using Singapore's Nutri-Grade labels as salient cues.",
            keywords: ["choice-architecture", "a-d", "front-of-pack", "thaler"],
          },
          {
            point:
              "Explains upstream structural policies (Grade D ad bans, sugar excise taxes → manufacturer reformulation and equitable population defaults).",
            keywords: ["reformulation", "defaults", "socioeconomic", "excise taxes"],
          },
          {
            point:
              "Provides balanced critique of structural policies (paternalism/autonomy tensions and regressive financial burden unless revenue funds healthy subsidies/support).",
            keywords: ["paternalism", "regressive", "subsidize", "poorer households"],
          },
          {
            point:
              "Delivers a synthesized judgment linking multi-level integration directly to durable Change and equitable Responsibility.",
            keywords: ["multi-level", "synergy", "ethically defensible", "durable"],
          },
        ],
        markbands: [
          {
            band: "0",
            marks: [0, 0],
            descriptor: "Response does not reach a standard described below.",
          },
          {
            band: "1–2",
            marks: [1, 2],
            descriptor:
              "Lists posters, labels, or taxes superficially without accurate TPB constructs, Nutri-Grade mechanics, or ethical trade-offs.",
            indicators: ["Omits the intention–behaviour gap or praises structural policies with zero critique."],
          },
          {
            band: "3–4",
            marks: [3, 4],
            descriptor:
              "Accurately evaluates TPB strengths/limits alongside Nutri-Grade nudges and structural policies with explicit Change and Responsibility links, though counter-critique of taxes/nudges is brief.",
            indicators: ["Explains manufacturer reformulation and the intention–behaviour gap clearly."],
          },
          {
            band: "5–6",
            marks: [5, 6],
            descriptor:
              "Symmetrical, high-band evaluation integrating TPB mechanics, intention–behaviour gap & victim-blaming, Nutri-Grade choice architecture + upstream reformulation, paternalism/regressive tax counter-critiques, and a cohesive Change + Responsibility conclusion.",
            indicators: [
              "Critiques *both* individual cognitive models and structural policies fairly.",
              "Shows clearly how multi-level combination closes the gap equitably.",
            ],
          },
        ],
        commonError:
          "Evaluating only the weaknesses of TPB while treating structural taxes and nudges as flawless — forgetting to address paternalism/autonomy debates and regressive tax impacts on low-income households.",
        hints: [
          "Cover three layers cleanly: **TPB** (strengths + intention–behaviour gap & victim-blaming), **Nutri-Grade nudges** (choice architecture cues), and **upstream policy** (ad bans/taxes → reformulation).",
          "For top 'Evaluate' marks, include a fair counter-critique of nudges and taxes (**paternalism** and **regressive burden** on low-income budgets).",
          "Conclude with how combining structural defaults with TPB norms/PBC achieves durable **Change** and equitable **Responsibility**.",
        ],
      },
    ],
  },
];

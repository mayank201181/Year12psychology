import type { Paper } from "../../types.ts";

export const morePapers: Paper[] = [
  // ===========================================================================
  // WRITTEN PAPER 3: Culture & Motivation HL Evaluation (10 Written Qs)
  // ===========================================================================
  {
    id: "7-hl-extensions-p3",
    title: "Written Paper 3 · Culture & Motivation HL Evaluation",
    level: "HL",
    questions: [
      {
        id: "7-hl-extensions-p3-q01",
        kind: "written",
        level: "HL",
        difficulty: "warmup",
        commandTerm: "Distinguish",
        guideRef: "hl-culture-emic-etic",
        strategy: "Contrast Berry's imposed etic vs derived etic with concrete example",
        question:
          "Distinguish between an **imposed etic** and a **derived etic** in Berry's (1969, 1989) cross-cultural framework, illustrating your answer with one concrete psychological example. [2 marks]",
        marks: 2,
        hints: [
          "Explain how an imposed etic exports one culture's measure unchanged, whereas a derived etic builds cross-cultural comparison after conducting separate local emic studies.",
          "Give a concrete example from the guide, such as Ainsworth's Strange Situation in Japan or unadapted Western parenting checklists.",
        ],
        modelAnswer:
          "An **imposed etic** occurs when researchers take a theory or assessment tool developed within one culture (typically a WEIRD society) and export it unchanged into another culture as if universal — for example, scoring Japanese toddlers' distress in **Ainsworth's Strange Situation** as 'insecure-resistant' without accounting for rare maternal separation. By contrast, a **derived etic** synthesizes findings from multiple independent **emic** investigations across diverse cultures to identify genuinely shared patterns only after verifying conceptual and cultural equivalence.",
        markScheme: [
          {
            point: "Accurately defines an imposed etic (exporting a single culture's tool/theory unchanged as universal) with a valid example (e.g. Strange Situation in Japan, parenting scale, trauma checklist).",
            keywords: ["unchanged", "export", "weird", "ainsworth", "strange situation", "japanese", "parenting"],
          },
          {
            point: "Clearly contrasts a derived etic as synthesizing multiple independent emic investigations only after verifying cultural equivalence.",
            keywords: ["multiple", "emic", "synthesiz", "equivalence", "shared patterns"],
          },
        ],
        commonError:
          "Treating 'etic' and 'imposed etic' as synonyms, or claiming a derived etic is created simply by translating a Western questionnaire word-for-word.",
      },
      {
        id: "7-hl-extensions-p3-q02",
        kind: "written",
        level: "HL",
        difficulty: "warmup",
        commandTerm: "Outline",
        guideRef: "hl-culture-emic-etic",
        strategy: "Reference-group effect & Measurement validity (Heine et al., 2002)",
        question:
          "Outline **one** finding from **Heine et al. (2002)** regarding cross-cultural self-report Likert scales and explain why it threatens **Measurement** validity. [2 marks]",
        marks: 2,
        hints: [
          "Recall the paradox observed when Japanese and North American students rated themselves on collectivism or trait Likert scales.",
          "Name the reference-group effect and explain how shifting peer anchors distort cross-national mean comparisons.",
        ],
        modelAnswer:
          "**Heine et al. (2002)** found that respondents from East Asian and North American cultures often rated themselves unexpectedly similarly on self-report collectivism Likert scales despite clear behavioural differences. This threatens **Measurement** validity because of the **reference-group effect**: respondents judge themselves relative to peers within their own local culture rather than a shared universal benchmark, rendering raw cross-national Likert averages misleading.",
        markScheme: [
          {
            point: "Outlines Heine et al.'s (2002) key paradox (similar self-report Likert ratings across cultures despite behavioural differences).",
            keywords: ["similar", "collectivism", "behavioural", "behavioral", "paradox", "north american", "japanese"],
          },
          {
            point: "Identifies the reference-group effect and explains how judging oneself against local peers undermines cross-cultural Measurement validity.",
            keywords: ["reference-group", "reference group", "local", "peers", "benchmark", "standard"],
          },
        ],
        commonError:
          "Blaming cross-cultural Likert distortions solely on language translation errors or social desirability without naming the reference-group effect.",
      },
      {
        id: "7-hl-extensions-p3-q03",
        kind: "written",
        level: "HL",
        difficulty: "core",
        commandTerm: "Apply",
        guideRef: "hl-culture-emic-etic",
        strategy: "Critiquing Hofstede misuse across three conceptual flaws",
        question:
          "A multinational technology firm uses published **Hofstede** national scores on Individualism and Power Distance to sort newly hired engineers into either 'independent innovators' or 'hierarchical rule-followers' based solely on passport nationality. Critique this policy using the **ecological fallacy**, **static essentialism**, and **within-culture variance**. [3 marks]",
        marks: 3,
        hints: [
          "Define the ecological fallacy and apply it directly to projecting country averages onto individual engineers.",
          "Explain how static essentialism ignores generational Change, migration, socioeconomic status, and biculturalism.",
          "State explicitly that within-culture variance often exceeds between-culture variance.",
        ],
        modelAnswer:
          "First, sorting individual engineers by national Hofstede indices commits the **ecological fallacy**, wrongly assuming that an aggregate country mean predicts the traits or work preferences of any single citizen. Second, the policy relies on **static essentialism**, treating nationality as an unchanging inner label while ignoring generational **Change**, urban–rural backgrounds, socioeconomic status, and globalization-driven biculturalism. Third, empirical research shows that **within-culture variance** frequently exceeds between-culture variance, meaning two engineers from the same nation often differ far more in autonomy or hierarchy preferences than the average difference between countries.",
        markScheme: [
          {
            point: "Applies the ecological fallacy accurately (projecting aggregate national scores onto individual engineers).",
            keywords: ["aggregate", "country mean", "individual", "single citizen", "predict"],
          },
          {
            point: "Explains static essentialism (treating nationality as a fixed label while overlooking SES, urban–rural divides, migration, or generational Change).",
            keywords: ["fixed", "unchanging", "generational", "socioeconomic", "urban", "migration", "bicultural"],
          },
          {
            point: "Explains within-culture variance explicitly (individual variation inside one nation often exceeds between-nation mean differences).",
            keywords: ["exceeds", "between-culture", "between-nation", "same nation", "differ far more"],
          },
        ],
        commonError:
          "Criticizing Hofstede only for having an old IBM sample while forgetting to unpack each of the three named conceptual flaws in the prompt.",
      },
      {
        id: "7-hl-extensions-p3-q04",
        kind: "written",
        level: "HL",
        difficulty: "core",
        commandTerm: "Explain",
        guideRef: "hl-culture-emic-etic",
        strategy: "Arnett (2002) globalization, mediated contact & bicultural identity",
        question:
          "Explain how **Arnett's (2002)** analysis of **globalization** expands psychologists' understanding of adolescent identity development beyond classic migration-based acculturation. [3 marks]",
        marks: 3,
        hints: [
          "Contrast classic acculturation (triggered by physically moving to another country) with globalization (digital media, education, and cross-border cultural flows).",
          "Explain Arnett's concept of a bicultural local-plus-global identity formed without leaving one's homeland.",
          "Connect this to dynamic adaptation or potential identity navigation (linking to Change or bicultural frame-switching).",
        ],
        modelAnswer:
          "Classic acculturation models assumed that navigating two cultures occurred primarily after physical migration to a new country. **Arnett (2002)** expanded this view by showing that **globalization** accelerates cross-border flows of digital media, international education, and consumer culture, bringing global norms directly into young people's homes. As a result, many adolescents develop a **bicultural (or multicultural) identity** combining their local heritage norms acquired via **enculturation** with an emerging global identity — even without ever physically migrating. This requires flexible **Change** and context-dependent frame navigation rather than simple replacement of heritage culture.",
        markScheme: [
          {
            point: "Contrasts classic physical migration-based acculturation with mediated global flows (media, education, cross-border exchange).",
            keywords: ["physical migration", "media", "education", "cross-border", "without ever physically"],
          },
          {
            point: "Explains Arnett's concept of a bicultural or multicultural identity blending local heritage culture with a global identity.",
            keywords: ["bicultural", "multicultural", "local", "heritage", "global identity", "enculturation"],
          },
          {
            point: "Links to dynamic identity navigation/Change rather than total erasure of heritage culture.",
            keywords: ["flexible", "change", "navigation", "replacement", "frame"],
          },
        ],
        commonError:
          "Claiming globalization completely erases adolescents' heritage culture rather than fostering a dual local-plus-global bicultural identity.",
      },
      {
        id: "7-hl-extensions-p3-q05",
        kind: "written",
        level: "HL",
        difficulty: "core",
        commandTerm: "Explain",
        guideRef: "hl-culture-emic-etic",
        strategy: "Cultural neuroscience bridging Bio & Soc + fMRI methodological critique",
        question:
          "Explain how **Zhu et al. (2007)** and **Chiao et al. (2009)** bridge the Biological and Sociocultural approaches to psychology, and evaluate **one** methodological limitation of cultural fMRI research under **Measurement** or **Causality**. [4 marks]",
        marks: 4,
        hints: [
          "State Zhu et al.'s (2007) mPFC self-vs-mother overlap in Chinese vs Western participants.",
          "State Chiao et al.'s (2009) finding that personally endorsed individualistic vs collectivistic values predicted mPFC responses to general vs contextual self-descriptions.",
          "Explain explicitly *how* both unite biological neuroplasticity with sociocultural self-construal.",
          "Evaluate one clear limitation under Measurement (indirect BOLD haemodynamic proxy, small artificial lab scanner samples) or Causality (quasi-experimental nationality confounds).",
        ],
        modelAnswer:
          "Cultural neuroscience unites biological brain processes with sociocultural environments by showing that cultural norms physically sculpt neural processing via neuroplasticity. In **Zhu et al. (2007)**, Western participants activated the **medial prefrontal cortex (mPFC)** distinctively for *self* trait judgements, whereas Chinese participants recruited the mPFC comparably for **both self and mother**, demonstrating neural encoding of interdependent self-construal. Extending this, **Chiao et al. (2009)** demonstrated that participants' individually endorsed individualistic versus collectivistic values — beyond mere nationality — predicted mPFC activation during general versus contextual self-descriptions, linking Sociocultural value systems directly to Biological cortical function. However, under **Measurement**, fMRI records indirect haemodynamic BOLD blood-oxygen signals rather than direct neural mind-reading inside noisy, small-sample university scanners; similarly, under **Causality**, comparing pre-existing cultural groups in Zhu et al. is quasi-experimental and cannot rule out language or schooling confounds without randomized priming.",
        markScheme: [
          {
            point: "Accurately explains Zhu et al. (2007): mPFC activation for self vs mother in Chinese vs Western participants.",
            keywords: ["mpfc", "medial prefrontal", "mother", "interdependent", "western"],
          },
          {
            point: "Accurately explains Chiao et al. (2009): personally endorsed individualistic vs collectivistic values predicting mPFC response to general vs contextual self-descriptions.",
            keywords: ["endorsed", "contextual", "general", "individualistic", "collectivistic"],
          },
          {
            point: "Explicitly links both findings to bridging Biological neuroplasticity and Sociocultural self-construal.",
            keywords: ["neuroplastic", "sculpt", "cortical", "self-construal", "unites"],
          },
          {
            point: "Evaluates a concrete Measurement (indirect BOLD proxy / artificial scanner / small sample) or Causality (quasi-experimental confounds) limitation.",
            keywords: ["bold", "indirect", "blood-oxygen", "haemodynamic", "quasi-experimental", "confound", "scanner"],
          },
        ],
        markbands: [
          {
            band: "0",
            marks: [0, 0],
            descriptor: "Response does not reach a standard described by the descriptors below.",
          },
          {
            band: "1–2",
            marks: [1, 2],
            descriptor:
              "Describes one study partially or lists biological and cultural facts without explicitly bridging approaches or evaluating an fMRI limitation.",
            indicators: ["Omits Chiao et al.'s value-endorsement nuance", "No clear Measurement or Causality critique"],
          },
          {
            band: "3–4",
            marks: [3, 4],
            descriptor:
              "Clearly integrates Zhu et al. (2007) and Chiao et al. (2009) across Biological and Sociocultural levels with a focused Measurement or Causality critique of fMRI.",
            indicators: ["Links mPFC neuroplasticity to cultural self-construal", "Critiques BOLD indirectness or quasi-experimental Causality accurately"],
          },
        ],
        commonError:
          "Describing Zhu et al. (2007) as proof of innate genetic brain differences between nationalities instead of experience-dependent neuroplasticity.",
      },
      {
        id: "7-hl-extensions-p3-q06",
        kind: "written",
        level: "HL",
        difficulty: "warmup",
        commandTerm: "Distinguish",
        guideRef: "hl-motivation-reward-sdt",
        strategy: "Contrast controlled introjected vs autonomous identified regulation",
        question:
          "Distinguish between **introjected regulation** and **identified regulation** on Deci and Ryan's Self-Determination Theory continuum, giving an original student example of each. [2 marks]",
        marks: 2,
        hints: [
          "Focus on the difference between internal pressure (guilt, shame, fragile ego pride) versus conscious personal endorsement of a goal's value.",
          "Include a clear, concrete student example illustrating each regulation type.",
        ],
        modelAnswer:
          "**Introjected regulation** is a *controlled* form of extrinsic motivation in which a student forces herself to act primarily to escape internal **guilt, shame, or ego anxiety** — for instance, revising flashcards late at night purely because she would feel ashamed and worthless if she scored below classmates. By contrast, **identified regulation** is an *autonomous* form of extrinsic motivation in which a student consciously endorses and personally **values the outcome** of an activity — for instance, diligently practising statistics problems she does not inherently enjoy because she deeply values qualifying as a medical researcher.",
        markScheme: [
          {
            point: "Accurately characterizes introjected regulation (controlled extrinsic drive motivated by internal guilt, shame, or fragile ego pride) with an appropriate student example.",
            keywords: ["guilt", "shame", "ego", "controlled", "ashamed"],
          },
          {
            point: "Clearly contrasts identified regulation (autonomous extrinsic drive motivated by personally valuing the goal/outcome) with an appropriate student example.",
            keywords: ["autonomous", "values", "value", "outcome", "endorses", "goal"],
          },
        ],
        commonError:
          "Describing identified regulation as 'doing a task purely because it is fun' (which is intrinsic motivation) or confusing introjected guilt with external cash/punishment.",
      },
      {
        id: "7-hl-extensions-p3-q07",
        kind: "written",
        level: "HL",
        difficulty: "core",
        commandTerm: "Explain",
        guideRef: "hl-motivation-reward-sdt",
        strategy: "Cognitive Evaluation Theory: controlling rewards vs informational praise",
        question:
          "Explain why **Cognitive Evaluation Theory** predicts that promising an **expected, tangible** prize reduces later voluntary engagement (**Lepper et al., 1973**), whereas offering **unexpected informational praise** can sustain or enhance intrinsic motivation. [3 marks]",
        marks: 3,
        hints: [
          "Connect expected, tangible prizes to perceived external control thwarting the SDT need for Autonomy (the overjustification effect).",
          "Cite Lepper, Greene, and Nisbett's (1973) Expected Award vs Unexpected Award drawing conditions.",
          "Explain why unexpected informational praise supports Competence without undermining Autonomy.",
        ],
        modelAnswer:
          "Under **Cognitive Evaluation Theory** (a mini-theory within SDT), extrinsic rewards undermine intrinsic motivation — the **overjustification (crowding-out) effect** — when they are **expected, tangible, and perceived as controlling**, shifting the perceived locus of causality outward and thwarting **Autonomy**. In **Lepper, Greene, and Nisbett (1973)**, children who already enjoyed drawing spent markedly less free-choice time drawing afterwards if promised an expected 'Good Player' certificate, whereas children given an **unexpected** award maintained baseline interest because the surprise did not control their original choice. Conversely, **unexpected informational praise** affirms mastery and skill growth without coercing choice, thereby strengthening **Competence** while preserving **Autonomy** and boosting intrinsic drive.",
        markScheme: [
          {
            point: "Explains the overjustification mechanism: expected, tangible, controlling rewards shift perceived causality outward and thwart Autonomy.",
            keywords: ["overjustification", "crowding-out", "controlling", "autonomy", "locus of causality", "thwart"],
          },
          {
            point: "Applies empirical evidence from Lepper et al. (1973) contrasting Expected Award vs Unexpected Award free-choice drawing outcomes.",
            keywords: ["good player", "drawing", "free-choice", "certificate", "surprise"],
          },
          {
            point: "Explains why unexpected informational praise supports Competence without undermining Autonomy, sustaining or enhancing intrinsic motivation.",
            keywords: ["competence", "mastery", "informational", "coerc", "preserv"],
          },
        ],
        commonError:
          "Stating sweepingly that 'all extrinsic rewards destroy intrinsic motivation' without specifying the controlling/expected criteria or the Competence-supporting role of informational feedback.",
      },
      {
        id: "7-hl-extensions-p3-q08",
        kind: "written",
        level: "HL",
        difficulty: "core",
        commandTerm: "Apply",
        guideRef: "hl-motivation-reward-sdt",
        strategy: "Mapping all 3 Schultz RPE states & cue transfer to mobile apps",
        question:
          "Apply **Schultz et al.'s (1997)** three **Reward Prediction Error** states (+RPE, zero RPE, −RPE) and **cue transfer** to explain why an unpredictable smartphone notification chime triggers instant checking urges while a predictable fixed daily login reward loses motivational spark. [4 marks]",
        marks: 4,
        hints: [
          "State the RPE relationship (RPE = R_actual − R_expected) in the VTA–NAc mesolimbic dopamine circuit.",
          "Explain positive RPE (+RPE) firing burst for unexpected social likes/jackpots and cue transfer shifting that burst to the notification chime.",
          "Explain zero RPE (baseline firing) when a routine predictable login reward matches expectation.",
          "Explain negative RPE (−RPE) dipping below baseline when an expected reward is omitted, updating expectations.",
        ],
        modelAnswer:
          "In the **VTA–NAc mesolimbic dopamine pathway**, **Schultz et al. (1997)** showed that dopamine neurons compute **Reward Prediction Error** (`RPE = R_actual − R_expected`) rather than simple pleasure. When a user receives an unexpectedly exciting message or variable-ratio jackpot, actual reward exceeds expectation (**+RPE**), triggering a sharp phasic burst of dopamine firing that reinforces approach; once learned, **cue transfer** shifts this dopamine burst backward in time to the earliest predictive cue — the smartphone notification chime — sparking an immediate urge to check. Conversely, when a fixed daily login bonus delivers the exact expected prize every morning, actual reward equals expected reward (**zero RPE**), so dopamine firing stays flat at baseline and motivational spark fades. Finally, if a user taps an alert expecting an exciting message only to find nothing (**−RPE**), dopamine firing dips **below baseline**, registering disappointment and recalibrating future expectations.",
        markScheme: [
          {
            point: "Accurately explains +RPE (actual > expected triggers sharp phasic VTA–NAc dopamine burst driving approach/learning).",
            keywords: ["burst", "vta", "nac", "mesolimbic", "exceeds", "unexpected"],
          },
          {
            point: "Explains cue transfer accurately (phasic dopamine burst shifts backward from reward outcome to the predictive notification chime).",
            keywords: ["shifts", "backward", "predictive cue", "chime", "earliest"],
          },
          {
            point: "Explains zero RPE accurately (fully predictable login reward matches expectation, keeping firing flat at baseline so motivational spark fades).",
            keywords: ["baseline", "flat", "equals", "matches", "routine"],
          },
          {
            point: "Explains −RPE accurately (omitted expected reward causes dopamine firing to dip below baseline, signalling disappointment and updating expectations).",
            keywords: ["dip", "below baseline", "omitted", "disappointment", "recalibrat", "updat"],
          },
        ],
        markbands: [
          {
            band: "0",
            marks: [0, 0],
            descriptor: "Response does not meet any descriptor below.",
          },
          {
            band: "1–2",
            marks: [1, 2],
            descriptor:
              "Describes dopamine reward learning vaguely or covers only one or two RPE states without specifying firing direction or cue transfer.",
            indicators: ["Calls dopamine a pleasure chemical", "Omits zero RPE or −RPE firing dip"],
          },
          {
            band: "3–4",
            marks: [3, 4],
            descriptor:
              "Precisely maps +RPE, zero RPE, −RPE, and backward cue transfer onto the notification chime vs predictable daily bonus scenario.",
            indicators: ["Specifies burst, flat baseline, and dip below baseline clearly", "Connects cue transfer directly to instant notification checking"],
          },
        ],
        commonError:
          "Forgetting to specify the exact firing direction (burst vs flat baseline vs dip below baseline) or assuming predictable daily rewards still trigger a strong dopamine burst.",
      },
      {
        id: "7-hl-extensions-p3-q09",
        kind: "written",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Compare and contrast",
        guideRef: "hl-motivation-reward-sdt",
        strategy: "IOAM vs SOAM + Iyengar & Lepper + SDT Autonomy reconciliation",
        question:
          "Compare and contrast **Individual-Oriented Achievement Motivation (IOAM)** and **Socially Oriented Achievement Motivation (SOAM)** (**Yu & Yang, 1994**), and explain how **Iyengar and Lepper (1999)** alongside **SDT's** definition of **Autonomy** reconcile cultural variation with universal psychological needs. [5 marks]",
        marks: 5,
        hints: [
          "State one shared feature (both organize goal-directed persistence and striving for excellence).",
          "Contrast IOAM (self-selected standards, individual mastery) with SOAM (fulfilling expectations and honouring valued in-groups such as family).",
          "Detail Iyengar and Lepper's (1999) Personal Choice vs Mother/Peer Choice vs Experimenter Choice findings across Anglo-American and Asian-American children.",
          "Explain SDT's reconciliation: Autonomy means volitional endorsement (not isolated independence), allowing Autonomy and Relatedness to work synergistically.",
        ],
        modelAnswer:
          "Both **IOAM** and **SOAM** (**Yu & Yang, 1994**) channel sustained effort, goal-directed striving, and pride in achievement. However, they differ sharply in who defines the standard of excellence and whose evaluation holds weight: **IOAM**, emphasized in individualistic contexts, centres on self-selected goals, personal mastery, and individual recognition, whereas **SOAM**, prominent in Confucian-heritage interdependent contexts, centres on meeting the expectations and bringing honour to significant in-groups such as family or community. This cultural contrast was demonstrated experimentally by **Iyengar and Lepper (1999)**: among 7-to-9-year-old children solving anagrams, Anglo-American pupils showed highest intrinsic motivation and performance under **Personal Choice**, whereas Asian-American pupils peaked when their **trusted mother or in-group peers** chose the task (with both groups scoring lower under an unfamiliar experimenter's choice). Crucially, **Self-Determination Theory** reconciles this cross-cultural divergence without abandoning universal needs by clarifying that **Autonomy** means **volitional endorsement** rather than isolated individualism: because Asian-American children willingly endorsed choices made by trusted loved ones, **Autonomy** and **Relatedness** operated together synergistically rather than contradicting each other.",
        markScheme: [
          {
            point: "Identifies a clear similarity between IOAM and SOAM (both organize goal-directed effort, striving, and persistence toward excellence).",
            keywords: ["both", "striving", "persistence", "goal-directed", "effort"],
          },
          {
            point: "Contrasts IOAM (self-selected standards, individual mastery) with SOAM (fulfilling expectations and honouring valued in-groups/family).",
            keywords: ["self-selected", "personal mastery", "honour", "honor", "family", "in-group", "confucian"],
          },
          {
            point: "Accurately details Iyengar and Lepper's (1999) experimental findings across Anglo-American (Personal Choice) and Asian-American (Mother/Peer Choice) children.",
            keywords: ["anagram", "anglo-american", "asian-american", "personal choice", "mother"],
          },
          {
            point: "Notes the Experimenter Choice contrast (neither group peaked under an unfamiliar authority) or cultural moderation of choice.",
            keywords: ["experimenter", "unfamiliar", "divergen", "moderate"],
          },
          {
            point: "Explains SDT's reconciliation: Autonomy is volitional endorsement (not working alone), uniting Autonomy and Relatedness synergistically.",
            keywords: ["volitional", "endorse", "isolated", "relatedness", "synerg"],
          },
        ],
        markbands: [
          {
            band: "0",
            marks: [0, 0],
            descriptor: "Response does not meet any descriptor below.",
          },
          {
            band: "1–2",
            marks: [1, 2],
            descriptor:
              "Defines IOAM and SOAM briefly without a genuine comparison/contrast or omits Iyengar & Lepper's empirical link to SDT Autonomy.",
            indicators: ["Contrast only, no similarity", "Equates Autonomy with working alone"],
          },
          {
            band: "3–4",
            marks: [3, 4],
            descriptor:
              "Clear comparison and contrast of IOAM and SOAM supported by Iyengar & Lepper (1999), with a developing explanation of SDT's Autonomy reconciliation.",
            indicators: ["Accurate Anglo vs Asian-American findings", "Mentions volitional endorsement briefly"],
          },
          {
            band: "5",
            marks: [5, 5],
            descriptor:
              "Thorough, balanced comparison and contrast of IOAM and SOAM integrated seamlessly with Iyengar & Lepper (1999) and SDT's distinction between volitional Autonomy and isolated independence.",
            indicators: ["Explicitly explains synergy of Autonomy and Relatedness", "Addresses Experimenter Choice contrast clearly"],
          },
        ],
        commonError:
          "Writing only differences ('contrast') while ignoring similarities ('compare'), or mistakenly concluding from Iyengar & Lepper (1999) that Autonomy does not exist in Asian cultures.",
      },
      {
        id: "7-hl-extensions-p3-q10",
        kind: "written",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Evaluate",
        guideRef: "hl-motivation-reward-sdt",
        strategy: "Evaluating dual school interventions via Lepper, Sisk, Measurement & Responsibility",
        question:
          "A secondary school experiencing declining exam scores launches two policies simultaneously: (1) paying students cash vouchers for every revision booklet completed, and (2) replacing after-school tutoring with a one-hour 'growth mindset' assembly. Evaluate both policies using **Lepper et al. (1973)**, **Sisk et al. (2018)**, and the Core Concepts of **Measurement** and **Responsibility**. [6 marks]",
        marks: 6,
        hints: [
          "Evaluate Policy 1 (cash vouchers) using Cognitive Evaluation Theory / Lepper et al. (1973): risk of overjustification for already-motivated learners vs possible short-term external uptake for amotivated pupils.",
          "Evaluate Policy 2 (mindset assembly replacing tutoring) using Sisk et al.'s (2018) meta-analysis (r ≈ 0.10, d ≈ 0.08 overall, yet stronger benefits for at-risk / lower-SES pupils).",
          "Apply Measurement explicitly: tiny average mindset effect size and weak operationalization of 'completed booklets' (quantity vs deep mastery).",
          "Apply Responsibility explicitly: replacing tutoring with mindset slogans individualizes structural disadvantage and blames under-resourced students.",
        ],
        modelAnswer:
          "Evaluating Policy 1, offering expected, tangible cash vouchers per revision booklet may generate short-term compliance among amotivated pupils via external regulation, yet **Lepper, Greene, and Nisbett (1973)** and **Self-Determination Theory** warn that expected controlling rewards trigger the **overjustification effect**, thwarting **Autonomy** and depressing voluntary study among previously interested learners once vouchers cease. From a **Measurement** perspective, counting completed booklets also rewards shallow surface completion rather than genuine conceptual mastery or Competence. Evaluating Policy 2, **Dweck's growth mindset** framework highlights adaptive mastery goals, yet **Sisk et al.'s (2018)** meta-analysis across 273 effect sizes (`N > 365,000`) found a weak overall correlation with grades (`r ≈ 0.10`, ~1% variance) and tiny average intervention gains (`d ≈ 0.08`), demonstrating under **Measurement** that a lone one-hour assembly cannot deliver large universal exam jumps. Although Sisk et al. did identify meaningfully larger gains for **academically at-risk and lower-SES students**, cutting material tutoring to fund mindset talks violates ethical **Responsibility**: it individualizes structural inequality, implying disadvantaged students fail through insufficient effort while removing tangible scaffolding. An evidence-based alternative would retain tutoring resources, replace controlling vouchers with **informational mastery feedback**, and embed targeted mindset coaching specifically to support at-risk learners.",
        markScheme: [
          {
            point: "Evaluates cash vouchers via Lepper et al. (1973) / SDT overjustification effect (thwarting Autonomy once expected tangible rewards stop), while noting any nuanced short-term external compliance.",
            keywords: ["overjustification", "autonomy", "controlling", "expected", "external regulation"],
          },
          {
            point: "Applies Measurement critique to Policy 1 (counting completed booklets measures surface quantity rather than genuine mastery/learning).",
            keywords: ["surface", "quantity", "shallow", "mastery", "completion"],
          },
          {
            point: "Applies Sisk et al. (2018) quantitative evidence (273 effect sizes, r ≈ 0.10 / ~1% variance, d ≈ 0.08 overall) to show modest average impact of mindset assemblies.",
            keywords: ["0.10", "0.08", "273", "meta-analysis", "tiny", "weak"],
          },
          {
            point: "Includes key subgroup nuance from Sisk et al. (2018): meaningfully larger gains for academically at-risk and lower-SES students.",
            keywords: ["at-risk", "at risk", "lower-ses", "ses", "disadvantaged"],
          },
          {
            point: "Applies ethical Responsibility incisively: cutting tutoring for mindset slogans individualizes structural barriers and blames under-resourced learners.",
            keywords: ["structural", "inequality", "individualiz", "blam", "scaffolding"],
          },
          {
            point: "Synthesizes a balanced evidence-based recommendation (combining material tutoring, informational feedback supporting Competence, and targeted mindset support).",
            keywords: ["informational", "competence", "alternative", "supplement", "targeted"],
          },
        ],
        markbands: [
          {
            band: "0",
            marks: [0, 0],
            descriptor: "Response does not reach a standard described by the descriptors below.",
          },
          {
            band: "1–2",
            marks: [1, 2],
            descriptor:
              "Describes overjustification or mindset generally with minimal empirical detail and assertion-only references to Measurement or Responsibility.",
            indicators: ["No Sisk et al. statistics", "Evaluates only one of the two policies thoroughly"],
          },
          {
            band: "3–4",
            marks: [3, 4],
            descriptor:
              "Clear evaluation of both school policies grounded in Lepper et al. (1973) and Sisk et al. (2018), applying Measurement and Responsibility with partial nuance.",
            indicators: ["Cites Sisk et al. effect sizes", "Links tutoring cuts to structural Responsibility"],
          },
          {
            band: "5–6",
            marks: [5, 6],
            descriptor:
              "Balanced, publication-grade evaluation integrating Lepper et al. (1973), Sisk et al.'s (2018) overall vs at-risk subgroup nuance, Measurement critique, ethical Responsibility, and constructive synthesis.",
            indicators: ["Critiques booklet-count Measurement alongside small d ≈ 0.08", "Proposes evidence-based alternative pairing informational feedback with structural support"],
          },
        ],
        commonError:
          "Rejecting growth mindset completely while forgetting Sisk et al.'s (2018) positive subgroup benefits for lower-SES/at-risk students, or failing to evaluate both policies evenly.",
      },
    ],
  },

  // ===========================================================================
  // WRITTEN PAPER 4: Digital Technology, AI & 3×3×6 HL Synthesis (10 Written Qs)
  // ===========================================================================
  {
    id: "7-hl-extensions-p4",
    title: "Written Paper 4 · Digital Technology, AI & 3×3×6 HL Synthesis",
    level: "HL",
    questions: [
      {
        id: "7-hl-extensions-p4-q01",
        kind: "written",
        level: "HL",
        difficulty: "warmup",
        commandTerm: "Outline",
        guideRef: "hl-technology-cognition-social",
        strategy: "Ward et al. (2017) random allocation, tasks & Brain Drain mechanism",
        question:
          "Outline the experimental procedure and main cognitive finding of **Ward et al.'s (2017)** 'Brain Drain' investigation into silent smartphone presence. [2 marks]",
        marks: 2,
        hints: [
          "Describe the randomly allocated phone-placement conditions (desk face-down vs pocket/bag vs another room) and the cognitive tasks (OSpan and Raven's Matrices).",
          "State the direction of results across conditions and note the steepest drop among high smartphone-dependence participants.",
        ],
        modelAnswer:
          "In **Ward et al. (2017)**, participants were **randomly allocated** to place their silenced smartphone either face-down on the desk, in a pocket/bag, or in **another room** before completing standardized measures of available working memory (**OSpan**) and fluid intelligence (**Raven's Matrices**). Participants performed significantly worse when their phone sat on the desk compared to another room — with the steepest cognitive decline among **high smartphone-dependence** users — because inhibiting the urge to check a salient phone continuously consumed limited central-executive resources.",
        markScheme: [
          {
            point: "Accurately outlines the procedure: random allocation of silenced phone location (desk vs pocket/bag vs another room) paired with working-memory (OSpan) / fluid-intelligence (Raven's Matrices) testing.",
            keywords: ["random", "another room", "desk", "ospan", "raven"],
          },
          {
            point: "Accurately states the main finding and mechanism: desk proximity reduced working memory / fluid intelligence (steepest in high-dependence users) due to inhibitory central-executive drain.",
            keywords: ["worse", "reduced", "dependence", "inhibit", "executive", "salient"],
          },
        ],
        commonError:
          "Claiming that phones buzzed or that participants actively checked messages during Ward et al. (2017) — the key point is that phones were completely silenced and untouched.",
      },
      {
        id: "7-hl-extensions-p4-q02",
        kind: "written",
        level: "HL",
        difficulty: "warmup",
        commandTerm: "Distinguish",
        guideRef: "hl-technology-cognition-social",
        strategy: "Benign vs toxic online disinhibition + Suler's digital affordances",
        question:
          "Distinguish between **benign online disinhibition** and **toxic online disinhibition** (**Suler, 2004**), naming at least **two** digital features that lower everyday social restraints online. [2 marks]",
        marks: 2,
        hints: [
          "Contrast supportive self-disclosure/empathy (benign) with cyberbullying/hostility (toxic).",
          "Name at least two of Suler's structural cues: dissociative anonymity, invisibility, or asynchronicity.",
        ],
        modelAnswer:
          "**Benign online disinhibition** involves lowered social barriers leading to positive openness, such as vulnerable self-disclosure, kindness, or peer support in moderated mental-health forums, whereas **toxic online disinhibition** involves lowered restraints escalating into harsh criticism, aggression, or cyberbullying. Both forms are driven by digital features identified by **Suler (2004)**, including **dissociative anonymity** (separating an online handle from real-world identity), **invisibility** (absence of facial expressions and vocal cues), and **asynchronicity** (delayed replies removing immediate emotional feedback).",
        markScheme: [
          {
            point: "Clearly distinguishes benign disinhibition (positive self-disclosure, empathy, support) from toxic disinhibition (hostility, aggression, cyberbullying).",
            keywords: ["self-disclosure", "empathy", "support", "cyberbullying", "hostil", "aggression"],
          },
          {
            point: "Names at least two accurate digital features from Suler (2004): dissociative anonymity, invisibility (missing non-verbal cues), or asynchronicity.",
            keywords: ["anonymity", "invisibility", "asynchronicity"],
          },
        ],
        commonError:
          "Defining online disinhibition exclusively as cyberbullying while ignoring benign self-disclosure, or naming only anonymity without mentioning invisibility or asynchronicity.",
      },
      {
        id: "7-hl-extensions-p4-q03",
        kind: "written",
        level: "HL",
        difficulty: "core",
        commandTerm: "Explain",
        guideRef: "hl-technology-cognition-social",
        strategy: "Active vs passive use exposing raw screen-time Measurement flaw",
        question:
          "Explain how **Verduyn et al.'s (2015)** distinction between **passive** and **active** social-media use exposes a **Measurement** flaw in research that records only total daily 'screen hours'. [3 marks]",
        marks: 3,
        hints: [
          "Explain what passive use entails and name the mediating psychological mechanism (upward social comparison and envy).",
          "Explain what active use entails and how it can support social connectedness.",
          "State explicitly why collapsing both opposing modes into a single 'total screen hours' score weakens construct validity under Measurement.",
        ],
        modelAnswer:
          "Using experimental and experience-sampling methods, **Verduyn et al. (2015)** demonstrated that **passive use** — silently scrolling through curated feeds without interacting — reliably lowers affective well-being by triggering **upward social comparison** and envy. By contrast, **active use** — directly messaging close friends or engaging in reciprocal social exchange — can sustain or strengthen **social connectedness** and positive mood. Recording only undifferentiated total 'screen hours' therefore commits a serious **Measurement** (construct validity) flaw: it lumps psychologically opposite activities into one crude number, washing out real mechanisms and producing noisy, misleading correlations.",
        markScheme: [
          {
            point: "Explains passive social-media use and its specific affective mechanism (upward social comparison and envy lowering well-being).",
            keywords: ["scrolling", "upward social comparison", "envy", "curated", "lowers"],
          },
          {
            point: "Explains active social-media use (direct messaging / reciprocal interaction) sustaining social connectedness.",
            keywords: ["messaging", "direct", "connectedness", "reciprocal", "friends"],
          },
          {
            point: "Links clearly to Measurement / construct validity: collapsing psychologically opposite behaviours into one raw 'screen hours' total obscures true effects.",
            keywords: ["construct validity", "undifferentiated", "opposite", "crude", "lumps", "obscur"],
          },
        ],
        commonError:
          "Describing passive vs active use simply as 'bad vs good' without naming upward social comparison and envy or linking back to construct validity under Measurement.",
      },
      {
        id: "7-hl-extensions-p4-q04",
        kind: "written",
        level: "HL",
        difficulty: "core",
        commandTerm: "Evaluate",
        guideRef: "hl-technology-cognition-social",
        strategy: "Critiquing temporal validity (Change) & practical significance (Measurement)",
        question:
          "A school principal bans all collaborative classroom laptops after reading a 2011 study of desktop social-networking sites alongside a cross-sectional survey reporting `r = −0.06, p < 0.001` between screen time and teen well-being. Critique the principal's evidence using **Change** and **Measurement**. [3 marks]",
        marks: 3,
        hints: [
          "Under Change, critique the temporal validity of applying a 2011 desktop social-media study to 2027 collaborative classroom devices.",
          "Under Measurement, calculate R² = (−0.06)² × 100% = 0.36% to contrast tiny practical impact with statistical significance driven by large N.",
          "Add the Measurement construct flaw of conflating passive social browsing with active educational collaboration (Verduyn et al., 2015).",
        ],
        modelAnswer:
          "Under **Change**, citing a 2011 study of desktop social networking suffers from weak **temporal validity**: digital platforms, classroom workflows, and adolescent device habits have evolved dramatically over the intervening years, so historical social-network findings do not generalize reliably to modern collaborative laptops. Under **Measurement**, squaring `r = −0.06` yields `R² = 0.0036`, meaning screen time explains just **0.36%** of variance in teen well-being — a negligible practical effect whose `p < 0.001` reflects huge sample size rather than major harm (**Orben & Przybylski, 2019**). Furthermore, banning collaborative laptops commits a construct-validity **Measurement** error by conflating passive social scrolling with active educational collaboration (**Verduyn et al., 2015**), while also ignoring that cross-sectional surveys cannot establish causation.",
        markScheme: [
          {
            point: "Applies Change to critique poor temporal validity / technological obsolescence of generalizing a 2011 desktop social-networking study to current classroom laptops.",
            keywords: ["temporal validity", "obsolesc", "evolved", "historical", "generalize"],
          },
          {
            point: "Applies Measurement quantitatively: computes R² = 0.36% (from r = −0.06) to distinguish tiny practical significance from p < 0.001 caused by huge N.",
            keywords: ["0.36", "0.0036", "practical", "sample size", "orben"],
          },
          {
            point: "Identifies the construct-validity Measurement flaw of conflating passive social-media use with active educational collaboration (Verduyn et al., 2015).",
            keywords: ["conflat", "passive", "active", "construct", "verduyn"],
          },
        ],
        commonError:
          "Accepting p < 0.001 as strong evidence of harm or forgetting to square r = −0.06 when calculating variance explained (mistakenly writing 6% instead of 0.36%).",
      },
      {
        id: "7-hl-extensions-p4-q05",
        kind: "written",
        level: "HL",
        difficulty: "core",
        commandTerm: "Explain",
        guideRef: "hl-technology-cognition-social",
        strategy: "Specification Curve Analysis reducing Bias & benchmark policy framing",
        question:
          "Explain how **Orben and Przybylski (2019)** used **Specification Curve Analysis** to address researcher **Bias**, and discuss why comparing digital technology's ~0.4% variance to everyday benchmarks reframes adolescent mental-health policy. [4 marks]",
        marks: 4,
        hints: [
          "Specify the scale of Orben and Przybylski (2019): three large UK/US datasets (N = 355,358 adolescents).",
          "Explain how Specification Curve Analysis tests hundreds of thousands of defensible analytical models to curb cherry-picking / analytical flexibility (Bias).",
          "Explain the benchmark comparison (~0.4% variance ≈ eating potatoes, and smaller than wearing glasses, far smaller than bullying, sleep loss, or family conflict).",
          "Discuss the policy takeaway: shifting from simplistic total-screen-time panic toward targeted high-impact factors (bullying, sleep, passive feeds, family support).",
        ],
        modelAnswer:
          "In huge adolescent survey datasets (such as the three UK and US cohorts totalling **N = 355,358** analysed by **Orben & Przybylski, 2019**), researchers face hundreds of choices over which screen-time items, well-being scales, and control variables to include — creating scope for analytical cherry-picking (**Bias**). **Specification Curve Analysis** counters this researcher flexibility by systematically running hundreds of thousands of theoretically defensible model combinations and plotting the entire distribution of results, revealing a median digital-technology variance share of only **~0.4%**. Benchmarking this tiny figure against benign everyday variables — roughly equivalent to **eating potatoes** and smaller than **wearing glasses**, yet dwarfed by **peer bullying**, **sleep deprivation**, or **family conflict** — exposes how raw `p < 0.001` headlines exaggerate practical impact. For public policy, this reframing redirects finite school and health resources away from blanket moral panic over total screen hours toward higher-impact protections such as anti-bullying programs, healthy sleep routines, and regulating harmful algorithmic feeds.",
        markScheme: [
          {
            point: "Accurately states the dataset scope and explains why large survey datasets invite analytical cherry-picking / researcher degrees of freedom (Bias).",
            keywords: ["355,358", "355358", "cherry-picking", "flexibility", "degrees of freedom", "control variables"],
          },
          {
            point: "Explains how Specification Curve Analysis curbs Bias by systematically running hundreds of thousands of defensible analytical models to find the ~0.4% median variance.",
            keywords: ["hundreds of thousands", "defensible", "median", "distribution", "0.4"],
          },
          {
            point: "Explains the everyday benchmark comparison (eating potatoes / wearing glasses vs bullying, sleep deprivation, or family conflict) to contextualize practical effect size.",
            keywords: ["potatoes", "glasses", "bullying", "sleep", "family conflict"],
          },
          {
            point: "Discusses how this reframes policy away from blanket screen-time panic toward high-impact modifiable drivers (bullying, sleep, targeted algorithmic risks).",
            keywords: ["moral panic", "resources", "anti-bullying", "algorithmic", "redirect", "targeted"],
          },
        ],
        markbands: [
          {
            band: "0",
            marks: [0, 0],
            descriptor: "Response does not reach a standard described by the descriptors below.",
          },
          {
            band: "1–2",
            marks: [1, 2],
            descriptor:
              "Mentions Orben & Przybylski's ~0.4% result or potato comparison without explaining how Specification Curve Analysis counters Bias or how it informs policy.",
            indicators: ["No explanation of analytical flexibility", "Generic policy opinion"],
          },
          {
            band: "3–4",
            marks: [3, 4],
            descriptor:
              "Clear explanation of Specification Curve Analysis curbing analytical Bias across N = 355,358, linked thoughtfully to everyday benchmarks and evidence-based policy reframing.",
            indicators: ["Contrasts ~0.4% against bullying/sleep/family conflict", "Avoids both moral panic and complacent dismissal of targeted online harms"],
          },
        ],
        commonError:
          "Describing Specification Curve Analysis as an experiment that proved screens are harmless, rather than an analytical safeguard against cherry-picking in large observational datasets.",
      },
      {
        id: "7-hl-extensions-p4-q06",
        kind: "written",
        level: "HL",
        difficulty: "core",
        commandTerm: "Analyse",
        guideRef: "hl-technology-cognition-social",
        strategy: "Balanced cognitive offloading analysis: Sparrow, Camerer & AI deskilling",
        question:
          "Analyse both the cognitive benefits and the cognitive risks of **cognitive offloading** onto search engines and generative-AI tools, referencing **Sparrow, Liu, and Wegner (2011)**, **Camerer et al. (2018)**, and **cognitive deskilling**. [4 marks]",
        marks: 4,
        hints: [
          "Define cognitive offloading and outline its practical benefit (freeing internal working memory via an external transactive memory system).",
          "Apply Sparrow et al. (2011): saved vs erased trivia facts shifted encoding from fact content to retrieval folder locations.",
          "Include replication nuance from Camerer et al. (2018): Experiment 1 word-priming did not cleanly replicate (scientific Change / Measurement).",
          "Analyse the specific risk with generative AI: uncritical offloading of synthesis and reasoning promotes cognitive deskilling and weak internal retention.",
        ],
        modelAnswer:
          "**Cognitive offloading** — using external digital tools to reduce internal cognitive demand — offers clear efficiency benefits by freeing scarce working-memory capacity for higher-order problem solving while expanding access to vast external knowledge. **Sparrow, Liu, and Wegner (2011)** illustrated this reorganization in the 'Google effect': participants who expected typed trivia statements to be **saved** recalled fewer facts internally than those expecting files to be **erased**, yet remembered *which folder* stored the information better, showing digital tools operate as a **transactive memory system**. However, HL evaluation requires noting **Camerer et al.'s (2018)** Social Sciences Replication Project, in which Sparrow's Experiment 1 (computer-term word-priming reaction times) did **not** cleanly replicate — underscoring scientific self-correction (**Change**) and the need for rigorous **Measurement** of subtle digital-memory effects. Looking forward to generative AI, the central risk shifts from forgetting isolated trivia to **cognitive deskilling**: when users uncritically outsource summarizing, essay reasoning, or clinical reflection to AI tools, they bypass deep semantic encoding and risk eroding independent analytical capabilities.",
        markScheme: [
          {
            point: "Identifies genuine cognitive benefits of offloading (reducing internal cognitive load, freeing working memory, accessing external transactive memory).",
            keywords: ["working memory", "load", "efficiency", "transactive memory", "higher-order"],
          },
          {
            point: "Accurately applies Sparrow et al. (2011) saved vs erased trivia findings (fewer facts recalled, stronger folder-location memory).",
            keywords: ["saved", "erased", "trivia", "folder", "where"],
          },
          {
            point: "Integrates replication nuance from Camerer et al. (2018) on Experiment 1 non-replication and scientific self-correction (Change / Measurement).",
            keywords: ["replication", "experiment 1", "priming", "self-correction", "change"],
          },
          {
            point: "Analyses cognitive deskilling risk from uncritically offloading deeper reasoning/synthesis onto generative AI.",
            keywords: ["deskilling", "uncritically", "outsourc", "reasoning", "deep", "erod"],
          },
        ],
        markbands: [
          {
            band: "0",
            marks: [0, 0],
            descriptor: "Response does not reach a standard described by the descriptors below.",
          },
          {
            band: "1–2",
            marks: [1, 2],
            descriptor:
              "One-sided view focusing solely on memory loss or describing Sparrow et al. (2011) without Camerer et al.'s replication check or AI deskilling.",
            indicators: ["Omits Camerer et al. (2018)", "No balance of benefits vs risks"],
          },
          {
            band: "3–4",
            marks: [3, 4],
            descriptor:
              "Balanced analysis weighing transactive-memory efficiency against generative-AI cognitive deskilling, anchored in Sparrow et al. (2011) and Camerer et al. (2018).",
            indicators: ["Distinguishes subtle Experiment 1 non-replication from offloading generally", "Links generative AI explicitly to cognitive deskilling"],
          },
        ],
        commonError:
          "Treating cognitive offloading purely as 'technology making brains lazy' without acknowledging adaptive transactive memory benefits or Camerer et al.'s (2018) replication nuance.",
      },
      {
        id: "7-hl-extensions-p4-q07",
        kind: "written",
        level: "HL",
        difficulty: "core",
        commandTerm: "Evaluate",
        guideRef: "hl-synthesizing-extensions",
        strategy: "Methodological trade-off: randomized lab vs large-scale correlational designs",
        question:
          "Evaluate the methodological trade-off between **randomized laboratory experiments** (such as **Ward et al., 2017** or **Hong et al., 2000**) and **large-scale correlational or quasi-experimental studies** (such as **Ophir et al., 2009** or **Orben & Przybylski, 2019**) using **Causality** and **Measurement**. [4 marks]",
        marks: 4,
        hints: [
          "Explain how randomized lab designs (Ward / Hong) maximize internal Causality through random allocation and controlled manipulation.",
          "Evaluate the Measurement / ecological validity trade-off of sterile lab rooms, brief priming tasks, and university samples.",
          "Explain how large-scale observational studies (Orben / Ophir) capture naturalistic real-world habits across massive cohorts, yet struggle with Causality (reverse causality, self-selection, third variables).",
          "Conclude with why HL research triangulates both designs rather than relying on one alone.",
        ],
        modelAnswer:
          "Randomized laboratory experiments such as **Ward et al. (2017)** (randomly allocating phone location) and **Hong et al. (2000)** (randomly assigning cultural icon primes) deliver strong internal **Causality**: random allocation neutralizes pre-existing individual differences and isolates the manipulated variable as the causal trigger. However, this control creates a **Measurement** trade-off — brief laboratory tasks (OSpan, animated fish clips) in sterile university rooms restrict ecological validity and cannot capture years-long habitual technology or cultural immersion. Conversely, large-scale quasi-experimental and correlational designs like **Ophir et al. (2009)** and **Orben and Przybylski (2019)** (`N = 355,358`) examine authentic everyday media habits at scale, yet face severe **Causality** constraints: they cannot disentangle **reverse causality**, self-selection (e.g. distractible youth gravitating to heavy multitasking), or unmeasured third variables, and frequently rely on blunt self-report **Measurement** such as total screen hours. Consequently, HL psychology achieves strongest validity by triangulating controlled causal experiments with large-scale longitudinal and analytical-robustness studies.",
        markScheme: [
          {
            point: "Explains the Causality strength of randomized lab experiments (Ward et al. / Hong et al.) via random allocation neutralizing confounds.",
            keywords: ["random allocation", "randomly", "isolat", "confound", "internal"],
          },
          {
            point: "Evaluates the Measurement / ecological-validity limitation of sterile laboratory paradigms and brief tasks.",
            keywords: ["ecological validity", "sterile", "brief", "artificial", "university"],
          },
          {
            point: "Evaluates the Causality and Measurement limitations of correlational/quasi-experimental designs (reverse causality, self-selection, third variables, blunt self-reports).",
            keywords: ["reverse causality", "self-selection", "third variable", "self-report", "naturalistic"],
          },
          {
            point: "Synthesizes a reasoned evaluative judgement recommending methodological triangulation across both paradigms.",
            keywords: ["triangulat", "complement", "longitudinal", "both", "together"],
          },
        ],
        markbands: [
          {
            band: "0",
            marks: [0, 0],
            descriptor: "Response does not reach a standard described by the descriptors below.",
          },
          {
            band: "1–2",
            marks: [1, 2],
            descriptor:
              "States generic pros and cons of experiments vs correlations without grounding in the named HL studies or unpacking both Causality and Measurement.",
            indicators: ["Textbook clichés only", "Ignores specific named studies"],
          },
          {
            band: "3–4",
            marks: [3, 4],
            descriptor:
              "Sharp comparative evaluation anchoring Causality and Measurement trade-offs directly in Ward/Hong and Ophir/Orben, culminating in triangulation.",
            indicators: ["Explicitly contrasts random allocation vs self-selection/reverse causality", "Critiques ecological validity alongside self-report operationalization"],
          },
        ],
        commonError:
          "Declaring experiments 'always superior' to large-scale surveys without recognizing that lab tasks cannot ethically or practically replicate years of everyday adolescent digital use.",
      },
      {
        id: "7-hl-extensions-p4-q08",
        kind: "written",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Examine",
        guideRef: "hl-synthesizing-extensions",
        strategy: "3×3×6 synthesis applied to Remote & Hybrid Learning Across Cultures",
        question:
          "Examine how **remote and hybrid learning across cultures** illustrates the FA2027 HL **3 × 3 × 6** architecture, integrating **Biological**, **Cognitive**, and **Sociocultural** mechanisms alongside at least **two** Core Concepts. [5 marks]",
        marks: 5,
        hints: [
          "Biological mechanism: late-night screen engagement causing circadian sleep displacement, impairing daytime alertness and memory consolidation.",
          "Cognitive mechanism: Ophir et al. (2009) media-multitasking switching costs across open tabs/chats and Dweck's mastery vs performance goals (or SDT Competence/Autonomy).",
          "Sociocultural mechanism: Hofstede's high vs low Power Distance interacting with Suler's benign online disinhibition in Q&A chat and help-seeking (avoiding the ecological fallacy!).",
          "Weave at least two explicit Core Concepts (e.g. Perspective, Measurement, Causality) directly into your critique.",
        ],
        modelAnswer:
          "Remote and hybrid classrooms sit directly at the intersection of **Culture**, **Motivation**, and **Technology** across all three core approaches. **Biologically**, late-evening screen coursework and synchronous international calls can trigger circadian **sleep displacement**, reducing restorative sleep needed for memory consolidation and attention (**Twenge et al., 2018**). **Cognitively**, studying on internet-connected laptops invites frequent toggling between lecture videos, messages, and tabs, creating **task-switching reaction-time costs** and poorer distractor filtering (**Ophir et al., 2009**), while learners holding **mastery goals** (**Dweck**) persist better through technical friction than performance-focused peers. **Socioculturally**, students enculturated in higher **Power Distance** contexts may hesitate to interrupt instructors verbally on camera yet ask thoughtful questions via anonymous live text chat due to **benign online disinhibition** (**Suler, 2004**), illustrating how digital tools interact with cultural norms without slipping into the **ecological fallacy**. Evaluating this synthesis via **Perspective** prevents reducing remote-learning struggles solely to biology (screen fatigue) or culture alone, while **Causality** and **Measurement** remind educators that cross-sectional surveys linking heavy remote multitasking to lower grades cannot prove unidirectional causation (**Ophir et al., 2009**) and must measure *active* vs *passive* engagement (**Verduyn et al., 2015**) rather than raw login hours.",
        markScheme: [
          {
            point: "Explains a valid Biological mechanism in remote/hybrid learning (e.g. circadian sleep displacement from late-night screens affecting alertness/consolidation).",
            keywords: ["circadian", "sleep displacement", "restorative", "consolidation", "late-evening", "late-night"],
          },
          {
            point: "Explains a valid Cognitive mechanism (Ophir et al. media multitasking switching costs / distractor filtering and/or mastery vs performance goals / Ward salience).",
            keywords: ["ophir", "switching", "multitask", "distractor", "mastery", "working memory"],
          },
          {
            point: "Explains a valid Sociocultural mechanism (Power Distance interacting with Suler's online disinhibition in help-seeking, while avoiding the ecological fallacy).",
            keywords: ["power distance", "disinhibition", "suler", "ecological fallacy", "help-seeking", "chat"],
          },
          {
            point: "Deploys a first explicit Core Concept analytically (e.g. Perspective integrating all three levels against reductionism, or Measurement distinguishing active vs passive login hours).",
            keywords: ["perspective", "reductionis", "measurement", "active", "passive", "login hours"],
          },
          {
            point: "Deploys a second explicit Core Concept analytically (e.g. Causality noting correlational multitasking limits, or Change/Responsibility in hybrid access).",
            keywords: ["causality", "correlational", "unidirectional", "responsibility", "change"],
          },
        ],
        markbands: [
          {
            band: "0",
            marks: [0, 0],
            descriptor: "Response does not reach a standard described by the descriptors below.",
          },
          {
            band: "1–2",
            marks: [1, 2],
            descriptor:
              "Describes online learning challenges generally, addressing only one or two approaches without empirical grounding or Core Concept analysis.",
            indicators: ["Everyday opinion on Zoom fatigue", "Drops Core Concept names without unpacking"],
          },
          {
            band: "3–4",
            marks: [3, 4],
            descriptor:
              "Integrates Biological, Cognitive, and Sociocultural mechanisms accurately with named studies and applies at least one Core Concept effectively.",
            indicators: ["Accurate links to Ophir, Suler, and sleep displacement", "Developing second Core Concept critique"],
          },
          {
            band: "5",
            marks: [5, 5],
            descriptor:
              "Cohesive 3×3×6 HL examination synthesizing Biological, Cognitive, and Sociocultural mechanisms across Culture, Motivation, and Technology with two sharp Core Concept evaluations.",
            indicators: ["Avoids ecological fallacy when discussing Power Distance", "Substantively unpacks Perspective, Causality, and/or Measurement"],
          },
        ],
        commonError:
          "Treating high Power Distance as an automatic stereotype for all East Asian remote learners (committing the ecological fallacy) or forgetting to include a Biological mechanism.",
      },
      {
        id: "7-hl-extensions-p4-q09",
        kind: "written",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Discuss",
        guideRef: "hl-synthesizing-extensions",
        strategy: "Ethical Responsibility of gamified apps & social feeds (Berridge + SDT + 2 Core Concepts)",
        question:
          "Discuss the ethical **Responsibility** of technology companies designing **gamified educational apps and social-media feeds** for adolescents, integrating **Berridge and Robinson (1998)**, **Self-Determination Theory**, and at least **two** additional FA2027 Core Concepts. [6 marks]",
        marks: 6,
        hints: [
          "Biological mechanism: link variable-ratio loot chests/likes to Schultz +RPE and Berridge & Robinson's (1998) dissociation of dopamine 'wanting' from opioid 'liking'.",
          "Cognitive mechanism: apply SDT (controlling streak warnings shifting users to external/introjected regulation and risking Lepper's overjustification).",
          "Responsibility analysis: critique manipulative dark-pattern design, protection of adolescent autonomy, and youth data privacy.",
          "Integrate two additional Core Concepts (e.g. Causality via bidirectional loops / Ward random allocation, Measurement via Orben's ~0.4% vs Verduyn's active/passive nuance, or Change via temporal evolution of feeds).",
        ],
        modelAnswer:
          "Gamified study platforms and social-media feeds increasingly rely on variable-ratio rewards (mystery chests, unpredictable 'likes') and streak-loss alerts that raise profound ethical **Responsibility** concerns when aimed at adolescents. Biologically, **Schultz et al. (1997)** showed unpredictable outcomes sustain positive **Reward Prediction Error (+RPE)** bursts in the VTA–NAc circuit, while **Berridge and Robinson (1998)** demonstrated that mesolimbic dopamine powers compulsive **'wanting'** independently of opioid-mediated **'liking'**, explaining why teens repeatedly check feeds long after enjoyment fades. Cognitively, under **Self-Determination Theory**, controlling points and anxious streak penalties push learners from intrinsic curiosity toward external or guilt-policed **introjected regulation**, risking the **overjustification effect** (**Lepper et al., 1973**) and eroding genuine **Autonomy** while salient notifications drain working memory (**Ward et al., 2017**). Ethically, **Responsibility** demands that tech designers avoid manipulative **dark patterns**, protect youth **data privacy** and informed consent, and replace coercive streaks with informational mastery feedback supporting **Competence** and healthy **Relatedness** (aligning with cultural **IOAM/SOAM** diversity). Yet balanced HL evaluation requires integrating additional Core Concepts: under **Measurement**, **Orben and Przybylski (2019)** found total screen hours explain only **~0.4%** of teen well-being variance, meaning regulators must target specific high-risk mechanisms — such as **passive upward social comparison** (**Verduyn et al., 2015**) and outrage algorithms — rather than banning helpful active tools; under **Causality**, longitudinal data often reveal **bidirectional loops** where lonely adolescents scroll passively more and feel worse afterwards, while **Change** reminds policymakers that rapidly evolving AI feeds continually outpace older research.",
        markScheme: [
          {
            point: "Integrates Berridge & Robinson (1998) accurately (dopamine incentive salience 'wanting' dissociable from opioid 'liking', driving compulsive checking after enjoyment fades).",
            keywords: ["wanting", "liking", "opioid", "incentive salience", "enjoyment"],
          },
          {
            point: "Integrates SDT accurately (controlling streaks/points shifting users to external/introjected regulation, overjustification, and thwarting Autonomy).",
            keywords: ["introjected", "overjustification", "autonomy", "controlling", "streak"],
          },
          {
            point: "Evaluates ethical Responsibility directly (dark-pattern variable-ratio manipulation, youth data privacy/informed consent, and ethical design alternatives).",
            keywords: ["dark pattern", "dark-pattern", "privacy", "informed consent", "manipulat"],
          },
          {
            point: "Applies a first additional Core Concept substantively (e.g. Measurement contrasting Orben's ~0.4% average with Verduyn's active vs passive use).",
            keywords: ["measurement", "orben", "0.4", "verduyn", "passive", "active"],
          },
          {
            point: "Applies a second additional Core Concept substantively (e.g. Causality via bidirectional loops / Ward random allocation, or Change via rapid algorithmic evolution).",
            keywords: ["causality", "bidirectional", "ward", "change", "temporal"],
          },
          {
            point: "Delivers a balanced, nuanced discussion distinguishing manipulative engagement traps from ethical, Competence/Relatedness-supportive educational tech.",
            keywords: ["competence", "relatedness", "balanced", "informational", "regulator", "alternative"],
          },
        ],
        markbands: [
          {
            band: "0",
            marks: [0, 0],
            descriptor: "Response does not reach a standard described by the descriptors below.",
          },
          {
            band: "1–2",
            marks: [1, 2],
            descriptor:
              "Presents a one-sided opinion on app addiction with vague references to dopamine or SDT and minimal Core Concept evaluation.",
            indicators: ["Calls dopamine a pleasure chemical", "Ignores Orben/Verduyn nuance"],
          },
          {
            band: "3–4",
            marks: [3, 4],
            descriptor:
              "Clearly applies Berridge & Robinson (1998) and SDT to ethical Responsibility in gamified apps, adding developing evaluation via additional Core Concepts.",
            indicators: ["Distinguishes wanting vs liking accurately", "Names dark patterns and privacy"],
          },
          {
            band: "5–6",
            marks: [5, 6],
            descriptor:
              "Sophisticated, balanced HL discussion integrating Berridge & Robinson (1998), SDT, ethical Responsibility, and two well-developed additional Core Concepts (e.g. Measurement & Causality/Change).",
            indicators: ["Avoids moral panic by citing Orben ~0.4% alongside Verduyn's active/passive distinction", "Proposes ethical Competence- and Autonomy-supportive design principles"],
          },
        ],
        commonError:
          "Writing a one-sided anti-technology rant that ignores Orben & Przybylski's (2019) effect-size nuance or forgets to integrate two Core Concepts beyond Responsibility.",
      },
      {
        id: "7-hl-extensions-p4-q10",
        kind: "written",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Evaluate",
        guideRef: "hl-synthesizing-extensions",
        strategy: "M-E-C-S synthesis applied to global AI mental-health chatbots",
        question:
          "Evaluate the global deployment of **AI mental-health chatbots** across culturally diverse populations using the **M-E-C-S** HL synthesis approach, linking **emic idioms of distress**, **WEIRD Bias**, **cognitive offloading**, and ethical **Responsibility**. [6 marks]",
        marks: 6,
        hints: [
          "Structure with M-E-C-S: state Mechanisms, anchor in named Evidence, interrogate through Core Concepts (Bias, Measurement, Responsibility, Perspective), and build cross-extension Synthesis links.",
          "Acknowledge potential benefits first: 24/7 accessibility, low cost, and Suler's benign online disinhibition lowering stigma for initial self-disclosure.",
          "Critique WEIRD training-data Bias (Henrich et al., 2010; Berry imposed etic): chatbots trained on Western text risk misreading emic somatic idioms like *shenjing shuairuo* or *hikikomori*.",
          "Critique Cognitive & Ethical risks: uncritical cognitive offloading of self-reflection (deskilling / poorly calibrated trust) plus Responsibility over youth data privacy, informed consent, and clinical escalation.",
        ],
        modelAnswer:
          "Evaluating global **AI mental-health chatbots** through the **M-E-C-S** cycle reveals sharp tension between scalable access and cross-cultural validity. On the positive side, **benign online disinhibition** (**Suler, 2004**) — driven by anonymity and invisibility — can lower initial stigma so hesitant adolescents disclose stress more openly than in face-to-face clinics, while physiological stress monitoring can prompt early help-seeking (Mechanism + Evidence). However, from a **Bias** and **Measurement** perspective, generative models trained predominantly on **WEIRD** English-language transcripts (**Henrich et al., 2010**) automate a digital **imposed etic** (**Berry, 1969, 1989**): algorithms frequently fail to detect non-Western **emic idioms of distress** such as somatic *shenjing shuairuo* in China or social withdrawal in *hikikomori* in Japan, risking misdiagnosis or culturally tone-deaf advice (Concept Critique). Bridging to cognitive **Technology** mechanisms, relying passively on AI chatbots to summarize feelings and script coping steps encourages **cognitive offloading** of personal reflection, potentially weakening independent emotional self-regulation (**cognitive deskilling**) and inviting poorly calibrated over-trust (Synthesis Link). Finally, **Responsibility** raises urgent safeguards: opaque commercial chatbots threaten **informed consent** and sensitive **data privacy**, cannot guarantee safe crisis escalation, and must never replace human clinicians or systemic mental-health funding. Achieving valid global support therefore requires a **derived-etic** approach co-designed with local clinicians, transparent privacy controls, and human-in-the-loop oversight (**Perspective**).",
        markScheme: [
          {
            point: "Acknowledges realistic benefits with a named mechanism/evidence (e.g. scalability, Suler's benign online disinhibition lowering disclosure stigma, or stress-symptom monitoring).",
            keywords: ["benign", "disinhibition", "suler", "stigma", "access", "scalab"],
          },
          {
            point: "Critiques WEIRD training-data Bias (Henrich et al., 2010) creating a digital imposed etic (Berry) across cultures.",
            keywords: ["henrich", "imposed etic", "berry", "training", "weird"],
          },
          {
            point: "Links explicitly to emic idioms of distress (e.g. shenjing shuairuo, hikikomori, somatic expressions) causing Measurement / diagnostic failures.",
            keywords: ["shenjing", "hikikomori", "somatic", "measurement", "misdiagnos"],
          },
          {
            point: "Synthesizes cognitive offloading of self-reflection, cognitive deskilling, or poorly calibrated user trust as cognitive Technology risks.",
            keywords: ["deskilling", "reflection", "trust", "self-regulation", "passive"],
          },
          {
            point: "Evaluates ethical Responsibility thoroughly (sensitive data privacy, informed consent, crisis safety, not substituting for human/systemic care).",
            keywords: ["privacy", "informed consent", "crisis", "human", "systemic"],
          },
          {
            point: "Concludes with a constructive derived-etic / Perspective synthesis (co-designing with local emic clinicians and human oversight).",
            keywords: ["derived-etic", "derived etic", "co-design", "local", "oversight", "perspective"],
          },
        ],
        markbands: [
          {
            band: "0",
            marks: [0, 0],
            descriptor: "Response does not reach a standard described by the descriptors below.",
          },
          {
            band: "1–2",
            marks: [1, 2],
            descriptor:
              "General discussion of AI chatbots being biased or impersonal without naming emic idioms, cognitive offloading, or structured M-E-C-S evidence.",
            indicators: ["No named studies or emic concepts", "One-sided assertion only"],
          },
          {
            band: "3–4",
            marks: [3, 4],
            descriptor:
              "Clear evaluation integrating WEIRD Bias, emic distress idioms, and ethical Responsibility with named evidence, though cognitive synthesis or balance is only partially developed.",
            indicators: ["Names Henrich/Berry and an emic idiom", "Addresses privacy/safety concerns"],
          },
          {
            band: "5–6",
            marks: [5, 6],
            descriptor:
              "Publication-grade M-E-C-S evaluation weighing benign disinhibition/access against WEIRD imposed-etic Bias, emic Measurement gaps, cognitive offloading/deskilling, and ethical Responsibility, ending with a derived-etic synthesis.",
            indicators: ["Weaves Culture, Motivation/Reflection, and Technology seamlessly", "Links emic idioms directly to derived-etic clinical co-design"],
          },
        ],
        commonError:
          "Focusing only on general AI privacy fears without linking WEIRD training datasets specifically to Berry's imposed etic, local emic idioms of distress, and cognitive offloading of reflection.",
      },
    ],
  },
];

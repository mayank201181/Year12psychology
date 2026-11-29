import type { Paper } from "../../types.ts";

export const morePapers: Paper[] = [
  // ===========================================================================
  // WRITTEN PAPER 3: Core Concepts, Experiments & Survey Design (10 Written Qs)
  // ===========================================================================
  {
    id: "1-concepts-methodology-p3",
    title: "Written Paper 3 — Core Concepts, Experiments & Survey Design",
    level: "SL",
    questions: [
      {
        id: "1-concepts-methodology-p3-q01",
        kind: "written",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "six-core-concepts",
        strategy: "Separate reliability from construct validity under Measurement",
        question:
          "Explain why a psychological measure can display very high test–retest reliability yet still have weak construct validity, illustrating your answer with a concrete example.",
        marks: 2,
        hints: [
          "Define what test–retest reliability checks (consistency over time) versus what construct validity checks (accuracy of measuring the intended psychological construct).",
          "Recall a classic example of a measure that produces nearly identical numbers every time while measuring the wrong trait (such as hat size for intelligence).",
        ],
        modelAnswer:
          "Under **Measurement**, **test–retest reliability** evaluates whether an instrument yields consistent scores across repeated administrations, whereas **construct validity** evaluates whether the instrument actually captures the intended psychological construct. Because a flawed indicator can be **consistently wrong**, measuring human intelligence by **hat size** (or head circumference) achieves roughly 99% test–retest consistency across weeks yet holds zero construct validity for cognitive ability.",
        markScheme: [
          {
            point: "Contrasts reliability (consistency of scores across repeated testing) with construct validity (accurately capturing the intended psychological construct).",
            keywords: ["consistent", "consistency", "intended", "accurately"],
          },
          {
            point: "Provides a concrete example showing a tool can be consistently wrong (e.g. hat size/head circumference for intelligence, word count for creativity, or attendance days for resilience).",
            keywords: ["hat", "head", "consistently wrong", "word count", "attendance"],
          },
        ],
        commonError:
          "Assuming that high reliability automatically guarantees validity, or defining reliability and validity without giving a concrete example showing a consistently flawed measure.",
      },
      {
        id: "1-concepts-methodology-p3-q02",
        kind: "written",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "experiments-surveys",
        strategy: "Contrast pre-existing trait IV vs external natural IV",
        question:
          "Distinguish between a quasi-experiment and a natural experiment, giving one realistic psychological example of each.",
        marks: 2,
        hints: [
          "Focus on what drives the independent variable (IV) in each type: a pre-existing participant trait versus an external real-world event.",
          "Include one concrete example for each (e.g. diagnosed clinical groups vs a sudden national school policy change).",
        ],
        modelAnswer:
          "In a **quasi-experiment**, the independent variable is a **pre-existing participant characteristic** that researchers cannot ethically or practically randomly allocate — for example, comparing vigilance reaction times between adults with diagnosed insomnia and healthy sleepers. By contrast, in a **natural experiment**, the independent variable shifts due to an **external real-world event outside the researcher's control** — for example, measuring adolescent classroom attention before and after a government unexpectedly enacts a nationwide school smartphone ban.",
        markScheme: [
          {
            point: "Defines a quasi-experiment as using a pre-existing participant trait/characteristic that cannot be randomly allocated, with a relevant example (e.g. clinical diagnosis, age, bilingualism).",
            keywords: ["pre-existing", "trait", "characteristic", "insomnia", "diagnosis", "bilingual"],
          },
          {
            point: "Contrasts a natural experiment as an external environmental or policy shift occurring outside the researcher's control, with a relevant example (e.g. policy reform, disaster, TV introduction).",
            keywords: ["external", "outside", "policy", "ban", "disaster", "naturally"],
          },
        ],
        commonError:
          "Using 'quasi-experiment' and 'natural experiment' interchangeably, or wrongly claiming a field experiment where the researcher manipulates the IV is a natural experiment.",
      },
      {
        id: "1-concepts-methodology-p3-q03",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Apply",
        guideRef: "experiments-surveys",
        strategy: "Operationalise IV & DV precisely + justify double-blind control",
        question:
          "A Class Practical investigates whether drinking peppermint tea improves short-term numerical recall compared with warm water. Operationalise both the IV and the DV, and explain how a double-blind procedure would strengthen internal validity.",
        marks: 3,
        hints: [
          "Make the IV specify exact volume, temperature, and timing for both beverage conditions.",
          "Make the DV a countable, replicable memory metric with units and a fixed delay.",
          "Explain which *two* distinct biases disappear when both volunteers and the test administrator are kept unaware of beverage allocation.",
        ],
        modelAnswer:
          "**Operationalised IV:** Beverage consumed 15 minutes before testing — either 250 ml of standardised unsweetened peppermint infusion served at 60 °C or 250 ml of plain warm water at 60 °C in opaque lidded cups.\n\n**Operationalised DV:** Total number of digits recalled accurately in exact sequence out of a 15-digit list presented on screen for 30 seconds.\n\n**Double-blind control:** When an independent assistant codes the identical opaque cups so **neither** participants **nor** the researcher administering and scoring recall know who drank tea, the study simultaneously minimises **placebo expectancy / demand characteristics** in participants and **experimenter expectancy bias** (such as subtle encouragement or lenient scoring) in the researcher, strengthening internal validity and **Causality**.",
        markScheme: [
          {
            point: "Operationalises the IV concretely with standardised volume/timing/presentation across both conditions.",
            keywords: ["ml", "minute", "opaque", "standardised", "standardized", "60"],
          },
          {
            point: "Operationalises the DV as an observable, countable score with units and timing (e.g. digits recalled out of 15).",
            keywords: ["digits", "out of", "number of", "score", "seconds", "sequence"],
          },
          {
            point: "Explains double-blind hides allocation from both participants and test administrator, reducing both demand characteristics/placebo expectancy and researcher expectancy bias.",
            keywords: ["neither", "demand characteristics", "placebo", "expectancy", "experimenter"],
          },
        ],
        commonError:
          "Leaving variables vague ('IV: tea vs water; DV: recall') or describing a single-blind procedure where the researcher still knows who received peppermint tea.",
      },
      {
        id: "1-concepts-methodology-p3-q04",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "experiments-surveys",
        strategy: "Diagnose asymmetric carryover + justify matched-pairs for small N",
        question:
          "A teacher plans a Class Practical with 24 students to test whether explicit training in Cornell note-taking improves history fact recall compared with students' usual note-taking. Explain why a counterbalanced repeated-measures design fails here, and justify why a matched-pairs design is preferable to simple independent-measures.",
        marks: 3,
        hints: [
          "Think about the half of students who receive Cornell training first — what happens when they move to the 'usual notes' trial?",
          "Explain how matched-pairs handles baseline memory differences without reusing the same student across both trials.",
          "Link matched-pairs specifically to the small sample size (N = 24).",
        ],
        modelAnswer:
          "A repeated-measures design fails even with AB / BA counterbalancing because teaching Cornell note-taking creates an **asymmetric carryover effect**: once students learn the structured cue-and-summary method in Trial 1, they **cannot unlearn** it when instructed to revert to usual notes in Trial 2, contaminating the control condition.\n\nA **matched-pairs** design resolves this by **pre-testing** all 24 students on baseline recall, pairing similar scorers, and **randomly splitting** each pair into Cornell versus usual note-taking — completely eliminating **order effects**. Because the sample is small (N = 24), simple random allocation in an independent-measures design could still leave one group with stronger baseline recall purely by chance; matching controls this primary **participant variable** confound far more tightly.",
        markScheme: [
          {
            point: "Explains asymmetric carryover — once participants learn Cornell note-taking they cannot unlearn it during the control trial, so counterbalancing fails.",
            keywords: ["unlearn", "carryover", "asymmetric", "contaminat"],
          },
          {
            point: "Explains matched-pairs procedure (pre-testing baseline recall, pairing similar scorers, randomly splitting each pair) and notes it eliminates order effects.",
            keywords: ["pre-test", "baseline", "pair", "randomly", "order effects"],
          },
          {
            point: "Justifies why matched-pairs beats independent-measures for a small sample (N = 24) by curbing uneven baseline participant variables left to chance.",
            keywords: ["participant variable", "small", "chance", "uneven", "individual differences"],
          },
        ],
        commonError:
          "Assuming AB / BA counterbalancing fixes every repeated-measures flaw, or claiming matched-pairs eliminates *all* individual differences between pairs.",
      },
      {
        id: "1-concepts-methodology-p3-q05",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Apply",
        guideRef: "experiments-surveys",
        strategy: "Proportional stratified calculation + non-response bias impact",
        question:
          "An international school has 480 sixth-form students: 192 boarding students and 288 day students. Calculate how many boarding students and how many day students must be selected for a proportional stratified survey sample of 75 students, and explain why a low response rate would still threaten Bias.",
        marks: 3,
        hints: [
          "Apply {{n_stratum = (N_stratum / N_total) * n_sample}} separately for boarding (192 / 480) and day (288 / 480).",
          "Check that your two subgroup counts add up exactly to 75.",
          "Think about *who* bothers to return an optional survey versus who ignores it.",
        ],
        modelAnswer:
          "Using {{n_stratum = (N_stratum / N_total) * n_sample}}:\n- **Boarding students:** {{(192 / 480) * 75 = 0.40 * 75 = 30}} students.\n- **Day students:** {{(288 / 480) * 75 = 0.60 * 75 = 45}} students (check: {{30 + 45 = 75}}).\n\nEven when invited strata mirror the school perfectly, a low response rate invites **non-response bias**: the motivated volunteers who return forms often **differ systematically** (e.g. stronger opinions, lower stress, or higher engagement) from non-responders, distorting **population validity** under **Bias**.",
        markScheme: [
          {
            point: "Correctly calculates 30 boarding students using (192 / 480) × 75.",
            keywords: ["30"],
          },
          {
            point: "Correctly calculates 45 day students using (288 / 480) × 75 (or 75 − 30).",
            keywords: ["45"],
          },
          {
            point: "Explains non-response bias — non-responders often differ systematically from motivated responders, weakening population validity.",
            keywords: ["non-response", "systematically", "differ", "population validity", "motivated"],
          },
        ],
        commonError:
          "Reporting the population percentages (40% and 60%) instead of multiplying by 75, or assuming stratified selection prevents non-response bias automatically.",
      },
      {
        id: "1-concepts-methodology-p3-q06",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Compare and contrast",
        guideRef: "six-core-concepts",
        strategy: "Criterion-by-criterion comparison under the Change concept",
        question:
          "Compare and contrast longitudinal and cross-sectional designs for investigating cognitive **Change** across adolescence (ages 12 to 18).",
        marks: 4,
        hints: [
          "State at least one clear similarity (both chart age-related cognitive patterns without manipulating age experimentally).",
          "Contrast longitudinal tracking of genuine intra-individual trajectories against time, cost, practice effects, and attrition bias.",
          "Contrast cross-sectional speed and zero attrition against generational cohort confounds.",
        ],
        modelAnswer:
          "**Similarity:** Both longitudinal and cross-sectional designs investigate developmental patterns across ages 12 to 18 to explore cognitive **Change**, and because neither randomly allocates biological age, neither alone establishes strict experimental **Causality**.\n\n**Contrasts:** A **longitudinal** design repeatedly assesses the **same cohort** over six years, directly capturing genuine **intra-individual trajectories** (such as executive attention growth) and removing generational cohort confounds; **however**, it is expensive, time-consuming, prone to practice effects from repeated tasks, and vulnerable to selective **attrition (dropout) bias**.\n\n**Conversely**, a **cross-sectional** design compares separate groups of 12-, 15-, and 18-year-olds in a single **snapshot**, making it rapid, inexpensive, and free from participant dropout; **however**, differences between age groups may reflect **generational cohort effects** (such as distinct curricula or technology exposure) rather than true developmental maturation.",
        markScheme: [
          {
            point: "States a valid similarity (both study developmental age patterns and neither manipulates age experimentally to prove Causality).",
            keywords: ["both", "developmental", "causality", "manipulat"],
          },
          {
            point: "Explains longitudinal strength — following the same cohort tracks genuine intra-individual change free from cohort confounds.",
            keywords: ["same", "intra-individual", "trajector", "cohort"],
          },
          {
            point: "Explains longitudinal limitations — slow, costly, vulnerable to participant attrition/dropout bias and repeated-testing practice effects.",
            keywords: ["attrition", "dropout", "expensive", "time-consuming", "practice"],
          },
          {
            point: "Contrasts cross-sectional speed/zero attrition with its core weakness of generational cohort confounds.",
            keywords: ["snapshot", "separate", "generational", "confound", "rapid", "inexpensive"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "Response does not reach a standard described below." },
          {
            band: "1–2",
            marks: [1, 2],
            descriptor: "Basic description of one or both designs with limited direct comparison or missing links to Change.",
            indicators: ["Describes designs in isolated chunks without contrasting attrition vs cohort confounds."],
          },
          {
            band: "3–4",
            marks: [3, 4],
            descriptor: "Clear, balanced comparison explicitly addressing a shared boundary plus direct contrasts on intra-individual tracking, attrition, speed, and cohort confounds.",
            indicators: ["Uses comparative connectives ('both', 'however', 'conversely') anchored directly to adolescent Change."],
          },
        ],
        commonError:
          "Omitting any explicit similarity on a 'Compare and contrast' command term, or swapping cohort effects (cross-sectional) with attrition bias (longitudinal).",
      },
      {
        id: "1-concepts-methodology-p3-q07",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "experiments-surveys",
        strategy: "Weigh ecological realism vs Causality & Responsibility trade-offs",
        question:
          "Evaluate the use of a field experiment rather than a true laboratory experiment to investigate whether soft acoustic music increases prosocial helping in a university café.",
        marks: 4,
        hints: [
          "Strength: highlight authentic natural behaviour, ecological validity, and reduced demand characteristics.",
          "Causality limit: identify uncontrolled extraneous café variables (crowds, rush hour, weather) lowering internal validity and replicability.",
          "Responsibility limit: discuss practical difficulties securing prior informed consent and debriefing passing customers.",
          "Close with a reasoned evaluative judgement.",
        ],
        modelAnswer:
          "**Strengths (Measurement & Bias):** Manipulating acoustic music versus silence directly inside an everyday university café produces high **ecological validity** — customers act naturally without knowing they are in a psychology trial, sharply reducing artificial task effects and **demand characteristics** compared with a laboratory room.\n\n**Limitations (Causality & Responsibility):** Because the researcher cannot tightly standardise **extraneous variables** such as queue length, sudden weather shifts, friend groups, or exam-week stress, **internal validity**, **Causality**, and exact **replicability** are substantially weaker than in a controlled laboratory. Ethically, under **Responsibility**, obtaining prior **informed consent**, guaranteeing a clear **right to withdraw**, and **debriefing** every passing café visitor are far harder than with consenting lab volunteers.\n\n**Overall judgement:** A field experiment is well suited to verifying whether acoustic music matters in authentic social life, but its findings are strongest when **triangulated** with a tightly controlled laboratory experiment that isolates causal mechanisms cleanly.",
        markScheme: [
          {
            point: "Explains primary strength — high ecological validity and natural behaviour with reduced demand characteristics in a real café.",
            keywords: ["ecological validity", "natural", "demand characteristics", "authentic"],
          },
          {
            point: "Explains Causality/Measurement limitation — uncontrolled extraneous café variables (queues, crowds, weather) weaken internal validity and replicability.",
            keywords: ["extraneous", "internal validity", "replicab", "standardis"],
          },
          {
            point: "Explains ethical Responsibility limitation — difficulty obtaining informed consent, right to withdraw, and full debriefing in a busy café.",
            keywords: ["consent", "debrief", "withdraw", "responsibility"],
          },
          {
            point: "Reaches a balanced evaluative judgement weighing the ecological-realism vs internal-validity trade-off (e.g. combining field and lab approaches).",
            keywords: ["overall", "triangulat", "trade-off", "combin", "balanc"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "Response does not reach a standard described below." },
          {
            band: "1–2",
            marks: [1, 2],
            descriptor: "Lists generic lab vs field points without linking clearly to the café scenario or ethical Responsibility.",
          },
          {
            band: "3–4",
            marks: [3, 4],
            descriptor: "Balanced, concept-linked evaluation weighing ecological validity, extraneous confounds, ethical safeguards, and an explicit final judgement.",
          },
        ],
        commonError:
          "Treating field experiments as uncontrolled naturalistic observations (forgetting that the researcher *does* actively manipulate the music IV) or omitting ethical consent/debriefing limits.",
      },
      {
        id: "1-concepts-methodology-p3-q08",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "experiments-surveys",
        strategy: "Link concrete survey safeguards to Bias & Measurement validity",
        question:
          "Explain how combining neutral item wording, reverse-scored Likert statements, and brief open-ended questions strengthens both **Bias** control and **Measurement** validity in a questionnaire on adolescent social-media habits.",
        marks: 4,
        hints: [
          "Address each of the three design features separately and name the specific bias or validity issue it counters.",
          "Remember reverse-scoring specifically targets acquiescence bias ('yea-saying').",
          "Finish by noting one honest limitation that persists even in a well-built survey.",
        ],
        modelAnswer:
          "First, writing **neutral, non-leading statements** and eliminating **double-barrelled** phrasing ensures each item measures one clear attitude without nudging teenagers toward expected answers, directly protecting construct validity (**Measurement**) and wording **Bias**.\n\nSecond, alternating positively framed and **reverse-scored** 5-point Likert items exposes and disrupts **acquiescence bias ('yea-saying')**, catching respondents who habitually tick 'Agree' down the page regardless of item meaning.\n\nThird, adding brief **open-ended questions** generates richer **qualitative depth** explaining *why* adolescents scroll or feel pressured online, offsetting the rigidity of closed scales that force complex experiences into numeric boxes. **Even so**, researchers must acknowledge a continuing **trade-off**: open responses take longer to code and risk lower completion rates, while self-reports still remain vulnerable to **recall error** and **social desirability bias**.",
        markScheme: [
          {
            point: "Explains neutral wording avoids leading/loaded cues and double-barrelled ambiguity, protecting construct validity and wording Bias.",
            keywords: ["leading", "double-barrelled", "construct validity", "nudg", "ambig"],
          },
          {
            point: "Explains reverse-scored Likert items detect and reduce acquiescence bias ('yea-saying').",
            keywords: ["acquiescence", "yea-saying", "habitually", "mechanically"],
          },
          {
            point: "Explains open-ended questions capture qualitative reasons ('why') and nuance that rigid closed scales miss.",
            keywords: ["qualitative", "why", "nuance", "rigid", "depth"],
          },
          {
            point: "Identifies a realistic remaining limitation or trade-off (e.g. slower coding, lower completion rates, recall inaccuracy, or social desirability bias).",
            keywords: ["trade-off", "recall", "social desirability", "completion", "longer"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "Response does not reach a standard described below." },
          {
            band: "1–2",
            marks: [1, 2],
            descriptor: "Describes one or two survey features generally without naming specific biases like acquiescence or double-barrelled flaws.",
          },
          {
            band: "3–4",
            marks: [3, 4],
            descriptor: "Accurately links neutral wording, reverse-scoring, and open items to specific Bias/Measurement gains while acknowledging remaining survey trade-offs.",
          },
        ],
        commonError:
          "Confusing reverse-scored items (controlling acquiescence bias) with anonymity (controlling social desirability bias), or failing to mention the remaining limits of self-reports.",
      },
      {
        id: "1-concepts-methodology-p3-q09",
        kind: "written",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "ethics-unseen-study-paper2",
        strategy: "Paper 2 Section B C–E–I–M critique on Bias & Causality",
        question:
          "**Unseen Study (Paper 2 Section B):** A commercial office-furniture brand emails an online survey to 1,200 staff at three wealthy software companies in California asking: *'How strongly do ergonomic standing desks boost your daily focus and workplace happiness?'* Exactly 180 staff reply (15% response rate), revealing a positive correlation ({{r = +0.52}}) between self-reported standing hours and rated productivity. The company advertises that standing desks cause a 52% productivity gain across all professions. Evaluate this unseen study using the Core Concepts of **Bias** and **Causality**.",
        marks: 5,
        hints: [
          "Follow C–E–I–M: name each Core Concept, quote exact numbers/wording from the stimulus, trace impact, and propose a modification with its trade-off.",
          "Under Bias, spot TWO distinct distortions: the 15% response rate / California software-firm sample AND the leading, double-barrelled wording sponsored by a furniture brand.",
          "Under Causality, unpack why {{r = +0.52}} proves neither causation nor a '52% gain' (reverse causation + third variables).",
        ],
        modelAnswer:
          "**1. Bias — Sampling, Non-Response & Wording:** Drawing exclusively from three wealthy California software firms introduces severe **WEIRD and occupational sampling bias**, while the **15% response rate** (180 of 1,200) creates acute **non-response bias** — enthusiastic desk adopters likely replied disproportionately, making universal claims across 'all professions' unwarranted. Furthermore, the furniture brand's item (*'How strongly do ergonomic standing desks boost your daily focus and workplace happiness?'*) is both **leading/loaded** (presupposing a 'boost') and **double-barrelled** (merging focus and happiness), inflating favourable ratings alongside commercial **confirmation bias**.\n\n**2. Causality — Correlational Misinterpretation:** Because the study relied on a survey with **no manipulated IV**, **no control group**, and **no random allocation**, the positive correlation ({{r = +0.52}}) cannot establish **Causality**. **Reverse causation (bidirectional ambiguity)** could apply (already energetic, productive staff choose to stand more), and **third variables** (such as physical fitness, lighter fatigue, or autonomous job roles) could drive both standing and productivity. Claiming {{r = +0.52}} equals a '52% productivity gain' also grossly misrepresents a correlation coefficient.\n\n**3. Modification & Trade-Off:** Redesign as an **independent-measures field experiment** across diverse occupations (e.g. hospitals, schools, offices), **randomly allocating** stratified participants to standing desks versus standard desks and tracking neutral, operationalised output tasks over 8 weeks. **Trade-off:** While this strongly improves **Causality** and lowers sampling **Bias**, it demands higher financial cost, longer recruitment, and still risks **Hawthorne reactivity** if workers know their productivity is monitored.",
        markScheme: [
          {
            point: "Bias (Sample/Non-response): Quotes California tech firms and 15% response rate (180/1,200), explaining WEIRD/sampling bias and non-response bias restrict population validity.",
            keywords: ["weird", "non-response", "15%", "population validity", "occupational"],
          },
          {
            point: "Bias/Measurement (Wording & Sponsor): Quotes the leading/loaded and double-barrelled item ('boost… focus and happiness') and commercial sponsor bias inflating positive ratings.",
            keywords: ["leading", "loaded", "double-barrelled", "confirmation", "inflating"],
          },
          {
            point: "Causality (Correlational limits): Cites lack of IV manipulation/random allocation, explaining reverse causation/bidirectional ambiguity and plausible third variables (and/or misinterpreting r = +0.52 as 52% gain).",
            keywords: ["reverse causation", "bidirectional", "third variable", "random allocation", "manipulated"],
          },
          {
            point: "Modification: Proposes a concrete randomised controlled experiment across diverse professions using neutral, operationalised productivity metrics.",
            keywords: ["randomly", "experiment", "control", "diverse", "operationalised"],
          },
          {
            point: "Trade-off: Explicitly weighs a realistic limitation of the redesign (e.g. cost, recruitment time, Hawthorne reactivity, or lower ecological realism if moved to a lab).",
            keywords: ["trade-off", "cost", "reactivity", "hawthorne", "time"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "Response does not reach a standard described below." },
          {
            band: "1–2",
            marks: [1, 2],
            descriptor: "Generic criticisms ('correlation ≠ causation', 'small sample') weakly linked to stimulus details, with no evaluated modification.",
          },
          {
            band: "3–4",
            marks: [3, 4],
            descriptor: "Solid stimulus-anchored critique covering Bias and Causality mechanisms, though modification or trade-off is underdeveloped.",
          },
          {
            band: "5",
            marks: [5, 5],
            descriptor: "Complete top-band C–E–I–M evaluation anchoring multiple Bias flaws and Causality mechanisms to stimulus specifics plus a realistic redesign and trade-off.",
          },
        ],
        commonError:
          "Stating 'correlation does not equal causation' as a slogan without naming reverse causation and concrete third variables, or proposing an experimental fix without weighing its trade-off.",
      },
      {
        id: "1-concepts-methodology-p3-q10",
        kind: "written",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Discuss",
        guideRef: "six-core-concepts",
        strategy: "HL synthesis across Bias, Measurement & Perspective in cross-cultural surveys",
        question:
          "Discuss how **Bias**, **Measurement**, and **Perspective** interact when psychologists adapt and interpret standardised questionnaires across diverse cultural populations.",
        marks: 6,
        hints: [
          "Anchor Bias to WEIRD over-representation (Henrich et al., 2010) and ethnocentric universalism.",
          "Anchor Perspective to emic vs imposed-etic assumptions and the ecological fallacy when interpreting national scores.",
          "Anchor Measurement to semantic equivalence via back-translation and cultural differences in Likert anchor interpretation.",
          "Synthesise a balanced conclusion recommending emic–etic integration with realistic resource trade-offs.",
        ],
        modelAnswer:
          "Cross-cultural survey research illustrates how **Bias**, **Measurement**, and **Perspective** are deeply intertwined rather than isolated problems.\n\nFirst, under **Bias**, Henrich, Heine, and Norenzayan (2010) demonstrated that roughly 96% of participants in leading psychology journals came from **WEIRD** (Western, Educated, Industrialised, Rich, Democratic) populations representing about 12% of humanity. When questionnaires developed on Western undergraduates are exported globally, **Perspective** is threatened by an **imposed-etic fallacy**: assuming culture-specific constructs (such as individualistic coping or British idioms) are universal standards, and mislabelling culturally distinct interdependent behaviours as deficits.\n\nSecond, exporting items directly compromises **Measurement** construct validity. Literal word-for-word translation distorts emotional idioms, so rigorous cross-cultural teams employ **back-translation** — having independent bilinguals translate items into target languages and back into English to verify **semantic equivalence**. Even with accurate translation, cultural response styles vary: anchors like 'Strongly Agree' or 'Frequently' carry different norms across societies, limiting direct mean comparisons.\n\nThird, interpreting cross-cultural survey averages risks the **ecological fallacy** — erroneously assuming that because a country scores high on national collectivism, any specific **individual** from that culture automatically prefers group harmony over autonomy, erasing huge within-culture diversity (**Bias** & **Perspective**).\n\n**Evaluation & Synthesis:** Rather than abandoning cross-cultural measurement altogether, top-level psychological practice combines **emic** groundwork (local interviews uncovering indigenous meanings) with back-translated surveys (**methodological pluralism / triangulation**). Although this demands greater time, bilingual expertise, and funding (**trade-off**), it yields far stronger construct validity and culturally responsible knowledge.",
        markScheme: [
          {
            point: "Explains WEIRD sampling Bias (Henrich et al., 2010 — ~96% Western samples from ~12% of humanity) restricting universal claims.",
            keywords: ["weird", "henrich", "western", "universal", "96%"],
          },
          {
            point: "Explains imposed-etic Perspective fallacy — exporting Western constructs uncritically and mislabelling local norms as deficits.",
            keywords: ["imposed-etic", "imposed etic", "ethnocentric", "deficit", "interdependent"],
          },
          {
            point: "Explains Measurement equivalence via back-translation by independent bilinguals to safeguard semantic and construct validity.",
            keywords: ["back-translation", "back translation", "semantic", "construct validity", "bilingual"],
          },
          {
            point: "Explains cultural response-style / Likert-anchor differences or emic construct adaptation limiting naive cross-national score comparisons.",
            keywords: ["anchor", "response", "emic", "idiom", "indigenous"],
          },
          {
            point: "Explains the ecological fallacy — warning against inferring an individual's traits from a national cultural average.",
            keywords: ["ecological fallacy", "individual", "within-culture", "national", "average"],
          },
          {
            point: "Provides a balanced synthesis recommending emic–etic integration / methodological triangulation while weighing time and funding trade-offs.",
            keywords: ["triangulat", "pluralism", "trade-off", "funding", "bilingual"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "Response does not reach a standard described below." },
          {
            band: "1–2",
            marks: [1, 2],
            descriptor: "Descriptive remarks about cultural differences with minimal reference to Bias, Measurement, or Perspective concepts.",
          },
          {
            band: "3–4",
            marks: [3, 4],
            descriptor: "Explains key concepts (WEIRD, imposed etic, back-translation) accurately, though ecological fallacy or balanced synthesis is limited.",
          },
          {
            band: "5–6",
            marks: [5, 6],
            descriptor: "Cohesive HL discussion integrating WEIRD Bias, imposed-etic Perspective, back-translation Measurement equivalence, ecological fallacy, and reasoned emic–etic synthesis with trade-offs.",
          },
        ],
        commonError:
          "Treating language translation as the *only* cross-cultural problem while omitting imposed-etic constructs, Likert anchor norms, and the ecological fallacy.",
      },
    ],
  },

  // ===========================================================================
  // WRITTEN PAPER 4: Interviews, Observations, Ethics & Paper 2 Evaluation (10 Written Qs)
  // ===========================================================================
  {
    id: "1-concepts-methodology-p4",
    title: "Written Paper 4 — Interviews, Observations, Ethics & Paper 2 Evaluation",
    level: "SL",
    questions: [
      {
        id: "1-concepts-methodology-p4-q01",
        kind: "written",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "interviews-observations",
        strategy: "Contrast event sampling vs time sampling with matched behaviours",
        question:
          "Distinguish between event sampling and time sampling in a structured observation, stating one type of behaviour best suited to each rule.",
        marks: 2,
        hints: [
          "Compare tallying *every single occurrence* versus checking only at *fixed intervals* (e.g. every 30 seconds).",
          "Match one rule to infrequent discrete acts and the other to continuous ongoing behaviours.",
        ],
        modelAnswer:
          "**Event sampling** tallies every single occurrence of a clearly defined target act throughout the observation session, making it best suited to **infrequent, discrete behaviours** such as spontaneously helping a stranger drop leaflets. By contrast, **time sampling** records whichever behaviour is occurring only at **fixed time intervals** (for instance, every 30 seconds), making it best suited to **continuous behaviours** like classroom on-task attention — though brief acts happening between checkpoints may be missed.",
        markScheme: [
          {
            point: "Defines event sampling as tallying every occurrence of a target act and matches it to infrequent, discrete behaviours (with example).",
            keywords: ["every", "occurrence", "discrete", "infrequent", "rare"],
          },
          {
            point: "Contrasts time sampling as recording behaviour at fixed time intervals and matches it to continuous behaviours (noting brief acts between intervals may be missed).",
            keywords: ["fixed", "interval", "continuous", "between", "missed"],
          },
        ],
        commonError:
          "Confusing observational recording rules (event vs time sampling) with participant recruitment techniques (random, stratified, or convenience sampling).",
      },
      {
        id: "1-concepts-methodology-p4-q02",
        kind: "written",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "ethics-unseen-study-paper2",
        strategy: "Draw exact boundary between anonymity and confidentiality",
        question:
          "Distinguish between anonymity and confidentiality in psychological research, explaining why face-to-face interviews can uphold confidentiality but never true anonymity.",
        marks: 2,
        hints: [
          "Ask whether *the researcher themselves* can connect a response back to a named person.",
          "Explain what replacing names with codes ('Participant 1') actually accomplishes after a live meeting.",
        ],
        modelAnswer:
          "**Anonymity** means that **not even the researcher** can link a specific response to an individual participant (as in unmarked questionnaires placed into a sealed box), whereas **confidentiality** means the researcher knows who participated but protects their identity through **pseudonyms**, secure encrypted storage, and strict non-disclosure. Because a face-to-face interviewer directly meets and **knows** who spoke each quote, changing names in the report ensures **confidentiality**, not true anonymity.",
        markScheme: [
          {
            point: "Clearly distinguishes anonymity (not even the researcher can link data to a person) from confidentiality (identities known to the researcher but protected via pseudonyms/secure storage).",
            keywords: ["not even", "pseudonym", "secure", "non-disclosure", "protected"],
          },
          {
            point: "Applies the distinction to explain that face-to-face interviewers know who spoke during the session, so coding names yields confidentiality rather than anonymity.",
            keywords: ["interviewer", "knows", "meets", "spoke", "session"],
          },
        ],
        commonError:
          "Claiming that assigning pseudonyms like 'Participant A' makes a face-to-face interview completely anonymous.",
      },
      {
        id: "1-concepts-methodology-p4-q03",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Apply",
        guideRef: "interviews-observations",
        strategy: "Three-axis observation classification + IOA (%) calculation & benchmark",
        question:
          "With prior school and student consent, two observers sit visibly in the corner of a busy school canteen — without joining any lunch table — to score 80 thirty-second intervals of phone-free conversation, agreeing independently on 68 intervals. Classify this observation along all three independent dimensions, calculate their percentage inter-observer agreement, and judge whether it meets standard reliability.",
        marks: 3,
        hints: [
          "Check all three axes: everyday canteen (setting), prior consent + visible badges/presence (awareness), sitting apart (role).",
          "Apply {{IOA (%) = (Agreements / Total) * 100}} to 68 out of 80.",
          "Compare your result against psychology's conventional **≥ 80%** benchmark.",
        ],
        modelAnswer:
          "**Three-axis classification:** This is a **naturalistic** (everyday canteen setting), **overt** (prior consent and visible observers), **non-participant** (sitting apart without joining tables) observation.\n\n**Inter-Observer Agreement (IOA):** {{IOA (%) = (68 / 80) * 100 = 0.85 * 100 = 85%}}.\n\n**Reliability judgement:** Because **85% exceeds the conventional ≥ 80% benchmark**, the coding schedule demonstrates acceptable inter-observer reliability under **Measurement** — though reviewing the 12 discordant intervals can still sharpen category boundaries further.",
        markScheme: [
          {
            point: "Correctly classifies all three axes: naturalistic, overt, and non-participant.",
            keywords: ["naturalistic", "overt", "non-participant"],
          },
          {
            point: "Correctly calculates inter-observer agreement as 85% using (68 / 80) × 100.",
            keywords: ["85%", "85"],
          },
          {
            point: "Judges that 85% meets/exceeds the conventional 80% reliability benchmark for Measurement consistency.",
            keywords: ["80%", "exceeds", "benchmark", "acceptable", "above"],
          },
        ],
        commonError:
          "Naming only one axis ('naturalistic') instead of all three independent dimensions, or forgetting to evaluate the percentage against the 80% reliability benchmark.",
      },
      {
        id: "1-concepts-methodology-p4-q04",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Compare and contrast",
        guideRef: "interviews-observations",
        strategy: "Compare shared thematic steps + contrast bottom-up vs top-down coding",
        question:
          "Compare and contrast inductive and deductive thematic analysis when analysing verbatim transcripts from interviews about university transition stress.",
        marks: 3,
        hints: [
          "Start with a shared procedure common to both thematic analysis styles (verbatim transcription, familiarisation, coding, grouping themes).",
          "Contrast bottom-up data-driven discovery (inductive) against top-down theory-driven coding (deductive, e.g. Lazarus & Folkman).",
          "Mention one trade-off of each direction (e.g. deductive may miss unexpected insights).",
        ],
        modelAnswer:
          "**Similarity:** **Both** inductive and deductive thematic analysis begin with **verbatim transcription**, deep text **familiarisation**, systematic initial **coding**, and grouping related codes into overarching qualitative **themes**.\n\n**Contrasts:** **Inductive** thematic analysis works **bottom-up** (data-driven), letting themes emerge organically directly from students' own phrasing without imposing a pre-existing model — ideal for uncovering novel transition stressors, though slower and more open to researcher interpretation. **Conversely**, **deductive** thematic analysis works **top-down** (theory-driven), coding excerpts against an established theoretical **framework** (such as Lazarus & Folkman's primary and secondary appraisal), which tests existing theory efficiently **whereas** it risks overlooking unexpected themes that fall outside pre-set categories.",
        markScheme: [
          {
            point: "Identifies a valid similarity (both use verbatim transcription, familiarisation, generating codes, and grouping codes into themes).",
            keywords: ["both", "transcri", "familiar", "codes", "themes"],
          },
          {
            point: "Explains inductive analysis as bottom-up / data-driven, letting themes emerge organically from participants' own words.",
            keywords: ["bottom-up", "data-driven", "emerge", "organic", "own"],
          },
          {
            point: "Contrasts deductive analysis as top-down / theory-driven against an established framework (and notes trade-off such as overlooking unexpected insights).",
            keywords: ["top-down", "theory-driven", "framework", "established", "overlook"],
          },
        ],
        commonError:
          "Reversing the two terms (calling theory-driven coding inductive) or forgetting to include a similarity on a 'Compare and contrast' question.",
      },
      {
        id: "1-concepts-methodology-p4-q05",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "ethics-unseen-study-paper2",
        strategy: "Define each of Russell & Burch's 3Rs + match concrete neuroscience example",
        question:
          "Explain how Russell and Burch's (1959) 3Rs guide ethical **Responsibility** in biological psychology, providing one concrete research example for each R.",
        marks: 3,
        hints: [
          "Structure cleanly into three distinct points: Replacement, Reduction, and Refinement.",
          "Make sure every single R has both an accurate definition AND a concrete biological-psychology example (e.g. fMRI/modelling, power analysis, enriched caging/analgesia).",
        ],
        modelAnswer:
          "1. **Replacement:** Substituting **non-animal** methodologies wherever scientifically feasible — for example, mapping memory consolidation using non-invasive human **fMRI or EEG** neuroimaging and **computational neural modelling** rather than invasive rodent brain lesions.\n\n2. **Reduction:** **Minimising** the total number of animals required without compromising statistical validity — for example, running formal **statistical power calculations** and reusing shared **open baseline datasets** to shrink a rodent cohort from 60 to 28.\n\n3. **Refinement:** Modifying husbandry, handling, and clinical protocols to minimise pain and distress while improving **welfare** — for example, upgrading cages with **social housing and nesting enrichment**, gentle tunnel-handling, targeted **analgesia**, and strict humane endpoints.",
        markScheme: [
          {
            point: "Explains Replacement (substituting non-animal alternatives) with a concrete example (human fMRI/EEG, computational modelling, or cell cultures).",
            keywords: ["replacement", "non-animal", "fmri", "eeg", "computational"],
          },
          {
            point: "Explains Reduction (minimising animal numbers rigorously) with a concrete example (statistical power calculations, open datasets, or repeated-measures imaging).",
            keywords: ["reduction", "minimis", "power", "open", "cohort"],
          },
          {
            point: "Explains Refinement (modifying housing/procedures to cut pain and boost welfare) with a concrete example (enriched cages, social housing, analgesia, tunnel-handling, humane endpoints).",
            keywords: ["refinement", "welfare", "enrichment", "analgesia", "humane"],
          },
        ],
        commonError:
          "Confusing Reduction (using fewer living animals) with Replacement (using zero animals), or listing the three labels without giving concrete biological examples.",
      },
      {
        id: "1-concepts-methodology-p4-q06",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "interviews-observations",
        strategy: "Weigh insider Perspective vs objectivity loss across observer roles",
        question:
          "Evaluate the use of a participant observation rather than a non-participant observation to study social cohesion within a youth sports team.",
        marks: 4,
        hints: [
          "Strength: explain how joining training builds trust, insider Perspective, and contextual depth.",
          "Limitation: explain 'going native' (loss of analytical detachment) and altering natural team dynamics.",
          "Contrast: explain how non-participant observation aids systematic coding schedules and inter-observer reliability.",
          "Close with a reasoned judgement (e.g. triangulation or reflexivity).",
        ],
        modelAnswer:
          "**Strengths (Perspective):** Joining team practices actively as a **participant observer** fosters rapport and trust, granting rich **insider Perspective** into locker-room humour, informal hierarchy, and shared rituals that an outsider watching silently from the stands would struggle to interpret.\n\n**Limitations (Bias & Measurement):** Active immersion carries a high risk of **'going native'** — losing analytical **objectivity** through personal loyalties — and the researcher's own vocal involvement can **alter group dynamics**, making it difficult to record structured tallies accurately in real time.\n\n**Contrast with Non-Participant Observation:** Watching from outside as a **non-participant** enables detached, systematic coding using mutually exclusive behavioural categories and easier **inter-observer agreement** (≥ 80%), though it sacrifices authentic insider understanding.\n\n**Overall judgement:** Non-participant structured observation paired with follow-up semi-structured **interviews** (or a participant design audited through a **reflexive journal**) offers the strongest balance between insider meaning and methodological rigour.",
        markScheme: [
          {
            point: "Explains key strength of participant observation — insider Perspective, trust, and deeper contextual meaning of team norms.",
            keywords: ["insider", "perspective", "trust", "rapport", "rituals"],
          },
          {
            point: "Explains limitation of participant observation — losing analytical objectivity ('going native') and altering group dynamics.",
            keywords: ["going native", "objectivity", "alter", "dynamics", "loyalties"],
          },
          {
            point: "Contrasts non-participant observation — detached systematic coding and easier inter-observer reliability checks, though less insider depth.",
            keywords: ["detached", "systematic", "inter-observer", "outside", "categories"],
          },
          {
            point: "Provides a balanced evaluative judgement (e.g. triangulating with interviews or using reflexivity to offset role trade-offs).",
            keywords: ["overall", "triangulat", "reflexiv", "interviews", "balance"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "Response does not reach a standard described below." },
          {
            band: "1–2",
            marks: [1, 2],
            descriptor: "Briefly describes participant and/or non-participant roles with minimal evaluation or link to sports team cohesion.",
          },
          {
            band: "3–4",
            marks: [3, 4],
            descriptor: "Balanced evaluation contrasting insider Perspective against 'going native' bias, non-participant coding rigour, and a reasoned conclusion.",
          },
        ],
        commonError:
          "Confusing participant vs non-participant observation (researcher role) with overt vs covert observation (participant awareness).",
      },
      {
        id: "1-concepts-methodology-p4-q07",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Apply",
        guideRef: "interviews-observations",
        strategy: "Design operationalised schedule + reliability check + ethical reactivity control",
        question:
          "A student designs an overt naturalistic observation in a school library to examine digital distraction during independent study. Operationalise three mutually exclusive, observable behavioural categories, justify an appropriate sampling rule, explain how inter-observer reliability should be checked, and propose one ethical way to reduce Hawthorne reactivity.",
        marks: 4,
        hints: [
          "Ensure all three behavioural categories are concrete, visible, and non-overlapping (avoid vague terms like 'looks bored' or 'off-task').",
          "Choose either 30-second time sampling (for continuous focus states) OR event sampling (for discrete phone pickups) and justify why.",
          "Include the IOA (%) formula and the ≥ 80% benchmark across two blind coders.",
          "Reduce reactivity without becoming covert (e.g. habituation period + triangulation).",
        ],
        modelAnswer:
          "**Three Mutually Exclusive Observable Categories:**\n1. *Smartphone pickup:* lifting or tapping a handheld smartphone for ≥ 3 seconds.\n2. *Non-academic laptop switching:* opening a messaging, gaming, or video-streaming tab on a laptop screen.\n3. *Sustained print/document focus:* maintaining continuous gaze on printed notes, textbooks, or a single word-processing document with no smartphone or non-academic tab open.\n\n**Sampling Rule:** **30-second time sampling** is appropriate for capturing continuous states of sustained study focus versus digital distraction across a 30-minute window (alternatively, **event sampling** suits tallying every discrete phone pickup without missing brief glances).\n\n**Reliability Check (Measurement):** Two trained coders independently score the same pilot session (blind to each other's tallies) and calculate {{IOA (%) = (Agreements / Total) * 100}}, refining category boundaries until agreement reaches **≥ 80%**.\n\n**Ethical Reactivity Control:** Preserve **overt informed consent** while incorporating a **10-minute habituation period** before formal coding begins so students grow accustomed to the observer's quiet presence, and **triangulate** findings with an anonymous post-study survey to detect **Hawthorne reactivity**.",
        markScheme: [
          {
            point: "Operationalises three concrete, visible, mutually exclusive behavioural categories without vague mental labels.",
            keywords: ["seconds", "gaze", "mutually exclusive", "smartphone", "tab"],
          },
          {
            point: "Justifies an appropriate sampling rule (time sampling for continuous focus states OR event sampling for discrete brief pickups).",
            keywords: ["time sampling", "event sampling", "continuous", "discrete", "interval"],
          },
          {
            point: "Explains verifying Measurement reliability via two independent blind coders calculating IOA (%) aiming for ≥ 80%.",
            keywords: ["80%", "independent", "blind", "ioa", "reliability"],
          },
          {
            point: "Proposes an ethical reactivity safeguard (habituation period and/or methodological triangulation) while upholding overt consent.",
            keywords: ["habituation", "triangulat", "overt", "consent", "accustomed"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "Response does not reach a standard described below." },
          {
            band: "1–2",
            marks: [1, 2],
            descriptor: "Provides vague or overlapping categories (e.g. 'distracted') or omits reliability benchmarking and ethical reactivity controls.",
          },
          {
            band: "3–4",
            marks: [3, 4],
            descriptor: "Operationalises three crisp mutually exclusive categories, justifies sampling rule accurately, specifies ≥ 80% dual-coder IOA, and recommends an ethical reactivity safeguard.",
          },
        ],
        commonError:
          "Creating overlapping categories ('using phone' and 'off-task') or suggesting switching to covert hidden cameras to solve Hawthorne reactivity.",
      },
      {
        id: "1-concepts-methodology-p4-q08",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "ethics-unseen-study-paper2",
        strategy: "Connect institutional power dynamics to BOTH Responsibility and Measurement",
        question:
          "Analyse how power imbalance threatens both ethical **Responsibility** and **Measurement** validity when a manager or teacher conducts psychological research on their own subordinates or students, and recommend two concrete procedural safeguards.",
        marks: 4,
        hints: [
          "Trace Responsibility breaches: coercion, compromised voluntary consent, compromised right to withdraw, and confidentiality risks.",
          "Trace Measurement validity impact: defensive compliance, social desirability bias, or stress confounds.",
          "Recommend two specific operational fixes (e.g. independent third-party recruitment / anonymous submission portal + explicit no-penalty withdrawal / parental consent + assent for minors).",
        ],
        modelAnswer:
          "**Ethical Responsibility Threats:** When a line manager or classroom teacher recruits their own subordinates or pupils, institutional **authority** creates subtle **coercion** — classifying participants as a **vulnerable subordinated group**. Individuals may fear grade penalties or poorer workplace appraisals if they refuse or stop early, undermining genuinely **voluntary informed consent**, penalty-free **right to withdraw**, and **confidentiality**.\n\n**Measurement Validity Impact:** Unethical power pressure also produces flawed science: fearful subordinates exhibit **defensive compliance** and acute **social desirability bias** (reporting idealised work morale or study habits rather than truth), while distressed participants may skip items or drop out selectively, directly distorting **construct and internal validity**.\n\n**Procedural Safeguards:** First, delegate recruitment and data collection to an **independent third party** using an **anonymous online portal or sealed drop-box** so the manager/teacher never knows who participated. Second, provide explicit written assurance of **zero academic or employment penalty** for declining or withdrawing data — alongside **parental/guardian consent plus minor assent** whenever testing school pupils under 16.",
        markScheme: [
          {
            point: "Explains ethical Responsibility threats: institutional authority creates coercion, undermining voluntary informed consent and penalty-free right to withdraw.",
            keywords: ["coercion", "authority", "voluntary", "withdraw", "vulnerable"],
          },
          {
            point: "Explains Measurement impact: fear of authority induces defensive compliance, social desirability bias, or selective attrition that distorts validity.",
            keywords: ["social desirability", "defensive", "validity", "distort", "attrition"],
          },
          {
            point: "Recommends Safeguard 1: independent third-party recruitment/collection or genuinely anonymous drop-box/online portal separating identity from authority.",
            keywords: ["independent", "third party", "anonymous", "drop-box", "portal"],
          },
          {
            point: "Recommends Safeguard 2: explicit written guarantee of zero grade/career penalty for opting out/withdrawing (plus parental consent + assent for minors).",
            keywords: ["zero", "penalty", "parental", "assent", "opting out"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "Response does not reach a standard described below." },
          {
            band: "1–2",
            marks: [1, 2],
            descriptor: "Identifies coercion generally without tracing how power imbalance degrades Measurement validity or offering concrete procedural safeguards.",
          },
          {
            band: "3–4",
            marks: [3, 4],
            descriptor: "Clearly links institutional coercion to both ethical Responsibility breaches and Measurement distortion, supported by two operational safeguards.",
          },
        ],
        commonError:
          "Treating power imbalance purely as an ethics checklist point while ignoring how defensive compliance and social desirability ruin Measurement validity.",
      },
      {
        id: "1-concepts-methodology-p4-q09",
        kind: "written",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "ethics-unseen-study-paper2",
        strategy: "Paper 2 Section B C–E–I–M critique on Responsibility & Measurement",
        question:
          "**Unseen Study (Paper 2 Section B):** To investigate urban apathy, a psychology student hides behind a café pillar in a busy shopping mall and secretly videos passing shoppers — including unaccompanied teenagers — while a confederate collapses clutching their throat and gasping loudly. A single observer rates each shopper as 'empathetic' or 'cold-hearted' without a written checklist. Shoppers who walk past are never contacted afterward. Evaluate this unseen study using the Core Concepts of **Responsibility** and **Measurement**.",
        marks: 5,
        hints: [
          "Apply C–E–I–M rigorously: name Responsibility and Measurement explicitly, cite exact stimulus details, trace impact, and weigh a realistic redesign + trade-off.",
          "Under Responsibility, address BOTH acute harm/un-debriefed deception AND covert filming of unaccompanied minors without parental consent/assent.",
          "Under Measurement, critique the vague subjective labels ('empathetic'/'cold-hearted'), absence of a coding schedule, and single unverified coder (no ≥ 80% IOA).",
        ],
        modelAnswer:
          "**1. Responsibility — Acute Harm, Deception & Vulnerable Minors:** Staging a realistic throat-clutching collapse inflicts foreseeable **acute shock, panic, and distress** on unsuspecting bystanders, directly violating **protection from psychological harm**. Because passers-by who keep walking are never contacted, mandatory **debriefing** and post-study **right to withdraw** data are impossible, leaving people distressed or guilty. Furthermore, **secretly filming unaccompanied teenagers** breaches **informed consent**, **privacy**, and **vulnerable-population** rules requiring **parental/guardian consent plus minor assent**.\n\n**2. Measurement — Weak Operationalisation & Unverified Reliability:** Labelling shoppers subjectively as *'empathetic'* or *'cold-hearted'* without a written coding schedule undermines **construct validity** (walking past could reflect hurry, fear, or assuming others will help rather than cold-heartedness) and invites **confirmation bias**. Using a **single observer** prevents computing **inter-observer agreement** (≥ 80% benchmark across two independent coders), leaving **Measurement** reliability completely unverified.\n\n**3. Modification & Trade-Off:** Redesign using consenting adult volunteers exposed to a **low-distress scenario** (such as written/video bystander **vignettes** or a harmless dropped-leaflets task with immediate full **debriefing** and data-withdrawal rights), scored blind by **two independent observers** using **mutually exclusive observable categories** (e.g. *stops within 3 metres*, *picks up leaflet*, *asks 'Are you okay?'*). **Trade-off:** While this strongly upholds **Responsibility** and **Measurement** reliability, replacing an acute real-world emergency with a consenting low-distress task lowers emotional realism (**ecological validity**) and increases **demand characteristics**.",
        markScheme: [
          {
            point: "Responsibility (Harm & Deception): Cites staged throat-clutching collapse and un-debriefed passers-by, explaining acute psychological harm and failed debriefing/withdrawal.",
            keywords: ["harm", "shock", "distress", "debrief", "deception"],
          },
          {
            point: "Responsibility (Consent & Minors): Cites secret videoing of unaccompanied teenagers, breaching informed consent, privacy, and parental consent + minor assent.",
            keywords: ["parental", "assent", "consent", "privacy", "vulnerable"],
          },
          {
            point: "Measurement (Operationalisation & Reliability): Cites subjective 'empathetic/cold-hearted' labels and single coder without a checklist, undermining construct validity and ≥ 80% inter-observer reliability.",
            keywords: ["construct validity", "subjective", "inter-observer", "80%", "confirmation"],
          },
          {
            point: "Modification: Proposes an ethical low-distress consenting alternative (vignettes or harmless dropped-leaflets task + debriefing) plus mutually exclusive observable categories scored by two blind coders.",
            keywords: ["vignette", "low-distress", "harmless", "mutually exclusive", "two"],
          },
          {
            point: "Trade-off: Explicitly weighs the resulting trade-off — higher Responsibility and Measurement reliability at the cost of lower emotional realism/ecological validity or higher demand characteristics.",
            keywords: ["trade-off", "ecological", "realism", "demand characteristics"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "Response does not reach a standard described below." },
          {
            band: "1–2",
            marks: [1, 2],
            descriptor: "Lists generic ethics words ('no consent') without anchoring to minors, un-debriefed distress, Measurement reliability, or a redesign trade-off.",
          },
          {
            band: "3–4",
            marks: [3, 4],
            descriptor: "Solid stimulus-grounded critique of Responsibility and Measurement, with minor gaps in modification detail or trade-off evaluation.",
          },
          {
            band: "5",
            marks: [5, 5],
            descriptor: "Full top-band C–E–I–M evaluation anchoring severe Responsibility and Measurement breaches to concrete stimulus evidence plus an ethical, operationalised redesign and trade-off.",
          },
        ],
        commonError:
          "Focusing exclusively on ethics while forgetting Measurement (subjective labels + single coder without IOA), or failing to acknowledge the ecological-realism trade-off of switching to a low-distress consenting design.",
      },
      {
        id: "1-concepts-methodology-p4-q10",
        kind: "written",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Design",
        guideRef: "ethics-unseen-study-paper2",
        strategy: "FA2027 HL Research Proposal (Semi-Structured Interview + Trustworthiness + Ethics)",
        question:
          "Design a rigorous, ethical **FA2027 IB Psychology Research Proposal** (hypothetical design — no data collection) using a **Semi-Structured Interview** to investigate how adolescent solo musicians experience performance anxiety before live recitals. Justify your target sample, outline a ≥ 5-item core interview schedule, specify your thematic analysis approach, explain two qualitative trustworthiness safeguards, and detail two ethical Responsibility protections.",
        marks: 6,
        hints: [
          "Respect FA2027 IA structure: hypothetical design within 2,200 words, no participant data collection, ≥ 5-item appendix instrument.",
          "Justify purposive sampling and build ≥ 5 neutral open-ended prompts opening with rapport warm-ups plus neutral probes.",
          "Choose inductive or deductive thematic analysis and name two concrete HL qualitative trustworthiness checks (e.g. member checking, reflexivity, thick description, audit trail, researcher triangulation).",
          "Tailor ethics specifically to minors: parental consent + assent, confidentiality (not anonymity), right to withdraw, and wellbeing support.",
        ],
        modelAnswer:
          "**Proposal Scope & Sample:** In line with the **FA2027 Research Proposal IA** (hypothetical design within **2,200 words**, **no data collection**), this study uses **purposive sampling** to recruit 10–12 adolescent solo musicians (aged 15–17) who have performed at least two graded recitals in the past year. Purposive selection secures rich lived **Perspective** relevant to recital anxiety, accepting the trade-off of limited statistical population generalisation (**Bias**).\n\n**Core Semi-Structured Interview Schedule (≥ 5 Neutral Open-Ended Items + Probes):**\n1. *Warm-up:* 'What first drew you to playing your instrument solo?'\n2. 'Walk me through how you typically feel in the final hour before stepping onstage.'\n3. 'Which thoughts or physical sensations stand out most just before you play the opening bar?'\n4. 'How do expectations from teachers, family, or audience members shape how you approach a recital?'\n5. 'What routines or strategies help — or fail to help — when you feel nervous backstage?'\n6. 'Looking back after a recital ends, how does your view of the experience shift?'\nAll items avoid leading/loaded language and are supported by **neutral follow-up probes** (*'Could you tell me more about that moment?'*).\n\n**Thematic Analysis Plan:** Audio recordings are **transcribed verbatim**, read repeatedly for familiarisation, and coded via **inductive thematic analysis** (bottom-up) so themes emerge organically from musicians' own words rather than forcing a rigid prior checklist, before clustering codes into overarching themes.\n\n**Two Qualitative Trustworthiness Safeguards:**\n- **Member checking & Researcher triangulation (Credibility):** Draft theme summaries are returned to interviewees to verify interpretive fidelity, while two independent analysts co-code transcripts to expose single-researcher confirmation **Bias**.\n- **Reflexivity, Thick Description & Audit Trail (Confirmability / Transferability / Dependability):** The researcher maintains a **reflexive journal** documenting personal musical background, provides **thick contextual description** of the conservatory setting so readers can assess transferability, and archives timestamped coding memos as a transparent **audit trail**.\n\n**Ethical Responsibility Protections:** Because 15–17-year-old musicians include minors, the proposal mandates written **parental/guardian informed consent** alongside each student's **assent** and penalty-free **right to withdraw** (including withdrawing transcripts prior to final write-up). Because face-to-face interviews cannot be anonymous, strict **confidentiality** is upheld via **pseudonyms**, omission of unique instrument/school identifiers, and encrypted audio files, paired with a supportive debriefing signposting school counselling if discussing recital stress triggers **distress**.",
        markScheme: [
          {
            point: "Acknowledges FA2027 hypothetical Research Proposal rules (≤ 2,200 words, no data collection) and justifies purposive sampling of adolescent solo musicians with clear criteria (and trade-off).",
            keywords: ["purposive", "no data collection", "2,200", "hypothetical", "criteria"],
          },
          {
            point: "Provides a concrete, neutral, open-ended ≥ 5-item core interview schedule beginning with a rapport warm-up and paired with neutral follow-up probes.",
            keywords: ["warm-up", "open-ended", "neutral", "probe", "6."],
          },
          {
            point: "Specifies a rigorous thematic analysis workflow (verbatim transcription, familiarisation, coding) and justifies inductive (or deductive) coding clearly.",
            keywords: ["verbatim", "inductive", "deductive", "bottom-up", "familiar"],
          },
          {
            point: "Justifies Trustworthiness Safeguard 1 — e.g. member checking (credibility) and/or researcher triangulation to curb confirmation Bias.",
            keywords: ["member checking", "credibility", "triangulation", "confirmation"],
          },
          {
            point: "Justifies Trustworthiness Safeguard 2 — e.g. researcher reflexivity (confirmability), thick description (transferability), or audit trail (dependability).",
            keywords: ["reflexiv", "confirmability", "thick description", "transferability", "audit trail"],
          },
          {
            point: "Details two tailored ethical Responsibility safeguards for minors — parental/guardian consent + assent, confidentiality via pseudonyms (distinct from anonymity), right to withdraw, and distress signposting.",
            keywords: ["parental", "assent", "confidential", "pseudonym", "withdraw", "distress"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "Response does not reach a standard described below." },
          {
            band: "1–2",
            marks: [1, 2],
            descriptor: "Vague interview idea with fewer than five operationalised questions, weak ethical safeguards, or mistakenly proposes live data collection for the FA2027 IA.",
          },
          {
            band: "3–4",
            marks: [3, 4],
            descriptor: "Workable hypothetical proposal with purposive sampling, neutral questions, and ethics, though thematic analysis or HL trustworthiness safeguards lack depth.",
          },
          {
            band: "5–6",
            marks: [5, 6],
            descriptor: "Publication-grade FA2027 HL Research Proposal integrating justified purposive sampling, ≥ 5 neutral open items + probes, justified thematic analysis, two HL trustworthiness safeguards, and thorough minor-specific ethics.",
          },
        ],
        commonError:
          "Describing live data collection or statistical p-values in an FA2027 Research Proposal IA, calling interviews 'anonymous', or omitting qualitative trustworthiness criteria like member checking and reflexivity.",
      },
    ],
  },
];

import type { Paper } from "../../types";

export const mcqPapers: Paper[] = [
  // ===========================================================================
  // MCQ PAPER 1: 6 Core Concepts & Experimental Foundations
  // answerIndex sequence: [2, 0, 3, 1, 0, 3, 2, 1, 3, 0, 2, 1, 0, 2, 3]
  // ===========================================================================
  {
    id: "1-concepts-methodology-m1",
    title: "MCQ Paper 1 — The 6 Core Concepts & Experimental Foundations",
    level: "SL",
    questions: [
      {
        id: "1-concepts-methodology-m1-q01",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "six-core-concepts",
        strategy: "FA2027 IA Research Proposal scope",
        question:
          "Under the NEW IB Diploma Psychology First Assessment 2027 syllabus, what is required for the Internal Assessment (IA)?",
        options: [
          "Running a live laboratory experiment on classmates and computing inferential p-values from collected data",
          "Writing a 4,000-word archival literature review comparing two historical clinical case studies with no plan",
          "Designing a 2,200-word hypothetical Research Proposal with a ≥ 5-item tool and no participant data collection",
          "Conducting a covert field observation in a local public shopping centre and transcribing field interviews",
        ],
        answerIndex: 2,
        hints: [
          "Check the key structural rule of the FA2027 Psychology IA compared with live empirical reports.",
          "Remember whether students actually recruit participants and gather data for the FA2027 IA.",
        ],
        explanation:
          "The FA2027 IB Psychology IA is strictly a **Research Proposal** (maximum 2,200 words, 24 marks) designing a rigorous hypothetical investigation using one of the four approved methods plus a ≥ 5-item data collection tool in the appendix — students do **not** collect participant data. Hands-on data gathering takes place instead during your four unassessed Class Practicals.",
      },
      {
        id: "1-concepts-methodology-m1-q02",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "six-core-concepts",
        strategy: "Match sampling flaw to Core Concept",
        question:
          "A cognitive study claims to establish a universal decision-making rule using only 60 psychology undergraduates at one American university. Which Core Concept and specific issue best diagnose this weakness?",
        options: [
          "Bias — WEIRD sampling bias limits generalisation across cultures and demographics",
          "Change — lack of longitudinal follow-up prevents measuring lifespan skill growth",
          "Responsibility — failing to debrief participants breaches protection from harm",
          "Causality — uncontrolled order effects confound within-subject trial sequences",
        ],
        answerIndex: 0,
        hints: [
          "Recall Henrich et al.'s acronym describing over-sampled Western university students.",
          "Ask whether the flaw concerns systematic sample distortion, longitudinal tracking, ethics, or trial order.",
        ],
        explanation:
          "Relying solely on American undergraduates exemplifies **WEIRD** (Western, Educated, Industrialised, Rich, Democratic) sampling **Bias**, restricting population validity when claiming universality. Change, Responsibility, and order-effect Causality do not target demographic over-representation.",
      },
      {
        id: "1-concepts-methodology-m1-q03",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "six-core-concepts",
        strategy: "Correlation vs Causality diagnostic",
        question:
          "A survey finds a strong positive correlation ({{r = +0.64}}) between daily energy-drink consumption and self-reported exam stress among adolescents. Why does this finding fail to establish Causality?",
        options: [
          "Because a correlation coefficient below +0.80 is always too weak for causal inference",
          "Because self-report questionnaires automatically produce zero test–retest reliability",
          "Because adolescents represent a vulnerable group requiring parental consent forms",
          "Because reverse causation and third variables like poor sleep were not controlled",
        ],
        answerIndex: 3,
        hints: [
          "Does any correlation — even r = +0.90 — establish cause and effect?",
          "Consider whether stressed students might drink more caffeine, or whether heavy workload drives both.",
        ],
        explanation:
          "Correlational data cannot establish **Causality** because there is no manipulated IV or random allocation: high stress might cause energy-drink intake (**bidirectional ambiguity**), or an unmeasured **third variable** (such as chronic sleep loss or exam pressure) could drive both. Even a very strong correlation (+0.85 or higher) still fails to prove causation.",
      },
      {
        id: "1-concepts-methodology-m1-q04",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "six-core-concepts",
        strategy: "Separate Measurement validity from other concepts",
        question:
          "An investigator operationalises 'creative problem-solving' solely by counting the total number of words a participant writes in three minutes, regardless of originality or accuracy. Which Core Concept is most directly undermined?",
        options: [
          "Responsibility — because timing participants for three minutes causes acute distress",
          "Measurement — because word count lacks construct validity for assessing creativity",
          "Perspective — because writing tasks ignore biological neuroimaging measurements",
          "Change — because three minutes is too brief to detect synaptic neuroplasticity",
        ],
        answerIndex: 1,
        hints: [
          "Ask whether the scoring rule actually captures the intended psychological construct.",
          "Construct validity sits directly under one specific Core Concept.",
        ],
        explanation:
          "Counting raw words measures typing or writing speed rather than original thinking, directly undermining **construct validity** under the Core Concept of **Measurement**. Although a broader theoretical Perspective might add depth, the immediate flaw is an invalid operationalisation.",
      },
      {
        id: "1-concepts-methodology-m1-q05",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Apply",
        guideRef: "six-core-concepts",
        strategy: "Triangulating Biological, Cognitive & Sociocultural lenses",
        question:
          "A research team examines exam anxiety by combining salivary cortisol assays, cognitive threat-appraisal ratings, and interviews about family academic expectations. Which Core Concept is most clearly strengthened by this integration?",
        options: [
          "Perspective — integrating biological, cognitive, and sociocultural lenses avoids reductionism",
          "Bias — combining three measurements automatically removes all participant demand effects",
          "Causality — adding interviews turns a correlational survey into a randomised controlled trial",
          "Responsibility — collecting saliva samples eliminates the need for written informed consent",
        ],
        answerIndex: 0,
        hints: [
          "Notice the three distinct approaches combined here: hormones, appraisal, and family norms.",
          "Which Core Concept evaluates reductionism versus holistic multi-approach explanations?",
        ],
        explanation:
          "Combining physiological cortisol (Biological), threat appraisal (Cognitive), and family norms (Sociocultural) strengthens **Perspective** by countering biological or cognitive reductionism. Adding qualitative interviews enriches meaning but does not convert observational data into a causal RCT or erase demand characteristics.",
      },
      {
        id: "1-concepts-methodology-m1-q06",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "six-core-concepts",
        strategy: "Linking developmental tracking to Change",
        question:
          "A longitudinal study follows the same 180 bilingual children at ages 6, 10, and 14 to chart shifts in executive attention and gray-matter density. Which Core Concept is the central focus of this design?",
        options: [
          "Bias — tracking one cohort removes researcher confirmation bias completely",
          "Responsibility — repeated testing guarantees higher anonymity for young minors",
          "Causality — observing children over eight years manipulates bilingual exposure",
          "Change — measuring intra-individual cognitive and neural trajectories over time",
        ],
        answerIndex: 3,
        hints: [
          "Look at the repeated time points across ages 6, 10, and 14 in the same individuals.",
          "Which Core Concept examines neuroplasticity, lifespan growth, and behavioural transformation?",
        ],
        explanation:
          "Tracking the same cohort across ages 6, 10, and 14 directly investigates intra-individual cognitive and neuroplastic **Change** over time. Because bilingualism is not randomly assigned, this longitudinal design does not establish experimental Causality, nor does repeated contact guarantee anonymity.",
      },
      {
        id: "1-concepts-methodology-m1-q07",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "experiments-surveys",
        strategy: "True experiment vs quasi-experiment",
        question:
          "A psychologist compares reaction-time accuracy between 30 adults diagnosed with insomnia and 30 healthy sleepers on an identical computerised vigilance task. Why is this a quasi-experiment rather than a true experiment?",
        options: [
          "Because reaction time is measured in milliseconds instead of qualitative interviews",
          "Because a computerised laboratory task always lacks sufficient ecological validity",
          "Because insomnia status is a pre-existing trait that cannot be randomly allocated",
          "Because sample sizes below 100 participants cannot use statistical control groups",
        ],
        answerIndex: 2,
        hints: [
          "Check whether the researcher manipulated the independent variable or selected existing groups.",
          "Could the researcher ethically flip a coin to give healthy volunteers clinical insomnia?",
        ],
        explanation:
          "In a **quasi-experiment**, the independent variable (insomnia diagnosis vs healthy sleep) is a pre-existing participant characteristic that cannot be manipulated or **randomly allocated**. Consequently, confounding lifestyle or health differences cannot be ruled out as cleanly as in a true experiment.",
      },
      {
        id: "1-concepts-methodology-m1-q08",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "experiments-surveys",
        strategy: "Operationalisation check (observable + units)",
        question:
          "A student designs a Class Practical investigating whether short mindfulness breathing improves concentration. Which of the following is the best operationalised dependent variable (DV)?",
        options: [
          "Participants' overall level of mental sharpness and calm during afternoon lessons",
          "Number of target letters accurately circled in 90 seconds on a cancellation sheet",
          "Assigning half of the students to five minutes of guided breathing before testing",
          "Ensuring every participant sits at an identical quiet desk with standardised lighting",
        ],
        answerIndex: 1,
        hints: [
          "First distinguish the DV (what is measured) from the IV (what is manipulated) and extraneous controls.",
          "A valid operationalisation must specify a concrete, countable, replicable measurement.",
        ],
        explanation:
          "Counting target letters accurately circled in 90 seconds gives an objective, replicable, measurable **operationalised DV**. Mental sharpness is too vague, guided breathing describes the **IV**, and quiet desks describe **standardisation** of extraneous variables.",
      },
      {
        id: "1-concepts-methodology-m1-q09",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "experiments-surveys",
        strategy: "Match experimental control to specific threat",
        question:
          "In a repeated-measures memory experiment comparing quiet vs café background noise, half of the participants complete Quiet → Noise while the other half complete Noise → Quiet. What specific threat does this counterbalancing control?",
        options: [
          "Sampling bias caused by recruiting students from only one international school",
          "Participant variables such as baseline differences in verbal intelligence scores",
          "Experimenter expectancy effects arising from knowing the study's main prediction",
          "Order effects such as practice gains or mental fatigue across consecutive trials",
        ],
        answerIndex: 3,
        hints: [
          "Notice that every participant experiences both conditions, so baseline differences are already balanced.",
          "What changes simply because a condition comes second rather than first?",
        ],
        explanation:
          "AB / BA **counterbalancing** spreads **order effects** (practice, familiarity, or fatigue) evenly across both conditions so that trial position does not systematically favour one level of the IV. Participant variables are already removed by using the same individuals in both conditions.",
      },
      {
        id: "1-concepts-methodology-m1-q10",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "experiments-surveys",
        strategy: "Random sampling vs random allocation",
        question:
          "How does random allocation differ from random sampling in experimental psychology?",
        options: [
          "Random allocation assigns recruited participants to conditions; random sampling selects from a population",
          "Random allocation selects participants from a population; random sampling assigns them to IV levels",
          "Random allocation removes all ecological validity issues; random sampling removes all order effects",
          "Random allocation is restricted to qualitative interviews; random sampling applies only to lab trials",
        ],
        answerIndex: 0,
        hints: [
          "Think chronologically: first you recruit a *sample* from the population, then you *allocate* them into groups.",
          "Link sampling to population validity (Bias) and allocation to internal validity (Causality).",
        ],
        explanation:
          "**Random sampling** determines *who enters the study* from the target population (reducing sampling Bias and boosting population validity), whereas **random allocation** assigns already-recruited participants to experimental or control conditions (balancing participant variables to strengthen internal validity and Causality).",
      },
      {
        id: "1-concepts-methodology-m1-q11",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Apply",
        guideRef: "experiments-surveys",
        strategy: "Single-blind vs double-blind control",
        question:
          "In a placebo-controlled caffeine trial, capsules are coded by an external pharmacist so neither the student participants nor the researcher administering the recall test know who received caffeine. Which dual threat is minimised?",
        options: [
          "Order effects from repeated trials and cultural bias in word-list translation",
          "Sampling bias from convenience recruitment and low survey response rates",
          "Participant demand characteristics and researcher expectancy bias during testing",
          "Hawthorne reactivity in public venues and breaches of participant anonymity",
        ],
        answerIndex: 2,
        hints: [
          "Two groups are kept 'blind': the participants and the testing researcher.",
          "Match each blind group to the psychological bias it could introduce.",
        ],
        explanation:
          "A **double-blind** protocol prevents participants from altering behaviour due to placebo expectations or **demand characteristics**, while simultaneously preventing the researcher from subtly cueing participants or biasing scoring via **researcher expectancy bias**.",
      },
      {
        id: "1-concepts-methodology-m1-q12",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "experiments-surveys",
        strategy: "Spotting asymmetric carryover in experimental designs",
        question:
          "A teacher wants to test whether teaching the 'method of loci' mnemonic improves recall compared with uninstructed rehearsal. Why would a repeated-measures design fail even with AB / BA counterbalancing?",
        options: [
          "Because repeated-measures designs always require double the total number of volunteers",
          "Because once participants learn the mnemonic strategy they cannot unlearn it in the control trial",
          "Because counterbalancing can only be applied when researchers use quasi-experimental groups",
          "Because memory tasks cannot be operationalised quantitatively in within-subject experiments",
        ],
        answerIndex: 1,
        hints: [
          "Imagine being in the BA group: you are taught the memory palace technique first, then told 'ignore it' on trial 2.",
          "Can counterbalancing erase a permanent skill learned in one condition?",
        ],
        explanation:
          "Teaching a durable cognitive strategy creates an **asymmetric carryover effect**: participants assigned to Mnemonic → Control cannot 'unlearn' the technique during the control trial. Therefore, an **independent-measures** or **matched-pairs** design is essential.",
      },
      {
        id: "1-concepts-methodology-m1-q13",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "experiments-surveys",
        strategy: "Natural experiment vs field & lab experiments",
        question:
          "Researchers measure adolescent classroom attention before and after a national ministry unexpectedly bans smartphones in all secondary schools. Which experimental type best describes this investigation?",
        options: [
          "Natural experiment — the IV shift occurs externally without researcher manipulation",
          "True laboratory experiment — the researchers randomly allocated schools to phone bans",
          "Controlled field experiment — researchers directly manipulated phone rules on campus",
          "Matched-pairs experiment — students were pre-tested and split into equal attention pairs",
        ],
        answerIndex: 0,
        hints: [
          "Check *who* triggered the change in the independent variable: the researcher or an external authority.",
          "In a field experiment, the researcher still actively manipulates the IV themselves.",
        ],
        explanation:
          "Because the smartphone ban was enacted by an external ministry rather than manipulated by the researchers, this is a **natural experiment**. It offers high ecological validity, but lacks random allocation and tight control over concurrent school changes.",
      },
      {
        id: "1-concepts-methodology-m1-q14",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "experiments-surveys",
        strategy: "Weighing matched-pairs strengths & limits",
        question:
          "Why might a psychologist choose a matched-pairs design rather than an independent-measures design for a small Class Practical (N = 20) testing spaced vs massed revision?",
        options: [
          "It completely eliminates every possible individual difference between both experimental groups",
          "It allows researchers to skip random allocation when splitting each matched pair into groups",
          "It reduces key baseline ability confounds in small samples while avoiding trial order effects",
          "It halves the total number of participants required compared with an independent-measures trial",
        ],
        answerIndex: 2,
        hints: [
          "In a small sample (N = 20), random allocation alone can still leave one group with higher baseline scores by chance.",
          "Remember that matched-pairs still uses two separate people per pair, and cannot match *every* trait.",
        ],
        explanation:
          "In small samples, simple random allocation can leave uneven baseline memory across groups; **matched-pairs** pre-tests participants on a critical confound (e.g. baseline recall), pairs similar scorers, and randomly assigns each member of the pair to opposite conditions — reducing participant variables without introducing repeated-measures order effects. However, it still requires 20 distinct people and cannot match every trait.",
      },
      {
        id: "1-concepts-methodology-m1-q15",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Examine",
        guideRef: "six-core-concepts",
        strategy: "HL Measurement: statistical vs practical significance",
        question:
          "A digital-learning experiment with N = 4,800 students reports that a paid app improved quiz scores by 0.4 points out of 100, with {{p = 0.018}} and Cohen's {{d = 0.06}}. Which evaluation best applies the Core Concept of Measurement?",
        options: [
          "Because p < 0.05, the app is proven to deliver a large, clinically decisive learning boost",
          "Because N = 4,800 is very large, the p-value proves the measurement has zero reliability",
          "Because Cohen's d = 0.06 exceeds 0.05, the finding demonstrates a strong practical effect",
          "Although statistically significant, the tiny effect size shows negligible practical importance",
        ],
        answerIndex: 3,
        hints: [
          "What happens to p-values when sample size N becomes very large?",
          "Recall Cohen's d benchmarks: 0.2 = small, 0.5 = medium, 0.8 = large — how big is 0.06?",
        ],
        explanation:
          "With a huge sample (N = 4,800), even a trivial 0.4-point gain can achieve statistical significance ({{p < 0.05}}). Checking **effect size** (Cohen's {{d = 0.06}}, far below the 0.20 small threshold) reveals minimal **practical significance** — a crucial HL **Measurement** distinction.",
      },
      {
        id: "1-concepts-methodology-m1-q16",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "experiments-surveys",
        strategy: "Field experiment vs natural experiment",
        question:
          "Psychologists alternate placing fresh fruit at eye level versus the bottom shelf of a live university cafeteria across four weeks to test whether shelf placement increases healthy snack purchases. Why is this a field experiment rather than a natural experiment?",
        options: [
          "Because testing shoppers in a real cafeteria eliminates all extraneous variables automatically",
          "Because the researchers actively manipulate the shelf-placement IV within an everyday setting",
          "Because snack purchases are counted quantitatively rather than recorded via open interviews",
          "Because university students always represent a pre-existing quasi-experimental clinical trait",
        ],
        answerIndex: 1,
        hints: [
          "Ask *who* deliberately changed the independent variable (shelf placement): the researchers or an outside authority?",
          "Contrast active researcher IV manipulation in a real venue with an externally occurring event.",
        ],
        explanation:
          "In a **field experiment**, the researchers themselves actively manipulate the independent variable (fruit shelf height) inside a natural setting, raising ecological validity. A common misconception is calling any real-world study a **natural experiment**, which applies only when the IV changes outside the researcher's control (such as a government policy reform).",
      },
      {
        id: "1-concepts-methodology-m1-q17",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "six-core-concepts",
        strategy: "Reliability does not guarantee construct validity",
        question:
          "A researcher uses a steel caliper to measure participants' head circumference three weeks in a row, obtaining 99% test–retest consistency, and treats the result as a score of 'verbal intelligence'. Which critique best applies the Core Concept of Measurement?",
        options: [
          "High reliability never guarantees construct validity because a flawed measure can be consistently wrong",
          "High test–retest consistency proves the caliper validly captures verbal reasoning across populations",
          "Measuring head size twice creates severe order effects that eliminate all measurement reliability",
          "Three weekly readings are too few to evaluate whether head size causes higher exam attainment",
        ],
        answerIndex: 0,
        hints: [
          "Ask two separate questions: Is the measurement consistent? Does it actually measure verbal intelligence?",
          "Recall the classic misconception that high reliability automatically implies high validity.",
        ],
        explanation:
          "Under **Measurement**, **reliability** (consistency across repeated testing) and **construct validity** (accurately measuring the intended construct) are distinct: head circumference produces near-perfect test–retest consistency yet has zero construct validity for verbal intelligence. Students often fall into the trap of assuming strong test–retest consistency proves a tool measures what it claims.",
      },
      {
        id: "1-concepts-methodology-m1-q18",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Apply",
        guideRef: "experiments-surveys",
        strategy: "Standardisation + single-blind control",
        question:
          "In a vigilance trial comparing warm amber lighting against cool white lighting, the experimenter delivers identical scripted instructions via an automated screen and withholds the hypothesis from participants until debriefing, though the experimenter knows which room is lit. Which pair of controls is used?",
        options: [
          "Double-blind allocation and proportional stratified sampling across light rooms",
          "AB / BA counterbalancing and inductive thematic coding of screen instructions",
          "Standardisation of testing procedures and a single-blind safeguard against demand cues",
          "Matched-pairs pre-testing and researcher triangulation across independent observers",
        ],
        answerIndex: 2,
        hints: [
          "Check who is kept unaware of the hypothesis: only the participants, or the researcher as well?",
          "What term describes keeping instructions, timing, and presentation identical for every participant?",
        ],
        explanation:
          "Identical automated instructions achieve **standardisation** of extraneous variables, while concealing the hypothesis from participants alone creates a **single-blind** control against **demand characteristics**. Calling this **double-blind** is a classic trap because the experimenter still knows which lighting condition is active, leaving researcher expectancy uncontrolled.",
      },
      {
        id: "1-concepts-methodology-m1-q19",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "six-core-concepts",
        strategy: "Cross-sectional cohort confound under Change",
        question:
          "To study how adolescent impulse control develops, a team tests one group of 13-year-olds and a separate group of 18-year-olds on a single afternoon rather than following one group across five years. What key limitation threatens the Core Concept of Change?",
        options: [
          "Testing separate age groups on one afternoon triggers severe longitudinal attrition bias",
          "Cohort differences between separate age groups confound genuine intra-individual developmental change",
          "Comparing 13- and 18-year-olds eliminates participant variables via repeated-measures control",
          "Cross-sectional snapshots always guarantee high experimental Causality through random allocation",
        ],
        answerIndex: 1,
        hints: [
          "Did the researchers track the *same* teenagers growing older, or compare two different birth cohorts?",
          "Think about generational experiences (e.g. smartphone policies or curricula) that differ between 13- and 18-year-olds.",
        ],
        explanation:
          "A **cross-sectional** snapshot compares different individuals born five years apart, so generational **cohort differences** (such as differing school curricula or media environments) confound true intra-individual **Change**. Students often confuse longitudinal risks — **attrition** affects multi-year tracking, whereas cohort confounds weaken one-off cross-sectional designs.",
      },
      {
        id: "1-concepts-methodology-m1-q20",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Examine",
        guideRef: "six-core-concepts",
        strategy: "Open Science, replication & Bias/Measurement control",
        question:
          "After the Open Science Collaboration (2015) found that fewer than 40% of 100 landmark psychology studies replicated their original significant results, journals promoted study pre-registration and shared operationalised protocols. How do these reforms strengthen Measurement and Bias control?",
        options: [
          "They guarantee that every pre-registered hypothesis will achieve statistical significance below 0.05",
          "They remove the ethical obligation to seek informed consent or debrief adult research volunteers",
          "They eliminate WEIRD sampling bias automatically even when every study tests one university",
          "They deter selective post-hoc reporting and confirmation bias while enabling exact independent replication",
        ],
        answerIndex: 3,
        hints: [
          "Think about what pre-registering hypotheses and sharing exact procedures prevents researchers from doing after seeing messy data.",
          "Does pre-registration guarantee a positive p-value, or does it make scientific claims more transparent and testable?",
        ],
        explanation:
          "**Pre-registration** locks in hypotheses and analysis plans before data are inspected — curbing **confirmation bias** and selective reporting — while transparent operationalised protocols allow independent labs to verify **Measurement** reliability through replication. A frequent misconception is believing pre-registration guarantees significant findings or automatically fixes WEIRD sampling bias.",
      },
    ],
  },

  // ===========================================================================
  // MCQ PAPER 2: Class Practicals — Surveys, Interviews & Observations
  // answerIndex sequence: [1, 3, 0, 2, 1, 0, 3, 2, 0, 1, 3, 2, 1, 3, 0]
  // ===========================================================================
  {
    id: "1-concepts-methodology-m2",
    title: "MCQ Paper 2 — Class Practicals: Surveys, Interviews & Observations",
    level: "SL",
    questions: [
      {
        id: "1-concepts-methodology-m2-q01",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "experiments-surveys",
        strategy: "Diagnosing questionnaire wording errors",
        question:
          "A student questionnaire includes the 5-point Likert statement: 'School revision workshops are well organised and reduce my pre-exam anxiety.' What specific design flaw undermines this item's Measurement validity?",
        options: [
          "It uses an open-ended qualitative format that prevents quantitative tallying",
          "It is double-barrelled because it combines two distinct constructs in one rating",
          "It guarantees social desirability bias by forcing participants to write their name",
          "It creates order effects because respondents must complete two separate surveys",
        ],
        answerIndex: 1,
        hints: [
          "Count how many separate judgements a respondent is asked to make in one single sentence.",
          "What if a workshop is very well organised yet still leaves a student feeling anxious?",
        ],
        explanation:
          "Asking about *organisation* AND *anxiety reduction* in a single Likert item makes it **double-barrelled**. A respondent who agrees with one half and disagrees with the other cannot record an accurate answer, compromising construct validity (**Measurement**).",
      },
      {
        id: "1-concepts-methodology-m2-q02",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Apply",
        guideRef: "experiments-surveys",
        strategy: "Countering response-set bias on Likert scales",
        question:
          "Why do psychologists include both positively worded and reverse-scored statements within the same Likert-scale questionnaire?",
        options: [
          "To shorten completion time so non-response rates drop to zero automatically",
          "To convert quantitative attitude ratings into deductive qualitative themes",
          "To eliminate the need for stratified or random sampling of the population",
          "To detect and reduce acquiescence bias where respondents mechanically agree",
        ],
        answerIndex: 3,
        hints: [
          "Think about what happens if a tired participant ticks '4 — Agree' straight down the page.",
          "Which survey bias is nicknamed 'yea-saying'?",
        ],
        explanation:
          "Mixing positively framed and **reverse-scored** items disrupts **acquiescence bias** ('yea-saying'), where respondents habitually select Agree regardless of content, thereby protecting **Measurement** validity and **Bias** control.",
      },
      {
        id: "1-concepts-methodology-m2-q03",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "experiments-surveys",
        strategy: "Proportional stratified subsample formula",
        question:
          "A sixth-form college has 500 students in total, of whom 125 are in Year 13. A researcher draws a proportional stratified sample of 80 students for a sleep survey. How many Year 13 students should be selected?",
        options: [
          "20 Year 13 students",
          "25 Year 13 students",
          "32 Year 13 students",
          "40 Year 13 students",
        ],
        answerIndex: 0,
        hints: [
          "First find the proportion of Year 13 students in the whole college: 125 ÷ 500.",
          "Multiply that fraction by the target sample size of 80.",
        ],
        explanation:
          "Year 13 makes up {{125 / 500 = 0.25}} (25%) of the population. Multiplying by the sample size gives {{0.25 * 80 = 20}} Year 13 students. Choosing 25 confuses the percentage (25%) with the count of students.",
      },
      {
        id: "1-concepts-methodology-m2-q04",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "experiments-surveys",
        strategy: "Matching sampling methods to research contexts",
        question:
          "To study burnout among freelance night-shift paramedics — a group with no public directory — a researcher interviews three initial volunteers who then refer colleagues from their networks. Which sampling technique is used?",
        options: [
          "Simple random sampling from a complete national register",
          "Proportional stratified sampling across hospital departments",
          "Snowball sampling relying on participant peer referrals",
          "Systematic interval sampling selecting every tenth shift",
        ],
        answerIndex: 2,
        hints: [
          "Notice there is no complete sampling frame, so early participants recruit the next wave.",
          "Think of the metaphor of a sample growing as it rolls through a social network.",
        ],
        explanation:
          "**Snowball sampling** uses initial participants to recruit further contacts from hard-to-reach populations lacking a sampling frame. While practical, it introduces network-clustering **Bias** because referred peers often share similar attitudes.",
      },
      {
        id: "1-concepts-methodology-m2-q05",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "experiments-surveys",
        strategy: "Survey response rate formula",
        question:
          "A Class Practical team distributes 120 anonymous wellbeing questionnaires across Year 12 tutor groups and receives 90 completed forms back. What is the survey's percentage response rate?",
        options: [
          "67%",
          "75%",
          "80%",
          "90%",
        ],
        answerIndex: 1,
        hints: [
          "Use Response Rate (%) = (Completed ÷ Distributed) × 100.",
          "Simplify 90 ÷ 120 as a fraction before multiplying by 100.",
        ],
        explanation:
          "{{(90 / 120) * 100 = (3 / 4) * 100 = 75%}}. Reporting 90% confuses the raw number of completed returns with a percentage, while 25% would represent the non-response rate.",
      },
      {
        id: "1-concepts-methodology-m2-q06",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Compare",
        guideRef: "interviews-observations",
        strategy: "Semi-structured vs structured interviews",
        question:
          "Why is a semi-structured interview generally preferred over a strictly structured interview when exploring students' lived experiences of cultural transition?",
        options: [
          "It keeps consistent core topics while permitting flexible probes into unexpected meanings",
          "It guarantees complete anonymity because the researcher never meets the interviewee",
          "It eliminates interviewer effects by banning any verbal interaction during data collection",
          "It generates exact causal p-values without requiring verbatim transcription or coding",
        ],
        answerIndex: 0,
        hints: [
          "Contrast a rigid fixed script with a core guide plus follow-up questions.",
          "Think about how a researcher follows up an insightful personal comment.",
        ],
        explanation:
          "**Semi-structured interviews** combine a core schedule (ensuring comparability across participants) with flexible follow-up probes that capture rich, unexpected personal meanings (**Perspective**). Face-to-face interviews cannot be anonymous and do not yield causal p-values.",
      },
      {
        id: "1-concepts-methodology-m2-q07",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "interviews-observations",
        strategy: "Focus group Bias & Responsibility limits",
        question:
          "A researcher uses a 10-student focus group to investigate personal experiences of cyberbullying within the same year group. What combined Bias and Responsibility limitation is most acute?",
        options: [
          "Focus groups cannot produce verbal transcripts suitable for inductive thematic analysis",
          "Focus groups always take longer to collect initial responses than ten solo interviews",
          "Focus groups force participants onto closed Likert scales with low ecological validity",
          "Peer conformity and dominant voices distort disclosure while compromising confidentiality",
        ],
        answerIndex: 3,
        hints: [
          "Imagine speaking candidly about cyberbullying in front of nine classmates.",
          "Consider both who dominates the conversation and whether the researcher can enforce classmate secrecy.",
        ],
        explanation:
          "In a **focus group** on a sensitive topic, vocal peers and social desirability pressure can silence minority experiences (**Bias**), and the researcher cannot guarantee that fellow students will keep disclosures private afterward (**Responsibility / confidentiality**).",
      },
      {
        id: "1-concepts-methodology-m2-q08",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "interviews-observations",
        strategy: "Inductive vs deductive thematic analysis",
        question:
          "How does inductive thematic analysis differ from deductive thematic analysis when coding interview transcripts?",
        options: [
          "Inductive analysis counts word frequencies statistically; deductive analysis uses audio recordings",
          "Inductive analysis tests an existing model top-down; deductive analysis lets themes emerge freely",
          "Inductive analysis builds themes bottom-up from raw data; deductive applies pre-existing theory",
          "Inductive analysis requires covert observation; deductive analysis applies only to focus groups",
        ],
        answerIndex: 2,
        hints: [
          "Pair 'inductive' with *data-driven / bottom-up* and 'deductive' with *theory-driven / top-down*.",
          "Watch out for the reversed definition distractor!",
        ],
        explanation:
          "**Inductive thematic analysis** develops codes and themes bottom-up directly from participants' own transcripts without imposing a prior checklist, whereas **deductive thematic analysis** codes transcripts top-down using categories drawn from an established theory.",
      },
      {
        id: "1-concepts-methodology-m2-q09",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "interviews-observations",
        strategy: "Qualitative credibility checks",
        question:
          "After drafting five themes from semi-structured interviews with novice teachers, a researcher emails each interviewee a summary of their interpreted themes to check whether the summary accurately reflects their meaning. What procedure is this?",
        options: [
          "Member checking to strengthen qualitative credibility and limit researcher bias",
          "Counterbalancing to neutralise fatigue effects across sequential interview items",
          "Debriefing to repair severe psychological harm caused by covert deception",
          "Random allocation to equate teacher stress levels across experimental groups",
        ],
        answerIndex: 0,
        hints: [
          "The participants ('members' of the study) are *checking* the researcher's interpretation.",
          "Link this procedure to qualitative **credibility**.",
        ],
        explanation:
          "**Member checking** (participant validation) invites interviewees to review transcripts or draft themes so they can confirm or challenge the researcher's interpretation, directly enhancing qualitative **credibility** and curbing confirmation **Bias**.",
      },
      {
        id: "1-concepts-methodology-m2-q10",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "interviews-observations",
        strategy: "Classify observations across all 3 axes",
        question:
          "With prior school permission and visible researcher badges, two students sit quietly at the corner of the school library — without joining any study group — recording phone-checking habits on a tally sheet. How should this observation be classified?",
        options: [
          "Controlled, covert, participant observation",
          "Naturalistic, overt, non-participant observation",
          "Naturalistic, covert, non-participant observation",
          "Controlled, overt, participant observation",
        ],
        answerIndex: 1,
        hints: [
          "Check each axis independently: everyday library (setting), visible badges & permission (awareness), sitting quietly outside groups (role).",
          "Combine the three labels cleanly.",
        ],
        explanation:
          "The real school library makes it **naturalistic**, visible badges and prior permission make it **overt**, and sitting apart without joining study tables makes it **non-participant**.",
      },
      {
        id: "1-concepts-methodology-m2-q11",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "interviews-observations",
        strategy: "Inter-observer agreement (%) calculation",
        question:
          "Two independent coders score 60 thirty-second video intervals of preschool sharing behaviour using the same coding schedule and agree on 51 intervals. What is their percentage inter-observer agreement (IOA)?",
        options: [
          "75%",
          "80%",
          "82%",
          "85%",
        ],
        answerIndex: 3,
        hints: [
          "Divide agreements by total intervals and multiply by 100: (51 ÷ 60) × 100.",
          "Notice 51 ÷ 60 simplifies by dividing top and bottom by 3 to 17 ÷ 20.",
        ],
        explanation:
          "{{IOA (%) = (51 / 60) * 100 = (17 / 20) * 100 = 85%}}, exceeding the conventional 80% benchmark for strong inter-observer reliability (**Measurement**). A common error is subtracting 9 from 100 to guess 91% instead of dividing by 60.",
      },
      {
        id: "1-concepts-methodology-m2-q12",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "interviews-observations",
        strategy: "Event sampling vs time sampling",
        question:
          "During a 20-minute playground observation, an observer records a checkmark every single time any child offers to share a toy, regardless of when it occurs. Which observational sampling rule is being used?",
        options: [
          "Time sampling — because the overall observation lasts 20 minutes",
          "Stratified sampling — because every child has an equal chance of selection",
          "Event sampling — because every discrete instance of the target act is tallied",
          "Snowball sampling — because one sharing child triggers another child to share",
        ],
        answerIndex: 2,
        hints: [
          "Does the observer look up only at fixed intervals (e.g. every 30 seconds), or tally every occurrence continuously?",
          "Discrete, infrequent behaviours are best captured by counting each *event*.",
        ],
        explanation:
          "**Event sampling** records every occurrence of a defined discrete behaviour throughout the observation window, making it ideal for infrequent acts like spontaneous sharing that **time sampling** might miss between checkpoints.",
      },
      {
        id: "1-concepts-methodology-m2-q13",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "interviews-observations",
        strategy: "Diagnosing reactivity in overt observations",
        question:
          "In an overt classroom observation of mobile-phone distraction, students keep their phones locked in their bags for the entire hour even though teachers normally report frequent checking. Which phenomenon best explains this discrepancy?",
        options: [
          "Experimenter counterbalancing — trial sequence improved student self-discipline",
          "Hawthorne reactivity — knowing they are watched altered natural student behaviour",
          "Acquiescence bias — students agreed uniformly with closed Likert survey items",
          "Selective attrition — distracted students dropped out before the observation began",
        ],
        answerIndex: 1,
        hints: [
          "Compare how people behave when unobserved versus when an observer sits visibly in the room.",
          "Recall the classic workplace-study name for observer reactivity.",
        ],
        explanation:
          "The **Hawthorne (reactivity) effect** occurs when participants modify their behaviour simply because they know they are being observed, lowering ecological validity (**Measurement** & **Bias**) in overt observations.",
      },
      {
        id: "1-concepts-methodology-m2-q14",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "interviews-observations",
        strategy: "Methodological triangulation logic",
        question:
          "To study study-group collaboration, a team pairs a structured non-participant observation with follow-up semi-structured interviews and an anonymous Likert survey. What is the main scientific value of this methodological triangulation?",
        options: [
          "It guarantees causal proof by converting observational notes into a true lab experiment",
          "It removes the ethical requirement to obtain informed consent from student volunteers",
          "It allows researchers to discard any interview quotes that contradict the survey mean",
          "It cross-checks enacted behaviour against lived explanations to strengthen credibility",
        ],
        answerIndex: 3,
        hints: [
          "Ask what each method reveals that the others cannot capture alone.",
          "Triangulation does not magically create Causality or let researchers delete inconvenient data.",
        ],
        explanation:
          "**Methodological triangulation** combines complementary lenses — observable action (observation), subjective reasoning (interviews), and scalable patterns (survey) — so each method offsets the others' biases, boosting overall **credibility** and **Measurement** validity.",
      },
      {
        id: "1-concepts-methodology-m2-q15",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Examine",
        guideRef: "interviews-observations",
        strategy: "HL Qualitative Rigour: reflexivity",
        question:
          "While analysing interviews on exam stress, a researcher keeps a personal research journal documenting how their own background as a former top-achieving IB student might steer them toward noticing perfectionism over financial stress. Which qualitative rigour standard does this directly uphold?",
        options: [
          "Reflexivity and confirmability — exposing how researcher assumptions shape interpretation",
          "Test–retest reliability — verifying that numeric anxiety scores stay constant over weeks",
          "Internal causal validity — isolating perfectionism as the manipulated independent variable",
          "Population generalisability — ensuring findings statistically represent every IB school globally",
        ],
        answerIndex: 0,
        hints: [
          "Focus on the researcher scrutinising their *own* personal lens and interpretive assumptions.",
          "Which qualitative trustworthiness criterion pairs directly with a reflexive journal?",
        ],
        explanation:
          "Personal and epistemological **reflexivity** makes the researcher's assumptions transparent so readers can audit how interpretations arose from the data rather than unexamined confirmation **Bias**, directly supporting qualitative **confirmability**.",
      },
      {
        id: "1-concepts-methodology-m2-q16",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "experiments-surveys",
        strategy: "Purposive sampling criteria",
        question:
          "To study academic adjustment after international relocation, a researcher specifically recruits 14 sixth-form students who moved to a new country within the past twelve months. Which sampling method is used?",
        options: [
          "Simple random sampling giving every pupil in the country an equal selection chance",
          "Snowball sampling where initial participants recruit acquaintances without set criteria",
          "Purposive sampling deliberately targeting participants with specific lived experience",
          "Proportional stratified sampling dividing an entire city into equal age percentages",
        ],
        answerIndex: 2,
        hints: [
          "Notice that participants were chosen *on purpose* because they met a concrete experience criterion.",
          "Contrast recruiting by specific eligibility criteria with peer-chain referrals or equal-chance draws.",
        ],
        explanation:
          "**Purposive sampling** deliberately recruits individuals who possess particular characteristics or lived experiences relevant to the research aim (common in interviews and targeted surveys). Students often confuse purposive sampling with **snowball sampling**, which specifically relies on existing participants referring new contacts from their networks.",
      },
      {
        id: "1-concepts-methodology-m2-q17",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "experiments-surveys",
        strategy: "Low response rate & non-response bias",
        question:
          "A university emails a sleep-habits questionnaire to 600 undergraduates, yet only 96 reply (a 16% response rate), predominantly health-conscious students interested in sleep tracking. Which Bias threat most seriously weakens population validity?",
        options: [
          "Acquiescence bias caused by respondents selecting neutral midpoint ratings repeatedly",
          "Experimenter expectancy bias caused by researchers reading questions aloud inconsistently",
          "Hawthorne reactivity caused by filming students' bedrooms without obtaining consent",
          "Non-response bias because the 84% who did not reply likely differ systematically from responders",
        ],
        answerIndex: 3,
        hints: [
          "Compare the 16% who chose to answer with the 84% who ignored the email.",
          "What specific sampling bias grows sharply whenever a survey's response rate is very low?",
        ],
        explanation:
          "A 16% response rate introduces severe **non-response bias**: the motivated minority who respond often differ systematically in sleep habits and attitudes from the silent 84% majority, undermining population validity (**Bias**). Assuming that emailing all 600 students guarantees a representative sample is a common survey trap.",
      },
      {
        id: "1-concepts-methodology-m2-q18",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "interviews-observations",
        strategy: "Participant observation objectivity risk",
        question:
          "An observational researcher joins a high-school robotics team as an active member for four months to study leadership conflict, gradually forming close friendships and siding with team captains during disputes. Which observational limitation has emerged?",
        options: [
          "Time sampling omission caused by checking behaviour only every thirty seconds",
          "Loss of analytical objectivity ('going native') and altered group dynamics in participant observation",
          "Complete absence of insider Perspective due to sitting behind a one-way mirror",
          "Imposed-etic translation error caused by administering back-translated Likert scales",
        ],
        answerIndex: 1,
        hints: [
          "Look at the researcher's role: they joined the group actively and started taking sides emotionally.",
          "Recall the classic term for a participant observer losing detachment inside the host group.",
        ],
        explanation:
          "Active **participant observation** grants rich insider **Perspective**, but risks **'going native'** — losing analytical objectivity — while the researcher's active involvement can alter natural group dynamics (**Bias**). Mistaking this for detached mirror watching reverses the trade-off between participant and non-participant roles.",
      },
      {
        id: "1-concepts-methodology-m2-q19",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "interviews-observations",
        strategy: "Time sampling trade-off vs event sampling",
        question:
          "An observer uses 60-second time sampling during a 30-minute seminar to log continuous note-taking, yet realizes afterward that several brief 5-second hand-raises occurring between timer chimes went unrecorded. What explains this gap?",
        options: [
          "Time sampling forbids observers from creating mutually exclusive behavioural categories",
          "Time sampling always produces inter-observer agreement scores below the 80% target",
          "Time sampling records only what occurs at fixed checkpoints, so brief acts between intervals are missed",
          "Time sampling converts overt naturalistic observations into covert controlled lab trials",
        ],
        answerIndex: 2,
        hints: [
          "Picture what the observer is coding between Second 1 and Second 59 when using 60-second checkpoints.",
          "Compare how time sampling handles continuous behaviours versus brief discrete acts.",
        ],
        explanation:
          "**Time sampling** logs behaviour only at predetermined intervals (ideal for continuous states like on-task attention), so brief, sporadic acts occurring between checkpoints go unrecorded — which is why **event sampling** fits discrete infrequent acts better. Blaming low inter-observer agreement misses that even two perfectly agreeing coders miss acts between chimes.",
      },
      {
        id: "1-concepts-methodology-m2-q20",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Evaluate",
        guideRef: "interviews-observations",
        strategy: "Handling participant disagreement in member checking",
        question:
          "During member checking of a qualitative study on procrastination, one interviewee disputes the researcher's draft theme of 'fear of failure', insisting they simply prefer working late at night. How should a rigorous qualitative psychologist respond?",
        options: [
          "Document the disagreement transparently through reflexivity rather than hiding it or auto-deleting the theme",
          "Delete the interviewee's entire transcript silently so the remaining dataset looks completely unanimous",
          "Override the interviewee without noting their objection because researchers always hold objective truth",
          "Abandon thematic analysis immediately and convert the interview into a closed 5-point Likert survey",
        ],
        answerIndex: 0,
        hints: [
          "Consider why a participant might push back on a latent interpretive theme such as avoidance.",
          "Which qualitative practice keeps analytical decisions honest when researcher and participant views diverge?",
        ],
        explanation:
          "Qualitative rigour treats **member checking** as a dialogue, not a veto: participants may feel uncomfortable recognising a latent pattern (such as avoidance), so the psychologist preserves transparency by documenting the disagreement via **reflexivity** alongside the participant's counter-interpretation. Silently deleting transcripts or ignoring objections undermines **confirmability** and **credibility**.",
      },
    ],
  },

  // ===========================================================================
  // MCQ PAPER 3: Ethics, Paper 2 Unseen-Study Evaluation & HL Synthesis
  // answerIndex sequence: [3, 1, 2, 0, 2, 3, 1, 0, 1, 2, 0, 3, 2, 0, 1]
  // ===========================================================================
  {
    id: "1-concepts-methodology-m3",
    title: "MCQ Paper 3 — Ethics, Paper 2 Evaluation & HL Methodological Synthesis",
    level: "SL",
    questions: [
      {
        id: "1-concepts-methodology-m3-q01",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "ethics-unseen-study-paper2",
        strategy: "Anonymity vs confidentiality distinction",
        question:
          "A student conducts face-to-face interviews with six classmates and replaces their real names with 'Participant A–F' in the report. Which ethical safeguard has the student actually achieved?",
        options: [
          "Complete anonymity — because no human being can ever connect quotes to a student",
          "Informed assent — because pseudonyms replace the need for written permission slips",
          "Debriefing — because anonymised transcripts automatically restore participants' mood",
          "Confidentiality — because the interviewer knows identities but protects them from others",
        ],
        answerIndex: 3,
        hints: [
          "Does the interviewer themselves still know who said what during the face-to-face conversation?",
          "Recall the exact boundary between anonymity and confidentiality.",
        ],
        explanation:
          "Because the researcher saw and spoke with the interviewees, the data are **confidential** (identities are protected from outside readers via pseudonyms and secure storage), **not anonymous** (where not even the researcher can link data to an individual).",
      },
      {
        id: "1-concepts-methodology-m3-q02",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "ethics-unseen-study-paper2",
        strategy: "Vulnerable population consent protocol",
        question:
          "A researcher plans an overt memory game with 13-year-old middle-school pupils. Which consent procedure satisfies IB ethical Responsibility?",
        options: [
          "Collecting verbal approval solely from the school principal without informing families",
          "Obtaining written parental/guardian informed consent alongside the child's own assent",
          "Running the task covertly first and emailing parents a debriefing letter afterward",
          "Having the 13-year-olds sign an adult legal waiver promising not to withdraw early",
        ],
        answerIndex: 1,
        hints: [
          "Children under 16 are classed as a vulnerable population with two consent requirements.",
          "Both legal guardians AND the young person themselves must agree willingly.",
        ],
        explanation:
          "Ethical **Responsibility** with minors requires written **parental/guardian informed consent** combined with age-appropriate **assent** from the child, preserving the child's right to decline or withdraw at any moment.",
      },
      {
        id: "1-concepts-methodology-m3-q03",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Apply",
        guideRef: "ethics-unseen-study-paper2",
        strategy: "Justified deception criteria",
        question:
          "Under IB, APA, and BPS ethical guidelines, when is mild deception in a psychological experiment considered ethically justifiable?",
        options: [
          "Whenever revealing the true aim would require extra time to explain during recruitment",
          "Whenever the study involves a famous classic paradigm previously run before 1975",
          "Only when scientifically essential, minimal risk, and followed by thorough debriefing",
          "Only when participants are university psychology students earning compulsory credits",
        ],
        answerIndex: 2,
        hints: [
          "Three safeguards must hold simultaneously: scientific necessity, harm threshold, and post-study action.",
          "Does prestige of a classic study or convenience ever excuse deception?",
        ],
        explanation:
          "Deception is acceptable **only** when non-deceptive alternatives would invalidate the scientific aim (e.g. preventing severe demand characteristics), predicted distress does not exceed everyday life, and participants receive an immediate, thorough **debriefing** with the right to withdraw their data.",
      },
      {
        id: "1-concepts-methodology-m3-q04",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "ethics-unseen-study-paper2",
        strategy: "Limits of post-study debriefing",
        question:
          "An unseen experiment tells anxious undergraduates they scored in the bottom 2% of an intelligence test to induce acute shame, then reassures them 15 minutes later during debriefing. Why does this still breach ethical Responsibility?",
        options: [
          "Debriefing cannot retroactively justify inflicting foreseeable acute psychological harm",
          "Debriefing is only valid when delivered via email at least one week after testing",
          "Undergraduates cannot legally give informed consent to cognitive testing procedures",
          "Intelligence tasks cannot be scored quantitatively in experimental psychology trials",
        ],
        answerIndex: 0,
        hints: [
          "Ask whether apologising afterward erases intentional acute distress caused during the study.",
          "Check the principle of protection from psychological harm.",
        ],
        explanation:
          "**Protection from psychological harm** prohibits exposing participants — especially already anxious individuals — to foreseeable acute humiliation or distress. While **debriefing** is mandatory after mild deception, it never grants a licence to inflict harm.",
      },
      {
        id: "1-concepts-methodology-m3-q05",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "ethics-unseen-study-paper2",
        strategy: "Russell & Burch's 3Rs — Replacement",
        question:
          "Instead of conducting invasive brain-lesion surgery on lab rats to map memory consolidation, a university lab uses non-invasive fMRI imaging with consenting human volunteers and computational neural models. Which of the 3Rs is demonstrated?",
        options: [
          "Reduction — cutting the statistical sample size of an animal cohort",
          "Refinement — upgrading cage enrichment and post-surgical pain relief",
          "Replacement — substituting non-animal methodologies for animal testing",
          "Replication — repeating an earlier animal protocol with new observers",
        ],
        answerIndex: 2,
        hints: [
          "Notice that zero animals are used in the redesigned investigation.",
          "Match the three Rs: Replacement (no animals), Reduction (fewer animals), Refinement (better welfare).",
        ],
        explanation:
          "Moving away from animal testing altogether by adopting human fMRI and computer simulations exemplifies **Replacement** in Russell & Burch's 3Rs framework of animal ethical **Responsibility**.",
      },
      {
        id: "1-concepts-methodology-m3-q06",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "ethics-unseen-study-paper2",
        strategy: "Russell & Burch's 3Rs — Refinement",
        question:
          "A behavioural neuroscience facility upgrades rodent housing to social groups with nesting materials, introduces gentle tunnel-handling, and uses targeted analgesia to minimise discomfort. Which of the 3Rs do these measures illustrate?",
        options: [
          "Replacement — eliminating all biological animal subjects from laboratory study",
          "Reduction — lowering the total number of rodents recruited via power analysis",
          "Reflexivity — documenting researchers' personal assumptions in an audit journal",
          "Refinement — modifying husbandry and procedures to minimise suffering and stress",
        ],
        answerIndex: 3,
        hints: [
          "Animals are still studied, and sample size wasn't mentioned — what *did* improve?",
          "Which 'R' focuses on reducing pain, distress, and improving animal welfare?",
        ],
        explanation:
          "Enriched social housing, low-stress handling, and analgesia directly improve animal welfare and minimise suffering — the exact definition of **Refinement**.",
      },
      {
        id: "1-concepts-methodology-m3-q07",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Apply",
        guideRef: "ethics-unseen-study-paper2",
        strategy: "Russell & Burch's 3Rs — Reduction",
        question:
          "By running a statistical power analysis and reusing baseline neuroimaging data from an open repository, researchers lower their required macaque sample from 40 to 16 without weakening statistical validity. Which of the 3Rs is achieved?",
        options: [
          "Replacement — using synthetic cell cultures instead of living primates",
          "Reduction — minimising animal numbers while preserving scientific rigour",
          "Refinement — administering soothing music during scanner acclimatisation",
          "Randomisation — allocating primates evenly into treatment and control cages",
        ],
        answerIndex: 1,
        hints: [
          "Track the exact change: 40 animals down to 16 animals through power calculation and shared data.",
          "Which of the 3Rs minimises cohort size without sacrificing valid conclusions?",
        ],
        explanation:
          "**Reduction** minimises the number of animals used in research through statistical power planning, shared open datasets, or efficient repeated-measures protocols without compromising valid conclusions.",
      },
      {
        id: "1-concepts-methodology-m3-q08",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "ethics-unseen-study-paper2",
        strategy: "Power dynamics & coercion in informed consent",
        question:
          "A corporate manager distributes a workplace-burnout survey during a mandatory staff meeting and asks employees to hand completed forms directly back to her desk. Which ethical Responsibility issue is most severely compromised?",
        options: [
          "Voluntary informed consent and confidentiality due to workplace power imbalance",
          "Animal welfare refinement because employees were tested in an artificial lab room",
          "Inter-observer reliability because only one manager collected the survey sheets",
          "Asymmetric carryover because staff completed two experimental conditions in sequence",
        ],
        answerIndex: 0,
        hints: [
          "Think about whether an employee feels genuinely free to say 'no' to their direct boss.",
          "Handing forms straight to the manager's desk also compromises privacy.",
        ],
        explanation:
          "When an authority figure (manager, teacher, clinician) directly recruits subordinates and collects responses personally, **power imbalance** creates subtle **coercion** — undermining voluntary **informed consent**, **right to withdraw**, and **confidentiality**.",
      },
      {
        id: "1-concepts-methodology-m3-q09",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "ethics-unseen-study-paper2",
        strategy: "Weighing ecological validity against privacy rights",
        question:
          "To eliminate Hawthorne reactivity, a student proposes hiding an audio recorder inside a private university dormitory lounge to capture authentic peer gossip without informing residents. Why must an ethics panel reject this design?",
        options: [
          "Because audio recordings cannot be analysed using inductive thematic coding",
          "Because covert recording in a private space violates consent and privacy rights",
          "Because peer gossip lacks sufficient construct validity for sociocultural study",
          "Because university lounges always introduce severe order effects across trials",
        ],
        answerIndex: 1,
        hints: [
          "Distinguish public behaviour where people expect to be observed from private residential spaces.",
          "Does lowering reactivity justify secret recording in someone's home/dorm?",
        ],
        explanation:
          "Covert observation may only be considered in genuinely public settings where people expect to be seen; secretly recording private conversations in a residential lounge severely breaches **informed consent**, **privacy/confidentiality**, and ethical **Responsibility**.",
      },
      {
        id: "1-concepts-methodology-m3-q10",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Apply",
        guideRef: "ethics-unseen-study-paper2",
        strategy: "Top-band Paper 2 Section B evaluation structure",
        question:
          "Which paragraph structure best meets top-band criteria in an FA2027 Paper 2 Section B unseen-study evaluation?",
        options: [
          "Memorising a fixed list of five textbook criticisms regardless of the stimulus study",
          "Summarising every sentence of the stimulus without naming any Core Concepts or flaws",
          "Naming a Core Concept, quoting stimulus specifics, tracing impact, and weighing a fix",
          "Arguing that the unseen study is completely worthless because sample size is below 500",
        ],
        answerIndex: 2,
        hints: [
          "Recall the C–E–I–M blueprint for Paper 2 Section B.",
          "Examiners reward grounded, concept-driven analysis rather than generic memorised filler.",
        ],
        explanation:
          "Top-band Paper 2 evaluations use the **C–E–I–M** pattern: explicitly naming a **Core Concept**, anchoring to **Evidence** from the unseen stimulus, tracing its **Impact** on validity/ethics, and weighing a realistic **Modification** along with its methodological trade-off.",
      },
      {
        id: "1-concepts-methodology-m3-q11",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Distinguish",
        guideRef: "six-core-concepts",
        strategy: "HL Perspective: emic vs imposed etic",
        question:
          "A research group administers an unchanged Western individualism-based coping checklist to an Indigenous Amazonian community and labels low scores as 'poor coping skills'. Which HL conceptual flaw is illustrated?",
        options: [
          "Imposed etic Perspective — assuming Western constructs apply universally across cultures",
          "Emic insider reflexivity — tailoring local constructs too narrowly to a single village",
          "Differential attrition — losing more participants from the control arm than treatment arm",
          "Acquiescence bias — respondents agreeing with every positively phrased Likert item",
        ],
        answerIndex: 0,
        hints: [
          "Distinguish studying a culture from within (*emic*) versus exporting an outside standard as universal (*imposed etic*).",
          "Notice the ethnocentric labelling of unfamiliar coping styles as 'poor'.",
        ],
        explanation:
          "Exporting a Western-normed checklist as though it were culture-free commits an **imposed etic** fallacy under **Perspective** and **Bias**, distorting **Measurement** validity by misreading culturally adaptive communal coping as deficiency.",
      },
      {
        id: "1-concepts-methodology-m3-q12",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Identify",
        guideRef: "interviews-observations",
        strategy: "HL Qualitative Trustworthiness criteria",
        question:
          "In a qualitative interview study of teenage esports athletes, the author provides rich contextual detail about the academy schedule, coaching hierarchy, and cultural norms so readers can judge whether findings apply to other youth clubs. Which trustworthiness criterion is supported?",
        options: [
          "Internal causal validity via random allocation",
          "Inter-observer agreement above the 80% threshold",
          "Statistical generalisability via random population sampling",
          "Transferability achieved through detailed thick description",
        ],
        answerIndex: 3,
        hints: [
          "Qualitative research does not seek statistical population generalisation — what is its qualitative equivalent?",
          "Pair the phrase 'thick description' with its matching trustworthiness criterion.",
        ],
        explanation:
          "**Thick description** — documenting rich contextual details of setting, culture, and participants — allows readers to decide whether qualitative insights apply to comparable contexts, establishing **transferability**.",
      },
      {
        id: "1-concepts-methodology-m3-q13",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Analyse",
        guideRef: "experiments-surveys",
        strategy: "Cross-cultural survey equivalence (Measurement)",
        question:
          "Before running a cross-cultural anxiety survey in Singapore, Madrid, and Seoul, a team translates the English items into Mandarin, Spanish, and Korean, then hires independent bilinguals to translate each version back into English. What is the main purpose of this back-translation?",
        options: [
          "To eliminate social desirability bias across all three participating nations",
          "To satisfy informed consent requirements without translating consent forms",
          "To verify semantic equivalence and protect construct validity across languages",
          "To turn a cross-sectional survey into a causal double-blind laboratory trial",
        ],
        answerIndex: 2,
        hints: [
          "Think about idioms like 'feeling blue' or 'on edge' — what happens if translated literally?",
          "Back-translation protects **Measurement** equivalence across cultural versions.",
        ],
        explanation:
          "**Back-translation** exposes subtle shifts in emotional nuance or idiomatic meaning across languages, protecting cross-cultural **construct validity** (**Measurement**) and reducing linguistic **Bias**.",
      },
      {
        id: "1-concepts-methodology-m3-q14",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Evaluate",
        guideRef: "ethics-unseen-study-paper2",
        strategy: "Differential attrition & internal validity",
        question:
          "In an 8-week mindfulness intervention trial, the mindfulness group starts with 40 volunteers and finishes with 28 (30% attrition), while the control group starts with 40 and finishes with 38 (5% attrition). Why does this differential attrition threaten Causality?",
        options: [
          "If stressed or sceptical volunteers selectively quit the mindfulness arm, remaining groups are no longer equivalent",
          "Because ethical guidelines forbid participants from exercising their right to withdraw during 8-week trials",
          "Because losing 12 participants automatically guarantees that inter-observer reliability falls below 50%",
          "Because any study lasting eight weeks must use covert naturalistic observation instead of an experiment",
        ],
        answerIndex: 0,
        hints: [
          "Random allocation equated the two groups at Week 1 — are the two *finishing* groups still equivalent at Week 8?",
          "Ask *who* is most likely to quit a demanding daily mindfulness routine.",
        ],
        explanation:
          "**Differential attrition** (30% vs 5% dropout) breaks the baseline equivalence created by random allocation: if the most stressed or unmotivated participants quit the intervention arm, higher finishing scores could reflect survivor **Bias** rather than true treatment **Causality**.",
      },
      {
        id: "1-concepts-methodology-m3-q15",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Examine",
        guideRef: "six-core-concepts",
        strategy: "HL Culture & Measurement: ecological fallacy",
        question:
          "A national survey scores Country X high on collectivism. A student then concludes that any individual teenager born in Country X must automatically prefer group study over solo revision. Which reasoning error has the student committed?",
        options: [
          "Confirmation bias — ignoring positive correlations in a scatterplot",
          "Ecological fallacy — inferring an individual's traits directly from a group average",
          "Hawthorne reactivity — assuming teenagers perform differently when observed",
          "Acquiescence bias — assuming respondents agree with negatively worded statements",
        ],
        answerIndex: 1,
        hints: [
          "Notice the jump from a *country-level* aggregate score to a *single individual*.",
          "Recall the methodological fallacy warning against stereotyping individuals from cultural averages.",
        ],
        explanation:
          "The **ecological fallacy** occurs when group-level cultural averages (e.g. national collectivism scores) are erroneously applied to predict a specific individual's traits or behaviour — ignoring wide within-culture variation (**Bias** & **Perspective**).",
      },
      {
        id: "1-concepts-methodology-m3-q16",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "ethics-unseen-study-paper2",
        strategy: "Scope of right to withdraw (during & post-study)",
        question:
          "Immediately after completing a laboratory memory trial, an adult volunteer decides they no longer want their responses included in the study dataset. What does ethical Responsibility require regarding their right to withdraw?",
        options: [
          "The right to withdraw expires automatically once a participant finishes the final trial",
          "Researchers may keep the data unless the volunteer refunds any promised travel reimbursement",
          "Data withdrawal is permitted only for minors under 16 who were recruited through schools",
          "Participants may stop at any point without penalty and withdraw their data prior to anonymisation",
        ],
        answerIndex: 3,
        hints: [
          "Check both parts of the IB/APA/BPS operational standard for right to withdraw.",
          "Does anonymisation set a practical boundary on when individual data can still be located and removed?",
        ],
        explanation:
          "Under ethical **Responsibility**, the **right to withdraw** covers stopping during testing without penalty *and* requesting removal of one's data afterward (for example during debriefing), up until the point where data are irreversibly anonymised. A frequent trap is assuming right to withdraw ends once data collection finishes or that reimbursement can be withheld as a penalty.",
      },
      {
        id: "1-concepts-methodology-m3-q17",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "ethics-unseen-study-paper2",
        strategy: "Indirect identification breaching confidentiality",
        question:
          "In a qualitative report on a small rural island school, the author replaces a teacher's name with 'Teacher K' but publishes their exact subject, 27 years of tenure, and village name alongside candid quotes. Which ethical standard is still compromised?",
        options: [
          "Confidentiality, because unique demographic details enable readers to identify the interviewee despite the pseudonym",
          "Replacement, because human case studies should have been replaced by computational neural models",
          "Counterbalancing, because quoting a single teacher introduces order effects across interview questions",
          "Random allocation, because one rural school fails to assign teachers evenly across conditions",
        ],
        answerIndex: 0,
        hints: [
          "Ask whether someone in that small island community could easily figure out who 'Teacher K' is.",
          "Does swapping a real name for a letter automatically prevent indirect identification?",
        ],
        explanation:
          "**Confidentiality** requires preventing external readers from identifying participants — publishing a unique combination of small town, subject, and 27-year tenure breaches confidentiality even when a pseudonym is used. A common misconception is assuming pseudonyms alone protect privacy without redacting identifying contextual clues.",
      },
      {
        id: "1-concepts-methodology-m3-q18",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Apply",
        guideRef: "ethics-unseen-study-paper2",
        strategy: "Weighing methodological trade-offs in Paper 2 C–E–I–M",
        question:
          "While evaluating an unseen covert playground observation on Paper 2 Section B, a candidate recommends switching to an overt observation with full informed consent. Which addition best completes the 'Modification & Trade-off' (M) step of C–E–I–M?",
        options: [
          "Claiming that overt consent eliminates every validity and sampling limitation simultaneously",
          "Proposing that covert filming in private rooms would deliver stronger experimental Causality",
          "Noting that overt consent upholds ethical Responsibility but may trigger Hawthorne reactivity",
          "Repeating the exact wording of the stimulus without evaluating how the change alters data quality",
        ],
        answerIndex: 2,
        hints: [
          "Remember what the 'M' step requires: a realistic improvement PLUS the new limitation it introduces.",
          "What behavioural shift happens when people know an observer is watching them?",
        ],
        explanation:
          "Top-band **C–E–I–M** writing pairs every proposed modification with its **methodological trade-off**: moving from covert to overt observation satisfies **Responsibility** (informed consent), but participant awareness risks **Hawthorne reactivity**, lowering ecological validity. Claiming a redesign fixes everything cost-free is a classic Paper 2 exam mistake.",
      },
      {
        id: "1-concepts-methodology-m3-q19",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "ethics-unseen-study-paper2",
        strategy: "Socially responsible reporting beyond data collection",
        question:
          "A small correlational study finds a modest association between fast-paced mobile games and classroom fidgeting, and the research institute's press release declares 'Mobile games permanently rewire teen brains.' Which dimension of Responsibility is violated?",
        options: [
          "Animal welfare refinement, because teenagers were not tested alongside enriched rodent cohorts",
          "Participant debriefing, because press releases must contain every participant's real surname",
          "Operationalisation of inter-observer agreement, because mobile games require two coders",
          "Socially responsible reporting, by overclaiming unproven causal harm and misleading the public",
        ],
        answerIndex: 3,
        hints: [
          "Remember that Responsibility governs both participant protection AND how findings are communicated to society.",
          "Compare what a modest correlation actually shows with the deterministic headline 'permanently rewire'.",
        ],
        explanation:
          "Under the Core Concept of **Responsibility**, psychologists must communicate findings accurately — reporting effect sizes transparently and avoiding sensationalised causal claims from correlational evidence (**socially responsible reporting**). Students often wrongly assume Responsibility ends the moment participants walk out of the lab.",
      },
      {
        id: "1-concepts-methodology-m3-q20",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Distinguish",
        guideRef: "interviews-observations",
        strategy: "HL Qualitative Trustworthiness — Dependability & audit trail",
        question:
          "To allow independent reviewers to trace every analytical choice from raw interview transcripts through codebook revisions to final themes, a qualitative research team maintains timestamped coding memos and versioned decision logs. Which trustworthiness criterion is primarily upheld?",
        options: [
          "Transferability, which relies on thick contextual description of participants' cultural setting",
          "Dependability, because a transparent audit trail documents consistent, traceable analytical procedures",
          "Population validity, which relies on proportional stratified sampling across an entire country",
          "Internal causal validity, which relies on double-blind random allocation to experimental groups",
        ],
        answerIndex: 1,
        hints: [
          "Match the four pillars of qualitative trustworthiness: Credibility, Transferability, Dependability, Confirmability.",
          "Which exact pillar is paired with an **audit trail** documenting procedural consistency?",
        ],
        explanation:
          "In Lincoln and Guba's qualitative trustworthiness quartet, maintaining a transparent **audit trail** of coding memos and decision logs directly supports **dependability** (the qualitative counterpart to procedural reliability). Students frequently mix this up with **transferability**, which relies instead on thick description of the social context.",
      },
    ],
  },

  // ===========================================================================
  // MCQ PAPER 4: Core Concepts, Experimental Rigour & Quantitative Methods
  // answerIndex sequence: [0, 3, 1, 2, 0, 2, 3, 1, 3, 0, 1, 2, 3, 1, 0, 2, 1, 3, 2, 0]
  // ===========================================================================
  {
    id: "1-concepts-methodology-m4",
    title: "MCQ Paper 4 — Core Concepts, Experimental Rigour & Quantitative Methods",
    level: "SL",
    questions: [
      {
        id: "1-concepts-methodology-m4-q01",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "six-core-concepts",
        strategy: "Empirical scientific language — avoiding 'proves'",
        question:
          "When concluding an IB Psychology essay on a well-controlled experiment showing higher quiz scores after spaced retrieval than massed re-reading, which phrasing best matches scientific reporting standards?",
        options: [
          "The findings support the hypothesis that spaced retrieval enhances short-term retention in this sample",
          "The findings permanently prove that spaced retrieval guarantees top examination grades for every learner",
          "The findings prove that massed re-reading causes irreversible hippocampal memory decay across cultures",
          "The findings eliminate any possibility that future replications could identify contextual moderators",
        ],
        answerIndex: 0,
        hints: [
          "Recall the key exam-mistake rule about absolute certainty words like 'proves' in psychology.",
          "Empirical findings remain open to replication, contextual limits, and new perspectives.",
        ],
        explanation:
          "Empirical psychological evidence **supports**, **suggests**, or **indicates** a hypothesis rather than 'proving' it absolutely, because future replications, sample shifts, or alternative **Perspectives** may qualify the finding. Using 'proves' is a classic IB exam mistake that signals uncritical scientific reasoning.",
      },
      {
        id: "1-concepts-methodology-m4-q02",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "experiments-surveys",
        strategy: "Extraneous variables becoming systematic confounds",
        question:
          "In an experiment testing whether desk plants boost reading comprehension, the plant group is tested at 9:00 a.m. in a quiet sunlit room whereas the no-plant group is tested at 3:30 p.m. beside loud drilling. What have time of day and drilling noise become?",
        options: [
          "Operationalised dependent variables improving construct precision across groups",
          "Standardised control procedures preventing demand characteristics in volunteers",
          "Proportional stratified subgroups ensuring balanced population representation",
          "Confounding variables that vary systematically with the IV and undermine Causality",
        ],
        answerIndex: 3,
        hints: [
          "Notice that noise and afternoon fatigue affect *only* the no-plant condition rather than both groups equally.",
          "What do we call an uncontrolled extraneous variable that covaries systematically with the IV?",
        ],
        explanation:
          "Because afternoon fatigue and construction noise occur exclusively in the no-plant condition, they have become **confounding variables** that offer an alternative explanation for lower comprehension scores, severely weakening **Causality** and internal validity. Confusing systematic confounds with standardised controls reverses how experimental rigour works.",
      },
      {
        id: "1-concepts-methodology-m4-q03",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "experiments-surveys",
        strategy: "Survey response rate calculation",
        question:
          "A school wellbeing team emails a stress-coping questionnaire to 250 sixth-form students and receives 175 completed submissions. What is the survey's percentage response rate?",
        options: [
          "60%",
          "70%",
          "75%",
          "30%",
        ],
        answerIndex: 1,
        hints: [
          "Apply {{Response Rate (%) = (Completed / Distributed) * 100}}.",
          "Simplify {{175 / 250}} by dividing numerator and denominator by 25.",
        ],
        explanation:
          "{{(175 / 250) * 100 = (7 / 10) * 100 = 70%}}. Selecting 30% falls into the common trap of calculating the **non-response rate** ({{75 / 250 = 30%}}) instead of the completed response rate.",
      },
      {
        id: "1-concepts-methodology-m4-q04",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "experiments-surveys",
        strategy: "Demand characteristics vs experimenter bias",
        question:
          "During a laboratory facial-recognition task, several volunteers spot a whiteboard reading 'Sleep-Deprived Group' and deliberately try harder to concentrate so they will not appear impaired. Which specific Bias threat is occurring?",
        options: [
          "Experimenter expectancy bias caused by researchers misreading reaction timers",
          "WEIRD sampling bias caused by recruiting adults from one university campus",
          "Demand characteristics caused by participants guessing the aim and altering behaviour",
          "Acquiescence bias caused by respondents agreeing with positively framed scales",
        ],
        answerIndex: 2,
        hints: [
          "Focus on *who* picked up a cue and intentionally changed their task effort: the participants.",
          "Distinguish participant cue-reading from unconscious researcher behaviour.",
        ],
        explanation:
          "**Demand characteristics** occur when participants discern clues about the study's hypothesis (here, the whiteboard label) and consciously alter their behaviour — either trying to help or resist the expected outcome — distorting internal validity (**Bias**). Students commonly mix this up with **experimenter expectancy bias**, which refers instead to the *researcher* unconsciously cueing or mis-scoring results.",
      },
      {
        id: "1-concepts-methodology-m4-q05",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "experiments-surveys",
        strategy: "Experimenter expectancy bias mechanism",
        question:
          "In a Class Practical memory trial, the student experimenter unconsciously speaks more warmly, reads words more slowly, and allows an extra two seconds of recall time for the mnemonic group she expects to win. Which specific threat distorts the outcome?",
        options: [
          "Researcher expectancy bias subtly cueing performance toward the predicted result",
          "Asymmetric carryover caused by participants failing to unlearn a prior technique",
          "Volunteer self-selection bias introduced by posting sign-up sheets in one hallway",
          "Social desirability bias caused by interviewing peers inside a noisy focus group",
        ],
        answerIndex: 0,
        hints: [
          "Trace the source of the distortion: it is the *experimenter's* own expectations changing how she delivers the task.",
          "Which blinding control (single-blind or double-blind) is needed to stop this?",
        ],
        explanation:
          "**Researcher (experimenter) expectancy bias** occurs when a researcher's awareness of condition assignment unconsciously alters tone, pacing, or scoring in favour of their hypothesis — best controlled via **standardisation** and a **double-blind** protocol. Confusing this with **self-selection bias** mistakes procedural delivery bias for recruitment bias.",
      },
      {
        id: "1-concepts-methodology-m4-q06",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "experiments-surveys",
        strategy: "Proportional stratified subsample calculation",
        question:
          "A secondary school has 640 students in total: 240 in Year 10, 200 in Year 11, and 200 in Sixth Form. For a proportional stratified sample of 80 students, how many Year 10 students must be randomly selected?",
        options: [
          "24 Year 10 students",
          "25 Year 10 students",
          "30 Year 10 students",
          "38 Year 10 students",
        ],
        answerIndex: 2,
        hints: [
          "Compute the Year 10 population fraction: {{240 / 640}}.",
          "Multiply {{3 / 8}} by the target sample size of 80.",
        ],
        explanation:
          "Year 10 forms {{240 / 640 = 3 / 8 = 0.375}} (37.5%) of the school. Applying {{n_stratum = (N_stratum / N_total) * n_sample}} gives {{0.375 * 80 = 30}} Year 10 students. Choosing 38 rounds the population percentage (37.5%) instead of multiplying by 80, while 24 mistakenly divides 240 by 10.",
      },
      {
        id: "1-concepts-methodology-m4-q07",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Compare",
        guideRef: "experiments-surveys",
        strategy: "Combining closed & open-ended survey questions",
        question:
          "Why do psychological questionnaires frequently pair closed 5-point Likert items with one or two brief open-ended questions at the end?",
        options: [
          "Because open-ended boxes eliminate the ethical need for informed consent forms",
          "Because closed Likert ratings automatically prove Causality across large samples",
          "Because mixing question styles removes social desirability and recall error completely",
          "Because closed items allow rapid quantitative comparison while open items capture nuanced reasons",
        ],
        answerIndex: 3,
        hints: [
          "Weigh the speed and statistical comparability of closed scales against the qualitative depth of open boxes.",
          "Remember that surveys remain self-reports even when both formats are combined.",
        ],
        explanation:
          "Closed Likert scales yield rapid, standardised **quantitative data** for statistical comparison across groups, whereas targeted open-ended boxes supply **qualitative data** explaining *why* respondents hold those views — softening the rigidity of fixed choices. Claiming mixed items prove **Causality** or erase social desirability bias overstates what self-report surveys can achieve.",
      },
      {
        id: "1-concepts-methodology-m4-q08",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "experiments-surveys",
        strategy: "Diagnosing leading / loaded survey wording",
        question:
          "A questionnaire investigating youth screen habits asks: 'How severely do addictive late-night video games harm your classroom concentration?' Which specific questionnaire flaw undermines Measurement and Bias?",
        options: [
          "Double-barrelled phrasing combining two completely unrelated school subjects",
          "Leading and loaded wording that presupposes harm and nudges biased ratings",
          "Reverse-scoring confusion caused by alternating positive and negative anchors",
          "Non-response bias caused by emailing questionnaires to too many participants",
        ],
        answerIndex: 1,
        hints: [
          "Inspect the emotionally charged words 'severely', 'addictive', and 'harm'.",
          "Notice the question asks about a single outcome (concentration) while assuming games are already harmful.",
        ],
        explanation:
          "Describing games as 'addictive' and asking 'how severely' they 'harm' concentration uses **leading / loaded wording** that embeds an assumption and nudges respondents toward negative ratings (**Bias** & **Measurement**). Calling this **double-barrelled** is a common trap — double-barrelled items merge *two distinct constructs* in one question, whereas this item nudges a single judgement.",
      },
      {
        id: "1-concepts-methodology-m4-q09",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "experiments-surveys",
        strategy: "Percentage attrition (dropout) calculation",
        question:
          "A 12-week cognitive-training study enrols 160 older adults at baseline, and 132 complete the final Week 12 follow-up. What is the study's percentage attrition (dropout) rate?",
        options: [
          "82.5%",
          "21.2%",
          "28.0%",
          "17.5%",
        ],
        answerIndex: 3,
        hints: [
          "First subtract the finishing count from the starting sample: {{160 - 132 = 28}}.",
          "Divide dropouts (28) by the *starting* sample (160) and multiply by 100.",
        ],
        explanation:
          "Applying {{Attrition (%) = ((N_start - N_end) / N_start) * 100}} gives {{((160 - 132) / 160) * 100 = (28 / 160) * 100 = 17.5%}}. Common traps are reporting the raw dropout count (28) as 28.0%, dividing by the finishing sample (28 ÷ 132 ≈ 21.2%), or reporting the retention rate (82.5%).",
      },
      {
        id: "1-concepts-methodology-m4-q10",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Apply",
        guideRef: "experiments-surveys",
        strategy: "Equivalent parallel stimuli in repeated-measures designs",
        question:
          "In a counterbalanced repeated-measures experiment testing whether rosemary aroma improves recall compared with unscented air, why must researchers prepare two equivalent 20-word lists matched for syllable length and familiarity?",
        options: [
          "To prevent participants recalling identical words from Trial 1 while keeping task difficulty equal",
          "To eliminate the need for AB / BA counterbalancing so everyone completes Scent first",
          "To convert the repeated-measures design into a matched-pairs design needing twice as many people",
          "To guarantee high ecological validity when generalising word-list recall to real university exams",
        ],
        answerIndex: 0,
        hints: [
          "Imagine trying to test memory twice using the exact same 20 words — what would happen on Trial 2?",
          "And what if List B contained much rarer, harder vocabulary than List A?",
        ],
        explanation:
          "Using two difficulty-matched **equivalent parallel word lists** prevents participants from carrying over memorised words from Trial 1 while ensuring list difficulty does not confound the aroma IV (**Measurement** & **Causality**). A common error is assuming parallel lists replace **counterbalancing** — both are needed together to control general practice and fatigue.",
      },
      {
        id: "1-concepts-methodology-m4-q11",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Apply",
        guideRef: "six-core-concepts",
        strategy: "Concept-anchored evaluation vs generic boilerplate",
        question:
          "Which evaluative statement best exemplifies high-scoring FA2027 IB Psychology critique rather than generic memorised filler?",
        options: [
          "The experiment had a small sample and low ecological validity, making the findings useless",
          "Under Bias, recruiting 28 volunteers via a psychology-club poster introduces self-selection bias that narrows population validity",
          "Because the study used a laboratory room, its findings automatically lack internal validity and ethics",
          "Using a survey questionnaire guarantees low test–retest reliability across every cultural group",
        ],
        answerIndex: 1,
        hints: [
          "Check which statement names a Core Concept, quotes a concrete detail, and explains the methodological mechanism.",
          "Watch out for sweeping dismissals like 'useless' or 'automatically lack internal validity'.",
        ],
        explanation:
          "Strong FA2027 scripts name the **Core Concept** explicitly (**Bias**), anchor to a concrete study detail (28 psychology-club volunteers), and trace its exact impact (**self-selection bias** narrowing population validity). Generic one-liners ('small sample, low ecological validity') or confusing lab artificiality with low internal validity lose top-band marks.",
      },
      {
        id: "1-concepts-methodology-m4-q12",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "experiments-surveys",
        strategy: "ABBA counterbalancing for linear order effects",
        question:
          "In a repeated-measures reaction-time task where fatigue accumulates steadily across trial blocks, why might a psychologist run each participant through an ABBA sequence instead of a single AB trial?",
        options: [
          "It cuts the total number of trials per participant in half to eliminate all mental fatigue",
          "It removes the ethical need for debriefing when testing fatigued adolescent volunteers",
          "It balances linear practice and fatigue effects evenly across both conditions within each participant",
          "It turns a quasi-experiment into a double-blind randomised field trial automatically",
        ],
        answerIndex: 2,
        hints: [
          "Check the average position of Condition A (positions 1 and 4 → mean 2.5) vs Condition B (positions 2 and 3 → mean 2.5).",
          "What does equal mean trial position cancel out when fatigue grows linearly?",
        ],
        explanation:
          "In **ABBA counterbalancing**, Condition A appears at positions 1 and 4 (average 2.5) and Condition B at positions 2 and 3 (average 2.5), balancing linear **practice and fatigue order effects** within every individual. Assuming ABBA halves trial count is a misconception — it doubles trials per person and works only when carryover is symmetric.",
      },
      {
        id: "1-concepts-methodology-m4-q13",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "six-core-concepts",
        strategy: "Change — persistence vs temporary shift",
        question:
          "A 20-minute guided breathing session lowers students' self-reported nervousness right after the workshop, yet no follow-up scores are gathered one week or one month later. Which crucial aspect of the Core Concept of Change remains unassessed?",
        options: [
          "Whether parental informed consent forms were signed prior to student enrolment",
          "Whether the breathing audio script used an emic or imposed-etic cultural framework",
          "Whether two independent observers reached 80% inter-observer agreement on anxiety",
          "Whether the anxiety drop reflects enduring behavioural change or only a temporary shift",
        ],
        answerIndex: 3,
        hints: [
          "Look at the timescale: anxiety was measured only immediately afterward.",
          "Recall the key terms under **Change**: neuroplasticity, developmental transitions, persistence vs temporary shift.",
        ],
        explanation:
          "The Core Concept of **Change** evaluates *how, why, and over what timescale* cognition or behaviour transforms — specifically distinguishing **enduring persistence** from a fleeting **temporary shift**. Treating an immediate post-test dip as evidence of lasting therapeutic recovery is a frequent Paper 2 oversight.",
      },
      {
        id: "1-concepts-methodology-m4-q14",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "experiments-surveys",
        strategy: "Why true random sampling requires a sampling frame",
        question:
          "Why do most school Class Practicals rely on convenience sampling rather than true simple random sampling of all adolescents in a city?",
        options: [
          "Because simple random sampling forbids collecting quantitative scores on Likert scales",
          "Because true random sampling requires a complete sampling frame of the whole population plus equal selection access",
          "Because convenience sampling automatically preserves exact demographic subgroup proportions",
          "Because simple random sampling produces higher WEIRD bias than recruiting one classroom",
        ],
        answerIndex: 1,
        hints: [
          "Ask what list you would need first in order to give *every* teenager in an entire city an equal chance of being chosen.",
          "Contrast the theoretical ideal of random sampling with the practical limits of a school project.",
        ],
        explanation:
          "**Simple random sampling** requires a complete **sampling frame** (a full register of every member of the target population) and realistic access to whoever is drawn — rarely feasible in a Class Practical, so students often use **convenience sampling** while critiquing its sampling **Bias**. Claiming convenience sampling preserves subgroup proportions confuses it with **stratified sampling**.",
      },
      {
        id: "1-concepts-methodology-m4-q15",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "six-core-concepts",
        strategy: "Ecological validity vs internal validity (Measurement)",
        question:
          "A cognitive memory study tests how many meaningless consonant trigrams (such as 'XQP' and 'KZR') adults recall after 18 seconds while seated alone in a soundproof booth wearing an EEG cap. Which subtype of Measurement validity is most directly limited?",
        options: [
          "Ecological validity, because the artificial task and lab setting diverge from everyday memory use",
          "Internal validity, because soundproof booths allow uncontrolled everyday distractions to confound recall",
          "Inter-observer reliability, because consonant recall cannot be scored objectively by coders",
          "Test–retest reliability, because meaningless trigrams always produce inconsistent lab measurements",
        ],
        answerIndex: 0,
        hints: [
          "Compare recalling meaningless letter strings in a soundproof booth with how memory works in real daily life.",
          "Keep **internal validity** (tight variable control) strictly distinct from **ecological validity** (real-world realism).",
        ],
        explanation:
          "Memorising artificial consonant trigrams inside a soundproof EEG booth offers tight control (**high internal validity**) but low **ecological validity** (**Measurement**), because everyday memory involves meaningful information and social environments. Students often reverse the two terms, mistakenly calling an artificial lab setting 'low internal validity'.",
      },
      {
        id: "1-concepts-methodology-m4-q16",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Apply",
        guideRef: "experiments-surveys",
        strategy: "Social desirability bias in sensitive self-reports",
        question:
          "When asked face-to-face by a researcher whether they have ever copied homework from AI without citing it, only 5% of Year 12 students say yes; on an identical anonymous online form completed privately in the same cohort, 34% say yes. What best explains this discrepancy?",
        options: [
          "Acquiescence bias caused respondents to agree mechanically on every online form",
          "AB / BA counterbalancing reversed students' honesty across consecutive testing days",
          "Social desirability bias suppressed candid admissions when answers were given face-to-face",
          "Double-barrelled wording prevented students from understanding the spoken survey question",
        ],
        answerIndex: 2,
        hints: [
          "Think about how embarrassment and impression management operate when answering sensitive questions aloud versus privately.",
          "Which survey bias causes people to under-report frowned-upon behaviours?",
        ],
        explanation:
          "On sensitive topics such as academic dishonesty, **social desirability bias** leads respondents to present themselves favourably to avoid embarrassment or judgement during face-to-face questioning — whereas private **anonymity** lowers impression-management pressure (**Bias** & **Measurement**). Blaming **acquiescence bias** confuses impression management with mindless 'yea-saying'.",
      },
      {
        id: "1-concepts-methodology-m4-q17",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "experiments-surveys",
        strategy: "Remaining limitation of matched-pairs designs",
        question:
          "A researcher pre-tests 30 students on reading speed, pairs similar scorers, and randomly assigns each pair across silent vs ambient-noise conditions. What key limitation remains compared with a repeated-measures design?",
        options: [
          "Matched-pairs designs introduce severe practice and fatigue order effects across conditions",
          "Matching on reading speed still leaves unmeasured individual traits such as sleep or motivation unbalanced",
          "Matched-pairs designs forbid random allocation when splitting pairs into experimental conditions",
          "Pre-testing participants on reading speed removes the need to operationalise the dependent variable",
        ],
        answerIndex: 1,
        hints: [
          "Can you ever match two different human beings on *every* variable that might influence performance?",
          "Contrast matching two separate people on one pre-test with testing the exact same person twice.",
        ],
        explanation:
          "A **matched-pairs** design reduces a major baseline confound without creating order effects, yet it is impossible to match two separate people on *all* potentially relevant participant variables (e.g. sleep quality, anxiety, caffeine intake) — unlike a **repeated-measures** design. Claiming matched-pairs causes order effects or forbids random splitting confuses it with repeated-measures and quasi-designs.",
      },
      {
        id: "1-concepts-methodology-m4-q18",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "six-core-concepts",
        strategy: "Operationalising an IV cleanly (not DV or controls)",
        question:
          "Which statement represents the strongest operationalisation of the independent variable (IV) in a Class Practical investigating whether caffeine affects sustained attention?",
        options: [
          "Allowing participants to drink whichever morning beverage they prefer before arriving",
          "Counting how many visual target flashes participants miss during a 10-minute screen task",
          "Standardising room temperature, desk lighting, and monitor distance across all booths",
          "Administering either a 150 mg caffeine capsule or an identical placebo capsule 30 minutes pre-test",
        ],
        answerIndex: 3,
        hints: [
          "First separate the manipulated **IV** from the measured **DV** and **standardised extraneous controls**.",
          "Check that both levels of the IV are defined with exact quantities and timing.",
        ],
        explanation:
          "Specifying **150 mg caffeine vs an identical placebo capsule 30 minutes before testing** cleanly operationalises the manipulated **IV** with replicable units and timing (**Measurement** & **Causality**). Common student errors include selecting the operationalised **DV** (missed visual targets) or environmental **standardisation** (lighting/temperature) instead of the IV.",
      },
      {
        id: "1-concepts-methodology-m4-q19",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Examine",
        guideRef: "six-core-concepts",
        strategy: "Henrich et al. (2010) WEIRD audit implications",
        question:
          "Henrich, Heine, and Norenzayan (2010) reported that roughly 96% of participants in leading psychology journals came from Western industrialised nations representing about 12% of the world's population. What methodological implication follows most accurately?",
        options: [
          "All Western laboratory studies automatically have zero internal validity and must be rejected",
          "Tripling the sample size at one American university resolves cultural generalisability fully",
          "Treating WEIRD findings as universal human norms risks both sampling Bias and imposed-etic Perspective",
          "Quantitative experiments must be abolished in favour of unstructured interviews worldwide",
        ],
        answerIndex: 2,
        hints: [
          "Ask whether increasing N inside one narrow culture fixes cultural unrepresentativeness.",
          "Link demographic over-representation to **Bias** and universalist assumptions to **Perspective**.",
        ],
        explanation:
          "Henrich et al.'s (2010) **WEIRD** audit shows that generalising Western undergraduate norms to all humanity compounds **sampling Bias** with an **imposed-etic Perspective**. Two classic traps are assuming a larger Western sample cures cultural bias, or swinging to the extreme claim that Western labs lack **internal validity** (tight lab control can still yield strong internal validity within that group).",
      },
      {
        id: "1-concepts-methodology-m4-q20",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Evaluate",
        guideRef: "experiments-surveys",
        strategy: "FA2027 IA Research Proposal compliance audit",
        question:
          "An IB student prepares a 2,120-word FA2027 Psychology IA proposing a hypothetical proportional stratified survey on adolescent sleep routines, attaching a 6-item Likert questionnaire in the appendix with full ethical justification and no collected participant dataset. How does this align with FA2027 IA rules?",
        options: [
          "Fully compliant — it stays within 2,200 words, uses one of the four approved methods, includes a ≥ 5-item tool, and collects no data",
          "Non-compliant — FA2027 IAs must execute a live experimental replication and calculate inferential p-values",
          "Non-compliant — surveys are prohibited in the IA because only true laboratory experiments are allowed",
          "Non-compliant — Research Proposals must be at least 3,500 words long and include 20 appendix items",
        ],
        answerIndex: 0,
        hints: [
          "Check every FA2027 IA benchmark: max word count (2,200), eligible methods (the 4 Class Practicals), appendix tool (≥ 5 items), and data collection rule.",
          "Avoid confusing the legacy 2019 experimental replication IA with the NEW FA2027 Research Proposal IA!",
        ],
        explanation:
          "Under the NEW **FA2027** IB Psychology syllabus, the IA is a **Research Proposal** (maximum 2,200 words, 24 marks) designing a hypothetical study using any one of the four approved Class Practical methods (Experiment, Survey/Questionnaire, Interview, or Observation) with a **≥ 5-item tool** in the appendix and **no participant data collection**. Insisting on a live experimental replication confuses FA2027 with the retired legacy syllabus.",
      },
    ],
  },

  // ===========================================================================
  // MCQ PAPER 5: Interviews, Observations, Triangulation & Qualitative Rigour
  // answerIndex sequence: [2, 0, 3, 1, 2, 1, 0, 3, 2, 3, 0, 1, 0, 2, 3, 1, 3, 0, 1, 2]
  // ===========================================================================
  {
    id: "1-concepts-methodology-m5",
    title: "MCQ Paper 5 — Interviews, Observations, Triangulation & Qualitative Rigour",
    level: "SL",
    questions: [
      {
        id: "1-concepts-methodology-m5-q01",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "interviews-observations",
        strategy: "Unstructured interview strength vs structured format",
        question:
          "When exploring an unfamiliar, deeply personal experience such as emotional recovery after a rare neurological injury, why might a qualitative psychologist choose an unstructured interview rather than a strictly structured interview?",
        options: [
          "It guarantees rapid quantitative scoring and high statistical comparability across hospitals",
          "It prevents conversational drift by locking every interviewee into identical fixed wording",
          "It lets participants steer the conversation freely to reveal unexpected lived meanings",
          "It removes interviewer effects entirely because the researcher never interacts verbally",
        ],
        answerIndex: 2,
        hints: [
          "Compare a rigid fixed script with a broad topic opener led by the participant.",
          "Which format excels at exploratory discovery in unfamiliar personal areas?",
        ],
        explanation:
          "**Unstructured interviews** begin with a broad topic opener and let the interviewee guide the narrative, uncovering deep, unexpected lived experiences (**Perspective**) that fixed scripts overlook — though at the cost of lower replicability and higher risk of drift. Attributing high comparability or zero drift to unstructured interviews confuses them with **structured interviews**.",
      },
      {
        id: "1-concepts-methodology-m5-q02",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Compare",
        guideRef: "interviews-observations",
        strategy: "Structured interview strength & trade-off",
        question:
          "A national education team trains assistants to ask 150 first-year university students the exact same 12 questions in identical order with no unscripted follow-ups. What is the main strength and trade-off of this structured interview?",
        options: [
          "High comparability and replicability across interviewees, but inability to probe unexpected personal nuance",
          "Complete participant anonymity from interviewers, but inability to transcribe audio recordings verbatim",
          "Deep exploratory discovery of sensitive emotions, but zero need to obtain written informed consent",
          "Strong experimental Causality through IV manipulation, but excessive fatigue across repeated trials",
        ],
        answerIndex: 0,
        hints: [
          "What does fixed wording + fixed order make easy across 150 participants?",
          "And what rich qualitative opportunity disappears when follow-up probes are forbidden?",
        ],
        explanation:
          "**Structured interviews** maximise comparability, fast interviewer training, and replicability (**Measurement**), yet their rigidity prevents probing unexpected insights or personal nuance (**Perspective**). Claiming structured interviews provide **complete anonymity** is a classic trap — face-to-face interviewers still know participants' identities.",
      },
      {
        id: "1-concepts-methodology-m5-q03",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "interviews-observations",
        strategy: "IOA (%) calculation & 80% benchmark judgement",
        question:
          "Two student observers independently code 50 thirty-second intervals of peer helping during a workshop and agree on 37 intervals. What is their percentage inter-observer agreement (IOA), and how should they judge it?",
        options: [
          "63% — falls below the 80% reliability benchmark and requires retraining",
          "74% — meets the standard 80% reliability benchmark without further changes",
          "87% — exceeds the standard 80% reliability benchmark with high consistency",
          "74% — falls below the 80% benchmark, requiring clearer behavioural categories",
        ],
        answerIndex: 3,
        hints: [
          "Calculate {{IOA (%) = (37 / 50) * 100}}.",
          "Compare your percentage against psychology's conventional **≥ 80%** reliability threshold.",
        ],
        explanation:
          "{{(37 / 50) * 100 = 74%}}, which falls **below** the conventional **≥ 80%** benchmark for acceptable inter-observer reliability (**Measurement**), signalling that observers must sharpen category definitions and re-pilot before formal data collection. Treating 74% as acceptable or miscomputing 50 + 37 = 87% are frequent calculation and threshold traps.",
      },
      {
        id: "1-concepts-methodology-m5-q04",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Apply",
        guideRef: "interviews-observations",
        strategy: "Neutral probing vs leading follow-ups",
        question:
          "During a semi-structured interview about mock-exam stress, a Year 12 student says they felt 'completely overwhelmed' during revision week. Which follow-up probe best preserves qualitative rigour and minimises Bias?",
        options: [
          "'Don't you feel teachers assign far too much pointless homework right before mocks?'",
          "'Could you tell me a bit more about what that feeling of overwhelm looked like for you?'",
          "'Most perfectionists feel overwhelmed because of strict parents — was that true at home?'",
          "'Rate that feeling from 1 to 5 quickly so we can move on to the next scripted item.'",
        ],
        answerIndex: 1,
        hints: [
          "Check which prompt stays open and non-suggestive rather than planting an explanation (teachers or strict parents).",
          "Recall how skilled semi-structured interviewers build depth without steering the interviewee.",
        ],
        explanation:
          "Open, **neutral probes** (such as asking the participant to describe their experience further) invite authentic elaboration while avoiding confirmation **Bias** and **interviewer effects**. Asking leading questions about teachers or strict parents plants researcher assumptions into the transcript, while forcing a 1–5 rating destroys semi-structured qualitative depth.",
      },
      {
        id: "1-concepts-methodology-m5-q05",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "interviews-observations",
        strategy: "Three-axis classification of controlled lab observation",
        question:
          "Developmental psychologists watch toddler attachment responses inside a standardised laboratory playroom equipped with identical toys, timed episodes, and a one-way mirror, after parents read full information sheets and sign consent forms. How should this observation be classified?",
        options: [
          "Naturalistic, covert, participant observation",
          "Naturalistic, overt, non-participant observation",
          "Controlled, overt, non-participant observation",
          "Controlled, covert, participant observation",
        ],
        answerIndex: 2,
        hints: [
          "Evaluate all three axes independently: standardised lab playroom (setting), signed consent before mirror viewing (awareness), watching from behind glass (role).",
          "Does using a one-way mirror make an observation covert if parents were fully informed and consented?",
        ],
        explanation:
          "A structured lab playroom (as in Ainsworth's Strange Situation) is **controlled**, full prior parental consent makes it **overt**, and watching silently behind glass without joining play makes it **non-participant**. A common trap is calling a one-way mirror **covert** even when participants know beforehand they are being observed.",
      },
      {
        id: "1-concepts-methodology-m5-q06",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "interviews-observations",
        strategy: "Operationalising observable behavioural categories",
        question:
          "Which category on a structured classroom observation schedule is operationalised clearly enough to support ≥ 80% inter-observer agreement?",
        options: [
          "Student feels deeply motivated and internally engaged with the lesson topic",
          "Student raises hand above shoulder height or asks an audible content question",
          "Student experiences subconscious performance anxiety while reading silently",
          "Student projects positive collaborative energy toward classmates at the table",
        ],
        answerIndex: 1,
        hints: [
          "Two independent coders can only agree reliably on actions they can directly *see* or *hear*.",
          "Watch out for vague internal mental states that force coders to mind-read.",
        ],
        explanation:
          "Structured coding schedules require concrete, **observable behavioural categories** (such as raising a hand above shoulder height or asking an audible question) to protect **Measurement** reliability. Vague labels like 'deeply motivated', 'subconscious anxiety', or 'positive energy' invite subjective inference and depress inter-observer agreement.",
      },
      {
        id: "1-concepts-methodology-m5-q07",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Apply",
        guideRef: "interviews-observations",
        strategy: "Deductive thematic analysis in practice",
        question:
          "A health psychologist transcribes interviews with emergency-room nurses and systematically codes passages against pre-defined categories of primary threat appraisal and secondary coping appraisal from Lazarus and Folkman's model. Which coding approach is used?",
        options: [
          "Deductive thematic analysis, coding transcripts top-down through an established theoretical framework",
          "Inductive thematic analysis, letting codes emerge bottom-up without any guiding psychological theory",
          "Quantitative event sampling, tallying physical acts at fixed intervals without verbal transcripts",
          "Participant member checking, asking nurses to invent theoretical models before being interviewed",
        ],
        answerIndex: 0,
        hints: [
          "Notice that the researcher started with an *existing theory* (Lazarus & Folkman) and mapped transcript text onto it.",
          "Pair theory-driven / top-down coding with its exact thematic analysis label.",
        ],
        explanation:
          "**Deductive thematic analysis** applies an established psychological framework top-down (here, Lazarus & Folkman's appraisal model) to code qualitative transcripts. Students frequently swap the labels and mistakenly call theory-driven coding **inductive** — inductive coding works bottom-up directly from participants' own words without pre-set theoretical boxes.",
      },
      {
        id: "1-concepts-methodology-m5-q08",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "interviews-observations",
        strategy: "Researcher triangulation vs methodological triangulation",
        question:
          "Two psychologists independently code the same 12 verbatim interview transcripts on adolescent sleep habits before meeting to compare codes and reconcile discrepancies. Which safeguard is illustrated and what threat does it primarily counter?",
        options: [
          "Methodological triangulation, countering Hawthorne reactivity across separate public venues",
          "Proportional stratified sampling, countering non-response bias in large online surveys",
          "Double-blind counterbalancing, countering practice and fatigue effects across trials",
          "Researcher triangulation, exposing single-analyst confirmation bias during qualitative coding",
        ],
        answerIndex: 3,
        hints: [
          "Count how many *methods* are used (just one: interviews) versus how many *analysts* code the data (two independent psychologists).",
          "Match multiple analysts to its specific triangulation term.",
        ],
        explanation:
          "Having two or more analysts independently code identical transcripts constitutes **researcher triangulation**, which exposes idiosyncratic interpretation and single-analyst **confirmation bias** to strengthen qualitative **credibility** and **confirmability**. Confusing this with **methodological triangulation** misses that only one method (interviews) was used.",
      },
      {
        id: "1-concepts-methodology-m5-q09",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "interviews-observations",
        strategy: "Interviewer effect & authority dynamics",
        question:
          "When a school headteacher interviews Year 12 pupils about rule-breaking during study periods, pupils claim strict compliance; when a neutral visiting university student asks the identical questions, pupils openly describe widespread distraction. Which Bias best explains this contrast?",
        options: [
          "Test–retest measurement drift caused by alternating positive and reverse-scored Likert items",
          "Asymmetric carryover caused by pupils being unable to unlearn an experimental mnemonic",
          "Interviewer effect and social desirability bias triggered by the headteacher's authority role",
          "Ecological fallacy caused by applying a national cultural average to individual teenagers",
        ],
        answerIndex: 2,
        hints: [
          "Notice the only thing that changed between the two interview sets was *who* sat across from the students.",
          "How does an authority figure's presence affect honest self-disclosure?",
        ],
        explanation:
          "The **interviewer effect** occurs when the interviewer's identity, status, or tone alters participants' responses — here, the headteacher's authority heightened **social desirability bias** and defensive compliance compared with a peer-aged external interviewer (**Bias** & **Responsibility**). Attributing this shift to questionnaire Likert drift misses that these were oral interviews.",
      },
      {
        id: "1-concepts-methodology-m5-q10",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "interviews-observations",
        strategy: "Mutually exclusive behavioural categories requirement",
        question:
          "A library observation coding sheet defines Category 1 as 'looking at a smartphone screen' and Category 2 as 'distracted off-task behaviour.' Why will this design undermine inter-observer reliability?",
        options: [
          "Because naturalistic library studies forbid structured behavioural tallies entirely",
          "Because smartphones cannot be observed ethically even with overt informed consent",
          "Because every coding schedule must contain at least fifteen categories to reach 80%",
          "Because the two categories overlap instead of being mutually exclusive, causing coder disagreement",
        ],
        answerIndex: 3,
        hints: [
          "Imagine a student texting on a smartphone: Coder A ticks Category 1, Coder B ticks Category 2.",
          "Recall the two essential rules for behavioural categories: observable AND mutually exclusive.",
        ],
        explanation:
          "Behavioural categories must be **mutually exclusive** so every observed act fits cleanly into *one* category; overlapping categories ('looking at a smartphone' and 'distracted off-task') cause independent coders to log the same event differently, driving **inter-observer agreement** below the 80% **Measurement** benchmark. Adding more vague categories worsens rather than fixes overlap.",
      },
      {
        id: "1-concepts-methodology-m5-q11",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "interviews-observations",
        strategy: "Computing IOA (%) from number of disagreements",
        question:
          "Two independent observers code 120 twenty-second intervals of cooperative classroom problem-solving and **disagree** on 18 intervals. What is their percentage inter-observer agreement (IOA)?",
        options: [
          "85%",
          "82%",
          "78%",
          "15%",
        ],
        answerIndex: 0,
        hints: [
          "First find the number of *agreements*: {{120 - 18 = 102}}.",
          "Apply {{IOA (%) = (102 / 120) * 100}}.",
        ],
        explanation:
          "With {{120 - 18 = 102}} agreed intervals, {{IOA (%) = (102 / 120) * 100 = (17 / 20) * 100 = 85%}}, exceeding the 80% reliability benchmark. Two tempting traps are reporting 15% (the **disagreement** rate, {{18 / 120}}) or subtracting 18 straight from 100 to get 82% without dividing by 120.",
      },
      {
        id: "1-concepts-methodology-m5-q12",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Compare",
        guideRef: "interviews-observations",
        strategy: "Distinctive strength of moderated focus groups",
        question:
          "Although focus groups pose confidentiality and peer-conformity risks on sensitive personal topics, in which research scenario is a moderated focus group of 6–8 participants genuinely advantageous over solo interviews?",
        options: [
          "Testing whether caffeine pills improve visual reaction speed under double-blind lab control",
          "Investigating shared group norms, everyday peer language, and interactive meaning-making",
          "Guaranteeing complete participant anonymity when exploring private clinical trauma histories",
          "Counting continuous on-task desk attention at exact 30-second checkpoints during exams",
        ],
        answerIndex: 1,
        hints: [
          "Think about what happens *between* participants in a moderated group discussion that cannot happen in a solo interview.",
          "Check the Focus Group strengths column in the Class Practical 3 table.",
        ],
        explanation:
          "A moderated **focus group** (5–10 participants) excels at revealing **group norms**, shared cultural language, and how peers build upon or challenge one another's perspectives interactively (**Perspective**). Treating focus groups as universally inferior — or wrongly claiming they protect **anonymity** on sensitive trauma — misses their exact methodological niche.",
      },
      {
        id: "1-concepts-methodology-m5-q13",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Apply",
        guideRef: "interviews-observations",
        strategy: "Mitigating Hawthorne reactivity ethically",
        question:
          "A psychologist plans an overt naturalistic observation of primary-school playground cooperation to uphold ethical Responsibility, but worries pupils will act unusually polite once they notice the observer. Which safeguard best addresses this trade-off ethically?",
        options: [
          "Include an initial habituation period before formal coding and triangulate with interviews or surveys",
          "Hide micro-cameras inside private school changing rooms so children never suspect observation",
          "Replace the entire playground observation with a double-barrelled questionnaire for parents only",
          "Instruct coders to guess pupils' hidden motives instead of recording observable behaviours",
        ],
        answerIndex: 0,
        hints: [
          "How do overt observers help participants grow accustomed to their presence so natural behaviour resumes?",
          "And how can combining methods cross-check whether observed acts reflect everyday habits?",
        ],
        explanation:
          "Allowing an initial **habituation period** (so participants grow used to the observer before formal coding begins) and applying **methodological triangulation** reduce **Hawthorne reactivity** while fully preserving overt informed consent (**Responsibility** & **Measurement**). Jumping to covert filming in private spaces commits a severe ethical violation.",
      },
      {
        id: "1-concepts-methodology-m5-q14",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "interviews-observations",
        strategy: "Purpose of verbatim transcription in thematic analysis",
        question:
          "Why do qualitative psychologists transcribe recorded semi-structured interviews verbatim before generating initial thematic codes?",
        options: [
          "To convert spoken personal narratives into numeric Likert scores for inferential p-values",
          "To edit out hesitations and idioms so every participant's wording fits one single theory",
          "To preserve exact phrasing and nuance during familiarisation rather than relying on selective memory",
          "To achieve complete anonymity by ensuring the interviewer forgets who participated in the study",
        ],
        answerIndex: 2,
        hints: [
          "Think about what gets distorted if a researcher relies only on brief handwritten memory notes days later.",
          "Look at the very first step of thematic analysis in Class Practical 3.",
        ],
        explanation:
          "**Verbatim transcription** captures participants' exact words, pauses, and nuances so researchers can immerse themselves deeply during familiarisation and code accurately without memory distortion or premature confirmation **Bias**. Editing phrasing to fit a theory undermines qualitative **credibility**, and transcription never erases the interviewer's knowledge of identity.",
      },
      {
        id: "1-concepts-methodology-m5-q15",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "interviews-observations",
        strategy: "Limits of silent observation — action vs internal meaning",
        question:
          "A naturalistic non-participant observation reveals that 68% of commuters avoid eye contact on a morning train. Why can this observation alone not determine whether commuters are feeling social anxiety, practising cultural politeness, or simply tired?",
        options: [
          "Because naturalistic public observations forbid the use of structured coding schedules",
          "Because 68% falls below the conventional 80% benchmark required for behavioural frequency",
          "Because non-participant observers cannot calculate percentages without random allocation",
          "Because observation captures external enacted behaviour rather than internal motives or subjective Perspective",
        ],
        answerIndex: 3,
        hints: [
          "Ask what an observer watching silently can *see* versus what requires speaking with participants.",
          "Watch out for confusing a behavioural rate (68%) with the 80% inter-observer agreement threshold!",
        ],
        explanation:
          "Observations excel at recording **actual enacted behaviour**, but silent watching cannot directly reveal internal thoughts, emotions, or cultural meaning (**Perspective**) — which is why pairing observations with **interviews** (methodological triangulation) bridges action and explanation. Confusing 68% frequency with the 80% **IOA** reliability benchmark is a classic distractor trap.",
      },
      {
        id: "1-concepts-methodology-m5-q16",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Apply",
        guideRef: "interviews-observations",
        strategy: "Selecting event sampling for brief, infrequent acts",
        question:
          "A student team wants to measure how often café customers hold the entrance door open for someone pushing a stroller — an infrequent, discrete act lasting roughly three seconds. Which observational sampling rule is most suitable?",
        options: [
          "60-second time sampling, because checking once per minute guarantees capturing every 3-second act",
          "Event sampling, because tallying every occurrence captures rare discrete acts that interval checks miss",
          "Snowball sampling, because helpful customers can refer acquaintances from their social network",
          "Proportional stratified sampling, because customers must be allocated evenly across two IV levels",
        ],
        answerIndex: 1,
        hints: [
          "First separate *observational coding rules* (event vs time sampling) from *participant recruitment methods* (snowball/stratified).",
          "If an act lasts only 3 seconds and happens rarely, what happens if you only look up once every 60 seconds?",
        ],
        explanation:
          "**Event sampling** tallies every instance of a clearly defined, infrequent, discrete behaviour throughout the observation window, ensuring brief 3-second acts are never missed between checkpoints — unlike **time sampling**, which suits continuous behaviours. Picking snowball or stratified sampling confuses participant recruitment with observational recording rules.",
      },
      {
        id: "1-concepts-methodology-m5-q17",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "interviews-observations",
        strategy: "Ethical boundary of covert naturalistic observation",
        question:
          "Under IB and BPS ethical guidelines, why may a covert, naturalistic, non-participant observation of pedestrian crosswalk habits on a busy city high street be ethically acceptable, whereas covert observation inside a school counselling waiting room is unacceptable?",
        options: [
          "Because street observations automatically achieve high internal validity and Causality",
          "Because public streets never require structured coding schedules or reliability checks",
          "Because covert recording is acceptable anywhere provided names are replaced with codes",
          "Because pedestrians expect to be seen in public spaces, whereas waiting rooms carry an expectation of privacy",
        ],
        answerIndex: 3,
        hints: [
          "Compare reasonable expectations of privacy on a busy public street versus a counselling waiting room.",
          "Also consider vulnerable populations seeking mental-health support.",
        ],
        explanation:
          "Covert naturalistic observation may be justified ethically **only** in genuinely public places where people ordinarily expect to be observed by strangers; a counselling waiting room carries a strong expectation of privacy and involves potentially **vulnerable participants**, making covert observation a severe breach of **Responsibility**. Replacing names with codes never excuses covert surveillance in private settings.",
      },
      {
        id: "1-concepts-methodology-m5-q18",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Distinguish",
        guideRef: "interviews-observations",
        strategy: "HL Qualitative Trustworthiness — Confirmability vs Credibility",
        question:
          "Within the HL Qualitative Trustworthiness Quartet (Credibility, Transferability, Dependability, Confirmability), how does **confirmability** primarily differ from **credibility**?",
        options: [
          "Confirmability shows themes arise from data rather than researcher bias (reflexivity), whereas credibility checks fidelity to participants' lived reality (member checking)",
          "Confirmability calculates exact test–retest correlation coefficients, whereas credibility calculates proportional stratified sample sizes",
          "Confirmability applies strictly to double-blind laboratory experiments, whereas credibility applies strictly to closed questionnaires",
          "Confirmability guarantees statistical population generalisation worldwide, whereas credibility eliminates all experimental order effects",
        ],
        answerIndex: 0,
        hints: [
          "Match each trustworthiness pillar to its check: **credibility** ↔ member checking & triangulation; **confirmability** ↔ researcher reflexivity & transparent grounding in data.",
          "Notice that qualitative trustworthiness uses its own rigour vocabulary rather than quantitative p-values or random allocation.",
        ],
        explanation:
          "**Confirmability** demonstrates that interpretations are grounded in the qualitative data rather than researcher preconceptions (supported via **reflexivity** and audit logs), whereas **credibility** verifies that findings faithfully represent participants' lived meanings (supported via **member checking** and **triangulation**). Importing quantitative terms like test–retest correlations or random allocation misapplies qualitative trustworthiness.",
      },
      {
        id: "1-concepts-methodology-m5-q19",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Analyse",
        guideRef: "six-core-concepts",
        strategy: "HL Perspective: Emic approach strength & transferability boundary",
        question:
          "A cross-cultural team spends six months conducting open-ended Japanese interviews in a rural farming town to understand local meanings of *ikigai* (life purpose) without administering Western well-being scales. What is the main strength and boundary of this emic Perspective?",
        options: [
          "High standardised statistical comparability across 50 nations, but severe imposed-etic distortion",
          "Rich, culturally authentic insider validity free from ethnocentric imposition, but limited direct generalisation elsewhere",
          "Strong causal manipulation of life purpose, but inability to transcribe qualitative interviews verbatim",
          "Complete elimination of researcher reflexivity needs, but high repeated-measures order effects",
        ],
        answerIndex: 1,
        hints: [
          "Remember that **emic** studies investigate behaviour from *inside* one culture using local constructs.",
          "Weigh high cultural authenticity against cross-cultural generalisability.",
        ],
        explanation:
          "An **emic** approach builds deep, culturally authentic understanding grounded in insider meanings (**Perspective** & **Measurement** construct validity) without imposing Western constructs, yet its specificity limits direct universal generalisation — readers rely instead on **thick description** to judge **transferability**. Expecting universal 50-nation statistical comparability confuses emic inquiry with etic standardisation.",
      },
      {
        id: "1-concepts-methodology-m5-q20",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Evaluate",
        guideRef: "interviews-observations",
        strategy: "Rapport-building warm-ups in sensitive interviews",
        question:
          "When planning semi-structured interviews with adolescents coping with parental divorce, why should the interview schedule open with brief, non-threatening warm-up prompts before moving to deeper emotional questions?",
        options: [
          "To compress transcript word counts so deductive thematic coding finishes in half the time",
          "To conceal the true aim of the interview via mild deception until final written debriefing",
          "To build trust and psychological safety, upholding Responsibility while reducing defensive social desirability Bias",
          "To satisfy AB / BA counterbalancing rules mandatory for all qualitative Class Practicals",
        ],
        answerIndex: 2,
        hints: [
          "Think about how a teenager feels if an interviewer launches straight into painful personal questions in the first 30 seconds.",
          "Link psychological safety to both ethical care (**Responsibility**) and candid disclosure (**Bias**).",
        ],
        explanation:
          "Opening with gentle, non-threatening **warm-up questions** establishes **rapport** and emotional safety — reducing distress (**Responsibility**) while lowering guarded **social desirability bias** so interviewees share authentic experiences (**Perspective**). Mistaking rapport-building for deception or experimental counterbalancing confuses separate methodological domains.",
      },
    ],
  },

  // ===========================================================================
  // MCQ PAPER 6: Ethical Responsibility, Paper 2 Critique & HL Synthesis
  // answerIndex sequence: [1, 2, 0, 3, 1, 3, 2, 0, 1, 2, 3, 0, 2, 0, 1, 3, 0, 1, 3, 2]
  // ===========================================================================
  {
    id: "1-concepts-methodology-m6",
    title: "MCQ Paper 6 — Ethical Responsibility, Paper 2 Critique & HL Synthesis",
    level: "SL",
    questions: [
      {
        id: "1-concepts-methodology-m6-q01",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "ethics-unseen-study-paper2",
        strategy: "Operational boundary of true anonymity",
        question:
          "Which data-collection procedure genuinely achieves participant **anonymity** rather than solely **confidentiality**?",
        options: [
          "Video-recording solo interviews and storing the participant key inside an encrypted file",
          "Distributing unmarked paper Likert surveys dropped directly into a sealed collection box",
          "Assigning longitudinal volunteers unique ID numbers linked to their emails for Wave 2",
          "Replacing focus-group teenagers' real names with fictional pseudonyms in the final paper",
        ],
        answerIndex: 1,
        hints: [
          "Apply the strict test: Can *even the researcher* trace a completed response back to a specific individual?",
          "Check every procedure where the researcher knows identities via video, email lists, or face-to-face meetings.",
        ],
        explanation:
          "Unmarked paper surveys placed into a sealed box prevent **even the researcher** from linking any response to an individual, achieving true **anonymity**. Encrypted interview keys, longitudinal email-linked IDs, and focus-group pseudonyms provide **confidentiality**, not anonymity — a distinction students frequently blur on Paper 2.",
      },
      {
        id: "1-concepts-methodology-m6-q02",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "ethics-unseen-study-paper2",
        strategy: "Required elements of post-deception debriefing",
        question:
          "Immediately following a low-risk laboratory study that used scientifically justified mild deception about a confederate's role, what must a complete ethical debriefing provide?",
        options: [
          "A travel voucher alongside a request to recruit classmates via snowball sampling",
          "Permanent secrecy about the confederate so volunteers never feel mildly surprised",
          "Disclosure of the true aim, wellbeing checks, question time, and an offer to withdraw data",
          "A retrospective contract forbidding volunteers from withdrawing their completed responses",
        ],
        answerIndex: 2,
        hints: [
          "Recall the three operational functions of debriefing listed under Human Research Ethics.",
          "Think about restoring transparency, monitoring emotional state, and respecting autonomy afterward.",
        ],
        explanation:
          "A thorough **debriefing** reveals the study's true aim and any deception, checks emotional wellbeing (signposting support if needed), answers questions, and explicitly offers participants the **right to withdraw** their data (**Responsibility**). Assuming debriefing is merely a polite thank-you or omits data withdrawal misses core IB/APA/BPS requirements.",
      },
      {
        id: "1-concepts-methodology-m6-q03",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "ethics-unseen-study-paper2",
        strategy: "Recognising vulnerable populations under Responsibility",
        question:
          "Which group of prospective participants requires heightened ethical safeguards under the 'vulnerable populations' principle of Responsibility?",
        options: [
          "Hospital psychiatric inpatients, young minors, people with cognitive impairments, and subordinated employees",
          "Adult museum visitors voluntarily scanning a public poster QR code for an anonymous survey",
          "Licensed psychologists completing a voluntary professional attitude scale at a conference",
          "Adult city runners voluntarily submitting anonymous pace logs after a public fun run",
        ],
        answerIndex: 0,
        hints: [
          "Look for groups with reduced legal capacity to consent, heightened clinical sensitivity, or subordinate power dynamics.",
          "Notice that vulnerable populations extend beyond children alone.",
        ],
        explanation:
          "Under **Responsibility**, **vulnerable populations** include children/minors, clinical patients, people with cognitive impairments, prisoners, and subordinated students or employees — all requiring extra oversight against coercion or harm. A common mistake is thinking only young children qualify as vulnerable while overlooking clinical patients or subordinated staff.",
      },
      {
        id: "1-concepts-methodology-m6-q04",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Apply",
        guideRef: "ethics-unseen-study-paper2",
        strategy: "Financial / academic coercion & right to withdraw",
        question:
          "An investigator warns university volunteers that anyone who quits a stressful 45-minute problem-solving task early will lose both their promised $25 travel reimbursement and mandatory course credit. Which ethical principle is most directly breached?",
        options: [
          "Participant anonymity, because travel forms display residential addresses publicly",
          "Animal Replacement ethics, because human testing should rely on computer models",
          "Inter-observer reliability, because quitting early pulls coder agreement below 80%",
          "Voluntary right to withdraw without penalty, due to financial and academic coercion",
        ],
        answerIndex: 3,
        hints: [
          "Ask whether participants feel genuinely free to stop when quitting costs them money and course credit.",
          "Match penalty-free stopping to its exact human ethics principle.",
        ],
        explanation:
          "Withholding promised reimbursement or mandatory course credit coerces distressed volunteers to continue against their will, directly violating the **right to withdraw without penalty** and voluntary **informed consent** (**Responsibility**). Viewing financial penalties as an acceptable strategy to curb attrition is a major ethical misconception.",
      },
      {
        id: "1-concepts-methodology-m6-q05",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "ethics-unseen-study-paper2",
        strategy: "Why unethical research also undermines scientific validity",
        question:
          "Why does IB Psychology stress that breaching ethical Responsibility — such as coercing or acutely distressing participants — often produces weak science as well as moral harm?",
        options: [
          "Because ethics boards automatically invalidate p-values whenever sample sizes stay below 100",
          "Because coerced or distressed participants show defensive compliance, stress confounds, and selective attrition",
          "Because strict informed consent removes all need for random allocation or operationalised variables",
          "Because consenting volunteers always score identically across experimental and control conditions",
        ],
        answerIndex: 1,
        hints: [
          "Think about how a pressured, humiliated, or frightened participant behaves during a cognitive test or interview.",
          "Link ethical protection directly to **Measurement** validity and **Bias**.",
        ],
        explanation:
          "Ethics and methodology reinforce one another: coerced or distressed participants exhibit defensive compliance, stress-induced performance confounds, or heavy selective dropout — distorting **Measurement** validity and **Causality** alongside harming human dignity. Treating ethics and scientific rigour as unrelated checklists misses this deeper interaction.",
      },
      {
        id: "1-concepts-methodology-m6-q06",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Apply",
        guideRef: "ethics-unseen-study-paper2",
        strategy: "Russell & Burch's 3Rs — Refinement via anaesthesia & humane endpoints",
        question:
          "A behavioural neuroscience unit revises its rodent protocol to add improved anaesthesia, post-procedure analgesia, daily welfare checks, and strict humane endpoints to prevent prolonged discomfort. Which of Russell and Burch's 3Rs is primarily applied?",
        options: [
          "Replacement, because living rodents are substituted completely with human fMRI volunteers",
          "Reduction, because sample size is lowered via statistical power analysis and shared datasets",
          "Replication, because two independent laboratories repeat identical behavioural tests",
          "Refinement, because procedures are modified to minimise pain and protect animal welfare",
        ],
        answerIndex: 3,
        hints: [
          "Notice that rodents are still used and cohort size did not change — what improved was pain control and humane care.",
          "Match anaesthesia, analgesia, and humane endpoints to the exact 'R'.",
        ],
        explanation:
          "**Refinement** modifies housing, handling, anaesthesia, analgesia, and humane endpoints to minimise pain and distress while promoting animal welfare (**Responsibility**). Students often confuse **Refinement** (improving welfare per animal) with **Reduction** (using fewer animals) or invent a non-existent R like 'Replication'.",
      },
      {
        id: "1-concepts-methodology-m6-q07",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "ethics-unseen-study-paper2",
        strategy: "Ethics of covert digital A/B testing on minors",
        question:
          "A social-media company secretly alters newsfeeds for 500,000 teenagers to display predominantly distressing posts for one week to test whether sad feeds reduce daily photo uploads, without notifying users or parents. Which pair of Responsibility breaches is most severe?",
        options: [
          "Failure to compute proportional stratified strata and failure to use AB / BA counterbalancing",
          "Failure to apply deductive thematic coding and failure to reach 80% inter-observer agreement",
          "Absence of informed consent or parental permission and foreseeable psychological harm to minors",
          "Excessive reliance on double-blind controls and overuse of qualitative participant member checking",
        ],
        answerIndex: 2,
        hints: [
          "Check two glaring ethical features: the users are teenagers (minors), and their emotional state is deliberately pushed downward in secret.",
          "Connect covert online field experiments ('A/B tests') directly to human ethics principles.",
        ],
        explanation:
          "Secretly manipulating minors' emotional feeds breaches **informed consent** (including **parental consent + minor assent** for a vulnerable population), **right to withdraw**, and **protection from psychological harm** (**Responsibility**). Assuming large-scale commercial UX 'A/B tests' are exempt from psychological ethics is a classic real-world misconception.",
      },
      {
        id: "1-concepts-methodology-m6-q08",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "ethics-unseen-study-paper2",
        strategy: "Diagnosing two Core Concepts in an unseen study",
        question:
          "An unseen study gives a commercial herbal 'focus pill' to 18 paid male university athletes with no placebo control group and measures 'memory improvement' solely by asking: 'Do you feel sharper today? (Yes/No).' Which two Core Concepts pinpoint the sharpest flaws?",
        options: [
          "Causality (no placebo/control group) and Measurement (vague single Yes/No item lacks construct validity)",
          "Change (18 athletes form a multi-year cohort) and Responsibility (asking Yes/No induces acute trauma)",
          "Perspective (athletes represent multiple nations) and Causality (random allocation eliminated expectancy)",
          "Responsibility (adult volunteers required parental consent) and Change (permanent brain plasticity occurred)",
        ],
        answerIndex: 0,
        hints: [
          "Spot two glaring methodological holes: no comparison/placebo group AND a crude 'Do you feel sharper?' self-report.",
          "Match 'no control group' and 'weak operationalisation' to their exact FA2027 Core Concepts.",
        ],
        explanation:
          "Without a placebo control group and random allocation, placebo expectancy cannot be ruled out (**Causality**), and asking 'Do you feel sharper?' measures subjective belief rather than operationalised recall (**Measurement** construct validity) — alongside **Bias** from 18 male athletes. Claiming adult athletes need parental consent misapplies the minors rule.",
      },
      {
        id: "1-concepts-methodology-m6-q09",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "six-core-concepts",
        strategy: "Separating Change from Causality in longitudinal studies",
        question:
          "A developmental team measures cortical thickness and working-memory span in the same 100 children at ages 8, 12, and 16 without manipulating any independent variable. Which evaluation accurately separates Change from Causality?",
        options: [
          "The design proves Causality strongly because repeated follow-ups manipulate biological age experimentally",
          "The design illuminates developmental Change across time, yet cannot establish Causality without manipulated controls",
          "The design fails to study Change because longitudinal studies only provide single-day cross-sectional snapshots",
          "The design removes all sampling Bias because following 100 children guarantees zero participant attrition",
        ],
        answerIndex: 1,
        hints: [
          "Ask whether tracking the same individuals over eight years measures developmental transformation (**Change**).",
          "Then ask whether observing natural ageing manipulates an IV with random allocation (**Causality**).",
        ],
        explanation:
          "Tracking the same cohort at ages 8, 12, and 16 directly captures intra-individual neural and cognitive **Change**, but because no IV is manipulated or randomly allocated, it cannot establish strict **Causality** (e.g. schooling, nutrition, and maturation co-occur) and remains vulnerable to longitudinal attrition. Equating longitudinal data with experimental proof is a frequent trap.",
      },
      {
        id: "1-concepts-methodology-m6-q10",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "ethics-unseen-study-paper2",
        strategy: "Weighing lab vs field trade-offs on Paper 2",
        question:
          "On Paper 2 Section B, a student critiques a field experiment on bystander helping in a bustling railway concourse for uncontrolled background noise and suggests moving the study into a quiet university lab. What trade-off must the student weigh for top-band marks?",
        options: [
          "Moving to a laboratory lowers internal validity while simultaneously eliminating all demand characteristics",
          "Moving to a laboratory removes the ethical requirement to seek informed consent or debrief participants",
          "Moving to a laboratory boosts internal validity and Causality, but lowers ecological validity and invites demand cues",
          "Moving to a laboratory transforms an independent-measures experiment into an unstructured qualitative interview",
        ],
        answerIndex: 2,
        hints: [
          "Think of the classic trade-off between **field experiments** and **true laboratory experiments**.",
          "What strengthens when you gain tight room control, and what weakens when you leave the real railway concourse?",
        ],
        explanation:
          "Relocating from a railway station into a lab lets researchers standardise extraneous noise — strengthening **internal validity and Causality** — but sacrifices real-world realism (**ecological validity**) and raises **demand characteristics** (**Bias**). Proposing a lab redesign without naming its trade-off — or claiming labs lower internal validity — drops Paper 2 evaluation marks.",
      },
      {
        id: "1-concepts-methodology-m6-q11",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "experiments-surveys",
        strategy: "Two-step response rate + subgroup count calculation",
        question:
          "A school distributes a study-habits questionnaire to 300 sixth-form students and achieves an 80% response rate. Exactly 25% of the completed forms come from Year 13 boarding students. How many Year 13 boarding students completed the survey?",
        options: [
          "48 students",
          "50 students",
          "75 students",
          "60 students",
        ],
        answerIndex: 3,
        hints: [
          "Step 1: Find how many total students returned completed forms ({{0.80 * 300}}).",
          "Step 2: Take 25% of those *completed* respondents, not 25% of the original 300.",
        ],
        explanation:
          "First, {{0.80 * 300 = 240}} students returned completed surveys. Second, {{0.25 * 240 = 60}} Year 13 boarding students completed the form. Selecting **75** falls into the classic two-step calculation trap of taking 25% of the 300 invited students ({{0.25 * 300 = 75}}) while forgetting the 20% non-responders.",
      },
      {
        id: "1-concepts-methodology-m6-q12",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "ethics-unseen-study-paper2",
        strategy: "Identifying which of the 3Rs has NOT been achieved",
        question:
          "A memory neuroscience laboratory continues testing living mice in water mazes, trims its cohort from 80 to 32 via power analysis, and installs enriched nesting tunnels with warmed recovery pads. Which of Russell and Burch's 3Rs has NOT occurred?",
        options: [
          "Replacement, because living mice are still used rather than non-animal alternatives",
          "Reduction, because 32 mice remains larger than a single-participant clinical case study",
          "Refinement, because nesting tunnels fail to remove swimming mazes from the study",
          "Responsibility, because rodent neuroscience studies are exempt from ethical review",
        ],
        answerIndex: 0,
        hints: [
          "Check each of the 3Rs one by one: Fewer mice (80 → 32)? Better housing/care? Zero animals used?",
          "Spot which single 'R' requires substituting non-animal methods altogether.",
        ],
        explanation:
          "Cutting numbers from 80 to 32 via power analysis achieves **Reduction**, and enriched housing plus warmed pads achieves **Refinement**; however, because living mice are still experimented on rather than substituted with human fMRI, cell cultures, or computational models, **Replacement** has **not** occurred. Students often mistake Reduction for Replacement whenever cohort size drops.",
      },
      {
        id: "1-concepts-methodology-m6-q13",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "six-core-concepts",
        strategy: "Critiquing biological reductionism via Perspective",
        question:
          "A research paper explains teenage risk-taking exclusively through amygdala-to-prefrontal maturation gaps on fMRI scans, dismissing peer presence, cognitive cost–benefit appraisal, and cultural norms as irrelevant. Which critique accurately applies the Core Concept of Perspective?",
        options: [
          "Studying brain maturation on fMRI scans violates animal Replacement ethics",
          "Finding neural correlates proves sociocultural norms have zero statistical influence",
          "Relying solely on neural maturation risks biological reductionism and misses cognitive and sociocultural factors",
          "Using fMRI scanners introduces double-barrelled Likert wording into brain images",
        ],
        answerIndex: 2,
        hints: [
          "Ask whether neural imaging is wrong in itself, or whether treating it as the *only* explanation is overly narrow.",
          "Recall the contrast between **reductionism** and **holistic biopsychosocial integration** under Perspective.",
        ],
        explanation:
          "Through **Perspective**, explaining complex adolescent risk-taking purely via brain circuitry commits **biological reductionism** — valuable neural evidence becomes far stronger when triangulated with **Cognitive** appraisal and **Sociocultural** peer/cultural context. Claiming fMRI scans are completely invalid or breach animal ethics misses the exact conceptual critique.",
      },
      {
        id: "1-concepts-methodology-m6-q14",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Apply",
        guideRef: "ethics-unseen-study-paper2",
        strategy: "Why exit posters fail debriefing in covert emergency staging",
        question:
          "A student proposes staging a realistic fainting emergency inside a crowded shopping centre to time bystander intervention, arguing that putting a small debriefing notice near the car-park exit makes it ethical. Why must this proposal be rejected under Responsibility?",
        options: [
          "Staging a medical emergency risks acute shock and non-helping shoppers leave un-debriefed and distressed",
          "Shopping centres are controlled laboratories where covert recording requires no ethical oversight",
          "Car-park posters guarantee valid retrospective parental consent for all unaccompanied minors",
          "Measuring bystander latency in seconds lacks operationalisation under Measurement validity",
        ],
        answerIndex: 0,
        hints: [
          "Think about shoppers who panic or walk past feeling guilty without ever noticing a poster in the car park.",
          "Check both **protection from psychological harm** and the practical impossibility of universal **debriefing**.",
        ],
        explanation:
          "Simulating an acute medical emergency exposes unsuspecting passers-by (including minors or vulnerable adults) to foreseeable fear and distress (**protection from harm**), lacks **informed consent**, and makes guaranteed **debriefing** impossible for shoppers who leave by other exits (**Responsibility**). Assuming passive exit notices satisfy debriefing is a serious ethical error.",
      },
      {
        id: "1-concepts-methodology-m6-q15",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "experiments-surveys",
        strategy: "Upgrading Paper 2 Section A Class Practical reflection",
        question:
          "In Paper 2 Section A, a candidate writes: 'In our Class Practical experiment, we used convenience sampling of 20 classmates because it was quick.' How should this sentence be upgraded to reach top-band methodological reflection?",
        options: [
          "Claim 20 classmates represent all global teenagers automatically because random allocation was used",
          "Acknowledge feasibility while linking convenience sampling to WEIRD Bias and proposing stratified recruitment with its time trade-off",
          "Omit convenience sampling entirely and claim the class drew a national simple random sample",
          "State that sampling Bias disappears automatically whenever AB / BA counterbalancing is applied",
        ],
        answerIndex: 1,
        hints: [
          "Remember what turns descriptive practical reporting into high-band Paper 2 evaluation: Core Concept + impact + modification + trade-off.",
          "Watch out for the trap of thinking random allocation or counterbalancing cures sampling bias!",
        ],
        explanation:
          "Top-band Paper 2 reflections weigh practical feasibility against **Bias** (explaining how convenience sampling narrows population validity) and suggest a realistic upgrade (e.g. **proportional stratified sampling** across year groups) alongside its practical **trade-off** (greater time and coordination). Claiming **random allocation** or **counterbalancing** removes sampling bias confuses internal validity controls with external generalisability.",
      },
      {
        id: "1-concepts-methodology-m6-q16",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "experiments-surveys",
        strategy: "Reverse-calculating baseline cohort from attrition rate",
        question:
          "During a 12-week longitudinal study of revision habits, exactly 20% of the initial sample withdrew before final testing, leaving 120 finishing participants. How many students enrolled at baseline?",
        options: [
          "140 students",
          "144 students",
          "96 students",
          "150 students",
        ],
        answerIndex: 3,
        hints: [
          "If 20% dropped out, the remaining 120 students represent 80% ({{0.80}}) of the baseline cohort.",
          "Divide 120 by 0.80 rather than adding 20% of 120!",
        ],
        explanation:
          "Because 20% withdrew, the 120 finishers represent 80% of the starting cohort: {{N_start = 120 / 0.80 = 150}} students (check: 20% of 150 is 30 dropouts, leaving 120). Choosing **144 students** falls into the classic reverse-percentage trap of adding 20% of the finishing group ({{120 + 24 = 144}}) instead of dividing by 0.80, while **140** mistakenly treats 20% as 20 individuals.",
      },
      {
        id: "1-concepts-methodology-m6-q17",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Examine",
        guideRef: "six-core-concepts",
        strategy: "HL Measurement: comparing Cohen's d & p-values across trials",
        question:
          "Study A (N = 5,000) reports a paid flashcard app boosted quiz averages with {{p = 0.01}} and Cohen's {{d = 0.08}}, whereas Study B (N = 120) reports peer retrieval practice boosted scores with {{p = 0.02}} and Cohen's {{d = 0.72}}. Which HL Measurement judgement is sound?",
        options: [
          "Both reach statistical significance, yet Study B shows a far larger, practically meaningful effect than Study A",
          "Study A demonstrates a bigger real-world educational gain strictly because {{p = 0.01}} is lower than {{p = 0.02}}",
          "Study B must be rejected because samples below 1,000 participants cannot generate valid effect sizes",
          "Neither study is statistically significant because both p-values exceed the 0.001 laboratory standard",
        ],
        answerIndex: 0,
        hints: [
          "Compare the p-values (both < 0.05) separately from the **effect sizes** (Cohen's d: 0.08 vs 0.72).",
          "Recall how massive N (5,000) makes even tiny trivial gains statistically significant.",
        ],
        explanation:
          "Both studies pass the {{p < 0.05}} statistical significance threshold, yet Study A's massive sample (N = 5,000) inflates significance for a trivial gain (Cohen's {{d = 0.08}}, negligible), whereas Study B's {{d = 0.72}} represents a medium-to-large **practical effect** (**Measurement**). Equating a smaller p-value with a bigger real-world effect is a classic HL statistics trap.",
      },
      {
        id: "1-concepts-methodology-m6-q18",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Evaluate",
        guideRef: "ethics-unseen-study-paper2",
        strategy: "Differential attrition calculation + Causality threat",
        question:
          "A 10-week anxiety-app RCT randomly assigns 50 adults to the app and 50 to a waitlist. By Week 10, 30 app users finish versus 46 waitlist controls, and finishing app users show lower anxiety. What are the two attrition rates, and why do they weaken Causality?",
        options: [
          "60% vs 92% attrition; high finishing numbers prove the app eliminated all participant variables",
          "40% vs 8% attrition; selective dropout of highly anxious app users breaks baseline group equivalence",
          "20% vs 4% attrition; dropout affects only qualitative interviews, not randomised controlled trials",
          "30% vs 46% attrition; unequal group counts prove the waitlist experienced severe Hawthorne effects",
        ],
        answerIndex: 1,
        hints: [
          "Compute {{Attrition (%) = ((N_start - N_end) / N_start) * 100}} for each arm: app dropped 20 of 50; waitlist dropped 4 of 50.",
          "Ask what happens to random-allocation equivalence if the most severely anxious people quit the demanding app arm.",
        ],
        explanation:
          "App attrition is {{((50 - 30) / 50) * 100 = 40%}} versus waitlist attrition {{((50 - 46) / 50) * 100 = 8%}}. Such **differential attrition** destroys the baseline equivalence built by random allocation: if the most anxious or struggling volunteers quit the app, survivor **Bias** rather than true **Causality** could explain lower finishing anxiety. Reporting 60% and 92% confuses **retention rates** with attrition rates.",
      },
      {
        id: "1-concepts-methodology-m6-q19",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Examine",
        guideRef: "six-core-concepts",
        strategy: "Integrating emic interviews + back-translation across cultures",
        question:
          "To compare academic motivation in Helsinki and Seoul without committing an imposed-etic fallacy, researchers begin with local emic interviews in each city, adapt survey items through independent back-translation, and analyse shared versus culture-specific themes. Which trio of Core Concepts is strengthened?",
        options: [
          "Causality via double-blind random allocation, Change via fMRI scans, and Responsibility via 3Rs",
          "Change via cross-sectional snapshots, Causality via ABBA trials, and Responsibility via deception",
          "Responsibility via covert public filming, Measurement via time sampling, and Causality via matching",
          "Perspective (balancing insider and cross-cultural lenses), Measurement (semantic construct equivalence), and Bias reduction",
        ],
        answerIndex: 3,
        hints: [
          "Trace each design step to its Core Concept: local emic interviews (cultural lens), back-translation (construct validity), avoiding Western imposition (ethnocentrism).",
          "Check whether any experimental IV manipulation or animal testing occurred in this study.",
        ],
        explanation:
          "Starting from local **emic** interviews honours cultural **Perspective**, **back-translation** safeguards cross-linguistic construct validity under **Measurement**, and resisting unchanged Western scales curbs ethnocentric **Bias**. Attaching experimental Causality or animal 3Rs misidentifies non-experimental cross-cultural methodology.",
      },
      {
        id: "1-concepts-methodology-m6-q20",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Evaluate",
        guideRef: "ethics-unseen-study-paper2",
        strategy: "Methodological pluralism & matching method to IA aim",
        question:
          "For an FA2027 HL Research Proposal exploring how bilingual teenagers subjectively experience identity stress when code-switching between home and school, a student selects a semi-structured interview with purposive sampling, member checking, and reflexivity rather than a laboratory experiment. Which justification is strongest?",
        options: [
          "Interviews outperform experiments because they establish causal proof while guaranteeing total participant anonymity",
          "Interviews eliminate all Bias automatically because qualitative psychologists hold no personal assumptions",
          "Semi-structured interviews align with lived-meaning aims (Perspective), while member checking and reflexivity strengthen trustworthiness despite lacking causal control",
          "Experiments cannot investigate bilingualism because language experience can only be researched via snowball surveys",
        ],
        answerIndex: 2,
        hints: [
          "Match the *research aim* (subjective lived experience of identity stress) to the strengths and honest boundaries of the chosen method.",
          "Watch out for overclaiming causal proof, complete anonymity, or zero bias for qualitative interviews.",
        ],
        explanation:
          "Strong FA2027 IA justifications match method to aim: **semi-structured interviews** with **purposive sampling** capture nuanced lived meaning (**Perspective**), while **member checking** (credibility) and **reflexivity** (confirmability) reinforce qualitative rigour — honestly acknowledging the trade-off of limited **Causality** and confidentiality (not anonymity). Claiming interviews prove causation or erase all bias are major methodological errors.",
      },
    ],
  },
];

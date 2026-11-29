import type { Paper } from "../../types.ts";

export const mcqPapers: Paper[] = [
  // =========================================================================
  // MCQ PAPER 1 (m1): Attraction, Maintenance & Dissolution
  // answerIndex sequence: [2, 0, 3, 1, 0, 2, 1, 3, 2, 0, 3, 1, 0, 3, 2, 1, 3, 0, 2, 1]
  // spread: 0→5, 1→5, 2→5, 3→5
  // =========================================================================
  {
    id: "5-context-human-relationships-m1",
    title: "MCQ Paper 1: Attraction, Maintenance & Dissolution",
    level: "SL",
    questions: [
      {
        id: "5-context-human-relationships-m1-q01",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "attraction-biological-cognitive-social",
        strategy: "Biological cues in mate choice",
        question:
          "In Wedekind et al.'s (1995) sweaty T-shirt experiment, how did oral contraceptive use change female participants' odour preferences?",
        options: [
          "Women using oral contraceptives could no longer detect any male body odour differences.",
          "Women using oral contraceptives preferred scents of men who shared identical dietary habits.",
          "Women using oral contraceptives preferred MHC-similar scents rather than MHC-dissimilar scents.",
          "Women using oral contraceptives rated all unfamiliar male T-shirts as equally attractive.",
        ],
        answerIndex: 2,
        hints: [
          "Recall what women *not* on hormonal contraception preferred: dissimilar MHC genes for offspring immune diversity.",
          "Hormonal contraception mimics aspects of pregnancy hormones, which reverses the preference direction.",
        ],
        explanation:
          "Women not taking oral contraceptives preferred MHC-dissimilar male scents (supporting immune-diversity benefits), whereas women taking oral contraceptives showed the reversed preference for MHC-similar scents, illustrating hormonal moderation of biological attraction cues. Olfactory sensitivity itself was not eliminated.",
      },
      {
        id: "5-context-human-relationships-m1-q02",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "attraction-biological-cognitive-social",
        strategy: "Fisher's neurochemical systems",
        question:
          "According to Helen Fisher's neurobiological model of romantic love, which pair of hormones primarily sustains long-term pair-bonding and attachment rather than early passionate infatuation?",
        options: [
          "Oxytocin and vasopressin released during bonding and calm physical closeness",
          "Dopamine and norepinephrine flooding reward pathways during early infatuation",
          "Cortisol and adrenaline secreted by the adrenal glands during acute stress",
          "Testosterone and oestrogen driving general sexual arousal and initial lust",
        ],
        answerIndex: 0,
        hints: [
          "Fisher divided romantic love into three systems: lust, romantic attraction, and long-term attachment.",
          "Dopamine drives early reward-seeking attraction, while two neuropeptides underpin long-term calm attachment.",
        ],
        explanation:
          "In Fisher's model, **oxytocin and vasopressin** underpin long-term attachment and partner bonding. Dopamine and norepinephrine characterise early romantic attraction (infatuation), while testosterone and oestrogen primarily drive lust.",
      },
      {
        id: "5-context-human-relationships-m1-q03",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "attraction-biological-cognitive-social",
        strategy: "Cognitive mechanisms of attraction",
        question:
          "Why did Montoya, Horton & Kirchner's (2008) meta-analysis conclude that *perceived* similarity predicts attraction more strongly than *actual* similarity in existing relationships?",
        options: [
          "Actual personality similarity cannot be measured reliably with quantitative psychometric scales.",
          "Biological MHC dissimilarity automatically cancels out actual attitude similarity after one year.",
          "Couples rarely discuss their attitudes openly until after they have decided to separate.",
          "Believing a partner shares your worldview creates cognitive consistency and emotional validation.",
        ],
        answerIndex: 3,
        hints: [
          "Focus on the cognitive mechanism linking similarity to liking: how you *interpret* your partner's outlook.",
          "Think about consensual validation and reducing cognitive dissonance inside an ongoing bond.",
        ],
        explanation:
          "Perceived similarity provides ongoing **cognitive consistency** and consensual validation of one's beliefs, sustaining warmth even when partners differ objectively on minor traits. Actual similarity can be measured reliably, and MHC dissimilarity concerns immune genetics rather than attitudes.",
      },
      {
        id: "5-context-human-relationships-m1-q04",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Apply",
        guideRef: "attraction-biological-cognitive-social",
        strategy: "Functional proximity vs mere distance",
        question:
          "In Festinger, Schachter & Back's (1950) Westgate West housing study, residents living near stairwells and shared mailboxes formed significantly more friendships than residents in corner apartments. Which concept best explains this finding?",
        options: [
          "The matching hypothesis lowering fear of social rejection among equally attractive neighbours",
          "Functional distance increasing unplanned encounters and activating the mere exposure effect",
          "Kin selection prompting students to prioritise neighbours who resembled their siblings",
          "Cultural marriage scripts requiring university residents to socialise within one corridor",
        ],
        answerIndex: 1,
        hints: [
          "Compare architectural layout (stairwells and mailboxes) with simple straight-line distance.",
          "What happens psychologically when people repeatedly pass each other in neutral daily routines?",
        ],
        explanation:
          "**Functional distance** — how architectural features funnel people along shared pathways — increases repeated unplanned contact, fostering familiarity and liking through Zajonc's **mere exposure effect**. The matching hypothesis deals with romantic attractiveness pairing rather than corridor layout.",
      },
      {
        id: "5-context-human-relationships-m1-q05",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "attraction-biological-cognitive-social",
        strategy: "FA2027 Core Concept: Causality & Change",
        question:
          "What is the most important methodological limitation preventing Gupta & Singh's (1982) study from proving that arranged marriages cause love to grow over time?",
        options: [
          "It used a cross-sectional snapshot of different cohorts, risking cohort and survivorship confounds.",
          "It tested only single university students who had never experienced long-term romantic partnerships.",
          "It relied exclusively on brain-imaging scans without collecting any self-report relationship ratings.",
          "It assigned couples randomly to arranged or love marriages without obtaining ethical consent.",
        ],
        answerIndex: 0,
        hints: [
          "Did Gupta & Singh follow the *same* 50 couples over ten years, or compare separate groups married for different lengths of time?",
          "Connect the research design to the FA2027 Core Concepts of **Change** and **Causality**.",
        ],
        explanation:
          "Gupta & Singh compared *different* couples married for 1, 5, and 10+ years at one time point (**cross-sectional design**). Differences between cohorts and **survivorship bias** (dissatisfied couples leaving earlier) mean intra-couple growth cannot be established causally. They used Rubin's self-report scales, not fMRI or random assignment.",
      },
      {
        id: "5-context-human-relationships-m1-q06",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "attraction-biological-cognitive-social",
        strategy: "Initial attraction vs realistic pairing",
        question:
          "In Walster et al.'s (1966) computer dance study, participants preferred the most physically attractive dates regardless of their own attractiveness, yet real-world couples tend to match in attractiveness. How does the matching hypothesis reconcile this difference?",
        options: [
          "Physical attractiveness stops influencing interpersonal judgments once two people converse.",
          "People consistently rate themselves as more physically attractive than external judges do.",
          "When rejection risk is real, people balance ideal desirability against likelihood of reciprocation.",
          "Computer algorithms forced participants into mismatched pairs during the university dance.",
        ],
        answerIndex: 2,
        hints: [
          "In the computer dance, dates were pre-assigned — did participants risk being turned down when asking someone out?",
          "Contrast zero-rejection lab pairing with real-life partner selection where rejection carries social cost.",
        ],
        explanation:
          "In Walster's dance, pairing was assigned by researchers so participants faced no initial rejection risk. In everyday courtship, people factor in the **probability of reciprocation** alongside desirability, leading couples to pair at broadly comparable levels of attractiveness (Murstein, 1972; Feingold, 1988).",
      },
      {
        id: "5-context-human-relationships-m1-q07",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "maintenance-communication-breakdown",
        strategy: "Gottman's Four Horsemen",
        question:
          "During a disagreement over housework, Priya rolls her eyes and mocks her partner: 'Honestly, it's pathetic how you can't manage basic adult tasks.' Which of Gottman's Four Horsemen is illustrated, and why is it critical?",
        options: [
          "Stonewalling, because Priya has physiologically flooded and ceased verbal communication.",
          "Contempt, because mockery and superiority are the single strongest predictor of divorce.",
          "Defensiveness, because Priya is portraying herself as an innocent victim to deflect blame.",
          "Criticism, because Priya is calmly expressing a specific complaint about a single evening.",
        ],
        answerIndex: 1,
        hints: [
          "Look closely at the tone and non-verbal cue: eye-rolling and calling someone 'pathetic'.",
          "Which Horseman communicates moral superiority and disrespect?",
        ],
        explanation:
          "Mockery, sarcasm, insulting labels ('pathetic'), and eye-rolling operationalise **contempt** — communicating disgust and superiority, which Gottman & Levenson identified as the single strongest behavioural predictor of divorce. Calmly voicing a specific complaint is healthy rather than criticism.",
      },
      {
        id: "5-context-human-relationships-m1-q08",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "maintenance-communication-breakdown",
        strategy: "Gottman's 5:1 positivity ratio",
        question:
          "Researchers code 22 positive interactions and 5 negative interactions during a couple's 15-minute conflict discussion. How does this couple compare with Gottman & Levenson's stability benchmark?",
        options: [
          "They exceed the benchmark because 22 positive behaviours always guarantee marital stability.",
          "They exactly meet the benchmark because their ratio simplifies neatly to 5 to 1.",
          "They fall below the benchmark and need 10 additional positive behaviours to reach stability.",
          "They fall slightly below the 5:1 ratio (4.4:1) and need 3 more positive behaviours to reach 5:1.",
        ],
        answerIndex: 3,
        hints: [
          "Divide positive interactions by negative interactions: {{22 / 5}}.",
          "For 5 negative interactions, how many positive interactions equal a {{5 : 1}} ratio?",
        ],
        explanation:
          "The couple's ratio is {{22 / 5 = 4.4 : 1}}, just below Gottman's **5 : 1** conflict benchmark. With 5 negative interactions, meeting 5 : 1 requires {{5 * 5 = 25}} positive interactions — i.e., **3 more** positive interactions.",
      },
      {
        id: "5-context-human-relationships-m1-q09",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Apply",
        guideRef: "maintenance-communication-breakdown",
        strategy: "Cognitive attributions in relationships",
        question:
          "When Noah forgets an anniversary dinner, his partner thinks, 'He has been exhausted from night shifts all week and normally remembers.' Which maintenance mechanism does this response illustrate?",
        options: [
          "Distress-maintaining attribution linking partner mistakes to permanent personality defects",
          "Emotional stonewalling designed to avoid confronting painful disagreements directly",
          "Relationship-enhancing attribution explaining a negative act through external, temporary causes",
          "Extrinsic investment calculation focusing on shared financial penalties of separation",
        ],
        answerIndex: 2,
        hints: [
          "Notice whether the partner blames Noah's stable character or a temporary external situation.",
          "Bradbury & Fincham contrasted two attribution styles in satisfied versus distressed couples.",
        ],
        explanation:
          "Attributing a partner's negative slip to **external, unstable/temporary causes** (exhausting night shifts) rather than internal character flaws is a **relationship-enhancing attribution** (Bradbury & Fincham, 1990), which cushions conflict and fosters constructive accommodation.",
      },
      {
        id: "5-context-human-relationships-m1-q10",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "maintenance-communication-breakdown",
        strategy: "Rusbult's Investment Model (C = S − A + I)",
        question:
          "How does Rusbult's Investment Model explain why a partner in an emotionally unfulfilling or harmful relationship may nonetheless remain committed to staying?",
        options: [
          "Large intrinsic and extrinsic investments plus poor perceived alternatives sustain commitment.",
          "Positive illusions eliminate any conscious awareness that relationship satisfaction has dropped.",
          "High commitment can only occur when satisfaction scores exceed alternative scores by 5 to 1.",
          "Attachment hormones permanently prevent individuals from evaluating outside alternatives.",
        ],
        answerIndex: 0,
        hints: [
          "Recall the three predictors in Rusbult's model: Satisfaction (S), Alternatives (A), and Investment (I).",
          "Can commitment remain high when S is low if the other two terms pull strongly toward staying?",
        ],
        explanation:
          "In Rusbult's model ({{C = S - A + I}}), **high investments** (shared children, finances, years of emotional disclosure) paired with **poor perceived alternatives** (financial dependence, fear of isolation) can keep commitment high despite low satisfaction — a crucial clinical and ethical (**Responsibility**) insight.",
      },
      {
        id: "5-context-human-relationships-m1-q11",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "maintenance-communication-breakdown",
        strategy: "Duck's 4-phase dissolution sequence",
        question:
          "After ending a four-year relationship, Daniel spends weeks explaining to friends that he and his ex simply 'grew in different career directions' so both can preserve dignity and move forward. Which phase of Duck's dissolution model is Daniel in?",
        options: [
          "The intrapsychic phase of private rumination before voicing complaints",
          "The dyadic phase of direct confrontation and renegotiation with the partner",
          "The social phase of publicly announcing the breakup to divide mutual friends",
          "The grave-dressing phase of crafting a coherent, face-saving closure narrative",
        ],
        answerIndex: 3,
        hints: [
          "Notice the breakup has *already occurred* and Daniel is constructing a clean post-breakup story.",
          "Recall the mnemonic I-D-S-G: Intrapsychic, Dyadic, Social, Grave-dressing.",
        ],
        explanation:
          "Constructing an acceptable, face-saving public account of why the relationship ended so both parties preserve self-esteem and achieve closure defines Duck's **grave-dressing phase**. The social phase occurs earlier during the active public dismantling of the partnership.",
      },
      {
        id: "5-context-human-relationships-m1-q12",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "maintenance-communication-breakdown",
        strategy: "FA2027 Core Concept: Perspective (Cultural Bias)",
        question:
          "Why do cross-cultural psychologists critique Duck's (1982) Phase Model of relationship dissolution as culturally biased?",
        options: [
          "It claims relationship breakdown occurs instantaneously without intermediate cognitive reflection.",
          "It assumes private dyadic confrontation occurs before extended family or community involvement.",
          "It focuses solely on physiological heart-rate measurements rather than verbal communication.",
          "It argues that arranged marriages cannot experience dissatisfaction or social-network repair.",
        ],
        answerIndex: 1,
        hints: [
          "Check the order of Duck's middle phases: Dyadic (Stage 2) comes *before* Social (Stage 3).",
          "How might conflict resolution unfold differently in collectivistic cultures with tight family networks?",
        ],
        explanation:
          "Duck's sequence places private **dyadic** confrontation before **social** involvement, reflecting **individualistic** norms of couple autonomy. In many **collectivistic** communities, elders or extended family mediate early in the breakdown process, illustrating the FA2027 concept of **Perspective**.",
      },
      {
        id: "5-context-human-relationships-m1-q13",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Describe",
        guideRef: "maintenance-communication-breakdown",
        strategy: "Murray, Holmes & Griffin (1996)",
        question:
          "What did Murray, Holmes & Griffin's (1996) longitudinal study reveal about couples who held mild 'positive illusions' about their partners?",
        options: [
          "Idealising partners slightly beyond their self-views predicted higher satisfaction and stability.",
          "Holding positive illusions caused sharp disillusionment and doubled breakup rates within a year.",
          "Only couples with perfectly accurate, objective partner ratings stayed together over twelve months.",
          "Positive illusions benefited newlyweds but had no measurable effect on dating university couples.",
        ],
        answerIndex: 0,
        hints: [
          "Does seeing your partner in a slightly rosy light backfire or act as a self-fulfilling buffer?",
          "Think about how warm expectations encourage partners to live up to the idealised image.",
        ],
        explanation:
          "Murray, Holmes & Griffin (1996) found that viewing a partner slightly more favourably than the partner's own self-concept predicted greater **satisfaction, lower conflict, and stronger stability** a year later, functioning as a constructive cognitive buffer rather than triggering rapid disillusionment.",
      },
      {
        id: "5-context-human-relationships-m1-q14",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "maintenance-communication-breakdown",
        strategy: "FA2027 Core Concept: Measurement in observational studies",
        question:
          "Which statement best evaluates the **Measurement** strengths and limitations of Gottman & Levenson's (1992) 'Love Lab' methodology?",
        options: [
          "Covert street observation ensured total ecological validity but prevented recording verbal exchanges.",
          "Self-report questionnaires eliminated observer bias but lacked any longitudinal follow-up outcomes.",
          "Randomly assigning couples to divorce established causality but violated informed consent ethics.",
          "Structured coding and physiology gave strong reliability, yet lab filming risked participant reactivity.",
        ],
        answerIndex: 3,
        hints: [
          "How did Gottman collect his data — covert street filming, pure questionnaires, or structured apartment-lab observation?",
          "Balance a genuine measurement strength (inter-rater reliability / physiological triangulation) with a realistic lab limitation.",
        ],
        explanation:
          "Gottman & Levenson combined structured behavioural coding (SPAFF, giving strong inter-rater reliability) with physiological sensors and longitudinal follow-up, yet filming couples discussing conflict inside a laboratory apartment introduced potential **reactivity (Hawthorne effect)** and limited early sample diversity.",
      },
      {
        id: "5-context-human-relationships-m1-q15",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Analyse",
        guideRef: "attraction-biological-cognitive-social",
        strategy: "HL Culture Extension: Eagly & Wood (1999)",
        question:
          "How did Eagly & Wood's (1999) reanalysis of Buss's (1989) 37-culture mate-preference dataset challenge purely evolutionary interpretations?",
        options: [
          "They discovered Buss's original survey contained arithmetic coding errors in European samples.",
          "They showed sex differences in preferring status vs youth vanished across every single nation.",
          "They found traditional sex-typed preferences shrank steadily as national gender equality increased.",
          "They proved genetic MHC compatibility predicted mate ratings better than either status or youth.",
        ],
        answerIndex: 2,
        hints: [
          "Eagly & Wood tested the **social structural theory**: what happens to women's preference for earning power when women have equal economic access?",
          "Look for moderation by sociocultural equality rather than total disappearance or data-entry error.",
        ],
        explanation:
          "Eagly & Wood (1999) correlated Buss's country-level scores with UN gender-equality indices and found that sex differences in prioritising earning prospects vs domestic/youth cues **narrowed substantially in more gender-equal societies**, demonstrating powerful sociocultural moderation (HL Culture & **Perspective**).",
      },
      {
        id: "5-context-human-relationships-m1-q16",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "maintenance-communication-breakdown",
        strategy: "Criticism vs Contempt vs healthy complaint",
        question:
          "When her partner forgets to book a hotel for their weekend trip, Sofia says calmly without sarcasm or mockery, 'You are always so selfish and careless whenever we plan anything.' Which of Gottman's Four Horsemen best fits Sofia's remark?",
        options: [
          "Contempt, because mentioning a missed booking always signals moral disgust and superiority.",
          "Criticism, because she attacks her partner's global character rather than a specific behaviour.",
          "Defensiveness, because she portrays herself as an innocent victim to shift away her own fault.",
          "Stonewalling, because she withdraws silently due to elevated cardiovascular flooding.",
        ],
        answerIndex: 1,
        hints: [
          "Notice the absolute trait words ('always so selfish and careless') alongside the explicit absence of sarcasm, eye-rolling, or mockery.",
          "Separate a global attack on personality from mockery/superiority.",
        ],
        explanation:
          "Generalising one mistake into a global character flaw ('always selfish and careless') defines **criticism** in Gottman's framework. A common student trap is misdiagnosing any harsh remark as **contempt** — contempt specifically adds mockery, sarcasm, name-calling, or eye-rolling that treats the partner as inferior.",
      },
      {
        id: "5-context-human-relationships-m1-q17",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Apply",
        guideRef: "maintenance-communication-breakdown",
        strategy: "Distress-maintaining attribution on a positive act",
        question:
          "After months of tension, Devon surprises his partner with a home-cooked meal. His partner thinks, 'He only cooked tonight because he wants a favour later, not because he truly cares.' Which cognitive pattern does Bradbury & Fincham's (1990) model identify here?",
        options: [
          "Relationship-enhancing attribution crediting a positive act to stable internal generosity",
          "Constructive accommodation prioritising calm problem-solving over immediate retaliation",
          "Positive illusion inflating a partner's traits above the partner's own self-evaluation",
          "Distress-maintaining attribution dismissing a positive act as external and temporary",
        ],
        answerIndex: 3,
        hints: [
          "Look at the valence of the behaviour (positive: cooking a surprise meal) and how the partner explains its cause (temporary self-serving motive).",
          "How do dissatisfied couples explain *good* partner actions in Bradbury & Fincham's framework?",
        ],
        explanation:
          "In Bradbury & Fincham's (1990) framework, **distress-maintaining attributions** invert charitable thinking: negative acts are blamed on permanent character flaws, while *positive* acts are discounted as **external, temporary, or self-serving**. Students often mistakenly think distress-maintaining attributions apply only to negative slips.",
      },
      {
        id: "5-context-human-relationships-m1-q18",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "maintenance-communication-breakdown",
        strategy: "Comparing couples with Rusbult's C = S − A + I",
        question:
          "Using Rusbult's simplified index {{C = S - A + I}}, Couple X scores {{S = 8}}, {{A = 7}}, {{I = 2}}, while Couple Y scores {{S = 4}}, {{A = 1}}, {{I = 8}}. Which prediction follows directly from the Investment Model?",
        options: [
          "Couple Y has higher predicted commitment (11 vs 3) despite having half the satisfaction.",
          "Couple X has higher predicted commitment (17 vs 13) because satisfaction outweighs alternatives.",
          "Both couples have identical predicted commitment because high satisfaction offsets low investment.",
          "Couple X is guaranteed to stay longer because satisfaction alone determines relationship stability.",
        ],
        answerIndex: 0,
        hints: [
          "Substitute each couple's values into {{C = S - A + I}}, making sure to *subtract* Quality of Alternatives ({{A}}).",
          "Compare Couple X ({{8 - 7 + 2}}) with Couple Y ({{4 - 1 + 8}}).",
        ],
        explanation:
          "For Couple X, {{C = 8 - 7 + 2 = 3}}; for Couple Y, {{C = 4 - 1 + 8 = 11}}. Despite lower satisfaction, Couple Y's substantial investments and unattractive alternatives yield much stronger **commitment**. The classic student trap is adding {{A}} instead of subtracting it (producing 17 vs 13) or assuming satisfaction alone drives longevity.",
      },
      {
        id: "5-context-human-relationships-m1-q19",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "attraction-biological-cognitive-social",
        strategy: "Universal mate preferences in Buss (1989)",
        question:
          "Before examining sex differences across 10,047 participants in 37 cultures, which cluster of traits did Buss (1989) find both men and women universally rated near the very top in a long-term mate?",
        options: [
          "High financial wealth, prestigious social rank, and youthful physical appearance",
          "Dissimilar immune genetics, matching height, and identical political ideology",
          "Mutual love, kindness and understanding, and strong general intelligence",
          "Close residential proximity, shared hobbies, and parental approval of courtship",
        ],
        answerIndex: 2,
        hints: [
          "Think about the traits that ranked highest for *both* sexes across all 37 cultures, not the sex-differentiated traits.",
          "Which cooperative interpersonal qualities support long-term human pair-bonding universally?",
        ],
        explanation:
          "Across all 37 cultures, Buss (1989) found universal top ratings from both sexes for **mutual love, kindness, and intelligence**, before documenting average sex differences in youth/physical cues versus earning potential. A frequent student trap is focusing solely on wealth and youth while overlooking the stronger cross-cultural consensus on kindness and mutual love.",
      },
      {
        id: "5-context-human-relationships-m1-q20",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "attraction-biological-cognitive-social",
        strategy: "Context-dependence of oxytocin in Scheele et al. (2012)",
        question:
          "In Scheele et al.'s (2012) double-blind experiment, intranasal oxytocin increased preferred physical distance from an attractive unfamiliar woman among *partnered* men, yet had no such effect on *single* men. What does this interaction demonstrate?",
        options: [
          "Oxytocin acts as a blanket fear hormone causing all men to withdraw from social interaction.",
          "Oxytocin selectively promotes pair-bond maintenance depending on current relationship status.",
          "Single men lack functional oxytocin receptors in the brain until they legally marry a partner.",
          "Intranasal oxytocin elevates general lust equally toward all unfamiliar attractive strangers.",
        ],
        answerIndex: 1,
        hints: [
          "Compare the two groups receiving the exact same hormone: partnered men stepped back while single men did not.",
          "Does oxytocin act as a rigid universal reflex, or is its behavioural effect moderated by social bonding context?",
        ],
        explanation:
          "Because oxytocin increased social distance from an attractive stranger *only* in **partnered men**, Scheele et al. (2012) demonstrated that oxytocin interacts with social context to protect existing **monogamous pair-bonds**. Students frequently fall into the trap of assuming oxytocin acts uniformly as a 'cuddle chemical' that increases approach toward everyone or as a blanket avoidance trigger.",
      },
    ],
  },

  // =========================================================================
  // MCQ PAPER 2 (m2): Prosociality, Bystanderism & Prejudice
  // answerIndex sequence: [1, 3, 0, 2, 1, 0, 3, 2, 0, 1, 3, 2, 3, 1, 0, 2, 1, 3, 0, 2]
  // spread: 0→5, 1→5, 2→5, 3→5
  // =========================================================================
  {
    id: "5-context-human-relationships-m2",
    title: "MCQ Paper 2: Prosociality, Bystanderism & Prejudice",
    level: "SL",
    questions: [
      {
        id: "5-context-human-relationships-m2-q01",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "prosocial-bystander-altruism",
        strategy: "Hamilton's Rule rB > C",
        question:
          "A risky rescue carries a personal fitness cost of {{C = 1.4}} units. According to Hamilton's rule ({{rB > C}}), would kin selection favour performing the rescue to save **two half-siblings** who each gain {{B = 3}} fitness units?",
        options: [
          "No, because half-siblings share r = 0.125 so total indirect benefit is only 0.75 units.",
          "Yes, because each half-sibling has r = 0.25 so total indirect benefit is 1.5 > 1.4.",
          "No, because Hamilton's rule applies strictly to parents and full siblings, never half-siblings.",
          "Yes, because each half-sibling has r = 0.5 so total indirect benefit reaches 3.0 units.",
        ],
        answerIndex: 1,
        hints: [
          "Recall the exact coefficient of genetic relatedness `r` for a half-sibling (shares one parent, not two).",
          "Calculate {{2 * r * B}} and compare the product with {{C = 1.4}}.",
        ],
        explanation:
          "A half-sibling has relatedness {{r = 0.25}}. Saving two half-siblings who each gain {{B = 3}} yields total indirect fitness benefit {{2 * 0.25 * 3 = 1.5}}. Since {{1.5 > 1.4}}, Hamilton's rule ({{rB > C}}) is satisfied. Full siblings have {{r = 0.5}} and first cousins have {{r = 0.125}}.",
      },
      {
        id: "5-context-human-relationships-m2-q02",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Describe",
        guideRef: "prosocial-bystander-altruism",
        strategy: "Madsen et al. (2007) cross-cultural kin selection",
        question:
          "In Madsen et al.'s (2007) wall-sit endurance experiments in the UK and South Africa, what key pattern emerged across varying levels of relatedness?",
        options: [
          "Only British participants endured longer pain for closer relatives while Zulu participants helped everyone equally.",
          "Participants refused to hold the painful posture for anyone other than identical twins or parents.",
          "Persistence depended solely on monetary value and showed zero relationship to genetic relatedness.",
          "Endurance rose steadily (though not perfectly linearly) with genetic relatedness in both cultures, with high empathy toward close friends.",
        ],
        answerIndex: 3,
        hints: [
          "Did Madsen et al. find cross-cultural support for Hamilton's kin-selection gradient?",
          "Remember also the sociocultural nuance observed for close non-kin friends.",
        ],
        explanation:
          "Across both UK and South African (Zulu) samples, participants held the painful ski-wall position longer as biological relatedness `r` increased (`0.5 > 0.25 > 0.125`), supporting kin selection cross-culturally while also revealing strong socially mediated willingness to help close unrelated friends.",
      },
      {
        id: "5-context-human-relationships-m2-q03",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "prosocial-bystander-altruism",
        strategy: "Latané & Darley Step 2 vs Step 3",
        question:
          "In Latané & Darley's (1968) smoke-filled room study, only 10% of participants sitting with two calm confederates reported thick smoke pouring through a vent, compared with 75% when alone. Which cognitive mechanism primarily drove this drop?",
        options: [
          "Pluralistic ignorance — looking to calm peers and misinterpreting the ambiguous smoke as harmless",
          "Diffusion of responsibility — knowing it was a fire but expecting the confederates to extinguish it",
          "Kin-selection calculation — realising neither confederate shared genetic relatedness with the participant",
          "Negative-state relief — leaving the room rapidly to avoid experiencing empathic sadness",
        ],
        answerIndex: 0,
        hints: [
          "Was the smoke clearly labelled as an emergency, or was it ambiguous?",
          "Step 2 (Interpret as emergency) fails when everyone copies everyone else's calm face.",
        ],
        explanation:
          "Because the smoke was initially ambiguous (perhaps steam or air-conditioning vapour), participants checked the impassive confederates and collectively defined the event as a non-emergency — **pluralistic ignorance** (Step 2). By contrast, **diffusion of responsibility** (Step 3) dominated the intercom seizure study where the emergency was unambiguous.",
      },
      {
        id: "5-context-human-relationships-m2-q04",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Compare",
        guideRef: "prosocial-bystander-altruism",
        strategy: "Darley & Latané (1968) vs Piliavin et al. (1969)",
        question:
          "Which key empirical contrast emerged between Darley & Latané's (1968) intercom seizure study and Piliavin, Rodin & Piliavin's (1969) NYC subway field experiment?",
        options: [
          "Helping fell sharply with crowd size on the subway but stayed at 95% in the intercom cubicles.",
          "Subway riders helped drunk victims significantly more often than ill victims carrying a cane.",
          "Larger subway crowds showed no diffusion of responsibility, unlike anonymous intercom groups.",
          "Piliavin obtained full written informed consent whereas Darley & Latané conducted covert field observation.",
        ],
        answerIndex: 2,
        hints: [
          "Check the crowd-size effect in Piliavin's subway carriages (1–3 vs 7+ riders).",
          "Also check the cane (95%) vs drunk (50%) difference and ethics in both studies.",
        ],
        explanation:
          "Unlike Darley & Latané's isolated intercom groups (where helping dropped from 85% to 31%), Piliavin et al. found **no diffusion of responsibility** in larger subway carriages, with 95% of cane trials receiving help (vs 50% for drunk victims). Piliavin's field experiment had high ecological validity but did *not* obtain informed consent.",
      },
      {
        id: "5-context-human-relationships-m2-q05",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "prosocial-bystander-altruism",
        strategy: "Batson's 2×2 Elaine experiment",
        question:
          "In Batson et al.'s (1981) Elaine shock experiment, which specific experimental cell provided the strongest evidence for the Empathy–Altruism Hypothesis over purely egoistic arousal relief?",
        options: [
          "Low-empathy participants helping frequently when escaping the experiment was difficult",
          "High-empathy participants volunteering to take shocks even when escaping was completely easy",
          "Low-empathy participants leaving immediately after two trials when escaping was completely easy",
          "High-empathy participants refusing to help when they were told the shocks were painless",
        ],
        answerIndex: 1,
        hints: [
          "If helping is purely egoistic (just to stop feeling uncomfortable), what should someone do when they can simply walk out effortlessly?",
          "Look for the condition where egoism predicts leaving, yet empathy still produces helping.",
        ],
        explanation:
          "When **escape is easy**, an egoistically motivated bystander can eliminate personal distress simply by leaving. Because **high-empathy** participants still volunteered to take Elaine's shocks despite easy escape, Batson argued their motive was genuinely altruistic rather than purely arousal-reducing.",
      },
      {
        id: "5-context-human-relationships-m2-q06",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "prosocial-bystander-altruism",
        strategy: "Levine et al. (2001) cross-cultural helping",
        question:
          "Across 23 large cities worldwide, Levine et al. (2001) measured non-emergency helping (dropped pen, hurt leg, blind pedestrian). Which pair of sociocultural variables best predicted higher helping rates?",
        options: [
          "Lower national economic productivity (purchasing power per capita) and cultural norms of simpatía",
          "Higher national GDP per capita and strict individualistic cultural values across Europe",
          "Larger city population density combined with high scores on explicit empathy questionnaires",
          "Higher temperatures year-round combined with mandatory secondary-school volunteering laws",
        ],
        answerIndex: 0,
        hints: [
          "Recall which cities topped Levine's chart (Rio de Janeiro 93%, San José 91%) vs lower-scoring fast-paced hubs (New York 45%, Kuala Lumpur 40%).",
          "Surprisingly, individualism–collectivism alone was NOT the strongest predictor.",
        ],
        explanation:
          "Levine et al. (2001) found that countries with **lower economic productivity (purchasing power per capita)** and cultural traditions emphasising **simpatía** (warm, friendly social harmony, e.g. Brazil, Costa Rica) showed much higher stranger helping than wealthier, faster-paced cities.",
      },
      {
        id: "5-context-human-relationships-m2-q07",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "prosocial-bystander-altruism",
        strategy: "FA2027 Measurement: Modern CCTV replication",
        question:
          "How did Philpot et al.'s (2020) cross-national CCTV study of 219 real public conflicts revise traditional textbook conclusions about bystander apathy?",
        options: [
          "It confirmed bystanders intervened in fewer than 15% of real-world urban street conflicts.",
          "It proved diffusion of responsibility occurred identically across the UK, Netherlands, and South Africa.",
          "It showed bystanders only intervened when police officers were already standing visibly nearby.",
          "It found bystanders intervened in 90.9% of real conflicts, with collective intervention rising with crowd size.",
        ],
        answerIndex: 3,
        hints: [
          "Consider the difference between one individual's probability and the probability that *at least one* person in a real crowd steps in.",
          "Philpot et al. used real public CCTV footage rather than contrived ambiguous lab cubicles.",
        ],
        explanation:
          "Philpot et al. (2020) observed intervention in **90.9%** of real public conflicts across three countries, and showed that larger crowds actually *increased* the likelihood that at least one person intervened — demonstrating how controlled lab ambiguity can underestimate real-world prosociality (**Measurement** & **Change**).",
      },
      {
        id: "5-context-human-relationships-m2-q08",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "prejudice-stereotyping-conflict",
        strategy: "Hamilton & Gifford (1976) Illusory Correlation",
        question:
          "In Hamilton & Gifford's (1976) illusory correlation experiment, why did participants judge minority Group B more negatively than majority Group A even though both had an identical 30.8% negative-behaviour rate?",
        options: [
          "Participants had previously competed against Group B members for cash prizes in an earlier round.",
          "Group B's negative actions were written using far more violent and extreme language than Group A's.",
          "Co-occurring infrequent events (minority group + negative act) are doubly distinctive in memory.",
          "Participants suffered from stereotype threat that reduced their working memory during reading.",
        ],
        answerIndex: 2,
        hints: [
          "Remember both groups were completely fictional and had zero prior rivalry.",
          "What happens cognitively when two *statistically rare* features appear together?",
        ],
        explanation:
          "Because minority status (Group B, 13 statements vs 26) and negative behaviours (30.8% vs 69.2% positive) are both statistically infrequent, their pairing is cognitively **distinctive**, attracting disproportionate encoding and recall (**illusory correlation**).",
      },
      {
        id: "5-context-human-relationships-m2-q09",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "prejudice-stereotyping-conflict",
        strategy: "Social Identity Theory & perception of out-groups",
        question:
          "A student says, 'Everyone in my music club has totally unique tastes, whereas all the rugby players think and act the exact same way.' Which cognitive–social bias does this statement illustrate?",
        options: [
          "Out-group homogeneity effect paired with perceived in-group variability",
          "Pluralistic ignorance caused by ambiguous social cues inside school hallways",
          "Superordinate goal formation uniting rival extracurricular school clubs",
          "Reciprocal altruism favouring members who exchange favours repeatedly",
        ],
        answerIndex: 0,
        hints: [
          "Compare how the speaker describes diversity inside their own group versus uniformity inside the other group.",
          "This bias links directly to Tajfel & Turner's Social Identity Theory.",
        ],
        explanation:
          "Perceiving members of an out-group as interchangeable ('all think and act the same') while recognising rich individuality within one's own in-group is the **out-group homogeneity effect**, which reinforces stereotyping.",
      },
      {
        id: "5-context-human-relationships-m2-q10",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "prejudice-stereotyping-conflict",
        strategy: "Sherif Robbers Cave Stage 2 vs Stage 3",
        question:
          "In Sherif et al.'s (1961) Robbers Cave field experiment, why did simply inviting the Eagles and Rattlers to share meals and watch films together fail to reduce hostility?",
        options: [
          "The boys were never told the name of the rival cabin during the shared film screenings.",
          "Mere contact without interdependent superordinate goals failed to change their zero-sum rivalry.",
          "Camp counsellors accidentally awarded extra pocket knives to the Eagles during dinner.",
          "The Rattlers had already left the camp before the shared-contact stage began.",
        ],
        answerIndex: 1,
        hints: [
          "Recall what actually happened in the dining hall during Stage 3a (food fights and name-calling).",
          "What shifted the goal structure from competition to interdependence in Stage 3b?",
        ],
        explanation:
          "Unstructured **mere contact** (shared dining and movies) left group boundaries and resentment intact, actually triggering food fights. Hostility declined only when **superordinate goals** (repairing the camp water tank, pulling a stalled supply truck) made mutual cooperation indispensable.",
      },
      {
        id: "5-context-human-relationships-m2-q11",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "prejudice-stereotyping-conflict",
        strategy: "Cognitive mechanism of Stereotype Threat",
        question:
          "In Steele & Aronson's (1995) stereotype threat study, African American undergraduates underperformed relative to White peers when a difficult verbal test was framed as diagnostic of ability, but matched peers when it was framed as non-diagnostic. What cognitive mechanism best accounts for this drop?",
        options: [
          "Lack of prior academic preparation in verbal vocabulary among diagnostic-condition participants",
          "Explicit agreement with negative racial stereotypes causing participants to leave questions blank",
          "Observer bias by experimenters who graded diagnostic-condition answer sheets more harshly",
          "Anxiety and self-monitoring about confirming a negative stereotype depleting working memory",
        ],
        answerIndex: 3,
        hints: [
          "Remember Steele & Aronson statistically controlled for prior SAT scores and used objective scoring.",
          "Which limited-capacity cognitive resource is hijacked by worry and intrusive vigilance during a difficult task?",
        ],
        explanation:
          "Fear of confirming a salient negative stereotype triggers physiological anxiety and distracting self-monitoring, which consumes limited **working memory** capacity needed for complex verbal reasoning — directly integrating the **Cognitive** and **Sociocultural** approaches.",
      },
      {
        id: "5-context-human-relationships-m2-q12",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "prejudice-stereotyping-conflict",
        strategy: "Allport's 4 Optimal Contact Conditions",
        question:
          "Which set lists all four optimal conditions required by Allport's (1954) Contact Hypothesis for intergroup contact to reduce prejudice most effectively?",
        options: [
          "High anonymity, competitive tournaments, frequent social meals, and voluntary attendance",
          "Genetic similarity, shared language, identical socioeconomic income, and strict segregation",
          "Equal status, common goals, intergroup cooperation, and institutional or authority support",
          "Implicit bias testing, public shaming of prejudice, peer surveillance, and solo study tasks",
        ],
        answerIndex: 2,
        hints: [
          "Recall the mnemonic **E-C-I-S** ('Equals Cooperate In Support').",
          "Eliminate any option featuring competition, anonymity, or segregation.",
        ],
        explanation:
          "Allport's four optimal conditions are **equal status**, **common goals**, **intergroup cooperation** (non-competitive interdependence), and **institutional/authority support** — validated across 515 studies in Pettigrew & Tropp's (2006) meta-analysis.",
      },
      {
        id: "5-context-human-relationships-m2-q13",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Apply",
        guideRef: "prejudice-stereotyping-conflict",
        strategy: "Aronson's Jigsaw Classroom mechanism",
        question:
          "How does Aronson's (1978) Jigsaw Classroom specifically operationalise intergroup cooperation and equal status in a diverse school?",
        options: [
          "By rewarding the fastest individual student in each ethnic group with public bonus points",
          "By grouping students solely by shared cultural background to build in-group self-esteem first",
          "By replacing academic exams with informal lunchtime conversations supervised by principals",
          "By giving every student one unique, indispensable piece of the lesson needed for everyone's exam",
        ],
        answerIndex: 3,
        hints: [
          "Think about why the technique is named after a *jigsaw puzzle*.",
          "Can any student succeed without listening respectfully to every teammate?",
        ],
        explanation:
          "In a Jigsaw Classroom, each member of a diverse 5–6 student group holds one unique, essential segment of the material. Because everyone depends equally on every teammate's piece to succeed on the assessment, competition converts into **equal-status interdependence**.",
      },
      {
        id: "5-context-human-relationships-m2-q14",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "prejudice-stereotyping-conflict",
        strategy: "Pettigrew & Tropp (2006) meta-analysis nuance",
        question:
          "What crucial refinement did Pettigrew & Tropp's (2006) meta-analysis of 515 studies add to Allport's original Contact Hypothesis?",
        options: [
          "Intergroup contact only reduces prejudice if all four optimal conditions are strictly satisfied simultaneously.",
          "Contact still modestly reduces prejudice even when not all four optimal conditions are met.",
          "Intergroup contact increases prejudice in most workplace settings unless financial bonuses are offered.",
          "Allport's four conditions work for ethnic prejudice but fail completely for age, disability, or gender prejudice.",
        ],
        answerIndex: 1,
        hints: [
          "Did Pettigrew & Tropp treat Allport's 4 conditions as *strictly necessary* or as *facilitating* conditions?",
          "Recall the overall effect size they reported (`r = −0.21`).",
        ],
        explanation:
          "Pettigrew & Tropp (2006) found a robust overall negative correlation between contact and prejudice ({{r = -0.21}}) across many target groups. Allport's four conditions significantly *amplified* the benefit, yet contact still reduced prejudice even when not all four were met — their follow-up meta-analysis (Pettigrew & Tropp, 2008) then identified **reduced intergroup anxiety** and **increased empathy** as the main mediators.",
      },
      {
        id: "5-context-human-relationships-m2-q15",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "prejudice-stereotyping-conflict",
        strategy: "FA2027 Responsibility & Bias in Sherif (1961)",
        question:
          "Why does evaluating Sherif's (1961) Robbers Cave study through **both** Bias and Responsibility strengthen an IB Paper 1 essay?",
        options: [
          "Its white middle-class boy sample limits generalisability (Bias) and deceiving children risked distress (Responsibility).",
          "Its double-blind procedure eliminated all demand characteristics (Bias) while written boy consent ensured safety (Responsibility).",
          "Its large cross-cultural sample avoided ethnocentrism (Bias) while paying participants removed ethical concerns (Responsibility).",
          "Its fMRI brain scans suffered from low resolution (Bias) while exposing children to loud noises caused harm (Responsibility).",
        ],
        answerIndex: 0,
        hints: [
          "Check who was in Sherif's sample: 22 eleven-year-old white, middle-class, Protestant American boys.",
          "Check the ethics: did the boys know they were in a psychology experiment designed to provoke raids and hostility?",
        ],
        explanation:
          "Robbers Cave used a narrow sample of 22 white, middle-class American boys (population/cultural **Bias**) and covertly deceived children into genuine distress and physical aggression without child assent or right to withdraw (**Responsibility**), even though its field realism was high.",
      },
      {
        id: "5-context-human-relationships-m2-q16",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "prejudice-stereotyping-conflict",
        strategy: "Separating stereotype, prejudice & discrimination",
        question:
          "A landlord privately feels strong emotional hostility toward university students as tenants, yet still rents flats to them fairly because strict municipal laws prohibit unfair refusal. Which distinction does this scenario best illustrate?",
        options: [
          "Overt behavioural discrimination occurring in the complete absence of negative attitudes",
          "Pure cognitive stereotyping occurring without any affective dislike or legal constraint",
          "Affective prejudice existing privately without translating into behavioural discrimination",
          "Superordinate goal cooperation eliminating all underlying intergroup biases overnight",
        ],
        answerIndex: 2,
        hints: [
          "Map the three core terms carefully: stereotype (cognitive belief), prejudice (affective attitude), and discrimination (behavioural action).",
          "Which component is clearly present inside the landlord's feelings, and which component is restrained by law?",
        ],
        explanation:
          "**Prejudice** is an affective attitude (hostile feeling), whereas **discrimination** is unfair behavioural treatment. Here, institutional rules prevent prejudice from becoming behavioural discrimination. A common exam mistake is merging all three concepts — stereotype (cognitive), prejudice (affective), and discrimination (behavioural) — as interchangeable synonyms.",
      },
      {
        id: "5-context-human-relationships-m2-q17",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "prosocial-bystander-altruism",
        strategy: "Trivers's (1971) Reciprocal Altruism",
        question:
          "According to Trivers's (1971) theory of **reciprocal altruism**, under which set of conditions can natural selection favour costly helping toward genetically unrelated individuals?",
        options: [
          "When recipient relatedness exceeds r = 0.25 so inclusive fitness gains outweigh direct cost",
          "When partners interact repeatedly, remember past favours, and detect or exclude cheaters",
          "When single anonymous encounters occur in large cities with zero chance of future contact",
          "When bystanders feel strong empathic sadness and cannot easily leave the painful situation",
        ],
        answerIndex: 1,
        hints: [
          "For non-kin (`r = 0`), Hamilton's kin-selection term `rB` is zero — how can helping still pay off evolutionarily over time?",
          "Think about repeated interactions and preventing free-riders from exploiting helpers.",
        ],
        explanation:
          "Trivers (1971) showed that helping non-relatives evolves through **reciprocal altruism** when individuals meet repeatedly, track prior favours, and spot cheaters so mutual long-term gains exceed short-term helping costs. Students often confuse reciprocal altruism with Hamilton's kin selection (which requires genetic relatedness {{r > 0}}) or Batson's empathy–altruism model.",
      },
      {
        id: "5-context-human-relationships-m2-q18",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Apply",
        guideRef: "prosocial-bystander-altruism",
        strategy: "Active bystander training countering Latané & Darley barriers",
        question:
          "University active-bystander training instructs a person witnessing an emergency to point directly at one witness and say, 'You in the blue jacket — call emergency services now!' Why is this tactic so effective in Latané & Darley's model?",
        options: [
          "It induces physiological flooding so witnesses cannot rationally evaluate helping costs.",
          "It triggers genetic kin recognition so strangers act as though sharing r = 0.5 relatedness.",
          "It hides the severity of the emergency so witnesses remain calm and avoid social embarrassment.",
          "It removes ambiguity to break pluralistic ignorance and assigns full 1/1 personal responsibility.",
        ],
        answerIndex: 3,
        hints: [
          "Identify which two sequential cognitive gates (Steps 2 and 3) usually freeze passive crowds.",
          "What happens to ambiguity and the `1/N` share when one specific person is named directly?",
        ],
        explanation:
          "Naming the crisis explicitly removes ambiguity — defeating **pluralistic ignorance** (Step 2) — while singling out one specific individual converts a diluted {{1/N}} obligation into **{{1/1}} personal responsibility**, defeating **diffusion of responsibility** (Step 3). A common trap is assuming direct instructions work by concealing severity or creating panic.",
      },
      {
        id: "5-context-human-relationships-m2-q19",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "prejudice-stereotyping-conflict",
        strategy: "Verifying proportion parity in illusory correlation",
        question:
          "In a replication of Hamilton & Gifford (1976), majority Group M has 32 positive and 8 negative statements while minority Group N has 16 positive and 4 negative statements, yet participants rate Group N as far more negative. What does comparing their exact negative rates prove?",
        options: [
          "Both groups share an identical 20% negative rate, confirming a cognitive distinctiveness bias.",
          "Group N has double the negative rate of Group M (40% vs 20%), confirming accurate recall.",
          "Group M has double the negative rate of Group N (25% vs 12.5%), proving in-group favouritism.",
          "Group N's negative rate is 25% compared with 20% for Group M, showing realistic conflict.",
        ],
        answerIndex: 0,
        hints: [
          "Divide negative statements by *total* statements (positive + negative) for each group: {{8 / 40}} and {{4 / 20}}.",
          "If both proportions match identically, what cognitive heuristic explains participants' harsher judgement of the minority group?",
        ],
        explanation:
          "Group M's negative proportion is {{8 / (32 + 8) = 8 / 40 = 20%}}, and Group N's is {{4 / (16 + 4) = 4 / 20 = 20%}}. Because both rates are mathematically identical, rating Group N more negatively proves **illusory correlation** from rare-group + rare-act distinctiveness. A classic calculation trap is dividing negative acts by *positive* acts ({{8 / 32 = 25%}}) instead of total statements.",
      },
      {
        id: "5-context-human-relationships-m2-q20",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "prejudice-stereotyping-conflict",
        strategy: "Academic & social outcomes of Aronson's Jigsaw Classroom",
        question:
          "When Aronson (1978) introduced the Jigsaw Classroom in newly desegregated Austin, Texas schools, sceptics worried cooperative mixed teams might lower high-achieving majority students' grades. What did the evaluation actually show?",
        options: [
          "Prejudice declined modestly, but both minority and majority academic test scores dropped sharply.",
          "Majority students' scores rose while minority students' test scores and empathy remained unchanged.",
          "Stereotyping fell and minority students' scores rose without lowering majority students' performance.",
          "Academic grades stayed identical across all groups because Jigsaw changed only lunchtime seating.",
        ],
        answerIndex: 2,
        hints: [
          "Recall how Jigsaw operationalised Allport's conditions: did helping peers teach each other hurt majority learners?",
          "Look for the dual empirical benefit reported in Aronson's Austin school evaluations.",
        ],
        explanation:
          "Aronson's (1978) Jigsaw evaluations demonstrated that interdependence reduced ethnic stereotyping, increased empathy and liking across groups, and **raised minority students' academic achievement without lowering majority students' performance**. A common misconception is assuming cooperative learning trades away majority students' grades or affects only social attitudes.",
      },
    ],
  },

  // =========================================================================
  // MCQ PAPER 3 (m3): Integrated Core Concepts & HL Extensions
  // answerIndex sequence: [3, 1, 2, 0, 2, 3, 1, 0, 3, 2, 1, 0, 2, 1, 3, 0, 2, 1, 3, 0]
  // spread: 0→5, 1→5, 2→5, 3→5
  // =========================================================================
  {
    id: "5-context-human-relationships-m3",
    title: "MCQ Paper 3: Core Concepts Synthesis & HL Extensions",
    level: "HL",
    questions: [
      {
        id: "5-context-human-relationships-m3-q01",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "attraction-biological-cognitive-social",
        strategy: "FA2027 Causality: Experimental vs Correlational",
        question:
          "Why does Scheele et al.'s (2012) intranasal oxytocin experiment provide stronger evidence for **Causality** in pair-bond maintenance than Fisher et al.'s (2005) fMRI love study?",
        options: [
          "Scheele et al. studied couples across 37 nations whereas Fisher et al. tested only Swiss university students.",
          "Scheele et al. tracked couples longitudinally for ten years whereas Fisher et al. tested participants once.",
          "Scheele et al. avoided all laboratory artificiality by observing unmanipulated couples in public cafes.",
          "Scheele et al. randomly manipulated oxytocin vs placebo, whereas Fisher's fMRI data were correlational.",
        ],
        answerIndex: 3,
        hints: [
          "Compare the research methods: randomized placebo-controlled manipulation vs brain-imaging correlation.",
          "What is required to infer a cause-and-effect relationship cleanly?",
        ],
        explanation:
          "By randomly administering **intranasal oxytocin versus placebo** in a double-blind design, Scheele et al. manipulated the independent variable directly to show oxytocin causally increased partnered men's preferred distance from attractive strangers. Fisher's fMRI scans correlated neural activation with self-reported love without manipulating brain chemistry.",
      },
      {
        id: "5-context-human-relationships-m3-q02",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Evaluate",
        guideRef: "prejudice-stereotyping-conflict",
        strategy: "HL Measurement: IAT Validity & Reliability",
        question:
          "Based on IAT psychometric research (including Oswald et al.'s 2013 meta-analysis), what is the primary **Measurement** criticism of using a single Implicit Association Test (IAT) score to diagnose an individual's real-world prejudice?",
        options: [
          "Participants can easily read the reaction-time algorithm and always score identically across sessions.",
          "Individual IAT scores show modest test–retest reliability and weak correlation with discriminatory behaviour.",
          "The IAT exclusively measures conscious, explicitly endorsed racist attitudes using Likert scales.",
          "Millisecond reaction times cannot be computed accurately on standard laboratory computer monitors.",
        ],
        answerIndex: 1,
        hints: [
          "Distinguish what the IAT does well (resisting overt social desirability) from what Oswald et al. found about stability and real-world prediction.",
          "Does a single person's IAT score stay rock-solid over weeks and strongly predict their hiring or social choices?",
        ],
        explanation:
          "IAT research shows individual scores have only **modest test–retest reliability** (`r ≈ 0.4–0.5`), and Oswald et al. (2013) found **weak predictive validity** for specific discriminatory acts, and may conflate personal bias with mere cultural awareness of stereotypes.",
      },
      {
        id: "5-context-human-relationships-m3-q03",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "prosocial-bystander-altruism",
        strategy: "Quantitative bystander rate drop",
        question:
          "In Darley & Latané's (1968) intercom seizure study, 85% of participants helped when believing they were alone compared with 31% in a 6-person group. What was the **relative percentage decrease** in helping (to 1 d.p.)?",
        options: [
          "36.5% relative decrease from the lone-witness baseline",
          "54.0% relative decrease from the lone-witness baseline",
          "63.5% relative decrease from the lone-witness baseline",
          "74.2% relative decrease from the lone-witness baseline",
        ],
        answerIndex: 2,
        hints: [
          "Do NOT confuse percentage points ({{85 - 31 = 54}}) with relative percentage decrease!",
          "Divide the drop (54) by the original baseline (85), then multiply by 100.",
        ],
        explanation:
          "The absolute drop is {{85 - 31 = 54}} percentage points. Dividing by the lone baseline gives {{(54 / 85) * 100 = 63.529...%}}, or **63.5%** relative decrease. Choosing 54.0% confuses percentage-point difference with relative percentage change.",
      },
      {
        id: "5-context-human-relationships-m3-q04",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Analyse",
        guideRef: "attraction-biological-cognitive-social",
        strategy: "HL Technology Extension: Online Dating & Rusbult",
        question:
          "How do swipe-based dating applications most directly interact with **Rusbult's Investment Model** and **Walster's attraction findings**?",
        options: [
          "They foreground appearance screening and inflate perceived Quality of Alternatives, potentially lowering commitment.",
          "They eliminate visual appearance cues entirely so users match solely through MHC genetic scent compatibility.",
          "They enforce strict geographic functional proximity identical to Festinger's single-corridor MIT dormitories.",
          "They automatically raise intrinsic relationship investments before partners ever exchange a single message.",
        ],
        answerIndex: 0,
        hints: [
          "Think about swiping through hundreds of photo profiles: which cue dominates first, and what happens to perceived Alternatives (A)?",
          "In Rusbult's formula {{C = S - A + I}}, how does raising A affect commitment C?",
        ],
        explanation:
          "Photo-first interfaces intensify appearance-based initial screening (echoing Walster, 1966), while endless scrollable pools inflate perceived **Quality of Alternatives (A)**, which under Rusbult's model ({{C = S - A + I}}) can erode relationship **commitment**.",
      },
      {
        id: "5-context-human-relationships-m3-q05",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Evaluate",
        guideRef: "prejudice-stereotyping-conflict",
        strategy: "HL Paper 3 Stats: Publication Bias in Stereotype Threat",
        question:
          "When Flore & Wicherts (2015) meta-analysed stereotype threat in schoolgirls' mathematics performance, they detected funnel-plot asymmetry favouring small studies with large effects. What methodological issue does this reveal?",
        options: [
          "Participant demand characteristics forced every girl in large schools to exaggerate test anxiety.",
          "Random allocation failed exclusively in European studies published after 2005.",
          "Publication bias likely inflated the estimated average stereotype-threat effect size.",
          "Working memory measurements were statistically impossible to administer to adolescents.",
        ],
        answerIndex: 2,
        hints: [
          "What does an asymmetrical funnel plot (missing small null studies) indicate in meta-analytic statistics?",
          "Connect this directly to the FA2027 Core Concept of **Bias** and HL Paper 3 data evaluation.",
        ],
        explanation:
          "Funnel-plot asymmetry — where small studies with statistically significant results are published while small null replications remain in the 'file drawer' — signals **publication bias**, meaning real-world stereotype threat effects may be smaller and more context-dependent than early lab studies suggested.",
      },
      {
        id: "5-context-human-relationships-m3-q06",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "prosocial-bystander-altruism",
        strategy: "Cialdini vs Batson debate",
        question:
          "How did Cialdini et al.'s (1987) **negative-state relief model** challenge Batson's Empathy–Altruism Hypothesis?",
        options: [
          "It argued humans can only help genetic kin who satisfy Hamilton's inequality rB > C.",
          "It claimed empathy decreases helping whenever witnesses are observed by a larger crowd.",
          "It proposed bystanders help solely to win public financial rewards from experimenters.",
          "It proposed high-empathy helpers still act egoistically to relieve their own vicarious sadness.",
        ],
        answerIndex: 3,
        hints: [
          "Does Cialdini deny that high-empathy people help, or reinterpret *why* they help?",
          "Look for the subtle internal egoistic motive ('feeling sad because Elaine is suffering').",
        ],
        explanation:
          "Cialdini argued that empathy induces personal **sadness**, so helping Elaine even under easy escape may still serve an **egoistic** goal — lifting one's own negative mood (or seeking empathic joy) — showing why internal motives are notoriously hard to separate causally (**Causality** & **Measurement**).",
      },
      {
        id: "5-context-human-relationships-m3-q07",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Apply",
        guideRef: "prosocial-bystander-altruism",
        strategy: "HL Technology Extension: Digital Bystanderism",
        question:
          "A teenager sees cruel comments piling up under a classmate's public post viewed by 800 followers and scrolls past without reporting it. Which pair of mechanisms best explains this digital bystanderism?",
        options: [
          "Kin selection (r = 0.5) and heightened face-to-face physiological arousal",
          "Extreme diffusion of responsibility (1/800) and reduced perceived cost of not helping online",
          "Positive illusions and constructive relationship-enhancing attributions toward strangers",
          "Allport's equal-status cooperation and strong institutional moderation norms",
        ],
        answerIndex: 1,
        hints: [
          "Combine Latané & Darley's `1/N` share with Piliavin's Arousal–Cost–Reward calculus in an anonymous digital feed.",
          "When 800 people see a post and nobody knows whether you scrolled past, what happens to guilt and responsibility?",
        ],
        explanation:
          "Large visible view counts amplify **diffusion of responsibility** (`1/800`), while screen distance and anonymity blunt physiological arousal and lower Piliavin's **cost of not helping** (guilt/public blame), making passive scrolling far more likely than in face-to-face emergencies.",
      },
      {
        id: "5-context-human-relationships-m3-q08",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "maintenance-communication-breakdown",
        strategy: "HL Motivation Extension: Self-Determination Theory in Relationships",
        question:
          "From the perspective of Deci & Ryan's **Self-Determination Theory** (HL Motivation), why does autonomously motivated accommodation predict higher long-term relationship well-being than obligation-driven compliance?",
        options: [
          "Autonomous responsiveness satisfies core psychological needs for relatedness and autonomy rather than breeding resentment.",
          "Obligation-driven compliance always violates Gottman's 5:1 positivity ratio during the very first conversation.",
          "Autonomously motivated partners never experience conflict, physiological flooding, or differing values.",
          "Self-Determination Theory shows extrinsic monetary investments are the sole predictor of couple longevity.",
        ],
        answerIndex: 0,
        hints: [
          "Recall SDT's three basic psychological needs: autonomy, competence, and relatedness.",
          "Contrast freely chosen care with controlled/guilt-driven compliance.",
        ],
        explanation:
          "In Self-Determination Theory, supporting a partner out of autonomous care satisfies both **autonomy** and **relatedness**, fostering authentic trust and satisfaction, whereas controlled compliance driven by guilt or external pressure erodes intrinsic motivation and fosters resentment.",
      },
      {
        id: "5-context-human-relationships-m3-q09",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "prejudice-stereotyping-conflict",
        strategy: "Integrating SIT and RCT in Robbers Cave",
        question:
          "In Sherif's Robbers Cave study, the Eagles began calling the Rattlers derogatory names *as soon as they heard another group existed on the campgrounds*, before the competitive tournament even started. Which theory best explains this early hostility?",
        options: [
          "Realistic Conflict Theory, because scarce water resources had already run out in Stage 1",
          "Piliavin's Arousal–Cost–Reward Model, because the boys felt guilty about arriving first",
          "Hamilton's Kin Selection Rule, because the Eagles were biologically related brothers",
          "Social Identity Theory, because bare social categorisation alone can trigger in-group favouritism",
        ],
        answerIndex: 3,
        hints: [
          "If zero-sum competition had NOT yet begun, can Realistic Conflict Theory explain the initial insults?",
          "Which theory (Tajfel & Turner) predicts bias from mere division into 'us' vs 'them'?",
        ],
        explanation:
          "Because hostility sparked *before* zero-sum resource competition began, **Social Identity Theory** (Tajfel & Turner) complements Realistic Conflict Theory: mere social categorisation into 'Eagles' vs 'Rattlers' activated **positive distinctiveness**, which Stage 2 competition then dramatically escalated.",
      },
      {
        id: "5-context-human-relationships-m3-q10",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Analyse",
        guideRef: "prejudice-stereotyping-conflict",
        strategy: "HL Technology Extension: Echo Chambers & Polarization",
        question:
          "Why can algorithmic social-media feeds *intensify* intergroup prejudice even when users occasionally encounter posts from political or cultural out-groups?",
        options: [
          "Online platforms enforce Allport's equal-status institutional support too strictly for honest debate.",
          "Algorithmic exposure removes all group labels, causing users to treat every stranger as an in-group friend.",
          "Engagement algorithms amplify extreme out-group posts, fuelling illusory correlation and out-group homogeneity.",
          "Reading short text posts activates oxytocin release that increases conformity to rival viewpoints.",
        ],
        answerIndex: 2,
        hints: [
          "Which kinds of out-group posts go viral — moderate everyday views or outrage-inducing extremes?",
          "Connect viral extreme out-group posts to **illusory correlation**, **out-group homogeneity**, and missing **Allport conditions**.",
        ],
        explanation:
          "Engagement-maximising algorithms disproportionately surface sensational, extreme out-group content without equal-status cooperation or common goals (violating Allport's conditions). Paired rare/extreme cues reinforce **illusory correlation** and **out-group homogeneity**, deepening polarisation.",
      },
      {
        id: "5-context-human-relationships-m3-q11",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "prosocial-bystander-altruism",
        strategy: "FA2027 Core Concept: Responsibility in Field Experiments",
        question:
          "Which ethical **Responsibility** tension is sharpest in Piliavin, Rodin & Piliavin's (1969) NYC subway bystander experiment?",
        options: [
          "Participants were physically harmed by real electric shocks administered during the subway ride.",
          "High ecological validity was achieved only by covertly deceiving commuters without consent or debriefing.",
          "Subway commuters were paid disproportionately large bribes that coerced them into helping.",
          "Confidential medical records of commuters who ignored the drunk confederate were published online.",
        ],
        answerIndex: 1,
        hints: [
          "Did commuters know the collapsing passenger was an actor, or were they debriefed as they exited the train?",
          "Weigh ecological validity (Measurement) against ethical protection (Responsibility).",
        ],
        explanation:
          "To preserve naturalistic realism, Piliavin et al. staged realistic collapses on public trains with **no informed consent**, potential **psychological distress or guilt** for non-helpers, and **no debriefing** — a classic FA2027 tension between ecological validity (**Measurement**) and ethical **Responsibility**.",
      },
      {
        id: "5-context-human-relationships-m3-q12",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Evaluate",
        guideRef: "attraction-biological-cognitive-social",
        strategy: "HL Culture Extension: Emic vs Etic Measurement",
        question:
          "A researcher administers Hatfield & Sprecher's (1986) US-developed 'Passionate Love Scale' unchanged to couples in rural Kenya and urban Tokyo to rank which society 'loves more deeply'. Which methodological flaw best critiques this study?",
        options: [
          "Imposed etic measurement bias assuming a Western romantic construct captures local cultural meanings of love",
          "Excessive emic immersion preventing the researcher from collecting any numerical questionnaire responses",
          "Longitudinal attrition bias caused by tracking the same couples over more than twenty years",
          "Biological reductionism caused by measuring salivary cortisol instead of self-reported love",
        ],
        answerIndex: 0,
        hints: [
          "Distinguish **emic** (culture-specific insider) from **imposed etic** (exporting one culture's instrument as a universal yardstick).",
          "In many cultures, marital devotion centres on filial duty, harmony, and interdependence rather than Western passionate individualism.",
        ],
        explanation:
          "Exporting a US-constructed romantic-love scale directly across cultures as a universal yardstick commits **imposed etic measurement bias** (HL Culture & **Measurement**), overlooking culturally specific (**emic**) definitions of love grounded in interdependence, duty, and family harmony.",
      },
      {
        id: "5-context-human-relationships-m3-q13",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Apply",
        guideRef: "maintenance-communication-breakdown",
        strategy: "Rusbult's EVLN accommodation typology",
        question:
          "When her partner snaps unfairly after work, Leila takes a breath and calmly asks, 'It sounds like today was rough — can we talk once we've both had dinner?' How would Rusbult et al. (1991) classify this response?",
        options: [
          "Exit (active, destructive) — threatening to leave the relationship during conflict",
          "Neglect (passive, destructive) — ignoring the partner and letting the problem fester",
          "Voice (active, constructive) — accommodating by addressing the issue calmly to repair",
          "Stonewalling (passive, defensive) — withdrawing completely due to physiological flooding",
        ],
        answerIndex: 2,
        hints: [
          "Is Leila's response *active* or *passive*? Is it *constructive* or *destructive* for the relationship?",
          "Match active + constructive to Rusbult's EVLN framework (Exit, Voice, Loyalty, Neglect).",
        ],
        explanation:
          "In Rusbult's EVLN accommodation typology, inhibiting retaliatory anger to calmly invite constructive problem-solving is **Voice** (active and constructive) — a hallmark of committed, well-maintained relationships.",
      },
      {
        id: "5-context-human-relationships-m3-q14",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "prosocial-bystander-altruism",
        strategy: "Multi-kin Hamilton's Rule threshold",
        question:
          "An evolutionary model assumes rescuing a group of relatives imposes a personal fitness cost of {{C = 2.0}} units, and each rescued relative gains {{B = 3.0}} units. Which group of relatives is the **only** combination where Hamilton's rule ({{r_1 B_1 + r_2 B_2 + ... > C}}) is satisfied?",
        options: [
          "One full sibling (r = 0.5) and one first cousin (r = 0.125)",
          "One full sibling (r = 0.5) and one half-sibling (r = 0.25)",
          "Two half-siblings (r = 0.25 each) and one first cousin (r = 0.125)",
          "Five first cousins (r = 0.125 each) with no closer kin present",
        ],
        answerIndex: 1,
        hints: [
          "Because every relative gains {{B = 3.0}}, find the sum of relatedness values `Σr` first, then multiply by 3.0.",
          "Check which combination gives {{3.0 * (sum of r) > 2.0}}, i.e., sum of `r` strictly greater than {{2/3 ≈ 0.667}}.",
        ],
        explanation:
          "Check each sum of relatedness multiplied by {{B = 3.0}}: full sibling + half-sibling gives {{(0.5 + 0.25) * 3.0 = 2.25 > 2.0}} (satisfied!). Full sibling + first cousin gives {{0.625 * 3.0 = 1.875 < 2.0}}; two half-siblings + one cousin gives {{0.625 * 3.0 = 1.875 < 2.0}}; five cousins give {{0.625 * 3.0 = 1.875 < 2.0}}.",
      },
      {
        id: "5-context-human-relationships-m3-q15",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Justify",
        guideRef: "prejudice-stereotyping-conflict",
        strategy: "FA2027 Core Concept: Perspective (Biopsychosocial Integration)",
        question:
          "Which argument best exemplifies the FA2027 Core Concept of **Perspective** when explaining why intergroup conflict arises and how it can be reduced?",
        options: [
          "Intergroup conflict is caused strictly by genetic kin preferences, so social contact interventions cannot alter hostility.",
          "Only laboratory cognitive experiments yield valid knowledge about stereotyping, making field experiments unnecessary.",
          "Human Relationships is an isolated optional sub-field that requires no reference to biological or cognitive mechanisms.",
          "Integrating cognitive heuristics, social identity/resource rivalry, and contact conditions yields a fuller account than any single lens.",
        ],
        answerIndex: 3,
        hints: [
          "What does the FA2027 Core Concept of **Perspective** emphasize across Biological, Cognitive, and Sociocultural approaches?",
          "Avoid reductionist claims that dismiss whole approaches or mislabel Compulsory Context 3 as an option.",
        ],
        explanation:
          "**Perspective** requires triangulating multiple psychological approaches: cognitive shortcuts (illusory correlation, stereotype threat working-memory load), social-identity motivation (Tajfel & Turner), and structural competition/interdependence (Sherif, Allport, Aronson) together explain both why prejudice emerges and how real-world change occurs.",
      },
      {
        id: "5-context-human-relationships-m3-q16",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "attraction-biological-cognitive-social",
        strategy: "FA2027 Curriculum Structure: Compulsory Context 3",
        question:
          "How is **Human Relationships** positioned and assessed within the IB Diploma Psychology First Assessment May 2027 syllabus?",
        options: [
          "As Compulsory Context 3 studied by all SL and HL students, integrating core approaches via 6 Core Concepts.",
          "As an optional Paper 2 topic chosen exclusively by HL candidates after completing the core approaches.",
          "As an isolated sociocultural unit assessed solely through memorising standalone pre-2000 classic studies.",
          "As an optional laboratory replication module replacing the Internal Assessment research proposal.",
        ],
        answerIndex: 0,
        hints: [
          "Recall how the FA2027 curriculum replaced legacy Paper 2 Options with four compulsory contexts.",
          "Which three approaches and six core concepts frame every context in the new syllabus?",
        ],
        explanation:
          "Under IB Psychology **First Assessment May 2027**, Human Relationships is **Compulsory Context 3** for every SL and HL student, triangulating Biological, Cognitive, and Sociocultural approaches through the **6 Core Concepts** (Bias, Causality, Change, Measurement, Perspective, Responsibility). A frequent exam mistake is treating it as a legacy optional Paper 2 topic.",
      },
      {
        id: "5-context-human-relationships-m3-q17",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "prejudice-stereotyping-conflict",
        strategy: "HL Measurement: IAT D-Score Formula",
        question:
          "Using the IAT latency formula {{D = (M_(incomp) - M_(comp)) / SD_(pooled)}}, a participant averages {{860}} ms on stereotype-incompatible sorting blocks and {{740}} ms on stereotype-compatible blocks, with {{SD_(pooled) = 200}} ms. What is the D-score and what does it indicate?",
        options: [
          "D = −0.60, indicating faster sorting on stereotype-incompatible blocks than compatible blocks",
          "D = +120, indicating a raw reaction-time difference without dividing by pooled variability",
          "D = +0.60, indicating slower sorting on stereotype-incompatible pairings than compatible ones",
          "D = +0.30, indicating zero measurable latency gap between compatible and incompatible blocks",
        ],
        answerIndex: 2,
        hints: [
          "Subtract the compatible mean ({{740}} ms) from the incompatible mean ({{860}} ms), then divide by {{SD_(pooled) = 200}} ms.",
          "Think about the sign: a positive numerator means incompatible trials took *longer* (slower reaction time).",
        ],
        explanation:
          "Substituting into the formula gives {{D = (860 - 740) / 200 = 120 / 200 = +0.60}}. A positive D-score indicates the participant responded more slowly when pairing counter-stereotypical categories. Common student traps include reversing the subtraction to get {{−0.60}} or forgetting to standardise by {{SD_(pooled)}} (giving +120).",
      },
      {
        id: "5-context-human-relationships-m3-q18",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Compare",
        guideRef: "prosocial-bystander-altruism",
        strategy: "Comparing all three smoke-room conditions (75% vs 38% vs 10%)",
        question:
          "In Latané & Darley's (1968) smoke-filled room study, someone reported the smoke in **38%** of groups of three naive participants, compared with **75%** alone and only **10%** sitting with two passive confederates. Why did the naive-stranger condition sit between the other two?",
        options: [
          "Naive strangers were instructed secretly by researchers to cough loudly and leave after one minute.",
          "Naive strangers still damped down alarm via mutual calm, yet occasional visible worry sometimes broke pluralistic ignorance.",
          "Naive strangers experienced zero pluralistic ignorance but faced severe diffusion of responsibility.",
          "Naive strangers were genetically related university peers who satisfied Hamilton's kin-selection threshold.",
        ],
        answerIndex: 1,
        hints: [
          "Compare two genuine strangers reacting naturally with two trained actors forced to stay completely expressionless.",
          "Why would trained impassive confederates produce an even stronger Step 2 barrier than naive peers?",
        ],
        explanation:
          "Two naive strangers still hesitated by glancing at each other's restraint (**pluralistic ignorance** dropped reporting from 75% to 38%), yet because they were not trained actors, one person's genuine alarm could occasionally break the stalemate — unlike with impassive confederates (10%). A common trap is confusing Step 2 ambiguity in the smoke room with Step 3 diffusion in the intercom study.",
      },
      {
        id: "5-context-human-relationships-m3-q19",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Evaluate",
        guideRef: "prejudice-stereotyping-conflict",
        strategy: "HL Measurement & Responsibility: Structural Debiasing vs IAT",
        question:
          "In light of Oswald et al.'s (2013) meta-analysis of Implicit Association Test (IAT) limitations, why do psychologists increasingly recommend **blind orchestral auditions** and **anonymised CV screening** over standalone implicit-bias testing?",
        options: [
          "Blind screening procedures dramatically raise individual IAT test–retest reliability above r = 0.90.",
          "Anonymised CVs eliminate explicit social desirability bias by forcing applicants to complete latency tests.",
          "Behind-the-screen auditions prove that conscious stereotyping never influences real-world hiring choices.",
          "Structural redesign removes group cues at the decision point rather than relying on weakly predictive IAT scores.",
        ],
        answerIndex: 3,
        hints: [
          "Recall Oswald et al.'s key verdict on single IAT scores and brief implicit-bias awareness sessions.",
          "Contrast trying to 'fix' noisy individual reaction times with changing the measurement procedure itself.",
        ],
        explanation:
          "Because single IAT scores show modest reliability and weak prediction of individual discrimination (Oswald et al., 2013), institutions achieve stronger **Change** and ethical **Responsibility** by redesigning measurement structures — such as blind auditions and anonymised CVs — to block demographic cues directly at the decision point. A common trap is assuming blind procedures somehow fix IAT reliability.",
      },
      {
        id: "5-context-human-relationships-m3-q20",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Analyse",
        guideRef: "maintenance-communication-breakdown",
        strategy: "HL Technology Extension: Social Media & Duck's Dissolution Phases",
        question:
          "From an HL Technology perspective, how do social-media platforms most distinctly reshape **Duck's Social and Grave-Dressing phases** following a romantic breakup?",
        options: [
          "Public digital archives, unfollowing signals, and wide online audiences complicate private boundary negotiation and face-saving closure.",
          "Digital messaging eliminates the intrapsychic phase completely so partners never ruminate privately before breaking up.",
          "Social-media algorithms enforce collectivistic elder mediation before either partner can confront the other directly.",
          "Archiving relationship photos removes all intrinsic and extrinsic relationship investments instantly under Rusbult's model.",
        ],
        answerIndex: 0,
        hints: [
          "Think about what happens when 'unfollowing', relationship-status changes, and old shared photos remain visible to hundreds of mutual followers.",
          "Connect public digital visibility to Duck's Social (going public) and Grave-Dressing (crafting a face-saving narrative) phases.",
        ],
        explanation:
          "Social media broadcasts breakup cues (unfollowing, deleted photos, public comments) rapidly across overlapping audiences and preserves persistent reminders, complicating how ex-partners manage **Social** network restructuring and craft a dignified **Grave-Dressing** narrative. A common misconception is claiming digital platforms erase private intrapsychic rumination or instantly wipe out emotional investments.",
      },
    ],
  },

  // =========================================================================
  // MCQ PAPER 4 (m4): Attraction, Pair-Bonding & Dissolution Scenarios
  // answerIndex sequence: [1, 3, 0, 2, 1, 0, 3, 2, 0, 3, 1, 2, 3, 0, 1, 2, 3, 1, 0, 2]
  // spread: 0→5, 1→5, 2→5, 3→5
  // =========================================================================
  {
    id: "5-context-human-relationships-m4",
    title: "MCQ Paper 4: Attraction, Pair-Bonding & Dissolution Scenarios",
    level: "SL",
    questions: [
      {
        id: "5-context-human-relationships-m4-q01",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "attraction-biological-cognitive-social",
        strategy: "Fisher et al. (2005) fMRI brain regions for romantic attraction",
        question:
          "In Fisher et al.'s (2005) fMRI investigation of early romantic attraction, which neural pathway showed pronounced activation when intensely infatuated participants viewed photographs of their beloved?",
        options: [
          "Testosterone-sensitive motor pathways in the cerebellum linked to general physical lust",
          "Dopamine-rich reward circuits in the ventral tegmental area and caudate nucleus",
          "Oxytocin-regulated reflex arcs in the spinal cord governing long-term marital calm",
          "Language-production areas in Broca's area responsible for verbal wedding vows",
        ],
        answerIndex: 1,
        hints: [
          "Recall Fisher's second system (*romantic attraction*): which neurotransmitter drives intense reward-seeking focus?",
          "Match that neurotransmitter to its midbrain reward hub scanned via fMRI.",
        ],
        explanation:
          "Fisher et al. (2005) found heightened activation in **dopamine-rich reward pathways — specifically the ventral tegmental area (VTA) and caudate nucleus** — during intense early romantic attraction. A common student trap is mixing up Fisher's three systems by assigning testosterone/oestrogen (lust) or oxytocin/vasopressin (long-term attachment) to early infatuation.",
      },
      {
        id: "5-context-human-relationships-m4-q02",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "attraction-biological-cognitive-social",
        strategy: "Evolutionary rationale for MHC-dissimilar preference",
        question:
          "From an evolutionary perspective, why did naturally cycling women in Wedekind et al.'s (1995) study prefer the scent of men carrying **dissimilar** Major Histocompatibility Complex (MHC) alleles?",
        options: [
          "MHC-dissimilar partners share nearly identical cultural values and child-rearing norms.",
          "MHC-dissimilar pairings guarantee that offspring inherit double copies of identical immune proteins.",
          "MHC-dissimilar body odour signals higher financial earning prospects and social dominance.",
          "MHC-dissimilar pairings increase offspring immune-system diversity and help prevent inbreeding.",
        ],
        answerIndex: 3,
        hints: [
          "What biological system do MHC genes code for, and why is genetic variety advantageous against evolving pathogens?",
          "Think about both immune resilience in children and avoiding closely related mates.",
        ],
        explanation:
          "MHC genes encode immune-system proteins; mating with an **MHC-dissimilar** partner yields offspring with broader pathogen-recognition versatility while reducing inbreeding risk. Students sometimes fall into the trap of assuming genetic *similarity* strengthens immunity, when immune defense actually benefits from allele diversity.",
      },
      {
        id: "5-context-human-relationships-m4-q03",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "attraction-biological-cognitive-social",
        strategy: "Byrne (1971) cognitive mechanism of similarity–attraction",
        question:
          "Two first-year university students bond quickly after discovering they share strong convictions about environmental ethics, humour, and study habits. According to Byrne (1971), which cognitive process primarily drives this growing attraction?",
        options: [
          "Consensual validation and cognitive consistency that reward shared beliefs and minimise dissonance",
          "Unconscious detection of complementary immune-system proteins through classroom airflow",
          "Passive mere exposure operating completely independently of shared values or conversation",
          "Fear of social rejection forcing both students to settle for lower physical attractiveness",
        ],
        answerIndex: 0,
        hints: [
          "Focus on why agreeing with someone about deeply held beliefs feels mentally rewarding.",
          "Connect attitude similarity to Byrne's concept of consensual validation and cognitive dissonance reduction.",
        ],
        explanation:
          "Byrne's (1971) **similarity–attraction** framework explains that shared attitudes deliver **consensual validation** (confirming our worldview is sensible) and preserve **cognitive consistency** by avoiding uncomfortable cognitive dissonance. A frequent trap is confusing explicit value-based similarity with Zajonc's mere exposure effect, which relies on repeated neutral familiarity rather than attitude agreement.",
      },
      {
        id: "5-context-human-relationships-m4-q04",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "attraction-biological-cognitive-social",
        strategy: "Quantifying Festinger's functional proximity pattern",
        question:
          "In a university residence survey modelled on Festinger, Schachter & Back (1950), **36%** of students named a next-door neighbour as a close friend versus **9%** naming someone four doors away. How does this result mirror Festinger's original Westgate West pattern?",
        options: [
          "Next-door friendships were 27 times as likely, showing distance matters only across different buildings.",
          "Next-door friendships were 3 times as likely (36% vs 9%), falling well below Festinger's original ratio.",
          "Next-door friendships were 4 times as likely (36% vs 9%), matching Festinger's ~41% vs 10% proximity ratio.",
          "Next-door friendships were only 0.25 times as likely, contradicting the mere exposure hypothesis.",
        ],
        answerIndex: 2,
        hints: [
          "Divide 36% by 9% to find the multiplicative factor, then compare with Festinger's 41% vs 10% result.",
          "Avoid subtracting percentages and calling percentage points a 'times as likely' multiplier.",
        ],
        explanation:
          "Dividing {{36 / 9 = 4}} shows next-door friendships were **4 times as likely**, closely replicating Festinger, Schachter & Back's (1950) Westgate West ratio ({{41%}} next-door vs {{10%}} four doors away). A common numerical trap is taking the percentage-point difference ({{36 - 9 = 27}}) and mistakenly calling it '27 times as likely'.",
      },
      {
        id: "5-context-human-relationships-m4-q05",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Apply",
        guideRef: "attraction-biological-cognitive-social",
        strategy: "Zajonc's (1968) mere exposure mechanism",
        question:
          "Why can brief, repeated silent encounters beside a shared residential mailbox foster warmth between neighbours even before they have a single lengthy conversation?",
        options: [
          "Shared mailboxes automatically filter residents so only genetically dissimilar people live nearby.",
          "Repeated neutral exposure increases familiarity and eases uncertainty via Zajonc's mere exposure effect.",
          "Seeing a stranger repeatedly triggers intense dopamine infatuation within the caudate nucleus.",
          "Brief encounters create high extrinsic investments that prevent residents from avoiding each other.",
        ],
        answerIndex: 1,
        hints: [
          "Recall Zajonc's (1968) principle linking repeated neutral familiarity to positive affect.",
          "Does liking from casual encounters require deep conversation or shared investments?",
        ],
        explanation:
          "Zajonc's (1968) **mere exposure effect** shows that repeated, non-threatening exposure increases psychological familiarity and fluency, cultivating warmth without requiring deep disclosure or attitude matching. A common trap is assuming interpersonal liking can only start after formal conversation or shared financial investments.",
      },
      {
        id: "5-context-human-relationships-m4-q06",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Compare",
        guideRef: "attraction-biological-cognitive-social",
        strategy: "Gupta & Singh (1982) arranged vs autonomous love trajectories",
        question:
          "In Gupta & Singh's (1982) study of 50 couples in Jaipur using Rubin's Loving and Liking Scales, how did reported love scores compare between autonomous love-marriage couples and arranged-marriage couples across marital duration?",
        options: [
          "Love-marriage scores began higher in Year 1 and declined, while arranged-marriage scores rose and surpassed them after Year 5.",
          "Arranged-marriage scores started higher in Year 1 and remained permanently above love-marriage scores across all cohorts.",
          "Love-marriage scores stayed higher at Year 1, Year 5, and Year 10+, while arranged-marriage scores steadily fell.",
          "Both arranged and autonomous couples scored identically in Year 1 before declining together after Year 5.",
        ],
        answerIndex: 0,
        hints: [
          "Visualise the two crossing lines across Year 1, Year 5, and Year 10+ in Gupta & Singh's Jaipur data.",
          "Which group started higher on passionate love initially, and which group scored higher in longer-married cohorts?",
        ],
        explanation:
          "Gupta & Singh (1982) reported that **love-marriage couples started higher in Year 1 and gradually declined**, whereas **arranged-marriage couples began lower and increased over 5–10+ years, surpassing autonomous couples after Year 5**. A common student trap is assuming arranged marriages scored higher from Year 1 or that love marriages stayed higher indefinitely.",
      },
      {
        id: "5-context-human-relationships-m4-q07",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "attraction-biological-cognitive-social",
        strategy: "Survivorship bias in cross-sectional marriage studies",
        question:
          "Why does **survivorship bias** complicate interpreting the high love scores recorded among 10-year arranged-marriage couples in Gupta & Singh's (1982) cross-sectional design?",
        options: [
          "Researchers randomly forced newlyweds to switch partners halfway through the ten-year follow-up.",
          "Older couples forgot how to read Rubin's Likert items because the scales were printed in English.",
          "Participants who took oral contraceptives dropped out exclusively from the Year 1 love-marriage group.",
          "Unhappy couples from earlier cohorts may have separated or refused participation, leaving mostly satisfied survivors.",
        ],
        answerIndex: 3,
        hints: [
          "Remember Gupta & Singh sampled couples who were *still married and willing to participate* after 10+ years.",
          "What happens to average love scores if deeply dissatisfied couples from that cohort are missing from the sample?",
        ],
        explanation:
          "In a cross-sectional snapshot, **survivorship bias** occurs when unhappily married couples from older cohorts have already separated, estranged, or declined to volunteer, inflating mean scores among the remaining long-term couples. Students often confuse survivorship bias with longitudinal attrition or random assignment errors, even though Gupta & Singh never tracked the same couples longitudinally.",
      },
      {
        id: "5-context-human-relationships-m4-q08",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "attraction-biological-cognitive-social",
        strategy: "FA2027 Bias & Measurement in Wedekind (1995) & Fisher (2005)",
        question:
          "Which methodological limitation applies jointly to Wedekind et al.'s (1995) sweaty T-shirt study and Fisher et al.'s (2005) fMRI love study?",
        options: [
          "Both used covert public street observation without debriefing commuters who walked past.",
          "Both relied exclusively on cross-sectional Indian marriage cohorts without biological measures.",
          "Both used small Western university (WEIRD) samples and artificial laboratory stimuli or tasks.",
          "Both randomly assigned real romantic couples to break up in order to measure hormone withdrawal.",
        ],
        answerIndex: 2,
        hints: [
          "Check the participant demographics (Swiss / US university students) and testing environments (odour boxes / MRI scanner).",
          "Connect both studies to the FA2027 Core Concepts of **Bias** and **Measurement**.",
        ],
        explanation:
          "Wedekind (49 female, 44 male Swiss students smelling boxed T-shirts) and Fisher (small US university sample inside an MRI scanner) both rely on small **WEIRD** samples and **artificial lab tasks**, limiting population generalisability (**Bias**) and ecological validity (**Measurement**). Neither study used covert street observation or forced breakups.",
      },
      {
        id: "5-context-human-relationships-m4-q09",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Apply",
        guideRef: "attraction-biological-cognitive-social",
        strategy: "Broadening the Matching Hypothesis (Murstein, 1972; Feingold, 1988)",
        question:
          "Real-world relationship surveys find that long-term partners correlate not only in facial attractiveness but also in combined social desirability (warmth, humour, status). How does this refine Walster et al.'s (1966) computer-dance finding?",
        options: [
          "Real courtship balances composite social and physical desirability against rejection risk, extending beyond single-evening looks.",
          "Walster's dance study proved physical attractiveness has zero influence on either initial or long-term attraction.",
          "Matching occurs exclusively for biological MHC genes and disappears once partners evaluate personality warmth.",
          "Social desirability matching happens only when dating websites block users from viewing profile photos.",
        ],
        answerIndex: 0,
        hints: [
          "Contrast a one-night pre-assigned university dance with real-life courtship where rejection hurts and multiple traits matter.",
          "Recall how Murstein (1972) and Feingold (1988) extended Walster's matching hypothesis.",
        ],
        explanation:
          "While Walster et al. (1966) showed physical attractiveness dominated zero-rejection first impressions, later real-world studies (Murstein, 1972; Feingold, 1988) showed couples match across **composite social and physical desirability** as people weigh ideal preferences against likely reciprocation. A common trap is claiming Walster disproved physical attractiveness altogether.",
      },
      {
        id: "5-context-human-relationships-m4-q10",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "attraction-biological-cognitive-social",
        strategy: "FA2027 Perspective: Why single-approach attraction accounts fail",
        question:
          "Why do purely biological explanations (such as MHC odour cues or dopamine reward surges) fail to explain partner selection completely in modern cities and universities?",
        options: [
          "Human reward neurotransmitters like dopamine stop operating once people move into urban apartments.",
          "Biological hormones only affect animal courtship and have never been replicated in human experiments.",
          "Cultural marriage scripts automatically override all human sensory perception and emotional attachment.",
          "Biological predispositions interact continuously with cognitive heuristics and sociocultural opportunity structures.",
        ],
        answerIndex: 3,
        hints: [
          "Apply the FA2027 Core Concept of **Perspective** — avoid claiming biology is either 100% deterministic or 0% relevant.",
          "Think about how proximity, perfumes, dating apps, and perceived attitude similarity filter whom biological cues ever encounter.",
        ],
        explanation:
          "Through the Core Concept of **Perspective**, biological predispositions (MHC diversity, dopamine/oxytocin) operate within **cognitive filters** (perceived similarity, matching) and **sociocultural environments** (functional proximity, cultural scripts, dating apps). Students often slip into all-or-nothing reductionism by claiming biology either determines everything or explains nothing at all.",
      },
      {
        id: "5-context-human-relationships-m4-q11",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "maintenance-communication-breakdown",
        strategy: "Intrinsic vs Extrinsic investments in Rusbult's model",
        question:
          "Nadia hesitates to end a strained six-year partnership because she does not want to lose years of deep emotional disclosure, private shared memories, and personal effort poured into the bond. How does Rusbult (1980) classify these resources?",
        options: [
          "Extrinsic investments consisting of external shared property, joint mortgages, and mutual acquaintances",
          "Intrinsic investments consisting of personal time, emotional self-disclosure, and shared history",
          "Quality of alternatives representing desirable romantic partners available outside the relationship",
          "Distress-maintaining attributions blaming external events for positive relationship milestones",
        ],
        answerIndex: 1,
        hints: [
          "Rusbult split Investment Size (`I`) into *intrinsic* (put directly into the relationship itself) and *extrinsic* (connected outside assets).",
          "Are emotional disclosure and personal effort external tangible assets, or internal resources tied directly to the bond?",
        ],
        explanation:
          "Time, emotional disclosure, and personal effort poured directly into a relationship are **intrinsic investments** in Rusbult's (1980) model, whereas tangible or external tied resources (shared home, children, mutual friends) are **extrinsic investments**. A common trap is calling *all* relationship investments extrinsic.",
      },
      {
        id: "5-context-human-relationships-m4-q12",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "maintenance-communication-breakdown",
        strategy: "Duck's psychological thresholds between phases",
        question:
          "After months of privately tallying her partner's faults, Elena reaches the mental threshold 'I would be justified in withdrawing' and schedules a serious face-to-face conversation to confront her partner. Which transition in Duck's (1982) model has just occurred?",
        options: [
          "Moving from the Dyadic phase into the Social phase by announcing the breakup to relatives",
          "Moving from the Social phase into the Grave-Dressing phase by crafting a public narrative",
          "Moving from the Intrapsychic phase into the Dyadic phase to confront or renegotiate directly",
          "Moving from the Grave-Dressing phase into the Resurrection phase of independent personal growth",
        ],
        answerIndex: 2,
        hints: [
          "Match the exact threshold *'I would be justified in withdrawing'* to Duck's I-D-S-G progression.",
          "She has moved from private internal brooding to direct two-person confrontation.",
        ],
        explanation:
          "Crossing the threshold **'I would be justified in withdrawing'** moves a dissatisfied partner out of private rumination (**Intrapsychic phase**) into direct confrontation and negotiation with the partner (**Dyadic phase**). Students frequently confuse this threshold with the earlier entry threshold into the Intrapsychic phase ('I can't stand this anymore') or the later Dyadic-to-Social threshold ('I mean it').",
      },
      {
        id: "5-context-human-relationships-m4-q13",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Apply",
        guideRef: "maintenance-communication-breakdown",
        strategy: "Gottman's therapeutic antidotes to the Four Horsemen",
        question:
          "In Gottman-informed couples therapy, a spouse who usually shouts 'You are completely irresponsible with money!' learns to say, 'I felt worried when the rent was paid late; could we set up an automatic transfer together?' Which Horseman is this 'gentle start-up' designed to replace?",
        options: [
          "Stonewalling, because gentle start-ups lower heart rate during silent withdrawal",
          "Defensiveness, because gentle start-ups force the partner to accept total moral blame",
          "Contempt, because gentle start-ups replace eye-rolling with positive facial mimicry",
          "Criticism, because gentle start-ups replace a global character attack with a specific need",
        ],
        answerIndex: 3,
        hints: [
          "Look at the original statement ('completely irresponsible') versus the replacement (specific event + feeling + constructive request).",
          "Match each of Gottman's four antidotes: gentle start-up, culture of appreciation, taking responsibility, physiological self-soothing.",
        ],
        explanation:
          "A **gentle start-up** (using 'I' feelings plus a specific behaviour and constructive request) is Gottman's clinical antidote to **criticism**, replacing global attacks on character. A common trap is confusing gentle start-up with the antidote to **stonewalling** (a 20-minute self-soothing break) or **contempt** (building a culture of appreciation).",
      },
      {
        id: "5-context-human-relationships-m4-q14",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Apply",
        guideRef: "maintenance-communication-breakdown",
        strategy: "Physiological flooding & stonewalling intervention",
        question:
          "Midway through an argument, Tariq's heart rate climbs rapidly above 105 bpm; he crosses his arms, looks away, and stops speaking. Based on Gottman's physiological findings, what is the most evidence-based immediate step?",
        options: [
          "Pause the conflict for a structured 20-minute physiological self-soothing break before resuming calmly.",
          "Insist Tariq answer immediately without pausing so stonewalling is confronted head-on.",
          "Switch to sarcastic humour to restore positive interactions back toward a 5 : 1 conflict ratio.",
          "Move directly into Duck's Social phase by asking extended family to judge who is right.",
        ],
        answerIndex: 0,
        hints: [
          "Recall *why* stonewalling happens biologically in Gottman & Levenson's Love Lab monitoring: acute autonomic arousal ('flooding').",
          "When physiological arousal is flooded, can calm problem-solving happen before the nervous system settles?",
        ],
        explanation:
          "Gottman & Levenson found that **stonewalling** is closely tied to autonomic **physiological flooding** (elevated heart rate and skin conductance), which impairs listening and empathy. Taking a **20-minute self-soothing break** allows arousal to subside before constructive repair resumes. Pushing relentlessly through flooding escalates withdrawal, and sarcasm exemplifies **contempt** rather than positive humour.",
      },
      {
        id: "5-context-human-relationships-m4-q15",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "maintenance-communication-breakdown",
        strategy: "Identifying Gottman's dissolving-couple 0.8 : 1 ratio",
        question:
          "In a Love Lab SPAFF video transcript, coders tally **4 warm, validating gestures** alongside **5 sarcastic or hostile exchanges**. Express this couple's positivity-to-negativity unit ratio and interpret it against Gottman & Levenson's dissolution benchmark.",
        options: [
          "1.25 : 1, placing the couple comfortably inside the stable maintenance zone",
          "0.8 : 1, matching the average ratio observed among couples heading toward dissolution",
          "0.8 : 1, indicating stability because positive interactions still nearly equal negatives",
          "4.5 : 1, sitting just barely beneath Gottman's 5 : 1 stability threshold",
        ],
        answerIndex: 1,
        hints: [
          "Divide positive interactions by negative interactions: {{4 / 5}}.",
          "Recall the two empirical Love Lab benchmarks: {{>= 5 : 1}} (stable) versus {{0.8 : 1}} (dissolving).",
        ],
        explanation:
          "Dividing positive by negative gives {{4 / 5 = 0.8 : 1}}, which matches the exact average ratio Gottman & Levenson observed in **dissolving couples** — far below the {{5 : 1}} stability benchmark. Common student traps are flipping the ratio to {{5 / 4 = 1.25 : 1}} or mistakenly thinking nearly equal positives and negatives ({{1 : 1}}) indicate a healthy relationship.",
      },
      {
        id: "5-context-human-relationships-m4-q16",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "maintenance-communication-breakdown",
        strategy: "Quality of Alternatives includes thriving singlehood",
        question:
          "After earning a major promotion and building a strong circle of supportive friends, Mei ends an emotionally draining marriage even though she has no interest in dating anyone else. How does Rusbult's Investment Model explain this decision?",
        options: [
          "Rusbult's model cannot explain her breakup because leaving requires meeting a more attractive romantic rival.",
          "Her promotion automatically erased all intrinsic memories and years already invested in the marriage.",
          "Financial independence and rewarding singlehood raised her Quality of Alternatives (A), lowering commitment.",
          "Increased income automatically boosted Satisfaction (S) so she no longer required partner accommodation.",
        ],
        answerIndex: 2,
        hints: [
          "Look carefully at the definition of Quality of Alternatives (`A`) in Rusbult's model: does it cover *only* another romantic partner?",
          "In {{C = S - A + I}}, what happens to commitment `C` when being happily single becomes far more viable?",
        ],
        explanation:
          "In Rusbult's Investment Model, **Quality of Alternatives (A)** encompasses *both* other potential partners *and* the attractiveness of **being independently single**. Financial security and social support raised Mei's {{A}}, lowering commitment ({{C = S - A + I}}). A frequent misconception is restricting Alternatives strictly to a romantic rival.",
      },
      {
        id: "5-context-human-relationships-m4-q17",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "maintenance-communication-breakdown",
        strategy: "Evaluating Le & Agnew's (2003) meta-analytic variance explained",
        question:
          "Le & Agnew's (2003) meta-analysis of 52 studies (11,582 participants) found that Satisfaction, Alternatives, and Investment together accounted for roughly **61%** of variance in relationship commitment. What balanced methodological conclusion follows?",
        options: [
          "The model explains zero meaningful variance because any psychological theory below 95% is invalid.",
          "The model proves commitment is 100% determined by economic costs with no emotional influences.",
          "Because 52 studies were combined, experimental causality between investments and staying is completely proven.",
          "The model shows strong cross-study predictive power, yet ~39% of commitment variance reflects additional factors.",
        ],
        answerIndex: 3,
        hints: [
          "In behavioural science, explaining 61% of variance across 11,582 people is remarkably strong — yet what about the remaining 39%?",
          "Avoid both extremes: dismissing strong meta-analytic support OR claiming correlational meta-analyses prove 100% causal determinism.",
        ],
        explanation:
          "Explaining ~61% of commitment variance across 52 studies demonstrates robust empirical support for Rusbult's three predictors, while leaving ~39% attributable to moral norms, cultural expectations, family pressures, or measurement error. A common trap is assuming a large meta-analysis of mostly correlational surveys establishes strict experimental causality.",
      },
      {
        id: "5-context-human-relationships-m4-q18",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "maintenance-communication-breakdown",
        strategy: "Duck's (2007) updated Resurrection phase & non-linear looping",
        question:
          "How did Rollie & Duck's (2006) revision refine the original four-phase model of relationship dissolution to better reflect real-world **Change**?",
        options: [
          "It removed the Grave-Dressing phase entirely and claimed breakups end as soon as couples tell friends.",
          "It allowed couples to loop backward toward repair at earlier phases and added a fifth Resurrection phase of growth.",
          "It argued every breakup progresses strictly in one direction without ever pausing or reconciling.",
          "It replaced psychological thresholds with fixed hormone levels measured through daily salivary cortisol.",
        ],
        answerIndex: 1,
        hints: [
          "Remember two key refinements highlighted in Duck's updated model: what happens *after* Grave-Dressing, and is progression strictly one-way?",
          "Recall the name of Duck's 5th phase describing personal recovery and preparing for future relationships.",
        ],
        explanation:
          "Duck's later revision recognised that dissolution is **non-linear** — couples can cycle backward from Dyadic or Social tensions toward repair — and added a fifth **Resurrection phase** capturing personal growth and readiness for future bonds. Treating Duck's phases as a rigid, irreversible one-way staircase is a classic exam trap.",
      },
      {
        id: "5-context-human-relationships-m4-q19",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "maintenance-communication-breakdown",
        strategy: "Rusbult's EVLN typology: Neglect vs Loyalty vs Exit",
        question:
          "After feeling hurt by a partner's thoughtless comment, Jordan says nothing about the issue, gradually stops initiating affectionate contact, and spends evenings scrolling alone while letting the bond erode. How does Rusbult et al.'s (1991) EVLN framework classify Jordan's behaviour?",
        options: [
          "Neglect (passive, destructive) — silently allowing relationship quality to deteriorate",
          "Loyalty (passive, constructive) — patiently waiting and hoping the partner will improve",
          "Voice (active, constructive) — calmly discussing the hurt feelings to repair trust",
          "Exit (active, destructive) — explicitly threatening to end the partnership immediately",
        ],
        answerIndex: 0,
        hints: [
          "Check the two dimensions of Rusbult's EVLN matrix: is Jordan acting *passively* or *actively*? Is the outcome *constructive* or *destructive*?",
          "Distinguish silent hopeful patience from silent cold withdrawal that lets resentment corrode the bond.",
        ],
        explanation:
          "Silently pulling away and letting a relationship decay without addressing the conflict defines **Neglect** (passive and destructive) in Rusbult's EVLN typology. A frequent trap is confusing Neglect with **Loyalty** (passive yet *constructive* — forgivingly waiting with optimism while preserving warmth) or **Exit** (actively ending or threatening to leave).",
      },
      {
        id: "5-context-human-relationships-m4-q20",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "maintenance-communication-breakdown",
        strategy: "FA2027 Causality critique of Gottman's longitudinal predictions",
        question:
          "Even though Gottman & Levenson's (1992, 2000) Love Lab observations accurately predicted divorce years in advance, why can observational coding alone NOT prove that the Four Horsemen *initiated* relationship breakdown?",
        options: [
          "Structured SPAFF coding has zero inter-rater reliability when multiple trained coders score the same clip.",
          "Gottman never conducted longitudinal follow-up interviews to verify which couples eventually divorced.",
          "Observational correlations cannot rule out prior third variables or reverse causality driving early hostility.",
          "Heart-rate sensors physically caused couples to adopt sarcastic speech patterns during the 15-minute task.",
        ],
        answerIndex: 2,
        hints: [
          "Separate high *predictive accuracy* from strict experimental *causality*.",
          "Could hidden earlier betrayal, financial crisis, or falling commitment have caused *both* contempt in the lab and eventual divorce?",
        ],
        explanation:
          "High longitudinal prediction does not equal experimental proof of origin (**Causality**): observational data cannot exclude **third variables** (such as chronic financial stress or prior infidelity) or **bidirectional effects** where declining love sparks contempt before contempt accelerates breakup. Students commonly confuse strong longitudinal correlation with proven single-direction causation.",
      },
    ],
  },

  // =========================================================================
  // MCQ PAPER 5 (m5): Helping, Bystander Dynamics & Intergroup Conflict
  // answerIndex sequence: [2, 0, 3, 1, 2, 3, 0, 1, 3, 2, 0, 1, 0, 3, 2, 1, 0, 2, 3, 1]
  // spread: 0→5, 1→5, 2→5, 3→5
  // =========================================================================
  {
    id: "5-context-human-relationships-m5",
    title: "MCQ Paper 5: Helping, Bystander Dynamics & Intergroup Conflict",
    level: "SL",
    questions: [
      {
        id: "5-context-human-relationships-m5-q01",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "prosocial-bystander-altruism",
        strategy: "Prosocial behaviour vs pure altruism",
        question:
          "A high-school student tutors younger peers for free every Saturday mainly because the service hours will boost their university scholarship application. How should a psychologist classify this behaviour?",
        options: [
          "Pure altruism, because any voluntary effort that helps another person counts as altruistic.",
          "Kin selection, because tutoring schoolmates automatically raises shared genetic relatedness.",
          "Prosocial behaviour, because it voluntarily benefits others, but not altruism due to external reward.",
          "Negative-state relief, because the student acts solely to escape acute panic during an emergency.",
        ],
        answerIndex: 2,
        hints: [
          "Compare the broader umbrella term (*voluntary action benefiting another*) with the narrower motivational term (*no expectation of external reward*).",
          "Does seeking a scholarship boost meet the strict definition of altruism?",
        ],
        explanation:
          "**Prosocial behaviour** covers any voluntary action intended to benefit another person, whereas **altruism** is the narrower subset driven by concern for another's welfare *without expectation of external reward*. Because the student seeks a scholarship advantage, the act is prosocial rather than purely altruistic — a distinction students frequently blur on short-answer questions.",
      },
      {
        id: "5-context-human-relationships-m5-q02",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "prosocial-bystander-altruism",
        strategy: "Hamilton's rule for monozygotic (identical) twins",
        question:
          "An identical (monozygotic) twin considers a risky rescue carrying a personal fitness cost of {{C = 3.5}} units that provides their co-twin with a reproductive benefit of {{B = 4.0}} units. What does Hamilton's rule ({{rB > C}}) predict?",
        options: [
          "Kin selection favours the rescue because r = 1.0, giving indirect gain rB = 4.0 > 3.5.",
          "Kin selection opposes the rescue because twins share r = 0.5, giving indirect gain rB = 2.0 < 3.5.",
          "Kin selection opposes the rescue because identical twins share r = 0.25, giving rB = 1.0 < 3.5.",
          "Kin selection cannot apply because Hamilton's rule requires personal cost C to be smaller than 1.0.",
        ],
        answerIndex: 0,
        hints: [
          "What exact coefficient of genetic relatedness `r` do monozygotic (identical) twins share?",
          "Multiply {{r = 1.0}} by {{B = 4.0}} and compare against {{C = 3.5}}.",
        ],
        explanation:
          "Monozygotic (identical) twins share {{r = 1.0}} of their genes by descent, so {{rB = 1.0 * 4.0 = 4.0}}, which exceeds {{C = 3.5}} and satisfies Hamilton's rule. A frequent exam trap is assigning {{r = 0.5}} (the value for regular full siblings or dizygotic twins) to identical twins, which wrongly gives {{2.0 < 3.5}}.",
      },
      {
        id: "5-context-human-relationships-m5-q03",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "prosocial-bystander-altruism",
        strategy: "Latané & Darley Step 1 bottleneck (Noticing)",
        question:
          "Wearing noise-cancelling headphones and staring at a live bus tracker while sprinting for a connection, a commuter walks straight past an injured cyclist lying on the kerb without perceiving them. Which gate in Latané & Darley's (1970) 5-step model failed?",
        options: [
          "Step 2 (Interpret as emergency), because the commuter copied calm passengers nearby",
          "Step 3 (Assume responsibility), because the commuter divided obligation across the crowd",
          "Step 4 (Know how to help), because the commuter lacked medical first-aid certification",
          "Step 1 (Notice the event), because time pressure and distraction prevented sensory awareness",
        ],
        answerIndex: 3,
        hints: [
          "Read carefully: did the commuter *see* the cyclist and misinterpret the injury, or never perceive the event at all?",
          "Check the very first step of N-I-R-K-A (*Notice, Interpret, Responsibility, Know how, Act*).",
        ],
        explanation:
          "Because rush and sensory distraction prevented the commuter from even perceiving the fallen cyclist, intervention failed at **Step 1 (Notice the event)**. A classic exam trap is automatically blaming **pluralistic ignorance** (Step 2) or **diffusion of responsibility** (Step 3) whenever a bystander fails to help, even when Step 1 was never passed.",
      },
      {
        id: "5-context-human-relationships-m5-q04",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Apply",
        guideRef: "prosocial-bystander-altruism",
        strategy: "Latané & Darley Step 4 bottleneck (Competence)",
        question:
          "A café customer immediately recognises that a nearby diner is choking and feels personally responsible to intervene, yet freezes because they have never learned first-aid thrusts and fear worsening the injury. Which barrier in Latané & Darley's (1970) model explains this hesitation?",
        options: [
          "Pluralistic ignorance at Step 2 caused by ambiguous cues from calm bystanders",
          "Low perceived competence at Step 4 (failing to know how to implement effective help)",
          "Diffusion of responsibility at Step 3 caused by an anonymous intercom cubicle",
          "Failure to notice the emergency at Step 1 due to hurry and headphone distraction",
        ],
        answerIndex: 1,
        hints: [
          "The witness noticed the crisis (Step 1), knew it was an emergency (Step 2), and accepted personal responsibility (Step 3).",
          "Which remaining cognitive gate involves knowing the appropriate skill or form of assistance?",
        ],
        explanation:
          "Passing Steps 1–3 yet freezing due to lacking first-aid knowledge illustrates **Step 4 (Know how to help / competence)**. Students often overlook Steps 1, 4, and 5 of Latané & Darley's cascade because textbooks focus heavily on pluralistic ignorance (Step 2) and diffusion of responsibility (Step 3).",
      },
      {
        id: "5-context-human-relationships-m5-q05",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "prosocial-bystander-altruism",
        strategy: "Quantifying diffusion of responsibility via R = 1 / N",
        question:
          "Under the equal-share diffusion of responsibility model ({{R = 1 / N}}), by how many **percentage points** does each individual bystander's theoretical share of responsibility fall when witness group size rises from {{N = 2}} to {{N = 10}}?",
        options: [
          "A drop of 8 percentage points, reflecting the addition of eight extra bystanders",
          "A drop of 20 percentage points, cutting individual responsibility strictly in half",
          "A drop of 40 percentage points, falling from a 50% share down to a 10% share",
          "A drop of 80 percentage points, falling from a 90% share down to a 10% share",
        ],
        answerIndex: 2,
        hints: [
          "Convert {{1/2}} and {{1/10}} into percentages first.",
          "Subtract the smaller percentage share from the larger percentage share.",
        ],
        explanation:
          "With {{N = 2}}, each witness holds {{1/2 = 50%}} of the responsibility; with {{N = 10}}, each holds {{1/10 = 10%}}. The decline is {{50 - 10 = 40}} percentage points. Common traps include simply subtracting group sizes ({{10 - 2 = 8}}) or confusing the 40 percentage-point drop with the 80% *relative* decrease ({{40 / 50 = 80%}}).",
      },
      {
        id: "5-context-human-relationships-m5-q06",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "prosocial-bystander-altruism",
        strategy: "Batson's 2×2 Elaine matrix — Low-Empathy / Difficult-Escape cell",
        question:
          "In Batson et al.'s (1981) Elaine shock experiment, **low-empathy** participants still volunteered to help at high rates when **escaping was difficult** (required to watch eight more shock trials). Why did Batson view this behaviour as egoistic rather than altruistic?",
        options: [
          "Low-empathy participants were offered cash bonuses only when escape was blocked.",
          "Low-empathy participants felt stronger genuine compassion for Elaine than high-empathy peers.",
          "Difficult escape prevented participants from noticing that Elaine was experiencing electrical shocks.",
          "When leaving was blocked, helping was the easiest way to stop their own unpleasant arousal.",
        ],
        answerIndex: 3,
        hints: [
          "Compare low-empathy helping under *easy escape* (they left!) versus *difficult escape* (they helped).",
          "What internal selfish discomfort could they avoid only by ending the shocks once walking out was impossible?",
        ],
        explanation:
          "When **escape was easy**, low-empathy participants walked away; when **escape was difficult**, taking Elaine's shocks was the fastest way to terminate their own unpleasant vicarious distress — classic **egoistic arousal reduction**. Only **high-empathy** participants kept helping when escape was effortless. A common trap is assuming low-empathy participants refused to help across *both* escape conditions.",
      },
      {
        id: "5-context-human-relationships-m5-q07",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "prosocial-bystander-altruism",
        strategy: "Biological–sociocultural interaction in Madsen et al. (2007)",
        question:
          "Beyond confirming that wall-sit pain endurance rose steadily with genetic relatedness {{r}} in both the UK and South Africa, which finding in Madsen et al. (2007) cautioned against strict genetic determinism?",
        options: [
          "Female participants also endured high pain to benefit close genetically unrelated friends.",
          "South African (Zulu) participants showed zero preference for siblings over distant cousins.",
          "British participants refused to hold the wall-sit posture for parents unless paid cash directly.",
          "Genetic relatedness predicted endurance only when participants believed no one was watching.",
        ],
        answerIndex: 0,
        hints: [
          "Look for the notable non-kin finding in Madsen et al. that highlighted emotional closeness alongside genetic relatedness.",
          "Recall how biological kin selection interacted with sociocultural friendship bonds in the study.",
        ],
        explanation:
          "Although Madsen et al. (2007) replicated the kin-selection gradient ({{r = 0.5 > 0.25 > 0.125}}) in both UK and Zulu samples, **women also showed strong willingness to endure pain for close unrelated friends**, illustrating how sociocultural emotional closeness interacts with evolutionary predispositions. A common trap is assuming Zulu participants failed to show the kin gradient.",
      },
      {
        id: "5-context-human-relationships-m5-q08",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Apply",
        guideRef: "prosocial-bystander-altruism",
        strategy: "Piliavin's Arousal–Cost–Reward decision matrix",
        question:
          "On a quiet pavement, an unhurried pedestrian sees an elderly shopper drop a bag of fruit right beside them. According to Piliavin, Rodin & Piliavin's (1969) **Arousal–Cost–Reward Model**, which cost–benefit balance predicts immediate direct helping?",
        options: [
          "High cost of helping (physical danger) combined with low psychological cost of not helping",
          "Low cost of helping (minimal effort/risk) combined with high psychological cost of not helping",
          "Zero physiological arousal combined with high diffusion of responsibility across onlookers",
          "High disgust toward the victim combined with effortless anonymous escape from the street",
        ],
        answerIndex: 1,
        hints: [
          "Weigh the two sides of Piliavin's calculus: (1) cost of helping (effort, time, danger) vs (2) cost of NOT helping (guilt, public blame).",
          "Picking up fruit for an elderly shopper takes seconds (low helping cost) whereas walking past feels deeply callous (high cost of not helping).",
        ],
        explanation:
          "Under Piliavin's **Arousal–Cost–Reward Model**, direct intervention is most likely when empathic arousal is paired with a **low cost of helping** (safe, quick effort) and a **high cost of not helping** (guilt, shame, self-blame). A common trap is assuming high arousal automatically produces direct help even when helping costs (e.g. physical danger or disgust) are extreme.",
      },
      {
        id: "5-context-human-relationships-m5-q09",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "prosocial-bystander-altruism",
        strategy: "Nuance in Levine et al. (2001): beyond individualism–collectivism",
        question:
          "Why did Levine et al.'s (2001) 23-city stranger-helping study challenge the simple stereotype that collectivistic societies always show higher helping toward strangers than individualistic societies?",
        options: [
          "Individualistic Western European cities topped the helping table at 93%, outperforming Latin America.",
          "Helping rates were statistically identical across all 23 cities once street noise was controlled.",
          "Levine et al. tested only wealthy North American suburbs and excluded Asian or South American nations.",
          "Norms of simpatía and slower economic pace predicted helping far better than individualism–collectivism labels.",
        ],
        answerIndex: 3,
        hints: [
          "Recall the top and bottom cities in Levine's table: Rio de Janeiro (93%) versus Kuala Lumpur (40%).",
          "Which two cultural and economic predictors outperformed broad individualism–collectivism dimensions?",
        ],
        explanation:
          "Levine et al. (2001) found enormous variation (93% in Rio de Janeiro to 40% in Kuala Lumpur) best explained by cultural traditions of **simpatía** (warm social harmony) and **slower economic pace / lower GDP productivity**, rather than simple individualism–collectivism categories. Students often mistakenly equate collectivism with universal stranger helping.",
      },
      {
        id: "5-context-human-relationships-m5-q10",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "prosocial-bystander-altruism",
        strategy: "Reconciling Philpot et al. (2020) with Latané & Darley",
        question:
          "How can Philpot et al.'s (2020) CCTV finding that larger crowds *increased* the probability of bystander intervention coexist logically with Latané & Darley's individual diffusion of responsibility?",
        options: [
          "Philpot et al. proved that every single witness in a 20-person crowd intervened simultaneously.",
          "CCTV cameras physically warned commuters they would be fined unless they broke up street fights.",
          "Even if each individual's likelihood dips slightly, more witnesses raise the odds that at least one acts.",
          "Diffusion of responsibility operates exclusively in South Africa and never occurs in European cities.",
        ],
        answerIndex: 2,
        hints: [
          "Distinguish an *individual* bystander's probability from the *collective* probability that *at least one* person steps forward.",
          "If 15 witnesses each have a 25% chance of acting, is the chance that *someone* helps higher or lower than with 1 witness?",
        ],
        explanation:
          "Philpot et al. (2020) measured whether **at least one** bystander intervened (occurring in **90.9%** of 219 real public conflicts across the UK, Netherlands, and South Africa). Even if individual helping probability dips marginally, adding more witnesses raises the **collective probability** that someone steps in — whereas lab studies measured a single subject's rate under ambiguous, isolated conditions. A common trap is assuming 90.9% means every witness intervened.",
      },
      {
        id: "5-context-human-relationships-m5-q11",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "prejudice-stereotyping-conflict",
        strategy: "Social Identity Theory: Positive Distinctiveness",
        question:
          "In minimal-group experiments inspired by Tajfel & Turner (1979), why do participants favour anonymous members of an arbitrarily assigned in-group over out-group members even when they earn no personal money?",
        options: [
          "To achieve positive distinctiveness — boosting social self-esteem by elevating the in-group above the out-group",
          "To resolve zero-sum competition over scarce physical prizes such as camp trophies and pocket knives",
          "To counter stereotype threat that would otherwise deplete working memory during point allocation",
          "To satisfy Allport's institutional authority support condition during cooperative school exercises",
        ],
        answerIndex: 0,
        hints: [
          "Notice there is NO material scarcity or competition for personal gain in minimal groups.",
          "Which motivational term in Social Identity Theory links in-group favouritism to self-esteem?",
        ],
        explanation:
          "Under **Social Identity Theory** (Tajfel & Turner, 1979), social categorisation into 'us' versus 'them' motivates **positive distinctiveness** — enhancing social self-esteem by favouring the in-group relative to the out-group, even with arbitrary groups and zero material reward. A common trap is confusing minimal-group favouritism with Sherif's **Realistic Conflict Theory**, which requires scarce-resource competition.",
      },
      {
        id: "5-context-human-relationships-m5-q12",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "prejudice-stereotyping-conflict",
        strategy: "Robbers Cave Stage 2 experimental manipulation",
        question:
          "In Sherif et al.'s (1954/1961) Robbers Cave summer-camp experiment, what specific manipulation defined **Stage 2** to test Realistic Conflict Theory?",
        options: [
          "Separating the 22 boys into two cabins unaware of each other so internal norms could form",
          "Staging zero-sum tournaments for a single trophy and pocket knives where only one cabin could win",
          "Inviting both cabins to share dining-hall meals and watch evening movies together passively",
          "Sabotaging the camp water tank and stalling the supply truck so both cabins had to pull together",
        ],
        answerIndex: 1,
        hints: [
          "Sequence Sherif's three stages carefully: Stage 1 (in-group bonding) → Stage 2 (conflict) → Stage 3a/3b (resolution).",
          "What concrete competition triggered cabin raids, name-calling, and flag burning?",
        ],
        explanation:
          "**Stage 2** introduced **zero-sum competition** (baseball, tug-of-war, treasure hunts) for scarce prizes — a single trophy and pocket knives — testing Realistic Conflict Theory directly (**Causality**). Students frequently mix up the stages by confusing Stage 2 with Stage 1 (in-group formation), Stage 3a (failed mere contact), or Stage 3b (superordinate goals).",
      },
      {
        id: "5-context-human-relationships-m5-q13",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Apply",
        guideRef: "prejudice-stereotyping-conflict",
        strategy: "Operationalising genuine superordinate goals",
        question:
          "Two rival youth football clubs from neighbouring districts show frequent sideline hostility. Which initiative genuinely qualifies as a **superordinate goal** in Sherif's (1961) framework?",
        options: [
          "Both clubs pooling volunteers and tools to rebuild a flood-damaged shared pitch neither club can fix alone.",
          "Hosting a friendly weekend knock-out tournament with gold medals awarded to the winning district.",
          "Inviting both teams to sit in the same stadium bleachers to watch a professional football match.",
          "Requiring coaches from both districts to deliver separate lectures about fair sportsmanship.",
        ],
        answerIndex: 0,
        hints: [
          "A true superordinate goal must be valued by *both* groups AND impossible for either group to accomplish without the other.",
          "Eliminate competitive tournaments and passive shared viewing (mere contact).",
        ],
        explanation:
          "Rebuilding a flood-damaged pitch that both clubs desperately need and **neither can repair alone** creates genuine mutual interdependence — the hallmark of a **superordinate goal** (paralleling Sherif's clogged water tank and stalled truck). Watching a match together is passive **mere contact** (which failed in Stage 3a), and a knock-out tournament restores zero-sum rivalry.",
      },
      {
        id: "5-context-human-relationships-m5-q14",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Apply",
        guideRef: "prejudice-stereotyping-conflict",
        strategy: "Diagnosing missing Allport Contact Hypothesis condition",
        question:
          "A hospital director launches a mandatory cross-group task force pairing senior surgeons (mostly Group A) with entry-level porters (mostly Group B) to improve clinic flow, yet mutual stereotyping persists. Which of Allport's (1954) four optimal conditions is most clearly violated?",
        options: [
          "Institutional or authority support, because the hospital director ignored the initiative",
          "Common goals, because improving clinic flow benefits only one occupational group",
          "Intergroup cooperation, because members never attend the same weekly meetings",
          "Equal status within the interaction, because workplace hierarchy reinforces group disparity",
        ],
        answerIndex: 3,
        hints: [
          "Check each of Allport's E-C-I-S conditions against the vignette: the director launched it (authority support) around a shared target (common goal).",
          "What glaring imbalance remains between senior surgeons and entry-level porters inside the room?",
        ],
        explanation:
          "Pairing high-prestige senior surgeons from one demographic with low-prestige entry-level porters from another violates Allport's **equal status** condition — contact under sharp status asymmetry often confirms rather than disconfirms group stereotypes. A common student trap is blaming missing authority support even though the hospital director explicitly backed the committee.",
      },
      {
        id: "5-context-human-relationships-m5-q15",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "prejudice-stereotyping-conflict",
        strategy: "Experimental control in Steele & Aronson (1995)",
        question:
          "Why did re-framing the exact same difficult verbal GRE items as a *non-diagnostic problem-solving task* eliminate the performance gap between equally qualified African American and White Stanford students in Steele & Aronson (1995)?",
        options: [
          "Participants in the non-diagnostic group were secretly given easier vocabulary questions and extra time.",
          "Removing the diagnostic label erased participants' awareness of their own racial identity permanently.",
          "Removing fear of confirming a negative ability stereotype freed working-memory capacity for reasoning.",
          "Non-diagnostic framing eliminated publication bias across subsequent classroom meta-analyses.",
        ],
        answerIndex: 2,
        hints: [
          "Remember both conditions solved the *identical* difficult verbal GRE items after controlling for prior SAT scores.",
          "What cognitive burden disappeared once the test was no longer framed as measuring intellectual ability?",
        ],
        explanation:
          "Because the test items were identical and prior SAT scores were controlled, framing the task as **non-diagnostic** lifted the threat of confirming a negative racial stereotype, freeing limited **working memory** from intrusive anxiety and self-monitoring. A frequent misconception is thinking the non-diagnostic group received simpler items or extra testing time.",
      },
      {
        id: "5-context-human-relationships-m5-q16",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "prejudice-stereotyping-conflict",
        strategy: "Rationale for developing the IAT (Greenwald et al., 1998)",
        question:
          "What key limitation of explicit attitude questionnaires prompted Greenwald et al. (1998) to develop the millisecond reaction-time **Implicit Association Test (IAT)**?",
        options: [
          "Explicit questionnaires cannot be administered to groups larger than 50 university students.",
          "Explicit self-reports suffer from social desirability bias as people conceal prejudiced attitudes.",
          "Explicit Likert scales measure unconscious associations too rapidly to compute average scores.",
          "Explicit questionnaires produce funnel-plot asymmetry whenever tested outside North America.",
        ],
        answerIndex: 1,
        hints: [
          "Think about what happens when you directly ask someone on a survey, 'Do you dislike minority Group X?'",
          "Name the specific self-report distortion that implicit latency measures aimed to bypass.",
        ],
        explanation:
          "Greenwald et al. (1998) created the IAT because explicit questionnaires are heavily distorted by **social desirability bias** (respondents hiding socially unacceptable prejudice) and limited introspective access. However — as Oswald et al. (2013) later cautioned — avoiding social desirability does *not* guarantee strong predictive validity for individual behaviour.",
      },
      {
        id: "5-context-human-relationships-m5-q17",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "prejudice-stereotyping-conflict",
        strategy: "Interpreting Pettigrew & Tropp's (2006) r = −0.21 correlation",
        question:
          "Across 515 studies (>250,000 participants), Pettigrew & Tropp (2006) reported an overall correlation of {{r = -0.21}} between intergroup contact and prejudice. How should the **negative sign** in {{r = -0.21}} be interpreted?",
        options: [
          "Higher levels of intergroup contact are reliably associated with lower levels of prejudice.",
          "Intergroup contact failed and caused prejudice to worsen by 21% across the 515 studies.",
          "Only 21% of the 515 contact studies showed any statistically measurable attitude shift.",
          "Negative correlations indicate measurement error where variables have no statistical link.",
        ],
        answerIndex: 0,
        hints: [
          "What does a *negative* correlation between Variable X (contact) and Variable Y (prejudice) mean as X goes up?",
          "Does lower prejudice represent success or failure for the Contact Hypothesis?",
        ],
        explanation:
          "Because the two variables are *contact* and *prejudice*, a **negative correlation ({{r = -0.21}})** means **more intergroup contact corresponds to lower prejudice** — a clear endorsement of Allport's hypothesis across >250,000 participants. A very common quantitative trap is misreading a minus sign as a 'negative outcome' or confusing {{r = -0.21}} with '21% of studies'.",
      },
      {
        id: "5-context-human-relationships-m5-q18",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Apply",
        guideRef: "prejudice-stereotyping-conflict",
        strategy: "Applying illusory correlation to everyday media news",
        question:
          "Local television rarely features a small newcomer community except when reporting occasional crimes. Using **Hamilton & Gifford (1976)**, why may viewers perceive the community as unusually crime-prone even when its crime rate matches the majority's exactly?",
        options: [
          "Viewers experience zero-sum economic competition whenever they watch evening news broadcasts.",
          "Television broadcasts trigger stereotype threat that lowers viewers' verbal comprehension scores.",
          "Pairing a statistically small group with infrequent negative events creates vivid distinctiveness in memory.",
          "Watching news induces positive distinctiveness only among viewers who belong to minority groups.",
        ],
        answerIndex: 2,
        hints: [
          "Identify the two statistically infrequent categories appearing together in the news coverage.",
          "Connect doubly infrequent co-occurrence to cognitive encoding and recall bias.",
        ],
        explanation:
          "Just as in Hamilton & Gifford's (1976) lab study, co-occurring **infrequent group membership** and **infrequent negative news** are doubly distinctive, attracting deeper encoding and inflated recall (**illusory correlation**) even when objective rates are equal. Students often misattribute purely cognitive media bias to Realistic Conflict Theory when no material resource rivalry is described.",
      },
      {
        id: "5-context-human-relationships-m5-q19",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Compare",
        guideRef: "prejudice-stereotyping-conflict",
        strategy: "Comparing necessary conditions in SIT vs RCT",
        question:
          "What is the sharpest theoretical contrast between **Tajfel & Turner's Social Identity Theory (SIT)** and **Sherif's Realistic Conflict Theory (RCT)** regarding what is *necessary* to spark intergroup bias?",
        options: [
          "RCT argues stereotypes arise solely from memory shortcuts, while SIT focuses exclusively on genetic kin.",
          "SIT claims bias emerges only during severe economic recession, while RCT predicts bias in minimal groups.",
          "Both theories claim intergroup hostility is impossible unless authority figures actively endorse prejudice.",
          "SIT shows bare social categorisation alone sparks in-group bias, while RCT focuses on scarce-resource rivalry.",
        ],
        answerIndex: 3,
        hints: [
          "Ask: what happens when you divide strangers into Group A and Group B with *no prize* to fight over?",
          "Contrast Tajfel's minimal-group evidence against Sherif's Stage 2 zero-sum tournament.",
        ],
        explanation:
          "**Social Identity Theory** demonstrates that mere social categorisation ('us' vs 'them') is sufficient to trigger in-group favouritism via positive distinctiveness, whereas **Realistic Conflict Theory** emphasises **zero-sum competition for scarce resources** as the driver of overt hostility. Together they complement each other (as seen at Robbers Cave). A common trap is reversing which theory requires material competition.",
      },
      {
        id: "5-context-human-relationships-m5-q20",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "prejudice-stereotyping-conflict",
        strategy: "FA2027 Responsibility & structural limits of Jigsaw Classrooms",
        question:
          "Although Aronson's (1978) Jigsaw Classroom reliably improved empathy and minority achievement inside Austin schools, why do psychologists caution that classroom interventions alone cannot eradicate wider societal prejudice?",
        options: [
          "Jigsaw groups fail to satisfy Allport's intergroup cooperation condition inside school lessons.",
          "Systemic inequality, residential segregation, and unequal status outside school can re-ignite conflict.",
          "Pettigrew & Tropp's meta-analysis found intergroup contact works only among adult employees, not children.",
          "Jigsaw classrooms force teachers to drop academic exams, preventing objective learning measurement.",
        ],
        answerIndex: 1,
        hints: [
          "Think beyond the classroom door: once students go home, do Allport's equal-status and institutional conditions hold in wider society?",
          "Connect individual school interventions to macro-level structural **Responsibility**.",
        ],
        explanation:
          "Even when Jigsaw classrooms successfully fulfil all four of Allport's conditions during lessons, broader **structural inequalities, segregated neighbourhoods, and status hierarchies outside school** can re-activate intergroup tension — illustrating **Responsibility** and **Perspective**. A common trap is falsely claiming Jigsaw omits cooperation or removes academic exams.",
      },
    ],
  },

  // =========================================================================
  // MCQ PAPER 6 (m6): Research Methods, Data Analysis & HL Synthesis
  // answerIndex sequence: [0, 2, 1, 3, 0, 1, 3, 2, 1, 0, 3, 2, 1, 3, 0, 2, 3, 0, 1, 2]
  // spread: 0→5, 1→5, 2→5, 3→5
  // =========================================================================
  {
    id: "5-context-human-relationships-m6",
    title: "MCQ Paper 6: Research Methods, Data Analysis & HL Synthesis",
    level: "HL",
    questions: [
      {
        id: "5-context-human-relationships-m6-q01",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "attraction-biological-cognitive-social",
        strategy: "FA2027 Causality: Quasi-random allocation in Festinger (1950)",
        question:
          "In Festinger, Schachter & Back's (1950) Westgate West study, MIT allocated incoming married students to apartments sequentially as units became vacant rather than letting students pick their own neighbours. How did this design feature strengthen **Causality**?",
        options: [
          "Quasi-random allocation minimised self-selection bias, making it unlikely pre-existing friends chose adjacent flats.",
          "Sequential allocation transformed the housing complex into a double-blind laboratory experiment with placebos.",
          "Assigning married students eliminated WEIRD sampling bias by representing all socioeconomic classes globally.",
          "Housing rules prevented residents from interacting outside their own staircase, eliminating mere exposure.",
        ],
        answerIndex: 0,
        hints: [
          "Suppose students *had* been allowed to pick flats next to people they already liked — what confound would ruin Festinger's conclusion?",
          "Why does quasi-random housing assignment rule out that reverse-causality explanation?",
        ],
        explanation:
          "Because apartments were assigned as vacancies opened (**quasi-random allocation**), pre-existing friends could not systematically choose next-door rooms, greatly reducing **self-selection bias** and strengthening the causal case for functional proximity. However, a common trap is overstating this field study as a double-blind controlled laboratory experiment.",
      },
      {
        id: "5-context-human-relationships-m6-q02",
        kind: "mcq",
        difficulty: "warmup",
        level: "HL",
        commandTerm: "Identify",
        guideRef: "prejudice-stereotyping-conflict",
        strategy: "FA2027 Internal Assessment Research Proposal Format",
        question:
          "An IB Psychology student under the **First Assessment May 2027** curriculum chooses to investigate bystander intervention or intergroup contact for their Internal Assessment (IA). Which assessment format is required?",
        options: [
          "Executing a live classroom replication of a classic experiment with 20 school peers for 22 marks",
          "Submitting a 4,000-word archival literature review replacing Paper 1 Compulsory Context 3",
          "Writing a 2,200-word original research proposal worth 24 marks without legacy replication rules",
          "Administering the Implicit Association Test covertly to teachers without informed consent",
        ],
        answerIndex: 2,
        hints: [
          "Distinguish the legacy 2019 IB Psychology IA (executing an experimental replication) from the new FA2027 IA.",
          "Recall the exact word limit (2,200 words) and mark total (24 marks) of the FA2027 IA.",
        ],
        explanation:
          "Under the **FA2027** syllabus, the Internal Assessment is a **2,200-word research proposal worth 24 marks** — NOT the legacy 2019 group experimental replication. Remembering this curriculum structure prevents students from citing outdated legacy IA or Paper 2 option rules in IB assessments.",
      },
      {
        id: "5-context-human-relationships-m6-q03",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "prosocial-bystander-altruism",
        strategy: "Multi-kin Hamilton's Rule threshold cost",
        question:
          "A risky rescue saves **one niece** ({{r = 0.25}}, {{B = 4}}) and **two first cousins** ({{r = 0.125}} each, {{B = 4}} each). What is the break-even personal fitness cost {{C}} strictly below which Hamilton's rule ({{r_1 B_1 + r_2 B_2 + ... > C}}) favours performing the rescue?",
        options: [
          "C = 1.5 fitness units, counting only one cousin alongside the niece",
          "C = 2.0 fitness units, summing 1.0 from the niece plus 1.0 from both cousins",
          "C = 3.0 fitness units, treating a niece as r = 0.5 alongside two cousins",
          "C = 4.0 fitness units, averaging relatedness across all three rescued relatives",
        ],
        answerIndex: 1,
        hints: [
          "Compute each kin group separately: niece = {{0.25 * 4}}, two first cousins = {{2 * 0.125 * 4}}.",
          "Add the indirect fitness gains together to find the break-even cost {{C}}.",
        ],
        explanation:
          "The niece contributes {{0.25 * 4 = 1.0}} unit and the two first cousins contribute {{2 * (0.125 * 4) = 2 * 0.5 = 1.0}} unit, giving a total indirect fitness gain of **{{2.0}} units** — so Hamilton's rule favours rescuing whenever {{C < 2.0}}. Common exam mistakes include misassigning {{r = 0.5}} to a niece (yielding 3.0) or forgetting to multiply by two cousins (yielding 1.5).",
      },
      {
        id: "5-context-human-relationships-m6-q04",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "maintenance-communication-breakdown",
        strategy: "Inverse Gottman 5:1 ceiling on negative exchanges",
        question:
          "A couples counsellor sets a session benchmark matching Gottman & Levenson's **5 : 1** stability ratio ({{P / N >= 5}}). If a couple expresses **35 positive exchanges** during a structured disagreement, what is the **maximum number of negative exchanges** they can display without falling below Gottman's benchmark?",
        options: [
          "At most 5 negative exchanges, because Gottman's ratio caps total negativity at five.",
          "At most 30 negative exchanges, because subtracting 5 from 35 leaves a safe margin.",
          "At most 175 negative exchanges, calculated by multiplying 35 positive exchanges by 5.",
          "At most 7 negative exchanges, because 35 divided by 7 exactly meets the 5 : 1 ratio.",
        ],
        answerIndex: 3,
        hints: [
          "Rearrange {{P / N >= 5}} to solve for the upper bound on {{N}}: {{N <= P / 5}}.",
          "Divide the 35 positive exchanges by 5.",
        ],
        explanation:
          "Rearranging {{P / N >= 5}} yields {{N <= 35 / 5 = 7}}, so at most **7 negative exchanges** preserve a {{5 : 1}} ratio (8 negative exchanges would drop the ratio to {{4.375 : 1}}). Common quantitative traps include multiplying instead of dividing ({{35 * 5 = 175}}) or treating 5 : 1 as an additive difference ({{35 - 5 = 30}}).",
      },
      {
        id: "5-context-human-relationships-m6-q05",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Evaluate",
        guideRef: "attraction-biological-cognitive-social",
        strategy: "HL Culture: Why cross-cultural uniformity ≠ pure genetic determinism",
        question:
          "Why did Eagly & Wood's (1999) reanalysis of Buss's (1989) 37-culture survey demonstrate that observing widespread cross-cultural sex differences does NOT automatically prove rigid genetic hardwiring?",
        options: [
          "Shared patriarchal divisions of labour across many nations can produce similar sex gaps that narrow as gender equality rises.",
          "Buss's 37-culture survey sampled exclusively identical twins, confounding cultural norms with genetic relatedness.",
          "Evolutionary theory predicts zero variation across cultures, whereas Buss found women rated youth higher than men everywhere.",
          "Cross-cultural surveys never allow statistical correlation with national gender-equality indicators.",
        ],
        answerIndex: 0,
        hints: [
          "Ask: what sociocultural third variable was shared across most of Buss's 37 countries in the late 1980s?",
          "Recall how sex differences changed in nations with higher UN gender-equality scores.",
        ],
        explanation:
          "Eagly & Wood (1999) showed that widespread **patriarchal divisions of labour** (men controlling paid resources, women assigned unpaid care) can generate cross-cultural sex differences socially; as national **gender equality** rose, sex-typed mate preferences shrank sharply (**Causality** & **Perspective**). A common trap is assuming cross-cultural consistency proves pure biological determinism.",
      },
      {
        id: "5-context-human-relationships-m6-q06",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Evaluate",
        guideRef: "prejudice-stereotyping-conflict",
        strategy: "HL Measurement: Construct validity ambiguity of the IAT",
        question:
          "Why do psychometric critics (e.g., Oswald et al., 2013) question the **construct validity** of interpreting a slower IAT reaction time on stereotype-incompatible blocks as proof of personal prejudice?",
        options: [
          "Participants deliberately slow down their button presses to appear more prejudiced due to social desirability.",
          "Slower sorting latencies may reflect passive cultural familiarity with societal stereotypes rather than personal endorsement.",
          "Reaction-time tests measure physiological heart-rate flooding rather than cognitive category pairings.",
          "The IAT asks only explicit yes/no questions that suffer from low inter-rater coding reliability.",
        ],
        answerIndex: 1,
        hints: [
          "Think about what construct the IAT claims to measure (*personal implicit prejudice*) versus a plausible alternative explanation for millisecond latency.",
          "Can someone who strongly rejects a stereotype still know it culturally from media exposure?",
        ],
        explanation:
          "**Construct validity** asks whether a test truly measures the theoretical construct it claims to measure. Critics note that IAT latency gaps may tap **passive exposure to cultural stereotypes** rather than genuine personal animus, helping explain weak prediction of individual discriminatory acts. Students often confuse this construct-validity problem with explicit social desirability bias.",
      },
      {
        id: "5-context-human-relationships-m6-q07",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "maintenance-communication-breakdown",
        strategy: "FA2027 Measurement: Inter-rater reliability vs ecological validity",
        question:
          "Two trained observers independently code the same 15-minute Gottman Love Lab conflict video using SPAFF and reach 91% coding agreement. What does this high agreement confirm — and what **Measurement** threat does it leave unresolved?",
        options: [
          "It confirms high ecological validity across all cultures, leaving only internal scoring consistency unresolved.",
          "It confirms causal proof that contempt initiates divorce, leaving only longitudinal attrition unresolved.",
          "It confirms zero WEIRD sampling bias, leaving only physiological heart-rate noise unresolved.",
          "It confirms strong inter-rater reliability, yet cannot eliminate participant reactivity from lab cameras.",
        ],
        answerIndex: 3,
        hints: [
          "Distinguish *consistency between two coders* from *whether couples behaved naturally while being filmed in an apartment lab*.",
          "Remember reliability is necessary for good measurement, yet never guarantees ecological validity on its own.",
        ],
        explanation:
          "91% agreement between independent SPAFF coders confirms high **inter-rater reliability**, yet consistent scoring of a filmed lab discussion cannot remove **participant reactivity (Hawthorne effect)** caused by cameras, sensors, and artificial surroundings. A widespread exam mistake is treating high reliability as proof of ecological validity.",
      },
      {
        id: "5-context-human-relationships-m6-q08",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Analyse",
        guideRef: "prosocial-bystander-altruism",
        strategy: "HL Technology & Motivation: Countering cyberbullying bystanderism",
        question:
          "Using **Latané & Darley's model** and **Self-Determination Theory** (HL Motivation), which platform design change would most plausibly reduce passive bystanderism during online cyberbullying?",
        options: [
          "Displaying larger live public view counters so users see thousands of peers are already watching.",
          "Auto-hiding reporting buttons inside deep settings menus to raise the effort cost of intervening.",
          "Sending clear private prompts that clarify harm, lower reporting friction, and affirm autonomous prosocial norms.",
          "Removing all peer-support tools and relying exclusively on anonymous public shaming of passive onlookers.",
        ],
        answerIndex: 2,
        hints: [
          "Which design reduces ambiguity (Step 2), counters `1/N` diffusion (Step 3), lowers helping cost (Piliavin), and supports autonomous helping (SDT)?",
          "Think about what massive public view counters do to perceived personal responsibility.",
        ],
        explanation:
          "Private, low-friction prompts clarify harm (countering **pluralistic ignorance**), assign individual agency rather than diluting it across a massive view counter (countering **diffusion of responsibility**), lower Piliavin's **helping cost**, and invite **autonomous prosocial choice** under SDT. Enlarging public viewer counts intensifies `1/N` diffusion and passivity.",
      },
      {
        id: "5-context-human-relationships-m6-q09",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Compare",
        guideRef: "prosocial-bystander-altruism",
        strategy: "Methodological triangulation across Lab, Field & CCTV bystander studies",
        question:
          "Comparing **Darley & Latané (1968)**, **Piliavin et al. (1969)**, and **Philpot et al. (2020)**, how do these three bystander methodologies trade off causal control against ecological validity (**Measurement**)?",
        options: [
          "Public CCTV offers the highest experimental manipulation of crowd size, while lab intercoms yield the highest realism.",
          "Lab cubicles maximise control over group size, covert subway trials raise realism with ethical costs, and CCTV captures natural events without manipulation.",
          "All three studies used identical randomized double-blind procedures across multiple countries to guarantee causality.",
          "Piliavin's subway study had the lowest ecological validity because commuters gave written consent before boarding.",
        ],
        answerIndex: 1,
        hints: [
          "Contrast each method's core design: laboratory experiment vs covert field experiment vs archival CCTV observation.",
          "Notice that CCTV cannot randomly assign crowd size, while lab cubicles sacrifice naturalistic face-to-face realism.",
        ],
        explanation:
          "Triangulating all three reveals a classic **Measurement** trade-off: **Darley & Latané** achieved tight experimental control over group size at the expense of artificial intercom isolation; **Piliavin** boosted real-world realism via covert field manipulation at major ethical cost (**Responsibility**); and **Philpot** captured genuine real-world conflict via CCTV without experimental manipulation. Treating archival CCTV as an experiment is a common exam trap.",
      },
      {
        id: "5-context-human-relationships-m6-q10",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Apply",
        guideRef: "attraction-biological-cognitive-social",
        strategy: "HL Technology: Critiquing algorithmic similarity-matching apps",
        question:
          "A dating startup claims its personality questionnaire guarantees lasting compatibility by maximising objective attitude similarity before users meet. Using **Montoya et al. (2008)**, **Wedekind (1995)**, and **Festinger (1950)**, what is the strongest psychological critique of this claim?",
        options: [
          "Pre-meeting algorithms strip away sensory/MHC cues and everyday proximity, while perceived similarity built through interaction matters more long-term.",
          "Attitude similarity actually decreases romantic liking according to Byrne's and Montoya's cognitive consistency findings.",
          "Dating algorithms fail solely because women on oral contraceptives cannot read online personality questions accurately.",
          "Online profiles permanently eliminate visual attractiveness bias so users ignore Walster's matching effects completely.",
        ],
        answerIndex: 0,
        hints: [
          "Compare *objective pre-meeting questionnaire similarity* with *perceived similarity* in ongoing bonds (Montoya et al., 2008).",
          "Which biological (Wedekind) and sociocultural (Festinger) cues are absent during profile matching?",
        ],
        explanation:
          "Montoya et al.'s (2008) meta-analysis showed **perceived similarity** developed inside an ongoing relationship predicts satisfaction more strongly than pre-meeting objective scores, while profile algorithms strip out **biological sensory/MHC cues** (Wedekind) and **everyday functional exposure** (Festinger). A common trap is misclaiming Byrne/Montoya found similarity irrelevant altogether.",
      },
      {
        id: "5-context-human-relationships-m6-q11",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "maintenance-communication-breakdown",
        strategy: "FA2027 Change: Longitudinal vs Cross-Sectional relationship designs",
        question:
          "Why did **Murray, Holmes & Griffin's (1996)** study of positive illusions provide stronger evidence about intra-couple **Change** over time than **Gupta & Singh's (1982)** study of arranged versus love marriages?",
        options: [
          "Murray et al. randomly assigned half their sample to experience marital infidelity to establish causality.",
          "Murray et al. collected fMRI scans across 37 countries, whereas Gupta & Singh tested only 5 couples.",
          "Gupta & Singh tracked identical couples for 15 years, introducing severe memory decay among respondents.",
          "Murray et al. tracked the same couples longitudinally over a year, avoiding cross-sectional cohort confounds.",
        ],
        answerIndex: 3,
        hints: [
          "Compare *longitudinal* tracking of the same individuals across time with *cross-sectional* comparison of different duration cohorts.",
          "Remember neither study randomly assigned couples to their relationship beliefs or marriage type!",
        ],
        explanation:
          "Because **Murray, Holmes & Griffin (1996)** followed the **same couples longitudinally** over 12 months, they measured genuine within-couple **Change** over time, avoiding the generational cohort and survivorship confounds built into **Gupta & Singh's (1982)** cross-sectional snapshot. A common mistake is claiming Murray et al. used randomized experimental assignment rather than longitudinal correlation.",
      },
      {
        id: "5-context-human-relationships-m6-q12",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "prosocial-bystander-altruism",
        strategy: "Quantifying cross-cultural helping gaps in Levine et al. (2001)",
        question:
          "In Levine et al.'s (2001) 23-city field study, overall stranger helping reached **93%** in Rio de Janeiro compared with **40%** in Kuala Lumpur. What is the percentage-point gap and roughly how many times higher was Rio's helping rate?",
        options: [
          "53 percentage points higher, representing a 53% relative increase above Kuala Lumpur's rate",
          "40 percentage points higher, representing roughly 1.4 times Kuala Lumpur's helping rate",
          "53 percentage points higher, representing roughly 2.3 times Kuala Lumpur's helping rate",
          "132.5 percentage points higher, representing roughly 4.0 times Kuala Lumpur's helping rate",
        ],
        answerIndex: 2,
        hints: [
          "Compute both the subtraction ({{93 - 40}}) for percentage points AND the ratio ({{93 / 40}}) for the multiplicative factor.",
          "Be careful not to confuse a 53 percentage-point gap with a 53% relative increase (the relative increase is {{53 / 40 = 132.5%}}!).",
        ],
        explanation:
          "Subtracting gives {{93 - 40 = 53}} **percentage points**, and dividing gives {{93 / 40 = 2.325}} — roughly **2.3 times as high** (a 132.5% relative increase). A persistent quantitative trap in IB Paper 3 and data questions is treating a 53 percentage-point gap as a '53% relative increase'.",
      },
      {
        id: "5-context-human-relationships-m6-q13",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Evaluate",
        guideRef: "prejudice-stereotyping-conflict",
        strategy: "HL Paper 3 Open Science: Pre-registration & Publication Bias",
        question:
          "Following **Flore & Wicherts's (2015)** finding of funnel-plot asymmetry in stereotype-threat research, why do psychologists advocate **pre-registered** large-sample field replications?",
        options: [
          "Pre-registration removes the need for control groups by guaranteeing large statistically significant effects.",
          "Pre-registration commits hypotheses and analyses upfront, curbing selective reporting and publication bias.",
          "Pre-registration forces researchers to replace classroom tests exclusively with laboratory fMRI scanners.",
          "Pre-registration ensures that small exploratory studies with null results are excluded from meta-analyses.",
        ],
        answerIndex: 1,
        hints: [
          "Recall what caused funnel-plot asymmetry: selective publication of significant small studies while null findings stayed in the 'file drawer'.",
          "How does locking in hypotheses and analytic plans *before* collecting data address **Bias** and **Measurement**?",
        ],
        explanation:
          "**Pre-registration** locks in study hypotheses, sample sizes, and statistical tests prior to data collection, countering selective reporting and **publication bias** so null and modest real-world findings enter the scientific record transparently. A common misconception is thinking pre-registration removes control groups or discards null results.",
      },
      {
        id: "5-context-human-relationships-m6-q14",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Analyse",
        guideRef: "maintenance-communication-breakdown",
        strategy: "HL Culture & Measurement: Avoiding imposed etic bias in breakup research",
        question:
          "A cross-cultural psychologist studying marital dissolution in rural Japan and suburban Canada wants to avoid **imposed etic bias** when evaluating Duck's (1982) Phase Model. Which research design is strongest?",
        options: [
          "Translate an American linear breakup checklist verbatim without consulting local family-mediation norms.",
          "Exclude Japanese couples who consult extended relatives before confronting spouses to keep phases neat.",
          "Replace all qualitative interviews with a single millisecond Implicit Association Test of divorce attitudes.",
          "Combine open emic interviews about family mediation and harmony with longitudinal diaries in both cultures.",
        ],
        answerIndex: 3,
        hints: [
          "Recall how an **imposed etic** exports one culture's assumptions (like Duck's private Dyadic-before-Social order) unchanged onto another.",
          "How can a researcher capture indigenous (**emic**) dissolution scripts alongside temporal **Change**?",
        ],
        explanation:
          "Combining **emic** open-ended interviews (capturing local norms such as early family mediation and relational harmony) with **longitudinal** tracking avoids forcing collectivistic experiences into Duck's individualistic Western template (**Measurement**, **Bias**, and **Perspective**). Translating an American checklist verbatim or excluding family-mediated cases directly commits imposed etic bias.",
      },
      {
        id: "5-context-human-relationships-m6-q15",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "attraction-biological-cognitive-social",
        strategy: "Moderating variables in Wedekind et al. (1995)",
        question:
          "Methodologically, why was comparing *naturally cycling women* against *women taking oral contraceptives* such an informative feature of Wedekind et al.'s (1995) sweaty T-shirt experiment?",
        options: [
          "It revealed hormonal state as a biological moderator reversing MHC preference, disproving rigid genetic invariance.",
          "It served as a placebo-scent control proving that T-shirts carried no detectable chemical odour molecules.",
          "It eliminated WEIRD university sampling bias by expanding the participant sample across 37 non-Western nations.",
          "It allowed researchers to assign women randomly to lifelong contraceptive use over a ten-year follow-up.",
        ],
        answerIndex: 0,
        hints: [
          "What happened to MHC scent preferences across the two female subgroups?",
          "Think about how a **moderator variable** changes the direction or strength of an effect.",
        ],
        explanation:
          "Including both naturally cycling women (who preferred MHC-dissimilar scents) and oral-contraceptive users (who preferred MHC-similar scents) uncovered **hormonal state as a critical biological moderator**, showing that biological attraction cues are dynamic rather than fixed instincts. Students sometimes falsely recall oral-contraceptive users as randomly assigned or unable to smell differences.",
      },
      {
        id: "5-context-human-relationships-m6-q16",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "prejudice-stereotyping-conflict",
        strategy: "HL Paper 3 Stats: Variance explained (r²) from Pettigrew & Tropp (2006)",
        question:
          "Pettigrew & Tropp's (2006) meta-analysis reported an overall correlation of {{r = -0.21}} between intergroup contact and prejudice. Approximately what percentage of variance in prejudice ({{r^2 * 100}}) is accounted for statistically by intergroup contact alone?",
        options: [
          "21.0% of variance, obtained by taking the absolute magnitude of r directly as a percentage",
          "42.0% of variance, obtained by doubling r to include both anxiety reduction and empathy",
          "4.4% of variance, showing contact is a reliable lever across populations yet not the sole cause",
          "0.21% of variance, showing intergroup contact has no statistically meaningful effect on bias",
        ],
        answerIndex: 2,
        hints: [
          "To convert a Pearson correlation `r` into proportion of variance explained, square `r` first: {{(-0.21)^2}}.",
          "Multiply {{0.0441}} by 100 to express as a percentage.",
        ],
        explanation:
          "Squaring the correlation gives {{r^2 = (-0.21)^2 = 0.0441}}, or roughly **4.4% of variance** — a meaningful, reliable population-level effect across >250,000 participants that simultaneously shows why wider institutional and societal factors also matter. One of the most common HL Paper 3 statistical traps is treating {{r = -0.21}} directly as '21% of variance'.",
      },
      {
        id: "5-context-human-relationships-m6-q17",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "prosocial-bystander-altruism",
        strategy: "FA2027 Responsibility in archival CCTV research (Philpot et al., 2020)",
        question:
          "Compared with Piliavin et al.'s (1969) covert NYC subway field experiment, how did Philpot et al.'s (2020) archival CCTV study reduce one ethical risk while raising a different **Responsibility** concern?",
        options: [
          "It obtained advance written consent from every street witness, leaving only financial bribery as an ethical issue.",
          "It eliminated all ethical concerns permanently because people filmed on public streets hold no privacy rights.",
          "It staged safer physical collapses on city streets, eliminating all consent and confidentiality duties completely.",
          "It avoided staging distress or deceiving commuters, yet analysing real recorded conflicts requires strict privacy and anonymisation.",
        ],
        answerIndex: 3,
        hints: [
          "Did Philpot's researchers *create* the public conflicts, or analyse existing municipal security footage?",
          "Even without staging harm, what ethical obligations govern using recordings of identifiable real-world victims and bystanders?",
        ],
        explanation:
          "Because Philpot et al. (2020) coded archival public CCTV footage, researchers did **not** deceive commuters or manufacture distressing emergencies (solving Piliavin's primary harm risk). However, ethical **Responsibility** still demands strict **anonymisation, secure storage, and legal data governance** to protect identifiable victims and bystanders. Assuming public footage carries zero ethical obligations is a frequent trap.",
      },
      {
        id: "5-context-human-relationships-m6-q18",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Analyse",
        guideRef: "maintenance-communication-breakdown",
        strategy: "HL Motivation Synthesis: Self-Determination Theory + Rusbult's Model",
        question:
          "Two individuals score identically high on Rusbult's Commitment scale: Partner A stays out of high satisfaction and autonomous mutual care, whereas Partner B stays despite misery due to shared debts and poor alternatives. What does integrating **Self-Determination Theory** with **Rusbult's model** predict?",
        options: [
          "Partner A will sustain higher well-being and constructive accommodation, whereas Partner B faces chronic strain despite staying.",
          "Both partners will experience identical psychological well-being because commitment scores are mathematically equal.",
          "Partner B will exhibit greater constructive Voice and positive illusions because financial debt boosts intrinsic motivation.",
          "Partner A is more likely to divorce immediately because autonomous motivation weakens long-term relationship stability.",
        ],
        answerIndex: 0,
        hints: [
          "Contrast *autonomous* commitment (fulfilling relatedness and autonomy needs) with *trapped / controlled* commitment (high extrinsic costs, low satisfaction).",
          "Does staying in a relationship automatically equate to emotional thriving?",
        ],
        explanation:
          "Combining **Rusbult's Investment Model** with **Deci & Ryan's Self-Determination Theory** reveals why identical commitment scores can mask very different lives: Partner A's autonomous care satisfies relatedness and autonomy needs, fostering healthy accommodation, whereas Partner B's trapped commitment breeds emotional strain (**Responsibility**). A common trap is equating behavioural stability (staying) with psychological well-being.",
      },
      {
        id: "5-context-human-relationships-m6-q19",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Evaluate",
        guideRef: "prejudice-stereotyping-conflict",
        strategy: "Demand characteristics vs ethical protection in Robbers Cave",
        question:
          "Why did Sherif et al. (1961) disguise researchers as ordinary summer-camp counsellors and maintenance staff at Robbers Cave, and what methodological–ethical trade-off did this create?",
        options: [
          "Staff disguises guaranteed full child assent while sacrificing all ecological realism during camp tournaments.",
          "Staff disguises curbed demand characteristics for naturalistic behaviour, yet eliminated child assent and exposed boys to unconsented hostility.",
          "Staff disguises prevented observer bias completely while ensuring the sample represented diverse global demographics.",
          "Staff disguises allowed random double-blind dosing of oxytocin before Stage 3 superordinate tasks began.",
        ],
        answerIndex: 1,
        hints: [
          "Think about what would happen if 11-year-old boys knew they were being studied by psychologists during raids and food fights.",
          "Weigh the gain in **Measurement** (reduced demand characteristics) against the loss in **Responsibility** (deception and distress in children).",
        ],
        explanation:
          "Covertly acting as camp staff minimised **demand characteristics** and yielded highly realistic field observations (**Measurement**), yet came at a steep ethical **Responsibility** cost: the 11-year-old boys gave no informed assent, were covertly manipulated into aggressive raids and distress, and could not freely withdraw. A common trap is assuming disguising researchers removes observer bias or resolves ethical concerns.",
      },
      {
        id: "5-context-human-relationships-m6-q20",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Evaluate",
        guideRef: "attraction-biological-cognitive-social",
        strategy: "FA2027 Core Concept Synthesis: Measurement across Context 3",
        question:
          "Synthesising research across **Human Relationships** — from Rubin's scales (Gupta & Singh) and SPAFF lab coding (Gottman) to IAT latencies (Oswald) and CCTV archives (Philpot) — which overarching principle best captures the FA2027 Core Concept of **Measurement**?",
        options: [
          "Reaction-time and neuroimaging tools are inherently bias-free and automatically supersede all observational methods.",
          "Qualitative interviews are the only valid tool in relationship psychology because human bonds cannot be quantified.",
          "Every operationalisation trades off precision against ecological or cultural validity, making triangulation essential.",
          "High inter-rater reliability within a single laboratory task eliminates sampling bias and proves experimental causality.",
        ],
        answerIndex: 2,
        hints: [
          "Look across all four measurement families: self-reports (etic/social desirability), lab coding (reactivity), IAT (reliability/construct validity), and CCTV (no experimental control).",
          "What methodological strategy resolves the blind spots of any single instrument?",
        ],
        explanation:
          "Under the FA2027 Core Concept of **Measurement**, no single tool is perfect: self-reports face social desirability and etic bias, lab coding risks reactivity, reaction-time tests show modest reliability, and CCTV lacks experimental control. **Methodological triangulation** across diverse instruments yields the strongest psychological inferences. A frequent exam mistake is claiming biological or latency tools are automatically error-free.",
      },
    ],
  },
];

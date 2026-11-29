import type { Paper } from "../../types.ts";

export const morePapers: Paper[] = [
  // =========================================================================
  // WRITTEN PAPER 3 (p3): Applied Attraction, Maintenance & Prosociality (10 Qs)
  // =========================================================================
  {
    id: "5-context-human-relationships-p3",
    title: "Written Paper 3: Applied Attraction, Maintenance & Prosociality",
    level: "SL",
    questions: [
      {
        id: "5-context-human-relationships-p3-q01",
        kind: "written",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "prosocial-bystander-altruism",
        strategy: "Defining prosocial behaviour vs pure altruism",
        marks: 2,
        question:
          "Distinguish between **prosocial behaviour** and **altruism**, providing one concrete example of a prosocial action that is *not* purely altruistic.",
        hints: [
          "Define the broader umbrella term (voluntary benefit to others) first, then specify the stricter motivational condition required for altruism.",
          "Include an everyday example where someone helps voluntarily while expecting external credit, status, or reward.",
        ],
        modelAnswer:
          "Prosocial behaviour is any voluntary act intended to benefit another person regardless of the helper's underlying motive, whereas altruism is the narrower subset motivated purely by concern for another's welfare without expectation of external reward. For instance, donating publicly to a charity gala primarily to gain tax deductions or social prestige counts as prosocial because it benefits recipients, yet it is not altruistic because external incentives drive the act.",
        markScheme: [
          {
            point: "Contrasts prosocial behaviour (voluntary act benefiting another regardless of motive) with altruism (narrower subset motivated by concern for welfare without expectation of external reward).",
            keywords: ["voluntary", "narrower subset", "without expectation", "external reward"],
          },
          {
            point: "Provides a concrete example of voluntary helping driven by an external incentive (e.g., tax deductions, prestige, scholarship credit) that is prosocial but not altruistic.",
            keywords: ["charity", "prestige", "tax", "external incentives"],
          },
        ],
        commonError:
          "Treating prosocial behaviour and altruism as interchangeable synonyms, or forgetting that altruism specifically excludes expected external rewards.",
      },
      {
        id: "5-context-human-relationships-p3-q02",
        kind: "written",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Outline",
        guideRef: "attraction-biological-cognitive-social",
        strategy: "Functional distance & mere exposure in Festinger et al. (1950)",
        marks: 2,
        question:
          "Outline how **functional distance** and the **mere exposure effect** explain friendship patterns in **Festinger, Schachter & Back's (1950)** Westgate West housing study.",
        hints: [
          "Explain how architectural features (next-door flats, stairwells, shared mailboxes) shaped daily chance meetings and cite the 41% vs 10% contrast.",
          "Link repeated low-effort encounters to Zajonc's (1968) mere exposure mechanism.",
        ],
        modelAnswer:
          "In MIT's Westgate West housing complex, residents were 41% likely to name next-door neighbours as close friends compared with only 10% for neighbours four doors away, with people near shared stairwells and mailboxes forming the most ties. Architectural functional distance funnels residents into repeated low-effort encounters; through Zajonc's (1968) mere exposure effect, frequent neutral familiarity reduces uncertainty and builds interpersonal warmth.",
        markScheme: [
          {
            point: "Explains functional distance accurately using Westgate West architectural features (stairwells/mailboxes) and empirical rates (41% next-door vs 10% four doors away).",
            keywords: ["41%", "10%", "stairwells", "mailboxes"],
          },
          {
            point: "Links repeated unplanned contact to Zajonc's (1968) mere exposure effect increasing familiarity and warmth.",
            keywords: ["zajonc", "familiarity", "warmth", "uncertainty"],
          },
        ],
        commonError:
          "Defining proximity purely as straight-line physical distance while omitting functional pathways (stairwells/mailboxes) or failing to explain *why* repeated contact increases liking via mere exposure.",
      },
      {
        id: "5-context-human-relationships-p3-q03",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "attraction-biological-cognitive-social",
        strategy: "Genetic predisposition & hormonal moderation in Wedekind (1995)",
        marks: 3,
        question:
          "Explain how **Wedekind et al.'s (1995)** sweaty T-shirt study demonstrates *both* an evolutionary genetic predisposition in mate attraction and hormonal moderation of that preference.",
        hints: [
          "Identify what Major Histocompatibility Complex (MHC) genes code for and why dissimilar MHC mates offer an evolutionary benefit.",
          "Contrast the odour preferences of naturally cycling women against women taking oral contraceptives in the Swiss student sample.",
        ],
        modelAnswer:
          "Major Histocompatibility Complex (MHC) genes encode immune-system proteins; preferring mates with dissimilar MHC alleles evolutionarily increases offspring immune diversity and helps avoid inbreeding. In Wedekind et al.'s (1995) experiment with 49 female and 44 male Swiss university students smelling worn T-shirts, women not taking hormonal contraception rated MHC-dissimilar male scents as more pleasant. Crucially, women taking oral contraceptives showed the reversed preference for MHC-similar scents, proving that physiological hormonal state dynamically moderates biological sensory cues rather than acting as a rigid instinct.",
        markScheme: [
          {
            point: "Explains the evolutionary adaptive function of MHC dissimilarity (immune-system proteins, offspring immune diversity, avoiding inbreeding).",
            keywords: ["immune diversity", "inbreeding", "immune-system proteins", "alleles"],
          },
          {
            point: "Reports the core finding for naturally cycling women accurately (Swiss sample smelling T-shirts preferred MHC-dissimilar scents).",
            keywords: ["49 female", "swiss", "dissimilar", "pleasant"],
          },
          {
            point: "Explains the hormonal moderation reversal: women taking oral contraceptives preferred MHC-similar scents, showing biological cues are moderated by hormonal state.",
            keywords: ["oral contraceptives", "reversed", "similar scents", "moderates"],
          },
        ],
        commonError:
          "Claiming women on oral contraceptives could not detect body odour at all, or claiming MHC similarity rather than dissimilarity boosts offspring immune diversity.",
      },
      {
        id: "5-context-human-relationships-p3-q04",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Apply",
        guideRef: "maintenance-communication-breakdown",
        strategy: "Bradbury & Fincham (1990) attribution patterns across positive & negative acts",
        marks: 4,
        question:
          "**Vignette:** After Liam earns a workplace promotion, his dissatisfied partner Tara thinks, *'He only got promoted because his manager favours him, not because he worked hard.'* That evening, when Liam arrives ten minutes late for dinner, Tara thinks, *'He is fundamentally selfish and never respects anyone's time.'*\n\nApply **Bradbury & Fincham's (1990)** attribution framework to diagnose Tara's pattern across both events and contrast it with how a satisfied partner would interpret the same two events.",
        hints: [
          "Name the overall pattern Tara exhibits across both the promotion (positive event) and the lateness (negative event).",
          "State the exact locus (internal vs external) and stability (stable vs temporary) dimensions for BOTH positive and negative acts in distressed vs satisfied couples.",
        ],
        modelAnswer:
          "Tara displays classic distress-maintaining attributions (Bradbury & Fincham, 1990) across both incidents. For Liam's positive promotion, she credits an external, unstable cause (manager favouritism) rather than his effort or talent, preventing the good news from raising her regard for him. For his negative slip of arriving late, she blames an internal, stable character flaw ('fundamentally selfish'), amplifying conflict and resentment. By contrast, a satisfied partner uses relationship-enhancing attributions: attributing Liam's promotion to internal, stable strengths (hard work and competence) while explaining his ten-minute delay through external, temporary causes such as heavy traffic or a hectic workday.",
        markScheme: [
          {
            point: "Diagnoses Tara's overall cognitive pattern accurately as distress-maintaining attributions.",
            keywords: ["distress-maintaining", "bradbury", "fincham"],
          },
          {
            point: "Analyses Tara's reaction to the positive promotion as an external/unstable attribution (dismissing success as favouritism).",
            keywords: ["external, unstable", "favouritism", "preventing"],
          },
          {
            point: "Analyses Tara's reaction to the lateness as an internal/stable attribution blaming permanent character flaws.",
            keywords: ["internal, stable", "character flaw", "resentment"],
          },
          {
            point: "Contrasts both events with relationship-enhancing attributions (positive act → internal/stable strengths; negative slip → external/temporary circumstances).",
            keywords: ["relationship-enhancing", "external, temporary", "traffic", "competence"],
          },
        ],
        commonError:
          "Describing attributions only for the negative event (lateness) while forgetting that distress-maintaining and relationship-enhancing styles *invert* across positive versus negative behaviours.",
      },
      {
        id: "5-context-human-relationships-p3-q05",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "maintenance-communication-breakdown",
        strategy: "Linking positive illusions (Murray et al.) to accommodation & EVLN (Rusbult)",
        marks: 4,
        question:
          "Explain how **Murray, Holmes & Griffin's (1996)** concept of **positive illusions** promotes **accommodation** (**Rusbult et al., 1991**), and distinguish between **Voice** and **Neglect** when a partner behaves unfairly.",
        hints: [
          "Define positive illusions precisely (viewing a partner slightly more favourably than the partner views themselves) and state Murray et al.'s longitudinal 1-year outcome.",
          "Define accommodation (inhibiting retaliation to respond constructively) and contrast Voice (active/constructive) with Neglect (passive/destructive).",
        ],
        modelAnswer:
          "Murray, Holmes & Griffin (1996) defined positive illusions as perceiving one's partner slightly more favourably than the partner evaluates themselves; longitudinally, mild idealisation predicted higher satisfaction, lower conflict, and stronger stability after one year. This optimistic cognitive buffer encourages accommodation (Rusbult et al., 1991)—inhibiting the impulse to retaliate when a partner behaves poorly and responding constructively instead. Within Rusbult's EVLN typology, Voice is an active, constructive accommodating response in which a partner calmly raises the hurtful incident to negotiate repair. By contrast, Neglect is a passive, destructive response in which the hurt partner avoids discussion, pulls away emotionally, and lets the relationship erode.",
        markScheme: [
          {
            point: "Defines positive illusions accurately and reports Murray, Holmes & Griffin's longitudinal finding (higher satisfaction, lower conflict, greater stability after one year).",
            keywords: ["more favourably", "longitudinally", "one year", "lower conflict"],
          },
          {
            point: "Explains accommodation as a cognitive buffer that inhibits retaliation and promotes constructive responses to partner missteps.",
            keywords: ["cognitive buffer", "retaliate", "inhibiting"],
          },
          {
            point: "Defines Voice accurately as an active, constructive response addressing the problem calmly for repair.",
            keywords: ["active, constructive", "negotiate repair", "calmly"],
          },
          {
            point: "Defines Neglect accurately as a passive, destructive response letting emotional distance and resentment erode the bond.",
            keywords: ["passive, destructive", "erode", "pulls away"],
          },
        ],
        commonError:
          "Claiming positive illusions cause inevitable disillusionment and breakup, or confusing Neglect (passive, destructive) with Loyalty (passive, constructive).",
      },
      {
        id: "5-context-human-relationships-p3-q06",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Apply",
        guideRef: "maintenance-communication-breakdown",
        strategy: "Mapping Duck's 4 dissolution phases & Perspective cultural critique",
        marks: 4,
        question:
          "**Vignette:** After three years together, Kenji silently broods over growing dissatisfaction (*Stage A*), then confronts his partner directly to discuss separating (*Stage B*), informs mutual friends and relatives to restructure his support network (*Stage C*), and later explains to colleagues that they simply 'wanted different cities' to preserve dignity (*Stage D*).\n\nMap Stages A–D onto **Duck's (1982, 2007)** Phase Model and explain one **Perspective** critique concerning collectivistic cultures.",
        hints: [
          "Match each vignette letter (A, B, C, D) to Duck's exact phase names (I-D-S-G) and briefly connect to the psychological threshold or behaviour.",
          "Explain why Duck's Dyadic-before-Social order reflects individualistic cultural scripts compared with collectivistic family mediation.",
        ],
        modelAnswer:
          "Stage A corresponds to Duck's Intrapsychic phase, where Kenji privately ruminates and weighs costs (having crossed the threshold 'I can't stand this anymore') until reaching 'I'd be justified in withdrawing'. Stage B matches the Dyadic phase of direct partner confrontation and negotiation, while Stage C represents the Social phase of going public and reshaping shared alliances among friends and family. Stage D illustrates the Grave-Dressing phase, constructing a coherent, face-saving closure narrative (before Duck's later fifth Resurrection phase of personal growth). Through the Core Concept of Perspective, cross-cultural critics note that Duck's sequence carries an individualistic cultural bias: it assumes private dyadic confrontation precedes social involvement, whereas in many collectivistic communities extended family or elders intervene to mediate *before* dyadic separation, and couples may loop backward toward repair rather than progressing linearly.",
        markScheme: [
          {
            point: "Maps Stage A (Intrapsychic — private brooding) and Stage B (Dyadic — direct confrontation) accurately.",
            keywords: ["intrapsychic", "dyadic", "private", "confrontation"],
          },
          {
            point: "Maps Stage C (Social — public announcement/network restructuring) accurately.",
            keywords: ["social phase", "going public", "alliances"],
          },
          {
            point: "Maps Stage D (Grave-Dressing — coherent face-saving closure narrative) accurately.",
            keywords: ["grave-dressing", "face-saving", "closure"],
          },
          {
            point: "Explains the Perspective cultural critique: assumes an individualistic Dyadic-before-Social script, whereas collectivistic extended family/elders often mediate earlier and couples may loop backward.",
            keywords: ["individualistic", "elders", "mediate", "loop backward"],
          },
        ],
        commonError:
          "Swapping the Social and Grave-Dressing phases, or stating the model is culturally biased without explaining *which* specific phase ordering clashes with collectivistic family mediation.",
      },
      {
        id: "5-context-human-relationships-p3-q07",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "prosocial-bystander-altruism",
        strategy: "Kin selection (Hamilton/Madsen) & Reciprocal altruism (Trivers)",
        marks: 4,
        question:
          "Explain how evolutionary psychology accounts for costly helping toward both **genetic relatives** (**Hamilton's rule**, **Madsen et al., 2007**) and **unrelated individuals** (**Trivers's reciprocal altruism**), noting one sociocultural nuance observed by Madsen et al.",
        hints: [
          "State Hamilton's inequality {{rB > C}} clearly with exact relatedness coefficients (0.5, 0.25, 0.125) and summarise Madsen et al.'s UK/Zulu wall-sit results.",
          "Explain Trivers's (1971) three conditions enabling non-kin cooperation, then note Madsen et al.'s unexpected finding regarding women's unrelated close friends.",
        ],
        modelAnswer:
          "Evolutionary theory explains kin helping through Hamilton's (1964) rule, {{rB > C}}, where natural selection favours costly altruism whenever genetic relatedness ({{r = 0.5}} for full siblings/parents, {{0.25}} for half-siblings/grandparents/aunts, {{0.125}} for first cousins) multiplied by recipient reproductive benefit exceeds actor cost, boosting inclusive fitness. Madsen et al. (2007) supported this cross-culturally: both UK and South African (Zulu) participants held a painful ski wall-sit longer as genetic relatedness rose. For genetically unrelated strangers ({{r = 0}}), Trivers (1971) proposed reciprocal altruism—costly helping evolves when partners interact repeatedly, remember past favours, and detect cheaters so long-term mutual gains surpass short-term costs. Importantly, Madsen et al. also observed that women endured substantial pain to earn rewards for close unrelated friends, highlighting biological–sociocultural interaction rather than rigid genetic determinism.",
        markScheme: [
          {
            point: "Explains Hamilton's rule ({{rB > C}}) and inclusive fitness accurately with exact relatedness coefficients ({{0.5}}, {{0.25}}, {{0.125}}).",
            keywords: ["inclusive fitness", "0.5", "0.25", "0.125"],
          },
          {
            point: "Summarises Madsen et al.'s (2007) cross-cultural evidence (UK and Zulu participants held painful wall-sits longer as relatedness increased).",
            keywords: ["zulu", "wall-sit", "painful", "cross-culturally"],
          },
          {
            point: "Explains Trivers's (1971) reciprocal altruism for non-kin (repeated interaction, memory of past favours, cheater detection yielding net long-term gain).",
            keywords: ["repeatedly", "cheaters", "past favours", "long-term"],
          },
          {
            point: "Notes Madsen et al.'s sociocultural nuance: women also showed high endurance for close unrelated friends, demonstrating biological–sociocultural interaction.",
            keywords: ["close unrelated friends", "determinism", "interaction"],
          },
        ],
        commonError:
          "Assigning the wrong coefficient of relatedness (such as {{r = 0.5}} for grandparents or half-siblings) or claiming evolutionary psychology cannot explain helping toward non-relatives.",
      },
      {
        id: "5-context-human-relationships-p3-q08",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Apply",
        guideRef: "prosocial-bystander-altruism",
        strategy: "Applying Latané & Darley + Piliavin to campus active bystander intervention",
        marks: 4,
        question:
          "**Vignette:** On a busy campus walkway, a student drops heavy medical folders and clutches their twisted ankle while twelve passers-by glance over and keep walking. A trained peer mentor steps in, makes direct eye contact with one witness, and states firmly, *'You in the green backpack — please call campus security while I check their ankle.'* The bystander immediately phones security.\n\nUsing **Latané & Darley's (1970)** 5-step model and **Piliavin's Arousal–Cost–Reward Model**, explain why passers-by initially hesitated and why the mentor's directive succeeded.",
        hints: [
          "Diagnose Steps 2 and 3 of Latané & Darley's model in the twelve passers-by (ambiguity + {{1/12}} shared responsibility).",
          "Apply Piliavin's cost–reward calculus (cost of helping vs cost of not helping) to explain why being singled out directly triggered immediate compliance.",
        ],
        modelAnswer:
          "Initially, passers-by hesitated at Steps 2 and 3 of Latané & Darley's (1970) cascade: watching eleven calm walkers induced pluralistic ignorance (wondering if the fall was minor), while twelve witnesses diluted each individual's felt duty to roughly {{1/12}} via diffusion of responsibility. Under Piliavin's Arousal–Cost–Reward Model, busy commuters also weighed the perceived helping costs (time delay, embarrassment) as higher than the anonymous low guilt of walking past. The mentor's explicit directive defeated both cognitive bottlenecks simultaneously: publicly labelling the injury removed ambiguity (breaking pluralistic ignorance), while pointing to the specific witness converted {{1/12}} into {{1/1}} personal responsibility (eliminating diffusion). Simultaneously, direct eye contact and public accountability sharply raised the psychological cost of not helping (guilt and social blame) while giving a simple, low-cost task (phoning security), making immediate compliance the fastest way to resolve unpleasant arousal.",
        markScheme: [
          {
            point: "Applies Step 2 pluralistic ignorance and Step 3 diffusion of responsibility ({{1/12}}) to explain initial crowd hesitation.",
            keywords: ["pluralistic ignorance", "diffusion of responsibility", "1/12", "ambiguity"],
          },
          {
            point: "Applies Piliavin's cost–reward trade-off to initial inaction (perceived time/embarrassment cost of helping vs low anonymous cost of ignoring).",
            keywords: ["time delay", "embarrassment", "cost of ignoring", "guilt"],
          },
          {
            point: "Explains how the mentor's directive broke Latané & Darley's barriers (removed ambiguity and converted shared duty into {{1/1}} personal responsibility).",
            keywords: ["1/1", "removed ambiguity", "bottlenecks", "eliminating diffusion"],
          },
          {
            point: "Explains how singling out the bystander shifted Piliavin's balance (sharply raised public blame/cost of not helping while clarifying a low-cost phone task).",
            keywords: ["accountability", "social blame", "low-cost", "unpleasant arousal"],
          },
        ],
        commonError:
          "Naming only diffusion of responsibility while omitting pluralistic ignorance or failing to map *both* sides of Piliavin's cost–reward equation onto the mentor's directive.",
      },
      {
        id: "5-context-human-relationships-p3-q09",
        kind: "written",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "attraction-biological-cognitive-social",
        strategy: "Evaluating cognitive attraction models via Measurement & Causality",
        marks: 5,
        question:
          "Evaluate **Walster et al.'s (1966)** computer dance study alongside the **matching hypothesis** (**Murstein, 1972; Feingold, 1988**) and **Montoya et al.'s (2008)** similarity–attraction meta-analysis, referring explicitly to **Measurement** and **Causality**.",
        hints: [
          "Contrast Walster's zero-rejection dance outcome with real-world matching (Murstein/Feingold), explaining *why* rejection risk changes partner choices.",
          "Include Montoya et al.'s crucial distinction between *actual* and *perceived* similarity (Byrne's cognitive consistency).",
          "Evaluate explicitly through Measurement (artificial university dance / self-report scales / WEIRD bias) and Causality (correlational couple data vs bidirectional liking).",
        ],
        modelAnswer:
          "In Walster et al.'s (1966) computer dance field experiment, physical attractiveness overwhelmingly predicted initial desire regardless of a participant's own looks because partners were pre-assigned, removing fear of rejection. Real-world follow-ups (Murstein, 1972; Feingold, 1988) reconciled this discrepancy through the matching hypothesis: when courtship carries genuine emotional rejection risk, people pair with partners of broadly comparable physical and social desirability to balance ideals against likely reciprocation. Complementing attractiveness, Byrne (1971) and Montoya et al.'s (2008) meta-analysis showed that attitude similarity promotes liking through consensual validation and cognitive consistency—and once bonds form, *perceived* similarity predicts satisfaction far more strongly than objective actual similarity. Evaluating Measurement, Walster's single-evening university dance lacked ecological validity for long-term courtship and relied on a WEIRD student sample, while couple surveys suffer from self-report bias. Evaluating Causality, correlational studies of existing couples cannot cleanly determine whether perceived similarity causes love or whether loving a partner leads people to assume shared views bidirectionally.",
        markScheme: [
          {
            point: "Explains Walster et al.'s (1966) finding accurately (physical attractiveness dominated initial desire when pre-assigned dates removed rejection risk).",
            keywords: ["pre-assigned", "physical attractiveness", "initial desire", "fear of rejection"],
          },
          {
            point: "Reconciles Walster with the matching hypothesis (Murstein/Feingold): real-world rejection risk leads couples to balance desirability against likely reciprocation.",
            keywords: ["reciprocation", "social desirability", "comparable", "emotional rejection"],
          },
          {
            point: "Integrates Byrne/Montoya's similarity–attraction findings, distinguishing *perceived* vs actual similarity and cognitive consistency.",
            keywords: ["perceived", "consensual validation", "cognitive consistency", "objective"],
          },
          {
            point: "Evaluates Measurement explicitly (low ecological validity of a single-evening dance, WEIRD student sampling, self-report limits).",
            keywords: ["ecological validity", "weird", "self-report", "single-evening"],
          },
          {
            point: "Evaluates Causality explicitly (correlational couple data cannot separate whether perceived similarity drives liking or loving inflates assumed similarity bidirectionally).",
            keywords: ["correlational", "bidirectionally", "assume shared views", "cleanly determine"],
          },
        ],
        commonError:
          "Claiming Walster et al. (1966) *confirmed* the matching hypothesis directly—in fact, Walster's dance failed to show matching because dates were pre-assigned without rejection risk!",
      },
      {
        id: "5-context-human-relationships-p3-q10",
        kind: "written",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "prosocial-bystander-altruism",
        strategy: "Evaluating bystander apathy claims via Measurement & Perspective",
        marks: 6,
        question:
          "**Vignette:** A city transport authority cites Darley & Latané's (1968) 31% six-person helping rate to argue that crowded commuter stations make bystander help almost impossible without armed guards.\n\nUsing **Piliavin, Rodin & Piliavin (1969)**, **Levine et al. (2001)**, and **Philpot et al. (2020)**, evaluate the authority's claim through the FA2027 Core Concepts of **Measurement** and **Perspective**.",
        hints: [
          "Critique over-generalising Darley & Latané's isolated, non-visual laboratory intercom cubicles (**Measurement** / ecological validity).",
          "Use Piliavin's subway findings (95% cane vs 50% drunk, NO diffusion in crowds) and Philpot et al.'s 90.9% real CCTV intervention rate (rising collective probability with crowd size).",
          "Incorporate Levine et al.'s (2001) 23-city cultural findings (*simpatía* and economic pace) to show **Perspective** (sociocultural context alongside cognitive appraisal).",
        ],
        modelAnswer:
          "The transport authority's fatalistic claim over-generalises a highly artificial laboratory paradigm, revealing critical Measurement and Perspective limitations. First, in Darley & Latané's (1968) intercom seizure experiment, helping fell from 85% (alone) to 31% (6-person group) because witnesses sat isolated in separate cubicles unable to see the victim or coordinate with peers—maximising anonymous diffusion of responsibility at the expense of ecological validity (Measurement). Second, in a setting far closer to commuter stations, Piliavin, Rodin & Piliavin (1969) staged 103 unambiguous NYC subway collapses and observed 95% helping for ill cane victims (versus 50% for drunk victims) with *no* diffusion of responsibility in larger carriages, because face-to-face visibility elevated arousal and the psychological cost of non-intervention (though Piliavin's covert method sacrificed informed consent and debriefing). Third, Philpot et al. (2020) analysed real CCTV footage of 219 public conflicts across the UK, Netherlands, and South Africa, finding at least one bystander intervened in 90.9% of incidents—and larger crowds actually *increased* collective intervention likelihood. Fourth, through the Core Concept of Perspective, Levine et al. (2001) demonstrated across 23 cities that stranger helping ranged from 93% (Rio de Janeiro) to 40% (Kuala Lumpur), moderated strongly by cultural norms of simpatía and economic pace rather than crowd size alone. Therefore, while crowded stations may see lower intervention toward stigmatised victims (like Piliavin's drunk condition) or in hurried cities, real-world public bystanders intervene reliably when emergencies are clear and visible.",
        markScheme: [
          {
            point: "Critiques applying Darley & Latané (1968) directly to stations on Measurement grounds (artificial isolated intercom cubicles lacked face-to-face visibility and ecological validity).",
            keywords: ["cubicles", "ecological validity", "85%", "isolated"],
          },
          {
            point: "Counters with Piliavin et al. (1969) accurately (95% cane vs 50% drunk across 103 subway trials; NO diffusion in larger crowds due to visible arousal/cost-reward).",
            keywords: ["95%", "50%", "no diffusion", "103"],
          },
          {
            point: "Notes a nuanced evaluation of Piliavin (e.g., stigmatised drunk victims received less help, or covert field ethics lacked consent/debriefing).",
            keywords: ["stigmatised", "informed consent", "debriefing", "drunk"],
          },
          {
            point: "Applies Philpot et al. (2020) CCTV evidence accurately (219 real conflicts across 3 countries, 90.9% intervention, collective odds rose with crowd size).",
            keywords: ["90.9%", "219", "collective", "south africa"],
          },
          {
            point: "Applies Levine et al. (2001) via Perspective (23 cities, 93% Rio to 40% Kuala Lumpur driven by simpatía and slower economic pace).",
            keywords: ["93%", "40%", "simpatía", "economic pace"],
          },
          {
            point: "Reaches a balanced evaluative judgement showing when crowds help vs hesitate (unambiguous visibility boosts help, whereas stigma or urban rush can dampen it).",
            keywords: ["fatalistic", "over-generalises", "hurried", "reliably"],
          },
        ],
        commonError:
          "Citing Piliavin et al. (1969) as supporting diffusion of responsibility in crowds, or failing to contrast *individual* probability in labs with *collective* intervention rates in Philpot et al. (2020).",
      },
    ],
  },

  // =========================================================================
  // WRITTEN PAPER 4 (p4): Prejudice, Interventions, Methodology & HL Extensions (10 Qs)
  // =========================================================================
  {
    id: "5-context-human-relationships-p4",
    title: "Written Paper 4: Prejudice, Interventions, Methodology & HL Extensions",
    level: "HL",
    questions: [
      {
        id: "5-context-human-relationships-p4-q01",
        kind: "written",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "prejudice-stereotyping-conflict",
        strategy: "Separating cognitive, affective & behavioural dimensions of bias",
        marks: 3,
        question:
          "Distinguish clearly among **stereotype**, **prejudice**, and **discrimination**, illustrating all three with one coherent workplace or school example.",
        hints: [
          "Anchor each term to its psychological dimension: cognitive schema/belief, affective attitude, and behavioural action.",
          "Show how all three appear in one connected real-world scenario (e.g., hiring or assigning school roles).",
        ],
        modelAnswer:
          "A stereotype is a cognitive schema or generalised belief held about members of a social group; for example, assuming that older job applicants are slow to learn digital software. Prejudice is an affective attitude—typically negative emotional dislike or resentment—such as a hiring manager feeling irritated and dismissive toward older candidates. Discrimination is unfair behavioural treatment directed at group members, such as rejecting an equally qualified 58-year-old applicant from interview shortlists purely due to age.",
        markScheme: [
          {
            point: "Defines stereotype accurately as a cognitive schema/generalised belief with a fitting illustrative example.",
            keywords: ["cognitive schema", "belief", "digital software", "assuming"],
          },
          {
            point: "Defines prejudice accurately as an affective (usually negative) attitude/feeling with a linked example.",
            keywords: ["affective attitude", "dislike", "resentment", "irritated"],
          },
          {
            point: "Defines discrimination accurately as unfair behavioural action/treatment with a linked example.",
            keywords: ["behavioural", "unfair", "rejecting", "shortlists"],
          },
        ],
        commonError:
          "Defining prejudice as an action (confusing it with discrimination) or failing to anchor stereotype to *cognitive* schemas and prejudice to *affective* attitudes.",
      },
      {
        id: "5-context-human-relationships-p4-q02",
        kind: "written",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "prejudice-stereotyping-conflict",
        strategy: "Illusory correlation mechanism in Hamilton & Gifford (1976)",
        marks: 3,
        question:
          "Explain how **Hamilton & Gifford's (1976)** experiment demonstrated that stereotypes can form through **illusory correlation** even when majority and minority groups show identical proportions of negative behaviour.",
        hints: [
          "Cite the exact statement counts and matching negative percentages for majority Group A (26 statements) and minority Group B (13 statements).",
          "Explain the cognitive mechanism of *shared distinctiveness* (doubly infrequent categories encoded more vividly in memory).",
        ],
        modelAnswer:
          "Hamilton & Gifford (1976) presented participants with 39 statements about two fictional groups with zero prior rivalry: 26 about majority Group A (18 positive, 8 negative) and 13 about minority Group B (9 positive, 4 negative). Crucially, both groups exhibited the exact same 30.8% rate of negative actions. Nevertheless, participants systematically over-recalled Group B's negative deeds and rated Group B less favourably because two statistically infrequent events—minority group membership and undesirable behaviour—are doubly distinctive, attracting heightened attention and stronger memory encoding purely via normal cognitive heuristics (Bias).",
        markScheme: [
          {
            point: "Accurately describes the stimulus structure (26 statements for majority Group A: 18+/8−; 13 for minority Group B: 9+/4−).",
            keywords: ["26", "13", "18 positive", "4 negative"],
          },
          {
            point: "Highlights mathematical parity (both groups shared an identical 30.8% negative-behaviour rate with no prior rivalry).",
            keywords: ["30.8%", "fictional", "zero prior", "exact same"],
          },
          {
            point: "Explains the cognitive distinctiveness mechanism (co-occurring rare group + rare negative act attracts deeper encoding and inflated recall).",
            keywords: ["doubly distinctive", "infrequent", "encoding", "over-recalled"],
          },
        ],
        commonError:
          "Claiming Group B actually committed a higher percentage of bad actions, or attributing the stereotype to intergroup competition when both groups were completely fictional.",
      },
      {
        id: "5-context-human-relationships-p4-q03",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Compare",
        guideRef: "prejudice-stereotyping-conflict",
        strategy: "Comparing SIT (Tajfel & Turner) vs RCT (Sherif) at Robbers Cave",
        marks: 4,
        question:
          "Compare **Tajfel & Turner's (1979) Social Identity Theory** and **Sherif et al.'s (1961) Realistic Conflict Theory** as explanations for how intergroup hostility unfolded in the Robbers Cave field experiment.",
        hints: [
          "Identify one clear similarity (both explain how group boundaries fuel in-group favouritism and out-group derogation).",
          "Contrast what each theory claims is *necessary*: bare social categorisation & positive distinctiveness (SIT, explaining Stage 1 insults) vs zero-sum competition for scarce resources (RCT, explaining Stage 2 escalation).",
        ],
        modelAnswer:
          "Both Social Identity Theory (SIT) and Realistic Conflict Theory (RCT) explain how group membership generates in-group favouritism and out-group derogation rather than attributing prejudice solely to individual personality traits. However, they differ sharply over what triggers hostility. SIT (Tajfel & Turner, 1979) argues that mere social categorisation into 'us' versus 'them' motivates positive distinctiveness and out-group homogeneity to boost self-esteem—which uniquely explains why the Eagles and Rattlers began trading derogatory names in Stage 1 as soon as they merely *heard* another group existed, before any contest started. By contrast, RCT (Sherif et al., 1961) argues that overt conflict is driven by zero-sum competition for scarce resources, accounting for the dramatic Stage 2 escalation into cabin raids, flag burning, and violence once the trophy and pocket knives were at stake. Consequently, SIT explains the initial spark of bias while RCT explains its severe competitive escalation and resolution via superordinate goals.",
        markScheme: [
          {
            point: "Identifies a valid similarity between SIT and RCT (both explain group-level in-group favouritism and out-group derogation).",
            keywords: ["both", "in-group favouritism", "derogation", "group membership"],
          },
          {
            point: "Explains SIT's core mechanism (bare social categorisation, positive distinctiveness/self-esteem, out-group homogeneity) linked to early Stage 1 insults before competition.",
            keywords: ["categorisation", "positive distinctiveness", "stage 1", "heard"],
          },
          {
            point: "Explains RCT's core mechanism (zero-sum competition over scarce prizes—trophy and pocket knives) linked to severe Stage 2 raids/flag burning.",
            keywords: ["zero-sum", "scarce", "pocket knives", "stage 2"],
          },
          {
            point: "Synthesises their complementary explanatory scope (SIT accounts for minimal initial bias; RCT accounts for intense competitive escalation and superordinate-goal resolution).",
            keywords: ["initial spark", "escalation", "superordinate", "complementary"],
          },
        ],
        commonError:
          "Writing two isolated summaries without explicitly comparing similarities/differences, or forgetting that subtle hostility began in Stage 1 *before* Stage 2 competition.",
      },
      {
        id: "5-context-human-relationships-p4-q04",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "prejudice-stereotyping-conflict",
        strategy: "Cognitive mechanism of stereotype threat & publication bias critique",
        marks: 4,
        question:
          "Explain how **stereotype threat** (**Steele & Aronson, 1995**) depressed verbal test performance via a **cognitive** mechanism, and evaluate the robustness of this effect using **Flore & Wicherts's (2015)** meta-analytic critique (**Bias**).",
        hints: [
          "Contrast Steele & Aronson's diagnostic vs non-diagnostic framing conditions while noting that prior SAT ability was statistically controlled.",
          "Name the specific limited-capacity cognitive resource depleted by threat-induced worry, then discuss Flore & Wicherts's funnel-plot / publication-bias findings.",
        ],
        modelAnswer:
          "In Steele & Aronson's (1995) Stanford experiment (controlling for prior SAT scores), African American undergraduates underperformed relative to White peers when a difficult verbal GRE test was framed as diagnostic of intellectual ability, yet matched White peers when the identical items were framed as a non-diagnostic problem-solving task. Cognitively, fearing that poor performance might confirm a salient negative group stereotype triggers intrusive worry and hyper-vigilant self-monitoring, which consumes limited working-memory capacity needed for complex verbal reasoning. However, evaluating through the FA2027 Core Concept of Bias, Flore & Wicherts's (2015) meta-analysis of stereotype threat in girls' mathematics detected funnel-plot asymmetry favouring small studies with large effects—evidence of publication bias (null findings remaining unpublished). Consequently, while the working-memory mechanism is well-supported in controlled labs, real-world classroom effects appear smaller and more context-dependent than early studies implied.",
        markScheme: [
          {
            point: "Accurately summarises Steele & Aronson's (1995) diagnostic vs non-diagnostic manipulation and performance gap (controlling for prior SAT scores).",
            keywords: ["diagnostic", "non-diagnostic", "sat", "matched"],
          },
          {
            point: "Explains the cognitive mechanism: intrusive worry and self-monitoring deplete limited working-memory capacity needed for complex reasoning.",
            keywords: ["working-memory", "working memory", "intrusive worry", "self-monitoring"],
          },
          {
            point: "Cites Flore & Wicherts's (2015) meta-analytic evidence accurately (funnel-plot asymmetry indicating publication bias / unpublished null results).",
            keywords: ["funnel-plot", "publication bias", "asymmetry", "unpublished"],
          },
          {
            point: "Draws a nuanced evaluative conclusion: real-world classroom stereotype-threat effects are likely smaller and more context-dependent than controlled laboratory estimates.",
            keywords: ["classroom", "smaller", "context-dependent", "laboratory"],
          },
        ],
        commonError:
          "Claiming students in the diagnostic condition consciously believed the stereotype or lacked verbal skill, or forgetting to link Flore & Wicherts (2015) specifically to publication bias.",
      },
      {
        id: "5-context-human-relationships-p4-q05",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "prejudice-stereotyping-conflict",
        strategy: "Evaluating Contact Hypothesis via Pettigrew & Tropp + Aronson",
        marks: 5,
        question:
          "Evaluate **Allport's (1954) Contact Hypothesis** using **Pettigrew & Tropp's (2006)** meta-analysis and **Aronson's (1978) Jigsaw Classroom**, explaining both *how* contact produces **Change** and one real-world limitation outside the classroom.",
        hints: [
          "State all four of Allport's optimal conditions (E-C-I-S) accurately.",
          "Include Pettigrew & Tropp's scope (515 studies, >250,000 participants, {{r = -0.21}}), their refinement (facilitating rather than strictly necessary), and the two emotional mediators (reduced anxiety, increased empathy).",
          "Use Aronson's Austin schools Jigsaw evaluation as applied support, then critique structural/societal limits beyond school walls.",
        ],
        modelAnswer:
          "Allport (1954) proposed that intergroup contact most effectively reduces prejudice under four optimal conditions: equal status, common goals, intergroup cooperation (interdependence), and institutional or authority support. Pettigrew & Tropp's (2006) landmark meta-analysis of 515 studies (>250,000 participants) strongly validated this model, finding a reliable overall negative correlation ({{r = -0.21}}) between contact and prejudice across diverse target groups. Crucially, they refined Allport's theory by showing that while meeting all four conditions produces the strongest Change, contact still yields modest reductions even when not every condition is met—operating primarily (as their 2008 follow-up meta-analysis showed) by lowering intergroup anxiety and boosting empathy. In applied education, Aronson's (1978) Jigsaw Classroom in newly desegregated Austin, Texas schools operationalised all four conditions by giving every member of diverse 5–6 student teams one indispensable lesson piece needed for everyone's exam; this lowered ethnic stereotyping, improved empathy, and raised minority test scores without harming majority grades. Nevertheless, a major real-world limitation is ecological scalability: outside structured classrooms, systemic economic inequality, residential segregation, and unequal workplace status frequently violate equal status and re-ignite intergroup hostility.",
        markScheme: [
          {
            point: "Names all four of Allport's optimal conditions accurately (equal status, common goals, intergroup cooperation, institutional/authority support).",
            keywords: ["equal status", "common goals", "intergroup cooperation", "institutional"],
          },
          {
            point: "Cites Pettigrew & Tropp's (2006) meta-analytic evidence (515 studies, >250,000 participants, {{r = -0.21}}) and notes that all four conditions facilitate strongest Change yet partial gains still occur.",
            keywords: ["515", "-0.21", "modest", "250,000"],
          },
          {
            point: "Explains *how* contact creates Change via emotional mediators: reduced intergroup anxiety and boosted empathy.",
            keywords: ["intergroup anxiety", "empathy", "mediators"],
          },
          {
            point: "Evaluates applied validity using Aronson's (1978) Jigsaw Classroom (indispensable piece in Austin schools; reduced stereotyping and raised minority scores without hurting majority performance).",
            keywords: ["austin", "indispensable", "minority", "majority"],
          },
          {
            point: "Identifies a substantive real-world limitation outside the classroom (systemic inequality, residential segregation, or status hierarchies re-igniting prejudice).",
            keywords: ["systemic", "segregation", "hierarchies", "scalability"],
          },
        ],
        commonError:
          "Describing Allport's hypothesis as simply 'bringing groups together' without all four conditions, or misreading {{r = -0.21}} as showing contact failed.",
      },
      {
        id: "5-context-human-relationships-p4-q06",
        kind: "written",
        difficulty: "core",
        level: "HL",
        commandTerm: "Analyse",
        guideRef: "attraction-biological-cognitive-social",
        strategy: "HL Culture Extension: Eagly & Wood + Gupta & Singh vs Western Bias",
        marks: 5,
        question:
          "**HL Culture Extension:** Analyse how **Eagly & Wood's (1999)** reanalysis of **Buss's (1989)** 37-culture mate-preference dataset and **Gupta & Singh's (1982)** Jaipur marriage study challenge universalist Western assumptions (**Bias** & **Perspective**), while noting one **Measurement** limitation of cross-cultural self-report scales.",
        hints: [
          "Contrast Buss's evolutionary interpretation of sex differences across 10,047 participants with Eagly & Wood's UN gender-equality structural reanalysis.",
          "Explain how Gupta & Singh's Jaipur love trajectories challenge Western individualistic scripts assuming romantic passion must precede marriage.",
          "Identify imposed etic measurement bias (e.g., applying US-built Rubin's scales or Hatfield's Passionate Love Scale unchanged across cultures) alongside cross-sectional limits.",
        ],
        modelAnswer:
          "Both Eagly & Wood (1999) and Gupta & Singh (1982) demonstrate through the HL Culture extension and FA2027 Core Concepts of Bias and Perspective that human mate selection and marital love are deeply shaped by sociocultural structures rather than Western or biological universals alone. First, while Buss (1989) surveyed 10,047 participants across 37 cultures and interpreted average sex gaps (men favouring youth/looks; women favouring earning potential) as evolved universal modules, Eagly & Wood (1999) reanalysed the exact same dataset against UN gender-equality indices and revealed that those sex differences shrank sharply in more gender-equal nations—showing structural economic power moderates mate criteria. Second, Gupta & Singh (1982) surveyed 50 Jaipur couples and found that while love-marriage scores started higher in Year 1 and declined, arranged-marriage scores began lower and surpassed autonomous couples after Year 5, challenging the ethnocentric Western assumption that intense romantic passion must precede lasting marital love. However, evaluating Measurement exposes a major flaw: applying US-developed instruments such as Rubin's Loving and Liking Scales unchanged in India risks imposed etic bias, because Western passion-focused items may miss indigenous emic meanings of love rooted in duty and family harmony (compounded in Gupta & Singh by cross-sectional cohort and survivorship confounds).",
        markScheme: [
          {
            point: "Summarises Buss's (1989) 37-culture sex-difference findings accurately (10,047 participants; youth/physical cues vs earning potential).",
            keywords: ["10,047", "earning potential", "youth", "modules"],
          },
          {
            point: "Analyses Eagly & Wood's (1999) challenge: sex gaps narrowed sharply in more gender-equal nations, highlighting sociocultural power structures over rigid evolutionary determinism.",
            keywords: ["gender-equality", "gender-equal", "shrank", "economic power"],
          },
          {
            point: "Analyses Gupta & Singh's (1982) Jaipur findings (arranged-marriage love scores started lower and surpassed love marriages after Year 5), challenging Western Bias.",
            keywords: ["50 jaipur", "year 5", "ethnocentric", "arranged-marriage"],
          },
          {
            point: "Identifies imposed etic measurement bias precisely (exporting US scales like Rubin's unchanged misses culturally specific emic meanings like duty/family harmony).",
            keywords: ["imposed etic", "rubin", "emic", "family harmony"],
          },
          {
            point: "Notes an additional design limit reinforcing Measurement caution (Gupta & Singh's cross-sectional cohort and survivorship confounds).",
            keywords: ["cross-sectional", "cohort", "survivorship"],
          },
        ],
        commonError:
          "Claiming Eagly & Wood proved sex differences disappeared completely in every country, or praising Gupta & Singh without flagging imposed etic scales and cross-sectional design flaws.",
      },
      {
        id: "5-context-human-relationships-p4-q07",
        kind: "written",
        difficulty: "core",
        level: "HL",
        commandTerm: "Apply",
        guideRef: "maintenance-communication-breakdown",
        strategy: "HL Motivation (SDT) + Gottman communication antidotes applied to vignette",
        marks: 5,
        question:
          "**HL Motivation & Communication Vignette:** During a 15-minute coaching session, a couple logs 10 positive and 5 negative interactions. Partner A repeatedly apologises purely out of guilt and fear of triggering anger, while Partner B's heart rate climbs above 105 bpm and he shuts down silently whenever finances are raised.\n\nApply **Gottman's Love Lab research** (including specific antidotes) and **Deci & Ryan's Self-Determination Theory** (HL Motivation) to diagnose both dynamics and explain how coaching can foster healthy **Change**.",
        hints: [
          "Compute the couple's positivity ratio ({{10 : 5 = 2 : 1}}) against Gottman's {{5 : 1}} benchmark, and diagnose Partner B's physiological arousal + silent shutdown.",
          "Explain Partner A's guilt-driven compliance using Deci & Ryan's Self-Determination Theory (controlled motivation vs autonomous relatedness/autonomy needs).",
          "Recommend concrete Gottman antidotes (20-minute self-soothing break, gentle start-ups, appreciation) paired with autonomy-supportive dialogue.",
        ],
        modelAnswer:
          "First, Gottman & Levenson's (1992, 2000) observational benchmarks flag elevated breakdown risk: 10 positive versus 5 negative interactions yields a {{2 : 1}} positivity ratio, well below the {{5 : 1}} stability threshold required during conflict. Second, Partner B's spike above 105 bpm followed by total silent withdrawal operationalises stonewalling driven by physiological flooding, which blocks active listening and problem-solving. Third, applying Deci & Ryan's Self-Determination Theory (HL Motivation), Partner A's repeated apologising reflects externally controlled, guilt-driven compliance rather than autonomous responsiveness; because it frustrates core psychological needs for autonomy and authentic relatedness, it breeds hidden resentment rather than genuine accommodation. To produce durable Change, coaching should combine Gottman's behavioural antidotes—instituting a structured 20-minute physiological self-soothing break whenever Partner B floods, paired with gentle start-ups and daily appreciation to rebuild toward {{5 : 1}}—with autonomy-supportive communication where both partners express financial needs freely without guilt or coercion.",
        markScheme: [
          {
            point: "Calculates and evaluates the couple's positivity ratio ({{10 : 5 = 2 : 1}}) as well below Gottman's {{5 : 1}} stability benchmark.",
            keywords: ["2 : 1", "5 : 1", "below", "threshold"],
          },
          {
            point: "Correctly diagnoses Partner B's elevated heart rate and silent shutdown as stonewalling linked to physiological flooding.",
            keywords: ["stonewalling", "physiological flooding", "silent withdrawal"],
          },
          {
            point: "Applies Deci & Ryan's Self-Determination Theory to Partner A: controlled, guilt-driven compliance thwarts autonomy and relatedness needs, fostering resentment.",
            keywords: ["controlled", "autonomy", "relatedness", "resentment"],
          },
          {
            point: "Proposes Gottman's specific physiological antidote (20-minute self-soothing break for stonewalling plus gentle start-ups/appreciation to rebuild positivity).",
            keywords: ["20-minute", "self-soothing", "gentle start-ups", "appreciation"],
          },
          {
            point: "Integrates SDT into the Change plan by fostering autonomous, non-coercive mutual responsiveness rather than fear-based compliance.",
            keywords: ["autonomy-supportive", "coercion", "freely", "autonomous responsiveness"],
          },
        ],
        commonError:
          "Diagnosing Partner B's silence as defensiveness instead of stonewalling, or forgetting to link Partner A's guilt-driven apologies to frustrated *autonomy* and *relatedness* needs under SDT.",
      },
      {
        id: "5-context-human-relationships-p4-q08",
        kind: "written",
        difficulty: "core",
        level: "HL",
        commandTerm: "Analyse",
        guideRef: "prejudice-stereotyping-conflict",
        strategy: "HL Technology: Echo chambers, cognitive bias & missing Allport conditions",
        marks: 5,
        question:
          "**HL Technology Extension:** Analyse why algorithmic social-media feeds often intensify **illusory correlation**, **out-group homogeneity**, and intergroup polarisation even when users occasionally scroll past posts from political or cultural out-groups, linking explicitly to **Allport's four optimal contact conditions**.",
        hints: [
          "Explain what kind of out-group content engagement algorithms disproportionately surface (outrageous, extreme rare behaviour).",
          "Connect rare/extreme out-group posts to Hamilton & Gifford's illusory correlation and Tajfel & Turner's out-group homogeneity.",
          "Show explicitly how passive online scrolling violates Allport's E-C-I-S conditions (common goals, interdependence, equal-status norms, institutional moderation).",
        ],
        modelAnswer:
          "Social-media feeds optimised for watch-time and engagement systematically amplify sensational, outrage-provoking out-group posts while filtering users into ideological echo chambers. Cognitively, because extreme hostile statements from a less familiar out-group combine two statistically rare, vivid elements, they fuel Hamilton & Gifford's (1976) illusory correlation—leading users to overestimate how common extremism is across the entire out-group. Simultaneously, seeing only extreme out-group exemplars while interacting with varied friends inside one's own echo chamber reinforces Tajfel & Turner's (1979) out-group homogeneity effect ('they all think identically'). Crucially, occasional passive scrolling past rival posts fails to reduce bias because it violates Allport's (1954) four optimal contact conditions: there are no common goals, zero non-competitive intergroup cooperation (comment threads reward performative zero-sum mockery rather than interdependence), undermined equal-status dialogue under algorithmic amplification, and weak institutional/authority support for respectful equality. Just as unstructured mere contact sparked food fights at Sherif's Robbers Cave, competitive algorithmic exposure deepens anxiety and polarisation rather than building Pettigrew & Tropp's empathy mediator.",
        markScheme: [
          {
            point: "Explains the HL Technology mechanism: engagement-maximising algorithms amplify sensational/extreme out-group content inside ideological echo chambers.",
            keywords: ["engagement", "echo chambers", "sensational", "outrage"],
          },
          {
            point: "Applies Hamilton & Gifford's (1976) illusory correlation accurately (pairing an unfamiliar/minority out-group with rare extreme hostility biases memory).",
            keywords: ["hamilton", "rare", "overestimate", "extremism"],
          },
          {
            point: "Applies Tajfel & Turner's (1979) out-group homogeneity accurately (extreme exemplars make the out-group seem uniform relative to diverse in-group feeds).",
            keywords: ["tajfel", "uniform", "exemplars", "identically"],
          },
          {
            point: "Maps missing Allport optimal conditions explicitly (no common goals, competitive mockery instead of cooperation/interdependence, weak institutional norms/equal status).",
            keywords: ["common goals", "interdependence", "institutional", "equal-status"],
          },
          {
            point: "Draws a sharp synthesis linking online exposure to Sherif's failed mere contact (Stage 3a) and blocked empathy/anxiety mediators (Pettigrew & Tropp).",
            keywords: ["mere contact", "robbers cave", "pettigrew", "empathy"],
          },
        ],
        commonError:
          "Assuming any cross-group exposure online counts as Allport's Contact Hypothesis and automatically lowers prejudice, ignoring that engagement algorithms structurally mimic zero-sum competition and mere contact.",
      },
      {
        id: "5-context-human-relationships-p4-q09",
        kind: "written",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Evaluate",
        guideRef: "attraction-biological-cognitive-social",
        strategy: "Comparing Causality & Measurement across Fisher, Scheele & Gottman",
        marks: 6,
        question:
          "**Causality & Methodology:** Compare the **Causality** and **Measurement** trade-offs of **Fisher et al. (2005)** (fMRI), **Scheele et al. (2012)** (double-blind intranasal oxytocin), and **Gottman & Levenson (1992)** (structured Love Lab observation) in investigating romantic pair-bonding and maintenance.",
        hints: [
          "Evaluate each study's exact causal strength: fMRI (correlational), intranasal oxytocin vs placebo (true experimental manipulation), and Love Lab coding (longitudinal observational prediction).",
          "Evaluate each study's Measurement trade-offs: biological precision / high inter-rater SPAFF reliability vs WEIRD samples, scanner/spray artificiality, and lab reactivity.",
          "Synthesise why triangulating experimental, neuroimaging, and longitudinal observational designs produces stronger psychological science than any single method.",
        ],
        modelAnswer:
          "Comparing Fisher et al. (2005), Scheele et al. (2012), and Gottman & Levenson (1992) highlights the fundamental IB tension between experimental Causality and ecological Measurement in relationship science. Fisher et al. (2005) used fMRI to localise dopamine reward activity in the ventral tegmental area and caudate nucleus when participants viewed romantic partners, offering objective neural Measurement—yet brain imaging is correlational (unable to prove whether dopamine triggers love or love triggers dopamine) and suffers from low ecological validity inside a loud scanner with a small WEIRD student sample. By contrast, Scheele et al. (2012) achieved the strongest Causality by randomly administering intranasal oxytocin versus placebo in a double-blind experiment, proving oxytocin causally increased partnered men's preferred distance from an attractive unfamiliar woman (and not single men's); however, artificial nasal sprays and staged laboratory approach tasks reduce ecological realism. Conversely, Gottman & Levenson (1992) maximised behavioural richness and longitudinal predictive power by combining SPAFF observational coding (yielding high inter-rater reliability) with heart-rate and skin-conductance physiology during real couple disagreements, revealing the 5 : 1 ratio and Four Horsemen. Yet filming US heterosexual couples in an apartment lab still risks participant reactivity (Hawthorne effects) and WEIRD sampling bias, and observational correlations cannot prove which variable initiated marital decline. Triangulating all three—Scheele's causal manipulation, Fisher's neural mapping, and Gottman's longitudinal couple dynamics—compensates for each individual design's blind spots.",
        markScheme: [
          {
            point: "Evaluates Fisher et al. (2005) accurately on Causality (correlational fMRI cannot separate direction of dopamine/love link) and Measurement (objective VTA/caudate mapping vs scanner artificiality/WEIRD sample).",
            keywords: ["ventral tegmental", "correlational", "scanner", "weird"],
          },
          {
            point: "Evaluates Scheele et al. (2012) accurately on Causality (random placebo-controlled double-blind manipulation showed oxytocin causally increased partnered men's distance from an attractive stranger).",
            keywords: ["placebo", "partnered men", "distance", "single men"],
          },
          {
            point: "Identifies a Measurement limitation of Scheele et al. (2012) (artificial intranasal dosing and staged lab approach reduce ecological realism).",
            keywords: ["nasal", "staged", "realism", "artificial"],
          },
          {
            point: "Evaluates Gottman & Levenson's (1992) Measurement strengths (structured SPAFF coding gives high inter-rater reliability, triangulated with heart-rate/skin-conductance physiology and longitudinal follow-up).",
            keywords: ["spaff", "inter-rater", "skin-conductance", "longitudinal"],
          },
          {
            point: "Evaluates Gottman & Levenson's Causality and Measurement limits (lab reactivity/Hawthorne effect, early US heterosexual bias, observational correlation cannot prove causal initiator).",
            keywords: ["hawthorne", "reactivity", "heterosexual", "initiated"],
          },
          {
            point: "Synthesises the overarching methodological trade-off: triangulating true experiments, neuroimaging, and longitudinal observation offsets individual design limits.",
            keywords: ["triangulating", "blind spots", "compensates", "tension"],
          },
        ],
        commonError:
          "Treating fMRI brain scans (Fisher) or high longitudinal divorce prediction (Gottman) as establishing experimental causality, or forgetting that Scheele's oxytocin effect occurred specifically in *partnered* men.",
      },
      {
        id: "5-context-human-relationships-p4-q10",
        kind: "written",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Evaluate",
        guideRef: "prejudice-stereotyping-conflict",
        strategy: "HL Measurement & Responsibility: Blind auditions vs IAT workshops",
        marks: 6,
        question:
          "**HL Measurement & Responsibility:** A national symphony orchestra discontinues mandatory annual Implicit Association Test (IAT) workshops for audition panellists and instead adopts behind-the-screen **blind auditions** paired with standardised musical scoring rubrics.\n\nEvaluate this policy shift using **Greenwald et al. (1998)**, **Oswald et al. (2013)**, and the FA2027 Core Concepts of **Measurement** and **Responsibility**.",
        hints: [
          "Acknowledge why Greenwald et al. (1998) introduced the IAT (bypassing explicit social desirability bias via millisecond latency D-scores).",
          "Detail Oswald et al.'s (2013) empirical Measurement critiques: modest test–retest reliability (`r ≈ 0.4–0.5`), weak prediction of individual discriminatory behaviour, and construct-validity ambiguity (cultural awareness vs personal bias).",
          "Evaluate how behind-the-screen blind auditions and structured rubrics strengthen both Measurement validity and ethical Responsibility, while noting one remaining practical limitation (e.g., later unblinded final rounds or structural barriers before auditions).",
        ],
        modelAnswer:
          "Replacing standalone IAT workshops with behind-the-screen blind auditions and standardised rubrics is strongly justified through the FA2027 Core Concepts of Measurement and Responsibility. Greenwald et al. (1998) originally developed the Implicit Association Test to bypass explicit social desirability bias on surveys by measuring millisecond latency gaps between stereotype-compatible and stereotype-incompatible pairings. While valuable as an aggregate research indicator, IAT psychometric research, including Oswald et al.'s (2013) meta-analysis, exposed severe Measurement weaknesses at the individual level: single IAT scores exhibit only modest test–retest reliability ({{r ≈ 0.4–0.5}}), weak predictive validity for actual discriminatory decisions, and construct-validity ambiguity—because slower latencies may reflect passive cultural familiarity with stereotypes rather than personally endorsed prejudice. Moreover, brief implicit-bias awareness sessions rarely produce durable behavioural Change. By contrast, blind orchestral auditions directly redesign the evaluation environment to block demographic cues (gender, ethnicity, age) at the exact decision point, while standardised rubrics improve inter-rater reliability and fairness. Ethically (Responsibility), this avoids unfairly labelling individual panellists based on noisy psychometric scores while delivering concrete equitable outcomes for musicians. Nevertheless, blind auditions have limits: bias can re-enter during unblinded final interviews or ensemble trials, and screening alone cannot address upstream socioeconomic inequalities in music education—so structural debiasing works best alongside broader institutional inclusion policies.",
        markScheme: [
          {
            point: "Acknowledges Greenwald et al.'s (1998) rationale for the IAT (bypassing explicit social desirability bias via millisecond reaction-time latency differences).",
            keywords: ["social desirability", "millisecond", "latency", "surveys"],
          },
          {
            point: "Details Oswald et al.'s (2013) Measurement critiques accurately (modest test–retest reliability around 0.4–0.5 and weak predictive validity for individual discriminatory behaviour).",
            keywords: ["test-retest", "0.4", "predictive validity", "weak"],
          },
          {
            point: "Explains the construct-validity critique of the IAT (may tap passive cultural familiarity with stereotypes rather than personal endorsement of prejudice).",
            keywords: ["construct-validity", "cultural familiarity", "personal", "endorsement"],
          },
          {
            point: "Explains how behind-the-screen blind auditions and standardised rubrics improve Measurement directly (block demographic cues at the decision point and boost inter-rater consistency).",
            keywords: ["decision point", "demographic cues", "inter-rater", "block"],
          },
          {
            point: "Evaluates ethical Responsibility accurately (protects musicians equitably while avoiding unfair stigmatisation of judges from noisy individual scores).",
            keywords: ["equitable", "labelling", "noisy", "fairness"],
          },
          {
            point: "Includes a balanced limitation/counterpoint (bias may return in unblinded final rounds or persist upstream in access to music education).",
            keywords: ["final", "unblinded", "upstream", "inequalities"],
          },
        ],
        commonError:
          "Dismissing the IAT without acknowledging why Greenwald et al. designed it (social desirability bias), or failing to provide a balanced limitation of blind screening procedures.",
      },
    ],
  },
];

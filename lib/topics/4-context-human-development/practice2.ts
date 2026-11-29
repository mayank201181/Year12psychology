import type { Paper } from "../../types.ts";

export const morePapers: Paper[] = [
  {
    id: "4-context-human-development-p3",
    title: "Written Paper 3 — Applied Development, Caregiving & Methodology",
    level: "SL",
    questions: [
      {
        id: "4-context-human-development-p3-q01",
        kind: "written",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "brain-maturation-cognitive-dev",
        strategy: "Synaptogenesis vs synaptic pruning",
        marks: 2,
        question:
          "Distinguish between **synaptogenesis (synaptic blooming)** and **synaptic pruning** during early brain development, noting why pruning improves neural efficiency.",
        hints: [
          "Define what happens to total synaptic density from gestation to ages 2–3 versus afterward.",
          "Explain the 'use it or lose it' sculpting mechanism alongside myelination.",
        ],
        modelAnswer:
          "Synaptogenesis (blooming) is the rapid overproduction of neural connections from gestation through ages 2–3, generating far more synapses than an adult brain keeps. By contrast, synaptic pruning follows a 'use it or lose it' rule that removes under-used connections while active circuits are strengthened and myelinated, accelerating conduction and making processing faster and more specialized.",
        markScheme: [
          {
            point: "Defines synaptogenesis/blooming as rapid early overproduction of neural connections exceeding adult density (gestation to ages 2–3).",
            keywords: ["overproduction", "gestation", "2-3", "adult brain"],
          },
          {
            point: "Defines synaptic pruning as experience-dependent elimination of under-used connections paired with myelination/strengthening of active circuits for faster, specialized efficiency.",
            keywords: ["under-used", "use it or lose it", "myelinated", "specialized"],
          },
        ],
        commonError:
          "Misinterpreting synaptic pruning as brain damage or cognitive decline instead of an adaptive sculpting mechanism that boosts circuit efficiency.",
      },
      {
        id: "4-context-human-development-p3-q02",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Apply",
        guideRef: "brain-maturation-cognitive-dev",
        strategy: "Piagetian adaptation cycle applied to a novel scenario",
        marks: 3,
        question:
          "A 6-year-old who previously labelled all four-legged farm animals 'cows' visits a petting zoo, sees woolly sheep being sheared, and forms distinct mental categories for sheep and cows. Apply Piaget's concepts of **assimilation**, **disequilibrium**, and **accommodation** to explain this conceptual shift.",
        hints: [
          "Match each of the three Piagetian processes sequentially to a concrete moment in the petting-zoo scenario.",
          "Explain how cognitive conflict bridges the old schema and the newly created schema.",
        ],
        modelAnswer:
          "Initially, calling every four-legged farm animal a 'cow' exemplifies assimilation—fitting unfamiliar animals into an existing mental schema without changing its boundaries. Watching woolly sheep being sheared contradicts her cow schema, inducing disequilibrium (uncomfortable cognitive conflict between expectation and observation). To restore equilibrium, she performs accommodation by revising her farm-animal framework and constructing a separate 'sheep' category.",
        markScheme: [
          {
            point: "Applies assimilation accurately: fitting unfamiliar four-legged animals into her existing 'cow' schema.",
            keywords: ["existing mental schema", "existing", "boundaries", "unfamiliar animals"],
          },
          {
            point: "Applies disequilibrium accurately: cognitive conflict triggered when woolly/sheared sheep contradict her cow schema.",
            keywords: ["contradicts", "cognitive conflict", "mismatch"],
          },
          {
            point: "Applies accommodation accurately: revising her framework and constructing a new 'sheep' category to restore equilibrium.",
            keywords: ["restore equilibrium", "separate", "revising", "constructing"],
          },
        ],
        commonError:
          "Reversing assimilation and accommodation or omitting disequilibrium as the motivational conflict driving schema reorganization.",
      },
      {
        id: "4-context-human-development-p3-q03",
        kind: "written",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Outline",
        guideRef: "attachment-caregiving-culture",
        strategy: "Evaluating Bowlby's monotropy across cultures",
        marks: 2,
        question:
          "Outline how **Bowlby's** original concept of **monotropy** has been revised by contemporary cross-cultural attachment research.",
        hints: [
          "State what Bowlby originally meant by monotropy (one primary attachment figure).",
          "Describe what modern cross-cultural studies show about multiple caregivers.",
        ],
        modelAnswer:
          "Bowlby initially argued that infants possess an innate tendency toward monotropy—forming one primary, uniquely important attachment bond, typically with the mother. Contemporary developmental and cross-cultural research revises this claim by demonstrating that healthy infants routinely thrive within multiple attachment networks involving fathers, grandparents, older siblings, and communal alloparents (e.g., Efe communities).",
        markScheme: [
          {
            point: "Defines Bowlby's original monotropy as forming one primary, uniquely central attachment figure (typically the mother).",
            keywords: ["primary", "mother", "uniquely"],
          },
          {
            point: "Explains the modern cross-cultural revision: infants form healthy multiple attachment networks (fathers, grandparents, alloparents).",
            keywords: ["multiple attachment", "grandparents", "alloparents", "fathers"],
          },
        ],
        commonError:
          "Claiming cross-cultural research disproved attachment theory altogether rather than specifically revising monotropy toward multiple caregiver networks.",
      },
      {
        id: "4-context-human-development-p3-q04",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "attachment-caregiving-culture",
        strategy: "Rutter ERA study applied to foster-care policy & Causality",
        marks: 4,
        question:
          "A newly launched foster-care charity asks why transferring infants from understaffed orphanages into nurturing family homes before six months of age is treated as an urgent priority. Explain this priority using **Rutter's English and Romanian Adoptees (ERA)** findings and note one **Causality** limitation of that study.",
        hints: [
          "Report Rutter's sample (165 Romanian orphans vs 52 UK domestic adoptees) and contrast outcomes before versus after 6 months.",
          "Link the 6-month boundary to a sensitive period (Change) and global foster-care Responsibility.",
          "Explain why a natural experiment cannot exclude pre-institutional confounds.",
        ],
        modelAnswer:
          "In Rutter et al.'s longitudinal ERA study tracking 165 Romanian orphans adopted into UK families alongside 52 UK domestic adoptees, infants placed before 6 months achieved near-complete physical, cognitive, and emotional catch-up indistinguishable from UK controls by ages 4, 6, and 11. By contrast, those enduring privation beyond 6 months—especially past 24 months—displayed persistent elevated disinhibited attachment, cognitive delays, and quasi-autistic features. This dose–response boundary highlights a sensitive period during which prompt transition to family foster care maximizes neuroplastic recovery (Change & Responsibility). However, because ERA was a natural experiment without random assignment, unmeasured prenatal malnutrition, maternal stress, or genetic vulnerabilities could confound deprivation duration, limiting strict Causality.",
        markScheme: [
          {
            point: "Accurately states Rutter's ERA findings for placement before 6 months (near-complete physical/cognitive/emotional catch-up matching 52 UK domestic adoptees).",
            keywords: ["165", "52", "catch-up", "indistinguishable"],
          },
          {
            point: "Contrasts persistent risks after prolonged privation past 6 or 24 months (disinhibited attachment, cognitive delays, quasi-autistic features).",
            keywords: ["disinhibited", "24 months", "quasi-autistic", "cognitive delays"],
          },
          {
            point: "Connects the 6-month boundary to a sensitive period and policy urgency for early family foster placement (Change & Responsibility).",
            keywords: ["sensitive period", "dose-response", "recovery", "neuroplastic"],
          },
          {
            point: "Explains a Causality limitation of the natural experiment (lack of random assignment; prenatal malnutrition/genetic confounds).",
            keywords: ["natural experiment", "random assignment", "prenatal malnutrition", "confound"],
          },
        ],
        markbands: [
          {
            band: "0",
            marks: [0, 0],
            descriptor: "No relevant psychological explanation or study evidence.",
          },
          {
            band: "1–2",
            marks: [1, 2],
            descriptor: "Describes Rutter's study partially without clear before/after 6-month contrast or omits the Causality critique.",
          },
          {
            band: "3–4",
            marks: [3, 4],
            descriptor: "Accurately applies ERA dose–response outcomes to early foster-care urgency via sensitive period/Change and identifies a clear natural-experiment Causality limitation.",
          },
        ],
        commonError:
          "Stating that Rutter 'proved institutional deprivation causes clinical autism' or forgetting that prenatal/genetic confounds limit strict causal claims in natural experiments.",
      },
      {
        id: "4-context-human-development-p3-q05",
        kind: "written",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Apply",
        guideRef: "identity-moral-socioemotional",
        strategy: "Marcia's Moratorium classification & emotional profile",
        marks: 3,
        question:
          "A 16-year-old spends evenings researching apprenticeships, debating environmental ethics with friends, and shadowing local architects while stating she is not ready to choose one path yet. Identify her status in **Marcia's (1966)** model across both dimensions, and explain why this status involves both positive growth and temporary tension.",
        hints: [
          "Evaluate Exploration (High or Low?) and Commitment (High or Low?) separately.",
          "Name the resulting Marcia status and describe its characteristic psychological profile (curiosity + temporary anxiety).",
        ],
        modelAnswer:
          "She demonstrates High Exploration (actively researching apprenticeships, shadowing architects, and debating ethics) paired with Low Commitment (not yet settling on a single direction). On Marcia's 2×2 grid, this combination defines Moratorium. Moratorium supports constructive personal growth because open questioning promotes informed self-discovery, yet remaining uncommitted temporarily elevates uncertainty and anxiety until a personally endorsed choice is made.",
        markScheme: [
          {
            point: "Classifies both dimensions accurately: High Exploration (active questioning/investigating) and Low Commitment (undecided).",
            keywords: ["high exploration", "low commitment"],
          },
          {
            point: "Correctly identifies the Marcia status as Moratorium.",
            keywords: ["moratorium"],
          },
          {
            point: "Explains the dual emotional profile: healthy curiosity/self-discovery alongside temporary uncertainty or anxiety.",
            keywords: ["self-discovery", "uncertainty", "anxiety", "curiosity"],
          },
        ],
        commonError:
          "Confusing Moratorium with Identity Diffusion simply because the adolescent has not committed yet—overlooking that Diffusion lacks active exploration.",
      },
      {
        id: "4-context-human-development-p3-q06",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "identity-moral-socioemotional",
        strategy: "Integrating Cognitive & Sociocultural gender theories",
        marks: 4,
        question:
          "Explain how **Martin & Halverson's (1981) Gender Schema Theory** accounts for children's selective attention and reconstructive memory errors for counter-stereotypical scenes, and link this process to **Bussey & Bandura's (1999)** sociocultural framework.",
        hints: [
          "Describe basic gender labelling (~ages 2–3) and in-group ('for my group') vs out-group schemas.",
          "Cite Martin & Halverson's (1983) memory-distortion finding (e.g., recalling a female doctor as a nurse or reversing genders).",
          "Connect cognitive schemas to Bussey & Bandura's observational modelling, differential reinforcement, and internalized self-regulation.",
        ],
        modelAnswer:
          "Once children achieve basic gender labelling around ages 2–3, Martin & Halverson (1981) argue they actively build mental networks dividing toys, traits, and jobs into in-group ('for my group') and out-group ('not for my group') categories. Children preferentially attend to in-group models and reconstruct memories of schema-violating scenes—for example, misremembering a female doctor as a nurse or reversing gender roles in illustrations (Martin & Halverson, 1983), echoing Bartlett's reconstructive schema theory. Bussey & Bandura's (1999) Social Cognitive Theory complements this cognitive filtering by explaining where those cultural cues originate: children observe parents, peers, and media, track differential reinforcement (praise or teasing), and internalize self-regulatory standards that shift across historical eras.",
        markScheme: [
          {
            point: "Explains basic gender labelling (~ages 2–3) triggering active in-group ('for my group') vs out-group mental categorization.",
            keywords: ["2-3", "in-group", "out-group", "labelling"],
          },
          {
            point: "Explains selective attention and reconstructive memory distortion for counter-stereotypical images with a concrete example/study (Martin & Halverson, 1983; link to Bartlett).",
            keywords: ["misremembering", "reconstruct", "female doctor", "bartlett"],
          },
          {
            point: "Explains Bussey & Bandura's (1999) sociocultural mechanisms: observational learning from parents/peers/media and differential reinforcement.",
            keywords: ["observational", "differential reinforcement", "media", "praise"],
          },
          {
            point: "Integrates both frameworks by showing social cues feed internal self-regulation and evolve across historical eras.",
            keywords: ["self-regulatory", "complements", "historical"],
          },
        ],
        markbands: [
          {
            band: "0",
            marks: [0, 0],
            descriptor: "No relevant explanation of gender theories.",
          },
          {
            band: "1–2",
            marks: [1, 2],
            descriptor: "Describes either cognitive schemas or social learning in isolation without clear memory-distortion detail or integration.",
          },
          {
            band: "3–4",
            marks: [3, 4],
            descriptor: "Accurately explains in-group/out-group schema filtering and reconstructive memory distortion and integrates smoothly with Bussey & Bandura's sociocultural mechanisms.",
          },
        ],
        commonError:
          "Treating Gender Schema Theory and Social Cognitive Theory as mutually exclusive instead of showing how social models supply inputs that cognitive schemas filter and reconstruct.",
      },
      {
        id: "4-context-human-development-p3-q07",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "developmental-methods-ethics",
        strategy: "Attrition/retention calculation + selective bias critique",
        marks: 3,
        question:
          "A 10-year longitudinal study of bilingual cognitive flexibility enrols **280** children at age 5. By age 15, **210** participants remain, with dropouts concentrated among lower-income households who relocated for work. Calculate both the **attrition rate** and **retention rate**, and explain how this sample loss creates **Bias** in the age-15 mean score.",
        hints: [
          "Find dropouts ({{280 - 210 = 70}}) and divide by the initial baseline sample ({{N_0 = 280}}), NOT 210.",
          "Check that Attrition Rate + Retention Rate = 100%.",
          "Explain which direction selective dropout shifts the surviving Wave mean.",
        ],
        modelAnswer:
          "Dropouts equal 280 − 210 = 70 participants. Dividing by the initial baseline sample (N₀ = 280) gives an attrition rate of 70 ÷ 280 × 100 = 25% and a retention rate of 210 ÷ 280 × 100 = 75%. Because dropouts were disproportionately lower-income families experiencing relocation stress, this selective attrition leaves a wealthier, more stable surviving cohort—artificially inflating the age-15 mean score and masking developmental vulnerability (sampling/attrition Bias).",
        markScheme: [
          {
            point: "Correctly calculates attrition rate = 25% using baseline denominator N₀ = 280 (70 ÷ 280 × 100).",
            keywords: ["25%", "70"],
          },
          {
            point: "Correctly calculates retention rate = 75% (210 ÷ 280 × 100 or 100% − 25%).",
            keywords: ["75%"],
          },
          {
            point: "Explains selective attrition Bias: losing stressed/lower-income families leaves an advantaged surviving sample that artificially inflates the age-15 mean.",
            keywords: ["selective attrition", "inflating", "advantaged", "wealthier", "masking"],
          },
        ],
        commonError:
          "Dividing the 70 dropouts by the remaining 210 participants (33.3%) instead of the baseline 280, or stating that attrition merely shrinks sample size without explaining directional upward Bias.",
      },
      {
        id: "4-context-human-development-p3-q08",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "developmental-methods-ethics",
        strategy: "Longitudinal ethical Responsibility with adolescents",
        marks: 4,
        question:
          "A longitudinal team plans annual interviews with 13-to-17-year-olds about family adversity and identity. Explain how researchers should handle **anonymization**, **mandatory safeguarding limits**, **reconfirming assent across waves**, and **avoiding deception** to uphold FA2027 ethical **Responsibility**.",
        hints: [
          "Dedicate one clear, specific safeguard point to each of the four ethical themes listed.",
          "Remember that adolescents gain autonomy across ages 13–17 and that safeguarding overrides absolute secrecy if abuse is disclosed.",
        ],
        modelAnswer:
          "First, researchers should replace names on sensitive multi-year interview records with coded IDs linked through encrypted, separately stored keys to protect privacy while allowing longitudinal matching. Second, informed consent and youth assent forms must clearly state mandatory safeguarding limits upfront—researchers have an overriding duty to breach confidentiality through child-protection channels if a teen discloses abuse or imminent harm. Third, because adolescents mature substantially from age 13 to 17, researchers must reconfirm voluntary ongoing assent and penalty-free right to withdraw at every annual wave rather than relying solely on baseline parental forms. Fourth, deception should be avoided altogether; transparent, jargon-free briefings and respectful debriefing ensure teens never feel tricked or pathologized.",
        markScheme: [
          {
            point: "Explains rigorous anonymization/coded IDs stored separately in encrypted keys to protect multi-wave sensitive records.",
            keywords: ["coded ids", "encrypted", "privacy", "separately stored"],
          },
          {
            point: "Explains mandatory safeguarding duty communicated upfront: breaching confidentiality via child-protection channels if abuse or imminent harm is disclosed.",
            keywords: ["breach confidentiality", "child-protection", "abuse", "imminent harm"],
          },
          {
            point: "Explains reconfirming voluntary ongoing assent and right to withdraw at every annual wave as minors mature.",
            keywords: ["every annual wave", "ongoing assent", "right to withdraw", "baseline parental"],
          },
          {
            point: "Explains avoiding deception and providing transparent, jargon-free briefings/respectful debriefing so teens do not feel tricked.",
            keywords: ["jargon-free", "debriefing", "tricked", "transparent"],
          },
        ],
        markbands: [
          {
            band: "0",
            marks: [0, 0],
            descriptor: "No relevant ethical safeguards explained.",
          },
          {
            band: "1–2",
            marks: [1, 2],
            descriptor: "Gives generic ethics statements ('keep data secret, avoid harm') without developmental or longitudinal specificity.",
          },
          {
            band: "3–4",
            marks: [3, 4],
            descriptor: "Clearly explains all four minor-specific longitudinal safeguards—coded confidentiality, upfront safeguarding duty, multi-wave assent renewal, and avoiding deception/reassuring debriefing.",
          },
        ],
        commonError:
          "Claiming confidentiality is absolute even when abuse is disclosed, or assuming one Wave 1 parental signature covers five years without reconfirming youth assent.",
      },
      {
        id: "4-context-human-development-p3-q09",
        kind: "written",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "brain-maturation-cognitive-dev",
        strategy: "Evaluating solo drill pedagogy via Vygotsky & Rogoff",
        marks: 6,
        question:
          "A secondary school proposes replacing collaborative workshops with strictly solitary silent online drills, arguing Piaget showed students construct knowledge best individually. Evaluate this proposal using **Vygotsky's sociocultural theory** (**ZPD**, **scaffolding**, and **language**) and **Rogoff's (1990)** cross-cultural **Perspective**.",
        hints: [
          "Acknowledge one partial merit of individual practice (Piagetian active engagement / disequilibrium on solo tasks) for a balanced evaluation.",
          "Critique the ban on collaboration using Vygotsky's ZPD + MKO and Wood, Bruner & Ross's (1976) contingent fading scaffolding.",
          "Explain Vygotsky's language progression (social → private → inner speech) and cite Rogoff's (1990) guided participation across cultures.",
          "Conclude with a balanced, constructive recommendation combining social scaffolding with independent consolidation.",
        ],
        modelAnswer:
          "Allowing structured individual problem-solving has partial value: Piaget rightly showed learners are active constructors who sometimes reorganize schemas when grappling with solo disequilibrium. However, eliminating collaborative workshops misunderstands cognitive development by adopting an overly narrow solo-constructivist lens. Under Vygotsky's (1978) sociocultural theory, higher cognitive functions originate socially between people before being internalized within the learner. Removing teachers and skilled peers strips away More Knowledgeable Others (MKOs) operating inside students' Zone of Proximal Development (ZPD), cutting off contingent scaffolding (Wood, Bruner & Ross, 1976)—responsive hints and modelling that are gradually faded as mastery grows. Enforcing silent drills also suppresses language as a primary cultural tool, disrupting the progression from social speech through self-regulating private speech into silent inner speech. Cross-cultural observations by Rogoff (1990) further demonstrate that complex real-world competencies (such as weaving in Guatemala or Pacific navigation) develop through culturally situated guided participation rather than isolated drills. Consequently, the school should retain collaborative MKO-scaffolded workshops alongside gradually faded independent practice to optimize cognitive Change across diverse learners.",
        markScheme: [
          {
            point: "Provides balanced acknowledgement of Piaget's valid insight (active individual construction / disequilibrium during solo practice).",
            keywords: ["active constructors", "disequilibrium", "partial value"],
          },
          {
            point: "Applies Vygotsky's core principle that higher cognition originates socially before internalization inside the ZPD with an MKO.",
            keywords: ["originate socially", "internalized", "more knowledgeable others", "mko"],
          },
          {
            point: "Applies Wood, Bruner & Ross's (1976) contingent, gradually faded scaffolding to critique static solitary drills.",
            keywords: ["wood", "contingent", "gradually faded", "modelling"],
          },
          {
            point: "Explains why enforcing silence disrupts language as a cultural tool (social speech → private speech → inner speech).",
            keywords: ["cultural tool", "social speech", "private speech", "inner speech"],
          },
          {
            point: "Integrates Rogoff's (1990) cross-cultural guided participation evidence (e.g., weaving in Guatemala / Pacific navigation) to widen Perspective.",
            keywords: ["guided participation", "guatemala", "navigation", "culturally situated"],
          },
          {
            point: "Offers a reasoned, balanced recommendation combining collaborative MKO scaffolding with faded independent consolidation.",
            keywords: ["faded independent", "retain collaborative", "diverse learners"],
          },
        ],
        markbands: [
          {
            band: "0",
            marks: [0, 0],
            descriptor: "No relevant evaluation.",
          },
          {
            band: "1–2",
            marks: [1, 2],
            descriptor: "States that group work is helpful without accurate Vygotskian terminology or empirical reference.",
          },
          {
            band: "3–4",
            marks: [3, 4],
            descriptor: "Applies ZPD and scaffolding effectively to critique solitary drills, though language internalization, Rogoff's cross-cultural Perspective, or balanced evaluation is limited.",
          },
          {
            band: "5–6",
            marks: [5, 6],
            descriptor: "Balanced, nuanced evaluation integrating Piaget's partial merit, Vygotsky's ZPD/fading scaffolding/language progression, Rogoff's guided participation, and a practical pedagogical synthesis.",
          },
        ],
        commonError:
          "Giving a one-sided attack on Piaget without acknowledging active constructivism, or omitting Vygotsky's language-as-cultural-tool progression and Rogoff's guided participation.",
      },
      {
        id: "4-context-human-development-p3-q10",
        kind: "written",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Discuss",
        guideRef: "attachment-caregiving-culture",
        strategy: "Comprehensive discussion of Types A, B, C & D across culture & Responsibility",
        marks: 6,
        question:
          "**Applied Development Analysis:** Discuss how **Type B (Secure)**, **Type A (Avoidant)**, **Type C (Resistant)**, and **Type D (Disorganized)** attachment classifications reflect interactions among caregiver responsiveness, cultural norms, and child-protection **Responsibility**.",
        hints: [
          "Summarize the behavioural cues and caregiving correlates of Types B, A, and C from Ainsworth et al. (1978).",
          "Introduce Main & Solomon's (1986, 1990) Type D (contradictory/fearful freezing linked to frightening or traumatic caregiving).",
          "Evaluate cultural meaning using van IJzendoorn & Kroonenberg (1988) (Germany 35% A, Japan 27% C, Type B modal globally, 1.5× intra-cultural variation).",
          "Connect Type D identification and avoiding imposed-etic stigma directly to applied Responsibility.",
        ],
        modelAnswer:
          "Ainsworth et al.'s (1970, 1978) 8-episode Strange Situation identified three organized attachment patterns tied to everyday caregiver responsiveness: Type B (Secure, ~65–70% US norms) uses the caregiver as a secure base and settles warmly on reunion, reflecting consistent sensitivity; Type A (Avoidant, ~20%) explores with minimal referencing and turns away on reunion, linked to emotionally distant or independence-pushing care; and Type C (Resistant/Ambivalent, ~10–15%) shows clingy distress paired with angry resistance on reunion, linked to inconsistent responsiveness. Main & Solomon (1986, 1990) later added Type D (Disorganized-Disoriented), marked by dazed freezing or fearful approach-avoidance when the caregiver is simultaneously a source of comfort and terror—frequently signalling abuse or severe trauma. Crucially, cross-cultural meta-analysis by van IJzendoorn & Kroonenberg (1988; 32 studies, 8 countries) showed Type B was modal everywhere, yet elevated Type A in West Germany (35% in the pooled West German data, which includes Grossmann et al., 1985) reflected cultural independence training while elevated Type C in Japan (27% in the pooled Japanese data, which includes Takahashi, 1986) reflected rare maternal separations—exposing Western imposed-etic Bias. Furthermore, intra-cultural variation (~1.5× inter-cultural) highlights socioeconomic stress and family diversity within every nation. For applied Responsibility, practitioners must avoid stigmatizing culturally normative caregiving through Western rubrics while remaining alert to Type D indicators so trauma-informed safeguarding support reaches vulnerable families early.",
        markScheme: [
          {
            point: "Accurately characterizes Type B (secure base, warm reunion, consistent sensitivity) and Type A (minimal referencing, turning away, cool/independence-pushing care).",
            keywords: ["secure base", "consistent sensitivity", "turns away", "independence-pushing"],
          },
          {
            point: "Accurately characterizes Type C (clingy distress, angry resistance on reunion, inconsistent responsiveness).",
            keywords: ["angry resistance", "inconsistent responsiveness", "clingy"],
          },
          {
            point: "Accurately characterizes Main & Solomon's (1986) Type D (freezing/contradictory fearful behaviour linked to frightening/abusive caregiving).",
            keywords: ["main", "freezing", "fearful", "abuse"],
          },
          {
            point: "Integrates cultural Perspective via van IJzendoorn & Kroonenberg (1988): Type B modal globally, Germany 35% A (Grossmann), Japan 27% C (Takahashi), imposed-etic critique.",
            keywords: ["van ijzendoorn", "35%", "27%", "imposed-etic"],
          },
          {
            point: "Notes intra-cultural variation (~1.5× inter-cultural) reflecting SES and subcultural diversity within nations.",
            keywords: ["intra-cultural", "1.5", "socioeconomic"],
          },
          {
            point: "Synthesizes applied Responsibility: avoiding cultural stigmatization while recognizing Type D for early trauma-informed safeguarding.",
            keywords: ["stigmatizing", "trauma-informed", "safeguarding"],
          },
        ],
        markbands: [
          {
            band: "0",
            marks: [0, 0],
            descriptor: "No relevant psychological discussion.",
          },
          {
            band: "1–2",
            marks: [1, 2],
            descriptor: "Lists attachment types descriptively without linking caregiving patterns, cultural variation, or Responsibility.",
          },
          {
            band: "3–4",
            marks: [3, 4],
            descriptor: "Covers Types A, B, C, and D with cross-cultural data, though imposed-etic nuance, intra-cultural variation, or safeguarding Responsibility is underdeveloped.",
          },
          {
            band: "5–6",
            marks: [5, 6],
            descriptor: "Comprehensive, nuanced discussion weaving Ainsworth and Main & Solomon classifications, van IJzendoorn & Kroonenberg's cultural and intra-cultural findings, and balanced ethical Responsibility.",
          },
        ],
        commonError:
          "Treating Type A and Type C as universally pathological across all cultures, or omitting Main & Solomon's Type D and its distinct safeguarding implications.",
      },
    ],
  },
  {
    id: "4-context-human-development-p4",
    title: "Written Paper 4 — Integrated FA2027 Analysis, Data & HL Synthesis",
    level: "HL",
    questions: [
      {
        id: "4-context-human-development-p4-q01",
        kind: "written",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Outline",
        guideRef: "brain-maturation-cognitive-dev",
        strategy: "Vygotsky's speech internalization trajectory",
        marks: 2,
        question:
          "Outline how **Vygotsky's** account of **private speech** transitions into **inner speech** to support children's cognitive self-regulation.",
        hints: [
          "Explain what private speech looks like in young children solving a challenging task.",
          "Describe how it turns silent (inner speech) and why Vygotsky disagreed with Piaget's label 'egocentric speech'.",
        ],
        modelAnswer:
          "After children acquire communicative social speech with caregivers, they begin talking aloud to themselves during tricky tasks—called private speech—to plan steps and regulate attention, rather than merely displaying Piagetian egocentrism. Across early schooling, this audible self-guidance gradually goes underground into silent inner speech, functioning as internalized verbal thought for independent problem-solving.",
        markScheme: [
          {
            point: "Explains private speech as audible self-directed talk derived from social speech that actively plans steps and regulates attention (contrasting with Piaget's egocentrism).",
            keywords: ["social speech", "talking aloud", "plan steps", "egocentrism"],
          },
          {
            point: "Explains the transition into silent inner speech functioning as internalized verbal thought for independent problem-solving.",
            keywords: ["silent", "internalized verbal thought", "independent problem-solving"],
          },
        ],
        commonError:
          "Describing private speech as immature chatter that simply disappears (Piaget's view) instead of internalizing into silent inner speech (Vygotsky's view).",
      },
      {
        id: "4-context-human-development-p4-q02",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "attachment-caregiving-culture",
        strategy: "IWM continuity and Change via Hazan & Shaver (1987)",
        marks: 3,
        question:
          "Explain why **Hazan & Shaver's (1987)** work on adult romantic attachment supports **Bowlby's Internal Working Model (IWM)** while still allowing for lifespan **Change**.",
        hints: [
          "State the two core cognitive expectations encoded in Bowlby's Internal Working Model.",
          "Connect those expectations to Hazan & Shaver's adult romantic attachment patterns.",
          "Explain why a cognitive schema remains revisable rather than deterministic across adulthood.",
        ],
        modelAnswer:
          "Bowlby's Internal Working Model is a cognitive schema built from early caregiver responsiveness encoding two expectations: whether the self is worthy of love and whether other people are trustworthy and reliable. Hazan & Shaver (1987) supported this continuity by showing adult romantic styles mirror infant secure, avoidant, and resistant templates in how adults approach trust, intimacy, and emotional regulation. Crucially, because an IWM is a cognitive schema rather than an unalterable genetic reflex, later supportive partners, mentors, or therapy can revise relational expectations, demonstrating lifespan Change.",
        markScheme: [
          {
            point: "Defines the IWM as a cognitive schema encoding expectations of self-worth ('worthy of love') and others' trustworthiness/reliability.",
            keywords: ["worthy of love", "trustworthy", "reliable", "cognitive schema"],
          },
          {
            point: "Links Hazan & Shaver (1987) to relational continuity in adult romantic trust, intimacy, and attachment templates.",
            keywords: ["continuity", "intimacy", "templates", "mirror"],
          },
          {
            point: "Explains lifespan Change: because an IWM is a revisable schema (not a fixed genetic reflex), supportive later relationships can update expectations.",
            keywords: ["revise", "genetic reflex", "supportive partners", "revisable"],
          },
        ],
        commonError:
          "Describing the Internal Working Model as a permanent, irreversible fate that locks every insecure infant into troubled adult relationships forever.",
      },
      {
        id: "4-context-human-development-p4-q03",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "identity-moral-socioemotional",
        strategy: "Experimental control & Measurement critique of Sally-Anne",
        marks: 3,
        question:
          "Explain why **Baron-Cohen, Leslie & Frith (1985)** included a comparison group of children with **Down syndrome** in the Sally-Anne false-belief study, and evaluate one modern **Measurement** limitation of that task.",
        hints: [
          "Report the approximate pass rates across the three groups (~85% neurotypical, ~86% Down syndrome, ~20% autistic).",
          "State what confounding variable the Down syndrome comparison group controlled for.",
          "Cite verbal/executive inhibitory demands or Onishi & Baillargeon's (2005) 15-month non-verbal gaze findings.",
        ],
        modelAnswer:
          "In Baron-Cohen et al.'s (1985) Sally-Anne study, ~86% of children with Down syndrome passed the false-belief question—matching neurotypical 4-year-olds (~85%)—compared with ~20% of autistic children. Including the Down syndrome group served as a crucial control ruling out general intellectual delay as the sole reason for failing the task. However, modern Measurement critiques show explicit false-belief narratives heavily load verbal comprehension and executive inhibitory control; non-verbal eye-gaze studies (Onishi & Baillargeon, 2005) reveal implicit belief tracking as early as 15 months, showing Sally-Anne underestimates early social cognition.",
        markScheme: [
          {
            point: "Accurately reports Baron-Cohen et al.'s (1985) pass-rate contrast (~86% Down syndrome and ~85% neurotypical vs ~20% autistic).",
            keywords: ["86%", "85%", "20%"],
          },
          {
            point: "Explains the methodological purpose: ruling out general intellectual delay as the sole cause of false-belief failure.",
            keywords: ["general intellectual delay", "control", "ruling out"],
          },
          {
            point: "Evaluates a modern Measurement limitation: heavy verbal/executive inhibitory demands evidenced by Onishi & Baillargeon's (2005) 15-month non-verbal gaze findings.",
            keywords: ["verbal comprehension", "inhibitory control", "onishi", "15 months"],
          },
        ],
        commonError:
          "Describing the Sally-Anne storyline without explaining why the Down syndrome control group was needed or omitting verbal/executive Measurement confounds.",
      },
      {
        id: "4-context-human-development-p4-q04",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "identity-moral-socioemotional",
        strategy: "Dynamic MAMA cycles & cultural Perspective on Marcia",
        marks: 4,
        question:
          "Explain why contemporary psychologists view **Marcia's (1966)** identity statuses as dynamic and culturally situated rather than a universal, one-way adolescent ladder, referring to **MAMA cycles** and cultural **Perspective** on **Foreclosure**.",
        hints: [
          "Explain domain-specificity (holding different statuses in friendships vs career) and MAMA cycles (cycling between Moratorium and Achievement across adulthood).",
          "Define Foreclosure (Low Exploration, High Commitment) and explain why Western individualistic assumptions view it negatively.",
          "Contrast with collectivist/interdependent cultures where family-guided choices foster belonging and well-being.",
        ],
        modelAnswer:
          "Rather than progressing once up a fixed adolescent ladder ending at 18, individuals frequently hold different Marcia statuses simultaneously across separate life domains (such as Achievement in friendships alongside Moratorium in vocation). Across adulthood, changing careers or values routinely triggers MAMA cycles—moving from Achievement back into Moratorium and then to renewed Achievement—demonstrating ongoing lifespan Change. Furthermore, Marcia's framework originated in individualistic North American samples that prized autonomous self-discovery, producing cultural Bias when Foreclosure (Low Exploration, High Commitment) is automatically labelled immature. From a cross-cultural Perspective, adopting family-guided paths in interdependent, collectivist societies valuing filial harmony often correlates with strong social belonging, lower anxiety, and high psychological well-being.",
        markScheme: [
          {
            point: "Explains domain-specificity: individuals can occupy different identity statuses across separate life domains simultaneously.",
            keywords: ["separate life domains", "domain", "simultaneously"],
          },
          {
            point: "Explains MAMA cycles accurately: adults cycle from Achievement back into Moratorium and renewed Achievement across the lifespan (Change).",
            keywords: ["moratorium", "renewed achievement", "adulthood", "ongoing"],
          },
          {
            point: "Identifies Western individualistic Bias in Marcia's North American sample that treats Foreclosure (Low Exploration, High Commitment) as inferior.",
            keywords: ["individualistic", "north american", "low exploration", "high commitment"],
          },
          {
            point: "Applies cross-cultural Perspective: in interdependent/collectivist societies, honouring family guidance and filial harmony supports strong belonging and well-being.",
            keywords: ["interdependent", "collectivist", "filial", "belonging"],
          },
        ],
        markbands: [
          {
            band: "0",
            marks: [0, 0],
            descriptor: "No relevant explanation.",
          },
          {
            band: "1–2",
            marks: [1, 2],
            descriptor: "Defines Marcia's statuses generally without clearly explaining MAMA cycles or cultural Perspective on Foreclosure.",
          },
          {
            band: "3–4",
            marks: [3, 4],
            descriptor: "Clearly explains both dynamic domain/MAMA cycling across adulthood and individualistic Bias versus adaptive interdependence in Foreclosure.",
          },
        ],
        commonError:
          "Claiming Foreclosure is universally maladaptive everywhere, or describing MAMA cycles as regression into Identity Diffusion.",
      },
      {
        id: "4-context-human-development-p4-q05",
        kind: "written",
        difficulty: "core",
        level: "HL",
        commandTerm: "Analyse",
        guideRef: "developmental-methods-ethics",
        strategy: "Quantitative cross-sequential decomposition of age vs cohort",
        marks: 4,
        question:
          "In a **cross-sequential** study of spatial reasoning (0–100 scale): the **2011 birth cohort** averages **62** at age 11 (in 2022) and **76** at age 15 (in 2026); the **2015 birth cohort** averages **70** at age 11 (in 2026). Calculate the **true longitudinal age gain**, the **cohort effect** at age 11, and the **2026 cross-sectional gap**, then explain why the cross-sectional slice distorts developmental **Measurement**.",
        hints: [
          "True longitudinal gain tracks the SAME 2011 cohort from 2022 to 2026: {{76 - 62}}.",
          "Cohort effect compares DIFFERENT cohorts at the SAME age (age 11): {{70 - 62}}.",
          "Cross-sectional gap compares the two cohorts tested in the SAME calendar year (2026): {{76 - 70}}.",
        ],
        modelAnswer:
          "Tracking the same 2011 cohort from age 11 to age 15 yields a true longitudinal age gain of 76 − 62 = +14 points. Holding age constant at 11 compares the 2015 cohort (70) against the 2011 cohort (62), isolating a +8-point cohort effect favouring the younger generation. By contrast, taking a single-year 2026 cross-sectional slice compares 15-year-olds (76) with 11-year-olds (70), producing a gap of only +6 points. That cross-sectional slice severely understates true developmental growth because the younger cohort's +8-point generational advantage (e.g., earlier schooling or digital spatial exposure) masks more than half of the genuine 14-point age-related Change, illustrating why cross-sequential Measurement is far superior.",
        markScheme: [
          {
            point: "Correctly calculates true longitudinal age gain = +14 points (76 − 62 within the 2011 cohort).",
            keywords: ["14", "76 - 62"],
          },
          {
            point: "Correctly calculates cohort effect at age 11 = +8 points favouring the 2015 cohort (70 − 62).",
            keywords: ["+8", "8-point", "70 - 62"],
          },
          {
            point: "Correctly calculates the 2026 cross-sectional gap = +6 points (76 − 70).",
            keywords: ["+6", "6 points", "76 - 70"],
          },
          {
            point: "Explains the Measurement distortion: the younger cohort's generational advantage conceals genuine age growth so the cross-sectional slice understates true developmental Change.",
            keywords: ["understates", "generational advantage", "masks", "conceals"],
          },
        ],
        markbands: [
          {
            band: "0",
            marks: [0, 0],
            descriptor: "No accurate calculation or methodological explanation.",
          },
          {
            band: "1–2",
            marks: [1, 2],
            descriptor: "Computes one or two differences accurately with minimal explanation of how the cohort effect distorts the cross-sectional slice.",
          },
          {
            band: "3–4",
            marks: [3, 4],
            descriptor: "Accurately calculates all three figures (+14, +8, +6) and explains clearly how generational cohort advantage obscures genuine age-related Change.",
          },
        ],
        commonError:
          "Confusing the 2026 cross-sectional difference (+6) with the cohort effect (+8), or failing to link the arithmetic directly back to Measurement validity.",
      },
      {
        id: "4-context-human-development-p4-q06",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Apply",
        guideRef: "brain-maturation-cognitive-dev",
        strategy: "Critiquing deficit myths & applying dual-systems model to coaching",
        marks: 4,
        question:
          "A national youth sports director claims 15-year-old players make risky tactical errors because their prefrontal cortex is 'damaged or missing.' Critique this deficit claim and propose **two** evidence-based coaching adjustments grounded in the **dual-systems / imbalance model** (Casey/Steinberg; Chein et al., 2011) and neurodevelopmental **Change**.",
        hints: [
          "Rebut the 'damaged/missing PFC' myth: adolescents understand risk accurately in calm settings; PFC pruning into the mid-20s is adaptive Change, not damage.",
          "Explain the actual mechanism: pubertal limbic reward sensitivity (ventral striatum) outpacing PFC braking specifically in arousing, peer-observed contexts (Chein et al., 2011).",
          "Propose two concrete coaching adjustments (e.g., rehearsing tactical rules in calm settings + harnessing prosocial peer norms/captain praise for disciplined play).",
        ],
        modelAnswer:
          "Calling the adolescent prefrontal cortex 'damaged or missing' is biologically inaccurate: teenagers reason soundly about risks in calm solitary settings, and gradual PFC synaptic pruning and myelination into the mid-20s represents adaptive developmental Change rather than neurological injury. Under Casey and Steinberg's dual-systems model, pubertal limbic reward circuits (ventral striatum) become hyper-sensitive before PFC inhibitory networks finish maturing; as Chein et al. (2011) showed in fMRI driving simulations, peer observation amplifies ventral striatum reward salience and tips choices toward risky displays. First, coaches can harness—rather than fight—peer reward sensitivity by building prosocial team norms where senior captains and teammates publicly praise disciplined tactical restraint. Second, coaches can rehearse split-second tactical decisions under structured high-arousal scrimmages paired with calm video reflection, scaffolding executive braking until mature habits consolidate.",
        markScheme: [
          {
            point: "Rebuts the deficit myth: adolescents judge risk accurately in calm settings, and protracted PFC pruning/myelination into the mid-20s is adaptive Change rather than damage.",
            keywords: ["calm", "pruning", "myelination", "adaptive"],
          },
          {
            point: "Accurately applies the dual-systems mechanism & Chein et al. (2011): heightened ventral striatum/limbic reward salience under peer observation temporarily outpaces PFC inhibitory braking.",
            keywords: ["ventral striatum", "peer observation", "inhibitory", "reward salience"],
          },
          {
            point: "Proposes Adjustment 1 aligned with sociocultural peer reward (e.g., prosocial team culture where captains/peers reward disciplined play).",
            keywords: ["prosocial", "teammates", "praise", "captains"],
          },
          {
            point: "Proposes Adjustment 2 aligned with cognitive/executive scaffolding (e.g., structured arousal rehearsal and calm debriefing/reflection to strengthen braking habits).",
            keywords: ["rehearse", "scaffolding", "reflection", "habits"],
          },
        ],
        markbands: [
          {
            band: "0",
            marks: [0, 0],
            descriptor: "No relevant critique or applied suggestion.",
          },
          {
            band: "1–2",
            marks: [1, 2],
            descriptor: "Either rebuts the myth generically or gives coaching tips unconnected to ventral striatum/PFC asymmetry.",
          },
          {
            band: "3–4",
            marks: [3, 4],
            descriptor: "Accurately rebuts the 'missing PFC' myth via Chein/Casey/Steinberg and links two concrete coaching adjustments directly to peer reward and executive scaffolding.",
          },
        ],
        commonError:
          "Agreeing that teenagers cannot comprehend rules at all, or offering generic sports advice that ignores peer-driven ventral striatum reward sensitivity.",
      },
      {
        id: "4-context-human-development-p4-q07",
        kind: "written",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Examine",
        guideRef: "identity-moral-socioemotional",
        strategy: "HL Neurodiversity, Measurement & Responsibility in Theory of Mind",
        marks: 5,
        question:
          "**HL Perspective & Neurodiversity:** Examine how **Onishi & Baillargeon's (2005)** implicit eye-gaze research and **Milton's (2012) double empathy problem** reshape both psychological **Measurement** of Theory of Mind and inclusive school **Responsibility** for autistic adolescents.",
        hints: [
          "Contrast Baron-Cohen et al.'s (1985) explicit verbal Sally-Anne benchmark (~age 4; ~20% autistic pass rate) with Onishi & Baillargeon's (2005) non-verbal 15-month findings.",
          "Explain what this reveals about verbal/executive inhibitory Measurement confounds.",
          "Define Milton's (2012) double empathy problem (bidirectional communication mismatch between different neurotypes, not a one-sided deficit).",
          "Examine concrete implications for inclusive school Responsibility (mutual cross-neurotype education rather than forcing one-sided autistic masking).",
        ],
        modelAnswer:
          "Baron-Cohen, Leslie & Frith's (1985) classic Sally-Anne study—where ~85% of neurotypical 4-year-olds passed versus ~20% of autistic children—historically led psychologists to frame autism as an individual Theory of Mind deficit. Onishi & Baillargeon (2005) challenged that Measurement assumption by replacing spoken questions with non-verbal eye-gaze tracking, demonstrating implicit false-belief sensitivity in 15-month-olds and proving explicit tests heavily confound belief reasoning with verbal comprehension and executive inhibitory control. Extending this critique through cultural and neurodiversity Perspective, Milton's (2012) double empathy problem argues that misunderstandings between autistic and non-autistic individuals arise bidirectionally from mismatched communication styles rather than a one-sided autistic impairment—non-autistic peers equally misread autistic cues. Together, these insights transform ethical Responsibility in secondary schools: rather than designing interventions solely to train autistic teens to mask their natural communication, schools should cultivate mutual neurotype literacy, flexible classroom dialogue norms, and peer awareness across all students.",
        markScheme: [
          {
            point: "Contrasts classic explicit Sally-Anne findings (Baron-Cohen et al., 1985; ~85% vs ~20%) with earlier deficit interpretations.",
            keywords: ["baron-cohen", "85%", "20%", "deficit"],
          },
          {
            point: "Explains Onishi & Baillargeon's (2005) non-verbal 15-month eye-gaze finding showing implicit belief tracking.",
            keywords: ["15-month", "non-verbal", "eye-gaze", "implicit"],
          },
          {
            point: "Connects to Measurement validity: explicit tasks confound belief attribution with verbal comprehension and executive inhibitory control.",
            keywords: ["verbal comprehension", "inhibitory control", "confound"],
          },
          {
            point: "Defines Milton's (2012) double empathy problem: bidirectional communication breakdown between different neurotypes rather than one-sided impairment.",
            keywords: ["bidirectional", "neurotypes", "mismatched", "one-sided"],
          },
          {
            point: "Examines school Responsibility: shifting from one-sided autistic masking toward mutual cross-neurotype education and inclusive norms.",
            keywords: ["masking", "mutual", "inclusive", "literacy"],
          },
        ],
        markbands: [
          {
            band: "0",
            marks: [0, 0],
            descriptor: "No relevant analysis.",
          },
          {
            band: "1–2",
            marks: [1, 2],
            descriptor: "Briefly describes Theory of Mind or autism without accurately integrating Onishi & Baillargeon (2005) or Milton (2012).",
          },
          {
            band: "3",
            marks: [3, 3],
            descriptor: "Explains both Measurement demands and the double empathy concept accurately, with limited application to school Responsibility.",
          },
          {
            band: "4–5",
            marks: [4, 5],
            descriptor: "Rigorous HL examination synthesizing Baron-Cohen's baseline, Onishi & Baillargeon's Measurement critique, Milton's bidirectional Perspective, and concrete inclusive school Responsibility.",
          },
        ],
        commonError:
          "Describing the double empathy problem as meaning 'autistic people have twice as much empathy' instead of a bidirectional communication gap between different neurotypes.",
      },
      {
        id: "4-context-human-development-p4-q08",
        kind: "written",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Analyse",
        guideRef: "attachment-caregiving-culture",
        strategy: "HL Culture — Ecological fallacy & intra-cultural variation",
        marks: 5,
        question:
          "**HL Culture & Ecological Fallacy:** Using **van IJzendoorn & Kroonenberg's (1988)** meta-analysis—including both cross-national distributions and the **1.5× intra-cultural variation** benchmark—analyse why stereotyping national parenting styles commits the **ecological fallacy** and undermines cross-cultural **Perspective**.",
        hints: [
          "Cite key scope & universal finding: 32 studies across 8 countries (N = 1,990); Type B (Secure) was modal in every single nation (Japan 68%, West Germany 57%, GB 75%, Sweden 74%).",
          "Cite cultural variation in insecure styles: West Germany 35% Type A (pooled samples including Grossmann et al., 1985) and Japan 27% Type C / 5% Type A (pooled samples including Takahashi, 1986) reflecting caregiving norms + imposed etic bias.",
          "Explain the 1.5× intra-cultural > inter-cultural ratio (SES stress, urban/rural subcultures, family structure).",
          "Define ecological fallacy (inferring an individual infant's attachment from a country-level average) and link to Bias & Perspective.",
        ],
        modelAnswer:
          "van IJzendoorn & Kroonenberg (1988) pooled 32 Strange Situation studies across 8 nations (N = 1,990) and established that Type B (Secure) attachment was the modal classification in every single country—including 68% in Japan, 57% in West Germany, and 75% in Great Britain and 74% in Sweden. Although insecure categories shifted meaningfully with local socialization—35% Avoidant in West Germany (pooled samples including Grossmann et al., 1985, reflecting early independence norms) and 27% Resistant with 5% Avoidant in Japan (pooled samples including Takahashi, 1986, reflecting rare separations clashing with an imposed-etic protocol)—treating any nation as homogeneous is scientifically invalid. Crucially, variation within the same country was roughly 1.5 times greater than variation between countries, showing that socioeconomic stress, urban–rural subcultures, and family structure interact dynamically with national values. Predicting an individual German or Japanese infant's attachment from national percentages commits the ecological fallacy: applying aggregate group statistics stereotypically to individuals. Recognizing both universal secure capacity and high within-country diversity prevents ethnocentric Bias and strengthens nuanced cross-cultural Perspective.",
        markScheme: [
          {
            point: "Accurately states meta-analysis scope (32 studies, 8 countries, N = 1,990) and universal modal Type B finding (Japan 68%, West Germany 57%, GB 75%, Sweden 74%).",
            keywords: ["32", "1,990", "modal", "68%", "57%"],
          },
          {
            point: "Explains cross-national insecure shifts with cultural socialization and imposed-etic critique (Germany 35% A / Grossmann; Japan 27% C / Takahashi).",
            keywords: ["35%", "27%", "grossmann", "takahashi", "imposed-etic"],
          },
          {
            point: "Explains the ~1.5× intra-cultural > inter-cultural variation benchmark via SES stress, urban-rural subcultures, and family structure.",
            keywords: ["1.5", "socioeconomic", "subcultures", "within the same country"],
          },
          {
            point: "Defines the ecological fallacy accurately: inferring an individual's behaviour/attachment from aggregate national-level percentages.",
            keywords: ["aggregate", "individual", "stereotypically"],
          },
          {
            point: "Links analysis explicitly to avoiding ethnocentric Bias and advancing nuanced cross-cultural Perspective.",
            keywords: ["ethnocentric", "bias", "homogeneous", "nuanced"],
          },
        ],
        markbands: [
          {
            band: "0",
            marks: [0, 0],
            descriptor: "No relevant analysis.",
          },
          {
            band: "1–2",
            marks: [1, 2],
            descriptor: "Mentions Germany or Japan briefly without defining ecological fallacy or explaining intra-cultural variation.",
          },
          {
            band: "3",
            marks: [3, 3],
            descriptor: "Accurately reports cross-national percentages and mentions 1.5× variation, with partial explanation of ecological fallacy.",
          },
          {
            band: "4–5",
            marks: [4, 5],
            descriptor: "Precise HL Culture analysis weaving exact meta-analytic figures, imposed-etic critique, 1.5× intra-cultural nuance, ecological fallacy definition, and Perspective/Bias synthesis.",
          },
        ],
        commonError:
          "Claiming high intra-cultural variation means culture does not matter, or misremembering Germany and Japan as majority-insecure nations.",
      },
      {
        id: "4-context-human-development-p4-q09",
        kind: "written",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Evaluate",
        guideRef: "developmental-methods-ethics",
        strategy: "HL Paper 3 unseen longitudinal study evaluation",
        marks: 6,
        question:
          "**HL Paper 3 Methodological Evaluation:** A researcher conducts a 4-year longitudinal study of 200 adolescents testing whether an adaptive AI study app improves executive planning. Scores on the identical planning puzzle rise from 58.0 to 72.4 ({{p = 0.003}}, Cohen's {{d = 0.52}}), while 35% of participants—mainly lower-achieving students—drop out, and no control group was included. Evaluate the validity of concluding that the AI app caused lasting executive **Change**, addressing **Causality**, **Measurement**, and **Bias**.",
        hints: [
          "Acknowledge one genuine strength (longitudinal tracking follows intra-individual Change and avoids cohort confounds; moderate effect size d = 0.52 and p = 0.003).",
          "Critique **Causality**: absence of a non-AI control group confounds the app with normal adolescent PFC maturation (synaptic pruning/myelination) and schooling over 4 years.",
          "Critique **Measurement**: administering the *identical* puzzle across 4 years introduces practice effects.",
          "Critique **Bias**: 35% selective attrition (70 dropouts, mostly lower-achieving) inflates the Wave 2 mean ({{mu_\"observed\" = mu_\"true\" + \"Bias\"_\"dropout\"}}), proving statistical significance does not guarantee internal validity.",
          "Recommend concrete methodological remedies (randomized control group, parallel puzzle forms, retention support/attrition analysis).",
        ],
        modelAnswer:
          "Tracking the same cohort over four years avoids cross-sectional cohort confounds and captures within-person trajectories alongside a statistically significant, moderate score increase (p = 0.003, d = 0.52). Nevertheless, concluding that the AI app caused lasting executive Change suffers major Causality, Measurement, and Bias threats. Under Causality, omitting a randomized control group leaves the app completely confounded with natural adolescent prefrontal cortex maturation (pruning and myelination) and four years of regular secondary schooling—scores would likely rise even without the app. Under Measurement, reusing the identical planning puzzle creates strong practice effects from item familiarity, exaggerating genuine executive growth. Under Bias, losing 35% of the baseline sample (70 predominantly lower-achieving students) introduces severe selective attrition (μ_observed = μ_true + Bias_dropout), artificially pulling the final average upward; crucially, a small p-value cannot repair biased sampling or establish causation. To test true AI scaffolding efficacy, researchers should add a randomly assigned control group, use equivalent parallel puzzle forms, and conduct attrition-sensitivity analyses.",
        markScheme: [
          {
            point: "Acknowledges a balanced methodological strength (longitudinal design avoids cohort confounds / moderate effect size d = 0.52).",
            keywords: ["cohort confounds", "within-person", "moderate"],
          },
          {
            point: "Critiques Causality: lack of a randomized control group confounds the AI app with normal adolescent PFC maturation and schooling over four years.",
            keywords: ["prefrontal cortex", "schooling", "natural adolescent", "confounded"],
          },
          {
            point: "Critiques Measurement: administering the identical puzzle repeatedly causes practice effects that inflate later scores.",
            keywords: ["practice effects", "item familiarity", "identical planning puzzle"],
          },
          {
            point: "Critiques Bias: 35% selective attrition (70 lower-achieving dropouts) artificially inflates the final mean upward.",
            keywords: ["selective attrition", "70", "upward", "bias_dropout"],
          },
          {
            point: "Clarifies HL Paper 3 statistical reasoning: p = 0.003 and d = 0.52 do NOT guarantee internal validity or prove causal impact.",
            keywords: ["internal validity", "p-value", "repair"],
          },
          {
            point: "Proposes concrete methodological improvements (randomized control group, parallel test forms, attrition analysis).",
            keywords: ["parallel", "randomly assigned", "sensitivity"],
          },
        ],
        markbands: [
          {
            band: "0",
            marks: [0, 0],
            descriptor: "No relevant methodological evaluation.",
          },
          {
            band: "1–2",
            marks: [1, 2],
            descriptor: "Mentions dropout or control group briefly without linking to p-values, practice effects, or PFC maturation.",
          },
          {
            band: "3–4",
            marks: [3, 4],
            descriptor: "Identifies selective attrition, practice effects, and missing control group accurately, though statistical-vs-internal validity nuance or remedies are brief.",
          },
          {
            band: "5–6",
            marks: [5, 6],
            descriptor: "Sharp, balanced HL Paper 3 evaluation integrating Causality (maturation confound), Measurement (practice effects), Bias (35% selective attrition), statistical significance critique, and targeted design fixes.",
          },
        ],
        commonError:
          "Treating p = 0.003 and Cohen's d = 0.52 as proof that the AI app worked, or misidentifying the longitudinal design as having a cross-sectional cohort confound.",
      },
      {
        id: "4-context-human-development-p4-q10",
        kind: "written",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Discuss",
        guideRef: "brain-maturation-cognitive-dev",
        strategy: "Synoptic FA2027 Concept ERQ on Responsibility across Bio-Cog-Soc",
        marks: 6,
        question:
          "**Synoptic FA2027 Concept ERQ:** Discuss how psychological research in **Human Development** informs real-world social **Responsibility** across public policy and education, integrating empirical evidence from **adolescent neurodevelopment**, **early deprivation and resilience**, and **sociocultural scaffolding**.",
        hints: [
          "Anchor Biological/Sociocultural neurodevelopment in Casey/Steinberg & Chein et al. (2011) → Graduated Driver Licensing (GDL) laws and prosocial youth settings.",
          "Anchor Early Deprivation & Resilience in Rutter's ERA study (6-month sensitive period → deinstitutionalization/family foster care) AND Werner's Kauai study (one stable caring adult → youth mentoring programmes).",
          "Anchor Cognitive/Sociocultural education in Vygotsky's ZPD & Wood, Bruner & Ross's (1976) scaffolding → culturally responsive preschool/school pedagogy (e.g., Singapore NEL) and responsible AI tutoring.",
          "Include critical caveats (avoiding biological determinism, imposed-etic parenting mandates, and natural-experiment Causality limits).",
        ],
        modelAnswer:
          "Under IB Psychology FA2027, Human Development translates biopsychosocial science directly into societal Responsibility across law, welfare, and schooling. First, biological and sociocultural research on Casey and Steinberg's dual-systems model—supported by Chein et al.'s (2011) fMRI finding that peer observation amplifies adolescent ventral striatum reward reactivity while PFC control is still maturing—directly underpinned Graduated Driver Licensing (GDL) laws restricting teenage passengers for novice drivers, cutting fatal crashes without falsely portraying teens as incapable of rational judgement. Second, longitudinal evidence on developmental Change reshaped child welfare: Rutter's ERA natural experiment (near-complete catch-up when orphans moved to nurturing UK homes before 6 months versus elevated persistent disinhibited attachment after prolonged privation) alongside the Bucharest Early Intervention Project spurred global deinstitutionalization in favour of family-based foster care, while Werner & Smith's 40-year Kauai study demonstrated that pairing at-risk youth with at least one stable, caring adult mentor buffers chronic poverty across biological, cognitive, and sociocultural levels. Third, Vygotsky's ZPD and Wood, Bruner & Ross's (1976) fading scaffolding inform classroom pedagogy (such as Singapore's Nurturing Early Learners bilingual framework) and guide ethical AI tutoring design so digital tools support internalization rather than passive cognitive offloading. Crucially, responsible policy requires humility: practitioners must respect natural-experiment Causality limits, reject deterministic deficit stereotypes, and honour cultural Perspective rather than imposing Western caregiving mandates (van IJzendoorn & Kroonenberg, 1988).",
        markScheme: [
          {
            point: "Applies adolescent neurodevelopment (Casey/Steinberg; Chein et al., 2011) to Graduated Driver Licensing (GDL) policy without biological determinism.",
            keywords: ["chein", "graduated driver licensing", "gdl", "ventral striatum"],
          },
          {
            point: "Applies Rutter's ERA study (6-month sensitive-period catch-up) and Bucharest project to deinstitutionalization and early family foster-care reform.",
            keywords: ["rutter", "deinstitutionalization", "foster care", "6 months"],
          },
          {
            point: "Applies Werner's 40-year Kauai resilience study (multi-level protective factors + one stable caring adult) to community youth mentoring programmes.",
            keywords: ["werner", "kauai", "mentor", "poverty"],
          },
          {
            point: "Applies Vygotsky's ZPD and fading scaffolding (Wood, Bruner & Ross, 1976) to real-world early education (e.g., Singapore NEL) and responsible AI tutoring.",
            keywords: ["vygotsky", "nurturing early learners", "offloading", "internalization"],
          },
          {
            point: "Integrates Biological, Cognitive, and Sociocultural approaches cohesively under the Core Concepts of Responsibility and Change.",
            keywords: ["biopsychosocial", "sociocultural", "developmental change"],
          },
          {
            point: "Includes critical methodological/cultural caveats (natural-experiment Causality limits, avoiding deficit myths, cultural Perspective / avoiding Western mandates).",
            keywords: ["causality limits", "deficit stereotypes", "van ijzendoorn", "western caregiving"],
          },
        ],
        markbands: [
          {
            band: "0",
            marks: [0, 0],
            descriptor: "No relevant synoptic discussion.",
          },
          {
            band: "1–2",
            marks: [1, 2],
            descriptor: "Describes developmental studies generally with vague or generic mentions of policy or Responsibility.",
          },
          {
            band: "3–4",
            marks: [3, 4],
            descriptor: "Connects empirical studies from two or three areas to real-world policies accurately, with limited methodological or cultural evaluation.",
          },
          {
            band: "5–6",
            marks: [5, 6],
            descriptor: "Authoritative FA2027 synoptic essay integrating Biological, Cognitive, and Sociocultural studies (Chein, Rutter, Werner, Vygotsky) into concrete policy Responsibility with critical Causality and cultural caveats.",
          },
        ],
        commonError:
          "Summarising developmental studies in isolated paragraphs without linking each explicitly to real-world policy/educational Responsibility or evaluating cultural and methodological limits.",
      },
    ],
  },
];

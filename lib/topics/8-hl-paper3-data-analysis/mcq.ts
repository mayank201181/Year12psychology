// ---------------------------------------------------------------------------
// Topic 8 (HL Only): HL Paper 3 — Research Data Analysis & Source Evaluation
// 6 MCQ Papers × 20 MCQs = 120 audited HL MCQs (FA2027).
// ---------------------------------------------------------------------------
import type { Paper } from "../../types";

export const mcqPapers: Paper[] = [
  // =========================================================================
  // PAPER M1: Descriptive Statistics, Visual Traps & Inferential Logic [HL]
  // answerIndex target: [2, 0, 3, 1, 0, 2, 1, 3, 2, 0, 1, 3, 0, 2, 1]
  // =========================================================================
  {
    id: "8-hl-paper3-data-analysis-m1",
    title: "Paper M1: Descriptive Statistics, Visual Traps & Inferential Logic [HL]",
    level: "HL",
    questions: [
      {
        id: "8-hl-paper3-data-analysis-m1-q01",
        kind: "mcq",
        level: "HL",
        difficulty: "warmup",
        commandTerm: "Identify",
        guideRef: "quantitative-descriptive-visual",
        question:
          "A **Technology & Motivation** source table reports daily gaming duration for `N = 60` students as `Mean = 3.9 hours` and `Median = 1.8 hours`. What distribution shape does this divergence indicate, and which summary pair best describes the typical student?",
        options: [
          "Negatively skewed distribution; report the mean and standard deviation.",
          "Symmetrical normal distribution; report the mean and total range.",
          "Positively skewed distribution; report the median and interquartile range.",
          "Bimodal categorical distribution; report the mode and total range.",
        ],
        answerIndex: 2,
        explanation:
          "Because the mean (`3.9 h`) sits far above the median (`1.8 h`), a right tail of extreme high-hour gamers is pulling the mean upward — classic **positive skew**. For skewed distributions, the **median and IQR** resist outliers and represent the typical participant accurately; negative skew would show `Mean < Median`.",
        hints: [
          "Compare the relative size of the mean (`3.9`) and the median (`1.8`).",
          "Extreme high values drag the mean into the right tail, creating positive skew where outlier-resistant statistics are needed.",
        ],
      },
      {
        id: "8-hl-paper3-data-analysis-m1-q02",
        kind: "mcq",
        level: "HL",
        difficulty: "warmup",
        commandTerm: "Explain",
        guideRef: "quantitative-descriptive-visual",
        question:
          "In a cross-cultural survey of intrinsic study motivation (scale `0–100`), Cohort X scores `M = 72, SD = 4.1` and Cohort Y scores `M = 72, SD = 19.6`. What is the most accurate statistical interpretation of the standard deviation difference?",
        options: [
          "Cohort X's scores cluster tightly around 72, whereas Cohort Y shows much wider individual variability.",
          "Cohort Y achieved significantly higher overall motivation because its standard deviation is nearly five times larger.",
          "Cohort X suffered from more extreme outliers because smaller standard deviations indicate skewed tails.",
          "Both cohorts display identical score consistency because their arithmetic means are both equal to 72.",
        ],
        answerIndex: 0,
        explanation:
          "Standard deviation quantifies the typical distance of individual scores from the mean. With identical means (`72`), Cohort X's small `SD = 4.1` indicates tight consistency, whereas Cohort Y's large `SD = 19.6` signals broad individual dispersion (possibly reflecting unmeasured subgroups). A larger SD never implies higher average motivation.",
        hints: [
          "Standard deviation measures spread around the mean, not the average level itself.",
        ],
      },
      {
        id: "8-hl-paper3-data-analysis-m1-q03",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Calculate",
        guideRef: "quantitative-descriptive-visual",
        question:
          "Seven Year 12 participants log how many smartphone notifications they checked during a 60-minute revision session: `14, 16, 18, 19, 21, 22, 90`. What is the **interquartile range (IQR)** of this dataset?",
        options: [
          "19 notifications",
          "76 notifications",
          "10 notifications",
          "6 notifications",
        ],
        answerIndex: 3,
        explanation:
          "For `N = 7` ordered values, the median is the 4th score (`19`). Excluding the median leaves lower half `14, 16, 18` (`Q₁ = 16`) and upper half `21, 22, 90` (`Q₃ = 22`). Therefore {{IQR = Q_3 - Q_1 = 22 - 16 = 6}} notifications. `76` is the full range (`90 − 14`), which is distorted by the outlier `90`.",
        hints: [
          "First find the median (4th value of the 7 ordered scores) to split the data into lower and upper halves.",
          "Find `Q₁` (median of `14, 16, 18`) and `Q₃` (median of `21, 22, 90`), then subtract `Q₃ − Q₁`.",
        ],
      },
      {
        id: "8-hl-paper3-data-analysis-m1-q04",
        kind: "mcq",
        level: "HL",
        difficulty: "warmup",
        commandTerm: "Identify",
        guideRef: "quantitative-descriptive-visual",
        question:
          "A researcher records each participant's primary social-media platform (`Instagram`, `TikTok`, `WeChat`, `YouTube`) in a Culture & Technology survey. Which measure of central tendency is mathematically valid for this variable?",
        options: [
          "Arithmetic mean, because it incorporates every categorical response.",
          "Mode, because nominal categories can only be summarised by frequency.",
          "Median, because platform names can be ordered alphabetically to find a midpoint.",
          "Interquartile range, because categorical counts require quartile boundaries.",
        ],
        answerIndex: 1,
        explanation:
          "Platform choice is **nominal (categorical)** data with no numerical magnitude or intrinsic rank order, so neither a mean nor a median can be meaningfully calculated. The **mode** (most frequent category) is the only valid measure of central tendency for nominal variables.",
        hints: [
          "Identify the level of measurement (nominal, ordinal, interval, or ratio) for platform names.",
        ],
      },
      {
        id: "8-hl-paper3-data-analysis-m1-q05",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Calculate",
        guideRef: "quantitative-descriptive-visual",
        question:
          "After replacing competitive class rankings with autonomy-supportive feedback, a cohort's mean intrinsic motivation score rises from `40` to `52`. What is the **percentage increase** in mean motivation?",
        options: [
          "30.0% increase",
          "23.1% increase",
          "12.0% increase",
          "46.0% increase",
        ],
        answerIndex: 0,
        explanation:
          "Percentage change divides the difference by the **original baseline (`40`)**: {{((52 - 40)/40) * 100 = (12/40) * 100 = 30.0%}}. Dividing by the new score (`12/52 ≈ 23.1%`) is a frequent calculation trap, and `12.0` is only the raw point gain.",
        hints: [
          "Use percentage change = `((New − Old) / Old) × 100`.",
          "Divide the `12`-point gain by the baseline `40`, not by the final score `52`.",
        ],
      },
      {
        id: "8-hl-paper3-data-analysis-m1-q06",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Distinguish",
        guideRef: "quantitative-descriptive-visual",
        question:
          "A Paper 3 bar chart displays two group means with vertical error bars. Why must an HL analyst verify in the caption whether the error bars represent **±1 SD** rather than **95% confidence intervals (95% CI)**?",
        options: [
          "±1 SD bars always prove statistical significance, whereas 95% CI bars apply only to qualitative themes.",
          "95% CI bars measure the spread of raw scores, whereas ±1 SD bars shrink automatically as sample size grows.",
          "±1 SD shows raw individual score dispersion, whereas 95% CI reflects precision of the estimated population mean.",
          "±1 SD bars remove extreme outliers automatically, whereas 95% CI bars include every bivariate anomaly.",
        ],
        answerIndex: 2,
        explanation:
          "**±1 SD** describes how widely individual participants' scores scatter around the sample mean (roughly unchanging as `n` grows), whereas a **95% CI** gauges the uncertainty of the sample mean as an estimate of the population mean and narrows as `n` increases. Confusing the two leads to false visual inferences about significance and consistency.",
        hints: [
          "Ask which statistic describes raw participant spread versus precision of the sample mean.",
          "Remember that standard error (`SD / sqrt(n)`) shrinks when sample size `n` increases, narrowing a 95% CI.",
        ],
      },
      {
        id: "8-hl-paper3-data-analysis-m1-q07",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Analyse",
        guideRef: "quantitative-descriptive-visual",
        question:
          "On an easy 20-item digital-literacy motivation quiz, `85%` of participants score `19` or `20`, while a few score between `9` and `14`. What statistical distortion has occurred, and how does it affect the distribution?",
        options: [
          "Floor effect producing positive skew and artificially inflating the standard deviation.",
          "Ceiling effect producing negative skew and compressing variability near the top score.",
          "Normal distribution producing symmetrical tails and maximising statistical power.",
          "Truncated baseline producing an identical mean, median, and mode across groups.",
        ],
        answerIndex: 1,
        explanation:
          "When an instrument is too easy, scores pile up against the maximum (`20`) — a **ceiling effect**. The low tail of `9–14` creates **negative skew** (`Mean < Median`) and artificially compresses spread at the upper bound, masking real differences among high-performing participants (**Measurement** flaw).",
        hints: [
          "When scores bunch against the top limit of a test, is that a floor or ceiling effect?",
          "A few much lower scores pull the tail to the left (`Mean < Median`), creating negative skew.",
        ],
      },
      {
        id: "8-hl-paper3-data-analysis-m1-q08",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Evaluate",
        guideRef: "quantitative-descriptive-visual",
        diagram: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 190" role="img" aria-label="Bar chart of two group means labelled Group A at 75.5 and Group B at 73.5 with vertical axis running from 70 to 80">
  <rect x="0" y="0" width="360" height="190" rx="10" fill="#ffffff"/>
  <text x="180" y="22" font-size="11.5" font-weight="800" text-anchor="middle" fill="#1c1630">Self-Reported Study Focus (0–100 Scale)</text>
  <line x1="65" y1="36" x2="65" y2="152" stroke="#1c1630" stroke-width="1.5"/>
  <line x1="65" y1="152" x2="320" y2="152" stroke="#1c1630" stroke-width="1.5"/>
  <text x="58" y="42" font-size="9.5" text-anchor="end" fill="#5b5375">80</text>
  <text x="58" y="98" font-size="9.5" text-anchor="end" fill="#5b5375">75</text>
  <text x="58" y="154" font-size="9.5" text-anchor="end" fill="#5b5375">70</text>
  <line x1="65" y1="94" x2="320" y2="94" stroke="#e2dcf0" stroke-dasharray="3,3"/>
  <rect x="108" y="88" width="60" height="64" rx="4" fill="#7c3aed"/>
  <text x="138" y="82" font-size="10" font-weight="800" text-anchor="middle" fill="#4c1d95">75.5</text>
  <rect x="218" y="111" width="60" height="41" rx="4" fill="#0d9488"/>
  <text x="248" y="105" font-size="10" font-weight="800" text-anchor="middle" fill="#115e59">73.5</text>
  <text x="138" y="169" font-size="10" font-weight="700" text-anchor="middle" fill="#1c1630">Group A (SD=12)</text>
  <text x="248" y="169" font-size="10" font-weight="700" text-anchor="middle" fill="#1c1630">Group B (SD=12)</text>
</svg>`,
        question:
          "Inspect the Source A bar chart above from a Technology attention study (0–100 focus scale). What is the most serious **visual and statistical** flaw in presenting these findings this way?",
        options: [
          "The bars should be plotted as a scatterplot because Group A and Group B are continuous ratio variables.",
          "Group B has a smaller standard deviation than Group A, making parametric comparisons impossible.",
          "The vertical axis extends too high to 80, compressing a massive difference between the two conditions.",
          "The vertical axis is truncated at 70 and omits error bars, visually exaggerating a tiny 2-point gap.",
        ],
        answerIndex: 3,
        explanation:
          "Because the y-axis starts at `70` instead of `0`, a `2`-point gap (`75.5 vs 73.5` on a 100-point scale) makes Group A's bar appear over `50%` taller than Group B's! Omitting error bars also hides the huge `SD = 12` (`d = 2/12 = 0.17`, negligible practical effect).",
        hints: [
          "Look closely at the bottom number on the vertical axis and compare the raw gap (`75.5 − 73.5`) with the `0–100` scale.",
          "Also notice what is missing from the tops of the bars given `SD = 12` in each group.",
        ],
      },
      {
        id: "8-hl-paper3-data-analysis-m1-q09",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Define",
        guideRef: "inferential-pvalues-effect-size",
        question:
          "An HL Paper 3 experiment testing culturally adapted motivation prompts reports `p = 0.032` (two-tailed, `α = 0.05`). Which statement gives the **mathematically exact** meaning of `p = 0.032`?",
        options: [
          "There is a 3.2% probability that the null hypothesis is true for this population.",
          "There is a 96.8% probability that the cultural prompts causally improved student motivation.",
          "If the null hypothesis were true, data at least this extreme would occur 3.2% of the time by chance.",
          "Only 3.2% of participants in the experimental group failed to respond to the motivational prompts.",
        ],
        answerIndex: 2,
        explanation:
          "A `p`-value is strictly conditional on `H₀` being true: `P(data at least this extreme | H₀ is true) = 0.032`. Treating `p` as `P(H₀ is true)` or `1 − p` as '96.8% proof of causality' is the classic prosecutor's fallacy penalised in IB HL Paper 3.",
        hints: [
          "A `p`-value always assumes one specific hypothesis is true first — which one?",
          "It gives the probability of the *observed data* under `H₀`, never the probability of `H₀` itself.",
        ],
      },
      {
        id: "8-hl-paper3-data-analysis-m1-q10",
        kind: "mcq",
        level: "HL",
        difficulty: "warmup",
        commandTerm: "Determine",
        guideRef: "inferential-pvalues-effect-size",
        question:
          "A research team sets a strict significance threshold of `α = 0.01` before analysing an AI-tutoring trial, and obtains `p = 0.024`. What is the correct statistical decision?",
        options: [
          "Fail to reject H₀ because p = 0.024 exceeds the pre-set α = 0.01 threshold.",
          "Reject H₀ because any p-value below 0.05 automatically demonstrates significance.",
          "Accept H₀ as conclusively proven because p = 0.024 shows zero group difference.",
          "Switch to a one-tailed α = 0.05 threshold post hoc so the finding becomes publishable.",
        ],
        answerIndex: 0,
        explanation:
          "Statistical decisions must follow the **pre-set** `α`: since `0.024 ≥ 0.01`, the team must **fail to reject `H₀`** (not 'prove `H₀`'). Shifting `α` or switching to a one-tailed test after seeing `p = 0.024` is **p-hacking**, which inflates Type I error.",
        hints: [
          "Compare `p = 0.024` strictly against the pre-set `α = 0.01`, not the default `0.05`.",
        ],
      },
      {
        id: "8-hl-paper3-data-analysis-m1-q11",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Identify",
        guideRef: "inferential-pvalues-effect-size",
        question:
          "A commercial cognitive-training app has **zero real effect** on working memory in the population, yet an experimental study accidentally reports `p = 0.038` and rejects `H₀`. What statistical error has occurred?",
        options: [
          "Type II error (false negative), caused by excessive sample size.",
          "Type I error (false positive), rejecting a true null hypothesis.",
          "Quantification bias, converting qualitative codes into percentages.",
          "Construct drift, failing to operationalize working-memory span.",
        ],
        answerIndex: 1,
        explanation:
          "When `H₀` is actually true (zero real effect) yet the test rejects `H₀`, the researchers have committed a **Type I error (false positive)**, whose single-test probability equals `α` (`0.05`). A Type II error would mean failing to detect a genuinely effective app.",
        hints: [
          "In reality, is `H₀` true or false in this scenario?",
          "Rejecting a true `H₀` = false alarm = Type I error (`α`).",
        ],
      },
      {
        id: "8-hl-paper3-data-analysis-m1-q12",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Explain",
        guideRef: "inferential-pvalues-effect-size",
        question:
          "A pilot study of a culturally responsive mentoring programme uses only `n = 10` students per group, finds a promising mean gain (`d = 0.65`), yet reports `p = 0.16` (non-significant at `α = 0.05`). Which statistical risk best explains this outcome?",
        options: [
          "Elevated Type I error caused by testing too many participants simultaneously.",
          "Inflated Bonferroni correction reducing the effect size below practical relevance.",
          "Ceiling effect preventing any participant from scoring above the group median.",
          "Elevated Type II error (low statistical power) caused by the very small sample size.",
        ],
        answerIndex: 3,
        explanation:
          "With only `n = 10` per group, statistical **power (`1 − β`)** is very low, so even a genuine medium-to-large effect (`d = 0.65`) easily produces `p > 0.05`. Dismissing the programme as ineffective would risk a **Type II error (false negative)**.",
        hints: [
          "If a real medium-to-large effect (`d = 0.65`) fails to reach `p < 0.05`, is that a false positive or a false negative?",
          "Small sample sizes reduce statistical power (`1 − β`) and raise the risk of missing real effects.",
        ],
      },
      {
        id: "8-hl-paper3-data-analysis-m1-q13",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Calculate",
        guideRef: "inferential-pvalues-effect-size",
        question:
          "A Technology survey runs `5` separate significance tests comparing screen habits across motivational subscales at a family-wise error rate of `α = 0.05`. One subscale yields `p = 0.022`. Applying a **Bonferroni correction**, what is the adjusted threshold and verdict?",
        options: [
          "Adjusted α = 0.010; p = 0.022 is no longer statistically significant.",
          "Adjusted α = 0.250; p = 0.022 remains strongly statistically significant.",
          "Adjusted α = 0.025; p = 0.022 remains statistically significant at p < 0.025.",
          "Adjusted α = 0.005; p = 0.022 proves a Type II error has occurred.",
        ],
        answerIndex: 0,
        explanation:
          "Bonferroni adjustment divides the family-wise `α` by the number of tests `k`: {{α_\"adj\" = 0.05 / 5 = 0.010}}. Because `0.022 > 0.010`, the result is **no longer statistically significant**, guarding against multiple-comparison Type I error inflation.",
        hints: [
          "Compute the Bonferroni-adjusted alpha using `α_adj = α / k` with `α = 0.05` and `k = 5`.",
          "Compare `p = 0.022` with `0.010`: is `p` smaller than `α_adj`?",
        ],
      },
      {
        id: "8-hl-paper3-data-analysis-m1-q14",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Distinguish",
        guideRef: "inferential-pvalues-effect-size",
        question:
          "Why is tightening the significance level from `α = 0.05` to `α = 0.01` without increasing sample size described as a **statistical trade-off**?",
        options: [
          "It reduces both Type I and Type II errors simultaneously while doubling Cohen's d.",
          "It eliminates researcher confirmation bias while guaranteeing high ecological validity.",
          "It lowers the probability of a Type I false positive but raises the risk of a Type II false negative.",
          "It converts a non-parametric correlation directly into a causal experimental finding.",
        ],
        answerIndex: 2,
        explanation:
          "Lowering `α` from `0.05` to `0.01` requires stronger evidence before rejecting `H₀`, cutting false-positive (**Type I**) risk — but at fixed `N`, demanding a stricter cutoff makes real effects harder to detect, increasing false-negative (**Type II, `β`**) risk.",
        hints: [
          "Think of a stricter courtroom standard of proof: fewer innocent people are wrongly convicted, but what happens to guilty defendants?",
          "Stricter `α` cuts Type I error while reducing power (`1 − β`), raising Type II error.",
        ],
      },
      {
        id: "8-hl-paper3-data-analysis-m1-q15",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Evaluate",
        guideRef: "inferential-pvalues-effect-size",
        question:
          "A national digital-wellbeing study (`N = 12,000` adolescents) compares heavy vs light social-media users and reports `M₁ = 68.4` vs `M₂ = 69.1` (100-point scale), `p = 0.002`, and `d = 0.06`. Which Paper 3 conclusion is most defensible?",
        options: [
          "The low p-value proves social-media use causes severe emotional harm across adolescents.",
          "The gap is statistically significant due to huge N, yet practically negligible (d = 0.06) and non-causal.",
          "Because d = 0.06 is below 0.20, the researchers must have miscalculated p = 0.002.",
          "The study suffers from a Type II error because the mean difference is less than one point.",
        ],
        answerIndex: 1,
        explanation:
          "With `N = 12,000`, standard errors become tiny, so a `0.7`-point gap easily reaches `p = 0.002` (**statistically significant**). Yet `d = 0.06` (`< 0.20`) shows **negligible practical significance**, and comparing natural heavy vs light users is observational rather than experimental (**Causality**).",
        hints: [
          "Separate what `p = 0.002` says (unlikely due to sampling noise at `N = 12,000`) from what `d = 0.06` says (magnitude).",
          "Check whether participants were randomly assigned to heavy vs light social-media use.",
        ],
      },
      {
        id: "8-hl-paper3-data-analysis-m1-q16",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Analyse",
        guideRef: "quantitative-descriptive-visual",
        question:
          "Source A reports scores on an online cultural-empathy simulation (`0–100`) as `Mean = 64.0`, `Median = 79.5`, `SD = 21.4`, and `IQR = 11.0`. What distribution shape explains this `15.5`-point gap, and which summary pair is most appropriate?",
        options: [
          "Positively skewed distribution pulled upward by high scores; report mean and standard deviation.",
          "Symmetrical normal distribution with tight consistency; report mean and interquartile range.",
          "Bimodal nominal distribution with equal tails; report mode and total range.",
          "Negatively skewed distribution pulled downward by low outliers; report median and IQR.",
        ],
        answerIndex: 3,
        explanation:
          "Because the arithmetic mean (`64.0`) sits far below the median (`79.5`), unusually low outliers are pulling the left tail downward — classic **negative skew** (`Mean < Median`). Reporting **median and IQR** resists those low anomalies; a common trap is reversing the skew rule and calling `Mean < Median` positive skew.",
        hints: [
          "Compare `Mean = 64.0` against `Median = 79.5`: which tail is being dragged away from the centre?",
          "When `Mean < Median`, diagnose negative skew and select outlier-resistant statistics.",
        ],
      },
      {
        id: "8-hl-paper3-data-analysis-m1-q17",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Evaluate",
        guideRef: "quantitative-descriptive-visual",
        question:
          "An EdTech dashboard plots student engagement scores across `Month 1`, `Month 2`, `Month 6`, and `Month 18` at equal horizontal intervals, starting right after a mid-term slump. What **Bias & Measurement** flaw is illustrated?",
        options: [
          "Unequal x-axis intervals and a cherry-picked start window distort the apparent rate of change and hide baseline trends.",
          "An honest zero-origin y-axis compresses meaningful motivational gains into an unreadable horizontal line.",
          "Standardized ±1 SD error bars conceal the difference between ordinal Likert rankings and ratio time scores.",
          "Including 18 months of longitudinal points violates parametric assumptions required for visual line graphs.",
        ],
        answerIndex: 0,
        explanation:
          "Spacing `1`-month, `4`-month, and `12`-month gaps identically along the horizontal axis (**unequal axis intervals**) while beginning immediately after a temporary dip (**cherry-picked time window**) manufactures an illusion of rapid, steady improvement. A common trap is checking only the y-axis origin while ignoring x-axis spacing and missing pre-intervention baselines.",
        hints: [
          "Look at the time gaps between `Month 1`, `Month 2`, `Month 6`, and `Month 18` — are they equal?",
          "Consider how starting a trend line right after a temporary low point alters the visual story.",
        ],
      },
      {
        id: "8-hl-paper3-data-analysis-m1-q18",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Calculate",
        guideRef: "quantitative-descriptive-visual",
        question:
          "After replacing variable-ratio pop-up alerts with scheduled study summaries, adolescents' mean daily distraction interruptions fall from `80` to `56`. What is the **percentage decrease** in interruptions?",
        options: [
          "24.0% decrease",
          "42.9% decrease",
          "30.0% decrease",
          "70.0% decrease",
        ],
        answerIndex: 2,
        explanation:
          "Percentage decrease divides the raw drop (`80 − 56 = 24`) by the **original baseline (`80`)**: {{((80 - 56) / 80) * 100 = (24 / 80) * 100 = 30.0%}}. A frequent exam trap is dividing by the *new* score (`24 / 56 ≈ 42.9%`), or reporting the raw drop (`24.0`) or remaining proportion (`56 / 80 = 70.0%`) instead of the percentage reduction.",
        hints: [
          "Compute the raw drop (`80 − 56 = 24`) first.",
          "Always divide the change by the **baseline (`80`)**, not by the post-intervention figure (`56`).",
        ],
      },
      {
        id: "8-hl-paper3-data-analysis-m1-q19",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Distinguish",
        guideRef: "inferential-pvalues-effect-size",
        question:
          "Researchers plan a cross-cultural experiment testing whether adaptive AI coaching alters revision persistence, where prior studies have reported conflicting gains and losses. Which **alternative hypothesis (`H₁`)** is most appropriate?",
        options: [
          "A directional (one-tailed) hypothesis predicting adaptive AI will strictly increase persistence scores.",
          "A null hypothesis predicting that any sample difference will be proven statistically meaningful.",
          "A deductive qualitative hypothesis predicting that exactly half of all students will dislike coaching.",
          "A non-directional (two-tailed) hypothesis predicting persistence scores will differ between conditions.",
        ],
        answerIndex: 3,
        explanation:
          "Because prior cross-cultural evidence is conflicting (effects could move either upward or downward), researchers must state a **non-directional (two-tailed) `H₁`** predicting a difference without fixing its direction. A common trap is choosing a one-tailed hypothesis to make reaching `p < 0.05` easier when prior theory does not justify a single direction.",
        hints: [
          "When previous findings point in *both* directions, should `H₁` commit to only an increase or test both tails?",
          "Match conflicting prior evidence to a two-tailed (non-directional) alternative hypothesis.",
        ],
      },
      {
        id: "8-hl-paper3-data-analysis-m1-q20",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Evaluate",
        guideRef: "inferential-pvalues-effect-size",
        question:
          "A randomized Motivation trial (`n = 18` per group, `α = 0.05`) has low statistical power (`1 − β = 0.38`), creating a high risk of missing a genuine effect. Which revision raises statistical power **without** inflating Type I error (`α`)?",
        options: [
          "Relaxing the significance cutoff from α = 0.05 to α = 0.20 while keeping n = 18 per group.",
          "Increasing sample size per group and standardizing testing procedures to reduce measurement noise (SD).",
          "Running ten unplanned subgroup tests until one subscale yields a p-value below 0.05.",
          "Tightening the significance cutoff to α = 0.001 while keeping the same small sample size.",
        ],
        answerIndex: 1,
        explanation:
          "Statistical power (`1 − β`) rises when sample size **`N` increases** and **measurement noise (`SD`) decreases**, allowing genuine effects to stand out above sampling variability while keeping `α = 0.05` fixed. A common trap is thinking relaxing `α` to `0.20` or running unplanned tests is acceptable — both severely inflate Type I false positives — whereas tightening `α` to `0.001` at fixed `N` lowers power even further.",
        hints: [
          "Recall the three drivers of low power (`β`): small `N`, noisy measurement (`large SD`), and overly strict `α`.",
          "Eliminate any revision that raises false-positive (`Type I`) risk or lowers power further.",
        ],
      },
    ],
  },

  // =========================================================================
  // PAPER M2: Effect Sizes, Correlations & Qualitative Rigour [HL]
  // answerIndex target: [1, 3, 0, 2, 3, 1, 2, 0, 3, 1, 2, 3, 0, 1, 2]
  // =========================================================================
  {
    id: "8-hl-paper3-data-analysis-m2",
    title: "Paper M2: Effect Sizes, Correlations & Qualitative Rigour [HL]",
    level: "HL",
    questions: [
      {
        id: "8-hl-paper3-data-analysis-m2-q01",
        kind: "mcq",
        level: "HL",
        difficulty: "warmup",
        commandTerm: "Calculate",
        guideRef: "inferential-pvalues-effect-size",
        question:
          "In a randomized Motivation experiment (`n₁ = 35, n₂ = 35`), the autonomy-choice group scores `M₁ = 68 (SD = 8)` and the no-choice control scores `M₂ = 60 (SD = 8)`. What is **Cohen's `d`**, and how is its magnitude classified?",
        options: [
          "d = 0.50 (medium practical effect)",
          "d = 1.00 (large practical effect)",
          "d = 0.13 (negligible practical effect)",
          "d = 8.00 (unstandardized raw difference)",
        ],
        answerIndex: 1,
        explanation:
          "Since both groups share `SD = 8`, {{SD_\"pooled\" = 8}}. Thus {{d = (68 - 60)/8 = 8/8 = 1.00}}. Because `|d| ≥ 0.80`, this represents a **large** practical effect size (one full standard deviation apart).",
        hints: [
          "Use Cohen's `d = (M₁ − M₂) / SD_pooled`; when `SD₁ = SD₂ = 8`, `SD_pooled = 8`.",
          "Recall Cohen's benchmarks: `0.2` small, `0.5` medium, `0.8` large.",
        ],
      },
      {
        id: "8-hl-paper3-data-analysis-m2-q02",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Analyse",
        guideRef: "inferential-pvalues-effect-size",
        question:
          "Two studies test identical AI revision flashcards. Study 1 (`N = 40`) reports `d = 0.55, p = 0.09`; Study 2 (`N = 400`) reports `d = 0.55, p < 0.001`. Why does Cohen's `d` remain identical while `p` drops sharply?",
        options: [
          "Cohen's d automatically adjusts for researcher bias, whereas p-values ignore mean differences.",
          "Study 2 must have reduced standard deviation by ten times to achieve p < 0.001.",
          "Study 1 committed a Type I error because p = 0.09 exceeds the 0.05 significance cutoff.",
          "Cohen's d is scale-free and independent of sample size, whereas p shrinks as N grows.",
        ],
        answerIndex: 3,
        explanation:
          "**Cohen's `d`** depends only on group means and standard deviations — it is unaffected by sample size `N`. In contrast, the **`p`-value** depends heavily on `N` (via standard error `SD / sqrt(n)`), so scaling up from `N = 40` to `N = 400` raises statistical power and drives `p` below `0.001`.",
        hints: [
          "Inspect the formula for Cohen's `d`: does sample size `N` appear anywhere inside `(M₁ − M₂) / SD_pooled`?",
          "Then consider why a tenfold jump in `N` makes the same `0.55 SD` difference far less likely to be sampling noise.",
        ],
      },
      {
        id: "8-hl-paper3-data-analysis-m2-q03",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Determine",
        guideRef: "inferential-pvalues-effect-size",
        question:
          "A researcher correlates students' **ordinal** rank on a single 5-point Likert item ('I trust AI grading') with heavily positively skewed daily chatbot minutes. Which correlation coefficient is most appropriate?",
        options: [
          "Spearman's rho (ρ), because it is non-parametric and evaluates monotonic rank order.",
          "Pearson's r, because it requires only nominal categories and tolerates extreme skew.",
          "Cohen's d, because it calculates shared variance between two ordinal scales.",
          "Chi-square (χ²), because it quantifies the slope of continuous skewed variables.",
        ],
        answerIndex: 0,
        explanation:
          "**Spearman's `ρ` (rho)** converts scores into ranks, making it the appropriate non-parametric choice for **ordinal** variables and **heavily skewed** distributions with outliers. Pearson `r` assumes interval/ratio data, approximate normality, and linearity.",
        hints: [
          "Distinguish parametric (`Pearson r`) from non-parametric rank-order (`Spearman ρ`) correlations.",
          "Single Likert items are ordinal and extreme outliers violate Pearson `r` assumptions.",
        ],
      },
      {
        id: "8-hl-paper3-data-analysis-m2-q04",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Calculate",
        guideRef: "inferential-pvalues-effect-size",
        question:
          "In a cross-cultural teamwork study (`n₁ = 25, n₂ = 25`), Group 1 scores `M₁ = 45 (SD₁ = 6)` and Group 2 scores `M₂ = 39 (SD₂ = 8)`. Using equal-`n` pooled SD, what is **Cohen's `d`** (to 2 decimal places)?",
        options: [
          "d = 0.43",
          "d = 0.60",
          "d = 0.85",
          "d = 1.00",
        ],
        answerIndex: 2,
        explanation:
          "First compute equal-`n` pooled SD: {{SD_\"pooled\" = sqrt((6^2 + 8^2)/2) = sqrt((36 + 64)/2) = sqrt(50) ≈ 7.071}}. Then {{d = (45 - 39)/7.071 = 6 / 7.071 ≈ 0.85}} (large effect). Notice `6 / 7 = 0.857` (simple average of SDs) is close, while `6/14 = 0.43` mistakenly adds the SDs.",
        hints: [
          "For equal sample sizes, compute `SD_pooled = sqrt((SD₁² + SD₂²) / 2)`.",
          "`6² + 8² = 36 + 64 = 100`; divide by `2` to get `50`, take `sqrt(50) ≈ 7.07`, then divide `45 − 39 = 6` by `7.07`.",
        ],
      },
      {
        id: "8-hl-paper3-data-analysis-m2-q05",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Evaluate",
        guideRef: "inferential-pvalues-effect-size",
        question:
          "A longitudinal survey finds `r = +0.52, p < 0.001` between adolescents' evening notification count and next-day daytime fatigue. Why does **Causality** remain unestablished?",
        options: [
          "Because `r = +0.52` is too weak to be statistically significant even when `p < 0.001`.",
          "Because positive correlations can never show real relationships unless Cohen's d exceeds 0.80.",
          "Because notification count is a ratio variable that cannot be correlated with self-reported fatigue.",
          "Because reverse causality and third variables such as exam anxiety or late bedtime are uncontrolled.",
        ],
        answerIndex: 3,
        explanation:
          "Even a highly significant correlation (`p < 0.001`) cannot rule out **reverse directionality** (already exhausted or anxious teens checking phones later at night) or **third variables** (academic stress, caffeine, irregular sleep schedules) because neither variable was randomly manipulated.",
        hints: [
          "Recall the two classic alternative explanations that prevent causal inference in correlational research.",
          "Could fatigue/stress drive phone checking, or could a third factor drive both?",
        ],
      },
      {
        id: "8-hl-paper3-data-analysis-m2-q06",
        kind: "mcq",
        level: "HL",
        difficulty: "warmup",
        commandTerm: "Distinguish",
        guideRef: "qualitative-coding-trustworthiness",
        question:
          "A researcher analyses interview transcripts about online study groups by applying Deci & Ryan's Self-Determination Theory (`Autonomy`, `Competence`, `Relatedness`) as pre-defined coding categories. Which coding approach is this, and what is its main **Bias** risk?",
        options: [
          "Inductive coding; risks ignoring all existing psychological theories during analysis.",
          "Deductive coding; risks confirmation bias by overlooking culture-specific themes outside the theory.",
          "Latent coding; risks quantification bias by counting exact word frequencies across transcripts.",
          "Negative-case coding; risks lowering dependability by preserving contradictory quotes.",
        ],
        answerIndex: 1,
        explanation:
          "Starting with a pre-existing theoretical framework (`SDT`) to sort transcript excerpts is **deductive (top-down) coding**. While efficient for testing theory, it risks **confirmation bias** (and imposed-etic framing) if participants express motives—such as filial duty or face-saving—that do not fit neatly into the pre-set categories.",
        hints: [
          "Is moving from a pre-existing theory down to data **inductive** or **deductive**?",
          "Think about what a coder might miss when actively hunting only for SDT's three needs.",
        ],
      },
      {
        id: "8-hl-paper3-data-analysis-m2-q07",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Calculate",
        guideRef: "inferential-pvalues-effect-size",
        question:
          "A Technology study reports Pearson `r = −0.40` between frequency of media multitasking during lectures and reading-comprehension test scores. What percentage of variance in comprehension is **shared** with multitasking, and what percentage remains **unexplained**?",
        options: [
          "40% shared variance and 60% unexplained variance.",
          "−16% shared variance and 116% unexplained variance.",
          "16% shared variance and 84% unexplained variance.",
          "80% shared variance and 20% unexplained variance.",
        ],
        answerIndex: 2,
        explanation:
          "The coefficient of determination is {{r^2 = (-0.40)^2 = +0.16}}, meaning **16%** of variance is shared and {{100% - 16% = 84%}} is due to other variables (prior knowledge, sleep, note-taking skill). Squaring a negative `r` always yields a positive percentage!",
        hints: [
          "Square `r = −0.40` and multiply by `100` to obtain percentage shared variance (`r²`).",
          "Remember that `(−0.40) × (−0.40)` is positive, and unexplained variance is `100% − r²%`.",
        ],
      },
      {
        id: "8-hl-paper3-data-analysis-m2-q08",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Identify",
        guideRef: "qualitative-coding-trustworthiness",
        question:
          "In a Culture & Motivation transcript, a student says: *“My parents never force me to revise — I just know how much they sacrificed for my tuition, so I can't let my grades dip.”* Coding this as **internalised filial obligation** rather than **absence of parental rules** illustrates which level of thematic analysis?",
        options: [
          "Latent thematic coding, interpreting underlying cultural norms beneath explicit wording.",
          "Semantic thematic coding, repeating only the participant's literal surface vocabulary.",
          "Statistical generalization, projecting one student's motive onto the whole nationality.",
          "Quantification coding, measuring the exact number of revision hours per week.",
        ],
        answerIndex: 0,
        explanation:
          "**Semantic** coding stays at the surface ('parents never force me'), whereas **latent** coding looks beneath explicit statements to uncover implicit cultural meanings, relational obligations, and values ('internalised filial obligation').",
        hints: [
          "Contrast literal surface meaning (**semantic**) with underlying cultural/psychological assumptions (**latent**).",
          "Notice that 'filial obligation' is implied rather than spoken word for word in the quote.",
        ],
      },
      {
        id: "8-hl-paper3-data-analysis-m2-q09",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Identify",
        guideRef: "qualitative-coding-trustworthiness",
        question:
          "A qualitative study of remote-work motivation provides detailed demographic profiles, workplace cultural norms, organisational policies, and rich verbatim excerpts from its Tokyo tech-startup site. Which trustworthiness criterion does this **thick description** primarily enhance?",
        options: [
          "Dependability, by calculating exact inter-rater correlation coefficients.",
          "Confirmability, by removing the researcher's identity from the interview guide.",
          "Statistical power, by increasing sample size above 100 employees.",
          "Transferability, enabling readers to judge contextual fit to other settings.",
        ],
        answerIndex: 3,
        explanation:
          "In Lincoln & Guba's framework, **thick description** gives rich contextual detail so outside readers can responsibly judge whether insights **transfer** to another cultural or organisational setting (**transferability**, the qualitative parallel to external validity).",
        hints: [
          "Which of the four trustworthiness pillars (`Credibility`, `Transferability`, `Dependability`, `Confirmability`) relies on **thick description**?",
          "Think about how detailed cultural and workplace context lets readers evaluate fit to another site.",
        ],
      },
      {
        id: "8-hl-paper3-data-analysis-m2-q10",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Analyse",
        guideRef: "inferential-pvalues-effect-size",
        diagram: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 190" role="img" aria-label="Scatterplot showing data points rising smoothly from bottom left to a high peak in the centre and then falling down toward the bottom right">
  <rect x="0" y="0" width="360" height="190" rx="10" fill="#ffffff"/>
  <text x="180" y="20" font-size="11" font-weight="800" text-anchor="middle" fill="#1c1630">Gamified Task Difficulty vs Flow Score (r = +0.03)</text>
  <line x1="48" y1="32" x2="48" y2="154" stroke="#1c1630" stroke-width="1.5"/>
  <line x1="48" y1="154" x2="332" y2="154" stroke="#1c1630" stroke-width="1.5"/>
  <text x="190" y="176" font-size="9.5" font-weight="700" text-anchor="middle" fill="#5b5375">Challenge Level (1–10)</text>
  <text x="18" y="96" font-size="9.5" font-weight="700" text-anchor="middle" fill="#5b5375" transform="rotate(-90 18 96)">Flow Score</text>
  <circle cx="72" cy="140" r="4" fill="#7c3aed"/>
  <circle cx="96" cy="116" r="4" fill="#7c3aed"/>
  <circle cx="122" cy="86" r="4" fill="#7c3aed"/>
  <circle cx="148" cy="62" r="4" fill="#7c3aed"/>
  <circle cx="176" cy="48" r="4" fill="#7c3aed"/>
  <circle cx="204" cy="50" r="4" fill="#7c3aed"/>
  <circle cx="232" cy="68" r="4" fill="#7c3aed"/>
  <circle cx="260" cy="92" r="4" fill="#7c3aed"/>
  <circle cx="288" cy="122" r="4" fill="#7c3aed"/>
  <circle cx="312" cy="142" r="4" fill="#7c3aed"/>
</svg>`,
        question:
          "Examine the scatterplot above from a Motivation & Technology study reporting Pearson `r = +0.03, p = 0.89`. Why would concluding *“task difficulty has no relationship with flow”* be a severe analytical error?",
        options: [
          "Because `r = +0.03` is positive, proving higher difficulty always increases flow.",
          "Because Pearson r detects only linear trends and misses the strong inverted-U curvilinear pattern.",
          "Because the sample contains a single extreme bivariate outlier dragging r toward zero.",
          "Because non-significant correlations automatically indicate a ceiling effect in flow scores.",
        ],
        answerIndex: 1,
        explanation:
          "Pearson `r` measures **strictly linear** association! Here the scatterplot reveals a tight **curvilinear (inverted-U)** relationship (boredom at low difficulty, peak flow at moderate difficulty, anxiety at extreme difficulty): the rising and falling halves cancel out in a straight-line fit (`r ≈ 0`). Always inspect scatterplots visually!",
        hints: [
          "Look at the shape traced by the dots across Challenge Levels 1 to 10 — is it a random cloud or a clear curve?",
          "Recall what kind of relationship (linear vs curved) Pearson `r` is mathematically designed to capture.",
        ],
      },
      {
        id: "8-hl-paper3-data-analysis-m2-q11",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Identify",
        guideRef: "qualitative-coding-trustworthiness",
        question:
          "Two independent analysts keep a time-stamped codebook documenting every merged code, rejected sub-theme, and decision memo while analysing 18 interviews on adolescent AI companions. Which trustworthiness criterion does this **audit trail** primarily strengthen?",
        options: [
          "Transferability, by expanding the sample to additional cultural regions.",
          "Construct validity, by converting transcripts into standardized Likert scores.",
          "Dependability, by making the analytical process transparent and traceable.",
          "Ecological validity, by conducting interviews covertly in public cafés.",
        ],
        answerIndex: 2,
        explanation:
          "An **audit trail** (transparent codebook, coding memos, and decision logs) allows external reviewers to trace how themes were constructed step by step, directly strengthening **dependability** (the qualitative counterpart to reliability).",
        hints: [
          "Which of Lincoln & Guba's 4 pillars parallels quantitative reliability and relies on an audit trail?",
          "Traceability of every coding decision over time strengthens **dependability**.",
        ],
      },
      {
        id: "8-hl-paper3-data-analysis-m2-q12",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Distinguish",
        guideRef: "qualitative-coding-trustworthiness",
        question:
          "A school principal conducts face-to-face focus groups asking 16-year-old students whether they feel addicted to smartphones or secretly use AI to write homework. Which combination of reflexivity concerns is **most** directly raised?",
        options: [
          "Personal reflexivity (only sampling teenagers) and quantification bias (using Likert scales).",
          "Epistemological reflexivity (using longitudinal tracking) and Type II error (small focus groups).",
          "Negative-case bias (recording dissenting voices) and thick description (excessive detail).",
          "Personal reflexivity (authority power gap) and epistemological reflexivity (public peer conformity in focus groups).",
        ],
        answerIndex: 3,
        explanation:
          "**Personal reflexivity** interrogates how the principal's institutional power triggers social desirability and fear of discipline; **epistemological reflexivity** interrogates how the **focus-group format itself** (speaking publicly in front of peers) discourages candid admission of sensitive behaviours compared with anonymous diaries.",
        hints: [
          "Separate who is asking the questions (**personal reflexivity**) from how the group method itself shapes responses (**epistemological reflexivity**).",
          "Think about how teenagers respond to their school principal inside a public peer group.",
        ],
      },
      {
        id: "8-hl-paper3-data-analysis-m2-q13",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Evaluate",
        guideRef: "qualitative-coding-trustworthiness",
        question:
          "While coding 12 interviews about digital detox weekends, `10` students praise feeling calmer, whereas `2` international boarding students report severe distress from losing contact with family abroad. Including and analysing those `2` accounts is known as:",
        options: [
          "Negative-case analysis, strengthening credibility by countering confirmation bias.",
          "Outlier deletion, improving dependability by producing a uniform consensus theme.",
          "Quantification bias, showing that 17% of global teenagers reject digital detoxes.",
          "Imposed-etic framing, forcing all participants into a single Western framework.",
        ],
        answerIndex: 0,
        explanation:
          "Actively seeking and integrating disconfirming voices (**negative-case / deviant-case analysis**) deepens **credibility** and **confirmability** by preventing researchers from cherry-picking quotes that merely confirm a tidy 'detox is always good' narrative.",
        hints: [
          "What qualitative technique deliberately examines participants who contradict the dominant pattern?",
          "Keeping disconfirming accounts rather than discarding them directly counters confirmation bias.",
        ],
      },
      {
        id: "8-hl-paper3-data-analysis-m2-q14",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Evaluate",
        guideRef: "qualitative-coding-trustworthiness",
        question:
          "A student evaluating a qualitative Paper 3 source writes: *“Five of the eight interviewed gamers felt frustrated by loot boxes, proving 62.5% of teenagers oppose microtransactions.”* What methodological error has the student committed?",
        options: [
          "Epistemological reflexivity, by questioning how interviews frame gamer identity.",
          "Quantification bias, treating a tiny purposive sample as a representative population percentage.",
          "Member checking, by allowing participants to verify the final theme labels.",
          "Triangulation error, by combining interview transcripts with game-telemetry logs.",
        ],
        answerIndex: 1,
        explanation:
          "Converting `5/8` purposively recruited interviewees into a sweeping '62.5% of teenagers' claim commits **quantification bias**: qualitative samples are selected for rich lived insight rather than statistical representativeness.",
        hints: [
          "Can a purposive qualitative sample of `n = 8` establish a precise population percentage?",
          "Identify the bias that turns tiny qualitative headcounts into broad quantitative proportions.",
        ],
      },
      {
        id: "8-hl-paper3-data-analysis-m2-q15",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Evaluate",
        guideRef: "qualitative-coding-trustworthiness",
        question:
          "A researcher uses **both** researcher triangulation (two coders from different cultural backgrounds) and **methodological triangulation** (pairing app-usage logs with semi-structured interviews). What is the primary value of this strategy in HL Paper 3?",
        options: [
          "It guarantees zero Type I error and eliminates the need for informed consent.",
          "It transforms qualitative interview themes into parametric ratio-level measurements.",
          "It strengthens credibility and confirmability by cross-checking convergence and exposing blind spots.",
          "It guarantees statistical generalizability across all collectivist and individualist societies.",
        ],
        answerIndex: 2,
        explanation:
          "**Researcher triangulation** reduces single-analyst cultural bias (confirmability), while **methodological triangulation** cross-checks behavioural logs against subjective meaning (credibility), revealing both convergence and illuminating contradictions between what people *do* and *say*.",
        hints: [
          "Consider how multiple coders and multiple methods act as cross-checks against single-lens bias.",
          "Remember that triangulation never 'guarantees zero error' or universal statistical generalization.",
        ],
      },
      {
        id: "8-hl-paper3-data-analysis-m2-q16",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Analyse",
        guideRef: "quantitative-descriptive-visual",
        diagram: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 190" role="img" aria-label="Scatterplot of daily chatbot prompts versus exam score showing fourteen points clustered flatly on the lower left and one extreme outlier in the top right corner">
  <rect x="0" y="0" width="360" height="190" rx="10" fill="#ffffff"/>
  <text x="180" y="20" font-size="11" font-weight="800" text-anchor="middle" fill="#1c1630">Daily Chatbot Queries vs Exam Score (r = +0.71, N = 15)</text>
  <line x1="48" y1="32" x2="48" y2="154" stroke="#1c1630" stroke-width="1.5"/>
  <line x1="48" y1="154" x2="332" y2="154" stroke="#1c1630" stroke-width="1.5"/>
  <text x="190" y="176" font-size="9.5" font-weight="700" text-anchor="middle" fill="#5b5375">Daily AI Queries</text>
  <text x="18" y="96" font-size="9.5" font-weight="700" text-anchor="middle" fill="#5b5375" transform="rotate(-90 18 96)">Exam Score</text>
  <circle cx="68" cy="118" r="3.8" fill="#7c3aed"/>
  <circle cx="76" cy="130" r="3.8" fill="#7c3aed"/>
  <circle cx="84" cy="112" r="3.8" fill="#7c3aed"/>
  <circle cx="92" cy="126" r="3.8" fill="#7c3aed"/>
  <circle cx="98" cy="108" r="3.8" fill="#7c3aed"/>
  <circle cx="106" cy="122" r="3.8" fill="#7c3aed"/>
  <circle cx="114" cy="134" r="3.8" fill="#7c3aed"/>
  <circle cx="120" cy="116" r="3.8" fill="#7c3aed"/>
  <circle cx="128" cy="128" r="3.8" fill="#7c3aed"/>
  <circle cx="136" cy="110" r="3.8" fill="#7c3aed"/>
  <circle cx="144" cy="124" r="3.8" fill="#7c3aed"/>
  <circle cx="152" cy="119" r="3.8" fill="#7c3aed"/>
  <circle cx="160" cy="131" r="3.8" fill="#7c3aed"/>
  <circle cx="166" cy="114" r="3.8" fill="#7c3aed"/>
  <circle cx="312" cy="44" r="5" fill="#c2410c"/>
  <text x="304" y="38" font-size="9" font-weight="700" text-anchor="end" fill="#c2410c">Single extreme point</text>
</svg>`,
        question:
          "Inspect the Source A scatterplot above (`r = +0.71, N = 15`). What is the sharpest **Measurement** critique before citing `r = +0.71` as evidence that more AI queries predict stronger exam performance?",
        options: [
          "A single extreme bivariate outlier artificially inflates Pearson r while the other 14 students show no linear trend.",
          "Pearson r underestimates the relationship because the 14 clustered scores follow a strong inverted-U curve.",
          "Pearson r cannot exceed +0.50 whenever daily query counts are measured on a continuous ratio scale.",
          "The scatterplot proves a negative ceiling effect because all 14 typical students scored near zero.",
        ],
        answerIndex: 0,
        explanation:
          "Fourteen typical learners form a flat horizontal cloud with virtually no association, yet **one extreme bivariate outlier** in the upper right pulls the least-squares fit steeply upward, artificially inflating Pearson `r` to `+0.71`. A common student trap is trusting a large printed `r` value without inspecting the scatterplot for leverage outliers or confusing a flat cluster with a curvilinear trend.",
        hints: [
          "Cover the single orange dot in the upper-right corner with your thumb — what trend remains among the other 14 points?",
          "Recall how sensitive Pearson `r` is to a single extreme **bivariate outlier**.",
        ],
      },
      {
        id: "8-hl-paper3-data-analysis-m2-q17",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Calculate",
        guideRef: "inferential-pvalues-effect-size",
        question:
          "In a randomized digital-wellbeing experiment (`n₁ = 40, n₂ = 40`), an evening notification-curfew group records anxiety `M₁ = 28.0 (SD = 10.0)` while controls record `M₂ = 33.0 (SD = 10.0)`. What is **Cohen's `d`** (`M₁ − M₂`) and its magnitude?",
        options: [
          "d = −5.00, representing an extreme unstandardized anxiety drop.",
          "d = +0.20, representing a small practical increase in anxiety.",
          "d = −0.15, representing a negligible practical reduction in anxiety.",
          "d = −0.50, representing a medium practical reduction in anxiety.",
        ],
        answerIndex: 3,
        explanation:
          "With equal `SD = 10.0`, {{SD_\"pooled\" = 10.0}} and {{d = (28.0 - 33.0) / 10.0 = -5.0 / 10.0 = -0.50}}. The minus sign shows lower anxiety in the curfew group, while magnitude uses absolute value (`|d| = 0.50`, **medium** practical effect). A common trap is thinking a negative `d` means a tiny or invalid effect, or reporting the raw `−5.0` difference without dividing by `SD_pooled`.",
        hints: [
          "Compute `d = (M₁ − M₂) / SD_pooled = (28.0 − 33.0) / 10.0`.",
          "Evaluate practical magnitude using the absolute value `|d|` against Cohen's `0.2 / 0.5 / 0.8` benchmarks.",
        ],
      },
      {
        id: "8-hl-paper3-data-analysis-m2-q18",
        kind: "mcq",
        level: "HL",
        difficulty: "warmup",
        commandTerm: "Identify",
        guideRef: "qualitative-coding-trustworthiness",
        question:
          "A qualitative team interviews rural Ghanaian adolescents about shared mobile-phone norms without imposing Western motivation models, letting themes emerge directly from participants' own wording. Which coding approach is used, and what is its key **Perspective** strength?",
        options: [
          "Deductive coding, testing Western theory rapidly across standardized numerical scales.",
          "Inductive coding, capturing emic culture-specific meanings directly from participant voice.",
          "Quantification coding, computing exact percentages of shared-phone households nationwide.",
          "Parametric coding, eliminating researcher reflexivity through automated word counts.",
        ],
        answerIndex: 1,
        explanation:
          "**Inductive (bottom-up / data-driven) coding** builds categories organically from participants' raw narratives rather than forcing a pre-existing model onto them, making it ideal for **emic** (insider, culture-specific) discovery. A common trap is confusing inductive (data → themes) with deductive (pre-existing theory → data) coding.",
        hints: [
          "Does building themes bottom-up directly from raw participant words describe **inductive** or **deductive** coding?",
        ],
      },
      {
        id: "8-hl-paper3-data-analysis-m2-q19",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Identify",
        guideRef: "qualitative-coding-trustworthiness",
        question:
          "After coding 14 semi-structured interviews on adolescent esports burnout, researchers share preliminary theme summaries with interviewees so participants can verify whether their lived realities were faithfully captured. Which technique and trustworthiness pillar are illustrated?",
        options: [
          "Member checking (respondent validation), primarily strengthening credibility.",
          "Thick description, primarily strengthening statistical generalizability.",
          "Audit trailing, primarily strengthening experimental internal validity.",
          "Epistemological reflexivity, primarily strengthening parametric reliability.",
        ],
        answerIndex: 0,
        explanation:
          "Returning draft themes or interpretations to interviewees for accuracy checks is **member checking (respondent validation)**, a primary technique for strengthening **credibility** (the qualitative parallel to internal validity). A frequent trap is confusing member checking (asking participants) with thick description (rich contextual detail for transferability) or audit trails (decision logs for dependability).",
        hints: [
          "What is the technical name for asking interviewees to review and validate preliminary qualitative themes?",
          "Match respondent validation to its specific pillar in Lincoln & Guba's trustworthiness table.",
        ],
      },
      {
        id: "8-hl-paper3-data-analysis-m2-q20",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Evaluate",
        guideRef: "qualitative-coding-trustworthiness",
        question:
          "A reviewer rejects a 10-participant qualitative study on bicultural teenagers' AI-companion use by writing: *“Because N = 10 cannot yield statistical power or universal generalizability, the study is scientifically worthless.”* Why is this critique flawed in HL Paper 3?",
        options: [
          "Qualitative studies require N = 100 minimum to calculate valid Cohen's d effect sizes.",
          "Small qualitative samples automatically guarantee unbiased confirmability without reflexivity.",
          "Qualitative research targets thematic saturation and transferability via thick description, not statistical generalization.",
          "Interview transcripts are always statistically representative when analysed using deductive coding.",
        ],
        answerIndex: 2,
        explanation:
          "Dismissing a qualitative source merely for 'small `N`' misapplies quantitative checklists to qualitative epistemology. Qualitative samples aim for **information richness and thematic saturation**, and readers judge contextual fit via **transferability (thick description)** alongside credibility, dependability, and confirmability. A common trap is assuming either that small `N` invalidates qualitative work or that small `N` requires no rigour checks.",
        hints: [
          "What are the actual goals of purposive qualitative sampling compared with large-`N` quantitative surveys?",
          "Recall Lincoln & Guba's qualitative parallel to external validity (`transferability`) and how it is achieved.",
        ],
      },
    ],
  },

  // =========================================================================
  // PAPER M3: Unseen Source Packets, Triangulation & Follow-Up Design [HL]
  // answerIndex target: [3, 2, 0, 3, 1, 0, 2, 3, 1, 0, 2, 0, 3, 2, 1]
  // =========================================================================
  {
    id: "8-hl-paper3-data-analysis-m3",
    title: "Paper M3: Unseen Source Packets, Triangulation & Follow-Up Design [HL]",
    level: "HL",
    questions: [
      {
        id: "8-hl-paper3-data-analysis-m3-q01",
        kind: "mcq",
        level: "HL",
        difficulty: "warmup",
        commandTerm: "Identify",
        guideRef: "paper3-exam-strategy",
        question:
          "Which option accurately describes the **NEW FA2027 IB Psychology HL Paper 3** exam structure and focus?",
        options: [
          "1 hour, 24 marks, 20% of HL; three generic qualitative research questions with no quantitative data.",
          "2 hours, 44 marks, 40% of HL; essays on two retired optional topics such as Abnormal Psychology.",
          "1 hour 30 minutes, 24 marks, 25% of HL; a hypothetical research proposal written in exam conditions.",
          "1 hour 45 minutes, 30 marks, 30% of HL; quantitative & qualitative source evaluation linked to Culture, Motivation & Technology.",
        ],
        answerIndex: 3,
        explanation:
          "Under the NEW FA2027 IB Psychology guide, **HL Paper 3** runs **1h 45m**, carries **30 marks (`30%` of HL)**, and requires analysing an unseen **quantitative + qualitative** source packet drawn from one HL Extension (**Culture, Motivation, or Technology**).",
        hints: [
          "Recall the FA2027 HL Paper 3 duration (`1h 45m`), mark total (`30`), weighting (`30%`), and mixed-method focus.",
        ],
      },
      {
        id: "8-hl-paper3-data-analysis-m3-q02",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Analyse",
        guideRef: "paper3-exam-strategy",
        question:
          "In an unseen Paper 3 packet, **Source A** shows students using an AI writing coach submit essays `22%` faster (`p = 0.01, d = 0.58`), while **Source B** reveals `P5` saying *“I stopped planning my own arguments because the bot drafts paragraphs immediately.”* What mixed-method insight does triangulating A and B unlock?",
        options: [
          "Source B proves Source A's p-value was fabricated by the researchers.",
          "Source A and Source B are completely unrelated and must be evaluated in separate paragraphs.",
          "Faster completion time (Source A) may index cognitive offloading rather than deeper learning (Measurement).",
          "Source B eliminates the need to examine standard deviations or sample size in Source A.",
        ],
        answerIndex: 2,
        explanation:
          "Triangulating **Source A** with **Source B** exposes a classic **Measurement (construct validity)** flaw: 'submission speed' looked positive quantitatively (`d = 0.58`), yet `P5`'s qualitative account shows speed reflected **cognitive offloading** rather than genuine argument mastery!",
        hints: [
          "Ask whether 'essay speed' in Source A validly measures deep writing skill once you read P5's quote.",
          "Link the divergence between Sources A and B to the Core Concept of **Measurement**.",
        ],
      },
      {
        id: "8-hl-paper3-data-analysis-m3-q03",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Evaluate",
        guideRef: "paper3-exam-strategy",
        question:
          "A Paper 3 study compares **Japanese high-schoolers** using a collaborative app (`M = 79`) against **Canadian university students** using a solo app (`M = 71`, `p = 0.02`). Why is **Causality** fatally compromised?",
        options: [
          "Culture, educational age/stage, and app format are completely confounded across the two intact groups.",
          "An independent-samples t-test cannot legally compare two groups whose means differ by 8 points.",
          "Cross-cultural studies can never collect quantitative scores without violating participant anonymity.",
          "A p-value of 0.02 is too large to reject the null hypothesis at the standard α = 0.05 threshold.",
        ],
        answerIndex: 0,
        explanation:
          "Three variables change simultaneously between groups (**culture**, **age/education level**, and **collaborative vs solo app**). Because participants were not randomly assigned to app format within matched cultural/age cohorts, **Causality** cannot isolate whether the `8`-point difference reflects app design, culture, or schooling level.",
        hints: [
          "List every difference between the two groups besides the app format.",
          "When multiple variables vary together across non-randomized groups, they are confounded.",
        ],
      },
      {
        id: "8-hl-paper3-data-analysis-m3-q04",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Evaluate",
        guideRef: "quantitative-descriptive-visual",
        diagram: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 195" role="img" aria-label="Bar chart showing two group bars at 64 and 61 with vertical error bars spanning 50 to 78 and 46 to 76">
  <rect x="0" y="0" width="360" height="195" rx="10" fill="#ffffff"/>
  <text x="180" y="20" font-size="11" font-weight="800" text-anchor="middle" fill="#1c1630">Recall Score (0–100) · ±1 SD Bars · n = 25/group</text>
  <line x1="58" y1="32" x2="58" y2="158" stroke="#1c1630" stroke-width="1.5"/>
  <line x1="58" y1="158" x2="322" y2="158" stroke="#1c1630" stroke-width="1.5"/>
  <text x="51" y="38" font-size="9" text-anchor="end" fill="#5b5375">100</text>
  <text x="51" y="98" font-size="9" text-anchor="end" fill="#5b5375">50</text>
  <text x="51" y="160" font-size="9" text-anchor="end" fill="#5b5375">0</text>
  <!-- Bar 1: M=64, SD=14 -> top 78, bot 50. y(v) = 158 - v*1.22 -->
  <rect x="104" y="80" width="56" height="78" rx="3" fill="#a78bfa"/>
  <line x1="132" y1="63" x2="132" y2="97" stroke="#1c1630" stroke-width="1.8"/>
  <line x1="124" y1="63" x2="140" y2="63" stroke="#1c1630" stroke-width="1.8"/>
  <line x1="124" y1="97" x2="140" y2="97" stroke="#1c1630" stroke-width="1.8"/>
  <text x="132" y="55" font-size="9.5" font-weight="800" text-anchor="middle" fill="#4c1d95">M=64 (SD=14)</text>
  <!-- Bar 2: M=61, SD=15 -> top 76, bot 46 -->
  <rect x="214" y="84" width="56" height="74" rx="3" fill="#2dd4bf"/>
  <line x1="242" y1="65" x2="242" y2="102" stroke="#1c1630" stroke-width="1.8"/>
  <line x1="234" y1="65" x2="250" y2="65" stroke="#1c1630" stroke-width="1.8"/>
  <line x1="234" y1="102" x2="250" y2="102" stroke="#1c1630" stroke-width="1.8"/>
  <text x="242" y="55" font-size="9.5" font-weight="800" text-anchor="middle" fill="#115e59">M=61 (SD=15)</text>
  <text x="132" y="174" font-size="9.5" font-weight="700" text-anchor="middle" fill="#1c1630">Phone Away</text>
  <text x="242" y="174" font-size="9.5" font-weight="700" text-anchor="middle" fill="#1c1630">Phone on Desk</text>
  <text x="180" y="189" font-size="9" text-anchor="middle" fill="#5b5375">Two-tailed t-test: p = 0.46, d = 0.21</text>
</svg>`,
        question:
          "Interpret the Source A chart above (`Phone Away` vs `Phone on Desk`, `n = 25` per group, `p = 0.46, d = 0.21`). Which synthesis is **most accurate** for Paper 3 Q1/Q2?",
        options: [
          "The truncated y-axis exaggerates a huge effect that clearly meets significance at α = 0.05.",
          "The non-significant p-value proves smartphone presence has zero effect on adolescent memory.",
          "Phone Away displays dramatically tighter consistency because its sample mean is three points higher.",
          "The 3-point gap sits inside heavily overlapping ±1 SD bars (p = 0.46, d = 0.21), with low power at n = 25.",
        ],
        answerIndex: 3,
        explanation:
          "First check the y-axis: it honestly starts at `0` (not truncated!). The `±1 SD` bars (`14` and `15`) overlap almost completely, matching `p = 0.46` (fail to reject `H₀`) and small `d = 0.21`. Yet with `n = 25/group`, statistical power is too low to 'prove zero effect' (Type II risk).",
        hints: [
          "Check the y-axis origin first (`0` to `100` — honest!), then compare the `3`-point mean gap to `SD = 14–15`.",
          "Combine `p = 0.46`, `d = 0.21`, and `n = 25` without claiming `H₀` is 'proven'.",
        ],
      },
      {
        id: "8-hl-paper3-data-analysis-m3-q05",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Evaluate",
        guideRef: "paper3-exam-strategy",
        question:
          "A Western motivation questionnaire developed for US undergraduates (`“I achieve best when I stand out individually”`) is translated literally and given to rural Indonesian adolescents without piloting. Which **Perspective & Measurement** flaw is most directly illustrated?",
        options: [
          "Emic over-adaptation reducing inter-coder dependability across translators.",
          "Imposed-etic bias threatening construct validity and cross-cultural measurement invariance.",
          "Quantification bias converting interview transcripts into parametric test statistics.",
          "Demand-characteristic elimination improving internal validity across cohorts.",
        ],
        answerIndex: 1,
        explanation:
          "Exporting an individualist Western instrument verbatim assumes the construct operates identically everywhere (**imposed-etic bias**). Without back-translation, local piloting, and emic adaptation, lower scores may reflect collectivist humility norms rather than lower motivation (**Measurement** validity failure).",
        hints: [
          "What term describes exporting a construct built in one culture directly onto another as if universal?",
          "Link that cultural lens to whether the scale validly measures motivation in Indonesia.",
        ],
      },
      {
        id: "8-hl-paper3-data-analysis-m3-q06",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Examine",
        guideRef: "paper3-exam-strategy",
        question:
          "In a Technology Paper 3 source, researchers passively scrape 15-year-olds' school-tablet keystroke logs and private chat timestamps for three weeks without informing students until afterwards. Which **Responsibility** principles are most severely breached?",
        options: [
          "Informed consent (plus parental consent/minor assent), right to withdraw, and digital privacy.",
          "Protection from physical harm and the 3Rs animal-welfare refinement guidelines.",
          "Statistical power guidelines and Bonferroni multiple-comparison transparency.",
          "Epistemological reflexivity and thick-description transferability standards.",
        ],
        answerIndex: 0,
        explanation:
          "Covertly harvesting digital behavioural traces from minors (`15`-year-olds) violates **informed consent** (requiring both parental consent and adolescent assent), **right to withdraw** during collection, and **confidentiality/digital privacy** (sensitive metadata can re-identify students even after names are stripped).",
        hints: [
          "Note the participants' age (`15`, minors) and the covert collection of private digital logs.",
          "Match those facts to core human research ethics under **Responsibility**.",
        ],
      },
      {
        id: "8-hl-paper3-data-analysis-m3-q07",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Deduce",
        guideRef: "inferential-pvalues-effect-size",
        question:
          "A Paper 3 footnote states that cultural uncertainty avoidance explains **`49%` of the variance** in willingness to adopt AI health chatbots, and the scatterplot slopes downward from left to right. What is the **Pearson `r`** value?",
        options: [
          "r = +0.70",
          "r = −0.49",
          "r = −0.70",
          "r = −0.24",
        ],
        answerIndex: 2,
        explanation:
          "Variance explained is {{r^2 = 0.49}}, so {{|r| = sqrt(0.49) = 0.70}}. Because the scatterplot slopes **downward** (higher uncertainty avoidance → lower adoption), the direction is negative: **`r = −0.70`**.",
        hints: [
          "Convert `49%` variance explained into decimal `r² = 0.49` and take its square root.",
          "Check the slope direction ('downward from left to right') to assign the `+` or `−` sign.",
        ],
      },
      {
        id: "8-hl-paper3-data-analysis-m3-q08",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Justify",
        guideRef: "paper3-exam-strategy",
        question:
          "Source A shows a short 7-day spike in study minutes after introducing virtual XP badges (`d = 0.72`), which examiners suspect reflects a **novelty effect**. Which follow-up design best tests whether genuine motivational **Change** persists?",
        options: [
          "A single-day cross-sectional survey comparing Year 10 and Year 12 badge preferences.",
          "Increasing the 7-day sample from N = 40 to N = 400 using the exact same leaderboard.",
          "Running a covert focus group on Day 3 asking students why they enjoy XP points.",
          "A 12-week longitudinal randomized trial tracking both badge retention and unrewarded post-removal persistence.",
        ],
        answerIndex: 3,
        explanation:
          "Testing whether motivation survives past novelty — and checking for **overjustification crowding-out** once rewards stop — requires a **longitudinal randomized design** measuring **Change** over multiple weeks plus an unrewarded post-intervention follow-up. Scaling up a 7-day study (`N = 400`) still captures only novelty!",
        hints: [
          "Which Core Concept tracks stability or decay over time (`Change`)?",
          "To test whether extrinsic badges crowd out intrinsic drive, what must happen over weeks and after badges end?",
        ],
      },
      {
        id: "8-hl-paper3-data-analysis-m3-q09",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Evaluate",
        guideRef: "paper3-exam-strategy",
        question:
          "In a Paper 3 Technology experiment, participants know they were assigned to the 'AI-Enhanced Memory Boost' group while controls receive a plain worksheet. Which **Bias** threatens internal validity, and what follow-up control best mitigates it?",
        options: [
          "Attrition bias; mitigate by deleting the bottom 10% of control scores.",
          "Demand characteristics / expectancy (placebo) bias; mitigate via single-blind active control interface.",
          "Ecological fallacy; mitigate by replacing all test scores with qualitative narratives.",
          "Quantification bias; mitigate by reporting median scores instead of group means.",
        ],
        answerIndex: 1,
        explanation:
          "Knowing one received a flashy 'AI Boost' triggers **expectancy / demand characteristics**, inflating effort independent of the algorithm itself. Using a **single-blind active control** (an identically styled interface providing standard non-adaptive prompts) isolates the true AI mechanism.",
        hints: [
          "When participants know they are in the 'special tech' condition, how can expectations alter effort?",
          "Consider how an active placebo/blinded control neutralises expectancy.",
        ],
      },
      {
        id: "8-hl-paper3-data-analysis-m3-q10",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Justify",
        guideRef: "paper3-exam-strategy",
        question:
          "Source A in a Paper 3 packet compared Singapore students (App X) with Swedish students (App Y), confounding culture and technology. What is the strongest **follow-up design** to disentangle Culture from Technology?",
        options: [
          "Randomly allocate participants within both Singapore and Sweden to either App X or App Y (2 × 2 design).",
          "Test App X only in Singapore with triple the sample size and compute Spearman's rho.",
          "Allow students in both countries to choose whichever app they prefer before measuring scores.",
          "Replace both quantitative apps with an unstructured observation of classroom seating.",
        ],
        answerIndex: 0,
        explanation:
          "Randomizing **both apps inside both cultural sites** (a `2 × 2` factorial design: Culture × App) breaks the confound cleanly: you can test the main effect of App X vs Y, cultural differences, and any **Culture × Technology interaction**. Letting students self-select creates selection bias!",
        hints: [
          "To separate two confounded variables (`Culture` and `App`), both apps must appear inside each country.",
          "Remember that random allocation — not self-selection — protects **Causality**.",
        ],
      },
      {
        id: "8-hl-paper3-data-analysis-m3-q11",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Evaluate",
        guideRef: "paper3-exam-strategy",
        question:
          "A Paper 3 study recruits `N = 180` participants via paid university psychology pools in Boston and London to draw conclusions about 'universal human motivation in remote AI work'. Which **Bias** and **Perspective** critique is sharpest?",
        options: [
          "Attrition bias caused by longitudinal follow-ups lasting longer than six months.",
          "Type II error caused by setting α = 0.05 on an overly large university sample.",
          "WEIRD convenience sampling limiting cultural transferability beyond Western student norms.",
          "Inter-observer unreliability caused by covert naturalistic coding in factories.",
        ],
        answerIndex: 2,
        explanation:
          "Recruiting exclusively Western, Educated, Industrialized, Rich, Democratic (**WEIRD**) undergraduates via convenience pools introduces severe **sampling Bias** and an **etic** illusion of universality — student lab motivation rarely mirrors adult workplace norms across diverse global cultures.",
        hints: [
          "Check who the participants are (`Boston and London university pools`) vs the claim (`universal human motivation in remote work`).",
          "Connect WEIRD convenience samples to cultural transferability limits.",
        ],
      },
      {
        id: "8-hl-paper3-data-analysis-m3-q12",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Evaluate",
        guideRef: "paper3-exam-strategy",
        question:
          "A quantitative source reports `SD = 18.5` (huge dispersion) for a self-directed online course in a culturally diverse international school, while interviews reveal half the students thrived on autonomy and half felt lost without teacher structure. What does this **mixed-method synthesis** show?",
        options: [
          "The mean alone hides a bimodal cultural/motivational split; qualitative voices explain the wide quantitative SD.",
          "The huge SD proves the quantitative test had zero reliability and must be discarded completely.",
          "The interviews commit a Type I error by contradicting the overall quantitative mean.",
          "The study needs a truncated y-axis so the two hidden subgroups appear clearly.",
        ],
        answerIndex: 0,
        explanation:
          "This is textbook **explanatory mixed-method triangulation**: the quantitative **large SD (`18.5`)** flagged heterogeneity, and the qualitative transcripts uncovered *why* — opposing reactions to unstructured autonomy across learners! Reporting only the grand mean would erase both lived experiences.",
        hints: [
          "Ask how the qualitative story (`half thrived, half felt lost`) explains the quantitative symptom (`SD = 18.5`).",
          "Consider what a single arithmetic mean hides when a sample splits into two contrasting subgroups.",
        ],
      },
      {
        id: "8-hl-paper3-data-analysis-m3-q13",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Evaluate",
        guideRef: "paper3-exam-strategy",
        question:
          "Which excerpt represents **top-band IB HL Paper 3 evaluation** rather than generic textbook boilerplate?",
        options: [
          "A weakness of this study is that it used a small convenience sample, so it lacks ecological validity and cannot be generalized.",
          "Quantitative data are always more objective than qualitative interviews, which suffer from researcher bias.",
          "Because p < 0.05, the study proves technology harms motivation, though ethical issues like consent should always be considered.",
          "While Source A shows a significant drop (p = 0.03), the small effect (d = 0.19) and P3's quote about rushing before lunch expose Measurement bias from poorly timed testing.",
        ],
        answerIndex: 3,
        explanation:
          "Top-band Paper 3 answers **anchor every critique directly to the sources** (`p = 0.03`, `d = 0.19`, `P3's quote`), weave in an explicit **FA2027 Core Concept (`Measurement`)**, and explain *how* the specific detail qualifies the conclusion rather than reciting memorised phrases.",
        hints: [
          "Look for concrete source citations (exact stats + participant reference) linked directly to a Core Concept.",
          "Eliminate statements containing absolute 'proves' claims or generic phrases that could fit any study.",
        ],
      },
      {
        id: "8-hl-paper3-data-analysis-m3-q14",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Justify",
        guideRef: "paper3-exam-strategy",
        question:
          "When writing a **follow-up design** proposing a tightly controlled laboratory experiment to fix a correlational field survey's confounds, why should a top-band candidate include an explicit **trade-off**?",
        options: [
          "Because IB rubrics forbid proposing experimental designs in response to survey source packets.",
          "Because acknowledging a trade-off proves the original study had zero methodological limitations.",
          "Because demonstrating how higher internal validity (Causality) can lower ecological validity shows critical methodological judgement.",
          "Because noting a trade-off replaces the need to operationalize the independent and dependent variables.",
        ],
        answerIndex: 2,
        explanation:
          "No psychological method is flaw-free. Explicitly evaluating a realistic **trade-off** of your own follow-up design — e.g., gaining **Causality** via lab randomization at the cost of reduced **ecological validity** or higher longitudinal attrition — demonstrates sophisticated Level 3 IB evaluation.",
        hints: [
          "In methodology, fixing one weakness (like confounds) often introduces another tension — why does recognizing it earn top marks?",
          "Contrast internal validity (**Causality**) with ecological realism when moving from field surveys to controlled labs.",
        ],
      },
      {
        id: "8-hl-paper3-data-analysis-m3-q15",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Evaluate",
        guideRef: "paper3-exam-strategy",
        question:
          "A school district uses a single observational study (`r = −0.22, p < 0.001, N = 1,800`, Western sample) to ban all classroom tablets for neurodivergent and multilingual learners. Which **combined Core Concept critique** best captures why this policy overreaches?",
        options: [
          "High Cohen's d and excessive statistical power prevent any policy use of observational data.",
          "Tiny variance (r² = 4.8%), non-causal design, WEIRD sampling Bias, and accessibility Responsibility.",
          "Type II error (p < 0.001) combined with negative-case bias invalidates the entire dataset.",
          "Truncated error bars combined with inductive coding prove tablets aid neurodivergent literacy.",
        ],
        answerIndex: 1,
        explanation:
          "Squaring `r = −0.22` shows only **4.8%** shared variance (`95.2%` unexplained!), the observational design cannot establish **Causality**, generalizing a Western neurotypical sample ignores **Bias/Perspective**, and banning assistive tech for multilingual/neurodivergent students breaches ethical **Responsibility**.",
        hints: [
          "Compute `r² = (−0.22)² × 100% ≈ 4.8%` first.",
          "Combine that tiny shared variance with **Causality**, **Bias**, and **Responsibility** toward vulnerable/diverse learners.",
        ],
      },
      {
        id: "8-hl-paper3-data-analysis-m3-q16",
        kind: "mcq",
        level: "HL",
        difficulty: "warmup",
        commandTerm: "Identify",
        guideRef: "paper3-exam-strategy",
        question:
          "During the 1 hour 45 minute FA2027 HL Paper 3 exam (`30` marks), what is the recommended way to budget reading and writing time across the unseen source packet?",
        options: [
          "Begin answering Question 1 immediately without reading Sources B or C to preserve maximum writing minutes.",
          "Spend 45 minutes recalculating every standard deviation by hand before writing brief bulleted answers.",
          "Spend 10–15 minutes actively annotating quant, qual, concepts, and HL themes, leaving ~3 minutes per mark.",
          "Divide all 105 minutes equally across Questions 1–4 regardless of how many marks each question carries.",
        ],
        answerIndex: 2,
        explanation:
          "With `105` minutes total for `30` marks, dedicating the first **10–15 minutes** to a four-pass active source audit (Quant, Qual, Core Concepts, HL Extensions) leaves **`~90` minutes — roughly `3` minutes per mark** to write targeted, triangulated answers. A common exam trap is rushing straight into Question 1 without reading Source B/C and missing vital cross-source contradictions.",
        hints: [
          "Calculate how many writing minutes remain out of `105` minutes after a `15`-minute active source audit, then divide by `30` marks.",
        ],
      },
      {
        id: "8-hl-paper3-data-analysis-m3-q17",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Apply",
        guideRef: "paper3-exam-strategy",
        question:
          "In HL Paper 3 Question 2, a candidate notes that Source A measured screen addiction using self-report Likert items. What essential step upgrades this point from generic critique to top-band **Measurement** evaluation?",
        options: [
          "Listing five textbook definitions of reliability and validity without referencing Source A again.",
          "Explaining how social desirability or recall bias specifically distorted Source A's figures and conclusions.",
          "Claiming that self-report scales automatically prove the entire dataset is scientifically fraudulent.",
          "Replacing the Measurement evaluation with a summary of qualitative coding terminology.",
        ],
        answerIndex: 1,
        explanation:
          "Top-band Paper 3 evaluation follows the **Source → Concept → Impact** chain: after identifying self-report **Measurement** limits, you must explain **how** social desirability or inaccurate time recall shifted *this* source's reported numbers (direction of bias) and qualified its conclusion. A common trap is naming a textbook weakness ('self-report bias') without tracing its specific impact on the data.",
        hints: [
          "Recall the **Source → Concept → Impact** evaluation chain required for HL Paper 3 markbands.",
          "What must you explain about *how* a flaw altered this specific study's outcome?",
        ],
      },
      {
        id: "8-hl-paper3-data-analysis-m3-q18",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Evaluate",
        guideRef: "paper3-exam-strategy",
        question:
          "In a follow-up design task, a candidate tries to repair a study that recruited paid university psychology students using an unadapted English scale solely by proposing: *“Recruit 500 more volunteers from the same university pool.”* Why does this fail?",
        options: [
          "Because statistical software cannot run inferential tests once sample sizes exceed 500 participants.",
          "Because larger university samples automatically increase Type II error and hide real cultural gaps.",
          "Because paid volunteers are ethically prohibited from completing any quantitative Likert questionnaires.",
          "Because scaling up a biased sampling frame and flawed scale merely produces a larger biased dataset.",
        ],
        answerIndex: 3,
        explanation:
          "Increasing `N` boosts statistical power (precision), **not** representativeness or construct validity! Adding `500` more volunteers from the same WEIRD pool on an unadapted scale simply creates a larger biased dataset. A common exam trap is writing 'use a bigger sample' in a follow-up design instead of fixing the underlying **Bias** (sampling frame) and **Measurement** (cultural adaptation) flaws.",
        hints: [
          "Ask whether multiplying `N` fixes a WEIRD sampling frame or an untranslated scale.",
          "Separate sample size (precision/power) from sampling bias and construct validity.",
        ],
      },
      {
        id: "8-hl-paper3-data-analysis-m3-q19",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Examine",
        guideRef: "paper3-exam-strategy",
        question:
          "In an unseen Paper 3 packet, researchers deploy a homework app that secretly manipulates rankings to email `15`-year-old classmates weekly 'bottom 10%' performance warnings without prior disclosure. Which **Responsibility** concern is most acute?",
        options: [
          "Unjustified psychological harm from social-comparison distress plus deception needing rigorous debriefing.",
          "Violation of quantitative normality assumptions caused by sending weekly ranking notifications.",
          "Lack of inter-coder audit trails for the automated email scripts sent to secondary students.",
          "Excessive thick description compromising the statistical generalizability of homework averages.",
        ],
        answerIndex: 0,
        explanation:
          "Deliberately telling minors they rank in the 'bottom 10%' via covert algorithmic manipulation inflicts avoidable **psychological harm** (anxiety, self-efficacy damage) and relies on **deception** without informed consent, violating core **Responsibility** standards and requiring full debriefing and institutional ethics scrutiny. A frequent trap is focusing only on statistical quirks when a question explicitly probes ethical harm to minors.",
        hints: [
          "Consider both the participants' age (`15`) and the emotional effect of false 'bottom 10%' peer rankings.",
          "Identify which ethical principles under **Responsibility** are breached by deceptive social-comparison feedback.",
        ],
      },
      {
        id: "8-hl-paper3-data-analysis-m3-q20",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Design",
        guideRef: "paper3-exam-strategy",
        question:
          "A Paper 3 within-subjects experiment gave all `40` students a paper reading comprehension test first and an AI-summarised reading test immediately second, finding lower AI scores (`p = 0.02`). Which design adjustment directly neutralises fatigue and practice order effects?",
        options: [
          "Replacing the experimental comparison with a cross-sectional correlation between age and reading speed.",
          "Counterbalancing condition order across participants using equivalent-difficulty reading passages.",
          "Increasing the sample to 200 students while keeping the paper test first for every participant.",
          "Removing the ten lowest-scoring AI readers post hoc before recalculating the paired t-test.",
        ],
        answerIndex: 1,
        explanation:
          "When every participant completes the AI condition second, mental fatigue or boredom confounds condition with order (**Causality** threat). **Counterbalancing** (half complete paper → AI, half complete AI → paper, with matched passages) distributes order effects evenly across both conditions. A common trap is thinking a larger `N` fixes a systematic order confound or that deleting low scores post hoc is valid.",
        hints: [
          "In a repeated-measures design where everyone does Condition B second, what systematic confound threatens **Causality**?",
          "Recall the standard experimental control that balances condition sequence across halves of the sample.",
        ],
      },
    ],
  },

  // =========================================================================
  // PAPER M4: Quantitative Audits, Distributions & Visual Reasoning [HL]
  // answerIndex target: [1, 3, 0, 2, 3, 0, 1, 2, 0, 3, 2, 1, 3, 0, 2, 1, 0, 3, 1, 2]
  // =========================================================================
  {
    id: "8-hl-paper3-data-analysis-m4",
    title: "MCQ Paper 4 — Quantitative Audits, Distributions & Visual Reasoning [HL]",
    level: "HL",
    questions: [
      {
        id: "8-hl-paper3-data-analysis-m4-q01",
        kind: "mcq",
        level: "HL",
        difficulty: "warmup",
        commandTerm: "Calculate",
        guideRef: "quantitative-descriptive-visual",
        question:
          "Six students in a **Culture & Motivation** pilot record daily minutes spent in collaborative online study rooms: `32, 36, 40, 44, 48, 70`. What is the **arithmetic mean**?",
        options: [
          "42.0 minutes",
          "45.0 minutes",
          "38.0 minutes",
          "54.0 minutes",
        ],
        answerIndex: 1,
        explanation:
          "Sum all six values: `32 + 36 + 40 + 44 + 48 + 70 = 270`, then divide by {{N = 6}}: {{M = 270 / 6 = 45.0}} minutes. Common traps include computing the **median** (`(40 + 44) / 2 = 42.0`), computing the **range** (`70 − 32 = 38.0`), or dividing `270` by `5` instead of `6` (`54.0`).",
        hints: [
          "Add all six minutes together carefully, then divide the total by `N = 6`.",
        ],
      },
      {
        id: "8-hl-paper3-data-analysis-m4-q02",
        kind: "mcq",
        level: "HL",
        difficulty: "warmup",
        commandTerm: "Calculate",
        guideRef: "quantitative-descriptive-visual",
        question:
          "Six participants log their weekly check-ins with an online peer mentor in unsorted order: `14, 6, 38, 10, 8, 12`. What is the **median** number of check-ins?",
        options: [
          "24.0 check-ins",
          "14.7 check-ins",
          "32.0 check-ins",
          "11.0 check-ins",
        ],
        answerIndex: 3,
        explanation:
          "Always **sort** the scores first: `6, 8, 10, 12, 14, 38`. For even `N = 6`, take the midpoint of the 3rd (`10`) and 4th (`12`) ordered scores: {{(10 + 12) / 2 = 11.0}}. The classic exam trap is averaging the two middle values of the *unsorted* list (`(38 + 10) / 2 = 24.0`), or computing the outlier-inflated mean (`88 / 6 ≈ 14.7`).",
        hints: [
          "Arrange all six values in ascending order before locating the middle two numbers.",
        ],
      },
      {
        id: "8-hl-paper3-data-analysis-m4-q03",
        kind: "mcq",
        level: "HL",
        difficulty: "warmup",
        commandTerm: "Explain",
        guideRef: "quantitative-descriptive-visual",
        question:
          "In a cross-cultural AI-trust survey (`0–10` scale), responses cluster tightly at `2` and `9` with almost nobody scoring `5`, yielding `Mean = 5.4` and `Median = 5.5`. Why is inspecting the **mode(s)** vital here?",
        options: [
          "It reveals a bimodal polarization into two opposing subgroups concealed by a middle average of ~5.5.",
          "It proves the scale was measured at the nominal level and cannot be analysed mathematically.",
          "It confirms the distribution is perfectly symmetrical normal because mean and median nearly match.",
          "It automatically removes extreme low scores so parametric t-tests gain higher statistical power.",
        ],
        answerIndex: 0,
        explanation:
          "Even when `Mean ≈ Median` (`5.4 ≈ 5.5`), a **bimodal distribution** (peaks at `2` and `9`) means the central average actually describes almost *nobody* in the sample! Inspecting modes exposes polarized cultural or attitudinal subgroups. A common trap is assuming `Mean ≈ Median` always guarantees a single bell-shaped normal peak.",
        hints: [
          "Think about how many respondents actually scored near the mean (`5.4`) when answers pile up at `2` and `9`.",
        ],
      },
      {
        id: "8-hl-paper3-data-analysis-m4-q04",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Calculate",
        guideRef: "quantitative-descriptive-visual",
        question:
          "Nine students record reaction times (ms) on an attention-switching Technology task: `210, 220, 230, 240, 250, 260, 270, 280, 620`. What is the **interquartile range (IQR)**?",
        options: [
          "410 ms",
          "250 ms",
          "50 ms",
          "70 ms",
        ],
        answerIndex: 2,
        explanation:
          "For `N = 9` ordered values, the median is the 5th score (`250`). Excluding the median gives lower half `210, 220, 230, 240` ({{Q_1 = (220 + 230) / 2 = 225}}) and upper half `260, 270, 280, 620` ({{Q_3 = (270 + 280) / 2 = 275}}). Thus {{IQR = 275 - 225 = 50}} ms. Common traps are computing the full range (`620 − 210 = 410` ms, distorted by the outlier `620`) or picking the median (`250` ms).",
        hints: [
          "Locate the median (5th of 9 ordered values), then split the remaining scores into a lower group of 4 and an upper group of 4.",
          "Compute `Q₁` (midpoint of `220` and `230`) and `Q₃` (midpoint of `270` and `280`), then subtract `Q₃ − Q₁`.",
        ],
      },
      {
        id: "8-hl-paper3-data-analysis-m4-q05",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Identify",
        guideRef: "quantitative-descriptive-visual",
        question:
          "A Motivation survey asks students to rank five digital feedback formats from `1st` (most motivating) to `5th` (least motivating). Which descriptive pair is most mathematically valid for these **ordinal** ranks?",
        options: [
          "Arithmetic mean and standard deviation, because ranked preferences have equal psychological intervals.",
          "Arithmetic mean and full range, because every rank from 1 to 5 is a positive whole number.",
          "Mode and Cohen's d, because ordinal rankings require standardized mean-difference pooling.",
          "Median and interquartile range, because ordinal ranks order preferences without equal numeric intervals.",
        ],
        answerIndex: 3,
        explanation:
          "Rank orders (`1st` through `5th`) are **ordinal data**: they show order, but the psychological distance between `1st` and `2nd` need not equal the gap between `4th` and `5th`. Therefore **median and IQR** are appropriate; a frequent trap is treating ordinal numbers as interval data and reporting mean + SD.",
        hints: [
          "Check whether the psychological gap between 1st and 2nd place is guaranteed to equal the gap between 3rd and 4th.",
          "Match **ordinal** measurement directly to its recommended central tendency and dispersion pair.",
        ],
      },
      {
        id: "8-hl-paper3-data-analysis-m4-q06",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Explain",
        guideRef: "quantitative-descriptive-visual",
        question:
          "Source A reports standardized cognitive-load scores (`0–100`, `N = 120`) with `Mean = 54.2`, `Median = 54.0`, and no outliers. Why is pairing **mean and standard deviation** preferable to median and IQR for this dataset?",
        options: [
          "Mean and SD use every score's exact magnitude and support parametric inferential tests on symmetric interval data.",
          "Mean and SD ignore the middle 50% of participants so extreme values cannot influence statistical power.",
          "Median and IQR are mathematically invalid whenever a sample size exceeds 100 participants.",
          "Mean and SD prove causality directly whereas median and IQR can only describe correlational surveys.",
        ],
        answerIndex: 0,
        explanation:
          "When interval/ratio data are **roughly symmetrical** (`Mean ≈ Median`) and outlier-free, **mean + SD** retain information from every individual observation and underpin parametric tests (such as independent t-tests and Cohen's `d`). A common trap is overgeneralising 'median is always safer' even when distributions are clean and symmetric.",
        hints: [
          "Check the distribution shape (`Mean = 54.2 ≈ Median = 54.0`, no outliers) and measurement scale.",
          "Recall the key statistical advantage of using every data point in symmetric interval/ratio datasets.",
        ],
      },
      {
        id: "8-hl-paper3-data-analysis-m4-q07",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Analyse",
        guideRef: "quantitative-descriptive-visual",
        question:
          "On an overly difficult 50-point data-literacy pre-test given to novices, `78%` of participants score between `0` and `4`, while a few experienced students score `22–31`. What measurement distortion and skew occur?",
        options: [
          "Ceiling effect producing negative skew and compressing scores near the maximum limit.",
          "Floor effect producing positive skew and compressing true differences near the minimum score.",
          "Truncated dispersion producing a symmetrical bell curve with identical mean and median.",
          "Bimodal normalization inflating statistical power across low-scoring participants.",
        ],
        answerIndex: 1,
        explanation:
          "When an assessment is far too hard, scores bunch against the bottom (`0–4`) — a **floor effect** — while a few higher scorers stretch the right tail, creating **positive skew (`Mean > Median`)** and obscuring real differences among lower performers (**Measurement** flaw). A common trap is reversing ceiling effect (piling at the top, negative skew) and floor effect (piling at the bottom, positive skew).",
        hints: [
          "Scores bunching at the *bottom* boundary (`0–4`) is the opposite of a ceiling effect — what is it called?",
          "With a few higher scores (`22–31`) pulling the right tail outward, is the skew positive or negative?",
        ],
      },
      {
        id: "8-hl-paper3-data-analysis-m4-q08",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Evaluate",
        guideRef: "quantitative-descriptive-visual",
        question:
          "In a cultural-empathy study (`n = 30` per group), Cohort A records `Range = 48, SD = 4.2`, while Cohort B records `Range = 46, SD = 15.8`. Why would concluding that both cohorts have nearly identical score variability be mistaken?",
        options: [
          "Because standard deviation only measures the difference between the highest and lowest scores.",
          "Because a smaller standard deviation always indicates wider cultural disagreement within a cohort.",
          "Because range depends solely on two extreme scores, letting one outlier mask Cohort A's tight clustering.",
          "Because Cohort A's slightly wider range guarantees a higher mean than Cohort B on every subscale.",
        ],
        answerIndex: 2,
        explanation:
          "**Range (`Max − Min`)** relies exclusively on two extreme values: a single anomalous score in Cohort A inflates its range to `48` even though nearly everyone clustered tightly (`SD = 4.2`), whereas Cohort B's `SD = 15.8` reveals genuinely broad dispersion across the group. A common trap is reading range alone without cross-checking SD or IQR.",
        hints: [
          "How many scores out of `n = 30` actually determine the **range**, compared with **SD**?",
          "Compare `SD = 4.2` (tight cluster) with `SD = 15.8` (wide scatter) despite near-equal ranges.",
        ],
      },
      {
        id: "8-hl-paper3-data-analysis-m4-q09",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Calculate",
        guideRef: "quantitative-descriptive-visual",
        question:
          "A culturally adapted goal-setting workshop lowers mean procrastination scores from `75` to `60`, while a control group drops from `50` to `40`. How do their **percentage decreases** compare?",
        options: [
          "Both groups achieved an identical 20% decrease relative to their starting baselines.",
          "The workshop achieved a 15% decrease while the control achieved a 10% decrease.",
          "The workshop achieved a 25% decrease whereas the control achieved a 20% decrease.",
          "The control achieved a larger relative decrease because its final score of 40 is lower.",
        ],
        answerIndex: 0,
        explanation:
          "Compute each relative change against its own baseline: Workshop {{((75 - 60) / 75) * 100 = (15 / 75) * 100 = 20%}}; Control {{((50 - 40) / 50) * 100 = (10 / 50) * 100 = 20%}}. Even though the raw point drops differ (`15` vs `10`), both represent an identical `20%` proportional reduction! Common traps include reporting raw differences (`15%` vs `10%`) or dividing `15` by the final score `60` (`25%`).",
        hints: [
          "Calculate `((Old − New) / Old) × 100%` separately for the workshop (`75 → 60`) and the control (`50 → 40`).",
          "Do not confuse raw point drops (`15` vs `10`) with percentage reductions relative to baseline.",
        ],
      },
      {
        id: "8-hl-paper3-data-analysis-m4-q10",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Analyse",
        guideRef: "quantitative-descriptive-visual",
        diagram: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 380 195" role="img" aria-label="Side by side comparison of two bar charts of the same dataset with means 70 and 66, showing heavily overlapping plus or minus 1 SD bars on the left and narrow non-overlapping 95 percent CI bars on the right">
  <rect x="0" y="0" width="380" height="195" rx="10" fill="#ffffff"/>
  <text x="190" y="18" font-size="10.5" font-weight="800" text-anchor="middle" fill="#1c1630">Same Data (n = 150/group, M = 70 vs 66, SD = 14, p = 0.014, d = 0.29)</text>
  <!-- Left: ±1 SD -->
  <rect x="12" y="28" width="172" height="156" rx="7" fill="#f8f7fc" stroke="#e2dcf0"/>
  <text x="98" y="44" font-size="10" font-weight="800" text-anchor="middle" fill="#4c1d95">Panel A: ±1 SD Bars</text>
  <line x1="38" y1="54" x2="38" y2="152" stroke="#1c1630" stroke-width="1.3"/>
  <line x1="38" y1="152" x2="170" y2="152" stroke="#1c1630" stroke-width="1.3"/>
  <text x="33" y="58" font-size="8.5" text-anchor="end" fill="#5b5375">100</text>
  <text x="33" y="154" font-size="8.5" text-anchor="end" fill="#5b5375">0</text>
  <rect x="56" y="83" width="38" height="69" rx="3" fill="#a78bfa"/>
  <line x1="75" y1="70" x2="75" y2="97" stroke="#1c1630" stroke-width="1.8"/>
  <line x1="68" y1="70" x2="82" y2="70" stroke="#1c1630" stroke-width="1.8"/>
  <line x1="68" y1="97" x2="82" y2="97" stroke="#1c1630" stroke-width="1.8"/>
  <rect x="114" y="87" width="38" height="65" rx="3" fill="#2dd4bf"/>
  <line x1="133" y1="74" x2="133" y2="101" stroke="#1c1630" stroke-width="1.8"/>
  <line x1="126" y1="74" x2="140" y2="74" stroke="#1c1630" stroke-width="1.8"/>
  <line x1="126" y1="101" x2="140" y2="101" stroke="#1c1630" stroke-width="1.8"/>
  <text x="75" y="167" font-size="8.5" font-weight="700" text-anchor="middle" fill="#1c1630">App 1</text>
  <text x="133" y="167" font-size="8.5" font-weight="700" text-anchor="middle" fill="#1c1630">App 2</text>
  <!-- Right: 95% CI -->
  <rect x="196" y="28" width="172" height="156" rx="7" fill="#f8f7fc" stroke="#e2dcf0"/>
  <text x="282" y="44" font-size="10" font-weight="800" text-anchor="middle" fill="#115e59">Panel B: 95% CI Bars</text>
  <line x1="222" y1="54" x2="222" y2="152" stroke="#1c1630" stroke-width="1.3"/>
  <line x1="222" y1="152" x2="354" y2="152" stroke="#1c1630" stroke-width="1.3"/>
  <text x="217" y="58" font-size="8.5" text-anchor="end" fill="#5b5375">100</text>
  <text x="217" y="154" font-size="8.5" text-anchor="end" fill="#5b5375">0</text>
  <rect x="240" y="83" width="38" height="69" rx="3" fill="#a78bfa"/>
  <line x1="259" y1="81" x2="259" y2="85" stroke="#1c1630" stroke-width="1.8"/>
  <line x1="252" y1="81" x2="266" y2="81" stroke="#1c1630" stroke-width="1.5"/>
  <line x1="252" y1="85" x2="266" y2="85" stroke="#1c1630" stroke-width="1.5"/>
  <rect x="298" y="87" width="38" height="65" rx="3" fill="#2dd4bf"/>
  <line x1="317" y1="85" x2="317" y2="89" stroke="#1c1630" stroke-width="1.8"/>
  <line x1="310" y1="85" x2="324" y2="85" stroke="#1c1630" stroke-width="1.5"/>
  <line x1="310" y1="89" x2="324" y2="89" stroke="#1c1630" stroke-width="1.5"/>
  <text x="259" y="167" font-size="8.5" font-weight="700" text-anchor="middle" fill="#1c1630">App 1</text>
  <text x="317" y="167" font-size="8.5" font-weight="700" text-anchor="middle" fill="#1c1630">App 2</text>
</svg>`,
        question:
          "Inspect the paired graphs above showing the exact same dataset (`n = 150` per group, `M₁ = 70` vs `M₂ = 66`, `SD = 14`, `p = 0.014, d = 0.29`). Why are the `95% CI` bars in Panel B much narrower than the `±1 SD` bars in Panel A?",
        options: [
          "Panel B deleted outlying students to shrink raw score spread before redrawing the chart.",
          "Panel A miscalculated the group means because overlapping ±1 SD bars require p > 0.05.",
          "Panel B truncated the vertical axis below zero so the bars would look statistically significant.",
          "Large sample size narrows the 95% CI around the mean while raw individual spread (±1 SD) stays wide.",
        ],
        answerIndex: 3,
        explanation:
          "Because `95% CI` scales with standard error (`SD / sqrt(n)`), a large sample (`n = 150/group`) estimates each **population mean** precisely (narrow bars matching `p = 0.014`), whereas **±1 SD** captures the wide raw spread of individual learners (`SD = 14`, small effect `d = 0.29`). A frequent student trap is assuming overlapping `±1 SD` bars mean `p` cannot be below `0.05`.",
        hints: [
          "Recall what `±1 SD` measures (individual score spread) versus what `95% CI` measures (precision of the sample mean).",
          "Consider how `n = 150` per group affects `SD / sqrt(n)` while leaving raw `SD = 14` unchanged.",
        ],
      },
      {
        id: "8-hl-paper3-data-analysis-m4-q11",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Predict",
        guideRef: "quantitative-descriptive-visual",
        question:
          "A dataset of `N = 25` daily study-app minutes (`Median = 28`, `Mean = 41`, `SD = 36`) contains one verified `360`-minute software-freeze glitch. Once this glitch is removed under pre-registered rules, how will the summary statistics shift?",
        options: [
          "The median will plunge sharply, whereas the mean and standard deviation will stay almost constant.",
          "The mean will rise further while the standard deviation doubles because sample size dropped to 24.",
          "Both the mean and standard deviation will drop sharply, while the median will shift very little.",
          "All three statistics will remain mathematically identical because one score out of 25 has negligible pull.",
        ],
        answerIndex: 2,
        explanation:
          "Because **mean** and **SD** depend on every value's squared or summed distance from the centre, removing a massive `360`-minute glitch drops both sharply; by contrast, the **median** depends only on rank order, so removing the single highest value nudges it slightly or not at all. A common trap is thinking a single extreme score out of `25` barely alters the mean or SD.",
        hints: [
          "Which two summary statistics are mathematically sensitive to an extreme value of `360` minutes?",
          "How much does the middle-ranked value move when you delete the single largest number in a list of `25`?",
        ],
      },
      {
        id: "8-hl-paper3-data-analysis-m4-q12",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Identify",
        guideRef: "quantitative-descriptive-visual",
        question:
          "When systematically describing an unseen HL Paper 3 scatterplot linking daily digital breaks with intrinsic engagement, which four features should an analyst evaluate?",
        options: [
          "Mean, mode, Bonferroni cutoff, and qualitative member checking.",
          "Direction, strength, form (linear vs curvilinear), and any bivariate outliers.",
          "Truncated baseline, Cohen's d, sample power, and audit-trail transparency.",
          "Null hypothesis, directional alpha, thick description, and floor effects.",
        ],
        answerIndex: 1,
        explanation:
          "Systematic scatterplot analysis inspects four visual dimensions: **direction** (positive/negative), **strength** (tight vs diffuse cloud), **form** (linear vs curvilinear, such as an inverted-U), and **bivariate outliers** (extreme points distorting Pearson `r`). A common trap is reciting central tendency metrics or inferential tests that are not visible on a raw scatterplot.",
        hints: [
          "Think of the four visual features you can read directly from a cloud of plotted `(x, y)` coordinates.",
          "Remember to inspect whether the pattern bends into a curve or contains an isolated extreme point.",
        ],
      },
      {
        id: "8-hl-paper3-data-analysis-m4-q13",
        kind: "mcq",
        level: "HL",
        difficulty: "warmup",
        commandTerm: "Define",
        guideRef: "inferential-pvalues-effect-size",
        question:
          "A Culture & Technology study investigates the correlation between collectivism scores and preference for collaborative study apps. What does the **null hypothesis (`H₀`)** formally predict?",
        options: [
          "Higher collectivism causes students to adopt collaborative apps across every society.",
          "The correlation will be negative in the sample because collectivism suppresses technology use.",
          "Sample data will show r = 0.00 exactly with zero random variation across cohorts.",
          "There is no true relationship (r = 0) in the population; any observed sample correlation is due to chance.",
        ],
        answerIndex: 3,
        explanation:
          "In correlational testing, **`H₀`** states that the **population** correlation is zero (`r = 0`) and that any non-zero value seen in the sample arises purely from **sampling error / chance**. A frequent trap is thinking `H₀` predicts a negative relationship or expects the sample `r` itself to equal `0.00` without sampling fluctuation.",
        hints: [
          "Does `H₀` make a claim about the *population* relationship being zero, or about the correlation being negative?",
        ],
      },
      {
        id: "8-hl-paper3-data-analysis-m4-q14",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Calculate",
        guideRef: "inferential-pvalues-effect-size",
        question:
          "In a randomized Technology study (`n₁ = 60, n₂ = 60`), an ambient-sound focus group scores `M₁ = 62.4 (SD = 12.0)` while silent controls score `M₂ = 60.0 (SD = 12.0)`. What is **Cohen's `d`** and its classification?",
        options: [
          "d = 0.20, indicating a small practical effect size.",
          "d = 0.50, indicating a medium practical effect size.",
          "d = 2.40, indicating a very large practical effect size.",
          "d = 0.04, indicating a negligible practical effect size.",
        ],
        answerIndex: 0,
        explanation:
          "Because both groups have `SD = 12.0`, {{SD_\"pooled\" = 12.0}} and {{d = (62.4 - 60.0) / 12.0 = 2.4 / 12.0 = 0.20}}. Under Cohen's benchmarks (`0.2` small, `0.5` medium, `0.8` large), `d = 0.20` is classified as a **small** practical effect. A common trap is quoting the raw mean difference (`2.40`) without dividing by `SD_pooled`, or dividing by `N = 60` instead of `SD = 12.0` (`2.4 / 60 = 0.04`).",
        hints: [
          "Use `d = (M₁ − M₂) / SD_pooled`; when `SD₁ = SD₂ = 12.0`, divide `62.4 − 60.0` directly by `12.0`.",
          "Match your calculated `d` against Cohen's `0.2` (small), `0.5` (medium), and `0.8` (large) thresholds.",
        ],
      },
      {
        id: "8-hl-paper3-data-analysis-m4-q15",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Calculate",
        guideRef: "inferential-pvalues-effect-size",
        question:
          "During a bilingual digital-storytelling experiment (`45` learners per condition), the interactive-audio cohort averages `75.5` (`SD = 7`) whereas the static-text cohort averages `67.0` (`SD = 23`). Pooling variances for equal sample sizes, what is **Cohen's `d`**?",
        options: [
          "d = 0.57 (using the simple average of the two SDs)",
          "d = 0.28 (dividing by the sum of both SDs)",
          "d = 0.50 (medium effect using pooled SD = 17.0)",
          "d = 1.21 (dividing by the smaller group's SD alone)",
        ],
        answerIndex: 2,
        explanation:
          "First average the **variances** (`SD²`) before taking the square root: {{SD_\"pooled\" = sqrt((7^2 + 23^2) / 2) = sqrt((49 + 529) / 2) = sqrt(289) = 17.0}}. Then {{d = (75.5 - 67.0) / 17.0 = 8.5 / 17.0 = 0.50}} (**medium** effect). A classic Paper 3 trap is taking the simple mean of SDs `(7 + 23) / 2 = 15` (`d = 0.57`) instead of pooling variances first.",
        hints: [
          "Apply the equal-`n` pooled SD formula `SD_pooled = sqrt((SD₁² + SD₂²) / 2)` — do NOT simply average `7` and `23`.",
          "Compute `7² + 23² = 49 + 529 = 578`, divide by `2` to get `289`, take `sqrt(289) = 17`, then divide `8.5` by `17`.",
        ],
      },
      {
        id: "8-hl-paper3-data-analysis-m4-q16",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Calculate",
        guideRef: "inferential-pvalues-effect-size",
        question:
          "A cross-cultural digital-motivation survey runs `10` separate significance tests at family-wise `α = 0.05`. Two comparisons return `p = 0.003` and `p = 0.012`. Applying a **Bonferroni correction**, which decision is correct?",
        options: [
          "With adjusted α = 0.025, both p = 0.003 and p = 0.012 remain statistically significant.",
          "With adjusted α = 0.005, only p = 0.003 remains significant while p = 0.012 fails to reject H₀.",
          "With adjusted α = 0.001, neither p = 0.003 nor p = 0.012 can reject the null hypothesis.",
          "With adjusted α = 0.500, both p = 0.003 and p = 0.012 prove strong practical effects.",
        ],
        answerIndex: 1,
        explanation:
          "Bonferroni adjustment divides `α` by the number of tests `k`: {{α_\"adj\" = 0.05 / 10 = 0.005}}. Since `0.003 < 0.005`, the first test remains significant; since `0.012 >= 0.005`, the second test fails to reject `H₀`. A common trap is multiplying `0.05 × 10 = 0.50` or forgetting to compare *each* `p`-value against the tighter `0.005` cutoff.",
        hints: [
          "Calculate `α_adj = α / k = 0.05 / 10` first.",
          "Compare both `0.003` and `0.012` strictly against `0.005`.",
        ],
      },
      {
        id: "8-hl-paper3-data-analysis-m4-q17",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Evaluate",
        guideRef: "inferential-pvalues-effect-size",
        question:
          "A study (`n = 20` per group) testing whether bilingual video captions improve vocabulary retention reports `p = 0.42` (`α = 0.05`). Which conclusion is statistically sound?",
        options: [
          "Fail to reject H₀; insufficient evidence of a difference, though modest sample size leaves Type II error possible.",
          "Accept H₀ as proven; there is a 42% certainty that bilingual captions have zero cognitive benefit.",
          "Reject H₀ at the 5% level because a p-value of 0.42 indicates a medium practical effect size.",
          "Declare a Type I false positive because p = 0.42 sits well above the 0.05 threshold.",
        ],
        answerIndex: 0,
        explanation:
          "Because `p = 0.42 >= 0.05`, the proper statistical verdict is **fail to reject `H₀`** — never 'proves `H₀` is true'. With a modest sample (`n = 20/group`), low power could still conceal a small real benefit (**Type II error**). A common trap is claiming a non-significant `p` proves zero effect or mislabelling `p > 0.05` as a Type I error.",
        hints: [
          "Compare `p = 0.42` with `α = 0.05`, and remember what IB examiners penalise if you write 'proves `H₀`'.",
          "Consider whether `n = 20` per group guarantees high statistical power.",
        ],
      },
      {
        id: "8-hl-paper3-data-analysis-m4-q18",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Calculate",
        guideRef: "inferential-pvalues-effect-size",
        question:
          "A Motivation & Technology study reports Pearson `r = +0.70` between perceived competence and weekly voluntary coding hours. What percentage of variance is **shared**, and what percentage stems from **other factors**?",
        options: [
          "70% shared variance and 30% attributable to other factors.",
          "35% shared variance and 65% attributable to other factors.",
          "14% shared variance and 86% attributable to other factors.",
          "49% shared variance and 51% attributable to other factors.",
        ],
        answerIndex: 3,
        explanation:
          "The coefficient of determination is {{r^2 = 0.70^2 = 0.49}}, which equals **49%** shared variance, leaving {{100% - 49% = 51%}} due to other variables (instruction quality, prior exposure, peer norms). The most common student trap is forgetting to square `r` and reading `r = +0.70` directly as `70%` variance explained!",
        hints: [
          "Square `r = 0.70` and multiply by `100%` to find shared variance (`r² × 100%`).",
          "Subtract the shared-variance percentage from `100%` to obtain the unexplained variance.",
        ],
      },
      {
        id: "8-hl-paper3-data-analysis-m4-q19",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Justify",
        guideRef: "inferential-pvalues-effect-size",
        question:
          "Before evaluating an expensive, intrusive algorithmic monitoring tool proposed for national adoption across schools, why might psychologists pre-register `α = 0.01` instead of the usual `α = 0.05`?",
        options: [
          "To maximize statistical power automatically without recruiting additional participants.",
          "To lower Type I false-positive risk when wrongly endorsing an ineffective tool carries high ethical cost.",
          "To guarantee that Cohen's d exceeds 0.80 whenever the intervention achieves statistical significance.",
          "To eliminate all Type II false negatives across subgroups of vulnerable adolescents.",
        ],
        answerIndex: 1,
        explanation:
          "Setting a stricter **`α = 0.01`** demands stronger evidence before rejecting `H₀`, cutting the probability of a **Type I false positive** (wrongly recommending a costly, privacy-intrusive system that does nothing) from `5%` to `1%`. A common trap is forgetting the trade-off and claiming `α = 0.01` increases power or eliminates Type II errors — in reality it raises Type II risk unless `N` also increases.",
        hints: [
          "Ask which statistical error (`Type I` false positive vs `Type II` false negative) carries the cost of adopting a useless, intrusive tool.",
          "Recall when psychology studies tighten `α` from `0.05` to `0.01`.",
        ],
      },
      {
        id: "8-hl-paper3-data-analysis-m4-q20",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Evaluate",
        guideRef: "quantitative-descriptive-visual",
        question:
          "Source A reports daily study-app minutes (`n = 50` per arm): **Arm 1** `Mean = 34.0, Median = 33.8, SD = 4.5`; **Arm 2** `Mean = 48.0, Median = 31.0, SD = 24.2`; **Arm 3** `Mean = 29.0, Median = 36.5, SD = 12.1`. Which diagnostic synthesis is most accurate?",
        options: [
          "Arm 2 displays the highest typical engagement and tightest consistency because its mean is 48.0.",
          "Arm 3 is positively skewed because its median exceeds its mean by 7.5 minutes.",
          "Arm 1 is symmetric and most consistent, Arm 2 is positively skewed, and Arm 3 is negatively skewed.",
          "All three arms are roughly symmetric because every sample contains exactly 50 participants.",
        ],
        answerIndex: 2,
        explanation:
          "Compare each arm's Mean vs Median and SD: **Arm 1** has `Mean ≈ Median` (`34.0 ≈ 33.8`) and tiny `SD = 4.5` (symmetric and highly consistent); **Arm 2** has `Mean (48.0) > Median (31.0)` with huge `SD = 24.2` (**positively skewed** by extreme high outliers); **Arm 3** has `Mean (29.0) < Median (36.5)` (**negatively skewed** by low scores). A classic trap is crown-picking Arm 2 based on its inflated mean of `48.0`.",
        hints: [
          "Apply the skewness rule (`Mean ≈ Median`, `Mean > Median`, `Mean < Median`) to all three arms one by one.",
          "Check `SD` (`4.5` vs `24.2` vs `12.1`) to identify which arm is genuinely consistent.",
        ],
      },
    ],
  },

  // =========================================================================
  // PAPER M5: Inferential Decisions, Power, Correlations & Qualitative Rigour [HL]
  // answerIndex target: [2, 0, 1, 3, 0, 2, 3, 1, 2, 0, 3, 1, 0, 2, 1, 3, 2, 0, 3, 1]
  // =========================================================================
  {
    id: "8-hl-paper3-data-analysis-m5",
    title: "MCQ Paper 5 — Inferential Decisions, Power, Correlations & Qualitative Rigour [HL]",
    level: "HL",
    questions: [
      {
        id: "8-hl-paper3-data-analysis-m5-q01",
        kind: "mcq",
        level: "HL",
        difficulty: "warmup",
        commandTerm: "Identify",
        guideRef: "inferential-pvalues-effect-size",
        question:
          "A research group runs `18` unplanned subgroup comparisons on a social-media dataset until one test yields `p = 0.044`, then reports only that comparison as if predicted beforehand. What practice is this, and which error does it inflate?",
        options: [
          "Bonferroni adjustment, which inflates the probability of a Type II false negative.",
          "Negative-case analysis, which inflates the probability of confirmation bias.",
          "p-hacking, which severely inflates the probability of a Type I false positive.",
          "Member checking, which severely inflates inter-coder qualitative dependability.",
        ],
        answerIndex: 2,
        explanation:
          "Running dozens of unplanned statistical tests without correction and selectively reporting whichever single result crosses `p < 0.05` is **p-hacking**, which dramatically inflates **Type I (false-positive)** error across multiple comparisons. A common trap is confusing p-hacking with Bonferroni correction — Bonferroni is the *remedy* that controls Type I inflation.",
        hints: [
          "What term describes fishing through unplanned tests until one lands below `p = 0.05`?",
        ],
      },
      {
        id: "8-hl-paper3-data-analysis-m5-q02",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Deduce",
        guideRef: "inferential-pvalues-effect-size",
        question:
          "A Paper 3 footnote reports that perceived teacher autonomy support shares **`25%` of the variance** with self-directed revision persistence, and the scatterplot trends upward from left to right. What is the **Pearson `r`** value?",
        options: [
          "r = +0.50",
          "r = −0.50",
          "r = +0.25",
          "r = +0.06",
        ],
        answerIndex: 0,
        explanation:
          "Shared variance equals {{r^2 = 0.25}}, so taking the square root yields {{|r| = sqrt(0.25) = 0.50}}. Because the scatterplot slopes **upward** from left to right, the sign is positive: **`r = +0.50`**. Common traps are failing to take the square root (`+0.25`), squaring `0.25` instead (`+0.06`), or attaching the wrong sign (`−0.50`).",
        hints: [
          "Convert `25%` shared variance to decimal `r² = 0.25` and take its square root.",
          "Check the phrase 'upward from left to right' to confirm whether `r` is positive or negative.",
        ],
      },
      {
        id: "8-hl-paper3-data-analysis-m5-q03",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Evaluate",
        guideRef: "inferential-pvalues-effect-size",
        question:
          "A small randomized pilot (`n₁ = 10, n₂ = 10`) testing a culturally adapted mindfulness app yields `d = 0.72` and `p = 0.12` (`α = 0.05`). Which Paper 3 interpretation is most scientifically balanced?",
        options: [
          "The non-significant p-value proves the app is completely ineffective and should be abandoned.",
          "The trial failed to reject H₀ due to low power at n = 10, yet d = 0.72 justifies a powered replication.",
          "Because d = 0.72 is medium-to-large, researchers should treat p = 0.12 as statistically significant.",
          "The pilot committed a Type I false positive because the effect size exceeds the p-value.",
        ],
        answerIndex: 1,
        explanation:
          "At `p = 0.12 >= 0.05`, we **fail to reject `H₀`**, so we cannot claim significance — yet with only `n = 10/group`, **statistical power (`1 − β`)** is very low, meaning a genuine medium-to-large gain (`d = 0.72`) is easily missed (**Type II risk**). The balanced verdict is to run a larger powered study rather than dismissing the app or illegitimately declaring `p = 0.12` significant.",
        hints: [
          "Weigh both numbers together: why can a promising `d = 0.72` still return `p = 0.12` when `n = 10` per group?",
          "Avoid both extremes: neither 'proves zero effect' nor 'treat `p = 0.12` as significant'.",
        ],
      },
      {
        id: "8-hl-paper3-data-analysis-m5-q04",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Compare",
        guideRef: "inferential-pvalues-effect-size",
        question:
          "Two randomized trials test revision apps at `α = 0.05`: **Study X** (`N = 6,000`) reports `p = 0.0004, d = 0.09`; **Study Y** (`N = 70`) reports `p = 0.018, d = 0.58`. Which comparison accurately separates statistical from practical significance?",
        options: [
          "Study X demonstrates a far larger psychological benefit because p = 0.0004 is smaller than p = 0.018.",
          "Only Study X achieved statistical significance because Study Y's sample of 70 is too small to reject H₀.",
          "Neither study provides useful evidence because Study X has low power and Study Y lacks random allocation.",
          "Both studies reject H₀, yet Study Y shows a meaningful medium effect while Study X's gap is negligible.",
        ],
        answerIndex: 3,
        explanation:
          "Both `p = 0.0004` and `p = 0.018` fall below `α = 0.05` (**both reject `H₀`**). However, Study X's tiny `p` is driven by its massive sample (`N = 6,000`), hiding a practically **negligible** difference (`d = 0.09 < 0.20`), whereas Study Y demonstrates a **medium** practical effect (`d = 0.58`). A classic exam trap is equating a tinier `p`-value with a larger real-world effect.",
        hints: [
          "First check whether both `p`-values beat `α = 0.05`, then compare `d = 0.09` against `d = 0.58`.",
          "Remember that `p` shrinks automatically with huge `N`, whereas Cohen's `d` reflects practical magnitude.",
        ],
      },
      {
        id: "8-hl-paper3-data-analysis-m5-q05",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Distinguish",
        guideRef: "inferential-pvalues-effect-size",
        question:
          "In a Technology study, heavily right-skewed AI-hint usage increases exam scores rapidly at first and then levels off monotonically without turning downward. Why is **Spearman's `ρ`** more suitable than **Pearson's `r`**?",
        options: [
          "Spearman's ρ ranks scores to detect monotonic relationships and resists skew without assuming linearity.",
          "Spearman's ρ proves direct causality between AI hints and exam scores by controlling third variables.",
          "Spearman's ρ is the only correlation coefficient capable of taking negative values between −1 and 0.",
          "Spearman's ρ requires interval data with normal distributions and zero extreme outliers.",
        ],
        answerIndex: 0,
        explanation:
          "**Spearman's `ρ`** is a non-parametric rank-order correlation designed for **ordinal, skewed, or curved monotonic** relationships (rising steadily even if not along a straight line), whereas Pearson's `r` assumes interval/ratio data, approximate normality, and strictly linear form. A common trap is thinking Spearman's `ρ` establishes causality or requires normal distributions.",
        hints: [
          "Contrast the assumptions of parametric **Pearson `r`** (linear, normal, interval/ratio) with non-parametric **Spearman `ρ`**.",
          "Notice both key clues in the stem: 'heavily right-skewed' and 'monotonically' leveling off.",
        ],
      },
      {
        id: "8-hl-paper3-data-analysis-m5-q06",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Distinguish",
        guideRef: "inferential-pvalues-effect-size",
        question:
          "A cross-sectional survey (`N = 420`) reports `r = −0.48, p < 0.001` between solo online gaming hours and school belonging. Which statement specifically illustrates **reverse directionality** (rather than a third variable)?",
        options: [
          "Household financial stress independently increases solo gaming and lowers school belonging.",
          "A small sampling error caused Pearson r to appear negative despite zero real association.",
          "Adolescents who already feel alienated at school retreat into solo online gaming rather than gaming causing alienation.",
          "Using an ordinal 5-point belonging question prevented researchers from calculating r² accurately.",
        ],
        answerIndex: 2,
        explanation:
          "**Reverse directionality (reverse causality)** swaps which variable acts as cause and which as effect: low school belonging → heavier solo gaming, rather than gaming → low belonging. A frequent trap is confusing reverse directionality with a **third variable** (an external confounder such as household financial stress driving both variables simultaneously).",
        hints: [
          "Separate **reverse directionality** (`Y` causes `X`) from a **third variable** (external factor `Z` causes both `X` and `Y`).",
          "Identify the statement where low school belonging drives solo gaming directly.",
        ],
      },
      {
        id: "8-hl-paper3-data-analysis-m5-q07",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Calculate",
        guideRef: "inferential-pvalues-effect-size",
        question:
          "A Paper 3 summary reports `Cohen's d = 0.80` (`M₁ > M₂`) and `SD_pooled = 15.0` for a motivational-coaching trial without printing the raw means. What is the difference between the two group means (`M₁ − M₂`)?",
        options: [
          "18.8 points",
          "14.2 points",
          "5.3 points",
          "12.0 points",
        ],
        answerIndex: 3,
        explanation:
          "Rearrange {{d = (M_1 - M_2) / SD_\"pooled\"}} to solve for the mean gap: {{M_1 - M_2 = d * SD_\"pooled\" = 0.80 * 15.0 = 12.0}} points. Common calculation traps include dividing `SD_pooled` by `d` (`15.0 / 0.80 = 18.75`) or subtracting `15.0 − 0.80 = 14.2`.",
        hints: [
          "Write down `d = (M₁ − M₂) / SD_pooled` and multiply both sides by `SD_pooled`.",
          "Calculate `0.80 × 15.0`.",
        ],
      },
      {
        id: "8-hl-paper3-data-analysis-m5-q08",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Explain",
        guideRef: "inferential-pvalues-effect-size",
        question:
          "Two randomized trials each test `n = 35` per group and record the exact same `6.0`-point mean advantage (`M₁ − M₂ = 6.0`). Study A has `SD = 5.0` (`p < 0.001`), whereas Study B has `SD = 20.0` (`p = 0.22`). Why did Study B fail to reach significance?",
        options: [
          "Study B must have applied a stricter Bonferroni correction across twenty outcome subscales.",
          "Study B's large standard deviation reflects high within-group noise, shrinking Cohen's d and lowering statistical power.",
          "Study A committed a Type I false positive because an SD of 5.0 is too small for interval data.",
          "Study B used a negative correlation whereas Study A tested a two-tailed mean comparison.",
        ],
        answerIndex: 1,
        explanation:
          "For the exact same `6`-point gap, Study A's tight spread (`SD = 5.0`) gives a huge standardized effect (`d = 6/5 = 1.20`), whereas Study B's wide spread (`SD = 20.0`) swamps the `6`-point gap (`d = 6/20 = 0.30`), sharply reducing **statistical power (`1 − β`)** and inflating Type II risk. A common trap is thinking only sample size `N` governs power while overlooking noisy measurement (`SD`).",
        hints: [
          "Compute Cohen's `d = 6 / SD` for Study A (`SD = 5.0`) and Study B (`SD = 20.0`).",
          "Recall how wide within-group noise (`large SD`) affects signal-to-noise ratio and statistical power.",
        ],
      },
      {
        id: "8-hl-paper3-data-analysis-m5-q09",
        kind: "mcq",
        level: "HL",
        difficulty: "warmup",
        commandTerm: "Distinguish",
        guideRef: "qualitative-coding-trustworthiness",
        question:
          "In Lincoln & Guba's qualitative trustworthiness framework, which pairing accurately matches a qualitative pillar to its quantitative counterpart and meaning?",
        options: [
          "Transferability parallels internal validity, confirming themes match participants' lived reality.",
          "Dependability parallels statistical generalizability, projecting findings to global populations.",
          "Confirmability parallels objectivity, ensuring findings stem from participant data rather than researcher bias.",
          "Credibility parallels reliability, verifying that coding logs remain transparent over time.",
        ],
        answerIndex: 2,
        explanation:
          "Lincoln & Guba map **Confirmability ↔ Objectivity** (grounded in data via reflexivity), **Credibility ↔ Internal validity**, **Transferability ↔ External validity**, and **Dependability ↔ Reliability**. A common exam trap is swapping Credibility with Dependability or assuming Transferability means statistical generalization.",
        hints: [
          "Review the four exact pairs: Credibility–Internal validity, Transferability–External validity, Dependability–Reliability, Confirmability–Objectivity.",
        ],
      },
      {
        id: "8-hl-paper3-data-analysis-m5-q10",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Distinguish",
        guideRef: "qualitative-coding-trustworthiness",
        question:
          "An interviewed teenager says: *“I leave my phone face-down in class, yet I still check it every five minutes in the corridor because my friends get mad if I reply late.”* Which option pairs one **semantic** code with one **latent** theme accurately?",
        options: [
          "Semantic: frequent corridor phone-checking; Latent: perpetual availability as an unspoken peer obligation.",
          "Semantic: unspoken peer-status surveillance; Latent: keeping the phone face-down during lessons.",
          "Semantic: self-determination autonomy deficit; Latent: counting exactly twelve checks per hour.",
          "Semantic: generalized teenage phone addiction; Latent: 100% peer conformity across schools.",
        ],
        answerIndex: 0,
        explanation:
          "**Semantic** codes capture explicit surface statements ('checking the phone every five minutes in the corridor'), whereas **latent** themes interpret underlying social norms, relational pressures, or assumptions beneath the words ('perpetual digital availability as an unspoken peer obligation'). A frequent trap is reversing semantic (surface) and latent (interpretive) labels.",
        hints: [
          "Ask which phrase literally restates what the teenager said (**semantic**) versus what social norm lies beneath it (**latent**).",
          "Check the order in each option carefully so you do not swap semantic and latent.",
        ],
      },
      {
        id: "8-hl-paper3-data-analysis-m5-q11",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Identify",
        guideRef: "qualitative-coding-trustworthiness",
        question:
          "Before interviewing rural educators about mobile learning platforms, a qualitative psychologist spends four months participating in everyday school routines to build candid rapport. Which trustworthiness pillar does this **prolonged engagement** primarily strengthen?",
        options: [
          "Dependability, by replacing researcher field notes with automated software codebooks.",
          "Transferability, by ensuring statistical representativeness across all rural districts.",
          "Quantification validity, by increasing the number of closed-ended survey items answered.",
          "Credibility, by fostering authentic trust and faithful insight into participants' lived reality.",
        ],
        answerIndex: 3,
        explanation:
          "In Lincoln & Guba's framework, **prolonged engagement** (alongside member checking, triangulation, and negative-case analysis) deepens trust and reduces surface-level guarded replies, directly strengthening **credibility** (faithful representation of lived reality). A common trap is confusing prolonged engagement with thick description (transferability) or audit trails (dependability).",
        hints: [
          "Building genuine rapport over months reduces guarded, superficial answers — which trustworthiness pillar checks whether accounts reflect lived reality?",
          "Check which Lincoln & Guba pillar lists prolonged engagement, member checking, and triangulation.",
        ],
      },
      {
        id: "8-hl-paper3-data-analysis-m5-q12",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Distinguish",
        guideRef: "qualitative-coding-trustworthiness",
        question:
          "A researcher reviewing her study on adolescent social-media filters realizes that a closed 10-item interview checklist prevented teens from sharing cultural humour around filters, whereas open diaries would have captured it. Which type of reflexivity is she practising?",
        options: [
          "Personal reflexivity, auditing how her own age and cultural background altered participant rapport.",
          "Epistemological reflexivity, examining how the chosen method itself shaped and constrained the data.",
          "Quantification reflexivity, converting diary themes into parametric population percentages.",
          "Deductive reflexivity, forcing participant quotes into pre-existing Self-Determination Theory labels.",
        ],
        answerIndex: 1,
        explanation:
          "**Epistemological reflexivity** interrogates how the *research design and data-collection method itself* (e.g., rigid closed questions vs open diaries or focus groups) constructed and limited the knowledge produced. A common trap is confusing it with **personal reflexivity**, which focuses on the researcher's own identity, status, or beliefs rather than the method's structure.",
        hints: [
          "Is the researcher critiquing *who she is* (personal identity) or *how the data-collection tool itself* shaped answers?",
          "Match method-driven reflection to **epistemological reflexivity**.",
        ],
      },
      {
        id: "8-hl-paper3-data-analysis-m5-q13",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Identify",
        guideRef: "qualitative-coding-trustworthiness",
        question:
          "An older European researcher interviews bilingual teenage gamers in Kuala Lumpur and writes a reflexive journal entry reflecting on how her age, accent, and unfamiliarity with local slang prompted unusually formal replies. What does this primarily enhance?",
        options: [
          "Confirmability via personal reflexivity, making transparent how researcher positionality shaped responses.",
          "Statistical power via purposive sampling, reducing Type II error across bilingual participants.",
          "Dependability via deductive coding, aligning teenage slang with Western theoretical constructs.",
          "Transferability via quantification, establishing exact percentages of formal adolescent gamers.",
        ],
        answerIndex: 0,
        explanation:
          "Documenting how one's own age, cultural outsider status, and language shaped rapport and participant responses in a **reflexive journal** exemplifies **personal reflexivity**, directly strengthening **confirmability** (transparently accounting for researcher influence). A common trap is assuming reflexivity 'eliminates all bias' or enhances statistical power rather than strengthening confirmability.",
        hints: [
          "Notice that the researcher is examining her own identity, age, and cultural outsider status.",
          "Match reflexive journaling and personal reflexivity to Lincoln & Guba's **confirmability** pillar.",
        ],
      },
      {
        id: "8-hl-paper3-data-analysis-m5-q14",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Identify",
        guideRef: "qualitative-coding-trustworthiness",
        question:
          "Two analysts independently code a subset of `20` interviews on online peer tutoring, audit their inter-coder consistency, and keep a time-stamped **audit trail** of every coding decision. Which pillar is primarily strengthened?",
        options: [
          "Transferability, by describing the demographic background of all 20 tutoring sites.",
          "Statistical significance, by lowering the p-value below the Bonferroni threshold.",
          "Dependability, by demonstrating that analytical procedures are consistent and externally traceable.",
          "Ecological validity, by conducting interviews secretly inside unmonitored study halls.",
        ],
        answerIndex: 2,
        explanation:
          "Under Lincoln & Guba's pillars, **inter-coder consistency checks** and **audit trails** verify that analytical decisions are consistent, transparent, and traceable — primarily strengthening **dependability** (the qualitative counterpart to reliability). A common trap is assigning coding consistency and audit trails to transferability instead of dependability.",
        hints: [
          "Which trustworthiness pillar parallels quantitative **reliability** (procedural consistency and traceability)?",
          "Recall which verification techniques Lincoln & Guba pair with **dependability**.",
        ],
      },
      {
        id: "8-hl-paper3-data-analysis-m5-q15",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Evaluate",
        guideRef: "qualitative-coding-trustworthiness",
        question:
          "In a Paper 3 qualitative source on student motivation in Seoul and Oslo, the researcher coded transcripts strictly using Western Self-Determination Theory labels and discarded quotes about family duty as 'irrelevant'. Which two Core Concepts are most compromised?",
        options: [
          "Causality (lacking random allocation) and Change (measuring motivation only once).",
          "Bias (confirmation bias in rigid deductive coding) and Perspective (erasing emic cultural motives).",
          "Responsibility (failing to debrief adult teachers) and Measurement (truncated bar-chart axes).",
          "Change (longitudinal attrition) and Measurement (failing to apply Bonferroni adjustments).",
        ],
        answerIndex: 1,
        explanation:
          "Forcing transcripts strictly into pre-existing Western SDT categories while discarding dissonant quotes about family duty reflects **confirmation Bias** (a classic hazard of rigid deductive coding) and violates **Perspective** by suppressing **emic** cultural motives under an imposed **etic** lens. A common trap is applying quantitative critiques ('no randomization', 'no Bonferroni') to a qualitative coding flaw.",
        hints: [
          "Identify what goes wrong when rigid **deductive coding** throws away unexpected cultural statements.",
          "Link discarding non-Western family-duty themes to **Bias** and emic/etic **Perspective**.",
        ],
      },
      {
        id: "8-hl-paper3-data-analysis-m5-q16",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Evaluate",
        guideRef: "qualitative-coding-trustworthiness",
        question:
          "In a qualitative Paper 3 source, researchers stop recruiting interviewees after `N = 14` teenagers because Interviews `12–14` repeat earlier perspectives without generating any new themes. How should an HL analyst evaluate this stopping rule?",
        options: [
          "Negatively, because any study with fewer than 30 participants commits severe Type II error.",
          "Negatively, because stopping at N = 14 proves the researchers engaged in qualitative p-hacking.",
          "Positively, because 14 participants guarantee 95% statistical generalizability across all schools.",
          "Positively, because reaching thematic saturation aligns with qualitative goals of information richness.",
        ],
        answerIndex: 3,
        explanation:
          "Qualitative sampling aims for **information richness and thematic saturation** — stopping recruitment once additional interviews yield no fresh thematic insights is sound qualitative methodology, not a statistical flaw. A frequent exam trap is either penalising `N = 14` for 'low statistical power' or wrongly claiming saturation provides `95%` statistical generalizability.",
        hints: [
          "What is the technical term for the point at which further interviews stop yielding new qualitative themes?",
          "Evaluate whether stopping at saturation is a methodological strength or weakness in qualitative research.",
        ],
      },
      {
        id: "8-hl-paper3-data-analysis-m5-q17",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Evaluate",
        guideRef: "qualitative-coding-trustworthiness",
        question:
          "In a purposive qualitative source, `7` of `9` interviewed Year 12 students describe feeling stressed by public AI study streaks. Which commentary sentence avoids **quantification bias** while citing the source accurately?",
        options: [
          "Because 7 of 9 students reported streak stress, 77.8% of all IB teenagers experience AI burnout.",
          "The 77.8% majority proves public study streaks causally harm adolescent motivation worldwide.",
          "Most interviewees in this purposive sample (7 of 9) reported streak pressure, revealing a theme worth exploring further.",
          "Because 9 interviewees cannot form a valid percentage, the qualitative evidence should be ignored completely.",
        ],
        answerIndex: 2,
        explanation:
          "Accurately noting that `7 of 9` interviewees in a purposive sample voiced streak pressure treats the finding as a rich thematic pattern without extrapolating it into a global population percentage (`77.8%` of all teenagers = **quantification bias**). Avoiding both quantification bias and wholesale dismissal of small qualitative samples is essential for top-band Paper 3 evaluation.",
        hints: [
          "Eliminate any option that turns `7/9` into a sweeping global population percentage or dismisses the source altogether.",
          "Look for measured qualitative phrasing anchored strictly to the purposive sample.",
        ],
      },
      {
        id: "8-hl-paper3-data-analysis-m5-q18",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Evaluate",
        guideRef: "qualitative-coding-trustworthiness",
        question:
          "Although **member checking** strengthens credibility, why might adolescent interviewees in a school Technology study hesitate to correct a teacher-researcher's draft themes during respondent validation?",
        options: [
          "Power asymmetry and social desirability may lead students to defer politely to adult interpretations.",
          "Member checking replaces verbatim quotes with quantitative means, removing student voices.",
          "Member checking violates confidentiality by publishing participants' real names beside themes.",
          "Adolescents lack the cognitive capacity to read plain-language summaries of their own interviews.",
        ],
        answerIndex: 0,
        explanation:
          "Even gold-standard techniques like **member checking** carry nuanced limits: when an authority figure (teacher-researcher) asks students to confirm draft themes, **power asymmetry** and **social desirability** can encourage polite agreement rather than candid correction — an insight linking credibility directly to **personal reflexivity**. A common trap is treating member checking as a flawless guarantee of truth.",
        hints: [
          "Think about what happens socially when a teenager is asked by a teacher: 'Did I interpret your interview accurately?'",
          "Connect member checking back to **personal reflexivity** and authority dynamics.",
        ],
      },
      {
        id: "8-hl-paper3-data-analysis-m5-q19",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Identify",
        guideRef: "qualitative-coding-trustworthiness",
        question:
          "A qualitative study of remote-work motivation conducts identical semi-structured interviews across three stakeholder groups — junior developers, team managers, and HR mentors — to cross-check perspectives. Which form of triangulation is this?",
        options: [
          "Methodological triangulation, because both experiments and surveys were combined.",
          "Researcher triangulation, because three separate statistical analysts recalculated Cohen's d.",
          "Theoretical triangulation, because only Self-Determination Theory guided every interview.",
          "Data triangulation, because accounts were gathered across multiple participant sources to strengthen credibility.",
        ],
        answerIndex: 3,
        explanation:
          "Collecting accounts from **multiple participant sources** (junior staff, managers, HR) using the same method exemplifies **data triangulation**, enhancing **credibility** by cross-checking whether themes converge or diverge across organizational roles. A common trap is calling multi-group interviews 'methodological triangulation', which requires combining *different methods* (such as usage logs + interviews).",
        hints: [
          "Notice that the *method* stayed the same (semi-structured interviews), while the *sources of participants* varied.",
          "Distinguish **data triangulation** (multiple data/participant sources) from **methodological** and **researcher** triangulation.",
        ],
      },
      {
        id: "8-hl-paper3-data-analysis-m5-q20",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Evaluate",
        guideRef: "qualitative-coding-trustworthiness",
        question:
          "A qualitative Paper 3 source states only: *“Twelve high-school students were interviewed online about AI tutoring; three themes emerged.”* Which trustworthiness criterion is most weakened by this sparse reporting, and why?",
        options: [
          "Confirmability, because online interviews automatically generate Type I false positives.",
          "Transferability, because omitting thick description prevents readers from judging fit to other cultural or school contexts.",
          "Statistical power, because twelve students cannot yield an accurate Spearman rank correlation.",
          "Dependability, because qualitative studies must report at least five separate themes to remain reliable.",
        ],
        answerIndex: 1,
        explanation:
          "Without **thick description** — rich details of school culture, socioeconomic setting, participant characteristics, and verbatim excerpts — external readers have no basis to judge whether the themes fit another context, sharply undermining **transferability**. A common trap is critiquing sparse qualitative reporting via quantitative metrics like statistical power instead of thick description.",
        hints: [
          "What detailed contextual information is missing from that single-sentence description?",
          "Recall which Lincoln & Guba pillar relies specifically on **thick description**.",
        ],
      },
    ],
  },

  // =========================================================================
  // PAPER M6: Unseen Source Packets, Cross-Cultural Validity & Paper 3 Strategy [HL]
  // answerIndex target: [0, 2, 3, 1, 2, 0, 3, 1, 0, 3, 1, 2, 1, 3, 0, 2, 3, 1, 0, 2]
  // =========================================================================
  {
    id: "8-hl-paper3-data-analysis-m6",
    title: "MCQ Paper 6 — Unseen Source Packets, Cross-Cultural Validity & Paper 3 Strategy [HL]",
    level: "HL",
    questions: [
      {
        id: "8-hl-paper3-data-analysis-m6-q01",
        kind: "mcq",
        level: "HL",
        difficulty: "warmup",
        commandTerm: "Identify",
        guideRef: "paper3-exam-strategy",
        question:
          "Under the NEW FA2027 IB Diploma Psychology syllabus, each unseen HL Paper 3 source packet is drawn from one of which three HL Extension domains?",
        options: [
          "Culture, Motivation, and Technology.",
          "Abnormal Psychology, Developmental Trauma, and Forensic Profiling.",
          "Neuroanatomy, Psychopharmacology, and Genetic Epigenetics.",
          "Health Promotion, Interpersonal Attraction, and Classroom Conditioning.",
        ],
        answerIndex: 0,
        explanation:
          "Every FA2027 HL Paper 3 unseen mixed-method source packet is anchored in one of the three HL Extensions — **Culture, Motivation, or Technology** — evaluated through the 6 Core Concepts. A common trap is confusing FA2027 HL Paper 3 with legacy optional essays (such as Abnormal Psychology) or the SL Contexts.",
        hints: [
          "Recall the three HL Extension pillars covered in Topic 7 and examined in unseen HL Paper 3 source packets.",
        ],
      },
      {
        id: "8-hl-paper3-data-analysis-m6-q02",
        kind: "mcq",
        level: "HL",
        difficulty: "warmup",
        commandTerm: "Distinguish",
        guideRef: "paper3-exam-strategy",
        question:
          "Across the 4-question HL Paper 3 progression, how does the core assessment focus of **Question 1** differ from **Question 4**?",
        options: [
          "Question 1 proposes a longitudinal experiment, whereas Question 4 calculates descriptive statistics.",
          "Question 1 audits ethical consent with minors, whereas Question 4 summarises qualitative transcripts.",
          "Question 1 explains one issue limiting interpretation of a source's data, whereas Question 4 evaluates a claim by synthesising at least three sources.",
          "Question 1 evaluates cross-cultural perspective, whereas Question 4 lists memorised textbook studies.",
        ],
        answerIndex: 2,
        explanation:
          "Paper 3 progresses logically from **Q1** (explaining one issue that limits interpretation of a source's data, 3 marks) through **Q2** (analysing one source's findings and stating a conclusion, 6 marks) and **Q3** (a research consideration such as credibility, bias or transferability, 6 marks) to **Q4** (synthesising at least three sources to evaluate a stated claim, 15 marks). A common trap is treating Q4 as a study-design task instead of a cross-source evaluation of the claim.",
        hints: [
          "Trace the four-step arc of HL Paper 3 from interpreting one source's data first to synthesising several sources last.",
        ],
      },
      {
        id: "8-hl-paper3-data-analysis-m6-q03",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Analyse",
        guideRef: "paper3-exam-strategy",
        question:
          "In a Paper 3 packet on algorithmic study playlists, **Source A** finds zero significant comprehension gap (`p = 0.62, d = 0.08`) between algorithmic and self-chosen playlists, while **Source B** interviewees (`P1, P4, P6`) consistently report tuning out all background sound during timed tasks. What does triangulating A and B show?",
        options: [
          "Mixed-method contradiction proving Source A's quantitative scoring rubric was fabricated.",
          "Quantification bias because three interviewees cannot be discussed alongside Source A.",
          "Type I false-positive inflation caused by comparing two playlist conditions simultaneously.",
          "Mixed-method convergence: qualitative voices explain the null quantitative effect by showing audio went unnoticed.",
        ],
        answerIndex: 3,
        explanation:
          "Triangulation does not only catch contradictions — here Sources A and B **converge**: `P1, P4, and P6` explain *why* Source A yielded `p = 0.62, d = 0.08` (participants tuned out the playlist entirely, weakening the manipulation). A common trap is assuming mixed-method triangulation is only relevant when quantitative and qualitative sources disagree.",
        hints: [
          "Ask whether Source B contradicts Source A (`d = 0.08, p = 0.62`) or explains *why* the difference was near zero.",
          "Connect consistent findings across different methods to **mixed-method convergence**.",
        ],
      },
      {
        id: "8-hl-paper3-data-analysis-m6-q04",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Evaluate",
        guideRef: "paper3-exam-strategy",
        question:
          "A Motivation & Technology study operationalizes 'deep cognitive engagement' exclusively as the total number of daily mouse clicks inside an e-learning portal. Which Core Concept critique is sharpest?",
        options: [
          "Responsibility, because recording mouse clicks requires medical ethics clearance.",
          "Measurement (weak construct validity), because click counts conflate aimless navigation with deep learning.",
          "Perspective, because mouse clicking occurs only inside individualist Western classrooms.",
          "Change, because counting daily clicks automatically produces a 12-week longitudinal ceiling effect.",
        ],
        answerIndex: 1,
        explanation:
          "High click counts can reflect anxious tab-switching, rapid guessing, or interface confusion rather than genuine comprehension — a textbook **Measurement (construct validity)** flaw caused by shallow operationalization. A common trap is confusing weak construct validity with reliability: click counters are highly *reliable* (consistent), yet still measure the wrong psychological construct!",
        hints: [
          "Does clicking rapidly inside a portal actually measure 'deep cognitive engagement'?",
          "Match flawed operationalization to **Measurement** and construct validity.",
        ],
      },
      {
        id: "8-hl-paper3-data-analysis-m6-q05",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Justify",
        guideRef: "paper3-exam-strategy",
        question:
          "Before deploying an English intrinsic-motivation questionnaire in Nairobi and Osaka, a follow-up proposal specifies **independent back-translation** and **local pilot cognitive interviews**. What methodological flaw does this step directly prevent?",
        options: [
          "Type I error inflation caused by running a single independent-samples t-test.",
          "Longitudinal attrition caused by testing students over more than two academic terms.",
          "Semantic drift and imposed-etic distortion, helping verify cross-cultural construct equivalence.",
          "Visual presentation bias caused by plotting bar charts without ±1 SD error bars.",
        ],
        answerIndex: 2,
        explanation:
          "**Back-translation** (translating into the local language, then having an independent translator translate back to English to catch meaning shifts) paired with **local cognitive piloting** guards against **semantic drift** and **imposed-etic distortion**, strengthening cross-cultural **Measurement** invariance and **Perspective**. A common trap is assuming a single literal translation guarantees equal construct meaning across cultures.",
        hints: [
          "Consider what can go wrong when English psychological phrases are translated literally into Swahili or Japanese.",
          "Connect back-translation and piloting to cross-cultural **Measurement** equivalence and avoiding imposed-etic flaws.",
        ],
      },
      {
        id: "8-hl-paper3-data-analysis-m6-q06",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Analyse",
        guideRef: "paper3-exam-strategy",
        question:
          "In a 6-week Paper 3 packet, offering cash vouchers for voluntary reading boosts Week 1–2 reading time (`d = 0.85`), yet after vouchers end in Week 5, reading drops significantly *below* pre-study baseline (`d = −0.46, p = 0.01`). Which explanation best links **Motivation** and **Change**?",
        options: [
          "Extrinsic vouchers triggered an overjustification (crowding-out) effect, eroding intrinsic drive once rewards stopped.",
          "The Week 5 decline proves a Type I false positive because Cohen's d cannot turn negative over time.",
          "Baseline reading scores must have suffered from a floor effect that reversed during Week 2.",
          "Students reached qualitative thematic saturation by Week 5 and therefore stopped reading voluntarily.",
        ],
        answerIndex: 0,
        explanation:
          "Under Self-Determination Theory and **overjustification**, tangible extrinsic rewards initially spike compliance (`d = 0.85`), but undermine perceived autonomy so intrinsic enjoyment falls *below* baseline once incentives are withdrawn (`d = −0.46`) — a crucial longitudinal **Change** pattern invisible in short 1-week trials. A common trap is reading the Week 2 spike alone as durable motivational improvement.",
        hints: [
          "Recall what happens to intrinsic motivation in SDT after external rewards are introduced and then removed.",
          "Notice that Week 5 scores fell *below* the original pre-study baseline (`d = −0.46`).",
        ],
      },
      {
        id: "8-hl-paper3-data-analysis-m6-q07",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Evaluate",
        guideRef: "paper3-exam-strategy",
        question:
          "A digital-wellbeing report recruits `N = 650` respondents exclusively through an anti-smartphone advocacy podcast and finds `78%` report severe screen burnout. Which **Bias** most severely threatens this finding?",
        options: [
          "Experimenter expectancy bias from double-blind automated online questionnaires.",
          "Differential attrition bias caused by longitudinal drop-out across repeated test waves.",
          "Imposed-etic translation bias caused by sampling across rural and urban countries.",
          "Self-selection (volunteer) bias attracting listeners already dissatisfied with smartphone habits.",
        ],
        answerIndex: 3,
        explanation:
          "Recruiting from an anti-smartphone podcast systematically over-samples listeners who already hold negative screen experiences (**self-selection / volunteer Bias**), inflating the `78%` burnout figure regardless of how large `N = 650` appears. A common trap is mislabelling biased recruitment as attrition (which occurs *after* enrolment across repeated waves).",
        hints: [
          "Think about *who* listens to an anti-smartphone advocacy podcast and chooses to click a survey link.",
          "Name the sampling bias arising when strongly motivated individuals opt into a study.",
        ],
      },
      {
        id: "8-hl-paper3-data-analysis-m6-q08",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Examine",
        guideRef: "paper3-exam-strategy",
        question:
          "In a Technology source packet, researchers strip student names from school Wi-Fi location logs and late-night app timestamps before posting the raw spreadsheet publicly online. Why does ethical **Responsibility** remain compromised?",
        options: [
          "Because removing student names makes calculating arithmetic means and standard deviations impossible.",
          "Because unique digital trace patterns and timestamps can still re-identify individual minors.",
          "Because open-access datasets automatically violate qualitative member-checking protocols.",
          "Because Wi-Fi timestamps are nominal categories that breach statistical power assumptions.",
        ],
        answerIndex: 1,
        explanation:
          "Merely deleting names does **not** guarantee anonymity for rich **digital trace data**: combining unique Wi-Fi locations, class schedules, and nocturnal timestamps readily allows **re-identification** of specific minors, breaching confidentiality and **Responsibility**. A common trap is assuming name removal equals full ethical privacy protection in Technology studies.",
        hints: [
          "Even without a name column, could someone identify a specific teenager from unique daily Wi-Fi locations and exact login timestamps?",
          "Link digital trace-data re-identification directly to confidentiality under **Responsibility**.",
        ],
      },
      {
        id: "8-hl-paper3-data-analysis-m6-q09",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Examine",
        guideRef: "paper3-exam-strategy",
        question:
          "A follow-up study proposes testing a new AI study-habit app with `14`-year-old students during school lessons. Which consent procedure satisfies IB ethical **Responsibility** standards?",
        options: [
          "Institutional approval, written parental/guardian informed consent, plain-language student assent, and penalty-free withdrawal.",
          "Verbal approval from the headteacher alone so students behave naturally without knowing they are studied.",
          "An automatic opt-out notice emailed to parents while making app participation worth 10% of course grades.",
          "Debriefing students after three weeks of covert tracking without seeking prior parental permission.",
        ],
        answerIndex: 0,
        explanation:
          "Research with **minors (`14`-year-olds)** requires institutional ethics approval, **opt-in written parental/guardian consent**, age-appropriate **student assent**, and a **penalty-free right to withdraw** (never tied to school grades, which creates coercion!). A common trap is accepting opt-out notices or grade-linked participation as ethically sufficient for minors.",
        hints: [
          "Note the participants' age (`14` = minors) and school setting (potential coercion via grades).",
          "Recall the two-layer consent rule for minors (`parental consent` + `student assent`) plus right to withdraw.",
        ],
      },
      {
        id: "8-hl-paper3-data-analysis-m6-q10",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Evaluate",
        guideRef: "paper3-exam-strategy",
        question:
          "In a Paper 3 quasi-experiment, School A adopts an AI-feedback platform while neighbouring School B retains teacher marking, yielding `p = 0.004, d = 0.62` favouring School A. Why is **Causality** still unestablished?",
        options: [
          "Because d = 0.62 sits below the 0.80 threshold required to demonstrate experimental causality.",
          "Because independent t-tests cannot evaluate studies comparing two separate educational sites.",
          "Because quasi-experiments always produce Type II false negatives regardless of p-values.",
          "Because intact schools differ in baseline teacher quality, socioeconomic intake, and culture, confounding the AI variable.",
        ],
        answerIndex: 3,
        explanation:
          "Without **random allocation** across conditions within matched sites, intact-school comparisons are **quasi-experiments** where pre-existing differences (funding, teacher pedagogy, student SES, digital familiarity) are **confounded** with the AI platform, blocking firm **Causality** despite `p = 0.004, d = 0.62`. A common trap is assuming a medium-to-large `d` and `p < 0.01` prove causal impact in a non-randomized design.",
        hints: [
          "Were students randomly assigned to AI vs teacher marking, or were two pre-existing schools compared?",
          "Identify what pre-existing school-level confounders could explain the `d = 0.62` gap.",
        ],
      },
      {
        id: "8-hl-paper3-data-analysis-m6-q11",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Apply",
        guideRef: "paper3-exam-strategy",
        question:
          "Evaluating a source packet on late-night short-video scrolling and school motivation, a candidate integrates circadian melatonin disruption, attentional-switching load, and peer group-chat norms. Which Core Concept is being demonstrated?",
        options: [
          "Measurement, by calculating separate Cohen's d scores for sleep, memory, and peers.",
          "Perspective, by synthesising Biological, Cognitive, and Sociocultural explanations of the same behaviour.",
          "Dependability, by maintaining a multi-coder qualitative audit trail across three theories.",
          "Causality, by proving that biological sleep loss outweighs sociocultural peer pressure.",
        ],
        answerIndex: 1,
        explanation:
          "Bringing **Biological** (circadian/melatonin), **Cognitive** (attentional switching), and **Sociocultural** (peer norms) lenses together to explain one unseen Technology & Motivation scenario directly operationalizes the Core Concept of **Perspective**. A common trap is reducing Perspective solely to emic/etic culture while overlooking multi-level theoretical perspectives.",
        hints: [
          "Identify the three psychological approaches represented by melatonin disruption, attentional switching, and peer norms.",
          "Match multi-level theoretical synthesis to its exact FA2027 Core Concept.",
        ],
      },
      {
        id: "8-hl-paper3-data-analysis-m6-q12",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Evaluate",
        guideRef: "paper3-exam-strategy",
        question:
          "An 8-week gamified language-app study begins with `N = 100` learners; `42` low-scoring students drop out before Week 8, and the authors report an `+18%` mean jump among the `58` completers (`p = 0.009`). Which validity threat undermines this **Change** claim?",
        options: [
          "Floor effect, because all 58 completers scored near zero during baseline testing.",
          "Imposed-etic bias, because language learners came from multiple cultural backgrounds.",
          "Differential attrition bias: losing struggling learners artificially inflates the Week 8 completer mean.",
          "Quantification bias, because reporting an 18% gain requires qualitative thematic saturation.",
        ],
        answerIndex: 2,
        explanation:
          "When `42` **low-scoring** participants drop out disproportionately (**differential attrition**), the remaining `58` completers are already higher achievers, artificially lifting the Week 8 average even if individual learners barely improved — creating an illusion of positive **Change** (addressed via **intention-to-treat** analysis). A common trap is treating longitudinal drop-out as harmless as long as `58` completers remain.",
        hints: [
          "Notice *which* learners dropped out (`42 low-scoring students`) before Week 8 averages were computed.",
          "Ask how removing the bottom 42% of scores changes the group mean even with zero true learning.",
        ],
      },
      {
        id: "8-hl-paper3-data-analysis-m6-q13",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Analyse",
        guideRef: "quantitative-descriptive-visual",
        question:
          "Source A tests `3` study-app arms against control at Bonferroni-adjusted `α = 0.017` (Arms 1 and 3: `n = 50` per group; Arm 2, a district-wide rollout: `n = 600` per group): **Arm 1** `p = 0.0002, d = 0.78, M = 74.2, Med = 74.0, SD = 6.1`; **Arm 2** `p = 0.015, d = 0.14, M = 70.1, Med = 69.8, SD = 15.0`; **Arm 3** `p = 0.027, d = 0.45, M = 79.0, Med = 65.0, SD = 21.4`. Which synthesis is sharpest?",
        options: [
          "Arm 3 is the most effective intervention because its mean of 79.0 exceeds Arms 1 and 2.",
          "Arm 1 combines adjusted significance with a clean near-large effect, while Arm 2 is trivial and Arm 3 is skewed and non-significant.",
          "All three arms remain statistically significant because every p-value sits below the standard 0.05 cutoff.",
          "Arm 2 outperforms Arm 1 because its larger standard deviation indicates greater student improvement.",
        ],
        answerIndex: 1,
        explanation:
          "**Arm 1** passes Bonferroni (`0.0002 < 0.017`), shows symmetric consistency (`74.2 ≈ 74.0, SD = 6.1`), and achieves a near-large practical effect (`d = 0.78`). **Arm 2** passes `0.017` (`0.015`) only because of its very large sample (`n = 600` per group), yet is practically negligible (`d = 0.14 < 0.20`). **Arm 3** has an outlier-inflated mean (`79.0` vs median `65.0`, huge `SD = 21.4`) and **fails Bonferroni** (`0.027 > 0.017`). A common trap is picking Arm 3 for its highest mean (`79.0`) or forgetting the `0.017` cutoff.",
        hints: [
          "Check each arm against THREE filters: Bonferroni `α = 0.017`, Cohen's `d` (`< 0.20` negligible), and skew (`Mean` vs `Median`).",
          "Look closely at Arm 3's `Mean = 79.0` vs `Median = 65.0` and `p = 0.027` vs `0.017`.",
        ],
      },
      {
        id: "8-hl-paper3-data-analysis-m6-q14",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Design",
        guideRef: "paper3-exam-strategy",
        question:
          "In a follow-up design task, a candidate proposes running a randomized controlled trial of AI writing scaffolds first, followed by purposive interviews with both high-gain and low-gain outliers to unpack wide score dispersion. What is this design called, and why is it strong?",
        options: [
          "A covert naturalistic observation, eliminating demand characteristics across classrooms.",
          "A cross-sectional correlational survey, maximizing r² without manipulating variables.",
          "A deductive meta-analysis, pooling published p-values without collecting new data.",
          "An explanatory sequential mixed-method design, using targeted qualitative voices to interpret quantitative spread.",
        ],
        answerIndex: 3,
        explanation:
          "Running Phase 1 quantitative testing first and then using Phase 2 purposive qualitative interviews to explain *why* quantitative outcomes or large SDs occurred is an **explanatory sequential mixed-method design** — a gold-standard follow-up strategy that pairs causal rigour with emic meaning. A common trap is confusing mixed-method sequential designs with pure observation or meta-analysis.",
        hints: [
          "Notice the two-phase sequence: Quantitative RCT first, then Qualitative interviews to *explain* the numerical results.",
          "Match this exact two-phase architecture to its standard mixed-methods name.",
        ],
      },
      {
        id: "8-hl-paper3-data-analysis-m6-q15",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Evaluate",
        guideRef: "qualitative-coding-trustworthiness",
        question:
          "In a cross-cultural qualitative follow-up, hiring a local cultural-insider interviewer strengthens rapport and emic nuance, yet methodological rigour still requires a **reflexive journal**. Why?",
        options: [
          "Cultural insiders can hold taken-for-granted assumptions that subtly steer probes or theme selection, risking confirmability.",
          "Cultural insiders are mathematically prohibited from conducting inductive coding without Bonferroni controls.",
          "Reflexive journals replace informed consent whenever researchers belong to the same community as interviewees.",
          "Cultural insiders automatically suffer from quantification bias unless they recruit at least 100 participants.",
        ],
        answerIndex: 0,
        explanation:
          "Both cultural **outsiders** and cultural **insiders** bring positionality into interviews: insiders gain warm rapport and linguistic nuance, yet shared assumptions can lead them to overlook implicit norms or subtly nudge responses — so documenting positionality in a **reflexive journal** remains essential for **confirmability**. A common trap is assuming hiring a cultural insider eliminates personal reflexivity concerns completely.",
        hints: [
          "Ask whether sharing a participant's cultural background removes *all* personal assumptions or introduces subtle insider blind spots.",
          "Connect reflexive journaling directly to Lincoln & Guba's **confirmability** criterion.",
        ],
      },
      {
        id: "8-hl-paper3-data-analysis-m6-q16",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Justify",
        guideRef: "paper3-exam-strategy",
        question:
          "In a Paper 3 experiment testing an AI essay coach, the app's lead developer personally grades all student essays while knowing which scripts used her product, reporting `d = 0.92`. Which safeguard best resolves this **Bias**?",
        options: [
          "Replacing essay grading with an unpiloted Likert self-report asking students if they felt smarter.",
          "Doubling the sample size while allowing the same developer to continue scoring all scripts.",
          "Blind marking of anonymized scripts by independent raters checked for inter-rater reliability.",
          "Applying a Bonferroni correction to the developer's subjective essay marks.",
        ],
        answerIndex: 2,
        explanation:
          "Having the product's developer score unblinded essays creates severe **experimenter expectancy bias** and conflict of interest, inflating `d = 0.92`. **Blind marking** of anonymized scripts by **independent raters** using a standardized rubric with **inter-rater reliability checks** neutralises scoring bias. A common trap is thinking statistical corrections (Bonferroni) or larger `N` can remove biased human grading.",
        hints: [
          "Identify why the developer's knowledge of group assignment threatens objective essay scoring.",
          "Choose the procedural safeguard that blinds independent scorers to condition membership.",
        ],
      },
      {
        id: "8-hl-paper3-data-analysis-m6-q17",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Evaluate",
        guideRef: "inferential-pvalues-effect-size",
        question:
          "A Technology survey polls `N = 4,000` paid subscribers of a coding-enthusiast forum (`p < 0.001`) and claims its massive sample guarantees unbiased national conclusions about secondary students' AI attitudes. Which distinction exposes this error?",
        options: [
          "Large samples reduce Cohen's d to zero whenever p falls below 0.001.",
          "Forum surveys always violate dependability unless paired with member checking.",
          "Statistical significance requires a stratified sample of fewer than 500 participants.",
          "Huge N boosts statistical power to detect small patterns, but cannot cure systematic sampling bias.",
        ],
        answerIndex: 3,
        explanation:
          "A huge sample (`N = 4,000`) shrinks standard error and boosts **statistical power (`1 − β`)**, yet power only increases precision around the *sampled group* — it never repairs **sampling Bias** from polling coding enthusiasts instead of representative secondary students! A frequent Paper 3 trap is equating large `N` with unbiased generalizability.",
        hints: [
          "Separate **statistical power** (precision determined by `N`) from **representativeness** (who is inside the sampling frame).",
          "Ask whether polling `40,000` coding enthusiasts would fix the bias any better than `4,000`.",
        ],
      },
      {
        id: "8-hl-paper3-data-analysis-m6-q18",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Apply",
        guideRef: "paper3-exam-strategy",
        question:
          "Suppose a follow-up randomized controlled trial demonstrates that an autonomy-supportive digital study guide substantially improves exam readiness (`d = 0.74, p < 0.001`) relative to a plain control guide. Which **Responsibility** step should follow trial completion?",
        options: [
          "Keep control participants unaware of their group assignment permanently to preserve ecological validity.",
          "Debrief all participants transparently and offer control-group students post-trial access to the effective guide.",
          "Publish individual student names alongside improvement scores so schools can audit dependability.",
          "Withhold results from students until a second longitudinal study confirms r² exceeds 50%.",
        ],
        answerIndex: 1,
        explanation:
          "When an educational trial discovers a clearly beneficial learning tool (`d = 0.74`), ethical **Responsibility** calls for transparent **debriefing** and **post-trial waitlist equity** — giving control-group students access to the beneficial study guide so they are not academically disadvantaged by random allocation. A common trap is forgetting post-trial fairness toward control participants in follow-up ethics.",
        hints: [
          "Think about fairness toward the students randomly placed in the less effective control condition once the study ends.",
          "Combine transparent **debriefing** with equitable post-trial access.",
        ],
      },
      {
        id: "8-hl-paper3-data-analysis-m6-q19",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Evaluate",
        guideRef: "quantitative-descriptive-visual",
        diagram: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 190" role="img" aria-label="Line chart labelled Days 1 to 4 Motivation Index on a truncated vertical axis from 68 to 78 rising from 71 to 76 then 75, omitting pre-launch baseline of 74">
  <rect x="0" y="0" width="360" height="190" rx="10" fill="#ffffff"/>
  <text x="180" y="20" font-size="10.5" font-weight="800" text-anchor="middle" fill="#1c1630">Gamified App Motivation (Days 1–4; Pre-Launch Baseline = 74)</text>
  <line x1="56" y1="34" x2="56" y2="148" stroke="#1c1630" stroke-width="1.5"/>
  <line x1="56" y1="148" x2="322" y2="148" stroke="#1c1630" stroke-width="1.5"/>
  <text x="49" y="40" font-size="9" text-anchor="end" fill="#5b5375">78</text>
  <text x="49" y="94" font-size="9" text-anchor="end" fill="#5b5375">73</text>
  <text x="49" y="150" font-size="9" text-anchor="end" fill="#5b5375">68</text>
  <polyline points="88,114 158,80 228,57 298,68" fill="none" stroke="#ea580c" stroke-width="2.5"/>
  <circle cx="88" cy="114" r="4" fill="#ea580c"/>
  <circle cx="158" cy="80" r="4" fill="#ea580c"/>
  <circle cx="228" cy="57" r="4" fill="#ea580c"/>
  <circle cx="298" cy="68" r="4" fill="#ea580c"/>
  <text x="88" y="130" font-size="9" font-weight="700" text-anchor="middle" fill="#9a3412">71</text>
  <text x="158" y="72" font-size="9" font-weight="700" text-anchor="middle" fill="#9a3412">74</text>
  <text x="228" y="49" font-size="9" font-weight="700" text-anchor="middle" fill="#9a3412">76</text>
  <text x="298" y="60" font-size="9" font-weight="700" text-anchor="middle" fill="#9a3412">75</text>
  <text x="88" y="165" font-size="9" font-weight="700" text-anchor="middle" fill="#1c1630">Day 1</text>
  <text x="158" y="165" font-size="9" font-weight="700" text-anchor="middle" fill="#1c1630">Day 2</text>
  <text x="228" y="165" font-size="9" font-weight="700" text-anchor="middle" fill="#1c1630">Day 3</text>
  <text x="298" y="165" font-size="9" font-weight="700" text-anchor="middle" fill="#1c1630">Day 4</text>
  <text x="180" y="182" font-size="8.5" text-anchor="middle" fill="#5b5375">Scale 0–100 · Error bars omitted · No Day 30 follow-up</text>
</svg>`,
        question:
          "Inspect the Source A line graph above from a gamified revision-app trial (`0–100` scale, pre-launch baseline `M = 74`). Which critique captures both the **Measurement** and **Change** distortions?",
        options: [
          "The truncated y-axis and missing baseline exaggerate minor noise, while a 4-day window captures only novelty.",
          "The steady upward slope from 71 to 76 proves sustained intrinsic Change across an entire school semester.",
          "Including Day 1 creates a severe floor effect that hides massive statistical power across Day 4 learners.",
          "Starting the y-axis at 68 reduces Type I error by zooming in on the most reliable daily motivation mean.",
        ],
        answerIndex: 0,
        explanation:
          "Starting the y-axis at `68` (instead of `0`), omitting error bars, and dropping the pre-launch baseline (`74`) makes a minor `1`-point net shift (`74 → 75` on a `100`-point scale) look like a dramatic climb (**Measurement/Bias**); furthermore, tracking only **4 days** with no Day 30 follow-up measures short-term **novelty** rather than durable **Change**. A common trap is trusting steep visual climbs without checking baseline and duration.",
        hints: [
          "Compare Day 4 (`75`) against the unplotted pre-launch baseline (`74`), and inspect the y-axis range (`68–78`).",
          "Ask whether a `4`-day trial without Day 30 follow-up can establish lasting motivational **Change**.",
        ],
      },
      {
        id: "8-hl-paper3-data-analysis-m6-q20",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Evaluate",
        guideRef: "paper3-exam-strategy",
        question:
          "Which quality most decisively elevates a follow-up study design (an extension task beyond the four Paper 3 questions) from a mid-band response to top-band examiner standard?",
        options: [
          "Proposing a bigger sample size without altering the original study's flawed variables or sampling frame.",
          "Reciting three memorised textbook studies from Core Foundations without modifying the unseen packet's design.",
          "Directly repairing specific source flaws via operationalized variables, cultural/ethical rigour, and an honest trade-off.",
          "Claiming the proposed follow-up eliminates every source of bias, confounding, and ethical tension completely.",
        ],
        answerIndex: 2,
        explanation:
          "Top-band follow-up designs **target the exact limitations diagnosed earlier** in the source packet, specifying matched sampling, operationalized variables/controls, rigour checks (stats or trustworthiness), ethical **Responsibility**, and **one realistic remaining trade-off** (showing Level 3 maturity). A common trap is claiming a new design is 'completely bias-free' or merely suggesting 'use a bigger sample'.",
        hints: [
          "Recall the follow-up design blueprint pillars — including the hallmark of Level 3 methodological maturity at the end.",
          "Eliminate any option promising a 'flawless' study or simply enlarging `N`.",
        ],
      },
    ],
  },
];

// ---------------------------------------------------------------------------
// Topic 8 (HL Only): HL Paper 3 — Research Data Analysis & Source Evaluation
// Additional Written Practice Papers: p3 (10 Written Qs) & p4 (10 Written Qs)
// Strictly aligned to NEW IB Diploma Psychology (First Assessment May 2027).
// ---------------------------------------------------------------------------
import type { Paper } from "../../types.ts";

export const morePapers: Paper[] = [
  // ===========================================================================
  // WRITTEN PAPER 3: Quantitative Data, Inferential Logic & Effect-Size Evaluation
  // ===========================================================================
  {
    id: "8-hl-paper3-data-analysis-p3",
    title: "Written Paper 3 — Quantitative Data, Inferential Logic & Effect-Size Evaluation [HL]",
    level: "HL",
    questions: [
      {
        id: "8-hl-paper3-data-analysis-p3-q01",
        kind: "written",
        level: "HL",
        difficulty: "warmup",
        commandTerm: "Explain",
        guideRef: "quantitative-descriptive-visual",
        strategy: "Diagnose negative skew (Mean < Median) and select outlier-resistant metrics",
        marks: 2,
        question:
          "A digital-citizenship motivation quiz (`0–25` scale, `N = 64`) reports `Mean = 19.2`, `Median = 23.0`, `SD = 5.8`, and `IQR = 2.0`. Explain what the gap between the mean and median reveals about the distribution, and justify which pair of summary statistics should be prioritised.",
        hints: [
          "Compare `19.2` against `23.0`: when the mean sits below the median, which direction is the distribution tail stretched?",
          "Select the central tendency and dispersion pair that resists extreme low anomalies.",
        ],
        modelAnswer:
          "Because the arithmetic average (`19.2`) lies notably below the central midpoint (`23.0`), the scores form a **negatively skewed** distribution with a long left tail pulled downward by unusually low outliers, alongside a likely **ceiling effect** near the top limit of `25`. Analysts should therefore prioritise the **median (`23.0`) and interquartile range (`2.0`)**, because both resist extreme low scores and accurately capture the tightly clustered middle 50% of participants.",
        markScheme: [
          {
            point: "Identifies negative (left) skew from Mean (19.2) < Median (23.0), attributing it to low outliers or a ceiling effect near 25.",
            keywords: ["negatively skewed", "negative skew", "left tail", "ceiling effect", "low outliers"],
          },
          {
            point: "Justifies prioritising the median and IQR because they resist extreme low anomalies and capture the middle 50% accurately.",
            keywords: ["resist", "middle 50", "interquartile", "outlier-resistant"],
          },
        ],
        commonError:
          "Reversing the skewness rule by calling Mean < Median 'positive skew', or recommending mean and standard deviation even when extreme low scores distort the average.",
      },
      {
        id: "8-hl-paper3-data-analysis-p3-q02",
        kind: "written",
        level: "HL",
        difficulty: "warmup",
        commandTerm: "Distinguish",
        guideRef: "quantitative-descriptive-visual",
        strategy: "Contrast raw participant spread (±1 SD) against precision of the mean (95% CI)",
        marks: 2,
        question:
          "A Paper 3 bar chart displays mean self-efficacy scores with vertical error bars for two cultural cohorts (`n = 80` each). Distinguish what **`±1 SD`** error bars communicate from what **`95% confidence interval (95% CI)`** error bars communicate.",
        hints: [
          "Identify which error-bar type describes individual score variability versus precision in estimating the population mean.",
          "Note how increasing sample size (`n = 80`) affects a `95% CI` compared with raw `SD`.",
        ],
        modelAnswer:
          "**`±1 SD` error bars** depict the **spread of raw individual participant scores** around each sample mean, indicating cohort consistency or within-group heterogeneity and remaining roughly stable even as sample size grows. By contrast, **`95% CI` error bars** represent the **precision of the sample mean** as an estimate of the true population mean, shrinking automatically as sample size increases (`n = 80`).",
        markScheme: [
          {
            point: "Defines ±1 SD error bars as depicting raw individual score dispersion / consistency around the sample mean.",
            keywords: ["individual", "raw", "dispersion", "consistency", "spread"],
          },
          {
            point: "Contrasts 95% CI error bars as reflecting precision/uncertainty of the estimated population mean (which narrows as sample size increases).",
            keywords: ["precision", "population mean", "estimate", "shrink", "narrow"],
          },
        ],
        commonError:
          "Treating ±1 SD and 95% CI error bars as interchangeable, or assuming overlapping ±1 SD bars automatically mean p > 0.05 without checking sample size.",
      },
      {
        id: "8-hl-paper3-data-analysis-p3-q03",
        kind: "written",
        level: "HL",
        difficulty: "core",
        commandTerm: "Analyse",
        guideRef: "quantitative-descriptive-visual",
        strategy: "Calculate Median, Range, and IQR accurately and critique extreme-value distortion",
        marks: 3,
        question:
          "Nine Year 12 students record how many times they voluntarily reopened an AI study-coach app across one week: `4, 6, 7, 8, 9, 10, 11, 13, 58`. Calculate the **median**, **range**, and **interquartile range (IQR)**, and explain why the range misleads an HL Paper 3 analyst.",
        hints: [
          "The `9` scores are already ordered: locate the 5th value for the median, then split the remaining scores into lower 4 and upper 4 to find `Q₁` and `Q₃`.",
          "Contrast the full range (`Max − Min`) against `IQR = Q₃ − Q₁` with respect to the extreme score `58`.",
        ],
        modelAnswer:
          "For the `9` ordered scores, the middle 5th value gives a **median of `9` openings**, and subtracting the lowest from the highest score gives a **range of `54`** (`58 − 4`). Splitting around the median leaves the lower four values (`4, 6, 7, 8`, giving `Q₁ = 6.5`) and upper four values (`10, 11, 13, 58`, giving `Q₃ = 12.0`), producing an **interquartile range of `5.5`** (`12.0 − 6.5`). The range severely misleads an analyst because it relies exclusively on the two most extreme observations: one anomalous power-user (`58`) inflates total spread almost tenfold, masking the tight consistency across eight typical learners (`4–13`).",
        markScheme: [
          {
            point: "Calculates exact median = 9 and range = 54 (58 − 4).",
            keywords: ["54", "9 openings", "median of 9", "median = 9", "5th value"],
          },
          {
            point: "Calculates exact quartiles (Q₁ = 6.5, Q₃ = 12.0) and IQR = 5.5.",
            keywords: ["5.5", "6.5", "12.0", "12 - 6.5"],
          },
          {
            point: "Explains range depends solely on the two extreme values so the single outlier (58) masks tight consistency among typical learners.",
            keywords: ["two most extreme", "extreme", "outlier", "anomalous", "inflates"],
          },
        ],
        commonError:
          "Including the median in both halves when computing quartiles, or stating that the range is 'too big' without explaining that it depends strictly on Max and Min.",
      },
      {
        id: "8-hl-paper3-data-analysis-p3-q04",
        kind: "written",
        level: "HL",
        difficulty: "core",
        commandTerm: "Evaluate",
        guideRef: "quantitative-descriptive-visual",
        strategy: "Audit scatterplot for bivariate outlier leverage + correlational Causality limits",
        marks: 3,
        diagram: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 190" role="img" aria-label="Scatterplot of daily flashcard streak versus creative essay score showing eleven points clustered flatly between streak 2 to 12 and essay 52 to 62 plus one extreme outlier at streak 45 and essay 94">
  <rect x="0" y="0" width="360" height="190" rx="10" fill="#ffffff"/>
  <text x="180" y="20" font-size="10.5" font-weight="800" text-anchor="middle" fill="#1c1630">App Streak Days vs Creative Essay Score (N = 12, r = +0.68, p = 0.015)</text>
  <line x1="48" y1="32" x2="48" y2="152" stroke="#1c1630" stroke-width="1.5"/>
  <line x1="48" y1="152" x2="332" y2="152" stroke="#1c1630" stroke-width="1.5"/>
  <text x="41" y="38" font-size="8.5" text-anchor="end" fill="#5b5375">100</text>
  <text x="41" y="95" font-size="8.5" text-anchor="end" fill="#5b5375">70</text>
  <text x="41" y="154" font-size="8.5" text-anchor="end" fill="#5b5375">40</text>
  <text x="190" y="175" font-size="9" font-weight="700" text-anchor="middle" fill="#5b5375">Daily Flashcard Streak (Days)</text>
  <text x="16" y="94" font-size="9" font-weight="700" text-anchor="middle" fill="#5b5375" transform="rotate(-90 16 94)">Essay Score</text>
  <circle cx="64" cy="124" r="3.8" fill="#7c3aed"/>
  <circle cx="72" cy="112" r="3.8" fill="#7c3aed"/>
  <circle cx="80" cy="128" r="3.8" fill="#7c3aed"/>
  <circle cx="88" cy="116" r="3.8" fill="#7c3aed"/>
  <circle cx="96" cy="122" r="3.8" fill="#7c3aed"/>
  <circle cx="104" cy="110" r="3.8" fill="#7c3aed"/>
  <circle cx="112" cy="126" r="3.8" fill="#7c3aed"/>
  <circle cx="120" cy="118" r="3.8" fill="#7c3aed"/>
  <circle cx="128" cy="114" r="3.8" fill="#7c3aed"/>
  <circle cx="136" cy="129" r="3.8" fill="#7c3aed"/>
  <circle cx="144" cy="115" r="3.8" fill="#7c3aed"/>
  <circle cx="314" cy="43" r="5" fill="#c2410c"/>
  <text x="306" y="39" font-size="8.5" font-weight="700" text-anchor="end" fill="#c2410c">Outlier (45 days, 94)</text>
</svg>`,
        question:
          "Inspect the Source A scatterplot above (`N = 12`, Pearson `r = +0.68, p = 0.015`). Evaluate the researchers' claim that daily flashcard streaks strongly predict creative essay performance.",
        hints: [
          "Describe the pattern formed by the `11` purple dots compared with the single orange dot at `(45, 94)`.",
          "Explain how that single extreme point distorts Pearson `r`, and add a brief **Measurement** or **Causality** safeguard.",
        ],
        modelAnswer:
          "Visual inspection exposes a severe **bivariate outlier** at `(45 days, 94)` that artificially inflates Pearson `r` to `+0.68` and drives `p = 0.015`. Among the other eleven typical learners clustered between `2–12` streak days and `52–62` essay points, the cloud is flat with virtually no linear relationship, showing weak **Measurement** robustness and making `r² = 46.2%` misleading. Analysts should report a rank-order **Spearman's `ρ`** (or re-examine the trend transparently with and without the verified anomaly) and avoid causal claims because conscientiousness or prior writing ability acts as a **third variable**.",
        markScheme: [
          {
            point: "Identifies the single extreme bivariate outlier (45 days, 94) inflating Pearson r = +0.68 and p = 0.015.",
            keywords: ["bivariate outlier", "outlier", "inflates", "45"],
          },
          {
            point: "Notes the remaining 11 typical students show a flat cluster / virtually no linear association (exposing Measurement fragility).",
            keywords: ["flat", "no linear", "eleven", "11", "typical"],
          },
          {
            point: "Recommends outlier-resistant Spearman's ρ / transparent sensitivity check or critiques correlational Causality (third variable).",
            keywords: ["spearman", "third variable", "causal", "sensitivity"],
          },
        ],
        commonError:
          "Accepting r = +0.68 and p = 0.015 at face value without looking at the scatterplot, or recommending secretly deleting the outlier without transparent reporting.",
      },
      {
        id: "8-hl-paper3-data-analysis-p3-q05",
        kind: "written",
        level: "HL",
        difficulty: "core",
        commandTerm: "Explain",
        guideRef: "inferential-pvalues-effect-size",
        strategy: "Debunk the prosecutor's fallacy and define conditional p-value logic",
        marks: 3,
        question:
          "A Motivation & Technology experiment comparing collaborative versus solo digital mind-mapping reports two-tailed `p = 0.028` (`α = 0.05`). A student writes: *“This proves there is a 97.2% chance collaborative mind-mapping boosts recall and only a 2.8% chance the null hypothesis is true.”* Correct this interpretation and explain the exact meaning of `p = 0.028`.",
        hints: [
          "State clearly why `p = 0.028` is NOT `P(H₀ is true)` and why `1 − p` (`97.2%`) is NOT proof of `H₁`.",
          "Define `p = 0.028` strictly as a conditional probability assuming `H₀` is true, then state the proper inferential decision.",
        ],
        modelAnswer:
          "The student commits a classic probability fallacy: a `p`-value never gives the likelihood that `H₀` is true (`2.8%`), nor does `1 − p` (`97.2%`) represent certainty or 'proof' of the alternative hypothesis. Mathematically, **`p = 0.028`** is the **conditional probability** of observing sample data **at least as extreme as those recorded, assuming the null hypothesis (`H₀`) is true** (i.e. if no real population difference exists, random sampling error alone would produce a gap this large only `2.8%` of the time). Because `0.028 < 0.05`, the researchers should **reject `H₀`** and conclude the data **support `H₁`** — never write that it 'proves' `H₁` — while still checking **Cohen's `d`** for practical magnitude.",
        markScheme: [
          {
            point: "Corrects the misconception that p = 0.028 is the probability H₀ is true or that 97.2% proves H₁.",
            keywords: ["fallacy", "never gives", "not", "certainty", "probability fallacy"],
          },
          {
            point: "States exact conditional definition: 2.8% chance of observing data at least as extreme assuming H₀ is true (due to sampling error).",
            keywords: ["conditional", "assuming", "at least as extreme", "sampling error"],
          },
          {
            point: "States correct inferential verdict (reject H₀ / support H₁ at α = 0.05, avoiding 'proves' language, and checking effect size).",
            keywords: ["reject", "support", "cohen's d", "effect size"],
          },
        ],
        commonError:
          "Paraphrasing p = 0.028 as 'a 2.8% probability the result happened by chance alone' without specifying the crucial conditional clause 'assuming the null hypothesis is true'.",
      },
      {
        id: "8-hl-paper3-data-analysis-p3-q06",
        kind: "written",
        level: "HL",
        difficulty: "core",
        commandTerm: "Calculate",
        guideRef: "inferential-pvalues-effect-size",
        strategy: "Compute equal-n SD_pooled, Cohen's d, classify magnitude, and test α = 0.05 vs α = 0.01",
        marks: 4,
        question:
          "In a randomized cross-cultural Motivation experiment (`n₁ = 11, n₂ = 11`), students reading culturally relevant peer stories score `M₁ = 69.0 (SD₁ = 6.0)` while generic-story controls score `M₂ = 61.0 (SD₂ = 8.0)`, with two-tailed `p = 0.014`. Calculate the equal-`n` **pooled standard deviation** and **Cohen's `d`**, classify its practical magnitude, and state the statistical decision at both **`α = 0.05`** and **`α = 0.01`**.",
        hints: [
          "First average the *variances* (`6² = 36` and `8² = 64`), then take the square root to get `SD_pooled ≈ 7.07`.",
          "Divide `M₁ − M₂ = 8.0` by `7.07` for Cohen's `d`, compare `|d|` with `0.80`, and compare `p = 0.014` separately against `0.05` and `0.01`.",
        ],
        modelAnswer:
          "For equal group sizes (`n = 11` each), average both variances before taking the square root: {{SD_\"pooled\" = sqrt((6^2 + 8^2) / 2) = sqrt((36 + 64) / 2) = sqrt(50) ≈ 7.07}}. Dividing the `8.0`-point mean advantage by `SD_pooled` yields {{d = (69.0 - 61.0) / 7.07 ≈ 1.13}}. Under Cohen's benchmarks (`0.2` small, `0.5` medium, `0.8` large), **`d = 1.13`** represents a **large** practical effect exceeding one full standard deviation. Inferentially, at **`α = 0.05`** the finding is statistically significant (`0.014 < 0.05`), so analysts **reject `H₀`**; however, at the stricter **`α = 0.01`** cutoff (`0.014 >= 0.01`), analysts must **fail to reject `H₀`**.",
        markScheme: [
          {
            point: "Computes equal-n pooled SD accurately: sqrt((36 + 64)/2) = sqrt(50) ≈ 7.07.",
            keywords: ["7.07", "sqrt(50)", "50", "variances"],
          },
          {
            point: "Calculates Cohen's d ≈ 1.13 (accept 1.13–1.14).",
            keywords: ["1.13", "1.14"],
          },
          {
            point: "Classifies d ≈ 1.13 as a large practical effect (exceeding Cohen's 0.80 benchmark).",
            keywords: ["large", "0.8", "0.80", "benchmark"],
          },
          {
            point: "States both inferential decisions accurately: reject H₀ at α = 0.05 (0.014 < 0.05), fail to reject H₀ at α = 0.01 (0.014 ≥ 0.01).",
            keywords: ["reject", "fail to reject", "0.014 < 0.05", "stricter"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "Response does not reach a standard described below." },
          { band: "1–2", marks: [1, 2], descriptor: "Computes a partial numerical step or states one significance decision without valid pooled SD or magnitude benchmark." },
          { band: "3–4", marks: [3, 4], descriptor: "Accurately computes SD_pooled (≈ 7.07) and Cohen's d (≈ 1.13), classifies magnitude as large (≥ 0.80), and gives correct H₀ decisions at both α = 0.05 and α = 0.01." },
        ],
        commonError:
          "Averaging the raw SDs ((6 + 8)/2 = 7.0) instead of pooling variances first, or claiming p = 0.014 is significant at α = 0.01.",
      },
      {
        id: "8-hl-paper3-data-analysis-p3-q07",
        kind: "written",
        level: "HL",
        difficulty: "core",
        commandTerm: "Evaluate",
        guideRef: "inferential-pvalues-effect-size",
        strategy: "Expose underpowered Type II risk when medium-to-large d meets non-significant p",
        marks: 4,
        question:
          "A school pilots an autonomy-supportive homework interface with `n = 11` students per condition and observes `M₁ = 77.2` vs `M₂ = 69.0` (`d = 0.68`, two-tailed `p = 0.13` at `α = 0.05`). The school board cancels the initiative, stating: *“The non-significant p-value proves the interface has zero effect.”* Evaluate this decision using **statistical power**, **Type II error**, and **practical significance**.",
        hints: [
          "Explain why `p = 0.13 >= 0.05` allows only 'failing to reject `H₀`', never proving zero effect.",
          "Connect `n = 11` per group to low statistical power (`1 − β`), heightened Type II false-negative risk, and the meaningful `d = 0.68` effect size.",
        ],
        modelAnswer:
          "First, the board misinterprets inferential logic: `p = 0.13` exceeding `0.05` means only that the trial **failed to reject `H₀`**, which never proves an intervention has zero true effect. Second, with only `n = 11` participants per arm, the pilot suffers from severely **low statistical power (`1 − β`)**, leaving it unable to reliably distinguish genuine gains from random sampling noise. Third, cancelling the tool risks a classic **Type II error (false negative, `β`)** — prematurely discarding a genuinely helpful motivation platform. Finally, Cohen's **`d = 0.68`** falls between Cohen's medium (`0.50`) and large (`0.80`) benchmarks, demonstrating promising **practical magnitude** that justifies conducting an adequately powered replication (determined via a priori power analysis) rather than cancellation.",
        markScheme: [
          {
            point: "Corrects the board's proof fallacy: p = 0.13 means fail to reject H₀, never proving zero effect.",
            keywords: ["failed to reject", "fail to reject", "never proves", "misinterprets"],
          },
          {
            point: "Diagnoses low statistical power (1 − β) resulting from the tiny sample of n = 11 per group.",
            keywords: ["low statistical power", "1 − β", "1 - β", "sampling noise"],
          },
          {
            point: "Explains the elevated Type II error (false-negative) risk of prematurely discarding a beneficial tool.",
            keywords: ["false negative", "type ii", "discarding", "prematurely"],
          },
          {
            point: "Integrates practical significance (d = 0.68 is medium-to-large) to recommend an adequately powered replication.",
            keywords: ["medium", "0.50", "replication", "powered"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "Response does not reach a standard described below." },
          { band: "1–2", marks: [1, 2], descriptor: "Notes the sample is small or p > 0.05 does not prove zero effect, with limited integration of power or d = 0.68." },
          { band: "3–4", marks: [3, 4], descriptor: "Synthesises non-proof of H₀, low power at n = 11, Type II false-negative risk, and medium-to-large d = 0.68 into a clear recommendation." },
        ],
        commonError:
          "Confusing Type II error with Type I error, or arguing that d = 0.68 means the study actually WAS statistically significant despite p = 0.13.",
      },
      {
        id: "8-hl-paper3-data-analysis-p3-q08",
        kind: "written",
        level: "HL",
        difficulty: "core",
        commandTerm: "Evaluate",
        guideRef: "inferential-pvalues-effect-size",
        strategy: "Apply Bonferroni adjustment (0.05 / 8), check d = 0.28, and evaluate quasi-experimental Causality",
        marks: 4,
        question:
          "A workplace-technology survey tests `8` separate motivational outcomes comparing self-selected hybrid versus in-office engineers at uncorrected `α = 0.05`. Seven outcomes are non-significant (`p = 0.19` to `0.78`), while perceived autonomy yields `p = 0.029` (`d = 0.28`). Calculate the **Bonferroni-adjusted threshold** and evaluate the claim that hybrid work reliably boosts engineer autonomy.",
        hints: [
          "Compute `α_adj = 0.05 / 8` exactly and compare `p = 0.029` against that adjusted threshold.",
          "Combine multiple-testing Type I error risk with the modest effect size (`d = 0.28`) and non-randomized self-selection (**Causality**).",
        ],
        modelAnswer:
          "Applying the **Bonferroni correction** across `k = 8` simultaneous comparisons yields {{α_\"adj\" = 0.05 / 8 = 0.00625}} (approximately `0.0063`). Because the autonomy result (`p = 0.029`) is more than four times larger than `0.00625`, it **fails to remain statistically significant** once family-wise **Type I false-positive inflation** is controlled; highlighting this single hit alongside seven null outcomes risks **p-hacking** or selective cherry-picking (**Bias**). Moreover, Cohen's **`d = 0.28`** represents only a **small** practical difference in real-world motivation. Finally, because engineers **self-selected** into hybrid versus in-office schedules rather than undergoing random allocation, confounding traits (seniority, commute stress, baseline independence) prevent any causal claim (**Causality**).",
        markScheme: [
          {
            point: "Calculates exact Bonferroni threshold α_adj = 0.05 / 8 = 0.00625 (accept 0.0063).",
            keywords: ["0.00625", "0.0063", "0.05 / 8"],
          },
          {
            point: "Concludes p = 0.029 fails adjusted significance, exposing Type I false-positive inflation / p-hacking risk across 8 tests.",
            keywords: ["fails", "type i", "false-positive", "p-hacking", "cherry-picking"],
          },
          {
            point: "Evaluates Cohen's d = 0.28 as only a small practical effect size.",
            keywords: ["small", "0.28", "practical"],
          },
          {
            point: "Critiques Causality: self-selection into hybrid vs in-office work introduces confounding factors without random allocation.",
            keywords: ["self-select", "random allocation", "confound", "causal"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "Response does not reach a standard described below." },
          { band: "1–2", marks: [1, 2], descriptor: "Notes multiple testing or non-random design generically without accurate Bonferroni arithmetic or d = 0.28." },
          { band: "3–4", marks: [3, 4], descriptor: "Computes α_adj = 0.00625 accurately, exposes Type I inflation, weighs small d = 0.28, and critiques self-selection Causality." },
        ],
        commonError:
          "Multiplying 0.05 by 8 instead of dividing, or concluding p = 0.029 stays valid because it sits below 0.05.",
      },
      {
        id: "8-hl-paper3-data-analysis-p3-q09",
        kind: "written",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Evaluate",
        guideRef: "quantitative-descriptive-visual",
        strategy: "Multi-layer graph & longitudinal audit across Bias, Measurement, and Change",
        marks: 5,
        diagram: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 192" role="img" aria-label="Line graph titled Coding Bootcamp AI Mentor Motivation with truncated vertical axis from 70 to 76 and unequal horizontal spacing for Week 1 at 71.0, Week 3 at 74.5, and Week 6 at 73.0">
  <rect x="0" y="0" width="360" height="192" rx="10" fill="#ffffff"/>
  <text x="180" y="20" font-size="10.5" font-weight="800" text-anchor="middle" fill="#1c1630">AI-Mentor Coding Motivation (0–100 Scale; No Error Bars)</text>
  <line x1="54" y1="34" x2="54" y2="148" stroke="#1c1630" stroke-width="1.5"/>
  <line x1="54" y1="148" x2="324" y2="148" stroke="#1c1630" stroke-width="1.5"/>
  <text x="47" y="40" font-size="9" text-anchor="end" fill="#5b5375">76</text>
  <text x="47" y="94" font-size="9" text-anchor="end" fill="#5b5375">73</text>
  <text x="47" y="150" font-size="9" text-anchor="end" fill="#5b5375">70</text>
  <polyline points="96,129 190,63 284,91" fill="none" stroke="#7c3aed" stroke-width="2.6"/>
  <circle cx="96" cy="129" r="4.2" fill="#7c3aed"/>
  <circle cx="190" cy="63" r="4.2" fill="#7c3aed"/>
  <circle cx="284" cy="91" r="4.2" fill="#7c3aed"/>
  <text x="96" y="143" font-size="9" font-weight="700" text-anchor="middle" fill="#4c1d95">71.0</text>
  <text x="190" y="54" font-size="9" font-weight="700" text-anchor="middle" fill="#4c1d95">74.5</text>
  <text x="284" y="83" font-size="9" font-weight="700" text-anchor="middle" fill="#4c1d95">73.0</text>
  <text x="96" y="165" font-size="9" font-weight="700" text-anchor="middle" fill="#1c1630">Week 1</text>
  <text x="190" y="165" font-size="9" font-weight="700" text-anchor="middle" fill="#1c1630">Week 3</text>
  <text x="284" y="165" font-size="9" font-weight="700" text-anchor="middle" fill="#1c1630">Week 6</text>
  <text x="180" y="183" font-size="8.5" text-anchor="middle" fill="#5b5375">Footnote: Pre-course baseline = 74.0 · SD = 13.5 · 35% dropout by Wk 3 · Wk 6 vs Baseline: p = 0.61, d = −0.07</text>
</svg>`,
        question:
          "A commercial coding bootcamp uses the Source A line graph and footnote above to advertise *“dramatic, lasting motivational breakthroughs”* from its paid AI mentor. Evaluate these claims using **Bias**, **Measurement**, and **Change**.",
        hints: [
          "Check three visual distortions in the graph itself: vertical axis origin, horizontal week spacing, and missing baseline/error bars.",
          "Cross-reference the footnote: compare Week 6 (`73.0`) against pre-course baseline (`74.0`), account for `35%` dropout, and evaluate `p = 0.61, d = −0.07`.",
        ],
        modelAnswer:
          "Under **Bias**, the bootcamp deploys stacked visual distortions: starting the vertical axis at `70` instead of `0` (**truncated y-axis**) makes a minor `3.5`-point shift look steep, spacing a `2`-week gap (`Week 1–3`) identically to a `3`-week gap (`Week 3–6`) creates **unequal axis intervals**, and **cherry-picking** Week 1 (`71.0`) while omitting the pre-course baseline (`74.0`) hides the fact that motivation actually started higher before enrolment. Furthermore, **differential attrition** — losing `35%` of struggling learners by Week 3 — artificially inflates surviving completers' averages. Under **Measurement**, omitting error bars conceals massive within-group variability (`SD = 13.5`), which swamps the `3.5`-point visual jump; comparing Week 6 against baseline yields a non-significant result (`p = 0.61`) and a negligible negative effect (`d = −0.07`). Finally, under **Change**, the brief rise to `74.5` at Week 3 followed by decay to `73.0` at Week 6 reflects short-term **novelty** and attrition artefacts rather than sustained motivational improvement.",
        markScheme: [
          {
            point: "Identifies visual presentation Bias: truncated y-axis (70–76) and unequal horizontal week intervals (2 weeks vs 3 weeks) exaggerating a small shift.",
            keywords: ["truncated", "unequal", "exaggerat", "70"],
          },
          {
            point: "Exposes cherry-picked starting window omitting pre-course baseline (74.0), masking that Week 6 (73.0) sits below baseline.",
            keywords: ["cherry-pick", "omitting", "below baseline", "74.0"],
          },
          {
            point: "Evaluates differential attrition Bias: 35% drop-out of struggling students inflates remaining completers' mean.",
            keywords: ["attrition", "35%", "completer", "drop-out", "dropout"],
          },
          {
            point: "Evaluates Measurement: omitted error bars hide huge dispersion (SD = 13.5), alongside non-significant p = 0.61 and negligible d = −0.07.",
            keywords: ["error bar", "13.5", "negligible", "non-significant"],
          },
          {
            point: "Evaluates Change: Week 3 peak decaying by Week 6 reflects temporary novelty/artefact rather than durable improvement.",
            keywords: ["novelty", "decay", "sustained", "durable"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "Response does not reach a standard described below." },
          { band: "1–2", marks: [1, 2], descriptor: "Spots one visual flaw (e.g., truncated axis) without engaging with the footnote statistics, attrition, or Core Concepts." },
          { band: "3–4", marks: [3, 4], descriptor: "Integrates visual distortions with footnote figures (SD, p, d, dropout) across two Core Concepts, though one analytical layer is brief." },
          { band: "5", marks: [5, 5], descriptor: "Delivers surgical evaluation across Bias, Measurement, and Change combining truncated/unequal axes, omitted baseline, 35% attrition, SD = 13.5, and p = 0.61 / d = −0.07." },
        ],
        commonError:
          "Spotting only the truncated y-axis while missing the unequal x-axis intervals, the omitted pre-course baseline of 74.0, and how 35% attrition inflates the Week 3 mean.",
      },
      {
        id: "8-hl-paper3-data-analysis-p3-q10",
        kind: "written",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Compare",
        guideRef: "inferential-pvalues-effect-size",
        strategy: "Compare randomized Trial 1 vs large-N observational Trial 2 across Causality, Measurement, and practical magnitude",
        marks: 6,
        question:
          "Source A presents two studies examining evening smartphone curfews and adolescent morning concentration (`0–100` scale):\n\n- **Study 1 (4-week Randomized Trial, `N = 60`, `n = 30/group`):** Curfew `M = 74.5, Median = 74.0, SD = 6.0` vs Control `M = 69.1, Median = 68.8, SD = 6.0`, two-tailed `p = 0.001, d = 0.90`.\n- **Study 2 (Cross-Sectional Survey, `N = 4,800`):** Evening screen minutes vs morning concentration `r = −0.25, p < 0.001`.\n\nCompare the evidential strength of Study 1 and Study 2 using **Measurement**, **Causality**, and statistical versus practical significance.",
        hints: [
          "Calculate shared and unexplained variance (`r²` and `100% − r²`) for Study 2 (`r = −0.25`), and contrast that with Study 1's `d = 0.90` and clean symmetric distributions (`M ≈ Med`, small `SD = 6.0`).",
          "Contrast why Study 1 supports stronger **Causality** (random allocation) than Study 2 (reverse directionality + third variables), while noting one realistic trade-off of Study 1 (`N = 60`, 4 weeks).",
        ],
        modelAnswer:
          "Both studies achieve strong statistical significance (`p = 0.001` and `p < 0.001`), yet they differ sharply in practical magnitude and causal certainty. Under **Measurement** and practical significance, Study 1 displays roughly symmetrical distributions (`74.5 ≈ 74.0` and `69.1 ≈ 68.8`) with tight participant consistency (`SD = 6.0` in both arms), justifying parametric mean comparisons, and delivers a **large practical effect** (`d = 0.90 >= 0.80`). Conversely, Study 2's tiny `p < 0.001` is amplified by its massive sample (`N = 4,800`): squaring `r = −0.25` reveals only **`6.25%` shared variance** (`r² = 0.0625`), leaving **`93.75%`** of concentration variability explained by other factors. Under **Causality**, Study 1's **randomized allocation** directly manipulates the curfew variable, balancing baseline traits across arms and isolating a credible causal impact, whereas Study 2's cross-sectional correlation cannot exclude **reverse directionality** (students struggling with attention staying awake scrolling) or **third variables** (academic anxiety, caffeine, noisy bedrooms). However, balanced Paper 3 evaluation also weighs one trade-off: Study 2's broad `N = 4,800` survey offers wider ecological breadth, whereas Study 1's modest `N = 60` sample and `4`-week span limit cross-cultural transferability and long-term **Change** tracking. Overall, Study 1 offers substantially stronger causal and practical evidence, warranting larger multi-site longitudinal replication.",
        markScheme: [
          {
            point: "Audits Study 1 Measurement quality: symmetric distributions (Mean ≈ Median), tight consistency (SD = 6.0), and large practical effect (d = 0.90 ≥ 0.80).",
            keywords: ["symmetric", "consistency", "large", "0.90"],
          },
          {
            point: "Calculates Study 2 shared variance r² = 6.25% (leaving 93.75% unexplained) and explains p < 0.001 reflects huge N = 4,800.",
            keywords: ["6.25", "93.75", "unexplained", "4,800"],
          },
          {
            point: "Evaluates Causality in Study 1: random allocation and active manipulation strengthen internal validity.",
            keywords: ["random", "manipulat", "internal validity", "causal"],
          },
          {
            point: "Evaluates Causality failure in Study 2: identifies concrete reverse directionality and third-variable confounders.",
            keywords: ["reverse", "third variable", "anxiety", "confound"],
          },
          {
            point: "Weighs a nuanced limitation/trade-off of Study 1 (modest N = 60 / short 4-week duration vs Study 2's ecological breadth).",
            keywords: ["breadth", "trade-off", "long-term", "4-week", "modest"],
          },
          {
            point: "Reaches a justified overall comparative judgement favouring Study 1's causal and practical strength while recommending larger longitudinal replication.",
            keywords: ["overall", "stronger", "longitudinal", "replication"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "Response does not reach a standard described below." },
          { band: "1–2", marks: [1, 2], descriptor: "Claims Study 2 is better solely because N = 4,800 is larger, or notes 'correlation ≠ causation' without exact r² or d comparisons." },
          { band: "3–4", marks: [3, 4], descriptor: "Accurately compares Study 1's causality and d = 0.90 against Study 2's correlational limits, though omits exact r² = 6.25%, symmetry/SD audit, or Study 1 trade-offs." },
          { band: "5–6", marks: [5, 6], descriptor: "Delivers thorough, balanced comparison integrating symmetry/SD, d = 0.90 vs r² = 6.25% (93.75% unexplained), Causality vs third variables/reverse directionality, and Study 1's scope trade-offs." },
        ],
        commonError:
          "Assuming Study 2 is stronger simply because N = 4,800 and p < 0.001 look impressive, while forgetting to square r = −0.25 (only 6.25% shared variance) and ignoring Study 1's random allocation.",
      },
    ],
  },

  // ===========================================================================
  // WRITTEN PAPER 4: Qualitative Rigour, Source Triangulation & Follow-Up Design
  // ===========================================================================
  {
    id: "8-hl-paper3-data-analysis-p4",
    title: "Written Paper 4 — Qualitative Rigour, Source Triangulation & Follow-Up Design [HL]",
    level: "HL",
    questions: [
      {
        id: "8-hl-paper3-data-analysis-p4-q01",
        kind: "written",
        level: "HL",
        difficulty: "warmup",
        commandTerm: "Distinguish",
        guideRef: "qualitative-coding-trustworthiness",
        strategy: "Contrast bottom-up inductive emic coding vs top-down deductive coding + confirmation bias",
        marks: 2,
        question:
          "Distinguish between **inductive** and **deductive** thematic coding when analysing student motivation interviews in a non-Western school, noting one specific **Bias** risk of deductive coding.",
        hints: [
          "Contrast data-driven (bottom-up) theme construction with theory-driven (top-down) category mapping.",
          "Name the specific cognitive bias that occurs when pre-existing Western categories hide unexpected local meanings.",
        ],
        modelAnswer:
          "**Inductive coding** works **bottom-up** directly from participants' own transcripts without imposing pre-existing frameworks, making it well-suited for discovering **emic** culture-specific motives. By contrast, **deductive coding** works **top-down** by mapping quotes onto an existing theory (such as Self-Determination Theory), which carries a high risk of **confirmation bias** if analysts overlook or discard local cultural themes that fall outside the preset categories.",
        markScheme: [
          {
            point: "Contrasts inductive (bottom-up / data-driven, capturing emic meanings) with deductive (top-down / theory-driven using pre-existing categories).",
            keywords: ["bottom-up", "top-down", "data-driven", "theory-driven", "emic"],
          },
          {
            point: "Identifies confirmation bias in deductive coding: overlooking or filtering out unexpected culture-specific meanings outside the pre-set framework.",
            keywords: ["confirmation bias", "overlook", "discard", "unexpected"],
          },
        ],
        commonError:
          "Reversing inductive (data → themes) and deductive (theory → data), or claiming deductive coding is completely invalid rather than identifying confirmation bias as its specific trade-off.",
      },
      {
        id: "8-hl-paper3-data-analysis-p4-q02",
        kind: "written",
        level: "HL",
        difficulty: "warmup",
        commandTerm: "Outline",
        guideRef: "qualitative-coding-trustworthiness",
        strategy: "Critique both quantification bias and naive 'small N' dismissal",
        marks: 2,
        question:
          "A student reads a qualitative source in which `4` of `7` interviewed adolescents express anxiety about AI homework detectors and writes: *“57% of teenagers fear AI detectors, though N = 7 is too tiny to be useful.”* Outline the **two** methodological misunderstandings in this comment.",
        hints: [
          "Name the specific bias committed when turning `4/7` interviewees into '57% of teenagers'.",
          "Explain why dismissing `N = 7` misapplies quantitative statistical generalization rules to qualitative research.",
        ],
        modelAnswer:
          "First, extrapolating `4` of `7` purposively sampled interviewees into '57% of teenagers' commits **quantification bias**, treating a small non-representative qualitative sample as a population percentage. Second, dismissing `N = 7` as 'too tiny to be useful' misapplies quantitative sample-size standards: qualitative inquiry pursues **information richness, thematic saturation, and transferability** (evaluated via **thick description**), not statistical generalization.",
        markScheme: [
          {
            point: "Identifies quantification bias in turning 4/7 purposive interviewees into a broad 57% population claim.",
            keywords: ["quantification bias", "population percentage", "purposive"],
          },
          {
            point: "Rejects dismissing N = 7 by explaining qualitative studies aim for richness/saturation and transferability via thick description rather than statistical generalization.",
            keywords: ["transferability", "thick description", "saturation", "richness"],
          },
        ],
        commonError:
          "Agreeing with the second half of the comment ('yes, N = 7 is too small to generalize'), which falls straight into the quantitative-checklist trap penalised in HL Paper 3.",
      },
      {
        id: "8-hl-paper3-data-analysis-p4-q03",
        kind: "written",
        level: "HL",
        difficulty: "core",
        commandTerm: "Apply",
        guideRef: "qualitative-coding-trustworthiness",
        strategy: "Extract semantic code + latent theme and link to emic cultural Perspective",
        marks: 3,
        question:
          "Read Source B (`P4`, a `17`-year-old student in São Paulo discussing class WhatsApp study groups): *“Even when I already understand the maths topic, I stay online until midnight posting thumbs-up and sharing notes — if you go quiet, people think you only care about your own grade.”*\n\nIdentify one **semantic code**, one **latent theme**, and explain how this quote illuminates the Core Concept of **Perspective**.",
        hints: [
          "Keep your **semantic** code strictly literal (what `P4` explicitly reports doing online), then dig beneath the words for the unspoken social norm (**latent**).",
          "Connect that hidden norm to cultural **Perspective** (emic group solidarity vs Western individualist models of study motivation).",
        ],
        modelAnswer:
          "A **semantic code** capturing `P4`'s explicit surface behaviour is *“late-night note-sharing and reactive messaging despite topic mastery.”* Beneath those literal words, a **latent theme** is *“performative digital reciprocity to avoid appearing selfish within peer solidarity norms.”* Through the Core Concept of **Perspective**, this quote exposes an **emic** relational motive — sustaining group belonging and social harmony in a Brazilian peer network — which an exclusively individualist Western lens (assuming students use study apps purely for personal mastery) would misinterpret as wasted screen time.",
        markScheme: [
          {
            point: "Identifies an accurate surface-level semantic code directly reflecting P4's literal statement (e.g., staying online late posting reactions/sharing notes).",
            keywords: ["late-night", "note-sharing", "explicit", "surface", "literal"],
          },
          {
            point: "Identifies a plausible interpretive latent theme uncovering unspoken social obligation, performative reciprocity, or fear of appearing selfish.",
            keywords: ["reciprocity", "obligation", "selfish", "solidarity", "norm"],
          },
          {
            point: "Links to Perspective (emic relational/collectivist cultural lens vs Western individualist assumptions about study technology).",
            keywords: ["emic", "individualist", "relational", "harmony", "western"],
          },
        ],
        commonError:
          "Providing two surface-level paraphrases instead of stepping down to an implicit cultural norm for the latent theme, or forgetting to explicitly anchor Perspective.",
      },
      {
        id: "8-hl-paper3-data-analysis-p4-q04",
        kind: "written",
        level: "HL",
        difficulty: "core",
        commandTerm: "Explain",
        guideRef: "qualitative-coding-trustworthiness",
        strategy: "Map audit trail → dependability (reliability parallel) and reflexive journal → confirmability (objectivity parallel)",
        marks: 3,
        question:
          "In a qualitative study of adolescents using AI language tutors, explain how maintaining an **audit trail** strengthens **dependability**, whereas keeping a **reflexive journal** strengthens **confirmability**.",
        hints: [
          "Connect **dependability** to its quantitative parallel (reliability) and explain what concrete records sit inside an audit trail.",
          "Connect **confirmability** to its quantitative parallel (objectivity) and explain what a reflexive journal audits about the researcher.",
        ],
        modelAnswer:
          "**Dependability** is the qualitative parallel to quantitative **reliability**, assessing whether analytical procedures are consistent and traceable across time. Maintaining a time-stamped **audit trail** (documenting the raw codebook, merged codes, and theme-revision memos) lets outside reviewers verify every analytical step transparently. By contrast, **confirmability** parallels **objectivity**, assessing whether themes genuinely stem from participant voices rather than analyst preconceptions. Keeping a **reflexive journal** makes the researcher's personal values, cultural positionality, and methodological assumptions explicit so bias can be bracketed and audited independently.",
        markScheme: [
          {
            point: "Explains dependability (parallel to reliability) and how a transparent audit trail/codebook log makes coding steps consistent and traceable.",
            keywords: ["reliability", "traceable", "codebook", "consistent"],
          },
          {
            point: "Explains confirmability (parallel to objectivity) and how a reflexive journal surfaces researcher positionality/assumptions to ground themes in participant data.",
            keywords: ["objectivity", "positionality", "assumptions", "grounded"],
          },
          {
            point: "Clearly distinguishes procedural consistency/traceability (dependability) from guarding against researcher subjectivity/bias (confirmability).",
            keywords: ["by contrast", "whereas", "preconceptions", "bracket"],
          },
        ],
        commonError:
          "Blurring dependability and confirmability into generic 'makes the study more valid', or misassigning audit trails to transferability.",
      },
      {
        id: "8-hl-paper3-data-analysis-p4-q05",
        kind: "written",
        level: "HL",
        difficulty: "core",
        commandTerm: "Evaluate",
        guideRef: "qualitative-coding-trustworthiness",
        strategy: "Separate personal vs epistemological reflexivity, trace trustworthiness impact, and propose concrete remedy",
        marks: 4,
        question:
          "A university dean runs a mixed-gender public focus group asking first-year scholarship students whether mandatory attendance-tracking apps undermine their sense of autonomy. Evaluate how **personal reflexivity** and **epistemological reflexivity** expose threats to **credibility** and **confirmability**, and propose one procedural remedy.",
        hints: [
          "Audit *who* is asking the questions (the dean controlling scholarship oversight → **personal reflexivity**) separately from *how* the questions are asked (a public group → **epistemological reflexivity**).",
          "Trace both dynamics to **credibility** and **confirmability**, then suggest a concrete way to redesign the interview procedure.",
        ],
        modelAnswer:
          "First, **personal reflexivity** highlights the acute institutional **power asymmetry** between a university dean and first-year scholarship holders: fearing financial or disciplinary repercussions, students experience intense **social desirability** pressure to praise the app or downplay resentment. Second, **epistemological reflexivity** critiques the **public focus-group format** itself: speaking aloud in front of classmates triggers **peer conformity** and self-censorship compared with private reflections. Together, these pressures distort participants' genuine lived reality — weakening **credibility** — and allow the dean's institutional agenda to steer probing and theme selection, undermining **confirmability**. A concrete procedural remedy is replacing the dean with an **independent external interviewer** conducting **confidential one-to-one interviews or anonymous digital diaries**, paired with **member checking** and a **reflexive journal**.",
        markScheme: [
          {
            point: "Applies personal reflexivity to the dean–scholarship student power asymmetry driving social desirability and fear of repercussions.",
            keywords: ["power asymmetry", "power", "social desirability", "repercussions", "scholarship"],
          },
          {
            point: "Applies epistemological reflexivity to the public focus-group method triggering peer conformity / self-censorship.",
            keywords: ["peer conformity", "conformity", "self-censorship", "public"],
          },
          {
            point: "Links these distortions explicitly to weakened credibility (unfaithful lived accounts) and confirmability (institutional bias).",
            keywords: ["lived reality", "agenda", "distort", "undermining"],
          },
          {
            point: "Proposes a targeted procedural remedy (independent interviewer + private one-to-one interviews or anonymous diaries + reflexive checks).",
            keywords: ["independent", "anonymous", "diaries", "one-to-one", "confidential"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "Response does not reach a standard described below." },
          { band: "1–2", marks: [1, 2], descriptor: "Notes students may feel nervous speaking to a dean without separating both reflexivity types or linking trustworthiness pillars." },
          { band: "3–4", marks: [3, 4], descriptor: "Clearly distinguishes personal and epistemological reflexivity, links both to credibility and confirmability, and proposes a targeted remedy." },
        ],
        commonError:
          "Discussing only the dean's authority (personal reflexivity) while forgetting how the focus-group method itself constructs peer conformity (epistemological reflexivity).",
      },
      {
        id: "8-hl-paper3-data-analysis-p4-q06",
        kind: "written",
        level: "HL",
        difficulty: "core",
        commandTerm: "Evaluate",
        guideRef: "paper3-exam-strategy",
        strategy: "Triangulate quant gain (d = 2.09) with P3's quote to expose Measurement construct invalidity & Motivation crowding-out",
        marks: 4,
        question:
          "In a Paper 3 Technology source packet on AI flashcard coaching, **Source A** shows coached students completed `41%` more daily cards (`M = 84.6, SD = 12.0` vs control `M = 60.0, SD = 11.5`, `p < 0.001, d = 2.09`). However, in **Source B**, interviewee `P3` explains: *“I just tap 'easy' repeatedly on words I already mastered so the daily goal bar turns green faster.”*\n\nEvaluate what **methodological triangulation** reveals using **Measurement** and **Motivation**.",
        hints: [
          "Contrast the huge quantitative effect (`d = 2.09`, `41%` more cards) directly with `P3`'s behaviour.",
          "Explain how this mixed-method divergence exposes poor **construct validity** (`Measurement`) and **extrinsic gamification / overjustification** (`Motivation`).",
        ],
        modelAnswer:
          "Pairing Source A's quantitative surge (`84.6` vs `60.0` cards, `p < 0.001`, huge `d = 2.09`) with Source B exposes a dramatic **mixed-method divergence**. Under **Measurement**, `P3`'s account proves that raw 'daily cards completed' holds weak **construct validity** for genuine vocabulary learning: students gamed the metric by tapping 'easy' on already-known items without encoding new material. Under **Motivation** (Self-Determination Theory), the visible 'green goal bar' acted as a controlling **extrinsic reward**, shifting attention away from intrinsic mastery toward rapid compliance (**overjustification / gaming the system**). Without **methodological triangulation**, Source A's massive `d = 2.09` would mislead schools; valid follow-up measurement should assess **unannounced delayed retention tests** on *newly introduced* vocabulary alongside qualitative process checks.",
        markScheme: [
          {
            point: "Synthesises mixed-method divergence contrasting Source A's large quantitative jump (d = 2.09 / 41%) with P3's qualitative admission.",
            keywords: ["divergence", "2.09", "contradict", "gamed", "gaming"],
          },
          {
            point: "Applies Measurement: exposes weak construct validity because raw card count measures button-tapping on mastered words, not new learning.",
            keywords: ["construct validity", "already-known", "new material", "encoding"],
          },
          {
            point: "Applies Motivation (SDT / overjustification): explains the green goal bar fostered extrinsic compliance rather than intrinsic mastery.",
            keywords: ["extrinsic", "overjustification", "intrinsic", "compliance"],
          },
          {
            point: "Recommends an improved Measurement operationalization (e.g., delayed retention test on newly taught items).",
            keywords: ["delayed", "retention", "newly", "comprehension"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "Response does not reach a standard described below." },
          { band: "1–2", marks: [1, 2], descriptor: "Repeats that P3 cheated on the flashcards with minimal engagement with d = 2.09, construct validity, or motivation theory." },
          { band: "3–4", marks: [3, 4], descriptor: "Integrates d = 2.09 with P3 through methodological triangulation to critique Measurement construct validity and extrinsic Motivation, recommending delayed retention testing." },
        ],
        commonError:
          "Evaluating Source A and Source B in separate disconnected sentences rather than showing how P3's quote specifically invalidates what d = 2.09 appears to measure.",
      },
      {
        id: "8-hl-paper3-data-analysis-p4-q07",
        kind: "written",
        level: "HL",
        difficulty: "core",
        commandTerm: "Examine",
        guideRef: "paper3-exam-strategy",
        strategy: "Audit minor opt-out consent, household digital privacy (Responsibility), and imposed-etic scales (Perspective)",
        marks: 4,
        question:
          "A research consortium records `15`-year-olds' home smart-speaker queries in Toronto and Nairobi after sending parents an **opt-out** school email, then measures 'self-directed learning' using an untranslated North American checklist (`“I prefer solving academic problems entirely alone”`). Examine this protocol through **Responsibility** and **Perspective**.",
        hints: [
          "Under **Responsibility**, critique both the **opt-out** notice for minors (`15`) and the privacy impact of home voice recordings on non-consenting family members.",
          "Under **Perspective**, critique exporting an untranslated individualist North American item into Nairobi (**imposed-etic bias** & **Measurement** equivalence).",
        ],
        modelAnswer:
          "Under ethical **Responsibility**, relying on an **opt-out** school email violates **informed consent** for `15`-year-old minors, which ethically requires explicit **opt-in written parental consent**, age-appropriate **student assent**, and a penalty-free right to withdraw. Furthermore, recording home voice-assistant queries compromises **digital privacy and confidentiality** not only for the teenagers (whose voiceprints and personal questions can re-identify them) but also for non-consenting household members captured inadvertently. Under **Perspective**, administering an untranslated North American checklist equating self-directed learning with working 'entirely alone' commits severe **imposed-etic bias**: in more collaborative or collectivist Nairobi learning norms, seeking peer or elder dialogue signals engagement rather than low self-direction. Without **back-translation**, local piloting, and **emic** item co-design, lower Nairobi scores would reflect cultural **Measurement** distortion rather than weaker autonomy.",
        markScheme: [
          {
            point: "Critiques opt-out consent under Responsibility: 15-year-olds require opt-in parental consent, student assent, and clear right to withdraw.",
            keywords: ["opt-in", "parental consent", "assent", "withdraw"],
          },
          {
            point: "Critiques home voice-recording confidentiality/privacy risks (re-identification and recording non-consenting family members).",
            keywords: ["privacy", "confidentiality", "household", "family", "re-identify"],
          },
          {
            point: "Applies Perspective: diagnoses imposed-etic bias from exporting an individualist solo-study construct onto collaborative Nairobi norms.",
            keywords: ["imposed-etic", "individualist", "collaborative", "collectivist"],
          },
          {
            point: "Identifies linguistic/construct distortion from untranslated deployment and specifies back-translation / emic adaptation.",
            keywords: ["back-translation", "emic", "piloting", "distortion"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "Response does not reach a standard described below." },
          { band: "1–2", marks: [1, 2], descriptor: "Notes consent or translation issues briefly without naming opt-in minor assent, household privacy, or imposed-etic Perspective." },
          { band: "3–4", marks: [3, 4], descriptor: "Examines both Responsibility (opt-in minor consent + household digital privacy) and Perspective (imposed-etic bias + back-translation/emic adaptation) sharply." },
        ],
        commonError:
          "Treating an opt-out parent email as valid informed consent, or overlooking that smart speakers record non-consenting family members in private homes.",
      },
      {
        id: "8-hl-paper3-data-analysis-p4-q08",
        kind: "written",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Evaluate",
        guideRef: "paper3-exam-strategy",
        strategy: "Four-concept source audit triangulating SD divergence with P2's digital-divide quote",
        marks: 5,
        question:
          "**Mini Source Packet:**\n- **Source A (Quant, 5-day quasi-experiment):** Paid US university psychology undergraduates (`n = 55`) using an AI essay-feedback tool score `M = 76.0 (SD = 6.5)`, outperforming rural Filipino high-schoolers (`n = 55`) using paper rubrics (`M = 68.0, SD = 16.4`), two-tailed `p = 0.001, d = 0.64`.\n- **Source B (Qual, 6 Filipino interviewees):** `P2` states: *“Half of us shared one slow tablet at home, while classmates with home Wi-Fi finished quickly.”*\n\nEvaluate this source packet across **Causality**, **Bias**, **Measurement**, and **Change**.",
        hints: [
          "List every variable confounded across the two groups (**Causality**) and name the sampling distortion (**Bias**).",
          "Triangulate the Filipino cohort's huge `SD = 16.4` (over double `6.5`) with `P2`'s quote (**Measurement**), then critique the `5`-day duration (**Change**).",
        ],
        modelAnswer:
          "Although Source A reports a statistically significant, medium-to-large advantage (`8.0` points, `p = 0.001, d = 0.64`), evaluating across four Core Concepts undermines the authors' conclusion. First, under **Causality**, the quasi-experimental comparison fatally **confounds** technology format (AI vs paper) with **culture, age, educational stage** (university vs secondary), and **digital infrastructure**, making it impossible to attribute the `d = 0.64` gap to the AI tool itself. Second, under **Bias**, recruiting paid US psychology undergraduates introduces severe **WEIRD convenience sampling bias**, distorting comparisons against rural Filipino adolescents. Third, under **Measurement**, triangulating Source A with Source B explains why the Filipino cohort's dispersion (`SD = 16.4`) is more than double the US cohort's (`SD = 6.5`): `P2`'s testimony exposes a sharp **within-group digital divide** (shared slow tablets vs private home Wi-Fi), meaning the single mean (`68.0`) obscures polarized subgroups and measures unequal hardware access rather than essay skill. Fourth, under **Change**, a `5`-day trial captures only an initial **novelty effect** without testing whether writing gains persist longitudinally or survive once AI scaffolds are removed. A valid follow-up requires within-culture **random allocation** across age-matched cohorts with equalized device access over multiple weeks.",
        markScheme: [
          {
            point: "Critiques Causality: quasi-experimental design confounds AI vs paper with culture, age/education level, and infrastructure.",
            keywords: ["confound", "infrastructure", "university", "attribute"],
          },
          {
            point: "Critiques Bias: paid US psychology pool creates WEIRD convenience sampling bias.",
            keywords: ["weird", "convenience", "sampling bias"],
          },
          {
            point: "Triangulates Measurement: explains Filipino SD = 16.4 (>2× US SD = 6.5) via P2's digital-divide split, revealing hardware access confounding essay measurement.",
            keywords: ["digital divide", "subgroup", "hardware", "16.4", "polarized"],
          },
          {
            point: "Critiques Change: 5-day window captures temporary novelty rather than durable longitudinal writing retention.",
            keywords: ["novelty", "longitudinal", "persist", "durable"],
          },
          {
            point: "Synthesises a concrete methodological direction (within-culture random allocation with matched age/devices).",
            keywords: ["within-culture", "random allocation", "matched", "equalized"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "Response does not reach a standard described below." },
          { band: "1–2", marks: [1, 2], descriptor: "Notes US and Filipino students are different without engaging with SD = 16.4, P2 triangulation, or all four Core Concepts." },
          { band: "3–4", marks: [3, 4], descriptor: "Evaluates three Core Concepts with source citations, though misses SD–P2 triangulation or the 5-day Change critique." },
          { band: "5", marks: [5, 5], descriptor: "Delivers tightly triangulated evaluation across Causality, Bias, Measurement (SD = 16.4 + P2 digital divide), and Change (5-day novelty), anchored in exact source details." },
        ],
        commonError:
          "Listing generic weaknesses without linking the Filipino cohort's wide SD (16.4 vs 6.5) directly to P2's quote about uneven tablet and Wi-Fi access.",
      },
      {
        id: "8-hl-paper3-data-analysis-p4-q09",
        kind: "written",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Design",
        guideRef: "paper3-exam-strategy",
        strategy: "Full Paper 3 Q4 blueprint repairing self-selection, 6-day novelty, missing qualitative voice, ethics, and trade-off",
        marks: 6,
        question:
          "**Follow-up Design Task (extension practice):** An unseen packet found a `6`-day spike in study minutes (`d = 0.78`) when Year 12 volunteers self-selected into a public XP-leaderboard app compared with non-volunteers using a plain checklist, with no qualitative follow-up. Design and justify a **follow-up mixed-method experiment** repairing these flaws, specifying: (1) sampling and random allocation, (2) operationalized IV/DV and active control, (3) longitudinal post-removal **Change** check, (4) reflexive qualitative triangulation, (5) ethical **Responsibility**, and (6) one realistic methodological **trade-off**.",
        hints: [
          "Use an **explanatory sequential** 10-week randomized controlled trial (Phase 1 Quant → Phase 2 Qual) with an a priori power check.",
          "Include an identically styled **single-blind active control** interface, an **unrewarded post-removal** wave to test overjustification, minor ethics (`parental consent + assent`), and an honest **trade-off** (e.g., attrition or ecological realism).",
        ],
        modelAnswer:
          "To repair self-selection **Bias**, `6`-day novelty, and unexamined learner experiences, I propose a **10-week explanatory sequential mixed-method trial**.\n\n1. **Sampling & randomization:** Conduct an a priori power analysis (`80%` power, `d = 0.50`, `α = 0.05`) to recruit `N = 140` Year 12 students via **stratified random sampling** across diverse public schools (balancing gender and baseline GPA), then **randomly allocate** `70` students to each arm to eliminate volunteer bias.\n2. **Operationalized variables & active control:** Operationalize the **IV** as either a *Public XP-Leaderboard App* or a **single-blind active control** (*Identically styled Personal-Mastery App* without public rankings, neutralising expectancy bias). Operationalize the **DV** via weekly unrewarded voluntary revision minutes logged automatically plus validated delayed comprehension quizzes (`0–100`), checked for skew and analysed with **Cohen's `d`** alongside **Bonferroni-adjusted `p`-values** across waves.\n3. **Longitudinal Change phase:** Measure motivation at Baseline, Week 4, Week 8 (end of leaderboards), and **Week 10 (two weeks after XP removal)** to separate initial novelty from lasting intrinsic **Change** or **overjustification** crowding-out.\n4. **Reflexive qualitative triangulation:** Purposively select `16` participants (including high-responders and **negative cases** explaining wide SDs) for private one-to-one interviews led by an **independent researcher** (personal and epistemological reflexivity), coded **inductively** and verified via **member checking**, a time-stamped **audit trail**, and **thick description**.\n5. **Ethical Responsibility:** Secure ethics-board approval, **opt-in parental consent plus student assent**, anonymized encrypted logs, penalty-free withdrawal, and transparent post-trial debriefing (mitigating any ranking distress).\n6. **Realistic trade-off:** Running a `10`-week controlled trial strengthens **Causality** and tracks real **Change**, yet risks **longitudinal attrition** (addressed via **intention-to-treat** analysis) and slightly lowers naturalistic spontaneity compared with unmonitored home study.",
        markScheme: [
          {
            point: "Specifies powered, stratified sampling and random allocation to eliminate self-selection volunteer bias.",
            keywords: ["power analysis", "stratified", "randomly allocate", "volunteer"],
          },
          {
            point: "Operationalizes IV (leaderboard vs single-blind active control interface) and DV (verified revision logs + comprehension test + d/Bonferroni stats).",
            keywords: ["single-blind", "active control", "comprehension", "bonferroni"],
          },
          {
            point: "Builds a multi-week longitudinal timeline including an unrewarded post-removal wave testing novelty vs overjustification Change.",
            keywords: ["week 10", "post-removal", "overjustification", "removal"],
          },
          {
            point: "Integrates Phase 2 reflexive qualitative triangulation (purposive/negative cases, independent private interviews, inductive coding, member checking/audit trail).",
            keywords: ["negative cases", "independent", "member checking", "audit trail"],
          },
          {
            point: "Details minor ethical Responsibility (opt-in parental consent + student assent, encrypted logs, withdrawal, debriefing).",
            keywords: ["parental consent", "assent", "encrypted", "debriefing"],
          },
          {
            point: "Evaluates a realistic methodological trade-off (e.g., longitudinal attrition + intention-to-treat, or internal vs ecological validity).",
            keywords: ["attrition", "intention-to-treat", "spontaneity", "trade-off"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "Response does not reach a standard described below." },
          { band: "1–2", marks: [1, 2], descriptor: "Proposes a vague follow-up ('use more students for longer') lacking concrete operationalization, controls, qualitative rigour, or ethics." },
          { band: "3–4", marks: [3, 4], descriptor: "Designs a coherent randomized longitudinal follow-up with ethics, though misses active control blinding, post-removal overjustification check, qualitative trustworthiness, or a trade-off." },
          { band: "5–6", marks: [5, 6], descriptor: "Delivers an exemplary Q4 mixed-method blueprint addressing powered stratified randomization, single-blind active control, post-removal Change, reflexive qualitative triangulation, minor Responsibility, and a realistic trade-off." },
        ],
        commonError:
          "Writing 'use a bigger sample and interview some people' without operationalizing an active control condition, a post-removal wave for overjustification, or an honest trade-off.",
      },
      {
        id: "8-hl-paper3-data-analysis-p4-q10",
        kind: "written",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Evaluate",
        guideRef: "paper3-exam-strategy",
        strategy: "Full 3-source mixed-method synthesis across Measurement, Causality, qualitative Bias/trustworthiness, and Perspective",
        marks: 6,
        question:
          "**Full Paper 3 Source Packet:**\n- **Source A (Quant, cross-sectional survey, `N = 120` Osaka, `N = 120` Amsterdam):** Overall correlation between daily social-comparison app use and academic self-efficacy is `r = −0.30, p < 0.001`. Group self-efficacy (`0–100`): Osaka `M = 62.0, Median = 61.5, SD = 14.2`; Amsterdam `M = 64.5, Median = 64.0, SD = 6.8` (two-tailed `p = 0.08, d = 0.22`).\n- **Source B (Qual, 8 Amsterdam focus-group students moderated by the school counsellor):** Six describe mild distraction; two (`P5, P8`) report intense nocturnal comparison anxiety, but the counsellor probes only positive coping strategies and drops `P5` and `P8` from the final report.\n- **Source C (Method):** English survey independently back-translated into Japanese and Dutch; convenience recruitment from one urban school per city.\n\nSynthesise and evaluate this source packet across **Measurement**, **Causality**, **Bias** (including qualitative trustworthiness), and **Perspective**.",
        hints: [
          "Compute `r²` for `r = −0.30` (`9%` shared, `91%` unexplained), check symmetry (`Mean ≈ Median`), contrast Osaka's `SD = 14.2` against Amsterdam's `SD = 6.8`, and interpret `p = 0.08, d = 0.22` without claiming 'zero difference'.",
          "Audit Source B using **personal & epistemological reflexivity** (school counsellor + focus group) and **negative-case deletion** (`P5, P8`), then balance Source C's **back-translation** strength against urban convenience limits (**Perspective**).",
        ],
        modelAnswer:
          "Synthesising Sources A, B, and C exposes nuanced statistical and qualitative tensions across four Core Concepts. First, under **Measurement**, while `r = −0.30` reaches `p < 0.001` due to `N = 240`, squaring `r` reveals only **`9%` shared variance** (`r² = 0.09`), leaving **`91%`** of self-efficacy differences driven by other factors. Both cities show roughly symmetric distributions (`62.0 ≈ 61.5`; `64.5 ≈ 64.0`), and the `2.5`-point cross-cultural gap (`p = 0.08, d = 0.22`) **fails to reject `H₀`** with only a small effect — though Osaka's dispersion (`SD = 14.2`) is more than twice Amsterdam's (`SD = 6.8`), signalling pronounced within-city heterogeneity that Source B never investigated because zero Osaka learners were interviewed. Second, under **Causality**, the cross-sectional survey design cannot distinguish whether social-comparison apps erode self-efficacy, whether low-efficacy teens scroll more (**reverse directionality**), or whether **third variables** (exam pressure, sleep deficit) drive both. Third, under **Bias** and qualitative trustworthiness, Source B suffers from **personal reflexivity** bias (the school counsellor's authority triggering social desirability) and **epistemological reflexivity** limits (peer focus groups discouraging vulnerable anxiety disclosures). Crucially, steering probes toward positive coping and deleting `P5` and `P8` abandons **negative-case analysis** through **confirmation bias**, severely compromising **credibility** and **confirmability**. Fourth, under **Perspective**, Source C displays a genuine linguistic strength — independent **back-translation** helping protect cross-cultural construct equivalence — yet sampling only one urban convenience school per city limits **transferability** beyond affluent urban youth and leaves Osaka's wide `SD = 14.2` culturally unexplained without emic Japanese interviews.",
        markScheme: [
          {
            point: "Evaluates Measurement via r² = 9% shared variance (91% unexplained) alongside symmetric distributions and failing to reject H₀ at p = 0.08 (small d = 0.22).",
            keywords: ["9%", "91%", "symmetric", "fail", "0.22"],
          },
          {
            point: "Highlights Osaka's wide SD = 14.2 (>2× Amsterdam's SD = 6.8) and notes Source B's omission of Osaka qualitative voices leaves that heterogeneity unexplained.",
            keywords: ["14.2", "twice", "heterogeneity", "zero osaka", "no osaka"],
          },
          {
            point: "Critiques Causality: cross-sectional correlation cannot exclude reverse directionality or third variables (exam pressure, sleep).",
            keywords: ["reverse", "third variable", "sleep", "cross-sectional"],
          },
          {
            point: "Audits Source B reflexivity Bias: counsellor power asymmetry (personal) and public focus-group conformity (epistemological).",
            keywords: ["personal reflexivity", "epistemological reflexivity", "social desirability", "authority"],
          },
          {
            point: "Critiques deleting P5 & P8 as discarding negative-case analysis (confirmation bias), undermining qualitative credibility and confirmability.",
            keywords: ["negative-case", "confirmation bias", "credibility", "confirmability"],
          },
          {
            point: "Weighs Perspective evenly: credits independent back-translation as a cross-cultural strength while critiquing single urban convenience schools' transferability limits.",
            keywords: ["back-translation", "transferability", "convenience", "emic"],
          },
        ],
        markbands: [
          { band: "0", marks: [0, 0], descriptor: "Response does not reach a standard described below." },
          { band: "1–2", marks: [1, 2], descriptor: "Summarises parts of Sources A–C with generic critiques and minimal numerical or trustworthiness precision." },
          { band: "3–4", marks: [3, 4], descriptor: "Integrates r² or SD differences with Source B's bias accurately, though omits one Core Concept, back-translation balance, or reflexivity distinction." },
          { band: "5–6", marks: [5, 6], descriptor: "Synthesises all three sources incisively across Measurement (r² = 9%, SD = 14.2 vs 6.8, p = 0.08), Causality, qualitative Bias/reflexivity/negative-case deletion, and balanced cultural Perspective." },
        ],
        commonError:
          "Overlooking Source C's genuine strength (independent back-translation), failing to square r = −0.30 into 9% shared variance, or missing that zero Osaka students were interviewed despite Osaka having twice the SD.",
      },
    ],
  },
];

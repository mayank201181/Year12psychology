# Null Hypothesis — IB DP Psychology Sitcom Bible

## Show Premise
**Null Hypothesis** is a mockumentary comedy set in **IB Psych Seminar P1** (IB Diploma Psychology Research Seminar (Biological, Cognitive, Sociocultural & Research), Singapore). Five recurring characters — two humans and three animated subject props — turn every topic of **IB DP Psychology** into a crisp, memorable, exam-accurate episode.

## Cast & Voices (Kokoro TTS)
| Key | Display Name | Voice | Role |
|---|---|---|---|
| `maya12` | MAYA KOH, 17 | `af_bella` | IB Psychology HL student · Claims a correlational study proves causation. |
| `dr_bose` | DR BOSE | `bf_emma` | IB Psychology Lead · Connects named empirical studies to Paper 1/2/3. |
| `synapse` | SYNAPSE | `am_puck` | Biological-approach orb · Guards localisation, neuroplasticity & hormones. |
| `schema` | SCHEMA | `bm_george` | Cognitive-approach card · Audits memory models, biases & thinking. |
| `method` | METHOD | `af_sky` | Research-design shield · Checks Paper 3 ethics, validity & sampling. |
| `narr` | Narrator | `af_heart` | Crisp documentary narrator framing scenes and transitions. |

## Editorial & Technical Rules
1. **Source of truth:** Every definition, equation, case study, quotation, or exam trap MUST come strictly from this topic's own `guide.ts` (or `lib/topics/<topic>.ts` for `Y11Science`).
2. **Arithmetic & quotations:** Every number and sign spoken aloud MUST match the displayed working; every quotation inside quotes MUST be verbatim from `guide.ts` (use `…` for omissions).
3. **Explain technical terms on first use** clearly for the target year group.
4. **No single `*` italics or backticks** in `cap` or SVG card strings (`**bold**` only). End `META["dek"]` with `— {chapters} scenes.`.
5. **Kit registration:** Set `META["kit"] = ["sitcom", "ibpsy"]`.

## Visual Kit (`lessons/engine/ibpsy.js`)
- `ibpsyDirector(S)` — Mockumentary director (`d.add`, `d.who`, `d.shot`, `d.mood`, `d.look`, `d.lower`, `d.pop`, `d.shake`, `d.upd`).
- `ibpsyTitle(parent, epLine)` — Cold-open / title card for **NULL HYPOTHESIS**.
- `ibpsyRoom(parent)` & `ibpsyStageBg(parent)` — Primary classroom/studio set and spotlight stage.
- `ibpsyCast(parent, kind, o)` — Animated cast puppets (`maya12, dr_bose, synapse, schema, method`).
- `ibpsyCard`, `ibpsySteps`, `ibpsyCompare`, `ibpsyStamp`, `ibpsyQuizScene(S, o)`.

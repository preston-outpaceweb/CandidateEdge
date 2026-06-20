# Research capture — agent trace mining for the OD-2 pipeline

Goal: run real company-research passes in Claude Code with **production-like tools**
(Serper + EDGAR + fetch), capture the full tool-call traces, then mine them to design
the deterministic **Step Functions + Lambda** research pipeline (OD-2 in `../03-PRD.md`).

The principle we're validating: the LLM should only be called for genuinely cognitive
work (extraction, summarization, synthesis); the "walking" of Serper/EDGAR/fetch is
mechanical and becomes plain Lambda code.

## Setup

1. `cp .env.example .env` and add your `SERPER_API_KEY`.
2. Fill in `companies.tsv` — one real company per archetype (keep the TAB separators).
3. Make scripts executable (one-time): `chmod +x run-capture.sh tools/*.sh`

## The archetypes (a data-availability gradient)

Each row exercises a different conditional branch of the pipeline:

| archetype | what it probes | branch |
|---|---|---|
| `fortune500` | data overload, SEC filer | EDGAR-heavy + dedup/recency ranking |
| `series_d`   | private but well-covered | no-EDGAR, news + site heavy |
| `series_a`   | sparse, founder-led | degraded coverage, more estimates |
| `angel`      | almost no structured data | very-thin, heavy "won't guess" |
| `stealth`    | nothing public | **thin-data fallback** (trust path) |

Pick **real, findable** companies. For `fortune500`, the prompts force tool-grounded,
as-of-today facts so Claude can't just answer from memory and hand you an empty trace.

## Run

```bash
./run-capture.sh --dry-run   # list the ~36 cells, run nothing
./run-capture.sh             # execute (resumable: existing non-empty captures are skipped)
```

Each cell is a fresh `claude -p` session (independent traces). Output lands in
`captures/<runid>.jsonl` as a stream of events (assistant text, tool_use, tool_result).

### The matrix (~36 runs)

- **whole-dossier**: 5 archetypes × 2 paraphrases × 2 repeats = 20 → orchestration & sequencing
- **deep-dives** (`DEEPDIVE_ARCHES`, default `fortune500 series_a`): 4 divergent sections
  (financials, news, competitors, leadership) × 2 archetypes × 2 repeats = 16 → per-section detail

Two variance axes, on purpose:
- **paraphrase** (p1/p2) — same intent, different wording → intent robustness
- **repeat** (r1/r2) — identical prompt → the agent's nondeterminism = where we CANNOT
  hardcode and need a heuristic or a thin planner step

## Tools (the production-like surface)

| script | maps to pipeline step |
|---|---|
| `tools/serper.sh search\|news "q" [n]` | DiscoverSources (Serper discovery) |
| `tools/edgar.sh cik\|filings\|facts <ticker>` | financials = EDGAR source of truth |
| `tools/fetch.sh "<url>" [maxchars]` | FetchSources (fetch/scrape) |

## Next: analysis (done after captures exist)

Point me at `captures/` and I'll produce, per section and per archetype:
- the canonical tool-call DAG, the deterministic-vs-cognitive split,
- query templates lifted from the real Serper args,
- the archetype branch table, and a variance map (stable → hardcode, unstable → planner),
- all mapped onto the Step Functions states.

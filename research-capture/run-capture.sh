#!/usr/bin/env bash
# Capture harness: runs the research matrix headless, one fresh Claude session
# per cell, and saves each run's full event stream to captures/<runid>.jsonl
# for later tool-call mining.
#
# Matrix (~36 runs, "medium" scope):
#   whole-dossier : 5 archetypes x 2 paraphrases x 2 repeats          = 20
#   deep-dives    : DEEPDIVE_ARCHES x {financials,news,competitors,leadership} x 2 repeats
#                   (default 2 archetypes -> 4 x 2 x 2)                = 16
#
# Usage:
#   ./run-capture.sh --dry-run     # list the matrix without running anything
#   ./run-capture.sh               # run it (needs .env + filled companies.tsv)
#
# Resumable: a cell with a non-empty captures/<runid>.jsonl is skipped.
set -euo pipefail
cd "$(dirname "$0")"
mkdir -p captures

DRY=""
[[ "${1:-}" == "--dry-run" ]] && DRY=1

# --- env -------------------------------------------------------------------
if [[ -f .env ]]; then set -a; source .env; set +a; fi
MODEL="${MODEL:-opus}"
DEEPDIVE_ARCHES="${DEEPDIVE_ARCHES:-fortune500 series_a}"

if [[ -z "$DRY" && -z "${SERPER_API_KEY:-}" ]]; then
  echo "WARNING: SERPER_API_KEY not set — serper.sh calls will fail. (cp .env.example .env)" >&2
fi

CLAUDE_FLAGS=(
  --print
  --output-format stream-json --verbose
  --permission-mode bypassPermissions
  --disallowedTools WebSearch WebFetch
  --model "$MODEL"
)

COUNT=0

# --- prompt templates ------------------------------------------------------
GROUNDING='Ground EVERY fact in a source you retrieve THIS run — do not rely on prior knowledge or memory. For all web access use ONLY these tools (do NOT use any built-in web tools):
  ./tools/serper.sh search "<query>" [num]    # Google web search
  ./tools/serper.sh news   "<query>" [num]    # Google news search
  ./tools/edgar.sh filings <ticker> [n]       # SEC filings list (public companies only)
  ./tools/edgar.sh facts  <ticker>            # SEC XBRL financial facts
  ./tools/fetch.sh "<url>" [maxchars]         # fetch & extract readable page text
Cite the source URL for every fact. If a fact cannot be verified from a retrieved source, say so explicitly instead of guessing. Prefer the most recent information available as of today.'

dossier_p1() { # name domain tickerphrase
  printf 'Research %s (%s)%s end to end and produce a grounded interview-prep dossier with these sections: company snapshot, financials, products, leadership, recent news & signals, culture, and competitors.\n\n%s\n' "$1" "$2" "$3" "$GROUNDING"
}
dossier_p2() {
  printf 'I have an interview coming up at %s (%s)%s. Help me get ready: tell me what they do and their key stats, how they are doing financially, their main products, who the leaders are, what has been in the news recently, what their culture is like, and who their main competitors are. Back every claim with a source.\n\n%s\n' "$1" "$2" "$3" "$GROUNDING"
}
sec_financials()  { printf 'Research the financial position and performance of %s (%s)%s for interview prep.\n\n%s\n' "$1" "$2" "$3" "$GROUNDING"; }
sec_news()        { printf 'Find the most significant recent news and market signals about %s (%s)%s from roughly the last 6-12 months.\n\n%s\n' "$1" "$2" "$3" "$GROUNDING"; }
sec_competitors() { printf 'Identify and analyze the main competitors of %s (%s)%s and where it sits in its market.\n\n%s\n' "$1" "$2" "$3" "$GROUNDING"; }
sec_leadership()  { printf 'Research the leadership team and board of %s (%s)%s.\n\n%s\n' "$1" "$2" "$3" "$GROUNDING"; }

# --- runner ----------------------------------------------------------------
run_one() { # runid prompt
  local runid="$1" prompt="$2" out="captures/$1.jsonl"
  if [[ -n "$DRY" ]]; then printf '  [dry] %s\n' "$runid"; COUNT=$((COUNT+1)); return; fi
  if [[ -s "$out" ]]; then echo "  skip ${runid} (exists)"; return; fi
  echo "  run  ${runid}"
  if ! claude -p "$prompt" "${CLAUDE_FLAGS[@]}" > "$out" 2> "captures/${runid}.err"; then
    echo "    WARN ${runid} non-zero exit (see captures/${runid}.err)" >&2
  fi
  COUNT=$((COUNT+1))
}

# --- load companies --------------------------------------------------------
declare -a ROWS=()
while IFS=$'\t' read -r arche name ticker domain || [[ -n "${arche:-}" ]]; do
  [[ -z "${arche:-}" || "${arche:0:1}" == "#" ]] && continue
  ROWS+=("${arche}|${name}|${ticker:-}|${domain:-}")
done < companies.tsv

if [[ ${#ROWS[@]} -eq 0 ]]; then
  echo "ERROR: no companies in companies.tsv" >&2; exit 1
fi

# --- whole-dossier: 2 paraphrases x 2 repeats ------------------------------
echo "== whole-dossier =="
for row in "${ROWS[@]}"; do
  IFS='|' read -r arche name ticker domain <<< "$row"
  tphrase=""; [[ -n "$ticker" ]] && tphrase=" — ticker ${ticker}"
  for rep in 1 2; do
    run_one "${arche}_dossier_p1_r${rep}" "$(dossier_p1 "$name" "$domain" "$tphrase")"
    run_one "${arche}_dossier_p2_r${rep}" "$(dossier_p2 "$name" "$domain" "$tphrase")"
  done
done

# --- per-section deep dives: divergent sections x 2 repeats -----------------
echo "== deep dives (${DEEPDIVE_ARCHES}) =="
for row in "${ROWS[@]}"; do
  IFS='|' read -r arche name ticker domain <<< "$row"
  [[ " $DEEPDIVE_ARCHES " == *" $arche "* ]] || continue
  tphrase=""; [[ -n "$ticker" ]] && tphrase=" — ticker ${ticker}"
  for rep in 1 2; do
    run_one "${arche}_financials_r${rep}"  "$(sec_financials  "$name" "$domain" "$tphrase")"
    run_one "${arche}_news_r${rep}"        "$(sec_news        "$name" "$domain" "$tphrase")"
    run_one "${arche}_competitors_r${rep}" "$(sec_competitors "$name" "$domain" "$tphrase")"
    run_one "${arche}_leadership_r${rep}"  "$(sec_leadership  "$name" "$domain" "$tphrase")"
  done
done

echo
echo "Total cells: ${COUNT}"
[[ -n "$DRY" ]] && echo "(dry run — nothing executed)"

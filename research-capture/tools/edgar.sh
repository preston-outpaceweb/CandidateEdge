#!/usr/bin/env bash
# SEC EDGAR tool for research-capture runs. No API key needed, but the SEC
# requires a descriptive User-Agent with a contact email (set SEC_USER_AGENT).
# Mirrors the production "financials = EDGAR source of truth" path.
#
# Usage:
#   tools/edgar.sh cik     <ticker>           -> resolve ticker -> 10-digit CIK
#   tools/edgar.sh filings <ticker> [count]   -> recent filings (date, form, url)
#   tools/edgar.sh facts   <ticker>           -> XBRL company facts (financials JSON)
set -euo pipefail

UA="${SEC_USER_AGENT:-CandidateEdge Research dinova.preston@gmail.com}"
MODE="${1:-}"
TICKER="${2:-}"
COUNT="${3:-15}"

if [[ -z "$MODE" || -z "$TICKER" ]]; then
  echo "Usage: edgar.sh <cik|filings|facts> <ticker> [count]" >&2
  exit 2
fi

get() { curl -sS --max-time 30 -H "User-Agent: ${UA}" "$1"; }

CIK="$(get 'https://www.sec.gov/files/company_tickers.json' | python3 -c '
import json, sys
t = sys.argv[1].upper()
for v in json.load(sys.stdin).values():
    if v["ticker"].upper() == t:
        print("%010d" % v["cik_str"]); break
' "$TICKER")"

if [[ -z "${CIK}" ]]; then
  echo "ERROR: no CIK found for ticker '${TICKER}' (private company / not an SEC filer?)" >&2
  exit 3
fi

case "$MODE" in
  cik)
    echo "$CIK"
    ;;
  filings)
    get "https://data.sec.gov/submissions/CIK${CIK}.json" | python3 -c '
import json, sys
n = int(sys.argv[1])
d = json.load(sys.stdin)
print("Company:", d.get("name"), "| CIK:", d.get("cik"))
r = d["filings"]["recent"]
cik = str(int(d["cik"]))
rows = list(zip(r["form"], r["filingDate"], r["accessionNumber"], r["primaryDocument"]))
for form, date, acc, doc in rows[:n]:
    acc2 = acc.replace("-", "")
    print("%s\t%s\thttps://www.sec.gov/Archives/edgar/data/%s/%s/%s" % (date, form, cik, acc2, doc))
' "$COUNT"
    ;;
  facts)
    get "https://data.sec.gov/api/xbrl/companyfacts/CIK${CIK}.json"
    echo
    ;;
  *)
    echo "ERROR: mode must be cik|filings|facts" >&2
    exit 2
    ;;
esac

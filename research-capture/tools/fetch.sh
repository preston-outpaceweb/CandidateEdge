#!/usr/bin/env bash
# Fetch a URL and extract readable text. Dependency-free (curl + python3 stdlib).
# Mirrors the production "fetch/scrape result URLs" step.
#
# Usage:
#   tools/fetch.sh "https://example.com/page" [maxchars]
set -euo pipefail

URL="${1:-}"
MAXCHARS="${2:-12000}"
UA="${FETCH_USER_AGENT:-Mozilla/5.0 (CandidateEdge Research)}"

if [[ -z "$URL" ]]; then
  echo "Usage: fetch.sh <url> [maxchars]" >&2
  exit 2
fi

curl -sSL --max-time 30 -A "$UA" "$URL" | python3 -c '
import sys, re
from html.parser import HTMLParser

class Extract(HTMLParser):
    SKIP = ("script", "style", "noscript", "svg")
    def __init__(self):
        super().__init__()
        self.out = []
        self.skip = 0
    def handle_starttag(self, tag, attrs):
        if tag in self.SKIP:
            self.skip += 1
    def handle_endtag(self, tag):
        if tag in self.SKIP and self.skip > 0:
            self.skip -= 1
    def handle_data(self, data):
        if not self.skip:
            t = data.strip()
            if t:
                self.out.append(t)

p = Extract()
p.feed(sys.stdin.read())
text = "\n".join(p.out)
text = re.sub(r"\n{3,}", "\n\n", text)
text = re.sub(r"[ \t]{2,}", " ", text)
print(text[: int(sys.argv[1])])
' "$MAXCHARS"
echo

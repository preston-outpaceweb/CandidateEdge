# Recon

## An interview-prep tool — feasibility, market & product design

<div class="lead">Turn a job posting into a cited, interview-ready briefing: what the company does, who they compete with, and a 30‑60‑90 plan you can actually present.</div>

*Working name "Recon" · 2026-06-19*

---

## The concept

<style>
.ask{margin-top:1.5em;padding-top:.7em;border-top:1px dashed var(--border-strong);color:var(--muted);font-size:.92rem;line-height:1.6;}
.ask .ask-tag{display:inline-block;background:rgba(204,122,92,.16);border:1px solid rgba(204,122,92,.35);border-radius:999px;padding:.05em .65em;font-size:.72em;letter-spacing:.06em;text-transform:uppercase;color:#e0a382;margin-right:.55em;vertical-align:middle;}
</style>

<div class="cols">
<div>

For a **specific target company**, do three things job seekers do by hand today:

- **Company research** — a deep, current dossier
- **Competitive research** — rivals, market position, industry
- **Presentation** — a deck / 30‑60‑90 plan they can study *or* present

</div>
<div>

<div class="card">

**The promise no competitor makes**

Every fact is **sourced**, and Recon **declines to state what it can't verify**.

*"We won't fabricate the financials you'll quote in the room."*

</div>

</div>
</div>

<div class="ask">
<span class="ask-tag">Ask in the room</span> "Which of the three pillars is hardest to make trustworthy?" · "Is 'won't fabricate' a paid feature or just table stakes?"
</div>

---

## TL;DR verdict

<div class="cols">
<div>

**Viable — but narrow it.**

- The broad "research any company + make a deck" tool is a **thin wrapper** — reproducible today with Perplexity/ChatGPT (~$20/mo) + Gamma
- No moat; an easy feature-add for funded incumbents (Teal, Final Round AI)

</div>
<div>

**Win the high-stakes presentation interview**

- Senior **sales · consulting · exec · product** roles
- A presentation is **required**, anxiety is high, comp stakes ($150k+) justify paying
- Price the **episode**, not a subscription
- **Trust** (citations) is the only real moat

</div>
</div>

<div class="ask">
<span class="ask-tag">Ask in the room</span> "What's the narrowest wedge we can win before incumbents copy it?" · "How fast could Final Round AI bolt this on?"
</div>

---

# Part 1 — Market & Feasibility

---

## The opportunity is large and rising

<div class="cols">
<div>

**Top of funnel**

- US hires ~5.1–5.5M/month (~60M+/yr)
- Quits ~3.2M/month — actively interviewing
- ~28% of global workers likely to switch within 12 months

**Niche market (vendor estimates, ranges)**

- "Interview Prep Tool" market ≈ $1.2–2.5B, ~9–12% CAGR

</div>
<div>

**Demand tailwinds**

- 500k+ US tech layoffs since 2022
- Longer (~5 mo), more crowded searches
- ~70% of job seekers already use GenAI to research companies — you ride an existing habit
- LLM inference cost falling ~10–50×/yr — your unit economics improve over time

</div>
</div>

<div class="ask">
<span class="ask-tag">Ask in the room</span> "Which tailwind survives a tighter hiring market?" · "Does riding the GenAI habit help us or commoditize us?"
</div>

---

## The competition is siloed

**No single product owns all three pillars — and the competitive-research pillar for candidates is essentially empty.**

| Category | Players | Price |
|---|---|---|
| Free company "cheat sheet" | EarnBetter | Free |
| Live interview copilots | Final Round AI, LockedIn AI, interviews.chat | $19–$148/mo |
| Practice / delivery coaching | Yoodli, Huru, Big Interview | $8–$25/mo (BI ~$299 lifetime) |
| Resume / ATS / trackers | Jobscan, Teal, Kickresume, Careerflow | $13/wk–$50/mo |
| Deck generators (about *you*) | AiPPT, WinTheView, Gamma | $0–$25/mo |
| The real substitute | ChatGPT / Claude / Perplexity (DIY) | ~$20/mo |

<div class="ask">
<span class="ask-tag">Ask in the room</span> "Which silo expands into ours first?" · "Is 'owns all three pillars' a moat or just a roadmap?"
</div>

---

## Where the white space is

<div class="cols">
<div>

- **Nobody bundles** company + competitive + presentation into one candidate deliverable
- **Competitive research is empty** — only ClickUp even frames it, and outputs notes, not a deck
- **Existing company research is shallow** (EarnBetter = "the basics," free)

</div>
<div>

- **Deck tools make slides about *you*** — not research-backed company/competitor decks
- **30‑60‑90 generators "invent" specifics** — none grounded in real research
- **The real rival is general AI** — beat it on workflow, polish, and *verifiable accuracy*

</div>
</div>

<div class="ask">
<span class="ask-tag">Ask in the room</span> "Why has no one filled the competitive-research gap yet?" · "Empty because it's hard, or because demand is thin?"
</div>

---

## Price points

<div class="cols">
<div>

**What the market charges**

- Dominant band: **~$20–$50/mo**
- General-AI substitutes anchor the ceiling at **~$20/mo**
- "Interview sprint" bursts are real & growing — Teal **$13/wk**, Careerflow **$8.99/wk**
- Pure lifetime deals rare; freemium near-universal

</div>
<div>

**Recommended packaging — price the episode**

- **Free** first dossier (preview / locked export)
- **~$19** per-Prep unlock · **3-pack ~$39**
- **~$15/week** Interview Sprint for active searchers
- Credits under the hood; **B2B2C** bundles (bootcamps, MBA career centers, outplacement) for distribution + retention

</div>
</div>

<div class="ask">
<span class="ask-tag">Ask in the room</span> "Do we anchor under the $20/mo AI line, or above it on trust?" · "Will B2B2C channels accept the per-seat math?"
</div>

---

## Willingness to pay fits a per-interview price

<div class="cols">
<div>

**People already pay per interview**

- Harris/Indeed: **84%** spent money prepping
- ~50% under $100 · ~30% $100+ · 7% $200+
- "Reverse recruiting" for execs: **$1,500–$15,000**
- Resume writers $200–$700; coaching $80–$300/hr

</div>
<div>

**But the need is one-and-done**

- Spend is **spiky & seasonal** (Jan hiring surge)
- AI apps churn worst-in-class — **~21% annual retention**; ~72% of annual subs cancel in year 1
- → transactional + sprint pricing, not long subscriptions

</div>
</div>

<div class="ask">
<span class="ask-tag">Ask in the room</span> "How do we reach the $200+ segment without scaring the $100 one?" · "What turns a free dossier into a paid unlock?"
</div>

---

## Risks, ranked

<div class="cols">
<div>

1. **No moat / commoditization** — free DIY substitutes; trivial feature-add for incumbents; thin-wrapper margins ~40%
2. **Churn / one-and-done** — episodic need + worst-in-class AI retention makes individual LTV brittle

</div>
<div>

3. **Accuracy & legal** — facts hallucinate 10–50%+; one wrong figure kills trust. Data sourcing minefield:

   - ✅ SEC EDGAR (free, safe)
   - 💲 news APIs $50–$1,750/mo · Crunchbase ~$20k+/yr
   - ⛔ Glassdoor / LinkedIn scraping — ToS/legal risk

</div>
</div>

<div class="ask">
<span class="ask-tag">Ask in the room</span> "Which risk kills the company vs. just dents margin?" · "What's our answer when an incumbent ships this for free?"
</div>

---

## Strategic recommendation

<div class="card">

Build a **vertical, per-interview presentation builder** for senior **sales / consulting / exec / product** candidates — **RAG-grounded with visible citations** for trust, **priced transactionally**, and **distributed through B2B2C channels** to escape churn.

</div>

- **Wedge feature:** the research-backed **competitive map + 30‑60‑90 plan + deck** — the one thing no competitor delivers
- **Moat, built deliberately:** grounding + citations + "decline if unsupported" → B2B2C distribution → proprietary outcome data
- **First vertical:** **sales** (the 30‑60‑90 plan is the most-required deliverable)

<div class="ask">
<span class="ask-tag">Ask in the room</span> "Why sales first, not consulting?" · "What proves the wedge in the first 90 days?"
</div>

---

# Part 2 — The Product

---

## Who it's for

| Persona | Need | Why they pay |
|---|---|---|
| **Senior sales** (AE/AM/VP) | 30‑60‑90 territory/pipeline plan to present | Required deliverable; high comp |
| **Consulting / strategy** | Company + competitor analysis, case-deck finals | Presentation round is structural |
| **Senior PM / CPO** | Product teardown + competitive landscape | ~70% of senior-product roles present |
| **Exec / leadership** | Board-grade brief + first-90-days narrative | High anxiety, high comp, zero error tolerance |
| *General candidate* | Solid pre-interview brief + likely questions | Convenience over DIY — the freemium funnel |

<div class="ask">
<span class="ask-tag">Ask in the room</span> "Which persona reaches a first paid Prep fastest?" · "Is the general candidate a funnel or a distraction?"
</div>

---

## Design language — "Claude design"

<div class="cols">
<div>

Calm, warm, typographic, **citation-forward** — a document, not a noisy dashboard.

- Warm off-white paper (`#FAF9F6`), ink text, one restrained clay accent (`#CC7A5C`)
- Serif for briefing content, clean sans for UI
- Roomy single-column reading view; left nav rail, right sources rail
- Plain, confident voice — no hype
- **Secondary signature** — the *"Ask in the room" footer* (see the bottom of every slide): 1–2 grounded questions, same restrained cited style; clay eyebrow + hairline rule, presenter-facing

</div>
<div>

<div class="card">

**Signature element — the citation chip**

Every claim carries a superscript source chip; hover reveals source + date.

Unverifiable claims get a dotted underline: *"confirm before you rely on this."*

This visible-trust treatment **is the brand.**

</div>

</div>
</div>

<div class="ask">
<span class="ask-tag">Ask in the room</span> "Does citation-forward design slow the research run?" · "Where does 'calm' fight 'show me value now'?"
</div>

---

## Information architecture

```mermaid
flowchart LR
  Home["Home / My Preps"] --> Prep["Prep workspace (per company+role)"]
  Prep --> Dossier["Company Dossier"]
  Prep --> Comp["Competitive Landscape"]
  Prep --> Fit["Your Fit"]
  Prep --> Q["Likely Questions"]
  Prep --> Ask["Questions to Ask"]
  Prep --> Plan["30-60-90 Plan"]
  Prep --> Deck["Presentation"]
  Prep --> Practice["Practice (phase 2)"]
  Dossier --> Sources["Sources (audit)"]
  Comp --> Sources
  Home --> Billing["Account / Billing"]
```

The **Prep** is the core object — one workspace per target company+role, sharing a single grounded research base.

<div class="ask">
<span class="ask-tag">Ask in the room</span> "Which screen can v1 drop without breaking the wedge?" · "Where in this tree do users fall out?"
</div>

---

## The core workflow

```mermaid
flowchart LR
  A["New Prep"] --> B["Paste JD + inputs"]
  B --> C["Grounded research run"]
  C --> D["Company Dossier (cited)"]
  D --> E["Competitive map + SWOT"]
  E --> F["Your Fit"]
  F --> G["Likely Questions"]
  G --> Ga["Questions to Ask"]
  Ga --> H["30-60-90 Plan"]
  H --> I["Presentation"]
  I --> J["Export / Practice"]
```

<div class="ask">
<span class="ask-tag">Ask in the room</span> "Which step is riskiest for trust?" · "Can a user feel value before paying?"
</div>

---

## Screen — New Prep (the front door)

<div class="cols">
<div>

**Purpose**

One focused screen, not a long wizard. Paste a posting, get a briefing.

**Primary input**

- Company (autocomplete → ticker/domain)
- Role / title
- **Job description** (big paste field — tunes everything)

</div>
<div>

**Progressively disclosed**

- Résumé upload · interview date
- Interviewer name(s) / LinkedIn
- Interview type (sales / case / product / exec)
- "Do you need to present?" toggle

**CTA:** *Build my briefing*
**Micro-trust line:** *"We only use sources we can cite."*

</div>
</div>

<div class="ask">
<span class="ask-tag">Ask in the room</span> "Is the JD alone enough to tune everything?" · "What's the minimum input for a credible first dossier?"
</div>

---

## Screen — Research run (the trust-builder)

<div class="cols">
<div>

**Don't hide this** — it's where perceived value is created. ~60–120s of live streaming.

- Running log of sources: *"Reading FY2025 10‑K…", "Scanning last 30 days of news…", "Mapping competitors…"*

</div>
<div>

- Progress checklist: Snapshot · Financials · Products · Leadership · News · Competitors · Questions · Plan
- Each completes with a source count (*"Snapshot ✓ · 6 sources"*)
- Honest if data is thin: *"Limited public financials — estimates marked clearly"*

</div>
</div>

<div class="ask">
<span class="ask-tag">Ask in the room</span> "Does streaming sources build trust or expose thin data?" · "What do we show when there are no filings?"
</div>

---

## Screen — Company Dossier (the heart)

<div class="cols">
<div>

Document-feel reading view · left-rail tabs · right-rail **Sources** panel. Tabs:

- **Snapshot** — what they do, size, stage, key numbers
- **Financials** — public via EDGAR; private = labeled estimates
- **Products & business model**
- **Leadership & org**

</div>
<div>

- **Recent news & signals** — last 30–90 days, dated + sourced, *"talk about this"* tags
- **Culture** — grounded, conservative, caveated (no scraped review prose)

**Everywhere:** highlight → *add to plan / add to deck*; per-fact *flag / correct*; *regenerate section*

</div>
</div>

<div class="ask">
<span class="ask-tag">Ask in the room</span> "Which tab do candidates actually quote in the room?" · "How conservative should the culture section be?"
</div>

---

## Screen — Competitive Landscape (the differentiator)

<div class="cols">
<div>

The thing no competitor delivers for candidates.

- **Positioning map** — 2×2 plotting target vs. rivals
- **Rival cards** — 3–6 competitors: one-liner, how they differ, where target wins/loses (cited)

</div>
<div>

- **SWOT** — auto-generated, editable, sourced
- **"Why this matters in your interview"** — synthesized talking points tying landscape to the role

</div>
</div>

<div class="ask">
<span class="ask-tag">Ask in the room</span> "Where do rival facts come from without Crunchbase's $20k?" · "Is the 2×2 defensible or just decoration?"
</div>

---

## Screens — Fit, Questions, Plan

<div class="cols-3">
<div>

**Your Fit**

- JD ↔ résumé, side by side
- Matched strengths + gaps
- Your 3 strongest talking points
- Gaps to get ahead of

</div>
<div>

**Likely Questions**

- Grouped: behavioral / role / company / "do you know us?"
- Each → talk track from the dossier (real facts)
- Star + send to Practice

</div>
<div>

**30‑60‑90 Plan**

- Editable Learn / Contribute / Own
- Role-aware templates (sales vs. product vs. exec)
- Each item links to its source fact
- *Add to presentation*

</div>
</div>

<div class="ask">
<span class="ask-tag">Ask in the room</span> "Which of these three earns the unlock?" · "Is 'Your Fit' grounded enough to trust?"
</div>

---

## Screen — Questions to Ask (the sheet you bring)

<div class="cols">
<div>

The mirror of *Likely Questions* — **the questions you ask them.** The deliverable is a clean, printable **one-page sheet** you bring into the room.

- **Grounded & specific** — pulled from the dossier, competitive map & recent news, not generic filler (*"You acquired Acme in March — how's that team integrating?"*)
- Each carries its **citation chip** and a one-line *"why this is smart"*

</div>
<div>

- **Grouped:** role & team · business & strategy · competition · the interviewer · "what does great look like in 90 days?"
- **Star** the 5–7 you'll actually ask · optional **diligence / red-flag** set (why the role's open, attrition, runway)
- **Two surfaces, one set** — a consolidated PDF sheet **and** a per-slide footer riding inside your deck (see *Presentation builder*); editing/starring stays in sync

</div>
</div>

<div class="ask">
<span class="ask-tag">Ask in the room</span> "Will candidates trust AI-suggested questions enough to say them aloud?" · "Default to the sheet, the per-slide footers, or both?"
</div>

---

## Screen — Presentation builder

<div class="cols">
<div>

**One-click "Generate deck"** from selected dossier sections + competitive map + 30‑60‑90 plan.

- Slide list (left) · live canvas (center) · content/source panel (right)
- Light inline editing — **speed + correctness over pixel control**
- Recon themes; brandable with the target's colors/logo

</div>
<div>

- Every slide keeps its **source trail** (visible to candidate, optional export appendix)
- **Per-slide "questions to ask" footer** — 1–2 pointed, *slide-specific* questions on every slide (cited, from the same set as the sheet); presenter-facing, with an export toggle
- **Export:** PDF leave-behind · PPTX · Google Slides · hand off to **Gamma** for heavier design

</div>
</div>

<div class="ask">
<span class="ask-tag">Ask in the room</span> "Real editor, or hand off to Gamma?" · "Should the per-slide questions print on the leave-behind?"
</div>

---

## Trust & accuracy UX — the moat, made visible

<div class="cols">
<div>

- **Citation chips everywhere** — no uncited claims in the reading view
- **Unverified treatment** — dotted underline + "confirm before relying"
- **"Recon won't guess"** — says so instead of fabricating (a feature, not an apology)

</div>
<div>

- **Freshness stamps** — every section "as of <date>"
- **Correct & regenerate** — flag a fact → re-grounded → deck updates
- **Sources page** — every source used, auditable, exportable as the deck appendix

</div>
</div>

<div class="ask">
<span class="ask-tag">Ask in the room</span> "Is 'Recon won't guess' a selling point or a limit users resent?" · "How do we prove trust before we have outcome data?"
</div>

---

## Data architecture (informs the UX)

<div class="cols">
<div>

- **Safe/free spine:** SEC EDGAR, company site, licensed news API
- **Paid/optional:** Crunchbase-style funding/competitor data (budget-gated)
- **Avoid:** Glassdoor / LinkedIn scraping (ToS/legal risk)

</div>
<div>

<div class="card">

Everything flows through a **grounding/RAG layer** that attaches a source to each fact *before* it can render.

The citation chip is a **hard requirement of the data model**, not a UI afterthought.

</div>

</div>
</div>

<div class="ask">
<span class="ask-tag">Ask in the room</span> "What's the licensed-news budget at launch?" · "Exactly where's the line on 'public facts only'?"
</div>

---

## MVP scope vs. later

<div class="cols">
<div>

**MVP — prove the wedge**

- New Prep → research run → Dossier (Snapshot, Financials, Products, News)
- **Competitive Landscape** (rivals + SWOT) — ship day one
- Likely Questions · **Questions to Ask** (printable sheet) · 30‑60‑90 Plan
- Presentation generate + PDF/PPTX export
- Citation chips + Sources page + per-Prep pricing & free preview

</div>
<div>

**Phase 2**

- Practice / rehearse + delivery feedback
- Interviewer-specific prep (ToS-safe)
- Gamma / Slides deep export
- Team / B2B2C dashboards
- Outcome data ("which prep led to offers") — the proprietary moat

</div>
</div>

<div class="ask">
<span class="ask-tag">Ask in the room</span> "Is anything in MVP actually cuttable to ship sooner?" · "Which Phase 2 item is the real moat?"
</div>

---

## Open questions for you

<div class="cols">
<div>

1. **Which vertical first?** → recommend **sales** (30‑60‑90 = most-required deliverable)
2. **Subscription vs. transactional** at launch? → transactional + sprint
3. **How far into "presentation"** — full deck builder, or generate-then-hand-off to Gamma/Slides?

</div>
<div>

4. **Practice / copilot** — in scope, or stay focused on research + deck?
5. **Name** — keep *Recon*, or pick from *Dossier · Inside Track · Brief · Contender*?

</div>
</div>

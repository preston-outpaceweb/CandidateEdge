# Application Design — "Candidate Edge"

*UI/workflow spec, 2026-06-19. Renamed from working name "Recon."*

**Candidate Edge is one grounded, cited research engine with two outputs a recruiter uses at opposite ends of the funnel:**
- **Prepare** — turn a job description into a trustworthy, presentable company + competitor dossier, a 30‑60‑90 day plan, and a deck that helps a represented candidate **win a final round.**
- **Attract** — turn the *same* research into a co-branded **opportunity brief** a recruiter sends to **source and win candidates** before they've committed.

> One research base, two artifacts. Most of this spec describes **Prepare** (the launch wedge); **Attract** reuses the same research core and is called out where it diverges (§2, §4, §5.5, §6.14, §8, §10).

---

## 1. Positioning

**Prepare:** Candidate Edge turns a job posting into a cited, interview-ready briefing — what the company does, who they compete with, and a 30‑60‑90 plan you can actually present — without making anything up.

**Attract:** the same grounded research, reassembled as a co-branded opportunity brief that sells the company and the role to a candidate you're sourcing — sourced, not hyped.

The product promise that competitors can't make, and the one that powers both modes: **every fact is sourced, and Candidate Edge declines to state what it can't verify.** That's the trust wedge — against raw ChatGPT in Prepare, and against breathless recruiter outreach in Attract.

---

## 2. Target users

| Persona | Need | Why they pay |
|---|---|---|
| **Senior sales candidate** (AE/AM/VP) | A 30‑60‑90 day territory/pipeline plan to present in final round | It's a *required* deliverable; comp stakes high |
| **Consulting / strategy candidate** | Company + competitor analysis, case-deck polish for finals | Presentation round is structural |
| **Senior PM / CPO candidate** | Product teardown, competitive landscape, vision deck | ~70% of senior-product roles have a presentation round |
| **Exec / leadership candidate** | Board-grade company brief, market position, first-90-days narrative | High anxiety, high comp, low tolerance for error |
| *(Secondary)* general candidate | A solid pre-interview brief + likely questions | Convenience over DIY prompting |

Primary design target = the first four. The general candidate is the freemium top-of-funnel.

**The buyer vs. the user.** In the B2B2C model the **recruiting firm is the buyer**; the candidate is the end user. That adds two **Attract** personas:

| Persona | Need | Why they pay |
|---|---|---|
| **Recruiter / sourcer** (exec search, outplacement, contingency, in-house TA) | Get target candidates to engage with a role | Co-branded, *cited* opportunity briefs lift outreach response and fills — and corporate TA can buy Attract with no conflict |
| **Sourced candidate** (Attract end user) | Decide whether a role is worth their time | A trustworthy, sourced view of the company beats a hype email |

Conflict line: **Prepare is off-limits to corporate/in-house TA** (you can't help a candidate out-prepare your own panel), but **Attract is open to them** — selling their own roles is their job.

---

## 3. Design language ("Claude design")

Calm, warm, typographic, citation-forward — the opposite of a noisy dashboard.

- **Palette:** warm off-white paper background (`#FAF9F6`), ink-near-black text, a single restrained accent (terracotta/clay `#CC7A5C` or deep slate). Sources/citations rendered in a quiet secondary tone, never alarming.
- **Type:** a serif for headings/long-form briefing content (reads like a document, not an app), clean sans for UI chrome and data. Generous line-height, comfortable measure (~70ch).
- **Layout:** roomy, single-column reading view for the dossier; a left rail for navigation; a right rail for sources/actions. Whitespace over density.
- **Tone of voice:** plain, confident, never hype. Empty states and progress messages are conversational ("Reading their last 10‑K…").
- **Signature element — the citation chip:** every claim carries a small superscript source chip; hover/tap reveals the exact source + date. Unverifiable claims render with a dotted underline labeled *"unverified — confirm before you rely on this."* This visible-trust treatment IS the brand.
- **Secondary signature — the "Ask in the room" footer:** every presentation slide (and each reading-view section that maps to a slide) closes with a quiet footer carrying **1–2 grounded questions to ask the interviewer**, tied to that block's content. It makes "turn research into questions" a repeatable part of the design system, not a one-off. Build it to this anatomy, in Claude-design tokens:
  - **Divider:** a hairline rule in the `--border` tone separating it from the slide body — quiet, never a heavy bar.
  - **Label:** a small uppercase clay (`#CC7A5C`) eyebrow — *"Ask in the room"* — at chip scale, the visual sibling of the citation chip (not a loud pill).
  - **Questions:** 1–2, set in the secondary ink tone (serif, to match briefing content), each able to carry **its own citation chip** — they're grounded like everything else.
  - **Subordination:** always visually below the slide's primary content; same restraint as the citation chip, so it informs without competing.
  - **States:** *default* (muted, read-only) · *hover/edit* (inline edit + swap/dismiss controls per question) · *export-hidden* (suppressed in the leave-behind unless toggled on — it's **presenter-facing** by default).
  - **Emit convention:** the generated slide markdown ends with an `.ask` footer block, so content can emit it and the design system styles it consistently — *content emits, Claude design renders.* (`recon-deck.md` carries a working demo of this block; note its dark-deck colors are the deck theme, not the product palette — render it in the warm-paper tokens above.)
- **Motion:** minimal. A gentle "research in progress" stream that shows *what* it's reading (builds trust and perceived value), then settles into a clean document.

---

## 4. Information architecture

```
Candidate Edge
├─ Home / My Preps            (list of company prep workspaces)
│   └─ + New Prep             (the core create flow)
├─ Prep workspace            (one per target company+role)
│   ├─ Overview / Snapshot
│   ├─ Company Dossier
│   │   ├─ Snapshot
│   │   ├─ Financials & Metrics
│   │   ├─ Products & Business Model
│   │   ├─ Leadership & Org
│   │   ├─ Recent News & Signals
│   │   └─ Culture & Working Style
│   ├─ Competitive Landscape   (map + SWOT + rivals)
│   ├─ Your Fit               (resume ↔ JD gap, talking points)
│   ├─ Likely Questions        (predicted Qs + talk tracks)
│   ├─ Questions to Ask        (smart Qs to ask them — printable sheet)
│   ├─ 30‑60‑90 Plan           (structured, editable)
│   ├─ Presentation            (auto-built deck → edit → export)
│   └─ Practice                (optional: rehearse + delivery feedback)
├─ Sources                     (every citation used, auditable)
├─ Account / Billing           (credits, packs, sprint)
└─ Settings
```

The **Workspace** (one target company + role) is the core object, holding a single **grounded research base**. From that base, Candidate Edge emits two artifacts:

- **Prep** *(Prepare)* — dossier, competitors, fit, questions, 30‑60‑90, deck — presenter-facing, for a candidate you represent.
- **Opportunity Brief** *(Attract)* — a co-branded, candidate-facing "why this company / why this role" document — sourcing-facing, sent to candidates you're courting.

Researching a company once serves both: a recruiter can spin an Opportunity Brief to source for a role, then reuse the same research base to build a Prep for the candidate they place. The recruiter's home adds a **Roles / Sourcing** area (Attract) alongside **My Candidates / Preps** (Prepare); see §5.5 and §6.14.

---

## 5. The core end-to-end workflow

```
New Prep ─▶ Inputs ─▶ Grounded research run ─▶ Dossier ─▶ Competitive map
   ─▶ Your Fit ─▶ Likely Questions ─▶ Questions to Ask ─▶ 30‑60‑90 Plan ─▶ Presentation ─▶ Export / Practice
```

1. **Create a Prep** — name the company + role.
2. **Provide inputs** — paste the job description (required), company website/ticker (optional), upload résumé (optional), LinkedIn of interviewers (optional).
3. **Watch the grounded research run** — Candidate Edge streams what it's reading (filings, news, site), assembling cited facts. ~60–120s.
4. **Review the Dossier** — tabbed, every fact cited; flag/correct anything.
5. **Explore the Competitive Landscape** — auto-generated rival map + SWOT.
6. **Check Your Fit** — résumé↔JD gaps, your strongest talking points.
7. **Review Likely Questions** — predicted by role + company, each with a suggested talk track grounded in the dossier.
8. **Prepare Questions to Ask** — a cited, role-aware sheet of smart questions to ask *them*, drawn from the dossier + news; star the ones you'll use and print/export the sheet.
9. **Build the 30‑60‑90 Plan** — pre-filled from research, fully editable.
10. **Generate the Presentation** — one click assembles a deck from the dossier + plan; edit inline.
11. **Export / Practice** — PDF / PPTX / Google Slides / Gamma handoff; optional rehearse mode with delivery feedback.

---

## 5.5 The Attract workflow (Opportunity Brief)

Same research engine, sourcing-facing output. The recruiter drives it; the candidate receives it.

```
New Role ─▶ Inputs (JD + company) ─▶ Grounded research run ─▶ Opportunity Brief
   ─▶ Curate emphasis ─▶ Co-brand ─▶ Share / Send ─▶ (engagement signals)
```

1. **Create a Role** — recruiter names the company + role, pastes the JD (same front door as a Prep; if a Workspace already exists for this company+role, reuse its research base).
2. **Grounded research run** — identical cited core: snapshot, financials, products, market position, recent news.
3. **Assemble the Opportunity Brief** — instead of prep artifacts, the brief leads with the *opportunity*: what the company does and why it's notable, market position and momentum, the role's impact and scope, and "why now" — every claim still carrying its citation chip.
4. **Curate emphasis (honest framing)** — the recruiter tunes what to foreground (growth, mission, market lead) and adds role/comp framing. The tool **does not fabricate positives and does not silently bury material risks**: if research surfaces a red flag (recent layoffs, declining metrics, leadership churn), it's flagged *to the recruiter*, who decides how to handle it — see §8.
5. **Co-brand** — the firm's logo/colors; "from [Your Firm]."
6. **Share / Send** — generate a shareable link and/or PDF the recruiter sends in outreach, plus a ready-to-paste outreach blurb.
7. **Engagement signals** *(phase 2)* — opened / time-spent / "interested" → a sourcing signal back to the recruiter, and a warm handoff into a Prep if the candidate advances.

---

## 6. Screen-by-screen

### 6.1 Home / My Preps
- Card grid of existing Preps: company logo, role, status (Researching / Ready / Exported), interview date countdown.
- Big primary **"+ New Prep"** button.
- Empty state: a single warm prompt — *"Paste a job description and we'll build your briefing."*

### 6.2 New Prep — input flow (the front door)
A focused, single-screen form (not a long wizard):
- **Company** (autocomplete; resolves to ticker/domain for grounding).
- **Role / title.**
- **Job description** — large paste field (primary input). *"Paste the posting — this is what tunes everything."*
- **Optional, progressively disclosed:** résumé upload, interview date, interviewer name(s)/LinkedIn, interview type (sales / consulting case / product / exec / general), "Do you need to present?" toggle.
- One CTA: **"Build my briefing."**
- Micro-trust line under the button: *"We only use sources we can cite. We'll tell you what we couldn't verify."*

### 6.3 Research run (the trust-builder)
A live, streaming progress view — *do not hide this; it's where perceived value is created.*
- A running log of sources being read: *"Reading FY2025 10‑K…", "Scanning last 30 days of news…", "Mapping competitors…"*
- Progress checklist: Snapshot · Financials · Products · Leadership · News · Competitors · Questions · Plan.
- Each completes with a source count ("Snapshot ✓ · 6 sources").
- Honest framing if data is thin (private company, no filings): *"Limited public financials — we'll mark estimates clearly."*

### 6.4 Company Dossier (the heart)
A document-feel reading view with left-rail tab nav and a right-rail **Sources** panel.
- **Snapshot:** what they do (1 paragraph), HQ, size, stage/ownership, founded, key numbers — each fact a citation chip.
- **Financials & Metrics:** revenue/growth/margins (public: from EDGAR; private: estimates *clearly labeled*), funding, valuation.
- **Products & Business Model:** offerings, how they make money, key customers/segments.
- **Leadership & Org:** execs, recent leadership changes, relevant team for the role.
- **Recent News & Signals:** last 30–90 days — launches, earnings, layoffs, strategy shifts; each dated + sourced. *"Talk about this"* tags surface what's interview-relevant.
- **Culture & Working Style:** values, working norms, sentiment — **explicitly grounded and conservative** (no scraped Glassdoor prose; sourced summaries with caveats).
- Global affordances: **highlight → "add to my plan"** or **"add to deck"**; per-fact **flag/correct**; **regenerate this section**.

### 6.5 Competitive Landscape (the differentiator)
- **Positioning map** — 2×2 (e.g. price vs. breadth, or chosen axes) plotting the company vs. rivals.
- **Rival cards** — 3–6 top competitors, each: one-line, how they differ, where target wins/loses (cited).
- **SWOT** — auto-generated, editable, sourced.
- **"Why this matters in your interview"** — synthesized talking points tying the landscape to the role.

### 6.6 Your Fit
- Side-by-side: **JD requirements ↔ your résumé**, with matched strengths and gaps.
- **Your 3 strongest talking points** for this role (grounded in both résumé + company needs).
- **Gaps to get ahead of** + suggested framing.

### 6.7 Likely Questions
- Predicted questions grouped (behavioral / role-specific / company-specific / "do you know us?").
- Each expands to a **suggested talk track** drawn from the dossier (so answers reference *real* company facts).
- Star/save; **send to Practice**.

### 6.8 Questions to Ask (the sheet you bring)
The mirror of Likely Questions — *the questions you ask them*, not the ones they ask you. The deliverable is a clean, **printable one-page sheet** the candidate can bring into the room.
- **Grounded, specific questions** pulled from the dossier + competitive landscape + recent news — not generic "what's the culture like?" filler. Each carries the citation chip for the fact that motivated it (*"You acquired Acme in March — how's that team integrating?"*).
- **Grouped by theme:** the role & team · the business & strategy · the competitive landscape · the interviewer personally · "what does great look like in 90 days?".
- Each question shows a one-line **"why this is smart"** rationale (what it signals, what you learn), is editable, and can be **starred** — pick the 5–7 you'll actually ask.
- **Diligence / red-flag set** (optional) — candid questions for evaluating *them* (why the role is open, attrition, runway, recent departures), with tactful phrasings.
- **Interviewer-aware** *(phase 2)* — tailors the set to who you're meeting (recruiter vs. hiring manager vs. exec vs. peer panel) across a multi-round loop.
- **Two surfaces, one set:** the same grounded questions also ride along *inside the deck* as a per-slide "questions to ask" footer (see §6.10) — each question links to the slide it belongs to, so editing/starring stays in sync. The standalone sheet is the consolidated takeaway; the per-slide footers are the in-context prompts.
- **Export:** a one-page **"Questions to Ask" sheet** (PDF / print); plus *add to presentation* to close a deck with your three strongest questions.

### 6.9 30‑60‑90 Day Plan
- Three-column editable plan (Learn / Contribute / Own) pre-filled from research + role.
- Role-aware templates (sales territory plan vs. product roadmap vs. exec first-90).
- Each suggested item links back to the dossier fact that motivated it.
- **"Add to presentation"** on any block.

### 6.10 Presentation builder
- **One-click "Generate deck"** assembles slides from selected dossier sections + competitive map + 30‑60‑90 plan.
- Slide list on the left, live slide canvas center, **content/source panel** right.
- Light inline editing (text, reorder, theme); not a full design tool — *speed + correctness over pixel control.*
- Themes in the Candidate Edge design language; brandable with the target company's colors/logo (sourced).
- Every slide retains its **source trail** (visible to the candidate, hidden in export by default — toggle "include appendix of sources").
- **Per-slide "Questions to ask" footer** — every generated slide carries 1–2 pointed questions tied to *that slide's* content (the competitive-landscape slide → a question about a rival's recent move; the financials slide → a question about a margin trend). Drawn from the same grounded set as §6.8, so they're cited and specific, never generic. Each is editable, swappable, or dismissable per slide, and feeds the standalone sheet (and vice-versa). **Visual + emit spec: the "Ask in the room" footer component in §3** (a documented part of the design language, not a per-deck style).
- These footers are **presenter-facing**: shown to the candidate in the builder and in a study/presenter view, with an **export toggle** — off by default for the leave-behind you hand over, on for your personal study copy (mirrors the source-trail toggle).
- **Export:** PDF (leave-behind), PPTX, Google Slides, or **hand off to Gamma** for heavier design.

### 6.11 Practice (optional, phase 2)
- Pick questions → rehearse aloud → transcription + delivery feedback (pace, filler words, structure), with content checked against the dossier ("you cited a wrong revenue figure").
- This is the bridge to the live-copilot category *without* trying to beat Final Round head-on.

### 6.12 Sources (trust audit)
- A single page listing **every source** used across the Prep — title, publisher, date, what it supported, link.
- Filter by section. This page is the proof behind the citation chips and a key trust artifact (exportable as the deck appendix).

### 6.13 Account / Billing
- **Credits & packs** front and center (see §7): remaining Preps, buy more, sprint status.
- Clear, honest billing: no dark-pattern auto-renew; sprint plans state end date prominently.

---

### 6.14 Opportunity Brief builder (Attract)
The recruiter-facing surface for the Attract mode.
- **Roles list / "+ New Role"** — mirror of My Preps, but for open roles being sourced.
- **Brief canvas** — the candidate-facing document: opportunity-led sections (company story, market position, role impact, "why now"), each with citation chips; reading-view feel, co-branded header.
- **Emphasis controls** — toggle/reorder which themes lead; add a short recruiter note and role/comp framing.
- **Risk flags panel** — material negatives surfaced by research, shown only to the recruiter, each with a **keep / address / omit** choice and a caution that omitting a *cited, material* fact is the recruiter's call, on the record (the tool won't pretend it isn't there).
- **Co-brand + Share** — logo/colors; generate link + PDF; copy a ready outreach blurb.
- **Convert to Prep** — one click reuses this research base to start a Prepare workspace for a candidate who advances.

---

## 7. Pricing & packaging UX (transactional-first)

Mirrors the feasibility recommendation — price the *episode*, not a relationship.

- **Free first Prep (preview):** full research run, but Dossier shows the first section + blurred remainder; competitive map and deck export locked. Goal: prove quality, capture the "right before the interview" moment.
- **Per-Prep unlock:** ~**$19** unlocks one Prep fully + all exports. **3-pack ~$39** (active searchers).
- **Interview Sprint:** ~**$15/week** — unlimited Preps for one active search burst, prominent end-date, easy cancel.
- **Credits model** under the hood (1 credit = 1 fully-unlocked Prep) so packs/sprints/gifts all compose.
- **B2B2C:** seat/voucher bundles for bootcamps, MBA career centers, outplacement firms (this is the distribution + retention answer to one-and-done churn).
- Upsell moments, never nagging: the **export** action and the **competitive map** are the natural unlock walls.

---

## 8. Trust & accuracy UX (the moat, made visible)

- **Citation chips everywhere** — no uncited claims in the reading view.
- **Unverified treatment** — dotted underline + "confirm before relying on this"; estimates labeled as estimates (esp. private-company financials).
- **"Candidate Edge won't guess"** — when a fact can't be grounded, it says so instead of fabricating. Surface this as a feature, not an apology.
- **Honest curation (Attract).** The opportunity brief is promotional but never deceptive: it can *emphasize* the upside, but it cannot invent positives, and it cannot silently delete a cited, material risk. Negatives are surfaced to the recruiter (§6.14 risk-flags), who chooses how to handle them — on the record. This is the line that lets the "won't lie" brand survive contact with a sales artifact; cross it and the moat is gone.
- **Freshness stamps** — every section shows "as of <date>"; news shows recency.
- **Correct & regenerate** — user can flag a fact; it's removed/re-grounded and the deck updates.
- **Source appendix** — optional final slides / dossier appendix listing all sources (great for actually handing the deck to an interviewer).

---

## 9. Data architecture (brief, informs the UX)

- **Safe/free spine:** SEC EDGAR (financials/filings), company site, licensed news API.
- **Paid/optional:** Crunchbase-style funding/competitor data (budget-gated).
- **Avoid:** Glassdoor/LinkedIn scraping (ToS/legal risk) — use sourced, caveated culture summaries instead.
- **Everything flows through a grounding/RAG layer** that attaches a source to each fact *before* it can render — the citation chip is a hard requirement of the data model, not a UI afterthought.

---

## 10. MVP scope vs. later

**MVP (prove the wedge):**
1. New Prep → grounded research run → Dossier (Snapshot, Financials, Products, News).
2. Competitive Landscape (rival cards + SWOT) — *the differentiator, ship it day one*.
3. Likely Questions.
4. **Questions to Ask** — the printable, cited sheet of smart questions to bring into the room.
5. 30‑60‑90 Plan.
6. Presentation generate + PDF/PPTX export.
7. Citation chips + Sources page + per-Prep pricing/free preview.

**Attract (fast-follow, not MVP‑0):** the Opportunity Brief reuses the MVP research core (§5.5, §6.14) — co-branded brief + share link + risk-flag curation. Ship it right after the Prepare wedge proves out; it's the same engine and it unlocks the corporate-TA and contingency buyers Prepare can't serve. Lead the launch on Prepare (highest WTP); add Attract to widen the buyer set.

**Phase 2:** Practice/rehearse + delivery feedback; interviewer-specific prep (LinkedIn-grounded, ToS-safe); Gamma/Slides deep export; team/B2B2C dashboards; Attract engagement analytics + warm handoff to Prep; "which prep led to offers" outcome data (proprietary moat).

---

## 11. Open questions for you

1. **Which vertical first?** Recommend **sales (30‑60‑90 plan)** — most-required deliverable, clearest WTP. Consulting or product are close alternates.
2. **Subscription vs. pure transactional** for launch? Recommend transactional + sprint; revisit subs once B2B2C lands.
3. **How far into "presentation"** do you want to go — a true editable deck builder, or generate-then-hand-off to Gamma/Slides? (Hand-off is faster to MVP.)
4. **Practice/copilot** — in scope, or stay focused on research+deck and cede the live-interview category?
5. **Name** — keep *Candidate Edge*, or pick from the alternates?

---

*Companion doc: `01-feasibility-and-market.md` (competition, pricing, feasibility verdict).*

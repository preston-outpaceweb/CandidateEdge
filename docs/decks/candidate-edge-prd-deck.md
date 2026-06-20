# Candidate Edge

## From design handoff to production — PRD & build plan

<div class="lead">One grounded, cited research engine. Two modes a recruiter uses across the funnel. Built serverless on AWS, powered by Bedrock, billable from day one.</div>

*v1.0 · 2026-06-19*

---

## What we're building

<div class="cols">
<div>

**Two modes, one research base**

- **Prepare** — a cited interview briefing (dossier · competitive landscape · fit · 30·60·90 · deck) that helps a represented candidate win a final round
- **Attract** — the *same* research, reassembled as a co-branded **opportunity brief** to source candidates before they commit

</div>
<div>

<div class="card">

**B2B2C**

The **recruiting firm** is the buyer. The **candidate** is the end user. Research a company once — source with it, then prep with it.

</div>

</div>
</div>

---

## The wedge: trust you can't fake

<div class="cols">
<div>

**The promise no competitor makes**

- Every rendered fact carries a **source**
- The product **declines to state what it can't verify**
- Estimates are labeled; unverifiable claims are withheld or flagged — never fabricated

</div>
<div>

<div class="card">

**Hard data-model rule**

A fact **cannot persist or render without a bound source.**

Enforced server-side. Asserted in tests. Alarmed in production.

</div>

</div>
</div>

---

## v1 decisions — locked

<div class="cols">
<div>

- **Scope:** both modes (Attract + Prepare) — the full two-sided product
- **Hosting:** serverless / managed AWS

</div>
<div>

- **Billing:** full Stripe from day one
- **Grounding:** SEC EDGAR + company sites + **Serper.dev** web search; structured feeds (Crunchbase/news) deferred

</div>
</div>

<div class="card">

**Ambition check:** ~300 story points ≈ 9–10 sprints of raw work, compressed into **8 sprints** via parallelism. The release valve is a **design-partner alpha after Sprint 4** (Prepare end-to-end) before committing to Attract + billing.

</div>

---

# Part 1 — Architecture

---

## AWS serverless architecture

```mermaid
flowchart LR
  U["Browser"] --> E["CloudFront + WAF"]
  E --> N["Next.js app + landings (Lambda)"]
  N --> A["API Gateway: REST + WebSocket"]
  A --> L["App + Research Lambdas"]
  L --> DB["Aurora Serverless v2 (Postgres)"]
  L --> C["Cognito (identity + RBAC)"]
  L --> SF["Step Functions: research pipeline"]
  SF --> BR["Amazon Bedrock (Claude)"]
  SF --> SRC["Serper.dev + EDGAR + company site"]
  L --> ST["Stripe (billing)"]
  L --> S3["S3 + SES"]
```

Next.js (OpenNext/SST) · Python/FastAPI research service · IaC in SST/CDK · GitHub Actions CI/CD with per-PR previews.

---

## Architecture decisions — locked

<div class="cols">
<div>

**OD-1 · Frontend + IaC → SST v3 (OpenNext), one IaC tool**

- Backend (Lambda + Step Functions, Aurora, Cognito, WS API, EventBridge) needs full IaC anyway
- Next couples tightly to it (`StartExecution`, WS endpoint, Aurora-in-VPC, Cognito) → SST `link()` = one codebase
- Declined: **Amplify** (2nd control plane + IAM seam) · **Terraform** (no first-party Next deploy)

</div>
<div>

**OD-2 · Research compute → Lambda + Step Functions (Standard)**

- Decompose so no step exceeds the **15-min Lambda cap**; state machine owns retries, `Catch` → thin-data fallback, parallel `Map` fetch
- Large payloads passed by **S3 reference**, not inline (256 KB state limit)
- **Fargate** = documented fallback only if a step truly outgrows Lambda (>15 min · >10 GB / >6 vCPU)

</div>
</div>

*Both locked for buildout — no re-visit needed. Step Functions also de-risks the ≥97% research-run success KPI.*

---

## The research engine — the spine

```mermaid
flowchart LR
  In["Company + role + JD"] --> R["Resolve company"]
  R --> F["Discover + fetch: Serper + EDGAR + site"]
  F --> X["Bedrock extract: claim + source"]
  X --> G{"Has a source?"}
  G -->|yes| Keep["Persist fact + citation"]
  G -->|no| Drop["Drop or flag — never fabricate"]
  Keep --> Base["Grounded research base"]
```

Orchestrated by **Step Functions** (retries, idempotency, thin-data fallback). Progress **streams live** to the run screen over WebSocket — the user watches *what it's reading*.

---

## Data model

```mermaid
erDiagram
  AGENCY ||--o{ USER : employs
  AGENCY ||--o{ WORKSPACE : owns
  WORKSPACE ||--|| COMPANY : about
  WORKSPACE ||--o{ FACT : contains
  FACT }o--|| SOURCE : bound_to
  WORKSPACE ||--o| PREP : emits
  WORKSPACE ||--o| OPP_BRIEF : emits
  AGENCY ||--o{ INVITE : issues
  AGENCY ||--|| SUBSCRIPTION : billed_by
```

The **Workspace** = one company+role, holding a single grounded research base that emits both a **Prep** and an **Opportunity Brief**. Multi-tenant by `agency_id`, enforced server-side.

---

## Roles & access

<div class="cols">
<div>

**Four-tier RBAC**

- **Platform Admin** — operate the business
- **Agency Admin** — manage firm users, seats, branding, billing; **invite candidates**
- **Recruiter** — create roles + candidates, run research, build & send
- **Candidate** — own Prep workspace only

</div>
<div>

**Conflict rule**

- **Prepare** is off-limits to in-house/corporate TA — you can't help a candidate out-prep your own panel
- **Attract** is open to everyone — selling your own roles is the job

Enforced at agency-type level: UI hides + API blocks.

</div>
</div>

---

# Part 2 — Delivery plan

---

## 14 epics

<div class="cols">
<div>

- **EP-01** Program setup & DevEx
- **EP-02** AWS infrastructure & IaC
- **EP-03** Design system & app shell
- **EP-04** Identity, tenancy, auth & invites
- **EP-05** Agency admin & user/action mgmt
- **EP-06** Research & grounding engine *(core)*
- **EP-07** Prepare mode

</div>
<div>

- **EP-08** Presentation / deck builder
- **EP-09** Attract mode
- **EP-10** Sharing & candidate experience
- **EP-11** Billing & monetization (Stripe)
- **EP-12** Landing pages & marketing
- **EP-13** Platform admin / back-office
- **EP-14** Security, compliance & launch

</div>
</div>

~70 stories · ~300 points · IDs stable for Jira/Linear import.

---

## The 8-sprint roadmap

| Sprint | Theme | Ships |
|---|---|---|
| **S0** | Foundations & infra | Monorepo, CI/CD, AWS provisioned, themed app shell |
| **S1** | Identity & agency admin | Sign-in, seats, **candidate invite link**, audit log |
| **S2** | Research engine | Grounded run + streaming screen + Sources (citation gate live) |
| **S3** | Prepare core | Dossier · Competitive Landscape · Your Fit |
| **S4** | Prepare + deck | Questions · Ask · 30·60·90 · Presentation → **alpha gate** |
| **S5** | Attract | Two-mode Home · Roles · Opportunity Brief · share links |
| **S6** | Billing & landings | Stripe live · paywalls · both landing pages · pilot modal |
| **S7** | Hardening & launch | Platform admin · PII/compliance · alarms · load/a11y · **go-live** |

---

## Phasing & the release valve

<div class="cols">
<div>

**Earliest value**

- **Alpha after S4:** Prepare end-to-end → put it in front of design partners before building Attract + billing
- **Public capture:** agency landing + pilot form can go live mid-S6

</div>
<div>

**If the team is smaller than planned**

- The S4 alpha gate is the natural cut line
- Ship Prepare, validate, *then* fund Attract + billing
- Re-baseline velocity after S1

</div>
</div>

---

## Risks & mitigations

<div class="cols">
<div>

- **No moat / commoditization** → win on verifiable accuracy + B2B2C distribution; trust is the product
- **Churn / one-and-done** → price the episode (credits + sprints), sell through firms
- **Accuracy & legal** → citation gate; EDGAR + public only; **no** Glassdoor/LinkedIn scraping

</div>
<div>

<div class="card">

**The risk we just closed**

Bedrock can't browse the web itself. **Serper.dev** (Google search + news) is now the v1 discovery layer — cheap (≈$0.30–$1 / 1k queries), governed by a per-run query budget. EDGAR owns financials; structured feeds stay deferred.

</div>

</div>
</div>

---

## Decisions — 3 locked, 5 open

<div class="cols">
<div>

- **OD-1** Deploy: OpenNext/SST vs. Amplify → ✓ *decided: SST v3 — single IaC tool for whole stack; tight Next↔pipeline coupling via `link()`; Amplify & Terraform declined*
- **OD-2** Long runs: Lambda vs. Fargate → ✓ *decided: Lambda + Step Functions (Standard); Fargate fallback only*
- **OD-3** Web grounding → ✓ *resolved: Serper.dev in v1*
- **OD-4** Vector store now? → *defer; per-run retrieval first*

</div>
<div>

- **OD-5** Deck depth: builder vs. Gamma hand-off → *PDF/PPTX + Gamma*
- **OD-6** Final Stripe SKUs → *per-Prep + Attract seat, iterate*
- **OD-7** PII retention windows → *12 mo + on-demand delete*
- **OD-8** Team size / cadence → *assumed 2–3 eng / 2-wk*

</div>
</div>

None block starting S0.

---

## What "done" looks like

<div class="cols">
<div>

**Launch KPIs (first 90 days)**

- Time-to-first-dossier < 3 min p50
- **Citation coverage = 100%** (hard gate)
- Incorrect-fact reports < 2 / 100 dossiers
- Research-run success ≥ 97% · uptime ≥ 99.5%

</div>
<div>

**Business signals**

- ≥ 5 pilot agencies onboarded
- Attract brief → reply rate +20% vs. firm baseline
- Prepare usefulness ≥ 4.2 / 5

</div>
</div>

---

## Immediate next steps

<div class="cols">
<div>

**Sprint 0 — start now**

- Stand up the monorepo + CI/CD
- Provision AWS via IaC (Aurora · Cognito · CloudFront · Bedrock access)
- Build the design-token theme system + app shell from the handoff

</div>
<div>

**In parallel**

- Hand the 3 design references to "Claude design" → production screens
- Confirm the remaining open decisions (OD-4–8)
- Line up 1–2 pilot agencies for the S4 alpha

</div>
</div>

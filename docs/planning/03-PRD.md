# Candidate Edge — Product Requirements Document (PRD)

| | |
|---|---|
| **Product** | Candidate Edge — grounded, cited research engine for recruiting (two modes: Prepare + Attract) |
| **Version** | v1.0 (production target) |
| **Date** | 2026-06-19 |
| **Owner** | Preston DiNova |
| **Status** | Draft for review |
| **Design handoff** | `~/Downloads/design_handoff_candidate_edge/` (3 HTML references + README tokens) |
| **Companion docs** | `01-feasibility-and-market.md`, `02-application-design.md`, `04-backlog.md` |

---

## 1. Executive summary

**Candidate Edge** is a B2B2C SaaS for recruiting firms. One grounded research engine produces two artifacts from the same cited research base:

- **Prepare** (late-funnel, candidate-facing): turns a job description into a cited interview briefing — dossier, competitive landscape, fit, likely questions, questions-to-ask, 30·60·90 plan, and a presentation — that helps a represented candidate win a final round.
- **Attract** (top-of-funnel, sourcing-facing): turns the *same* research into a co-branded **opportunity brief** a recruiter sends to source candidates before they've committed.

The defensible wedge — and the hard requirement of the data model — is **trust: every fact carries a source, and the product declines to state what it can't verify.** No competitor owns all three pillars (company research + competitive research + presentation) for the recruiting funnel.

**v1 ships the full two-sided product** (Attract + Prepare), on **serverless AWS**, with **Amazon Bedrock** for grounded research generation, **Aurora PostgreSQL** for storage, **Cognito** for identity, and **Stripe** billing from day one. Grounding launches on **SEC EDGAR + company sites + Serper.dev** (Google-grade web search/discovery) feeding the retrieval pipeline; structured data feeds (Crunchbase/news APIs) are deferred.

---

## 2. Problem & opportunity

Recruiters lose candidates at both ends of the funnel: ignored, hype-y outreach (top) and candidates who freeze in final rounds (bottom). Job seekers, meanwhile, reproduce shallow versions of this with ChatGPT + a deck tool and can't trust the facts. The market is siloed — live copilots, practice tools, resume optimizers, generic deck makers — and **no product bundles grounded company + competitive research into a presentable, *cited* deliverable for the recruiting funnel.** Full market and competitive analysis: `01-feasibility-and-market.md`.

**Strategic bet:** sell the recruiting firm (the buyer), serve the candidate (the user), and win on verifiable accuracy. The two-mode design lets a single research run serve both sourcing and prep.

---

## 3. Goals & non-goals

### 3.1 Product goals (v1)
1. A recruiter can create a **Role** (Attract) or **Candidate** (Prepare), run grounded research once, and produce both a co-branded opportunity brief and a full interview prep from one research base.
2. **Every rendered fact is sourced**; unsupported facts are flagged or withheld, never fabricated.
3. An **agency admin can invite a prospective candidate via a link** and manage their firm's users, seats, and actions.
4. The product is **live in production on AWS**, billable via Stripe, secure for PII, and observable.

### 3.2 Success metrics (KPIs)
| Metric | Target (first 90 days post-launch) |
|---|---|
| Time-to-first-grounded-dossier (new Prep) | < 3 min p50, < 6 min p95 |
| Citation coverage (rendered facts with a valid source) | 100% (hard gate) |
| Hallucination/incorrect-fact reports per 100 dossiers | < 2 |
| Pilot agencies onboarded | ≥ 5 |
| Attract brief → candidate reply rate (vs. firm baseline) | +20% relative |
| Prepare prep → candidate-reported usefulness | ≥ 4.2 / 5 |
| Research run success rate (no failed/empty runs) | ≥ 97% |
| Uptime (app + API) | ≥ 99.5% |

### 3.3 Non-goals (explicitly out of v1)
- Structured data feeds (Crunchbase/PitchBook/dedicated news APIs) — deferred. **Serper.dev** web search *is* in v1 as the discovery layer; richer paid feeds are not.
- Practice/rehearsal + live delivery feedback (copilot category) — phase 2.
- Native mobile apps — responsive web only.
- Full white-label (custom domains/branding) — "Your Firm" co-brand only; white-label is a later add-on.
- Interviewer-specific (LinkedIn-scraped) prep — ToS/legal risk; deferred.
- ATS integrations (Greenhouse/Lever) — phase 2.

---

## 4. Personas & roles (RBAC)

| Role | Who | Core capability |
|---|---|---|
| **Platform Admin** | You / operator | Manage agencies, global users, billing oversight, abuse/support, feature flags |
| **Agency Admin** | The firm's manager | Manage the firm's recruiters & seats, branding, firm billing, view all workspaces, **invite candidates / send links** |
| **Recruiter** | "Alex @ Your Firm" | Create Roles + Candidates, run research, build briefs & preps, send invites/share links, see their desk |
| **Candidate** | Prepare end user | Access their own Prep workspace via invite; view dossier, plan, deck; limited to their workspace |
| **Sourced Candidate** | Attract recipient | View a co-branded opportunity brief via tokenized share link (typically unauthenticated) |

### 4.1 Permission matrix (v1)
| Capability | Platform Admin | Agency Admin | Recruiter | Candidate |
|---|:--:|:--:|:--:|:--:|
| Manage agencies / global users | ✅ | — | — | — |
| Manage firm users & seats | ✅ | ✅ | — | — |
| Manage firm branding & billing | ✅ | ✅ | — | — |
| Create Role / Candidate workspace | ✅ | ✅ | ✅ | — |
| Run grounded research | ✅ | ✅ | ✅ | — |
| Build Opportunity Brief (Attract) | ✅ | ✅ | ✅ | — |
| Build Prep (Prepare) | ✅ | ✅ | ✅ | — |
| **Invite candidate / send link** | ✅ | ✅ | ✅ | — |
| View own Prep workspace | — | — | — | ✅ |
| Export deck / brief | ✅ | ✅ | ✅ | ✅ (own) |
| View audit log | ✅ | ✅ (own firm) | — | — |

**Conflict rule (from spec):** Prepare is **off-limits to in-house/corporate TA** (can't help a candidate out-prep your own panel); **Attract is open to them** (selling their own roles is their job). Enforced at agency-type level.

---

## 5. Scope (v1)

**In scope:** all 13 app screens (`home, new, research, dossier, comp, fit, questions, ask, plan, deck, sources, roles, brief`) + Settings + Account/Billing; both landing pages (agency B2B, candidate consumer); auth + RBAC + multi-tenancy; agency admin + invite/seat management; the Bedrock grounding engine on free sources; Stripe billing (Prepare + Attract + pilot); platform back-office (minimal); security/PII hardening; observability.

**Out of scope:** see §3.3.

---

## 6. Functional requirements by area

> Each area maps to one or more epics in `04-backlog.md`. Screen specs and exact design tokens are in the handoff README; this section captures behavior and requirements.

### 6.1 App shell & design system (EP-03)
- Two-theme (dark default / light) token system driven by CSS custom properties; `data-theme` provider; persisted to a single `ce-theme` key; `.35s` transitions.
- Typography: IBM Plex Sans (UI/body) + IBM Plex Mono (labels/data/eyebrows); stacked text wordmark ("Candidate" / "Edge").
- Persistent left rail (266px) with nav groups (Home, New Prep; **Sourcing · Attract**: Roles, Opportunity Brief; **Prepare · Current Candidate**: current-candidate card + Dossier/Comp/Fit/Questions/Ask/Plan/Presentation/Sources), counts, color dots, theme toggle, credits indicator.
- **Signature trust components (reusable):** citation chip (superscript accent number; colored source-type dot in lists), estimate/`⚑ UNVERIFIED` flag (rose + dotted underline), "won't guess" callout, status pills (`● READY/GROUNDED/BRIEF READY`, `◐ RESEARCHING`, `↑ EXPORTED`), and the **"Ask in the room"** slide/section footer.
- Client routing maps each `data-screen` to a real route (`/app/roles`, `/app/dossier`, …). Responsive: rail → drawer < 1100px; the Brief builder 3-column grid must preserve its `minmax` floors (center ≥ 340px).

### 6.2 Identity, tenancy, auth & invites (EP-04)
- Cognito user pools; agency = tenant (`agency_id` claim); Cognito groups → app RBAC.
- Sign-up (recruiter/agency), sign-in, password reset, session refresh.
- **Magic-link candidate invite:** recruiter/agency-admin generates a tokenized invite → SES email → candidate lands on their Prep, authenticates (passwordless or set-password), scoped to their workspace only. Tokens expire; single workspace scope.
- Tenant isolation enforced at the data layer (row-level `agency_id`), not just the UI.

### 6.3 Agency admin & user/action management (EP-05)
- Agency profile: name, type (exec search / outplacement / in-house TA), branding (logo chip, accent), plan.
- Seat & user management: invite/disable recruiters, assign roles, see seat usage vs. plan.
- **Audit log** of sensitive actions (invite sent, research run, brief shared, export, billing change) — "manage actions."
- Activity feed events surfaced on Home.

### 6.4 Research & grounding engine — Bedrock (EP-06) — *core technical risk*
- **Input:** company (→ resolve ticker/domain) + role + optional JD/résumé.
- **Pipeline (Step Functions):** resolve company → discover & fetch sources (**Serper.dev** Google search/news for discovery → fetch/scrape result URLs; SEC EDGAR filings API for financials; direct company-site crawl) → extract claims with **mandatory source binding** (URL, title, publisher, retrieved-at, type) → classify each claim grounded / estimate / unverified → assemble structured research base (snapshot, financials, products, leadership, news, culture, competitors).
- **Serper.dev role:** the web *discovery* layer — it returns ranked results + snippets + news URLs (not full page bodies), so the pipeline fetches/scrapes those URLs for content before extraction. Powers Recent News & Signals and competitor discovery; EDGAR remains the source of truth for financials. API key in Secrets Manager; per-run query budget + cost guard.
- **Hard gate:** a claim cannot persist or render without a bound source; estimates are labeled; unverifiable items are withheld or flagged.
- **Streaming run screen:** live log of *what it's reading* ("Reading FY2025 10-K…"), per-section progress + source counts, honest thin-data messaging. Streamed via WebSocket/SSE.
- **Freshness:** every section stamped "as of <date>"; news recency surfaced.
- Bedrock models: Claude (Anthropic) for extraction/synthesis; embeddings (Titan) only if semantic retrieval is needed. No fact is generated from model "memory" alone.

### 6.5 Prepare mode (EP-07)
- **New Prep** form (company, role, JD paste required; optional résumé, interview date, interviewer, type, "need to present?" toggle).
- **Dossier:** tabbed reading view (Snapshot, Financials, Products, Leadership, Recent News & Signals, Culture) + right-rail Sources panel; citation chips on every fact; stat tiles; "ASK ABOUT THIS" module; highlight → add to plan/deck; per-fact flag/correct; regenerate section.
- **Competitive Landscape:** 2×2 positioning map + head-to-head table + SWOT + "why this matters" + ask module.
- **Your Fit:** fit-score banner, matched strengths/gaps, keyword chips, ask module.
- **Likely Questions:** grouped predicted questions + dossier-grounded talk tracks; star/send to practice (phase 2 hook).
- **Questions to Ask:** grouped smart-questions sheet + sticky printable preview.
- **30·60·90 Plan:** three-column (Learn/Contribute/Own) with goals + success criteria; role-aware templates; each item links to its source fact; add-to-presentation.
- **Sources:** audit table with type dots + trust column + filter chips; exportable as deck appendix.

### 6.6 Presentation / deck builder (EP-08)
- One-click generate deck from selected research-base sections + competitive map + 30·60·90.
- Slide rail + canvas + source/notes panel; light inline editing; per-slide **"Ask on this slide"** footer (presenter-facing, export-hidden by default).
- Co-brandable (firm + target colors/logo). Export: PDF (leave-behind), PPTX, Google Slides, hand-off to Gamma. Optional source-appendix slides.

### 6.7 Attract mode (EP-09)
- **Two-mode Home:** recruiter desk — stats row (open roles, briefs sent, active candidates, next final round), Prepare column (candidate cards → dossier) + Attract column (role cards → brief, with sent/replied/response%), activity feed.
- **Roles:** sourcing list; stats (open roles, briefs sent, avg response, engaged); role-card grid → brief; new-role card.
- **Opportunity Brief builder:** 3-column grid (`minmax(0,212px) minmax(340px,1fr) minmax(0,300px)`) — left "LEAD WITH" reorderable emphasis chips + recruiter note; center co-branded brief canvas (citation chips, "WHY NOW", "EVERY FACT SOURCED · N CITATIONS"); right **recruiter-only "RISK FLAGS"** (keep/address/omit per flag, never auto-published) + **→ CONVERT TO PREP**. Actions: Copy Outreach, PDF, Share Link.
- **Brief send tracking:** per-send recipient + opened/replied metrics feeding response rates.

### 6.8 Sharing & candidate experience (EP-10)
- Tokenized **share links** for opportunity briefs (public, no-login, revocable, optional expiry).
- Candidate invite → authenticated Prep access (EP-04).
- Co-branded "powered by Candidate Edge" framing on shared artifacts.

### 6.9 Billing & monetization — Stripe (EP-11)
- **Prepare · per candidate:** per-Prep credit unlock (~$19), 3-pack (~$39), seat, annual, success-aligned options; free first dossier preview (locked export).
- **Attract · per role:** seat ($149/mo), per-role packs, bundled.
- **Pilot:** $490 or free, 10 licenses.
- Consumer landing billing toggle (monthly⇄annual; Pro $29→$20, Teams $99→$69).
- Stripe Checkout + Billing + webhooks; **credit ledger + entitlements** in Postgres; paywalls at export + competitive-map + brief-share boundaries; invoices, dunning, plan changes.

### 6.10 Landing pages (EP-12)
- **Agency (B2B) landing:** 15 sections (hero, two modes, stakes, Attract/Prepare detail, why-your-name, co-branded, ROI, how-it-works, pricing, FAQ, footer, pilot modal). Sticky blurred nav; theme toggle; pilot modal (firm/email/type → request access).
- **Candidate (consumer) landing:** context page with monthly⇄annual toggle.
- SEO, OG tags, analytics, "Start a pilot" / "Sign in" modals.

### 6.11 Platform admin / back-office (EP-13)
- Minimal operator console: list/manage agencies & users, impersonate-for-support (audited), usage + billing overview, feature flags, abuse/fact-report queue.

---

## 7. System architecture (AWS serverless)

```mermaid
flowchart LR
  User["Recruiter / Candidate browser"] --> CF["CloudFront + WAF"]
  CF --> Next["Next.js App + Landings (OpenNext on Lambda)"]
  CF --> S3static["S3 static assets"]
  Next --> APIGW["API Gateway (REST + WebSocket)"]
  APIGW --> AppFn["App API Lambdas (CRUD, orchestration)"]
  APIGW --> WSFn["WebSocket Lambda (research stream)"]
  AppFn --> Aurora["Aurora Serverless v2 (Postgres)"]
  AppFn --> Cognito["Cognito (identity + RBAC)"]
  AppFn --> SFN["Step Functions (research pipeline)"]
  SFN --> ResFn["Research Lambdas (Python / FastAPI)"]
  ResFn --> Bedrock["Amazon Bedrock (Claude + embeddings)"]
  ResFn --> Serper["Serper.dev (Google search + news)"]
  ResFn --> EDGAR["SEC EDGAR API"]
  ResFn --> Web["Company site crawl + URL fetch/scrape"]
  ResFn --> Aurora
  ResFn --> S3docs["S3 (source cache, exports, resumes)"]
  AppFn --> Stripe["Stripe (billing webhooks)"]
  AppFn --> SES["SES (invites, share links)"]
  AppFn --> EventB["EventBridge (domain events to activity feed)"]
  All["All services"] --> CW["CloudWatch + X-Ray (logs, metrics, traces)"]
```

**Key decisions:**
- **Frontend:** Next.js (App Router, TS) for app + both landings; deployed serverlessly via **OpenNext/SST** to Lambda + CloudFront (AWS Amplify Hosting is the managed alternative).
- **API:** Next.js Route Handlers for CRUD/auth-glue; **Python (FastAPI) Lambdas** for the research/Bedrock pipeline (team's Python familiarity); long-running research orchestrated by **Step Functions**; progress streamed over **API Gateway WebSocket** (or SSE).
- **Data:** **Aurora Serverless v2 (PostgreSQL)**, multi-tenant via row-level `agency_id`; `pgvector` only if semantic retrieval is needed.
- **Identity:** **Cognito** user pools + groups; passwordless magic-link invites.
- **AI:** **Amazon Bedrock** (Claude) — generation strictly grounded on retrieved sources; citation binding enforced before persistence.
- **Web discovery:** **Serper.dev** (Google search + news) — the retrieval layer's discovery step; results are fetched/scraped, then grounded. Resolves the "Bedrock can't browse" gap (was OD-3).
- **Storage:** **S3** (resumes, exports, cached source docs) behind CloudFront signed URLs.
- **Billing:** **Stripe** (Checkout + Billing + webhooks).
- **IaC:** **SST v3 / AWS CDK** (TypeScript); **GitHub Actions** CI/CD with dev/staging/prod + per-PR preview envs.
- **Edge security:** **CloudFront + AWS WAF**; secrets in **Secrets Manager**; KMS encryption at rest.

> **Grounding note:** Bedrock does not browse the web on its own, so the retrieval layer we build supplies the sources — **Serper.dev** for Google search/news discovery → fetch/scrape result URLs, plus the free EDGAR API + direct company-site crawl. Serper is cheap (≈$0.30–$1 per 1,000 queries), so cost is governed by a per-run query budget rather than being a launch blocker. This closes the former OD-3 risk.

---

## 8. Data model (core entities)

```mermaid
erDiagram
  AGENCY ||--o{ USER : employs
  AGENCY ||--o{ WORKSPACE : owns
  USER ||--o{ WORKSPACE : creates
  WORKSPACE ||--|| COMPANY : about
  WORKSPACE ||--o{ RESEARCH_RUN : has
  WORKSPACE ||--o{ SOURCE : cites
  WORKSPACE ||--o{ FACT : contains
  FACT }o--|| SOURCE : bound_to
  WORKSPACE ||--o| PREP : emits
  WORKSPACE ||--o| OPP_BRIEF : emits
  OPP_BRIEF ||--o{ BRIEF_SEND : tracked_by
  PREP ||--o{ EXPORT : produces
  AGENCY ||--o{ INVITE : issues
  INVITE }o--|| WORKSPACE : scopes
  AGENCY ||--|| SUBSCRIPTION : billed_by
  SUBSCRIPTION ||--o{ CREDIT_TXN : ledger
  USER ||--o{ AUDIT_LOG : acts
```

- **Agency** (tenant): type, branding, plan, white_label flag.
- **User:** role, status, `cognito_sub`, `agency_id`.
- **Workspace:** company + role; holds the single research base; `mode` usage (Prepare/Attract/both); owner; optional `candidate_id`.
- **Company:** canonical name, ticker, domain.
- **ResearchRun:** status, steps, source_count, timings.
- **Source:** type (filing/news/company/web/estimate), url, title, publisher, retrieved_at, trust.
- **Fact** (hard rule: non-null `source_id`): section, text, status (grounded/estimate/unverified), confidence.
- **Prep / OppBrief:** structured artifacts referencing facts; brief holds emphasis order, recruiter note, per-flag decisions, share token, co-brand.
- **BriefSend:** recipient, sent/opened/replied — response metrics.
- **Invite:** token, candidate_email, status, expiry, workspace scope.
- **Subscription / CreditTxn / Entitlement:** Stripe linkage + credit ledger.
- **AuditLog / ActivityEvent:** actor, action, target, ts.

---

## 9. Non-functional requirements

- **Performance:** dossier p50 < 3 min / p95 < 6 min; app TTI < 2.5 s; research stream first-token < 5 s.
- **Security & PII:** résumés + personal data classified PII; KMS at rest, TLS in transit, least-privilege IAM, WAF, secrets in Secrets Manager; tenant isolation enforced server-side; PII minimization + retention policy; signed URLs for private docs.
- **Compliance:** GDPR/CCPA data-subject delete/export; ToS-safe sourcing (EDGAR + public; **no** Glassdoor/LinkedIn scraping); cookie/consent on landings; SOC 2 readiness posture (logging, access control) — certification later.
- **Accuracy/trust:** 100% citation coverage gate; estimate/unverified labeling; per-fact report→review loop.
- **Reliability:** ≥ 99.5% uptime; research-run idempotency + retries; graceful thin-data handling.
- **Accessibility:** WCAG 2.1 AA on app + landings (contrast holds in both themes; keyboard nav; reduced-motion).
- **Observability:** structured logs, metrics, X-Ray traces; dashboards + alarms (run failures, latency, citation-gate violations, Stripe webhook failures); Sentry on frontend.
- **Cost:** scale-to-zero serverless; Bedrock token budgets per run; per-tenant usage metering; cost alarms.

---

## 10. Analytics & instrumentation
- Funnel: landing → pilot request → activation (first research run) → first export → paid.
- Product: research-run success/latency, citation-gate hits, brief send→open→reply, prep usefulness rating, credit consumption.
- Tooling: product analytics (e.g., PostHog/Amplitude) + CloudWatch business metrics.

---

## 11. Assumptions & open decisions

**Assumptions (correct to change):** Next.js + Python/FastAPI; SST/CDK IaC; small team (2–3 eng) on 2-week sprints; four-tier RBAC; "Your Firm" co-brand (no white-label v1).

| ID | Open decision | Recommendation |
|---|---|---|
| OD-1 | ~~Frontend deploy: OpenNext/SST vs. AWS Amplify Hosting~~ — **RESOLVED** | **SST v3 (OpenNext)** for frontend + **single IaC tool for the whole stack**. Backend (Lambda + Step Functions per OD-2, Aurora, Cognito, WebSocket API, EventBridge) needs full IaC regardless, and the Next app couples tightly to it (`StartExecution`, WS endpoint, Aurora-in-VPC, Cognito) — SST `link()` collapses the wiring into one codebase. Amplify declined (second control plane + manual IAM/endpoint seam); Terraform declined (no first-party Next.js deploy → hand-wired OpenNext). Team accepts SST ramp; concepts transfer from Terraform via Pulumi's TF-provider base. |
| OD-2 | ~~Research compute: Lambda (15-min cap) vs. Fargate task for long runs~~ — **DECIDED** | **Lambda + Step Functions (Standard workflow).** Decompose the pipeline so no single step exceeds the 15-min Lambda cap; the state machine owns retries/backoff, `Catch` → thin-data fallback, and parallel source fetch via `Map`. Pass large payloads (scraped pages, source docs) by **S3 reference**, not inline (256 KB state limit). Fargate stays a documented fallback — slotted in as a single `ecs:runTask.sync` step **only if** one step genuinely outgrows Lambda (>15 min indivisible work, or >10 GB / >6 vCPU sustained). No re-visit needed for buildout. |
| OD-3 | ~~"Free" web grounding sufficiency~~ — **RESOLVED** | **Serper.dev** (user-provided) is the v1 web-search/discovery layer; govern with a per-run query budget |
| OD-4 | Vector store needed? (pgvector vs. Bedrock KB/OpenSearch) | Defer; per-run retrieval first, add pgvector if recall is weak |
| OD-5 | Deck export depth: native builder vs. Gamma/Slides hand-off | Native PDF/PPTX + Gamma hand-off; defer deep editor |
| OD-6 | Stripe packaging final SKUs (per-Prep vs. seat vs. success-aligned) | Launch per-Prep credits + Attract seat; iterate |
| OD-7 | Data retention windows for PII (résumés, briefs) | Default 12 mo + on-demand delete; confirm legal |
| OD-8 | Team size / sprint cadence | Assumed 2–3 eng / 2-week; adjust sprint plan if different |

---

## 12. Release plan & go-to-production checklist

**Phasing (8 sprints to v1 — see `04-backlog.md` for the sprint-by-sprint map):**
- **S0** Foundations & infra → **S1** Identity/tenancy/agency admin → **S2** Research engine → **S3** Prepare core → **S4** Prepare complete + deck → **S5** Attract → **S6** Billing + landings → **S7** Hardening, security/compliance & launch.
- **Optional earlier value:** the agency landing + pilot capture can go live after S6's landing work, and a **design-partner alpha** can gate after S4 (Prepare end-to-end) before Attract/billing.

**Go-live checklist:** prod IaC + WAF; secrets rotated; Cognito prod pool; Stripe live keys + webhook verified; citation-gate enforced in prod; PII retention + delete tested; backups + PITR on Aurora; alarms + on-call runbook; load test passed; a11y audit passed; legal (ToS, privacy, cookie) published; rollback plan; pilot agencies provisioned.

---

## Appendix — references
- Design handoff & tokens: `~/Downloads/design_handoff_candidate_edge/README.md`
- Product/UX spec: `02-application-design.md`
- Market/feasibility: `01-feasibility-and-market.md`
- Backlog (epics/sprints/stories): `04-backlog.md`

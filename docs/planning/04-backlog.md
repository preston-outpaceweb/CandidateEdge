# Candidate Edge — Delivery Backlog (Epics · Sprints · Stories)

Companion to `03-PRD.md`. This is the trackable artifact — import epics/stories into Jira/Linear; IDs are stable.

## Process & estimation

- **Cadence:** 2-week sprints. **Team assumption:** 2–3 full-stack engineers (+ design done, PM = Preston). Assumed velocity **~32 pts/sprint** (adjust after S1).
- **Points:** Fibonacci `1·2·3·5·8·13`. 13 = "split me."
- **Definition of Ready (DoR):** story has acceptance criteria, design ref (screen/token), data contract, and no unresolved blocking dependency.
- **Definition of Done (DoD):** meets AC; unit/integration tests; passes the **citation gate** where facts render; a11y check (both themes); telemetry emitted; deployed to staging; reviewed; docs/runbook updated.
- **Global rule (applies to every fact-rendering story):** no fact displays without a bound source — enforced server-side, asserted in tests.

## Epic index

| Epic | Title | Sprint(s) |
|---|---|---|
| **EP-01** | Program setup & developer experience | S0 |
| **EP-02** | AWS infrastructure & IaC | S0 |
| **EP-03** | Design system & app shell | S0–S1 |
| **EP-04** | Identity, tenancy, auth & invites | S1 |
| **EP-05** | Agency admin & user/action management | S1 |
| **EP-06** | Research & grounding engine (Bedrock) | S2 |
| **EP-07** | Prepare mode | S3–S4 |
| **EP-08** | Presentation / deck builder | S4 |
| **EP-09** | Attract mode | S5 |
| **EP-10** | Sharing & candidate experience | S5 |
| **EP-11** | Billing & monetization (Stripe) | S6 |
| **EP-12** | Landing pages & marketing | S6 |
| **EP-13** | Platform admin / back-office | S7 |
| **EP-14** | Security, compliance, observability & launch | S7 |

## Sprint plan

| Sprint | Theme | Epics | Exit criteria |
|---|---|---|---|
| **S0** | Foundations & infra | EP-01, EP-02, EP-03 (start) | Monorepo + CI/CD; dev/staging envs; Aurora + Cognito + CloudFront + Bedrock access provisioned via IaC; themed app shell renders |
| **S1** | Identity, tenancy & agency admin | EP-04, EP-05, EP-03 (finish) | Recruiter signs in; agency admin manages seats; **candidate invite link works**; audit log records actions |
| **S2** | Research & grounding engine | EP-06 | New Prep triggers a grounded run; streaming run screen; facts persist only with sources; Sources screen lists citations |
| **S3** | Prepare core | EP-07 (dossier/comp/fit) | Dossier + Competitive Landscape + Your Fit render from the research base with live citation chips |
| **S4** | Prepare complete + deck | EP-07 (questions/ask/plan), EP-08 | Likely Q's, Questions-to-Ask, 30·60·90, Presentation + export — **Prepare end-to-end** |
| **S5** | Attract | EP-09, EP-10 | Two-mode Home, Roles, Opportunity Brief builder, share link, send metrics, convert-to-prep |
| **S6** | Billing & landings | EP-11, EP-12 | Stripe live (Prepare + Attract + pilot); paywalls; both landing pages; pilot modal |
| **S7** | Hardening & launch | EP-13, EP-14 | Platform admin; security/PII/compliance; observability/alarms; load + a11y; **go-live** |

> **Gate after S4:** Prepare is end-to-end → run a **design-partner alpha** before committing S5–S7. **Earliest public value:** agency landing + pilot capture can ship mid-S6.

---

## EP-01 · Program setup & developer experience (S0)

| ID | Story | Pts |
|---|---|---|
| **CE-01-01** | As an engineer, I want a TS monorepo (web app, landings, API, infra, shared design tokens) so work is consistent. **AC:** pnpm/turbo workspaces; shared `tokens` package; lint/format/typecheck wired. | 3 |
| **CE-01-02** | As an engineer, I want CI on every PR so regressions are caught. **AC:** GitHub Actions runs typecheck/lint/test/build; required checks; preview env per PR. | 5 |
| **CE-01-03** | As an engineer, I want a Next.js (App Router, TS) scaffold for app + both landings so routing exists. **AC:** `/app/*` authed shell + `/agencies` + `/candidates` landing routes render. | 3 |
| **CE-01-04** | As an engineer, I want a Python/FastAPI service scaffold for the research pipeline so AI work has a home. **AC:** packaged for Lambda; local run; health check; shared types contract with web. | 3 |
| **CE-01-05** | As an engineer, I want secrets/config per environment so no secrets are committed. **AC:** Secrets Manager + typed config loader; `.env` only for local. | 2 |

## EP-02 · AWS infrastructure & IaC (S0)

| ID | Story | Pts |
|---|---|---|
| **CE-02-01** | As an operator, I want all infra as code (SST/CDK) so envs are reproducible. **AC:** dev/staging/prod stacks; one-command deploy; tagged resources. | 5 |
| **CE-02-02** | As an operator, I want Aurora Serverless v2 (Postgres) provisioned with migrations so data persists. **AC:** VPC + Aurora; PITR backups; migration tool (Prisma/Alembic); seed script. | 5 |
| **CE-02-03** | As an operator, I want CloudFront + S3 + WAF for delivery so the app is served securely. **AC:** CDN for static + SSR; WAF managed rules; signed URLs for private S3. | 5 |
| **CE-02-04** | As an operator, I want API Gateway (REST + WebSocket) + Lambda wiring so the API and research stream work. **AC:** REST routes; WebSocket connect/stream/disconnect; IAM least-privilege. | 5 |
| **CE-02-05** | As an operator, I want Bedrock access + model-invocation IAM + token budgeting so AI calls are governed. **AC:** Bedrock enabled (Claude); per-call logging; cost guardrail/alarm. | 3 |
| **CE-02-06** | As an operator, I want a baseline observability stack so issues are visible. **AC:** CloudWatch dashboards + X-Ray; log retention; first alarms (5xx, Lambda errors). | 3 |

## EP-03 · Design system & app shell (S0–S1)

| ID | Story | Pts |
|---|---|---|
| **CE-03-01** | As a user, I want the two-theme token system (dark default/light) so the UI matches the brand. **AC:** all README tokens implemented as CSS vars; `data-theme` provider; persisted `ce-theme`; `.35s` transitions. | 5 |
| **CE-03-02** | As a user, I want the persistent left rail + top bars so I can navigate. **AC:** 266px rail; nav groups + counts + color dots; active highlight; credits indicator; theme toggle; rail→drawer < 1100px. | 5 |
| **CE-03-03** | As a user, I want the **trust components** (citation chip, source-type dots, estimate/`⚑ UNVERIFIED` flag, "won't guess" callout, status pills) as reusable primitives. **AC:** Storybook entries; pixel-accurate to tokens; used by all fact-rendering screens. | 5 |
| **CE-03-04** | As a user, I want the **"Ask in the room"** footer component so research turns into questions consistently. **AC:** divider + clay eyebrow + 1–2 grounded questions each citable; default/hover-edit/export-hidden states. | 3 |
| **CE-03-05** | As an engineer, I want client routing mapped to real routes so deep links work. **AC:** every `data-screen` → route; back/forward; auth-guarded `/app/*`. | 3 |

## EP-04 · Identity, tenancy, auth & invites (S1)

| ID | Story | Pts |
|---|---|---|
| **CE-04-01** | As a recruiter, I want to sign up/sign in (Cognito) so I can access my desk. **AC:** hosted/embedded auth; password reset; session refresh; `agency_id`+role claims. | 5 |
| **CE-04-02** | As the platform, I want multi-tenant isolation so firms can't see each other's data. **AC:** row-level `agency_id` enforced server-side; tests prove cross-tenant denial. | 5 |
| **CE-04-03** | As a recruiter/agency admin, I want to **invite a candidate via a magic link** so they can access their Prep. **AC:** tokenized invite → SES email; link opens scoped Prep; passwordless or set-password; token expiry + single-workspace scope. | 8 |
| **CE-04-04** | As a candidate, I want a simple first-run onboarding so I land in my workspace. **AC:** accept invite → minimal profile → dossier; no access beyond own workspace. | 3 |
| **CE-04-05** | As the platform, I want RBAC enforced on every endpoint so permissions hold. **AC:** middleware maps Cognito group→role→capability (per PRD §4.1); unauthorized → 403; covered by tests. | 5 |

## EP-05 · Agency admin & user/action management (S1)

| ID | Story | Pts |
|---|---|---|
| **CE-05-01** | As an agency admin, I want to manage my firm's recruiters & seats so I control access. **AC:** invite/disable recruiters; assign roles; seat usage vs. plan; agency-type set (exec search/outplacement/in-house TA). | 5 |
| **CE-05-02** | As an agency admin, I want firm branding (logo chip, accent) so artifacts are co-branded. **AC:** upload logo + pick accent; reflected in briefs/decks; "Your Firm" default. | 3 |
| **CE-05-03** | As an agency admin, I want an **audit log of actions** so I can govern usage. **AC:** records invite/research/share/export/billing events with actor+target+ts; filterable; firm-scoped. | 5 |
| **CE-05-04** | As the platform, I want the **conflict rule** enforced so in-house TA can't use Prepare. **AC:** agency-type gates Prepare; Attract open to all; UI hides + API blocks. | 3 |
| **CE-05-05** | As a recruiter, I want domain events emitted so Home's activity feed is live. **AC:** EventBridge events (prep ready, brief sent, invite sent) → activity feed rows. | 3 |

## EP-06 · Research & grounding engine — Bedrock (S2) — *core*

| ID | Story | Pts |
|---|---|---|
| **CE-06-01** | As the system, I want company resolution (name→ticker/domain) so sourcing is targeted. **AC:** resolver with disambiguation; stores canonical Company; handles private (no ticker). | 5 |
| **CE-06-02** | As the system, I want SEC EDGAR ingestion so financial facts are grounded & free. **AC:** fetch latest filings via EDGAR API; extract figures with source URL+date; respect rate limits + User-Agent. | 8 |
| **CE-06-03** | As the system, I want **Serper.dev** web discovery + company-site retrieval so non-filing facts are grounded. **AC:** Serper.dev Google search/news returns ranked URLs; fetch/scrape those + crawl the company site; each snippet retains URL/title/publisher/retrieved-at; Serper key in Secrets Manager; per-run query budget + cost guard. | 8 |
| **CE-06-04** | As the system, I want a Bedrock extraction step that **binds every claim to a source** so nothing is fabricated. **AC:** Claude prompt returns claims with source refs; **claims without a source are dropped/flagged**; estimate/unverified classified; persisted to Fact+Source. | 13 |
| **CE-06-05** | As the system, I want the research pipeline orchestrated by Step Functions so long runs are reliable. **AC:** resolve→fetch→extract→assemble; retries/idempotency; partial-failure → thin-data result, not crash. | 8 |
| **CE-06-06** | As a recruiter, I want the **streaming research-run screen** so I see value being built. **AC:** live "reading…" log + per-section progress + source counts over WebSocket; honest thin-data messaging; completes to `● GROUNDED`. | 8 |
| **CE-06-07** | As a recruiter, I want the **Sources** screen so citations are auditable. **AC:** table with type dots + trust column + filter chips; every chip elsewhere links here; exportable. | 5 |
| **CE-06-08** | As a recruiter, I want to **flag/correct a fact** so errors are fixable. **AC:** flag → review state; correct/regenerate section re-grounds; change audited. | 5 |

## EP-07 · Prepare mode (S3–S4)

| ID | Story | Pts | Sprint |
|---|---|---|---|
| **CE-07-01** | As a recruiter, I want the **New Prep** form so I can start a workspace. **AC:** company+role+JD required; optional résumé/date/interviewer/type/"present?" toggle; triggers research run. | 5 | S3 |
| **CE-07-02** | As a user, I want the **Dossier** tabbed reading view so I can study the company. **AC:** Snapshot/Financials/Products/Leadership/News/Culture tabs; right-rail Sources; citation chips on every fact; stat tiles; "ASK ABOUT THIS" module. | 8 | S3 |
| **CE-07-03** | As a user, I want highlight → add-to-plan/deck so I can curate. **AC:** select text → action menu; item flows to 30·60·90 or deck with its source. | 3 | S3 |
| **CE-07-04** | As a user, I want the **Competitive Landscape** so I understand rivals. **AC:** 2×2 positioning map + head-to-head table + SWOT + "why this matters" + ask module; all cited. | 8 | S3 |
| **CE-07-05** | As a user, I want **Your Fit** so I can frame strengths/gaps. **AC:** fit-score banner; matched strengths/gaps; keyword chips; ask module; uses JD+résumé. | 5 | S3 |
| **CE-07-06** | As a user, I want **Likely Questions** with talk tracks so I can prep answers. **AC:** grouped questions; each → dossier-grounded talk track; star; (send-to-practice hook). | 5 | S4 |
| **CE-07-07** | As a user, I want **Questions to Ask** as a printable sheet. **AC:** grouped smart questions + sticky sheet preview; printable/exportable; citable. | 3 | S4 |
| **CE-07-08** | As a user, I want the **30·60·90 Plan** so I can present a plan. **AC:** Learn/Contribute/Own columns + goals + success criteria; role-aware template; items link to source facts; add-to-presentation. | 8 | S4 |

## EP-08 · Presentation / deck builder (S4)

| ID | Story | Pts |
|---|---|---|
| **CE-08-01** | As a user, I want to **generate a deck** from the research base so I have a presentation fast. **AC:** one-click assembles slides from selected sections + comp map + 30·60·90; each slide retains source trail. | 8 |
| **CE-08-02** | As a user, I want a slide rail + canvas + source/notes panel so I can review/edit. **AC:** reorder/select slides; light inline text edit; notes panel; per-slide **"Ask on this slide"** footer (export-hidden default). | 5 |
| **CE-08-03** | As a user, I want co-branding so the deck carries firm + target identity. **AC:** firm logo/accent + target colors; toggle source-appendix slides. | 3 |
| **CE-08-04** | As a user, I want exports so I can use the deck. **AC:** PDF + PPTX server-side render; Google Slides + Gamma hand-off; export audited + `↑ EXPORTED` pill; export gated by entitlement. | 8 |

## EP-09 · Attract mode (S5)

| ID | Story | Pts |
|---|---|---|
| **CE-09-01** | As a recruiter, I want the **two-mode Home** desk so I see the whole funnel. **AC:** stats row (open roles/briefs sent/active candidates/next final round); Prepare column (cards→dossier) + Attract column (cards→brief w/ sent·replied·response%); activity feed. | 8 |
| **CE-09-02** | As a recruiter, I want the **Roles** sourcing list so I manage open roles. **AC:** stats (open/sent/avg response/engaged); role-card grid→brief; new-role card; statuses BRIEF READY/RESEARCHING. | 5 |
| **CE-09-03** | As a recruiter, I want the **Opportunity Brief builder** so I assemble a co-branded brief. **AC:** 3-col grid with `minmax` floors (center ≥340px); left "LEAD WITH" reorderable chips + recruiter note; center co-branded canvas with citation chips + "WHY NOW" + "EVERY FACT SOURCED". | 13 |
| **CE-09-04** | As a recruiter, I want the **Risk Flags** panel so I curate honestly. **AC:** recruiter-only; per-flag keep/address/omit; negatives never auto-published; omissions recorded to audit. | 5 |
| **CE-09-05** | As a recruiter, I want **Convert to Prep** so research is reused. **AC:** brief workspace → spins a Prepare workspace sharing the same research base. | 3 |
| **CE-09-06** | As a recruiter, I want **send tracking** so I measure outreach. **AC:** Copy Outreach + Share Link + PDF; per-send recipient + opened/replied; response% rolls up to Roles/Home. | 5 |

## EP-10 · Sharing & candidate experience (S5)

| ID | Story | Pts |
|---|---|---|
| **CE-10-01** | As a recruiter, I want a **tokenized brief share link** so sourced candidates can view without login. **AC:** public, revocable, optional expiry; co-branded "powered by Candidate Edge"; view tracked. | 5 |
| **CE-10-02** | As a sourced candidate, I want a clean read-only brief view so I can evaluate the role. **AC:** responsive read view; citation chips intact; no recruiter-only panels exposed. | 3 |
| **CE-10-03** | As the platform, I want share-link security so links can't leak data. **AC:** unguessable tokens; revoke; rate-limited; no PII beyond the brief; analytics on opens. | 3 |

## EP-11 · Billing & monetization — Stripe (S6)

| ID | Story | Pts |
|---|---|---|
| **CE-11-01** | As the platform, I want Stripe integration + webhooks so payments are reliable. **AC:** Checkout + Billing; webhook endpoint verified/idempotent; customer↔agency linkage. | 8 |
| **CE-11-02** | As the platform, I want a **credit ledger + entitlements** so access maps to purchases. **AC:** credit txns; entitlement checks; free first-dossier preview (locked export). | 8 |
| **CE-11-03** | As a buyer, I want **Prepare pricing** (per-Prep credit ~$19, 3-pack ~$39, seat, annual) so I can pay per candidate. **AC:** SKUs in Stripe; purchase flow; credits applied; paywalls at export + competitive-map. | 5 |
| **CE-11-04** | As a buyer, I want **Attract pricing** (seat $149/mo, per-role packs, bundled) so I can pay per role. **AC:** subscription + pack SKUs; per-role entitlement; brief-share gated. | 5 |
| **CE-11-05** | As a buyer, I want the **pilot** offer so I can start cheaply. **AC:** $490-or-free, 10 licenses; pilot provisioning; expiry → upsell. | 3 |
| **CE-11-06** | As a buyer, I want invoices, plan changes & dunning so billing is self-serve. **AC:** customer portal; proration; failed-payment recovery; billing events audited. | 5 |

## EP-12 · Landing pages & marketing (S6)

| ID | Story | Pts |
|---|---|---|
| **CE-12-01** | As the firm buyer, I want the **agency landing** so I understand and start a pilot. **AC:** all 15 sections per README; sticky blurred nav; theme toggle; responsive. | 8 |
| **CE-12-02** | As a visitor, I want the **pilot modal** so I can request access. **AC:** firm/email/type segmented control → submit → CRM/notify + confirmation. | 3 |
| **CE-12-03** | As a candidate visitor, I want the **consumer landing** so I get context. **AC:** page + monthly⇄annual toggle (Pro $29→$20, Teams $99→$69) as state; "For firms →" cross-link. | 5 |
| **CE-12-04** | As marketing, I want SEO/OG/analytics so the pages perform. **AC:** meta/OG tags; sitemap/robots; analytics + funnel events; Lighthouse ≥ 90. | 3 |

## EP-13 · Platform admin / back-office (S7)

| ID | Story | Pts |
|---|---|---|
| **CE-13-01** | As a platform admin, I want to manage agencies & global users so I can operate the business. **AC:** list/search/disable; plan + usage view; create/seed agencies. | 5 |
| **CE-13-02** | As a platform admin, I want audited support impersonation so I can help firms safely. **AC:** time-boxed impersonation; every action audited + banner; revocable. | 5 |
| **CE-13-03** | As a platform admin, I want a fact-report/abuse queue so accuracy issues are triaged. **AC:** flagged facts + reports queue; resolve/dismiss; feeds quality metrics. | 3 |
| **CE-13-04** | As a platform admin, I want feature flags so I can gate rollout. **AC:** per-agency flags (Attract, billing tiers); runtime toggle. | 3 |

## EP-14 · Security, compliance, observability & launch (S7)

| ID | Story | Pts |
|---|---|---|
| **CE-14-01** | As the platform, I want PII handling + retention so candidate data is safe. **AC:** classify résumés/personal data; encryption at rest/in transit; retention windows; signed URLs. | 5 |
| **CE-14-02** | As a data subject, I want GDPR/CCPA export & delete so I control my data. **AC:** self-serve/admin export+delete; cascades across S3/Aurora; audited. | 5 |
| **CE-14-03** | As the platform, I want hardened edge + abuse controls so we resist attacks. **AC:** WAF rules; rate limits; bot protection on share links + auth; secrets rotation. | 3 |
| **CE-14-04** | As on-call, I want alarms + runbooks so incidents are handled. **AC:** alarms (run failures, latency, **citation-gate violations**, webhook failures, 5xx); dashboards; runbook + on-call. | 5 |
| **CE-14-05** | As the team, I want load + a11y + UAT sign-off so launch is safe. **AC:** load test to target concurrency; WCAG 2.1 AA audit (both themes); UAT with pilot data; bug bar met. | 5 |
| **CE-14-06** | As the business, I want legal + go-live so we can sell. **AC:** ToS/privacy/cookie published; prod Stripe live; pilot agencies provisioned; rollback plan; **go/no-go** met (PRD §12 checklist). | 3 |

---

## Capacity sanity check

Total ≈ **300 points across 14 epics**. At ~32 pts/sprint that's ~9–10 sprints of raw work; the 8-sprint plan assumes some parallelism (infra + design system in S0; Attract + sharing in S5; billing + landings in S6) across 2–3 engineers. **If solo or behind, the natural cut line is the S4 alpha gate** — ship Prepare to design partners, then fund Attract + billing. Re-baseline velocity after S1.

## Suggested labels for import
`epic:EP-0X` · `area:{infra,auth,research,prepare,attract,billing,landing,admin,security}` · `risk:high` (CE-04-03, CE-06-04, CE-06-05, CE-09-03, CE-11-01) · `gate:citation` (all fact-rendering stories).

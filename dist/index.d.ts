/**
 * Canonical permission registry for the Rello ecosystem.
 *
 * Single source of truth for the inter-app permission slugs that gate every
 * service-to-service auth boundary across Rello + 10 spokes + 6 engines.
 *
 * v0.1.0 sourcing: content (slug / label / description / validatedBy) is
 * lifted verbatim from `@rello-platform/api-client@1.10.1`'s embedded
 * `src/permissions.ts` (the bridge state shipped via Rello commit f0e741e5
 * a.k.a. "Doc B"). The api-client embedding retires in a future phase when
 * Rello receivers re-target imports from `@rello-platform/api-client` to
 * `@rello-platform/permissions` (one-line per receiver).
 *
 * Shape (Doc A): Doc A's `PermissionDefinition` interface adds `grantedTo`
 * to the api-client shape — every entry now carries the per-spoke
 * "which callers' keys hold this permission" metadata. v0.1.0 ships every
 * `grantedTo` as `[]` because the value is hand-authored from current
 * `ApiKey` table state and refined post-publish without a major version bump.
 *
 * `validatedBy` arrays are CI-derived (see `scripts/regenerate-validatedby.ts`).
 * v0.1.0 carries the api-client snapshot's hand-authored values intentionally
 * — they reflect accurate semantic state today (api-client receivers gate
 * accordingly), and the codegen against current consumers (most of which still
 * reference api-client's PERMISSIONS, not this package's PERMISSIONS) would
 * produce empty arrays. As consumers re-target to this package in subsequent
 * phases, the codegen takes over and overwrites these values from receiver
 * grep results.
 *
 * Provenance:
 *   - Spec:   ~/RELLO TO BE BUILT/PERMISSIONS-CANONICALIZATION.md (Doc A, 2026-04-25)
 *   - Bridge: rello-platform/api-client@v1.10.1 src/permissions.ts (Doc B)
 *   - Pattern reference: @rello-platform/slugs
 */
import type { PlatformSlug } from "@rello-platform/slugs";
export interface PermissionDefinition {
    /** Wire-format slug as it appears on `ApiKey.permissions` and in receiver checks. */
    readonly slug: string;
    /** Short human-readable label for picker UI options. */
    readonly label: string;
    /** Sentence-form description shown in picker tooltips and minted-key audits. */
    readonly description: string;
    /**
     * Apps/engines that gate on this permission in their receiver code.
     * CI-derived (`scripts/regenerate-validatedby.ts`) — do not hand-edit.
     */
    readonly validatedBy: readonly PlatformSlug[];
    /**
     * Apps/engines whose currently-active `ApiKey` rows carry this permission.
     * Hand-authored from current `ApiKey` table state; refined post-publish
     * as Rello's picker UI surfaces grant patterns. v0.1.0 entries are `[]`
     * pending the picker UI work in a later phase of Doc A.
     */
    readonly grantedTo: readonly PlatformSlug[];
}
export declare const PERMISSIONS: {
    readonly LEADS_READ: {
        readonly slug: "leads:read";
        readonly label: "Read leads";
        readonly description: "Read lead records via `/api/leads/*` (sub-resources: emails, phones, custom-fields, etc.).";
        readonly validatedBy: readonly ["rello"];
        readonly grantedTo: readonly [];
    };
    readonly LEADS_WRITE: {
        readonly slug: "leads:write";
        readonly label: "Write leads";
        readonly description: "Create or update lead records via `/api/leads/*` (sub-resources: emails, phones, custom-fields, co-borrower, milo-insights, etc.).";
        readonly validatedBy: readonly ["rello"];
        readonly grantedTo: readonly [];
    };
    readonly LEADS_DELETE: {
        readonly slug: "leads:delete";
        readonly label: "Delete leads";
        readonly description: "Delete lead records via `/api/leads/*`.";
        readonly validatedBy: readonly ["rello"];
        readonly grantedTo: readonly [];
    };
    readonly CUSTOM_FIELDS_WRITE: {
        readonly slug: "custom-fields:write";
        readonly label: "Write lead custom fields";
        readonly description: "Rello receiver — narrow write access to lead custom-field sub-resource (`/api/leads/[id]/custom-fields/*`). Minimum-grant alternative to `leads:write` for callers that only need to attach scoring outputs or app-derived key/value attributes to an existing lead. Granted to The Oven for ColdLeadRevival + OvenScore attribute writebacks per Q4.1 lock.";
        readonly validatedBy: readonly ["rello"];
        readonly grantedTo: readonly [];
    };
    readonly REALTOR_PROSPECTS_WRITE: {
        readonly slug: "realtor-prospects:write";
        readonly label: "Write realtor prospects";
        readonly description: "Write access to RealtorProspect intake + lifecycle endpoints on Rello. Granted to PathfinderPro for cross-app event-attendee intake signals (pathfinder-pro.realtor_prospect.intake_received) — receiver creates RealtorProspect + Activity + AuditLog inside a single $transaction and invokes the Wave-3 Milo nurture boundary helper post-commit.";
        readonly validatedBy: readonly ["rello"];
        readonly grantedTo: readonly [];
    };
    readonly REFERRAL_EDGES_WRITE: {
        readonly slug: "referral-edges:write";
        readonly label: "Write referral edges";
        readonly description: "Rello receiver — write access to the canonical ReferralEdge graph via `/api/referral-edges/*`. Used by The Oven to materialize explicit referral relationships (ReferralProgram acknowledgments, ImplicitReferral promotions, NetworkScore inputs) into Rello's relational store. Per ownership matrix: The Oven owns surfacing + scoring; Rello owns the canonical edge rows.";
        readonly validatedBy: readonly ["rello"];
        readonly grantedTo: readonly [];
    };
    readonly JOURNEYS_READ: {
        readonly slug: "journeys:read";
        readonly label: "Read journeys";
        readonly description: "Read journey definitions and enrollments.";
        readonly validatedBy: readonly ["rello"];
        readonly grantedTo: readonly [];
    };
    readonly JOURNEYS_WRITE: {
        readonly slug: "journeys:write";
        readonly label: "Write journeys";
        readonly description: "Create or update journey definitions and enrollments.";
        readonly validatedBy: readonly ["rello"];
        readonly grantedTo: readonly [];
    };
    readonly JOURNEYS_EXECUTE: {
        readonly slug: "journeys:execute";
        readonly label: "Execute journeys";
        readonly description: "Trigger journey execution steps.";
        readonly validatedBy: readonly ["rello"];
        readonly grantedTo: readonly [];
    };
    readonly WEBHOOKS_READ: {
        readonly slug: "webhooks:read";
        readonly label: "Read webhooks";
        readonly description: "Read webhook subscription configuration.";
        readonly validatedBy: readonly ["rello"];
        readonly grantedTo: readonly [];
    };
    readonly WEBHOOKS_WRITE: {
        readonly slug: "webhooks:write";
        readonly label: "Write webhooks";
        readonly description: "Create or update webhook subscriptions.";
        readonly validatedBy: readonly ["rello"];
        readonly grantedTo: readonly [];
    };
    readonly WEBHOOKS_DELIVER: {
        readonly slug: "webhooks:deliver";
        readonly label: "Deliver outbound webhook";
        readonly description: "Rello → spoke outbound webhook delivery. Attached to per-spoke (appSource=RELLO, targetApp=<SPOKE>) keys; checked by the spoke's receiver after the Bearer hash matches. Replaces the HMAC signature pattern per DISCOVERED-WEBHOOK-SIGNATURE-HEADER-MISMATCH-042226.";
        readonly validatedBy: readonly ["newsletter-studio"];
        readonly grantedTo: readonly [];
    };
    readonly EVENTS_WRITE: {
        readonly slug: "events:write";
        readonly label: "Write events";
        readonly description: "Write events into Rello's event stream — used by spoke webhooks (Rello receives newsletter open/click/bounce/unsubscribe, drumbeat post events, etc.) and by Rello-internal callers.";
        readonly validatedBy: readonly ["rello"];
        readonly grantedTo: readonly [];
    };
    readonly SOURCE_EVENTS_WRITE: {
        readonly slug: "source-events:write";
        readonly label: "Mint canonical source event (relloEventId)";
        readonly description: "Spoke → Rello mint of the canonical cross-app origination event. POST /api/events/source idempotently upserts a thin SourceEvent row (== relloEventId) keyed on (tenantId, sourceApp, externalEventId); held by OHH (OPEN_HOUSE_HUB → RELLO) and PFP (PATHFINDER_PRO → RELLO) outbound keys. Distinct from leads:write — minting an attribution event is not a lead write (least-privilege boundary, Kelly-locked 2026-06-01). SPEC-CANONICAL-RELLO-EVENT-ID Phase 1.";
        readonly validatedBy: readonly ["rello"];
        readonly grantedTo: readonly [];
    };
    readonly SOURCE_EVENTS_READ: {
        readonly slug: "source-events:read";
        readonly label: "Resolve canonical source event (relloEventId)";
        readonly description: "Spoke → Rello resolution of a canonical relloEventId. GET /api/events/source/[relloEventId] returns the thin tenant-scoped metadata (name/date/host/sourceApp/externalEventId). Rello is the single resolution authority; apps do NOT cross-resolve each other's local event rows. SPEC-CANONICAL-RELLO-EVENT-ID Phase 1.";
        readonly validatedBy: readonly ["rello"];
        readonly grantedTo: readonly [];
    };
    readonly ALERT_EVENTS_WRITE: {
        readonly slug: "alert-events:write";
        readonly label: "Write AlertEvent (engine + spoke-self-reported ops alerts)";
        readonly description: "Per-spoke + per-engine writers POST to /api/admin/alert-events to surface ops alerts (schema drift, queue stuck, MLS sync lag, R2 saturation, decision-rate anomaly, etc.) in Platform Admin System Health UI. AlertEvent model at Rello/prisma/schema.prisma:10111; existing read consumers documented in model docstring. First writer added per BUILD-|-WORKSTREAM/PROD-VS-CODE-SCHEMA-DRIFT-DETECTION/ 2026-05-18 (closes Rule M observation that AlertEvent model had zero writers despite UI + helper + GET endpoint shipped).";
        readonly validatedBy: readonly ["rello"];
        readonly grantedTo: readonly [];
    };
    readonly ENGINE_ACCESS: {
        readonly slug: "engine:access";
        readonly label: "Engine access";
        readonly description: "Allows a key to call platform-service engine endpoints (Milo, Property, Content, Report, Journey, Drumbeat Video). Required for any engine-cluster receiver per Auth-Fragmentation Phase 2.";
        readonly validatedBy: readonly ["milo-engine", "property-engine", "content-engine", "report-engine", "journey-engine", "drumbeat-video-engine"];
        readonly grantedTo: readonly [];
    };
    readonly NURTURE_OUTCOMES_WRITE: {
        readonly slug: "nurture-outcomes:write";
        readonly label: "Write nurture outcomes (Rello → Milo /api/outcome)";
        readonly description: "Rello → Milo Engine POST /api/outcome and POST /api/outcome/delivered: learning outcomes (sent / opened / clicked / replied / converted / complained) and the delivery hop-2 echo that stamps the LeadContentHistory vault row. Milo's outcome-caller gate requires appSource RELLO plus this permission and refuses every other caller with 403 refused_caller. Held by the RELLO → MILO_ENGINE outbound key; validated by Milo Engine.";
        readonly validatedBy: readonly ["milo-engine"];
        readonly grantedTo: readonly ["rello"];
    };
    readonly NEWSLETTERS_SEND: {
        readonly slug: "newsletters:send";
        readonly label: "Send newsletter (per-recipient nurture)";
        readonly description: "Rello → NS dispatch via /api/newsletters/blueprint-send. Required for per-recipient nurture sends to flow through the centralized NS pipeline. Closed a SHAPE-01-class env-var Bearer compare per DISCOVERED-RELLO-NS-ENV-DRIFT-042426.";
        readonly validatedBy: readonly ["newsletter-studio"];
        readonly grantedTo: readonly [];
    };
    readonly NEWSLETTERS_SEND_LIFECYCLE: {
        readonly slug: "newsletters:send-lifecycle";
        readonly label: "Send lifecycle email (spoke-emitted)";
        readonly description: "Spoke → NS dispatch via /api/newsletters/lifecycle-send. Distinct from newsletters:send (Milo-curated nurture via blueprint-send) — this covers spoke-emitted lifecycle emails (MI subscribe-welcome first; HS/HR/OHH welcomes; PA-004 hot-rate-alert) that share the SendAttempt idempotency invariant but are token-substituted templates triggered by spoke events rather than nurture decision flow. Closes the LIFECYCLE_SEND_API_KEY env-var Bearer bypass per CENTRALIZED-API-KEY-MIGRATION Phase 5b.";
        readonly validatedBy: readonly ["newsletter-studio"];
        readonly grantedTo: readonly [];
    };
    readonly PREVIEW_READ: {
        readonly slug: "preview:read";
        readonly label: "Read newsletter preview";
        readonly description: "Spoke → NS dispatch via /api/preview/blueprint and /api/preview/content-package. Render-only HTML preview surfaces — no Mailgun, no DB writes, no SendAttempt. Used by Harvest Home and other spokes to preview Milo-composed nurture emails before send. Closes the NS_APP_SECRET X-App-Secret env-var bypass per CENTRALIZED-API-KEY-MIGRATION Phase 5b.";
        readonly validatedBy: readonly ["newsletter-studio"];
        readonly grantedTo: readonly [];
    };
    readonly LAB_SEND_TEST: {
        readonly slug: "lab:send-test";
        readonly label: "Send lab test newsletter";
        readonly description: "Spoke → NS dispatch via /api/lab/send-test. One-off test sends from the design lab with up to 10 recipients per request — creates a real NewsletterSend row so footer links resolve. Closes the NS_APP_SECRET X-App-Secret env-var bypass per CENTRALIZED-API-KEY-MIGRATION Phase 5b.";
        readonly validatedBy: readonly ["newsletter-studio"];
        readonly grantedTo: readonly [];
    };
    readonly TENANTS_VALIDATE: {
        readonly slug: "tenants:validate";
        readonly label: "Validate tenants";
        readonly description: "Cross-app tenant validation lookups.";
        readonly validatedBy: readonly ["rello"];
        readonly grantedTo: readonly [];
    };
    readonly FLOWS_CREATE: {
        readonly slug: "flows:create";
        readonly label: "Create flow";
        readonly description: "NS receiver — POST /api/flows. Used by Rello → NS launchCampaign. Kept narrow so a compromised key cannot exfiltrate newsletters / messaging / contacts.";
        readonly validatedBy: readonly ["newsletter-studio"];
        readonly grantedTo: readonly [];
    };
    readonly FLOWS_MANAGE: {
        readonly slug: "flows:manage";
        readonly label: "Manage flow";
        readonly description: "NS receiver — GET/PUT/DELETE /api/flows/[id]. Used by Rello → NS launchCampaign + addLeadsToCampaign.";
        readonly validatedBy: readonly ["newsletter-studio"];
        readonly grantedTo: readonly [];
    };
    readonly FLOWS_SUBSCRIBE: {
        readonly slug: "flows:subscribe";
        readonly label: "Subscribe leads to flow";
        readonly description: "NS receiver — POST /api/flows/[id]/leads. Used by Rello → NS addLeadsToCampaign.";
        readonly validatedBy: readonly ["newsletter-studio"];
        readonly grantedTo: readonly [];
    };
    readonly FLOWS_READ_MILO_MANAGED: {
        readonly slug: "flows:read-milo-managed";
        readonly label: "Read Milo-managed flows";
        readonly description: "NS receiver — GET /api/flows/milo-managed/leads. Used by Rello to read enrollment state on Milo-managed flows during nurture decisions.";
        readonly validatedBy: readonly ["newsletter-studio"];
        readonly grantedTo: readonly [];
    };
    readonly FLOWS_READ: {
        readonly slug: "flows:read";
        readonly label: "Read lead flow subscriptions";
        readonly description: "NS receiver — GET /api/leads/[id]/flows. Returns the active FlowSubscription rows + recent FlowTransition history for a given lead. Spoke-scoped per-lead enrollment read (distinct from flows:read-milo-managed Milo fan-out read). Used by The Oven monthly equity digest, post-close welcome, scheduled review requests etc. to check enrollment state before acting. Validated by NS's platform-key-validator.";
        readonly validatedBy: readonly ["newsletter-studio"];
        readonly grantedTo: readonly [];
    };
    readonly ENGAGEMENT_READ: {
        readonly slug: "engagement:read";
        readonly label: "Read engagement";
        readonly description: "NS receiver — GET /api/leads/[id]/engagement. Used by Milo Engine and Rello to read NS-side engagement summaries (open/click history, last-engagement timestamps).";
        readonly validatedBy: readonly ["newsletter-studio"];
        readonly grantedTo: readonly [];
    };
    readonly INJECTIONS_READ: {
        readonly slug: "injections:read";
        readonly label: "Read content injections";
        readonly description: "NS receiver — GET /api/injections/active. Used by Milo Engine and Rello to read the active content-injection rules NS will apply at compose time.";
        readonly validatedBy: readonly ["newsletter-studio"];
        readonly grantedTo: readonly [];
    };
    readonly SUBJECT_PREFERENCES_READ: {
        readonly slug: "subject-preferences:read";
        readonly label: "Read subject preferences";
        readonly description: "NS receiver — GET /api/internal/subject-preferences. Used by Milo Engine to read tenant-level subject-line generation preferences.";
        readonly validatedBy: readonly ["newsletter-studio"];
        readonly grantedTo: readonly [];
    };
    readonly SUPPRESSION_LIFT: {
        readonly slug: "suppression:lift";
        readonly label: "Lift suppression (NS receiver)";
        readonly description: "NS receiver — POST /api/webhooks/rello/suppression-lift. Used by Rello to confirm a re-opt-in has happened so NS can clear the local Suppression row.";
        readonly validatedBy: readonly ["newsletter-studio"];
        readonly grantedTo: readonly [];
    };
    readonly DOMAINS_READ: {
        readonly slug: "domains:read";
        readonly label: "Read agent-sending-domain warmup state";
        readonly description: "NS receiver — GET /api/domains/agent/[agentId]. Returns the per-agent Mailgun-subdomain warmup state (PROVISIONING|WARMING|READY|SUSPENDED + warmupProgress + estimatedReadyDate) so callers can decide whether to route a send through the warmed agent subdomain or fall back to the brokerage-level domain. Closes the legacy X-API-Key bypass on The Oven's `domain-check.ts` per CENTRALIZED-API-KEY-MIGRATION Phase C — restores the agent-custom-warmed-domain feature (was silently always falling back to brokerage because the receiver was missing). Validated by NS's requireServiceBearer.";
        readonly validatedBy: readonly ["newsletter-studio"];
        readonly grantedTo: readonly ["the-oven"];
    };
    readonly DOMAINS_WRITE: {
        readonly slug: "domains:write";
        readonly label: "Provision a per-agent warmed sending domain";
        readonly description: "NS receiver — POST /api/domains/agent. Creates AgentDomain row in WARMING + calls Mailgun provisionSendingDomain(agentSlug) to create the {slug}.mg.nsmail.app subdomain + provisions the reply-tracking inbound route + sets warmupStarted=now. Kicks off the existing warmup-domains daily Trigger.dev task which advances WARMING → ACTIVE over 60 days. Idempotent: returns the existing row if one is already present for the agent. Initiated by Rello platform admin UI. Validated by NS's requireServiceBearer.";
        readonly validatedBy: readonly ["newsletter-studio"];
        readonly grantedTo: readonly ["rello"];
    };
    readonly TEMPLATES_READ: {
        readonly slug: "templates:read";
        readonly label: "List Growth-usable designs";
        readonly description: "NS receiver — GET /api/service/templates?scope=growth. Lists the email designs the Rello Growth house may send with: the Rello Platform designs and the Growth house's own, read from those two tenants only. Held by the Rello → Newsletter Studio key; validated by NS's platform-key-validator (ApiKey path).";
        readonly validatedBy: readonly ["newsletter-studio"];
        readonly grantedTo: readonly ["rello"];
    };
    readonly TEMPLATES_COPY: {
        readonly slug: "templates:copy";
        readonly label: "Copy a design into the Growth house";
        readonly description: "NS receiver — POST /api/service/templates/{id}/use-for-growth. Copies a Rello Platform design into the Growth house's own template set so its Growth emails can render with it; the source design is never written, and concurrent copies of one design make one row. Held by the Rello → Newsletter Studio key; validated by NS's platform-key-validator (ApiKey path).";
        readonly validatedBy: readonly ["newsletter-studio"];
        readonly grantedTo: readonly ["rello"];
    };
    readonly AGENTS_READ: {
        readonly slug: "agents:read";
        readonly label: "Read agents";
        readonly description: "Read agent profile / roster records.";
        readonly validatedBy: readonly ["rello"];
        readonly grantedTo: readonly [];
    };
    readonly AGENTS_WRITE: {
        readonly slug: "agents:write";
        readonly label: "Write agents";
        readonly description: "Create or update agent profile records.";
        readonly validatedBy: readonly ["rello"];
        readonly grantedTo: readonly [];
    };
    readonly AGENTS_CONTACT_WRITE: {
        readonly slug: "agents:contact:write";
        readonly label: "Write agent contact";
        readonly description: "PathfinderPro → Rello POST /api/provisioning/agent-contact. Sets or clears ONE agent's phone in the key's own tenant; no other field is writable. Validated by Rello through the ApiKey table.";
        readonly validatedBy: readonly ["rello"];
        readonly grantedTo: readonly ["pathfinder-pro"];
    };
    readonly AGENTS_LOGINLESS_WRITE: {
        readonly slug: "agents:loginless:write";
        readonly label: "Add or remove a no-login loan officer";
        readonly description: "PathfinderPro → Rello POST /api/provisioning/loginless-agent and POST /api/provisioning/loginless-agent/[agentId]/remove. Adds an extra-signature loan officer (D30): a Rello Agent with no login and no User, within the account's paid extra-signature quantity; remove sets it INACTIVE, never deletes. Validated by Rello through the ApiKey table.";
        readonly validatedBy: readonly ["rello"];
        readonly grantedTo: readonly ["pathfinder-pro"];
    };
    readonly TEAM_MEMBERS_WRITE: {
        readonly slug: "team:members:write";
        readonly label: "Add or remove a team login";
        readonly description: "PathfinderPro → Rello POST /api/provisioning/team-member, POST /api/provisioning/team-member/[userId]/sign-in-link and POST /api/provisioning/team-member/[userId]/remove. Adds a full Team login (D33: a User and its Agent) within the plan's included users plus the paid extra-login quantity, resends its PathfinderPro sign-in link, or deactivates it (never deletes). Validated by Rello through the ApiKey table.";
        readonly validatedBy: readonly ["rello"];
        readonly grantedTo: readonly ["pathfinder-pro"];
    };
    readonly EMBED_TOKEN_MINT: {
        readonly slug: "embed-token:mint";
        readonly label: "Mint a Home Scout embed token";
        readonly description: "PathfinderPro → Rello POST /api/v1/embed-tokens. Mints a 30-minute opaque token for ONE agent of the key's own tenant and ONE Home Scout surface (identity editor or rate-widget designer), so that surface opens inside PathfinderPro with no Rello login. Runs requireV1Auth + requireV1TenantMatch. Validated by Rello through the ApiKey table.";
        readonly validatedBy: readonly ["rello"];
        readonly grantedTo: readonly ["pathfinder-pro"];
    };
    readonly EMBED_TOKEN_VERIFY: {
        readonly slug: "embed-token:verify";
        readonly label: "Verify a Home Scout embed token";
        readonly description: "Home Scout → Rello POST /api/v1/embed-tokens/verify. Answers whether an embed token is still valid and, if so, its tenant, agent and surface scope; re-checks the minting key, the agent and the tenant's apps on every call. Validated by Rello through the ApiKey table.";
        readonly validatedBy: readonly ["rello"];
        readonly grantedTo: readonly ["home-scout"];
    };
    readonly TENANT_APPS_READ: {
        readonly slug: "tenant-apps:read";
        readonly label: "Read whether PathfinderPro may act for a tenant";
        readonly description: "Home Scout → Rello GET /api/v1/platform/tenant-app-access?tenantId=. Answers servable true/false for a PathfinderPro call to Home Scout on that tenant (tenant live, PathfinderPro and Home Scout enabled); only for a tenant where Home Scout itself is enabled. Validated by Rello through the ApiKey table.";
        readonly validatedBy: readonly ["rello"];
        readonly grantedTo: readonly ["home-scout"];
    };
    readonly RATE_WATCH_ACTIVE_COUNT_READ: {
        readonly slug: "rate-watch:active-count:read";
        readonly label: "Read a tenant's active Rate Watch count";
        readonly description: "PathfinderPro → Home Scout GET /api/internal/rate-watch/active-count. The tenant comes from X-Tenant-Id and is accepted only when Rello says PathfinderPro may act for it (F2). Validated by Home Scout through Rello's ApiKey table (appSource PATHFINDER_PRO, targetApp HOME_SCOUT).";
        readonly validatedBy: readonly ["home-scout"];
        readonly grantedTo: readonly ["pathfinder-pro"];
    };
    readonly RATE_WATCH_END_AGENT_WRITE: {
        readonly slug: "rate-watch:end-agent:write";
        readonly label: "End one loan officer's Rate Watch";
        readonly description: "PathfinderPro → Home Scout POST /api/internal/rate-watch/end-agent. Ends the Rate Watch subscriptions of one agent of the tenant (F2 tenant check as above). Validated by Home Scout through Rello's ApiKey table (appSource PATHFINDER_PRO, targetApp HOME_SCOUT).";
        readonly validatedBy: readonly ["home-scout"];
        readonly grantedTo: readonly ["pathfinder-pro"];
    };
    readonly RATE_WATCH_END_TENANT_WRITE: {
        readonly slug: "rate-watch:end-tenant:write";
        readonly label: "End a tenant's Rate Watch";
        readonly description: "PathfinderPro → Home Scout POST /api/internal/rate-watch/end-tenant. Ends every Rate Watch subscription of the tenant (F2 tenant check as above). Validated by Home Scout through Rello's ApiKey table (appSource PATHFINDER_PRO, targetApp HOME_SCOUT).";
        readonly validatedBy: readonly ["home-scout"];
        readonly grantedTo: readonly ["pathfinder-pro"];
    };
    readonly ARTICLES_SYNC: {
        readonly slug: "articles:sync";
        readonly label: "Sync articles";
        readonly description: "Content Engine → Rello article sync ingest.";
        readonly validatedBy: readonly ["rello"];
        readonly grantedTo: readonly [];
    };
    readonly ARTICLES_READ: {
        readonly slug: "articles:read";
        readonly label: "Read articles (CE corpus)";
        readonly description: "Content Engine receiver — narrow read access to article corpus selection endpoints (`POST /api/articles/relevant` and adjacent tiered-selection surfaces). Narrower than the broader `query` slug; explicitly granted to The Oven for Reviving 8-week content selection + Homeowner Hub content embeds per Q4.3 lock.";
        readonly validatedBy: readonly ["content-engine"];
        readonly grantedTo: readonly [];
    };
    readonly PROMPTS_READ: {
        readonly slug: "prompts:read";
        readonly label: "Read Milo prompt templates";
        readonly description: "Rello receiver — read access to the prompt-template registry (`/api/prompts/*`). Returns versioned prompt-template bodies for a given key + tenant scope. Granted to spoke composers (The Oven Reviving/review-request/referral-thanks/handoff-briefing surfaces; future surfaces) that fetch the canonical template body prior to invoking Milo composition.";
        readonly validatedBy: readonly ["rello"];
        readonly grantedTo: readonly [];
    };
    readonly AI_USAGE_WRITE: {
        readonly slug: "ai-usage:write";
        readonly label: "Write AI usage logs";
        readonly description: "Rello receiver — write per-call AI usage logs to the centralized cost-attribution surface (`/api/admin/ai/usage-log`). Used by Milo-composing spokes (The Oven, Newsletter Studio, Home Stretch, Harvest Home, future composers) to post per-call attribution (tokens, latency, decisionTier, sourceApp, cronSource) for platform-admin AI-cost aggregation.";
        readonly validatedBy: readonly ["rello"];
        readonly grantedTo: readonly [];
    };
    readonly MESSAGING_READ: {
        readonly slug: "messaging:read";
        readonly label: "Read messaging";
        readonly description: "Read SMS / message thread records.";
        readonly validatedBy: readonly ["rello"];
        readonly grantedTo: readonly [];
    };
    readonly MESSAGING_SEND: {
        readonly slug: "messaging:send";
        readonly label: "Send messaging";
        readonly description: "Send SMS / message via Rello's messaging path.";
        readonly validatedBy: readonly ["rello"];
        readonly grantedTo: readonly [];
    };
    readonly MESSAGING_ADMIN: {
        readonly slug: "messaging:admin";
        readonly label: "Administer messaging";
        readonly description: "Administrative messaging operations (provider config, etc.).";
        readonly validatedBy: readonly ["rello"];
        readonly grantedTo: readonly [];
    };
    readonly CONVERSATIONS_READ: {
        readonly slug: "conversations:read";
        readonly label: "Read conversations";
        readonly description: "Read conversation thread records.";
        readonly validatedBy: readonly ["rello"];
        readonly grantedTo: readonly [];
    };
    readonly CONVERSATIONS_WRITE: {
        readonly slug: "conversations:write";
        readonly label: "Write conversations";
        readonly description: "Create or update conversation thread records.";
        readonly validatedBy: readonly ["rello"];
        readonly grantedTo: readonly [];
    };
    readonly CONVERSATIONS_CALL: {
        readonly slug: "conversations:call";
        readonly label: "Initiate calls";
        readonly description: "Initiate or update voice-call conversation records.";
        readonly validatedBy: readonly ["rello"];
        readonly grantedTo: readonly [];
    };
    readonly DOCUMENTS_READ: {
        readonly slug: "documents:read";
        readonly label: "Read documents";
        readonly description: "Read document/asset records.";
        readonly validatedBy: readonly ["rello"];
        readonly grantedTo: readonly [];
    };
    readonly DOCUMENTS_WRITE: {
        readonly slug: "documents:write";
        readonly label: "Write documents";
        readonly description: "Upload or update document/asset records.";
        readonly validatedBy: readonly ["rello"];
        readonly grantedTo: readonly [];
    };
    readonly SIGNALS_WRITE: {
        readonly slug: "signals:write";
        readonly label: "Write signals";
        readonly description: "Spoke → Rello signal ingest via /api/signals/batch and /api/signals/ingest. Held by every spoke's outbound key.";
        readonly validatedBy: readonly ["rello"];
        readonly grantedTo: readonly [];
    };
    readonly INTAKE_WRITE: {
        readonly slug: "intake:write";
        readonly label: "Write intake";
        readonly description: "Rello → Harvest Home /api/intake[/re-enrich[-batch]] per-caller credential. Replaces the shared INTAKE_APP_SECRET env var per NA-080 (Plan-A2). HH's requireIntakeBearer enforces this permission via createPlatformKeyValidator.";
        readonly validatedBy: readonly ["harvest-home"];
        readonly grantedTo: readonly [];
    };
    readonly INTAKE_FROM_SPOKE_WRITE: {
        readonly slug: "pfp-intake-from-spoke:write";
        readonly label: "Write PFP intake from spoke";
        readonly description: "Spoke → Pathfinder Pro /api/intakes/from-spoke per-caller credential. Used by HS get-pre-approved CTA (and any future spoke-originated PFP LeadIntake creation) to write a row with status: 'QUICK_ESTIMATE' that the MLO sees in the cockpit. Receiver validates via requireServiceBearer + @rello-platform/pfp-intake-from-spoke::PfpIntakeFromSpokePayloadSchema. Topology #4 (Spoke → Spoke) per API-KEY-LIFECYCLE-README §2.";
        readonly validatedBy: readonly ["pathfinder-pro"];
        readonly grantedTo: readonly [];
    };
    readonly PROVISIONING_WRITE: {
        readonly slug: "provisioning:write";
        readonly label: "Write provisioning";
        readonly description: "Rello → spoke per-spoke provisioning push (agent / tenant / template). Replaces the per-spoke RELLO_PROVISIONING_SECRET env-var compare. Held by per-spoke (appSource=RELLO, targetApp=<SPOKE>) keys; checked by each spoke's receiver after the Bearer hash matches.";
        readonly validatedBy: readonly ["newsletter-studio", "harvest-home", "home-ready", "home-stretch", "home-scout", "the-drumbeat", "open-house-hub", "the-oven", "market-intel", "pathfinder-pro"];
        readonly grantedTo: readonly [];
    };
    readonly ADMIN_INTERNAL: {
        readonly slug: "admin:internal";
        readonly label: "Internal admin operations";
        readonly description: "Rello → spoke /api/admin/* + /api/skip-trace/* + /api/leads/[id]/raw-import per-caller credential. M2M cron + scoring + BYOL admin + skip-trace ledger callers. Replaces RELLO_PROVISIONING_SECRET env-var compare for HH's 15 admin-gate routes per DISCOVERED-HH-ADMIN-AUTH-MIGRATION-043026 + parent audit Phase 5.4-B unblock.";
        readonly validatedBy: readonly ["harvest-home"];
        readonly grantedTo: readonly [];
    };
    readonly PARCEL_READ: {
        readonly slug: "parcel:read";
        readonly label: "Read parcel-graph";
        readonly description: "Property Engine receiver — GET /api/parcel-graph/by-lead/[leadId] and /api/parcel-graph/by-parcel/[parcelId]. Returns the joined Parcel + Mortgage + LeadProperty graph for a tenant-scoped lead. Held by Rello + Milo Engine outbound keys per the INVESTOR-PORTFOLIO-DATA-MODEL spec (Phase 2, Lock #7).";
        readonly validatedBy: readonly ["property-engine"];
        readonly grantedTo: readonly [];
    };
    readonly PARCEL_WRITE: {
        readonly slug: "parcel:write";
        readonly label: "Write parcel-graph";
        readonly description: "Property Engine receiver — POST /api/parcel-graph/upsert-from-byol, POST /api/parcel-graph/upsert-from-intake, DELETE /api/parcel-graph/lead-property/[id]. Used by Harvest Home BYOL+intake writers and Rello lead-deletion cleanup per the INVESTOR-PORTFOLIO-DATA-MODEL spec (Phase 2, Lock #7).";
        readonly validatedBy: readonly ["property-engine"];
        readonly grantedTo: readonly [];
    };
    readonly LICENSED_AGENTS_READ: {
        readonly slug: "licensed-agents:read";
        readonly label: "Read the licensed-agent directory";
        readonly description: "Property Engine receiver — GET /api/licensed-agents (filtered, cursor-paged), GET /api/licensed-agents/[id], GET /api/licensed-agents/stats and GET /api/licensed-directory/runs. Licensed real estate agents per state with licences, brokerage history and own contact points; platform-shared, no tenant. Held by the Rello → Property Engine key for the Platform Admin Licensed Directory page.";
        readonly validatedBy: readonly ["property-engine"];
        readonly grantedTo: readonly ["rello"];
    };
    readonly LICENSED_MLOS_READ: {
        readonly slug: "licensed-mlos:read";
        readonly label: "Read the licensed-MLO directory";
        readonly description: "Property Engine receiver — GET /api/licensed-mlos, /api/licensed-mlos/[id] and /api/licensed-mlos/stats (LICENSED-PROFESSIONAL-DIRECTORY slice 7), keyed on NMLS ID. Declared with the agent slug so the set is whole; no route gates on it until slice 7. Held by the Rello → Property Engine key.";
        readonly validatedBy: readonly ["property-engine"];
        readonly grantedTo: readonly ["rello"];
    };
    readonly LICENSED_DIRECTORY_ADMIN: {
        readonly slug: "licensed-directory:admin";
        readonly label: "Administer the licensed directory";
        readonly description: "Property Engine receiver — directory write actions from Rello Platform Admin: POST /api/licensed-directory/runs (run a source refresh now, slice 3) and the hand-entry / CSV import routes (slice 9). Held by the Rello → Property Engine key; every use is audit-logged on the Rello side.";
        readonly validatedBy: readonly ["property-engine"];
        readonly grantedTo: readonly ["rello"];
    };
    readonly TAGS_READ: {
        readonly slug: "tags:read";
        readonly label: "Read tags";
        readonly description: "Read tag records.";
        readonly validatedBy: readonly ["rello"];
        readonly grantedTo: readonly [];
    };
    readonly TAGS_WRITE: {
        readonly slug: "tags:write";
        readonly label: "Write tags";
        readonly description: "Create or update tag records.";
        readonly validatedBy: readonly ["rello"];
        readonly grantedTo: readonly ["harvest-home", "home-ready", "home-scout", "home-stretch", "journey-engine", "market-intel", "newsletter-studio", "open-house-hub", "the-oven"];
    };
    readonly TAGS_DELETE: {
        readonly slug: "tags:delete";
        readonly label: "Delete tags";
        readonly description: "Delete tag records.";
        readonly validatedBy: readonly ["rello"];
        readonly grantedTo: readonly [];
    };
    readonly ROUTING_EVALUATE: {
        readonly slug: "routing:evaluate";
        readonly label: "Evaluate routing rules";
        readonly description: "Run lead-routing rule evaluation.";
        readonly validatedBy: readonly ["rello"];
        readonly grantedTo: readonly [];
    };
    readonly ROUTING_READ: {
        readonly slug: "routing:read";
        readonly label: "Read routing rules";
        readonly description: "Read lead-routing rule definitions.";
        readonly validatedBy: readonly ["rello"];
        readonly grantedTo: readonly [];
    };
    readonly POOLS_READ: {
        readonly slug: "pools:read";
        readonly label: "Read lead pools";
        readonly description: "Read lead-pool records.";
        readonly validatedBy: readonly ["rello"];
        readonly grantedTo: readonly [];
    };
    readonly POOLS_WRITE: {
        readonly slug: "pools:write";
        readonly label: "Write lead pools";
        readonly description: "Create or update lead-pool records.";
        readonly validatedBy: readonly ["rello"];
        readonly grantedTo: readonly [];
    };
    readonly SEGMENTS_READ: {
        readonly slug: "segments:read";
        readonly label: "Read segments";
        readonly description: "Read saved-segment records via /api/segments and /api/segments/[id]. Used by NS targeting paths to enumerate Rello segments.";
        readonly validatedBy: readonly ["rello"];
        readonly grantedTo: readonly [];
    };
    readonly SEGMENTS_WRITE: {
        readonly slug: "segments:write";
        readonly label: "Write segments";
        readonly description: "Create, update, or delete saved-segment records.";
        readonly validatedBy: readonly ["rello"];
        readonly grantedTo: readonly [];
    };
    readonly SCORING_READ: {
        readonly slug: "scoring:read";
        readonly label: "Read scoring config";
        readonly description: "HomeReady scoring-engine receivers — GET /api/scoring/{config,dpa,guidelines,programs}. Phase 3 of Auth-Fragmentation.";
        readonly validatedBy: readonly ["rello"];
        readonly grantedTo: readonly [];
    };
    readonly SCORING_WRITE: {
        readonly slug: "scoring:write";
        readonly label: "Write scoring";
        readonly description: "HomeReady scoring-engine receivers — POST /api/scoring/{calculate,live-updates}. Phase 3 of Auth-Fragmentation.";
        readonly validatedBy: readonly ["rello"];
        readonly grantedTo: readonly [];
    };
    readonly REPORTS_WRITE: {
        readonly slug: "reports:write";
        readonly label: "Write reports";
        readonly description: "Spoke → Rello daily report ingest via /api/reports/ingest.";
        readonly validatedBy: readonly ["rello"];
        readonly grantedTo: readonly [];
    };
    readonly APP_SCORES_WRITE: {
        readonly slug: "app-scores:write";
        readonly label: "Write app scores";
        readonly description: "Spoke → Rello per-lead score ingest via /api/leads/[id]/app-scores.";
        readonly validatedBy: readonly ["rello"];
        readonly grantedTo: readonly [];
    };
    readonly DAILY_REPORT_READ: {
        readonly slug: "daily-report:read";
        readonly label: "Read daily report (pull-summary receiver)";
        readonly description: "Rello app-daily-report-orchestrator → spoke outbound — GET /api/summary/daily?tenantId=&date= returns the day's tenant-scoped activity summary. Pull direction (Rello calls spoke); distinct from reports:write which is the legacy push direction (spoke calls Rello). Held by Rello's outbound key per DISCOVERED-PLATFORM-DAILY-REPORT-ORCHESTRATOR-GAP-042926; first validator is home-scout per DISCOVERED-PLATFORM-MILO-SERVICE-KEY-DISTRIBUTION-GAP-042926.";
        readonly validatedBy: readonly ["home-scout"];
        readonly grantedTo: readonly [];
    };
    readonly CTA_REGISTRY_READ: {
        readonly slug: "cta-registry:read";
        readonly label: "Read CTA registry definitions";
        readonly description: "Milo Engine → Scout outbound — GET /api/cta-registry/definitions returns effective CTAs for a (tenantId, agentId) pair via cascade resolution. Used by Milo's blueprint composer when picking outbound CTAs for newsletter sections.";
        readonly validatedBy: readonly ["home-scout"];
        readonly grantedTo: readonly [];
    };
    readonly CTA_REGISTRY_WRITE: {
        readonly slug: "cta-registry:write";
        readonly label: "Write CTA registry impressions";
        readonly description: "Milo Engine → Scout outbound — POST /api/cta-registry/impression increments impression counters on Scout's CtaDefinition records. Fire-and-forget after blueprint assembly; CTR data feeds Milo's selection scoring.";
        readonly validatedBy: readonly ["home-scout"];
        readonly grantedTo: readonly [];
    };
    readonly SURVEY_GATE_WRITE: {
        readonly slug: "survey-gate:write";
        readonly label: "Write survey-gate pending question";
        readonly description: "Milo Engine → Scout outbound — POST /api/survey-gate/pending-question creates a PENDING question request for a lead, injected into the lead's next tool survey flow by Scout's SurveyGate component.";
        readonly validatedBy: readonly ["home-scout"];
        readonly grantedTo: readonly [];
    };
    readonly HOMEOWNER_MAGIC_LINK_ISSUE: {
        readonly slug: "homeowner:magic-link:issue";
        readonly label: "Issue homeowner Hub magic-link";
        readonly description: "Rello → Scout outbound — POST /api/internal/homeowner/magic-link/issue mints a one-time magic-link token for a homeowner Lead and dispatches the email via Newsletter Studio. Service transport for the HHUB Send-Hub-Link path; siblings the public browser transport at /api/homeowner/auth/magic-link (which has no bearer auth and preserves never-leak-Lead-existence semantics).";
        readonly validatedBy: readonly ["home-scout"];
        readonly grantedTo: readonly [];
    };
    readonly RATE_CHECK_PRICE: {
        readonly slug: "rate-check:price";
        readonly label: "Price a realtor rate check";
        readonly description: "Rello → Home Scout POST /api/internal/rate-check/price. Asks Home Scout to price one realtor rate check for ONE loan officer (relloTenantId + relloAgentId) through that loan officer's own pricing path; answers priced/unpriced/stale/no_lender/not_licensed/unknown. Validated by Home Scout through Rello's ApiKey table (appSource RELLO, targetApp HOME_SCOUT).";
        readonly validatedBy: readonly ["home-scout"];
        readonly grantedTo: readonly ["rello"];
    };
    readonly SMS_SEND: {
        readonly slug: "sms:send";
        readonly label: "Send transactional SMS via Rello Twilio chokepoint";
        readonly description: "Rello receiver — POST /api/sms/service-send. Service-to-service Twilio SMS dispatch for spoke MLO-internal notifications (e.g. PathfinderPro view-notifier). Payload carries resolved recipient `to`; sender is platform TWILIO_DEFAULT_FROM. Restores PathfinderPro view-notifier MLO SMS path (was silently 404ing NS /api/emails/send). Validated by Rello's validateApiKey.";
        readonly validatedBy: readonly ["rello"];
        readonly grantedTo: readonly ["pathfinder-pro"];
    };
    readonly SMS_REGISTRATION_WRITE: {
        readonly slug: "sms:registration:write";
        readonly label: "Register a loan officer for texting";
        readonly description: "PathfinderPro → Rello. POST /api/provisioning/sms-registration submits or updates ONE loan officer's A2P 10DLC registration details (tenantId + relloAgentId) in the key's own tenant; GET /api/provisioning/sms-registration reads its state; POST /api/provisioning/sms-registration/otp re-sends a sole proprietor's verification code. Sends no message. Validated by Rello through the ApiKey table.";
        readonly validatedBy: readonly ["rello"];
        readonly grantedTo: readonly ["pathfinder-pro"];
    };
    readonly SOCIAL_READ: {
        readonly slug: "social:read";
        readonly label: "Read social credentials";
        readonly description: "Drumbeat runtime OAuth credential fetch via /api/admin/integrations/social-credentials.";
        readonly validatedBy: readonly ["rello"];
        readonly grantedTo: readonly [];
    };
    readonly REOPT_IN_DISPATCH: {
        readonly slug: "reopt-in:dispatch";
        readonly label: "Dispatch re-opt-in";
        readonly description: "Rello → NS outbound permission allowing the complianceExempt: true body flag on blueprint-send. Without it, NS ignores the flag (fail-safe).";
        readonly validatedBy: readonly ["newsletter-studio"];
        readonly grantedTo: readonly [];
    };
    readonly REOPT_IN_CONFIRM: {
        readonly slug: "reopt-in:confirm";
        readonly label: "Confirm re-opt-in";
        readonly description: "NS → Rello inbound permission for POST /api/reopt-in/confirm.";
        readonly validatedBy: readonly ["rello"];
        readonly grantedTo: readonly [];
    };
    readonly REOPT_IN_LOOKUP: {
        readonly slug: "reopt-in:lookup";
        readonly label: "Lookup re-opt-in";
        readonly description: "NS → Rello inbound permission for GET /api/reopt-in/lookup.";
        readonly validatedBy: readonly ["rello"];
        readonly grantedTo: readonly [];
    };
    readonly SUPPRESSION_LIFT_WRITE: {
        readonly slug: "suppression-lift:write";
        readonly label: "Write suppression-lift webhook";
        readonly description: "Rello → NS outbound permission for POST /api/webhooks/rello/suppression-lift. Different from suppression:lift — that's NS's receiver permission; this is the slug Rello's outbound key holds to call it. Distinct slugs preserved per Phase 1 inventory.";
        readonly validatedBy: readonly ["newsletter-studio"];
        readonly grantedTo: readonly [];
    };
    readonly LIFESTYLE_READ: {
        readonly slug: "lifestyle:read";
        readonly label: "Read lifestyle data";
        readonly description: "Content Engine receiver — GET /api/local-spots/* (canonical lifestyle-data owner per APP-OWNERSHIP-MATRIX). Held by Rello admin proxy outbound key per Q7.1 lock 2026-05-01. Replaces PE-side LocalSpot admin proxy retiring per DISCOVERED-PLATFORM-LIFESTYLE-DATA-OWNERSHIP-DRIFT-042926.";
        readonly validatedBy: readonly ["content-engine"];
        readonly grantedTo: readonly [];
    };
    readonly LIFESTYLE_WRITE: {
        readonly slug: "lifestyle:write";
        readonly label: "Write lifestyle data";
        readonly description: "Content Engine receiver — POST/PATCH/DELETE /api/local-spots/* (canonical lifestyle-data owner per APP-OWNERSHIP-MATRIX). Held by Rello admin proxy outbound key per Q7.1 lock 2026-05-01.";
        readonly validatedBy: readonly ["content-engine"];
        readonly grantedTo: readonly [];
    };
    readonly LOOKUPS_READ: {
        readonly slug: "lookups:read";
        readonly label: "Read property lookups";
        readonly description: "Property Engine receiver — GET /api/lookups/* + /api/attom-lookup + /api/neighborhood-lookup (read-side property/parcel/attom lookup endpoints). Held by Rello → PE outbound key per Q7.7 lock 2026-05-01 to prevent over-grant relative to engine:access.";
        readonly validatedBy: readonly ["property-engine"];
        readonly grantedTo: readonly [];
    };
    readonly LISTINGS_READ: {
        readonly slug: "listings:read";
        readonly label: "Read property listings";
        readonly description: "Property Engine receiver — GET /api/listings/* (MLS listings serving). Held by Rello → PE outbound key per Q7.7 lock 2026-05-01 to prevent over-grant relative to engine:access.";
        readonly validatedBy: readonly ["property-engine"];
        readonly grantedTo: readonly [];
    };
    readonly WEBSITES_READ: {
        readonly slug: "websites:read";
        readonly label: "Read website diagnostics";
        readonly description: "Content Engine receiver — GET /api/websites/diagnose + /api/websites/* read endpoints. Held by Rello → CE outbound key per Q7.7 lock 2026-05-01 to prevent over-grant relative to engine:access.";
        readonly validatedBy: readonly ["content-engine"];
        readonly grantedTo: readonly [];
    };
    readonly ENGAGEMENT_WRITE: {
        readonly slug: "engagement:write";
        readonly label: "Write article engagement";
        readonly description: "Content Engine receiver — write access to article-engagement event ingest (`POST /api/articles/engagement`). Accepts single or batch events with `action: sent|opened|clicked|scroll_deep`; CE collapses session dupes via hourly-bucket upsert and emits `content-engine.article_<action>` signals back to Rello for downstream handler fanout. Granted to The Oven for Reviving send + Homeowner Hub article-interaction telemetry per Q4.3 lock.";
        readonly validatedBy: readonly ["content-engine"];
        readonly grantedTo: readonly [];
    };
    readonly SIGNALS_READ: {
        readonly slug: "signals:read";
        readonly label: "Read signals + signal rules";
        readonly description: "Rello receiver — GET /api/admin/signal-rules/* + /api/admin/signals/* read endpoints. Cross-tenant signal-rules data + unhandled-signals view. Gates the read-only paths of the canonical <SignalRulesManager> component (Q8.6 lock 2026-05-01) shared between S&I Tab 2 + Tags Tab 3.";
        readonly validatedBy: readonly ["rello"];
        readonly grantedTo: readonly [];
    };
    readonly SIGNALS_ADMIN: {
        readonly slug: "signals:admin";
        readonly label: "Administer signals + signal rules";
        readonly description: "Rello receiver — POST/PUT/DELETE /api/admin/signal-rules/* + seed/test endpoints. Gates the mutation paths of the canonical <SignalRulesManager> component (Q8.6 lock 2026-05-01).";
        readonly validatedBy: readonly ["rello"];
        readonly grantedTo: readonly [];
    };
    readonly TENANTS_READ: {
        readonly slug: "tenants:read";
        readonly label: "Read tenants (admin role)";
        readonly description: "Rello admin-role permission — read-side access to tenant records via Platform Admin tenant management surfaces. Distinct from tenants:validate which is the cross-app tenant lookup S2S surface.";
        readonly validatedBy: readonly ["rello"];
        readonly grantedTo: readonly [];
    };
    readonly TENANTS_WRITE: {
        readonly slug: "tenants:write";
        readonly label: "Write tenants (admin role)";
        readonly description: "Rello admin-role permission — write-side access to tenant records (create, update) via Platform Admin tenant management surfaces.";
        readonly validatedBy: readonly ["rello"];
        readonly grantedTo: readonly [];
    };
    readonly TENANTS_DELETE: {
        readonly slug: "tenants:delete";
        readonly label: "Delete tenants (admin role)";
        readonly description: "Rello admin-role permission — delete tenant records via Platform Admin tenant management surfaces.";
        readonly validatedBy: readonly ["rello"];
        readonly grantedTo: readonly [];
    };
    readonly BILLING_READ: {
        readonly slug: "billing:read";
        readonly label: "Read billing (admin role)";
        readonly description: "Rello admin-role permission — read-side access to billing/Stripe surfaces via Platform Admin Billing pages.";
        readonly validatedBy: readonly ["rello"];
        readonly grantedTo: readonly ["pathfinder-pro"];
    };
    readonly BILLING_WRITE: {
        readonly slug: "billing:write";
        readonly label: "Write billing (admin role)";
        readonly description: "Rello admin-role permission — write-side access to billing/Stripe surfaces (plan config, invoice ops) via Platform Admin Billing pages.";
        readonly validatedBy: readonly ["rello"];
        readonly grantedTo: readonly [];
    };
    readonly BILLING_ADMIN: {
        readonly slug: "billing:admin";
        readonly label: "Administer billing (admin role)";
        readonly description: "Rello admin-role permission — most-privileged billing scope (cancel subscriptions, issue refunds, grant trial extensions) via Platform Admin Billing pages. Per CROSS-APP-BILLING-V2.md §Permissions.";
        readonly validatedBy: readonly ["rello"];
        readonly grantedTo: readonly [];
    };
    readonly BILLING_PLAN_GRANTS_READ: {
        readonly slug: "billing:plan-grants:read";
        readonly label: "Read a tenant's plan grants";
        readonly description: "Rello receiver — GET /api/v1/billing/plan-grants. Returns { rev, grants, planSlug, cyr } from TenantPlanGrantState and the effective Check Your Rate record for the caller's own tenant (cyr null when never held). Granted only to PathfinderPro's key; the route also refuses any caller app other than pathfinder-pro and a mismatched X-Tenant-Id. Validated by Rello's ApiKey path (requireV1Auth).";
        readonly validatedBy: readonly ["rello"];
        readonly grantedTo: readonly ["pathfinder-pro"];
    };
    readonly BILLING_SETUP_CHARGE_WRITE: {
        readonly slug: "billing:setup-charge:write";
        readonly label: "Charge a loan officer's setup fee";
        readonly description: "PathfinderPro → Rello. POST /api/provisioning/setup-charge charges the one-time setup fee once for ONE loan officer (tenantId + relloAgentId) in the key's own tenant; GET /api/provisioning/setup-charge reads that charge's state; GET /api/provisioning/setup-charge/fee reads the fee's current amount. Refunds are Rello's own decision, never this caller's. Validated by Rello through the ApiKey table.";
        readonly validatedBy: readonly ["rello"];
        readonly grantedTo: readonly ["pathfinder-pro"];
    };
    readonly BILLING_PLAN_SWITCH_WRITE: {
        readonly slug: "billing:plan-switch:write";
        readonly label: "Switch a tenant's plan";
        readonly description: "PathfinderPro → Rello. POST /api/v1/billing/plan-switch switches the key's own tenant to another plan of the same app (target plan, interval, Refi Radar and Check Your Rate keep/drop, idempotency key), crediting unused time; GET /api/v1/billing/plan-switch/preview returns the proration lines that switch would invoice; GET /api/v1/billing/plan-switch/[operationId] reads one switch's state. Never changes another tenant, invoices or refunds. Validated by Rello through the ApiKey table.";
        readonly validatedBy: readonly ["rello"];
        readonly grantedTo: readonly ["pathfinder-pro"];
    };
    readonly BILLING_ADDON_CHARGE_WRITE: {
        readonly slug: "billing:addon-charge:write";
        readonly label: "Charge a one-time add-on";
        readonly description: "PathfinderPro → Rello. POST /api/v1/billing/add-on/charge-once charges one ONE_TIME add-on of the key's own app to the key's own tenant's saved card, once per Idempotency-Key (the amount is the catalog price; a mismatching quoteCents is refused, never charged); GET /api/v1/billing/add-on/charge-once?requestId= reads that request's state. Refunds are Rello's own decision, never this caller's. Validated by Rello through the ApiKey table.";
        readonly validatedBy: readonly ["rello"];
        readonly grantedTo: readonly ["pathfinder-pro"];
    };
    readonly BILLING_PLAN_TRIAL_WRITE: {
        readonly slug: "billing:plan-trial:write";
        readonly label: "Start a plan trial";
        readonly description: "Start the once-per-tenant Full PFP plan trial for the caller's tenant";
        readonly validatedBy: readonly ["rello"];
        readonly grantedTo: readonly ["pathfinder-pro"];
    };
    readonly BILLING_ADD_ONS_WRITE: {
        readonly slug: "billing:add-ons:write";
        readonly label: "Manage paid add-ons";
        readonly description: "Start, change the quantity of, or end a paid add-on on the caller's own tenant";
        readonly validatedBy: readonly ["rello"];
        readonly grantedTo: readonly ["pathfinder-pro"];
    };
    readonly BILLING_PORTAL_WRITE: {
        readonly slug: "billing:portal:write";
        readonly label: "Open the billing portal";
        readonly description: "Open the Stripe billing portal for the caller's own tenant";
        readonly validatedBy: readonly ["rello"];
        readonly grantedTo: readonly ["pathfinder-pro"];
    };
    readonly SUPPORT_READ: {
        readonly slug: "support:read";
        readonly label: "Read support (admin role)";
        readonly description: "Rello admin-role permission — read-side access to support ticket surfaces via Platform Admin Support pages.";
        readonly validatedBy: readonly ["rello"];
        readonly grantedTo: readonly [];
    };
    readonly SUPPORT_WRITE: {
        readonly slug: "support:write";
        readonly label: "Write support (admin role)";
        readonly description: "Rello admin-role permission — write-side access to support tickets (status changes, notes) via Platform Admin Support pages.";
        readonly validatedBy: readonly ["rello"];
        readonly grantedTo: readonly [];
    };
    readonly SUPPORT_AGENT: {
        readonly slug: "support:agent";
        readonly label: "Support KA agent API";
        readonly description: "Rello permission — the Support KA bridge and agent tooling: claim support work items, read a ticket's case, post persona replies, triage, propose fixes and record fix steps via /api/support/agent/*. Platform-scoped key (tenantId null), appSource rello → targetApp rello.";
        readonly validatedBy: readonly [];
        readonly grantedTo: readonly [];
    };
    readonly SUPPORT_WINDOW_APPROVAL: {
        readonly slug: "support:window-approval";
        readonly label: "Approve in the Support window";
        readonly description: "Rello permission — the approval hook in the Support KA's window: reads the answers and fix proposals waiting for Kelly, with their words, and sends the APPROVE or HOLD Kelly typed there, via /api/support/window-approvals. Its key holds this permission alone; support:agent never covers it, and it covers no /api/support/agent/* route. Platform-scoped key (tenantId null), appSource rello → targetApp rello.";
        readonly validatedBy: readonly [];
        readonly grantedTo: readonly [];
    };
    readonly ANALYTICS_READ: {
        readonly slug: "analytics:read";
        readonly label: "Read analytics (admin role)";
        readonly description: "Rello admin-role permission — read-side access to platform analytics + Insights surfaces.";
        readonly validatedBy: readonly ["rello"];
        readonly grantedTo: readonly [];
    };
    readonly SETTINGS_READ: {
        readonly slug: "settings:read";
        readonly label: "Read platform settings (admin role)";
        readonly description: "Rello admin-role permission — read-side access to Platform Admin settings surfaces (api-keys list, security roles, feature flags).";
        readonly validatedBy: readonly ["rello"];
        readonly grantedTo: readonly [];
    };
    readonly SETTINGS_WRITE: {
        readonly slug: "settings:write";
        readonly label: "Write platform settings (admin role)";
        readonly description: "Rello admin-role permission — write-side access to Platform Admin settings (mint api keys, edit security roles, toggle features).";
        readonly validatedBy: readonly ["rello"];
        readonly grantedTo: readonly [];
    };
    readonly SYSTEM_READ: {
        readonly slug: "system:read";
        readonly label: "Read system health (admin role)";
        readonly description: "Rello admin-role permission — read-side access to System Health surfaces (operations, infrastructure, alerts, jobs, audit log).";
        readonly validatedBy: readonly ["rello"];
        readonly grantedTo: readonly [];
    };
    readonly SYSTEM_WRITE: {
        readonly slug: "system:write";
        readonly label: "Write system health (admin role)";
        readonly description: "Rello admin-role permission — write-side access to System Health (alert config, job triggering, system actions).";
        readonly validatedBy: readonly ["rello"];
        readonly grantedTo: readonly [];
    };
    readonly USERS_READ: {
        readonly slug: "users:read";
        readonly label: "Read users (admin role)";
        readonly description: "Rello admin-role permission — read-side access to platform-user records via Platform Admin Users surfaces.";
        readonly validatedBy: readonly ["rello"];
        readonly grantedTo: readonly [];
    };
    readonly USERS_WRITE: {
        readonly slug: "users:write";
        readonly label: "Write users (admin role)";
        readonly description: "Rello admin-role permission — write-side access to platform-user records (create, update, role changes).";
        readonly validatedBy: readonly ["rello"];
        readonly grantedTo: readonly [];
    };
    readonly IMPERSONATE: {
        readonly slug: "impersonate";
        readonly label: "Impersonate tenant users (admin role)";
        readonly description: "Rello admin-role permission — exercise impersonation flow to view a tenant's UI as one of its users for support/diagnosis. High-trust permission; audit-logged on every use per § Audit Logging on Mutations.";
        readonly validatedBy: readonly ["rello"];
        readonly grantedTo: readonly [];
    };
    readonly MLO_PARTNER_READ: {
        readonly slug: "mlo-partner:read";
        readonly label: "Read MLO partner directory";
        readonly description: "Rello receiver — GET /api/proxy/mlo-partners* + /api/admin/mlo-partners*. Held by Rello → spoke admin proxies and by HR/HS → Rello directory proxy adapters per SPEC-MLOPARTNER-RELLO-CANONICAL.md (2026-05-03). Separate from mlo-partner:write per Q7.1 lifestyle:read/write pattern — supports role-tiered admin access (support-tier read-only vs ops-tier write).";
        readonly validatedBy: readonly ["rello"];
        readonly grantedTo: readonly [];
    };
    readonly MLO_PARTNER_WRITE: {
        readonly slug: "mlo-partner:write";
        readonly label: "Write MLO partner directory";
        readonly description: "Rello receiver — POST/PATCH/DELETE /api/proxy/mlo-partners* + /api/admin/mlo-partners* + magic-link issuance. Held by HR/HS → Rello directory proxy adapter per SPEC-MLOPARTNER-RELLO-CANONICAL.md (2026-05-03).";
        readonly validatedBy: readonly ["rello"];
        readonly grantedTo: readonly [];
    };
    readonly CO_MARKETING_BRANDING_READ: {
        readonly slug: "co-marketing:branding:read";
        readonly label: "Read co-marketing brand payload";
        readonly description: "Rello receiver — GET /api/v1/mlo-partners/[id]/branding + GET /api/v1/mlo-partners/[id]/attestation. Read-only render payload (logo/colors/NMLS/license-states/joint-ad-disclosure) + attestation status. Held by spoke render-side outbound keys (newsletter-studio / open-house-hub / the-drumbeat / harvest-home / homeready / the-homestretch / home-scout → rello). Returns 403 when the lender's CoMarketingDisclosureAttestation is not ACTIVE (consent-first render gate, RESPA §8). Granted to spoke pairs in PR-6.";
        readonly validatedBy: readonly ["rello"];
        readonly grantedTo: readonly [];
    };
    readonly CO_MARKETING_BRANDING_WRITE: {
        readonly slug: "co-marketing:branding:write";
        readonly label: "Write co-marketing brand payload";
        readonly description: "Forward-reserved. No SPEC §4 endpoint consumes this yet — owner brand-asset writes are session-authed (BR/MO/AGENT_OWNER) on /api/admin/mlo-partners/[id]/branding, not ApiKey. Shipped now so a future spoke-suggested brand-change flow can be granted without a package bump. Granted to spoke pairs in PR-6.";
        readonly validatedBy: readonly ["rello"];
        readonly grantedTo: readonly [];
    };
    readonly CO_MARKETING_ATTESTATION_WRITE: {
        readonly slug: "co-marketing:attestation:write";
        readonly label: "Write co-marketing joint-ad attestation";
        readonly description: "Rello receiver — POST/DELETE /api/v1/mlo-partners/[id]/branding/attest. Lender joint-advertising consent capture + revoke from the HR/HS Guest MLO portal (writes CoMarketingDisclosureAttestation + AuditLog). Additionally gated on a valid GuestMLO session token in the request body. Held by the HR/HS portal outbound keys → rello. Granted to spoke pairs in PR-6.";
        readonly validatedBy: readonly ["rello"];
        readonly grantedTo: readonly [];
    };
    readonly QUERY: {
        readonly slug: "query";
        readonly label: "Query Content Engine read routes";
        readonly description: "Content Engine receiver — GET /api/articles/* + /api/content/* + /api/voices/* + /api/sources/* + /api/confirmations/* + /api/websites/* + /api/tenants/[id]/* + /api/logs/* read endpoints. CE-internal verb gating every list/get route per CE's auth.ts:145-149 hasPermission() string-compare. Held by Rello → CE outbound key per SPEC-Q7-1-CE-PERMISSION-SURFACE-RECONCILIATION.md (2026-05-06).";
        readonly validatedBy: readonly ["content-engine"];
        readonly grantedTo: readonly [];
    };
    readonly INGEST: {
        readonly slug: "ingest";
        readonly label: "Ingest Content Engine write routes";
        readonly description: "Content Engine receiver — POST/PUT/PATCH/DELETE /api/articles/ingest + /api/sources/* + /api/websites/* + /api/confirmations/confirm + /api/confirmations/dismiss write endpoints. CE-internal verb gating every write route per CE's auth.ts:145-149 hasPermission() string-compare. Held by Rello → CE outbound key per SPEC-Q7-1-CE-PERMISSION-SURFACE-RECONCILIATION.md (2026-05-06).";
        readonly validatedBy: readonly ["content-engine"];
        readonly grantedTo: readonly [];
    };
    readonly GENERATE: {
        readonly slug: "generate";
        readonly label: "Generate Content Engine output routes";
        readonly description: "Content Engine receiver — POST /api/generate/digest + /api/generate/email-summary + /api/generate/podcast + /api/generate/newsletter + POST/PATCH /api/voices/* + POST /api/tenants/[id]/voices + POST /api/tenants/[id]/content-preferences. CE-internal verb gating every generation/voice route per CE's auth.ts:145-149 hasPermission() string-compare. Held by Rello → CE outbound key per SPEC-Q7-1-CE-PERMISSION-SURFACE-RECONCILIATION.md (2026-05-06).";
        readonly validatedBy: readonly ["content-engine"];
        readonly grantedTo: readonly [];
    };
    readonly LEAD_MARKETPLACE_SEARCH: {
        readonly slug: "lead-marketplace:search";
        readonly label: "Search lead-marketplace inventory";
        readonly description: "PE serving endpoints `GET /api/lead-providers/search` + `POST /api/lead-providers/verify` (verify shares search permission per §4.5 lock).";
        readonly validatedBy: readonly ["property-engine"];
        readonly grantedTo: readonly ["harvest-home"];
    };
    readonly LEAD_MARKETPLACE_UNLOCK: {
        readonly slug: "lead-marketplace:unlock";
        readonly label: "Unlock lead-marketplace record";
        readonly description: "PE serving endpoint `POST /api/lead-providers/unlock`.";
        readonly validatedBy: readonly ["property-engine"];
        readonly grantedTo: readonly ["harvest-home"];
    };
    readonly HOMEOWNER_SYNC_WRITE: {
        readonly slug: "homeowner-sync:write";
        readonly label: "Sync homeowner profile to retention spoke";
        readonly description: "Harvest Home → The Oven POST /api/homeowners per-caller credential for post-close homeowner-profile sync (retention tracking + equity-digest enrollment). Replaces the silently-dead OVEN_APP_SECRET X-App-Secret pattern per CENTRALIZED-API-KEY-MIGRATION Phase 5 receiver-first session. The Oven's requireServiceBearer enforces this permission via createServiceBearerGuard.";
        readonly validatedBy: readonly ["the-oven"];
        readonly grantedTo: readonly ["harvest-home"];
    };
    readonly ENGAGEMENT_CONFIG_WRITE: {
        readonly slug: "engagement-config:write";
        readonly label: "Write engagement config to Oven";
        readonly description: "The Oven receiver — write access to per-tenant EngagementConfig records (`/api/engagement-config/*`). Used by Rello Platform Admin (Tab 5 admin surface) to push tenant-level engagement thresholds, signal-rule overrides, and cadence configuration into The Oven. The Oven stores the canonical config row and re-fans changes downstream into ColdLeadRevival + nurture orchestration. Granted to Rello per Q4.1 lock.";
        readonly validatedBy: readonly ["the-oven"];
        readonly grantedTo: readonly [];
    };
    readonly PAST_CLIENT_READ: {
        readonly slug: "past-client:read";
        readonly label: "Read past-client data from Oven";
        readonly description: "The Oven receiver — read access to past-client activity + scoring + signal aggregates (`/api/past-clients/*`). Used by Rello to render the SeePastClientActivityCard on the Lead Profile (Q1.4 lock) without duplicating Oven's HomeownerProfile + ClientSignal state into Rello. Returns per-tenant + per-lead aggregates only; raw event rows stay on Oven. Granted to Rello per Q4.1 lock.";
        readonly validatedBy: readonly ["the-oven"];
        readonly grantedTo: readonly [];
    };
    readonly PAST_CLIENT_REQUEST_REVIEW: {
        readonly slug: "past-client:request-review";
        readonly label: "Past-client review request";
        readonly description: "The Oven receiver — POST /api/past-clients/[leadId]/request-review per-caller credential. Authorizes Rello-proxy to create a ReviewRequest for an Oven past client (lead-profile 1-click action). Granted to Rello per Q4.1 lock + Q4.5 Lock #1.";
        readonly validatedBy: readonly ["the-oven"];
        readonly grantedTo: readonly [];
    };
    readonly PAST_CLIENT_START_REVIVAL: {
        readonly slug: "past-client:start-revival";
        readonly label: "Past-client revival start";
        readonly description: "The Oven receiver — POST /api/past-clients/[leadId]/start-revival per-caller credential. Authorizes start of a ColdLeadRevival campaign on an Oven past client (lead-profile 1-click action). Granted to Rello per Q4.1 lock + Q4.5 Lock #1.";
        readonly validatedBy: readonly ["the-oven"];
        readonly grantedTo: readonly [];
    };
    readonly PAST_CLIENT_HAND_OFF: {
        readonly slug: "past-client:hand-off";
        readonly label: "Past-client handoff initiation";
        readonly description: "The Oven receiver — POST /api/past-clients/[leadId]/hand-off per-caller credential. Authorizes creation of a HandoffEvent for an Oven past client carrying the closing payload (lead-profile 1-click action). Granted to Rello per Q4.1 lock + Q4.5 Lock #1.";
        readonly validatedBy: readonly ["the-oven"];
        readonly grantedTo: readonly [];
    };
    readonly PAST_CLIENT_SEND_EQUITY_DIGEST: {
        readonly slug: "past-client:send-equity-digest";
        readonly label: "Past-client equity digest send";
        readonly description: "The Oven receiver — POST /api/past-clients/[leadId]/send-equity-digest per-caller credential. Authorizes ad-hoc equity-digest send to an Oven past client; ≥25-day cooldown enforced server-side (lead-profile 1-click action). Granted to Rello per Q4.1 lock + Q4.5 Lock #1.";
        readonly validatedBy: readonly ["the-oven"];
        readonly grantedTo: readonly [];
    };
    readonly PAST_CLIENT_SEND_HUB_INVITE: {
        readonly slug: "past-client:send-hub-invite";
        readonly label: "Past-client hub invite";
        readonly description: "The Oven receiver — POST /api/past-clients/[leadId]/send-hub-invite per-caller credential. Authorizes HubInvite send via NS journey enrollment for an Oven past client (lead-profile 1-click action). Granted to Rello per Q4.1 lock + Q4.5 Lock #1.";
        readonly validatedBy: readonly ["the-oven"];
        readonly grantedTo: readonly [];
    };
    readonly MEETINGS_WRITE: {
        readonly slug: "meetings:write";
        readonly label: "Write meetings";
        readonly description: "Rello booking + meeting surface — POST /api/meetings/book (cross-app inter-app booker, e.g. HS booking page → Rello), POST /api/meetings/[id]/{complete,cancel,no-show}, PATCH /api/meetings/[id], plus BookingLink + TeamPool + TeamPoolMember CRUD endpoints under /api/booking-links/* and /api/team-pools/*. Held by per-spoke ApiKey rows whose surface authors meetings into Rello (HS booking page is the canonical caller; future cross-app integrations may also acquire).";
        readonly validatedBy: readonly ["rello"];
        readonly grantedTo: readonly [];
    };
    readonly MEETINGS_READ: {
        readonly slug: "meetings:read";
        readonly label: "Read meetings";
        readonly description: "Rello booking discovery surface — GET /api/booking-links/by-agent/[agentSlug] (lists active BookingLinks for a public agent slug) + GET /api/booking-links/by-slug?agentSlug=X&meetingTypeSlug=Y (resolves a single BookingLink for the slot-picker page). Held by HS → Rello ApiKey rows whose public-route components need to enumerate booking surfaces without an agent session. Naming follows the noun-plural:read precedent (signals:read, leads:read).";
        readonly validatedBy: readonly ["rello"];
        readonly grantedTo: readonly [];
    };
    readonly METRICS_INGEST: {
        readonly slug: "metrics:ingest";
        readonly label: "Ingest platform metric snapshots";
        readonly description: "Rello inbound — POST /api/metrics/snapshot/ingest. Engine-side daily metric writer crons (Report Engine, Drumbeat Video Engine, Property Engine, Content Engine) emit batch records into PlatformMetricSnapshot via this endpoint. Held by each AUTHOR engine's <ENGINE> → RELLO ApiKey row per SPEC-METRICS-INGEST-PROXY.md §Phase C. Milo Engine writes direct shared-Neon and does NOT hold this permission. Journey Engine is SKIP/empty-state per SPEC-ENGINE-SIDE-METRIC-EMITTERS-TRIAGE.md §Journey-Skip.";
        readonly validatedBy: readonly ["rello"];
        readonly grantedTo: readonly [];
    };
    readonly OVEN_CTA_SELECT: {
        readonly slug: "oven:cta-select";
        readonly label: "Select Hub CTAs from The Oven";
        readonly description: "Home Scout → The Oven POST /api/homeowner-cta-select per-caller credential. The Oven's deterministic ranker reads HomeownerProfile + OvenScore + recent ClientSignal rows + HS CtaDefinition registry and returns the top-N CTA slugs for the Hub render. Per spec § BLOCKERS B-03 lock — pull-architecture, signal-driven, no pinning. Validated by The Oven's requireServiceBearer.";
        readonly validatedBy: readonly ["the-oven"];
        readonly grantedTo: readonly ["home-scout"];
    };
    readonly OVEN_VISIT_TRACK: {
        readonly slug: "oven:visit-track";
        readonly label: "Track Hub visits to The Oven";
        readonly description: "Home Scout → The Oven POST /api/homeowner-hub/visit-track per-caller credential. Records HomeownerHubVisit rows (ctas shown / clicked / duration / referrer) for telemetry attribution and ranker feedback. Fire-and-forget with RelloSyncQueue retry path per spec § Durable Pattern Analysis #6. Validated by The Oven's requireServiceBearer.";
        readonly validatedBy: readonly ["the-oven"];
        readonly grantedTo: readonly ["home-scout"];
    };
    readonly OVEN_HOMEOWNER_PROFILE_READ: {
        readonly slug: "oven:homeowner-profile-read";
        readonly label: "Read HomeownerProfile from The Oven";
        readonly description: "Home Scout → The Oven GET /api/homeowner-profile/[leadId] per-caller credential. Returns HomeownerProfile + OvenScore + recent (30d) ClientSignal rows for the Hub data-assembly to populate the homeowner block (name + score + temperature + lifeEvents). Lock E commitment from HHUB Phase 3 — atomic with cta-selector cross-repo work. Validated by The Oven's requireServiceBearer.";
        readonly validatedBy: readonly ["the-oven"];
        readonly grantedTo: readonly ["home-scout"];
    };
    readonly HOME_SCOUT_CTA_DEFINITIONS_READ: {
        readonly slug: "home-scout:cta-definitions-read";
        readonly label: "Read CTA definitions from Home Scout";
        readonly description: "The Oven → Home Scout GET /api/cta-definitions?audiences=OWNER per-caller credential. Lets Oven's cta-selector enumerate active OWNER-audience CtaDefinition rows (slug + label + priority + applicableIntents/Goals/Stages + excludeIfSignals + requireSignals + audiences) without crossing the canonical-owner boundary on HS's CtaDefinition table. First Oven → HS inter-app path; mints the direction. Validated by Home Scout's requireServiceBearer.";
        readonly validatedBy: readonly ["home-scout"];
        readonly grantedTo: readonly ["the-oven"];
    };
    readonly OVEN_SERVICE_PROVIDERS_READ: {
        readonly slug: "oven:service-providers-read";
        readonly label: "Read Service Providers from The Oven";
        readonly description: "Home Scout → The Oven GET /api/service-providers?tenantId=<id> per-caller credential. Returns the tenant's active ServiceProvider rows (id, name, category, phone, website, description) ordered by sortOrder then name for the Homeowner Hub trusted-providers panel. Agent-curated, tenant-scoped, read-only over the S2S seam. HHUB Round 2a W3 (Service Providers) — mints/extends the HS → Oven Hub direction. Validated by The Oven's requireServiceBearer.";
        readonly validatedBy: readonly ["the-oven"];
        readonly grantedTo: readonly ["home-scout"];
    };
    readonly MILO_COMPOSE_HOMEOWNER_HUB: {
        readonly slug: "milo:compose-homeowner-hub";
        readonly label: "Compose Homeowner Hub greeting + CTA bodies via Milo";
        readonly description: "Home Scout → Milo Engine POST /api/compose-homeowner-hub per-caller credential. Returns Sonnet-composed greeting (1-2 sentences) + per-CTA body text (1-2 sentences each) keyed by Oven-selected CTA slug. Pure composition layer — Milo never reorders / adds / drops Oven's selection per spec § BLOCKERS B-03. Validated by Milo's centralized ApiKey middleware (Path A: Bearer rello_*). HHUB Phase 5.";
        readonly validatedBy: readonly ["milo-engine"];
        readonly grantedTo: readonly ["home-scout"];
    };
    readonly DRUMBEAT_CONTENT_CADENCE_READ: {
        readonly slug: "drumbeat:content-cadence-read";
        readonly label: "Read Drumbeat content cadence for calendar aggregation";
        readonly description: "Rello → The Drumbeat GET /api/calendar/content-cadence-feed per-caller credential. Returns ContentCalendarEntry rows (id, title, scheduledDate, channelType) for a given (tenantId, agentId, from, to) window so Rello's calendar event aggregator can render the Drumbeat layer of the multi-source Calendar UI. Per spec § External contracts line 476-482. Validated by The Drumbeat's requireServiceBearer. RCAL Phase 4.";
        readonly validatedBy: readonly ["the-drumbeat"];
        readonly grantedTo: readonly ["rello"];
    };
    readonly HOME_STRETCH_PLATFORM_SYNC: {
        readonly slug: "home-stretch:platform-sync";
        readonly label: "Sync platform-default config to Home Stretch";
        readonly description: "Rello → Home Stretch POST /api/admin/articles/platform + POST /api/admin/rewards/sync per-caller credential. Rello platform admin pushes platform-default articles (StepArticle source=PLATFORM) and platform-default rewards config (TenantAppConfig.rewardsEnabled + rewardTiers) to HS. Validated by HS's requireServiceBearer.";
        readonly validatedBy: readonly ["home-stretch"];
        readonly grantedTo: readonly ["rello"];
    };
    readonly HOME_STRETCH_REWARDS_SYNC: {
        readonly slug: "home-stretch:rewards-sync";
        readonly label: "Sync rewards platform-default to Home Stretch";
        readonly description: "Rello → Home Stretch POST /api/admin/rewards/platform per-caller credential. Rello platform admin pushes platform-default rewards config (PlatformRewardsConfig singleton: rewardsEnabled + rewardTiers) to HS. Per-tenant TenantAppConfig overrides still win; this is the platform-default fallback layer in HS's 3-layer coalesce (TenantAppConfig → PlatformRewardsConfig → DEFAULT_REWARD_TIERS). Per-purpose slug per Q3.7 §5 lock — distinct from HOME_STRETCH_PLATFORM_SYNC umbrella. Validated by HS's requireServiceBearer.";
        readonly validatedBy: readonly ["home-stretch"];
        readonly grantedTo: readonly ["rello"];
    };
    readonly LANDING_PAGE_READ: {
        readonly slug: "landing-page:read";
        readonly label: "Read Home Scout landing-page library";
        readonly description: "The Drumbeat → Home Scout GET /api/landing-pages per-caller credential. Returns Scout's canonical LandingPage rows (id, title, slug, status, updatedAt) for a (tenantId, agentId) pair so Drumbeat's Pages tab can render Scout's landing-page library in place of Drumbeat's retired local landing-page CRUD. Mirrors cta-registry:read shape per ~API-KEY-LIFECYCLE-README.md:101. Validated by Home Scout's validateApiKey.";
        readonly validatedBy: readonly ["home-scout"];
        readonly grantedTo: readonly ["the-drumbeat"];
    };
    readonly HUB_ISSUE_MAGIC_LINK: {
        readonly slug: "hub:issue-magic-link";
        readonly label: "Issue homeowner-hub magic-link session token";
        readonly description: "Milo Engine → Rello POST /api/leads/[id]/send-hub-link per-caller credential. Mints a homeowner-hub magic-link session token for the lead so Milo's HOMEOWNER_HUB_INTRODUCE flow (Path 2) can autonomously enroll a homeowner into the Hub. Distinct from the session-auth + source: 'agent-manual' path (DNC-bypass allowed); this ApiKey-auth + source: 'milo-introduce' path enforces DNC suppression at the issueMagicLink library layer. Validated by Rello's validateApiKey (Path A: Bearer rello_*). HHUB Phase 7.";
        readonly validatedBy: readonly ["rello"];
        readonly grantedTo: readonly ["milo-engine", "the-oven"];
    };
    readonly AUDIT_WRITE: {
        readonly slug: "audit:write";
        readonly label: "Write cross-app AuditLog row";
        readonly description: "Spoke → Rello POST /api/internal/audit per-caller credential. Authenticates the caller via narrow ApiKey, validates the body against AuditLog field shape, then writes prisma.auditLog.create on Rello's Prisma client. Pattern B (non-fatal-on-audit-failure) per ~AUDIT-LOGGING-DRIFT-PREVENTION-README.md §4 — caller swallows audit-fetch errors with console.error and continues. Used when a spoke is Neon-isolated from Rello's Prisma client and cross-Prisma-client atomic $transaction is structurally impossible (single-client constraint). Initial caller: market-intel Publication / Branding / future tenant-policy mutations per MI-PUBLICATION-MODEL DL6. Validated by Rello's validateApiKey (Path A: Bearer rello_*).";
        readonly validatedBy: readonly ["rello"];
        readonly grantedTo: readonly ["market-intel"];
    };
    readonly NOTIFICATIONS_READ: {
        readonly slug: "notifications:read";
        readonly label: "Read notification settings";
        readonly description: "Read per-tenant notification settings (cron schedules, send windows, channel toggles, role audiences) on a spoke that owns the cron-send cascade. Validated by the spoke's requireServiceBearer (Path A: Bearer rello_*).";
        readonly validatedBy: readonly [];
        readonly grantedTo: readonly [];
    };
    readonly NOTIFICATIONS_WRITE: {
        readonly slug: "notifications:write";
        readonly label: "Write notification settings";
        readonly description: "Update per-tenant notification settings (cron schedules, send windows, channel toggles, role audiences) on a spoke that owns the cron-send cascade. Validated by the spoke's requireServiceBearer (Path A: Bearer rello_*). Initial caller: Rello platform-admin proxy at /api/admin/apps/[slug]/notifications → spoke /api/admin/notification-settings.";
        readonly validatedBy: readonly [];
        readonly grantedTo: readonly [];
    };
    readonly NOTIFICATIONS_CREATE: {
        readonly slug: "notifications:create";
        readonly label: "Create in-app notification";
        readonly description: "Rello receiver — POST /api/v1/notifications (src/app/api/v1/notifications/route.ts). Spoke → Rello service-to-service creation of an in-app Notification row for an agent (bell/beacon), routed through Rello's internal sendNotification() dispatcher with coalesceKey same-day idempotency. Kept narrow so a compromised key cannot read or mutate leads, settings, or other notification state. Validated by Rello's validateApiKey via requireV1Auth (Path A: Bearer rello_*). Initial caller: Harvest Home saved-search alert in-app delivery.";
        readonly validatedBy: readonly ["rello"];
        readonly grantedTo: readonly [];
    };
    readonly PUBLIC_CHECKOUT_WRITE: {
        readonly slug: "public-checkout:write";
        readonly label: "Initiate public Stripe Checkout session";
        readonly description: "Spoke → Rello POST /api/v1/billing/public-checkout per-caller credential. Initiates a Stripe Checkout session for an unauthenticated visitor of the spoke's public /pricing page; Rello returns the hosted Checkout URL. Replaces the parallel HMAC keyspace previously proposed for the public-pricing flow per CROSS-APP-BILLING-V2.md §A3 lock — the spoke→Rello ApiKey row carries this scope as a narrow-per-purpose permission. Validated by Rello's validateApiKey (Path A: Bearer rello_*).";
        readonly validatedBy: readonly ["rello"];
        readonly grantedTo: readonly [];
    };
    readonly PARTNERSHIP_WRITE: {
        readonly slug: "partnership:write";
        readonly label: "Write partnership signal (agent_partner.*)";
        readonly description: "Pathfinder Pro → Rello partnership signal emit per-caller credential. Pathfinder Pro's MLO Events surface (per SPEC-PFP-MLO-EVENTS Hard Prereq #3) classifies attendees and routes AGENT_PARTNER attendees to Rello's canonical Partnership surface via the agent_partner.* signal family. Validated by Rello's validateApiKey (Path A: Bearer rello_*). Per PFP ANSWERS Q4.9 lock 2026-05-12 + AOM line 591 OHH-disclaims-MLO-events carve-out — PFP is canonical owner of MLO-led event capture; this slug is the attendee-classification handoff into Rello's Partnership home.";
        readonly validatedBy: readonly ["rello"];
        readonly grantedTo: readonly ["pathfinder-pro"];
    };
    readonly CREDIT_PULL_SOFT: {
        readonly slug: "credit:pull-soft";
        readonly label: "Credit pull (soft)";
        readonly description: "Cross-app soft credit-pull consumer scope per PFP ANSWERS Q4.8 lock 2026-05-12 (lock #8). Pathfinder Pro is canonical owner of credit-data domain (tri-merge soft-pull aggregator chokepoint). Soft-pull only — hard-pull at LOS export is a separate post-launch slug. Pre-launch is PFP-internal (PFP's MockProvider registry; no cross-app callers granted yet); post-launch cross-app consumers (Harvest Home refi-prospect score-validate, The Drumbeat refi-trigger eligibility, Home Stretch use-cases) carry this slug on (appSource=<SPOKE>, targetApp=PATHFINDER_PRO) ApiKey rows. Validated by Pathfinder Pro's requireServiceBearer (Path A: Bearer rello_*).";
        readonly validatedBy: readonly ["pathfinder-pro"];
        readonly grantedTo: readonly [];
    };
    readonly PAST_BORROWERS_READ: {
        readonly slug: "past-borrowers:read";
        readonly label: "Read past-borrower domain (PFP-canonical)";
        readonly description: "Cross-app read access to PFP-canonical past-borrower domain (Pipeline.status = CLOSED rows + computed refi-scoring helper). First consumer: The Drumbeat /settings/mlo/refi surface per D13-amended SPEC-DRUM-PFP-REFI-CONSUMER 2026-05-13. PFP retires Drumbeat's local RefinanceCandidate model + mlo-refi-analyzer cron + migrates UI to fetch from PFP. Per PFP ANSWERS Q4.5/Q4.8 + AOM PFP MLO-workstation lock + D20 PFP-canonical past-borrower domain ownership. Validated by PFP's requireServiceBearer. Future consumers (Newsletter Studio + Content Engine + Home Stretch) granted via separate per-consumer ApiKey row provisioning.";
        readonly validatedBy: readonly ["pathfinder-pro"];
        readonly grantedTo: readonly ["the-drumbeat"];
    };
    readonly PFP_RECEIVER_WEBHOOK: {
        readonly slug: "pfp-receiver:webhook";
        readonly label: "Deliver outbound webhook to PFP receiver";
        readonly description: "Rello router → PFP /api/webhooks/rello (or per-event-family path) outbound webhook delivery per BPB §9.2 topology #3. Held by Rello on (appSource=RELLO, targetApp=PATHFINDER_PRO) ApiKey row; validated by PFP's requireServiceBearer at receiver. Replaces placeholder webhooks:deliver per DISCOVERED-PFP-SPEC-MLO-EVENTS-HOP-2-KEY-TOPOLOGY-DRIFT-2026-05-13 disposition. Anchors the canonical hop-2 router path when MLO-Events / partnership.* / past-borrowers.* signals routed through Rello before delivery to PFP.";
        readonly validatedBy: readonly ["pathfinder-pro"];
        readonly grantedTo: readonly ["rello"];
    };
    readonly RATE_SHEETS_READ: {
        readonly slug: "rate-sheets:read";
        readonly label: "Read effective rate sheets";
        readonly description: "Rello → Pathfinder Pro GET /api/tenants/[tenantId]/rate-sheets/effective per-caller credential. Used by Rello's TodaysRates widget cross-app fetch (MLO-tier tenants per D3 lock — gate via TenantApp WHERE app.slug = 'pathfinder-pro' AND isEnabled = true) to read the freshest CONFIRMED + non-expired + broadcasting AgentRateSheet per rateType. PFP is canonical owner of AgentRateSheet ingestion per APP-OWNERSHIP-MATRIX:321 + D1 lock 2026-05-13. Receiver validates via requireServiceBearer (Path A: Bearer rello_*). Topology #3 (Spoke-validated, Rello-granted) per API-KEY-LIFECYCLE-README §2 — sibling to pfp-intake-from-spoke:write and credit:pull-soft.";
        readonly validatedBy: readonly ["pathfinder-pro"];
        readonly grantedTo: readonly ["rello"];
    };
    readonly RATE_SHEETS_WRITE: {
        readonly slug: "rate-sheets:write";
        readonly label: "Write platform rate-sheet ingestion mutations";
        readonly description: "Rello → Pathfinder Pro POST/PATCH /api/tenants/[tenantId]/rate-sheets/* operator-action mutation routes per-caller credential. Used by Rello's Platform Admin Interest Rates management surface to fire state-changing rate-sheet ingestion operator actions against PFP's canonical AgentRateSheet pipeline (re-fetch a lender sheet / reset an auto-disable / repoint a sheet URL / retry a dead-lettered extraction / force a snapshot refresh). PFP is canonical owner of AgentRateSheet ingestion per APP-OWNERSHIP-MATRIX:321 + D1 lock 2026-05-13. Distinct from the read-only rate-sheets:read serve path so the operator-mutation surface can be granted/revoked independently. Receiver validates via requireServiceBearer (Path A: Bearer rello_*). Topology #3 (Spoke-validated, Rello-granted) per API-KEY-LIFECYCLE-README §2 — inverse-verb sibling to rate-sheets:read.";
        readonly validatedBy: readonly ["pathfinder-pro"];
        readonly grantedTo: readonly ["rello"];
    };
    readonly RATES_EFFECTIVE_READ: {
        readonly slug: "rates-effective:read";
        readonly label: "Read Rello-aggregated effective rates";
        readonly description: "HS → Rello GET /api/tenants/[tenantId]/rates/effective per-caller credential. Used by The-Home-Scout's embed/rates widget cross-app fetch to render the freshest per-rateType effective rate (PFP AgentRateSheet cascade → FRED fallback per ANSWERS.md B-03/B-04/B-05; D3 entitlement gate per ANSWERS.md:45-47 — non-MLO tenants receive response shape with source:\"fred_fallback\" rows, not 404; D5 disclosure invariant per ANSWERS.md:95-108 — every row carries disclosureText). Rello is canonical owner of the cross-tenant effective-rates aggregator per APP-OWNERSHIP-MATRIX + Track B 2026-05-13. Receiver validates via validateEngineAuth (Path A: Bearer rello_*). Topology #1 (Rello-validated, Rello-granted) per API-KEY-LIFECYCLE-README §2 — sibling to compliance:phrase-rules:read.";
        readonly validatedBy: readonly ["rello"];
        readonly grantedTo: readonly ["home-scout"];
    };
    readonly RATES_REFRESHED: {
        readonly slug: "rates:refreshed";
        readonly label: "Report a tenant's rates refreshed";
        readonly description: "PathfinderPro → Rello POST /api/v1/rates/refreshed: PFP reports that a tenant's borrower-facing rates changed (a lender's own rate sheet moved), and Rello enqueues the `rates.refreshed` webhook to that tenant's subscribed Home Scout endpoints. Idempotent per (relloTenantId, seq). Held by the PathfinderPro → Rello key; validated by Rello's requireV1Auth (ApiKey path).";
        readonly validatedBy: readonly ["rello"];
        readonly grantedTo: readonly ["pathfinder-pro"];
    };
    readonly COMPLIANCE_PHRASE_RULES_READ: {
        readonly slug: "compliance:phrase-rules:read";
        readonly label: "Read Rello FairLendingPhraseRule registry (versioned phrase-library)";
        readonly description: "Cross-app read access to Rello-canonical FairLendingPhraseRule registry. Consumers: PFP MLO Compliance Gates scan path + Drumbeat MLO Compliance Gates scan path. Both apply Rello-canonical phrase rules at compliance-scan time. Per SPEC-PFP-MLO-COMPLIANCE-GATES B-02 + SPEC-DRUM-MLO-COMPLIANCE-GATES B-02. Versioned per regulator-change; consumers receive effectiveAt + supersededAt for caller-side cache-bust. Validated by Rello's validateApiKey.";
        readonly validatedBy: readonly ["rello"];
        readonly grantedTo: readonly ["pathfinder-pro", "the-drumbeat"];
    };
    readonly COMPLIANCE_SCAN_RULES_READ: {
        readonly slug: "compliance:scan-rules:read";
        readonly label: "Read Rello ComplianceScanRule registry (severity + remediation mapping)";
        readonly description: "Cross-app read access to Rello-canonical ComplianceScanRule registry. Consumers: PFP + Drumbeat MLO compliance scanners apply rule severity + remediation mapping at scan time. Per SPEC-PFP-MLO-COMPLIANCE-GATES B-02 + SPEC-DRUM-MLO-COMPLIANCE-GATES B-02. Validated by Rello's validateApiKey.";
        readonly validatedBy: readonly ["rello"];
        readonly grantedTo: readonly ["pathfinder-pro", "the-drumbeat"];
    };
    readonly COMPLIANCE_FOOTER_READ: {
        readonly slug: "compliance:footer:read";
        readonly label: "Read Rello-rendered consumer-email compliance footer (NMLS disclosure)";
        readonly description: "HomeReady + The Home Stretch → Rello POST /api/v1/compliance/email-footer. The spoke posts subject references (who occupies each footer slot); Rello resolves each subject's own licence and returns the rendered Reg Z §1026.36(g)(1) disclosure HTML (originator + firm NMLS). Tenant is authorized by verifyTenantAppAccess (an enabled TenantApp row must link the requested tenant to the calling app — F11); this permission additionally scopes which keys may call the endpoint. Validated by Rello's validateApiKey. grantedTo the existing HOME_READY → RELLO and HOME_STRETCH → RELLO keys.";
        readonly validatedBy: readonly ["rello"];
        readonly grantedTo: readonly ["home-ready", "home-stretch"];
    };
    readonly TENANTS_BOOTSTRAP_READ: {
        readonly slug: "tenants:bootstrap-read";
        readonly label: "Read tenant + agents bootstrap payload for receiver-side lazy-provision";
        readonly description: "Spoke → Rello GET /api/provisioning/tenant/[tenantId]/lazy-bootstrap per-caller credential. Used by receiver-side lazy-provision flows (Oven Path B today; sibling Pattern A-gated spokes per spec Follow-ups §3) to fetch the canonical tenantEnablePayloadSchema-shaped { tenant, agents } payload — identical to what POST /api/provisioning/tenant ships — so spokes can self-heal an unprovisioned-Tenant first-delivery race instead of returning 409 TENANT_NOT_READY. Per SPEC-OVEN-PATH-B-LAZY-PROVISION-RECEIVER-SELF-HEALING (2026-05-18). Validated by Rello's validateApiKey (Path A: Bearer rello_*; SHA-256 hash match advances ApiKey.lastUsedAt; per-pair appSource/targetApp isolation enforced). Topology #1 (Rello-validated, Rello-granted) per API-KEY-LIFECYCLE-README §2.";
        readonly validatedBy: readonly ["rello"];
        readonly grantedTo: readonly ["the-oven"];
    };
    readonly AUTH_SYNTHETIC_LOGIN: {
        readonly slug: "auth:synthetic-login";
        readonly label: "Synthetic Session Login";
        readonly description: "Mint a one-time, short-TTL OAuthMagicLink (ml_token) for a designated isSyntheticTestUser via POST /api/v1/auth/synthetic-session — the IdP synthetic-session grant for agent build-verification + post-launch synthetic monitoring. Held by exactly ONE revocable platform-service key (RELLO→RELLO). Issues a REAL session through the real magic-link path; gated by isSyntheticTestUser flag + Big Star test-tenant + role ceiling. SPEC-RELLO-SYNTHETIC-SESSION-IDP-CAPABILITY-260610.";
        readonly validatedBy: readonly ["rello"];
        readonly grantedTo: readonly [];
    };
    readonly OHH_SELLER_ACTIVITY_READ: {
        readonly slug: "ohh:seller-activity-read";
        readonly label: "Read seller activity from Open House Hub";
        readonly description: "Home Scout → Open House Hub GET /api/seller-activity/[relloLeadId]?tenantId=<relloTenantId> per-caller credential. Returns the LOCKED SellerActivityPayload (listing + showing totals + recent showings capped 10 w/ brokerage-only attribution per AM-1 + feedback + pricePositioning + recommendation; onlineInterest always null from OHH per AM-3, HS merges locally) for the Homeowner Hub seller-mode render and the Report-Engine showing-activity PDF. Keyed by relloLeadId + relloTenantId because the consumer session is leadId-scoped. Per CONTRACT-SELLER-ACTIVITY-PAYLOAD-DRAFT-260610.md (OHH-SHOWINGS-AND-TOURS P3). Validated by Open House Hub's requireServiceBearer.";
        readonly validatedBy: readonly ["open-house-hub"];
        readonly grantedTo: readonly ["home-scout"];
    };
    readonly OHH_TOURS_READ: {
        readonly slug: "ohh:tours-read";
        readonly label: "Read buyer tours from Open House Hub";
        readonly description: "Home Scout → Open House Hub GET /api/tours/by-lead/[relloLeadId]?tenantId=<relloTenantId> (GetBuyerToursResponse) and GET /api/tours/[tourId]/companion?tenantId=<relloTenantId>&relloLeadId=<relloLeadId> (GetTourCompanionResponse; relloLeadId must match the tour's buyer — fail-closed 404 on mismatch) per-caller credential for the buyer Tour Companion render. Showing.accessInstructions NEVER crosses this wire (agent-only); listingPrice in whole dollars at the edge; CONFIRMED maps to SCHEDULED. Per CONTRACT-TOUR-COMPANION-PAYLOAD-260611.md (OHH-SHOWINGS-AND-TOURS P4). Validated by Open House Hub's requireServiceBearer.";
        readonly validatedBy: readonly ["open-house-hub"];
        readonly grantedTo: readonly ["home-scout"];
    };
    readonly OHH_EVENTS_READ: {
        readonly slug: "ohh:events-read";
        readonly label: "Read upcoming open houses from Open House Hub";
        readonly description: "Home Scout → Open House Hub GET /api/events/upcoming?tenantId=<relloTenantId>&agentId=<id>&zip=<zip>&from=<iso> — lead-safe upcoming OpenHouseEvent list for the Upcoming Open Houses + RSVP tool. The agent's own events return regardless; cross-agent area events require OpenHouseEvent.isPubliclyDiscoverable=true. listingPrice in whole dollars at the edge; agent shown as first name + last initial; status ∈ {SCHEDULED, ACTIVE}; eventDate >= now. Validated by Open House Hub's requireServiceBearer.";
        readonly validatedBy: readonly ["open-house-hub"];
        readonly grantedTo: readonly ["home-scout"];
    };
    readonly TRACKING_WRITE: {
        readonly slug: "tracking:write";
        readonly label: "Send tracking events";
        readonly description: "App server → Tracking Engine. POST /v1/events sends feature.used, identify and screen.opened events for the key's own app (the key's appSource must equal each event's app). A tenant-scoped key writes only its own tenant; a platform-scope key names each event's tenant from the app's own signed-in session. Held by each app's sender key (appSource=<app>, targetApp=TRACKING_ENGINE). Spoke sender keys hold tracking:write only, never tracking:read. Validated by the Tracking Engine through Rello's ApiKey registry.";
        readonly validatedBy: readonly [];
        readonly grantedTo: readonly [];
    };
    readonly TRACKING_READ: {
        readonly slug: "tracking:read";
        readonly label: "Read tracking timeline and interest";
        readonly description: "Reads one tenant's visit timeline and interest from the Tracking Engine, under that tenant's row-level security. Held by Growth's read key (scoped to the Growth house tenant) and by Rello's own key(s) into the engine, which are pinned by ApiKey id (PLATFORM_READER_KEY_IDS) and read one named tenant per transaction, each read logged. Never granted to a spoke sender key. A key whose tenant scope is missing is refused (403 TRACKING_SCOPE_MISSING) before any query runs. Validated by the Tracking Engine through Rello's ApiKey registry.";
        readonly validatedBy: readonly [];
        readonly grantedTo: readonly [];
    };
    readonly TRACKING_RESOLVE: {
        readonly slug: "tracking:resolve";
        readonly label: "Resolve tracking tokens and hosts";
        readonly description: "Tracking Engine → Rello. POST /api/v1/tracking/resolve looks up recipient tokens (with Rello's own consent read) and GET /api/v1/tracking/host maps a host to its tenant. Granted only to the Tracking Engine's own key into Rello, never to an app key. Validated by Rello through the ApiKey table.";
        readonly validatedBy: readonly [];
        readonly grantedTo: readonly [];
    };
    readonly TRACKING_ADMIN: {
        readonly slug: "tracking:admin";
        readonly label: "Administer tracking (replay, weights, reporting)";
        readonly description: "Tracking Engine administration: replaying raw events, changing interest weights, and platform reporting, which reads every tenant's rows through a separate Postgres role used only by platform reporting. Held by the platform-reporting key only; never by an app sender key or Growth's campaign key. Validated by the Tracking Engine through Rello's ApiKey registry.";
        readonly validatedBy: readonly [];
        readonly grantedTo: readonly [];
    };
    readonly TENANT_ACCESS_READ: {
        readonly slug: "tenant:access-read";
        readonly label: "Read a tenant's resolved access";
        readonly description: "Read a tenant's resolved Rello access (FULL, or the granted surfaces of a GRANTS_ONLY plan) through Rello GET /api/v1/tenants/{id}/access, for the key's own tenant only.";
        readonly validatedBy: readonly [];
        readonly grantedTo: readonly ["harvest-home", "the-oven"];
    };
    readonly HOMEOWNER_FIGURES_READ: {
        readonly slug: "homeowner:figures-read";
        readonly label: "Read a homeowner's home figures";
        readonly description: "Home Scout reads a homeowner's home figures (value, equity, loan, each with its source) through Rello GET /api/homeowner/home-figures/{leadId}, for a lead in the key's own tenant.";
        readonly validatedBy: readonly [];
        readonly grantedTo: readonly ["home-scout"];
    };
    readonly HOMEOWNER_LOAN_CORRECTION_WRITE: {
        readonly slug: "homeowner:loan-correction-write";
        readonly label: "Record a homeowner's loan correction";
        readonly description: "Home Scout posts a homeowner's own loan correction to Rello POST /api/homeowner/loan-corrections, for a lead in the key's own tenant.";
        readonly validatedBy: readonly [];
        readonly grantedTo: readonly ["home-scout"];
    };
    readonly HOMEOWNER_EMAIL_SETTINGS: {
        readonly slug: "homeowner:email-settings";
        readonly label: "Read and change a homeowner's email settings";
        readonly description: "Home Scout reads and changes a homeowner's monthly email settings and asks for a resubscribe confirmation through Rello /api/homeowner/email-settings/{leadId}, for a lead in the key's own tenant.";
        readonly validatedBy: readonly [];
        readonly grantedTo: readonly ["home-scout"];
    };
    readonly HOME_INSIGHT_SETUP_FACTS_WRITE: {
        readonly slug: "home-insight:setup-facts-write";
        readonly label: "Record a Home Insight setup fact";
        readonly description: "The Oven posts one agent's Home Insight setup fact (the trusted-pros step) to Rello POST /api/v1/home-insight/setup-facts, for an agent in the key's own tenant.";
        readonly validatedBy: readonly [];
        readonly grantedTo: readonly ["the-oven"];
    };
    readonly BILLING_METER_CAPS_READ: {
        readonly slug: "billing:meter-caps-read";
        readonly label: "Read a tenant's mortgage-data cap";
        readonly description: "Property Engine reads a tenant's monthly mortgage-data lookup cap, in cents, through Rello GET /api/v1/billing/meter-caps/mortgage-data-lookup.";
        readonly validatedBy: readonly [];
        readonly grantedTo: readonly ["property-engine"];
    };
    readonly MORTGAGE_DATA_LOOKUP: {
        readonly slug: "mortgage-data:lookup";
        readonly label: "Request a mortgage-data lookup";
        readonly description: "Rello asks Property Engine to look up a lead's mortgage data through POST /api/mortgage-data/lookup, spent against the paying tenant's monthly cap.";
        readonly validatedBy: readonly [];
        readonly grantedTo: readonly ["rello"];
    };
    readonly HOMEOWNER_MATH_READ: {
        readonly slug: "homeowner-math:read";
        readonly label: "Read homeowner math";
        readonly description: "Rello reads homeowner math (refinance, PMI drop-off, buying power) from PathfinderPro through POST /api/v1/homeowner-math/{refi,pmi-dropoff,buying-power}.";
        readonly validatedBy: readonly [];
        readonly grantedTo: readonly ["rello"];
    };
    readonly OVEN_SERVICE_PROVIDER_ENGAGEMENT_WRITE: {
        readonly slug: "oven:service-provider-engagement-write";
        readonly label: "Record trusted-pro engagement";
        readonly description: "Home Scout posts homeowners' trusted-pro engagement events, at most 50 per call, to The Oven POST /api/service-providers/engagement.";
        readonly validatedBy: readonly [];
        readonly grantedTo: readonly ["home-scout"];
    };
    readonly REALTOR_PROSPECTS_CANDIDATES_WRITE: {
        readonly slug: "realtor-prospects:candidates-write";
        readonly label: "Send realtor-prospect candidates";
        readonly description: "Harvest Home posts a batch of realtor-prospect candidates from a homeowner upload to Rello POST /api/v1/realtor-prospects/candidates, idempotent on the batch id.";
        readonly validatedBy: readonly [];
        readonly grantedTo: readonly ["harvest-home"];
    };
    readonly GROWTH_CAMPAIGNS_WRITE: {
        readonly slug: "growth-campaigns:write";
        readonly label: "Write house Growth campaigns";
        readonly description: "Rello permission — create, fill, find an audience for, test-send and read a house Growth campaign (Rallyroo's own marketing) through /api/v1/growth/*. House-tenant key only; it cannot launch.";
        readonly validatedBy: readonly [];
        readonly grantedTo: readonly [];
    };
    readonly GROWTH_CAMPAIGNS_LAUNCH: {
        readonly slug: "growth-campaigns:launch";
        readonly label: "Launch house Growth campaigns";
        readonly description: "Rello permission — launch, release and stop a house Growth campaign (Rallyroo's own marketing) through /api/v1/growth/*. House-tenant key only; held apart from growth-campaigns:write so a key that builds cannot send.";
        readonly validatedBy: readonly [];
        readonly grantedTo: readonly [];
    };
    readonly TENANT_BRANDING_WRITE: {
        readonly slug: "tenant-branding:write";
        readonly label: "Write tenant branding (logo) from an app";
        readonly description: "An app saves the tenant's logo up to Rello TenantBranding (POST/DELETE /api/v1/tenant-branding/logo); Rello stores the bytes and cascades to every app.";
        readonly validatedBy: readonly ["rello"];
        readonly grantedTo: readonly ["pathfinder-pro", "home-scout"];
    };
    readonly RATE_CHECK_REPLY: {
        readonly slug: "rate-check:reply";
        readonly label: "Reply to a realtor rate check";
        readonly description: "PathfinderPro → Rello POST /api/v1/rate-checks/:workItemId/reply. Relays the loan officer's words to the realtor through the texted relay's own writer and send. Validated by Rello through the ApiKey table (appSource pathfinder-pro, targetApp RELLO).";
        readonly validatedBy: readonly ["rello"];
        readonly grantedTo: readonly ["pathfinder-pro"];
    };
    readonly RATE_CHECK_RELEASE: {
        readonly slug: "rate-check:release";
        readonly label: "Close a realtor rate check";
        readonly description: "PathfinderPro → Rello POST /api/v1/rate-checks/:workItemId/release. Closes the rate check through the texted RELEASE path. Validated by Rello through the ApiKey table (appSource pathfinder-pro, targetApp RELLO).";
        readonly validatedBy: readonly ["rello"];
        readonly grantedTo: readonly ["pathfinder-pro"];
    };
    readonly RATE_CHECK_SAVE_AGENT_NAME: {
        readonly slug: "rate-check:save-agent-name";
        readonly label: "Save a rate-check realtor's name";
        readonly description: "PathfinderPro → Rello POST /api/v1/rate-checks/:workItemId/agent-name. Saves the realtor's name as the loan officer's own RealtorProspect for the number that texted. Validated by Rello through the ApiKey table (appSource pathfinder-pro, targetApp RELLO).";
        readonly validatedBy: readonly ["rello"];
        readonly grantedTo: readonly ["pathfinder-pro"];
    };
    readonly SUPPORT_LAUNCH_WAITLIST_WRITE: {
        readonly slug: "support:launch-waitlist-write";
        readonly label: "Add a sign-up to an app's launch waitlist";
        readonly description: "rello-sites → Rello POST /api/support/public/launch-notify. Saves a \"Coming soon\" sign-up (app key, name, email, optional phone, address and message) on that app's launch waitlist. Validated by Rello through the ApiKey table (appSource rello-sites, targetApp RELLO, tenant null).";
        readonly validatedBy: readonly ["rello"];
        readonly grantedTo: readonly [];
    };
    readonly FARM_AREAS_READ: {
        readonly slug: "farm-areas:read";
        readonly label: "Read farm areas";
        readonly description: "Rello reads farm areas from Property Engine through GET /api/farm-areas/search, GET /api/farm-areas/streets, POST /api/farm-areas/summary and POST /api/farm-areas/homes, read-only, with owner names and mailing addresses left out wherever the source-use rule or a suppression says so.";
        readonly validatedBy: readonly [];
        readonly grantedTo: readonly ["rello"];
    };
    readonly FARM_INTAKE: {
        readonly slug: "farm:intake";
        readonly label: "Send a farm's homes to intake";
        readonly description: "Rello sends a paid farm's homes to Harvest Home POST /api/intake/farm-batch for the key's own tenant, and Harvest Home runs its intake (and at level 2 the skip trace, every phone kept and marked for DNC) and pushes each home to Rello as a lead.";
        readonly validatedBy: readonly [];
        readonly grantedTo: readonly ["rello"];
    };
    readonly MORTGAGE_DATA_QUOTE: {
        readonly slug: "mortgage-data:quote";
        readonly label: "Quote mortgage-data lookups";
        readonly description: "Rello asks Property Engine what loan data would cost for a set of homes through POST /api/mortgage-data/quote, which answers per home (own records, found in the window, needs a lookup with its vendor cost, not available, or unknown) and makes no lookup and spends nothing.";
        readonly validatedBy: readonly [];
        readonly grantedTo: readonly ["rello"];
    };
    readonly ADDRESS_SUPPRESSION_WRITE: {
        readonly slug: "address-suppression:write";
        readonly label: "Add an address to the takedown list";
        readonly description: "Rello sends a homeowner's written takedown request to Property Engine POST /api/address-suppression, which puts the address on the platform takedown list (once per address) and leaves it out of every farm list from that moment.";
        readonly validatedBy: readonly [];
        readonly grantedTo: readonly ["rello"];
    };
    readonly HOMEOWNER_FARM_PAGE_READ: {
        readonly slug: "homeowner:farm-page-read";
        readonly label: "Read a farm homeowner page";
        readonly description: "Home Scout reads the public facts of a farm homeowner page (address, dated value, tax, the local pros, and the saved block only for the lead that saved it) through Rello GET /api/homeowner/farm-pages/{token}, for a token in the key's own tenant.";
        readonly validatedBy: readonly [];
        readonly grantedTo: readonly ["home-scout"];
    };
    readonly HOMEOWNER_FARM_PAGE_SAVE: {
        readonly slug: "homeowner:farm-page-save";
        readonly label: "Save a farm homeowner page";
        readonly description: "Home Scout records a homeowner's save of a farm page (finds or creates the lead for the confirmed email) or their monthly home update choice through Rello POST /api/homeowner/farm-pages/{token}/save, for a token in the key's own tenant; idempotent on the request's key.";
        readonly validatedBy: readonly [];
        readonly grantedTo: readonly ["home-scout"];
    };
    readonly HOME_INSIGHT_INVITATION_READ: {
        readonly slug: "home-insight:invitation-read";
        readonly label: "Read a homeowner mail invitation";
        readonly description: "Home Scout reads the household invitation behind a mailed card's QR (the campaign, the piece, the address, and the farm page when the piece has one) through Rello GET /api/home-insight/invitations/{token}, for a token in the key's own tenant.";
        readonly validatedBy: readonly [];
        readonly grantedTo: readonly ["home-scout"];
    };
    readonly HOME_INSIGHT_INVITATION_SAVE: {
        readonly slug: "home-insight:invitation-save";
        readonly label: "Save a homeowner mail invitation";
        readonly description: "Home Scout records a homeowner's confirmed save of a mail invitation (links or creates the household's lead; idempotent on the request's key) through Rello POST /api/home-insight/invitations/{token}/save, or their request to stop mail through Rello POST /api/home-insight/invitations/{token}/mail-opt-out, for a token in the key's own tenant.";
        readonly validatedBy: readonly [];
        readonly grantedTo: readonly ["home-scout"];
    };
    readonly LISTINGS_WRITE: {
        readonly slug: "listings:write";
        readonly label: "Write shared listings";
        readonly description: "Property Engine receiver for the tenant's own shared listings: hand entry (POST /api/listings), edits with the row version (PATCH /api/listings/{id}), the caller agent taking a listing off their own list (DELETE /api/listings/{id}/owner), and photo upload and photo order, label and primary (POST /api/listings/{id}/photos, PATCH /api/listings/{id}/photos/{photoId}), for a listing owned in the key's tenant. Reads stay on listings:read.";
        readonly validatedBy: readonly ["property-engine"];
        readonly grantedTo: readonly ["rello"];
    };
    readonly GIFT_USE: {
        readonly slug: "gift:use";
        readonly label: "Gift after closing";
        readonly description: "The Home Stretch and HomeReady send a person's counted steps and ask where the gift stands (Rello POST /api/v1/gift/standing), and read or save their company's gift (Rello GET /api/v1/gift/program, PUT /api/v1/gift/program), for a lead of the company the key may act for. Saving also needs an acting user who is the company's owner or one of its loan officers.";
        readonly validatedBy: readonly ["rello"];
        readonly grantedTo: readonly ["home-stretch", "home-ready"];
    };
    readonly FINANCING_REQUEST_ASK: {
        readonly slug: "financing-request:ask";
        readonly label: "Ask who takes a financing request, and send one";
        readonly description: "Home Scout asks Rello who takes a client's financing request from a page (GET /api/v1/financing-requests/offer) and sends the request the client made there (POST /api/v1/financing-requests), in the key's own tenant.";
        readonly validatedBy: readonly [];
        readonly grantedTo: readonly ["home-scout"];
    };
    readonly ARIVE_SENDS_WRITE: {
        readonly slug: "arive-sends:write";
        readonly label: "Send borrowers to ARIVE";
        readonly description: "PathfinderPro sends one borrower to the company's ARIVE through the company's own Zapier connection (Rello POST /api/v1/arive/sends) and asks how that send stands (GET /api/v1/arive/sends), for the company the key may act for.";
        readonly validatedBy: readonly ["rello"];
        readonly grantedTo: readonly ["pathfinder-pro"];
    };
    readonly HOMEOWNER_HOME_ENTRIES: {
        readonly slug: "homeowner:home-entries";
        readonly label: "Keep what a homeowner says about their home";
        readonly description: "Home Scout sends what a homeowner told us about their own home (a corrected fact, or their own estimate) and reads it back for that homeowner's own page, through Rello POST /api/homeowner/home-entries and GET /api/homeowner/home-entries, for a lead in the key's own tenant.";
        readonly validatedBy: readonly [];
        readonly grantedTo: readonly ["home-scout"];
    };
};
/** Compile-time-checked permission key (e.g., `"NEWSLETTERS_SEND"`). */
export type PermissionKey = keyof typeof PERMISSIONS;
/** Compile-time-checked permission slug (e.g., `"newsletters:send"`). */
export type PermissionSlug = (typeof PERMISSIONS)[PermissionKey]["slug"];
/**
 * Frozen list of every canonical permission slug — the universe a write-time
 * validator or DB CHECK constraint can enforce membership against.
 */
export declare const ALL_PERMISSION_SLUGS: readonly PermissionSlug[];
export declare const SLUG_TO_KEY: Readonly<Record<PermissionSlug, PermissionKey>>;
/**
 * Type guard for runtime validation at decoding boundaries.
 *
 * Uses `Object.prototype.hasOwnProperty.call` against the null-prototype
 * `SLUG_TO_KEY` map — both layers are required to defend against untrusted
 * lookup keys that might match prototype-chain inherited names.
 */
export declare function isPermissionSlug(value: string): value is PermissionSlug;
//# sourceMappingURL=index.d.ts.map
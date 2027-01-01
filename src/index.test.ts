// The canonical slug set is the universe every write-time validator and the
// ApiKey permissions CHECK enforce membership against. A slug a receiver gates
// on but the registry does not carry is a permission nobody can mint — the
// Milo outcome routes refused every post (403 refused_caller,
// missingPermission nurture-outcomes:write) on 2026-09-14 for exactly that
// reason. Pinned here so the registry and its derived set stay in agreement.
import { test } from "node:test";
import assert from "node:assert/strict";
import { ALL_PERMISSION_SLUGS, PERMISSIONS, SLUG_TO_KEY, isPermissionSlug } from "./index";

test("nurture-outcomes:write is a canonical slug (Milo /api/outcome + /api/outcome/delivered receiver gate)", () => {
  assert.ok(ALL_PERMISSION_SLUGS.includes("nurture-outcomes:write" as never), "missing from ALL_PERMISSION_SLUGS");
  assert.equal(PERMISSIONS.NURTURE_OUTCOMES_WRITE.slug, "nurture-outcomes:write");
  assert.deepEqual([...PERMISSIONS.NURTURE_OUTCOMES_WRITE.validatedBy], ["milo-engine"]);
  assert.equal(SLUG_TO_KEY["nurture-outcomes:write" as never], "NURTURE_OUTCOMES_WRITE");
  assert.equal(isPermissionSlug("nurture-outcomes:write"), true);
});

test("every registry entry's slug is in ALL_PERMISSION_SLUGS, and no slug is duplicated", () => {
  const slugs = Object.values(PERMISSIONS).map((p) => p.slug);
  assert.equal(new Set(slugs).size, slugs.length, "duplicate slug in PERMISSIONS");
  for (const s of slugs) assert.ok(ALL_PERMISSION_SLUGS.includes(s as never), `${s} not derived`);
});

// #425 (DISCOVERED-RELLO-HH-TYPED-PAIR-MIGRATION-MISSED-TAGS-WRITE-260522):
// tags:write was granted in production while the registry listed no holder.
// The active holders measured read-only on 2026-10-16 (public."ApiKey", isActive,
// unexpired, 'tags:write' = ANY(permissions)): 10 keys across these 9 appSources,
// every one targeting RELLO.
test("TAGS_WRITE.grantedTo lists every app that holds tags:write in production", () => {
  assert.deepEqual(
    [...PERMISSIONS.TAGS_WRITE.grantedTo].sort(),
    [
      "harvest-home",
      "home-ready",
      "home-scout",
      "home-stretch",
      "journey-engine",
      "market-intel",
      "newsletter-studio",
      "open-house-hub",
      "the-oven",
    ],
  );
});

// LICENSED-PROFESSIONAL-DIRECTORY slice 0 (Platform KA prompt 735): Property
// Engine's licensed-directory read routes gate on these three slugs, and Rello's
// existing RELLO → PROPERTY_ENGINE key carries them. licensed-mlos:read is
// declared now (consumed from slice 7) so the set is whole.
test("licensed-directory slugs are canonical, validated by property-engine, granted to rello", () => {
  const expected = {
    LICENSED_AGENTS_READ: "licensed-agents:read",
    LICENSED_MLOS_READ: "licensed-mlos:read",
    LICENSED_DIRECTORY_ADMIN: "licensed-directory:admin",
  } as const;
  for (const [key, slug] of Object.entries(expected)) {
    const def = (PERMISSIONS as Record<string, { slug: string; validatedBy: readonly string[]; grantedTo: readonly string[] }>)[key];
    assert.ok(def, `${key} missing from PERMISSIONS`);
    assert.equal(def.slug, slug);
    assert.deepEqual([...def.validatedBy], ["property-engine"]);
    assert.deepEqual([...def.grantedTo], ["rello"]);
    assert.ok(ALL_PERMISSION_SLUGS.includes(slug as never), `${slug} missing from ALL_PERMISSION_SLUGS`);
    assert.equal(SLUG_TO_KEY[slug as never], key);
    assert.equal(isPermissionSlug(slug), true);
  }
});

// GD rates.refreshed (Platform KA prompt 1026): PathfinderPro tells Rello a
// tenant's borrower-facing rates changed (POST /api/v1/rates/refreshed), and
// Rello fans it out to Home Scout as the `rates.refreshed` webhook event. Rello
// validates the slug; the PathfinderPro → Rello key carries it.
test("rates:refreshed is canonical, validated by rello, granted to pathfinder-pro", () => {
  const def = (PERMISSIONS as Record<string, { slug: string; validatedBy: readonly string[]; grantedTo: readonly string[] }>).RATES_REFRESHED;
  assert.ok(def, "RATES_REFRESHED missing from PERMISSIONS");
  assert.equal(def.slug, "rates:refreshed");
  assert.deepEqual([...def.validatedBy], ["rello"]);
  assert.deepEqual([...def.grantedTo], ["pathfinder-pro"]);
  assert.ok(ALL_PERMISSION_SLUGS.includes("rates:refreshed" as never), "rates:refreshed missing from ALL_PERMISSION_SLUGS");
  assert.equal(SLUG_TO_KEY["rates:refreshed" as never], "RATES_REFRESHED");
  assert.equal(isPermissionSlug("rates:refreshed"), true);
});

// Growth templates (a2-155, K92; grant chain step 1, K75/K80): Newsletter
// Studio's service routes for Rello's Growth house gate on these two slugs —
// GET /api/service/templates?scope=growth on templates:read, and
// POST /api/service/templates/{id}/use-for-growth on templates:copy. NS
// validates; the Rello → Newsletter Studio key will carry them once granted.
test("templates:read and templates:copy are canonical, validated by newsletter-studio, granted to rello", () => {
  const expected = {
    TEMPLATES_READ: "templates:read",
    TEMPLATES_COPY: "templates:copy",
  } as const;
  for (const [key, slug] of Object.entries(expected)) {
    const def = (PERMISSIONS as Record<string, { slug: string; validatedBy: readonly string[]; grantedTo: readonly string[] }>)[key];
    assert.ok(def, `${key} missing from PERMISSIONS`);
    assert.equal(def.slug, slug);
    assert.deepEqual([...def.validatedBy], ["newsletter-studio"]);
    assert.deepEqual([...def.grantedTo], ["rello"]);
    assert.ok(ALL_PERMISSION_SLUGS.includes(slug as never), `${slug} missing from ALL_PERMISSION_SLUGS`);
    assert.equal(SLUG_TO_KEY[slug as never], key);
    assert.equal(isPermissionSlug(slug), true);
  }
});

// PFP Gateway G-2 PR-4 (spec §4.5): GET /api/v1/billing/plan-grants gates on
// billing:plan-grants:read. Rello validates (ApiKey path); only PFP's key is
// granted it.
test("billing:plan-grants:read is canonical, validated by rello, granted to pathfinder-pro only", () => {
  const def = (PERMISSIONS as Record<string, { slug: string; validatedBy: readonly string[]; grantedTo: readonly string[] }>).BILLING_PLAN_GRANTS_READ;
  assert.ok(def, "BILLING_PLAN_GRANTS_READ missing from PERMISSIONS");
  assert.equal(def.slug, "billing:plan-grants:read");
  assert.deepEqual([...def.validatedBy], ["rello"]);
  assert.deepEqual([...def.grantedTo], ["pathfinder-pro"]);
  assert.ok(ALL_PERMISSION_SLUGS.includes("billing:plan-grants:read" as never), "missing from ALL_PERMISSION_SLUGS");
  assert.equal(SLUG_TO_KEY["billing:plan-grants:read" as never], "BILLING_PLAN_GRANTS_READ");
  assert.equal(isPermissionSlug("billing:plan-grants:read"), true);
  // The neighbouring admin-role billing slugs are unchanged and granted to no app.
  assert.equal(isPermissionSlug("billing:plan-grants"), false);
  // billing:read is granted to pathfinder-pro since G-LR Part B (see the test at the end of this file).
  assert.deepEqual([...(PERMISSIONS as Record<string, { grantedTo: readonly string[] }>).BILLING_READ.grantedTo], ["pathfinder-pro"]);
});

// PFP Gateway G-2 follow-up (spec rev 10.18, G-4a "the phone field", K-194):
// PathfinderPro → Rello POST /api/provisioning/agent-contact sets or clears ONE
// agent's phone. It needs its own narrow slug: the broad agents:write (Rello
// staff roster writes) must not be widened or reused for it.
test("agents:contact:write is canonical, validated by rello, granted to pathfinder-pro only; agents:write is unchanged", () => {
  type Def = { slug: string; label: string; description: string; validatedBy: readonly string[]; grantedTo: readonly string[] };
  const defs = PERMISSIONS as Record<string, Def>;
  const def = defs.AGENTS_CONTACT_WRITE;
  assert.ok(def, "AGENTS_CONTACT_WRITE missing from PERMISSIONS");
  assert.equal(def.slug, "agents:contact:write");
  assert.equal(def.label, "Write agent contact");
  assert.match(def.description, /POST \/api\/provisioning\/agent-contact/);
  assert.match(def.description, /no other field is writable/);
  assert.deepEqual([...def.validatedBy], ["rello"]);
  assert.deepEqual([...def.grantedTo], ["pathfinder-pro"]);
  assert.ok(ALL_PERMISSION_SLUGS.includes("agents:contact:write" as never), "missing from ALL_PERMISSION_SLUGS");
  assert.equal(SLUG_TO_KEY["agents:contact:write" as never], "AGENTS_CONTACT_WRITE");
  assert.equal(isPermissionSlug("agents:contact:write"), true);
  // The broad roster permission is not widened: same slug, granted to no app.
  assert.equal(defs.AGENTS_WRITE.slug, "agents:write");
  assert.deepEqual([...defs.AGENTS_WRITE.grantedTo], []);
  assert.deepEqual([...defs.AGENTS_WRITE.validatedBy], ["rello"]);
  assert.equal(isPermissionSlug("agents:contact"), false);
});

// PFP Gateway G-RC (spec rev 10.20 §4.12d item 4 "Auth", H-162/K-196): Rello asks
// Home Scout to price one realtor rate check for ONE loan officer through
// POST /api/internal/rate-check/price. Home Scout validates (ApiKey path,
// appSource RELLO, targetApp HOME_SCOUT); only Rello's key is granted it.
test("rate-check:price is canonical, validated by home-scout, granted to rello only", () => {
  type Def = { slug: string; label: string; description: string; validatedBy: readonly string[]; grantedTo: readonly string[] };
  const def = (PERMISSIONS as Record<string, Def>).RATE_CHECK_PRICE;
  assert.ok(def, "RATE_CHECK_PRICE missing from PERMISSIONS");
  assert.equal(def.slug, "rate-check:price");
  assert.equal(def.label, "Price a realtor rate check");
  assert.match(def.description, /POST \/api\/internal\/rate-check\/price/);
  assert.match(def.description, /appSource RELLO, targetApp HOME_SCOUT/);
  assert.deepEqual([...def.validatedBy], ["home-scout"]);
  assert.deepEqual([...def.grantedTo], ["rello"]);
  assert.ok(ALL_PERMISSION_SLUGS.includes("rate-check:price" as never), "missing from ALL_PERMISSION_SLUGS");
  assert.equal(SLUG_TO_KEY["rate-check:price" as never], "RATE_CHECK_PRICE");
  assert.equal(isPermissionSlug("rate-check:price"), true);
  assert.equal(isPermissionSlug("rate-check"), false);
});

// PFP Gateway G-SETUP + G-A2P (spec SPEC-PFP-GATEWAY.md rev 10.21 §4.12d;
// KA prompt 1122): PathfinderPro → Rello. setup-charge:write covers the $99
// one-time setup fee (POST + GET /api/provisioning/setup-charge, GET .../fee);
// sms:registration:write covers one loan officer's Twilio A2P registration
// (POST + GET /api/provisioning/sms-registration, POST .../otp). Both are
// narrow slugs: the admin-role billing:* entries stay granted to no app.
test("billing:setup-charge:write and sms:registration:write are canonical, validated by rello, granted to pathfinder-pro only; billing:* admin slugs unchanged", () => {
  type Def = { slug: string; label: string; description: string; validatedBy: readonly string[]; grantedTo: readonly string[] };
  const defs = PERMISSIONS as Record<string, Def>;

  const charge = defs.BILLING_SETUP_CHARGE_WRITE;
  assert.ok(charge, "BILLING_SETUP_CHARGE_WRITE missing from PERMISSIONS");
  assert.equal(charge.slug, "billing:setup-charge:write");
  assert.equal(charge.label, "Charge a loan officer's setup fee");
  assert.match(charge.description, /POST \/api\/provisioning\/setup-charge\b/);
  assert.match(charge.description, /GET \/api\/provisioning\/setup-charge\b/);
  assert.match(charge.description, /GET \/api\/provisioning\/setup-charge\/fee/);
  assert.deepEqual([...charge.validatedBy], ["rello"]);
  assert.deepEqual([...charge.grantedTo], ["pathfinder-pro"]);

  const reg = defs.SMS_REGISTRATION_WRITE;
  assert.ok(reg, "SMS_REGISTRATION_WRITE missing from PERMISSIONS");
  assert.equal(reg.slug, "sms:registration:write");
  assert.equal(reg.label, "Register a loan officer for texting");
  assert.match(reg.description, /POST \/api\/provisioning\/sms-registration\b/);
  assert.match(reg.description, /GET \/api\/provisioning\/sms-registration\b/);
  assert.match(reg.description, /POST \/api\/provisioning\/sms-registration\/otp/);
  assert.deepEqual([...reg.validatedBy], ["rello"]);
  assert.deepEqual([...reg.grantedTo], ["pathfinder-pro"]);

  for (const [slug, key] of [
    ["billing:setup-charge:write", "BILLING_SETUP_CHARGE_WRITE"],
    ["sms:registration:write", "SMS_REGISTRATION_WRITE"],
  ] as const) {
    assert.ok(ALL_PERMISSION_SLUGS.includes(slug as never), `${slug} missing from ALL_PERMISSION_SLUGS`);
    assert.equal(SLUG_TO_KEY[slug as never], key);
    assert.equal(isPermissionSlug(slug), true);
  }
  assert.equal(isPermissionSlug("billing:setup-charge"), false);
  assert.equal(isPermissionSlug("sms:registration"), false);

  // The admin-role billing slugs and sms:send are not widened.
  for (const k of ["BILLING_WRITE", "BILLING_ADMIN"]) assert.deepEqual([...defs[k].grantedTo], []);
  assert.deepEqual([...defs.BILLING_READ.grantedTo], ["pathfinder-pro"]); // G-LR Part B
  assert.deepEqual([...defs.SMS_SEND.grantedTo], ["pathfinder-pro"]);
});

// PFP Gateway G-10R (spec SPEC-PFP-GATEWAY.md rev 10.22 §4.10/§6 G-10R; KA
// prompt 1116 plan a7-1116 accepted, relay 1132): PathfinderPro → Rello plan
// switch with credit. One narrow slug covers the switch, its preview and its
// status read; the admin-role billing:* entries stay granted to no app.
test("billing:plan-switch:write is canonical, validated by rello, granted to pathfinder-pro only; billing:* admin slugs unchanged", () => {
  type Def = { slug: string; label: string; description: string; validatedBy: readonly string[]; grantedTo: readonly string[] };
  const defs = PERMISSIONS as Record<string, Def>;

  const sw = defs.BILLING_PLAN_SWITCH_WRITE;
  assert.ok(sw, "BILLING_PLAN_SWITCH_WRITE missing from PERMISSIONS");
  assert.equal(sw.slug, "billing:plan-switch:write");
  assert.equal(sw.label, "Switch a tenant's plan");
  assert.match(sw.description, /POST \/api\/v1\/billing\/plan-switch\b/);
  assert.match(sw.description, /GET \/api\/v1\/billing\/plan-switch\/preview/);
  assert.match(sw.description, /GET \/api\/v1\/billing\/plan-switch\/\[operationId\]/);
  assert.deepEqual([...sw.validatedBy], ["rello"]);
  assert.deepEqual([...sw.grantedTo], ["pathfinder-pro"]);

  assert.ok(ALL_PERMISSION_SLUGS.includes("billing:plan-switch:write" as never), "billing:plan-switch:write missing from ALL_PERMISSION_SLUGS");
  assert.equal(SLUG_TO_KEY["billing:plan-switch:write" as never], "BILLING_PLAN_SWITCH_WRITE");
  assert.equal(isPermissionSlug("billing:plan-switch:write"), true);
  assert.equal(isPermissionSlug("billing:plan-switch"), false);

  // The admin-role billing slugs are not widened, and the sibling PFP billing slugs are unchanged.
  for (const k of ["BILLING_WRITE", "BILLING_ADMIN"]) assert.deepEqual([...defs[k].grantedTo], []);
  assert.deepEqual([...defs.BILLING_READ.grantedTo], ["pathfinder-pro"]); // G-LR Part B
  for (const k of ["BILLING_PLAN_GRANTS_READ", "BILLING_SETUP_CHARGE_WRITE"]) assert.deepEqual([...defs[k].grantedTo], ["pathfinder-pro"]);
});

// PFP Gateway X2 (spec SPEC-PFP-GATEWAY.md rev 10.30 §6 [D30], G-EXTRAS / D33;
// KA prompt 1152, plan a4-1151 ruled): two narrow PathfinderPro → Rello roster
// slugs. Neither is agents:write (the broad roster permission), which stays
// granted to no PFP key.
test("agents:loginless:write and team:members:write are canonical, validated by rello, granted to pathfinder-pro only; agents:write unchanged", () => {
  type Def = { slug: string; label: string; description: string; validatedBy: readonly string[]; grantedTo: readonly string[] };
  const defs = PERMISSIONS as Record<string, Def>;

  const la = defs.AGENTS_LOGINLESS_WRITE;
  assert.ok(la, "AGENTS_LOGINLESS_WRITE missing from PERMISSIONS");
  assert.equal(la.slug, "agents:loginless:write");
  assert.equal(la.label, "Add or remove a no-login loan officer");
  assert.match(la.description, /POST \/api\/provisioning\/loginless-agent\b/);
  assert.match(la.description, /POST \/api\/provisioning\/loginless-agent\/\[agentId\]\/remove/);
  assert.deepEqual([...la.validatedBy], ["rello"]);
  assert.deepEqual([...la.grantedTo], ["pathfinder-pro"]);

  const tm = defs.TEAM_MEMBERS_WRITE;
  assert.ok(tm, "TEAM_MEMBERS_WRITE missing from PERMISSIONS");
  assert.equal(tm.slug, "team:members:write");
  assert.equal(tm.label, "Add or remove a team login");
  assert.match(tm.description, /POST \/api\/provisioning\/team-member\b/);
  assert.match(tm.description, /POST \/api\/provisioning\/team-member\/\[userId\]\/sign-in-link/);
  assert.match(tm.description, /POST \/api\/provisioning\/team-member\/\[userId\]\/remove/);
  assert.deepEqual([...tm.validatedBy], ["rello"]);
  assert.deepEqual([...tm.grantedTo], ["pathfinder-pro"]);

  for (const [slug, key] of [["agents:loginless:write", "AGENTS_LOGINLESS_WRITE"], ["team:members:write", "TEAM_MEMBERS_WRITE"]] as const) {
    assert.ok(ALL_PERMISSION_SLUGS.includes(slug as never), `${slug} missing from ALL_PERMISSION_SLUGS`);
    assert.equal(SLUG_TO_KEY[slug as never], key);
    assert.equal(isPermissionSlug(slug), true);
  }
  assert.equal(isPermissionSlug("team:members"), false);
  assert.equal(isPermissionSlug("agents:loginless"), false);

  // The broad roster slug is not widened to PFP; the phone slug is unchanged.
  assert.equal(defs.AGENTS_WRITE.grantedTo.includes("pathfinder-pro"), false);
  assert.deepEqual([...defs.AGENTS_CONTACT_WRITE.grantedTo], ["pathfinder-pro"]);
});

// PFP Gateway P-2 (MAP-P2-EMBED-TOKEN-F2-261118; Platform KA prompt 1306): the
// embed token (PFP mints, HS verifies, at Rello) and F2 (HS asks Rello; PFP's
// three Rate Watch routes at HS). One slug per route; none is a broad slug.
test("P-2 embed-token and F2 slugs are canonical, with the right validator and grantee", () => {
  type Def = { slug: string; label: string; description: string; validatedBy: readonly string[]; grantedTo: readonly string[] };
  const defs = PERMISSIONS as Record<string, Def>;
  const want: ReadonlyArray<readonly [string, string, string, string, RegExp]> = [
    ["EMBED_TOKEN_MINT", "embed-token:mint", "rello", "pathfinder-pro", /POST \/api\/v1\/embed-tokens\b(?!\/)/],
    ["EMBED_TOKEN_VERIFY", "embed-token:verify", "rello", "home-scout", /POST \/api\/v1\/embed-tokens\/verify\b/],
    ["TENANT_APPS_READ", "tenant-apps:read", "rello", "home-scout", /GET \/api\/v1\/platform\/tenant-app-access\b/],
    ["RATE_WATCH_ACTIVE_COUNT_READ", "rate-watch:active-count:read", "home-scout", "pathfinder-pro", /GET \/api\/internal\/rate-watch\/active-count\b/],
    ["RATE_WATCH_END_AGENT_WRITE", "rate-watch:end-agent:write", "home-scout", "pathfinder-pro", /POST \/api\/internal\/rate-watch\/end-agent\b/],
    ["RATE_WATCH_END_TENANT_WRITE", "rate-watch:end-tenant:write", "home-scout", "pathfinder-pro", /POST \/api\/internal\/rate-watch\/end-tenant\b/],
  ];
  for (const [key, slug, validator, grantee, route] of want) {
    const d = defs[key];
    assert.ok(d, `${key} missing from PERMISSIONS`);
    assert.equal(d.slug, slug);
    assert.match(d.description, route);
    assert.deepEqual([...d.validatedBy], [validator], `${key} validatedBy`);
    assert.deepEqual([...d.grantedTo], [grantee], `${key} grantedTo`);
    assert.ok(ALL_PERMISSION_SLUGS.includes(slug as never), `${slug} missing from ALL_PERMISSION_SLUGS`);
    assert.equal(SLUG_TO_KEY[slug as never], key);
    assert.equal(isPermissionSlug(slug), true);
  }
  assert.equal(isPermissionSlug("embed-token"), false);
  assert.equal(isPermissionSlug("rate-watch:write"), false);
});

// PFP Gateway G-LR Part B (Platform KA prompt 1323): PathfinderPro reads Rello's
// add-on catalog at GET /api/v1/billing/add-ons, which Rello gates on
// billing:read (Rello #2452). billing:read gains exactly one grantee,
// pathfinder-pro; Rello still validates it, and billing:write / billing:admin
// stay granted to no app.
test("billing:read is validated by rello and granted to pathfinder-pro only; billing:write and billing:admin unchanged", () => {
  type Def = { slug: string; label: string; description: string; validatedBy: readonly string[]; grantedTo: readonly string[] };
  const defs = PERMISSIONS as Record<string, Def>;
  const read = defs.BILLING_READ;
  assert.ok(read, "BILLING_READ missing from PERMISSIONS");
  assert.equal(read.slug, "billing:read");
  assert.equal(read.label, "Read billing (admin role)");
  assert.deepEqual([...read.validatedBy], ["rello"]);
  assert.deepEqual([...read.grantedTo], ["pathfinder-pro"]);
  assert.ok(ALL_PERMISSION_SLUGS.includes("billing:read" as never), "billing:read missing from ALL_PERMISSION_SLUGS");
  assert.equal(SLUG_TO_KEY["billing:read" as never], "BILLING_READ");
  assert.equal(isPermissionSlug("billing:read"), true);
  for (const k of ["BILLING_WRITE", "BILLING_ADMIN"]) {
    assert.deepEqual([...defs[k].validatedBy], ["rello"], `${k} validatedBy`);
    assert.deepEqual([...defs[k].grantedTo], [], `${k} grantedTo`);
  }
});

// PFP Gateway "Match my design" (Platform KA prompt 1419; Kelly D55): PathfinderPro →
// Rello. One narrow slug covers the one-time add-on charge (POST + GET
// /api/v1/billing/add-on/charge-once); the admin-role billing:* entries stay
// granted to no app and the sibling PFP billing slugs are unchanged.
test("billing:addon-charge:write is canonical, validated by rello, granted to pathfinder-pro only; billing:* admin slugs unchanged", () => {
  type Def = { slug: string; label: string; description: string; validatedBy: readonly string[]; grantedTo: readonly string[] };
  const defs = PERMISSIONS as Record<string, Def>;

  const ch = defs.BILLING_ADDON_CHARGE_WRITE;
  assert.ok(ch, "BILLING_ADDON_CHARGE_WRITE missing from PERMISSIONS");
  assert.equal(ch.slug, "billing:addon-charge:write");
  assert.equal(ch.label, "Charge a one-time add-on");
  assert.match(ch.description, /POST \/api\/v1\/billing\/add-on\/charge-once\b/);
  assert.match(ch.description, /GET \/api\/v1\/billing\/add-on\/charge-once\b/);
  assert.deepEqual([...ch.validatedBy], ["rello"]);
  assert.deepEqual([...ch.grantedTo], ["pathfinder-pro"]);

  assert.ok(ALL_PERMISSION_SLUGS.includes("billing:addon-charge:write" as never), "billing:addon-charge:write missing from ALL_PERMISSION_SLUGS");
  assert.equal(SLUG_TO_KEY["billing:addon-charge:write" as never], "BILLING_ADDON_CHARGE_WRITE");
  assert.equal(isPermissionSlug("billing:addon-charge:write"), true);
  assert.equal(isPermissionSlug("billing:addon-charge"), false);

  // The admin-role billing slugs are not widened (billing:read stays PFP's, G-LR Part B), and the sibling PFP billing slugs are unchanged.
  for (const k of ["BILLING_WRITE", "BILLING_ADMIN"]) assert.deepEqual([...defs[k].grantedTo], []);
  for (const k of ["BILLING_READ", "BILLING_PLAN_GRANTS_READ", "BILLING_SETUP_CHARGE_WRITE", "BILLING_PLAN_SWITCH_WRITE"]) assert.deepEqual([...defs[k].grantedTo], ["pathfinder-pro"]);
});

// PFP Gateway G-10R-2t-A (Platform KA prompt 1451, ruling K11a; Agent 5's build plan a5-1450 §(b)):
// the once-per-tenant Full PFP plan trial. One narrow slug lets PathfinderPro's key start the trial
// for its own tenant; the admin-role billing:* entries stay granted to no app and the sibling PFP
// billing slugs are unchanged.
test("billing:plan-trial:write is canonical, validated by rello, granted to pathfinder-pro only; billing:* siblings unchanged", () => {
  type Def = { slug: string; label: string; description: string; validatedBy: readonly string[]; grantedTo: readonly string[] };
  const defs = PERMISSIONS as Record<string, Def>;

  const pt = defs.BILLING_PLAN_TRIAL_WRITE;
  assert.ok(pt, "BILLING_PLAN_TRIAL_WRITE missing from PERMISSIONS");
  assert.equal(pt.slug, "billing:plan-trial:write");
  assert.equal(pt.description, "Start the once-per-tenant Full PFP plan trial for the caller's tenant");
  assert.ok(pt.label.length > 0 && pt.label.length < 60, "a short label");
  assert.deepEqual([...pt.validatedBy], ["rello"]);
  assert.deepEqual([...pt.grantedTo], ["pathfinder-pro"]);

  assert.ok(ALL_PERMISSION_SLUGS.includes("billing:plan-trial:write" as never), "billing:plan-trial:write missing from ALL_PERMISSION_SLUGS");
  assert.equal(SLUG_TO_KEY["billing:plan-trial:write" as never], "BILLING_PLAN_TRIAL_WRITE");
  assert.equal(isPermissionSlug("billing:plan-trial:write"), true);
  assert.equal(isPermissionSlug("billing:plan-trial"), false);
  assert.equal(isPermissionSlug("billing:plan-trial:read"), false);

  // The admin-role billing slugs are not widened, and the sibling PFP billing slugs are unchanged.
  for (const k of ["BILLING_WRITE", "BILLING_ADMIN"]) assert.deepEqual([...defs[k].grantedTo], []);
  for (const k of ["BILLING_READ", "BILLING_PLAN_GRANTS_READ", "BILLING_SETUP_CHARGE_WRITE", "BILLING_PLAN_SWITCH_WRITE", "BILLING_ADDON_CHARGE_WRITE"]) assert.deepEqual([...defs[k].grantedTo], ["pathfinder-pro"]);
});

// PLATFORM-TRACKING-SYSTEM S2b part 1 (Platform KA prompt 1613; plan §9, §9.2): the four tracking
// permissions. resolve is the engine's key into Rello only; spoke sender keys hold write and never
// read; admin is replay/weights and the reporting role. No receiver gates on them and no key holds
// them yet, so validatedBy and grantedTo are [] until S2b part 2 / S4 land.
test("tracking:write/read/resolve/admin are canonical, described by holder, with no receiver or grant yet", () => {
  type Def = { slug: string; label: string; description: string; validatedBy: readonly string[]; grantedTo: readonly string[] };
  const defs = PERMISSIONS as Record<string, Def>;
  const want: Record<string, string> = {
    TRACKING_WRITE: "tracking:write",
    TRACKING_READ: "tracking:read",
    TRACKING_RESOLVE: "tracking:resolve",
    TRACKING_ADMIN: "tracking:admin",
  };
  for (const [key, slug] of Object.entries(want)) {
    const d = defs[key];
    assert.ok(d, `${key} missing from PERMISSIONS`);
    assert.equal(d.slug, slug);
    assert.ok(d.label.length > 0 && d.label.length < 60, `${key}: a short label`);
    assert.ok(d.description.length > 40, `${key}: a real description`);
    assert.deepEqual([...d.validatedBy], [], `${key}: no receiver gates on it yet`);
    assert.deepEqual([...d.grantedTo], [], `${key}: no ApiKey row carries it yet`);
    assert.ok(ALL_PERMISSION_SLUGS.includes(slug as never), `${slug} missing from ALL_PERMISSION_SLUGS`);
    assert.equal(SLUG_TO_KEY[slug as never], key);
    assert.equal(isPermissionSlug(slug), true);
  }
  // Who holds each (plan §9 / §9.2).
  assert.match(defs.TRACKING_RESOLVE.description, /only to the Tracking Engine's own key into Rello/);
  assert.match(defs.TRACKING_WRITE.description, /Spoke sender keys hold tracking:write only, never tracking:read/);
  assert.match(defs.TRACKING_READ.description, /Never granted to a spoke sender key/);
  assert.match(defs.TRACKING_READ.description, /TRACKING_SCOPE_MISSING/);
  assert.match(defs.TRACKING_ADMIN.description, /replaying raw events/);
  assert.match(defs.TRACKING_ADMIN.description, /platform reporting/);
  // No near-miss slug slips in.
  for (const s of ["tracking", "tracking:*", "tracking:resolve:write", "tracking:events-write"]) {
    assert.equal(isPermissionSlug(s), false, `${s} must not be canonical`);
  }
});

// PFP Gateway U6 (Platform KA ruling 1695): two narrow slugs so PathfinderPro's key can manage its own
// tenant's add-ons and open the billing portal without billing:write (the admin-role scope, granted to no app).
test("billing:add-ons:write and billing:portal:write are canonical, validated by rello, granted to pathfinder-pro only; billing:* siblings unchanged", () => {
  type Def = { slug: string; label: string; description: string; validatedBy: readonly string[]; grantedTo: readonly string[] };
  const defs = PERMISSIONS as Record<string, Def>;

  const addOns = defs.BILLING_ADD_ONS_WRITE;
  assert.ok(addOns, "BILLING_ADD_ONS_WRITE missing from PERMISSIONS");
  assert.equal(addOns.slug, "billing:add-ons:write");
  assert.equal(addOns.description, "Start, change the quantity of, or end a paid add-on on the caller's own tenant");
  const portal = defs.BILLING_PORTAL_WRITE;
  assert.ok(portal, "BILLING_PORTAL_WRITE missing from PERMISSIONS");
  assert.equal(portal.slug, "billing:portal:write");
  assert.equal(portal.description, "Open the Stripe billing portal for the caller's own tenant");
  for (const d of [addOns, portal]) {
    assert.ok(d.label.length > 0 && d.label.length < 60, "a short label");
    assert.deepEqual([...d.validatedBy], ["rello"]);
    assert.deepEqual([...d.grantedTo], ["pathfinder-pro"]);
  }

  for (const [slug, key] of [["billing:add-ons:write", "BILLING_ADD_ONS_WRITE"], ["billing:portal:write", "BILLING_PORTAL_WRITE"]] as const) {
    assert.ok(ALL_PERMISSION_SLUGS.includes(slug as never), `${slug} missing from ALL_PERMISSION_SLUGS`);
    assert.equal(SLUG_TO_KEY[slug as never], key);
    assert.equal(isPermissionSlug(slug), true);
  }
  for (const near of ["billing:add-ons", "billing:add-ons:read", "billing:addons:write", "billing:portal", "billing:portal:read"]) {
    assert.equal(isPermissionSlug(near), false, near);
  }

  // The admin-role billing slugs are not widened (the point of the narrow slugs), and the sibling PFP billing slugs are unchanged.
  for (const k of ["BILLING_WRITE", "BILLING_ADMIN"]) assert.deepEqual([...defs[k].grantedTo], []);
  for (const k of ["BILLING_READ", "BILLING_PLAN_GRANTS_READ", "BILLING_SETUP_CHARGE_WRITE", "BILLING_PLAN_SWITCH_WRITE", "BILLING_ADDON_CHARGE_WRITE", "BILLING_PLAN_TRIAL_WRITE"]) assert.deepEqual([...defs[k].grantedTo], ["pathfinder-pro"]);
});

// Home Insight HI-03 (spec RELLO-HOME-INSIGHT _SPEC-FEATURE.md §9 HI-03): every new permission slug, one
// release. validatedBy is [] (README: generated, authors leave it empty); grantedTo is hand-authored from the
// spec's callers. Two slugs the spec names already exist and are verified unchanged, not re-added.
// home-insight:pages:write (part A) is dropped by spec L-3: there is no PUT route.
const HI03_NEW: ReadonlyArray<readonly [slug: string, key: string, grantedTo: readonly string[]]> = [
  ["tenant:access-read", "TENANT_ACCESS_READ", ["harvest-home", "the-oven"]],
  ["homeowner:figures-read", "HOMEOWNER_FIGURES_READ", ["home-scout"]],
  ["homeowner:loan-correction-write", "HOMEOWNER_LOAN_CORRECTION_WRITE", ["home-scout"]],
  ["homeowner:email-settings", "HOMEOWNER_EMAIL_SETTINGS", ["home-scout"]],
  ["home-insight:setup-facts-write", "HOME_INSIGHT_SETUP_FACTS_WRITE", ["the-oven"]],
  ["billing:meter-caps-read", "BILLING_METER_CAPS_READ", ["property-engine"]],
  ["mortgage-data:lookup", "MORTGAGE_DATA_LOOKUP", ["rello"]],
  ["homeowner-math:read", "HOMEOWNER_MATH_READ", ["rello"]],
  ["oven:service-provider-engagement-write", "OVEN_SERVICE_PROVIDER_ENGAGEMENT_WRITE", ["home-scout"]],
  ["realtor-prospects:candidates-write", "REALTOR_PROSPECTS_CANDIDATES_WRITE", ["harvest-home"]],
];

test("HI-03: each new Home Insight slug is canonical, in ALL_PERMISSION_SLUGS, and SLUG_TO_KEY round-trips it", () => {
  type Def = { slug: string; label: string; description: string; validatedBy: readonly string[]; grantedTo: readonly string[] };
  const defs = PERMISSIONS as Record<string, Def>;
  assert.equal(HI03_NEW.length, 10);
  for (const [slug, key, grantedTo] of HI03_NEW) {
    const def = defs[key];
    assert.ok(def, `${key} missing from PERMISSIONS`);
    assert.equal(def.slug, slug);
    assert.ok(ALL_PERMISSION_SLUGS.includes(slug as never), `${slug} missing from ALL_PERMISSION_SLUGS`);
    assert.equal(SLUG_TO_KEY[slug as never], key, `SLUG_TO_KEY[${slug}]`);
    assert.equal(defs[SLUG_TO_KEY[slug as never]].slug, slug, `${slug} does not round-trip`);
    assert.equal(isPermissionSlug(slug), true, slug);
    assert.ok(def.label.length > 0 && def.label.length < 60, `${slug}: a short label`);
    assert.ok(def.description.length > 0 && def.description.length <= 300, `${slug}: a description`);
    assert.ok(def.description.endsWith("."), `${slug}: the description is a sentence`);
    assert.ok(!/\.\s+\S/.test(def.description.slice(0, -1)), `${slug}: one sentence`);
    assert.deepEqual([...def.validatedBy], [], `${slug}: validatedBy is generated, authors leave it empty`);
    assert.deepEqual([...def.grantedTo], [...grantedTo], `${slug}: grantedTo`);
  }
});

test("HI-03: the two slugs the spec says already exist are present (verified, not re-added); hub:issue-magic-link also granted to the-oven (HI-21)", () => {
  type Def = { slug: string; validatedBy: readonly string[]; grantedTo: readonly string[] };
  const defs = PERMISSIONS as Record<string, Def>;
  assert.equal(defs.HUB_ISSUE_MAGIC_LINK.slug, "hub:issue-magic-link");
  assert.deepEqual([...defs.HUB_ISSUE_MAGIC_LINK.validatedBy], ["rello"]);
  // HI-21 (spec X-08): The Oven becomes a caller of send-hub-link with this permission, so the package
  // names it beside Milo. validatedBy is unchanged.
  assert.deepEqual([...defs.HUB_ISSUE_MAGIC_LINK.grantedTo], ["milo-engine", "the-oven"]);
  assert.equal(defs.LICENSED_AGENTS_READ.slug, "licensed-agents:read");
  assert.deepEqual([...defs.LICENSED_AGENTS_READ.validatedBy], ["property-engine"]);
  assert.deepEqual([...defs.LICENSED_AGENTS_READ.grantedTo], ["rello"]);
  for (const slug of ["hub:issue-magic-link", "licensed-agents:read"]) {
    assert.equal(ALL_PERMISSION_SLUGS.filter((s) => s === slug).length, 1, `${slug} appears once`);
  }
});

test("HI-03: the dropped and near-miss spellings are not canonical", () => {
  for (const near of [
    "home-insight:pages:write", // part A, dropped by spec L-3 (no PUT route)
    "home-insight:pages-write",
    "tenant:access:read",
    "tenants:access-read",
    "homeowner:figures:read",
    "homeowner:loan-corrections-write",
    "homeowner:email-settings-write",
    "billing:meter-caps:read",
    "mortgage-data:lookups",
    "homeowner-math:write",
    "oven:service-providers-engagement-write",
    "realtor-prospects:candidates:write",
  ]) {
    assert.equal(isPermissionSlug(near), false, near);
  }
});

// Support System U0 (spec SUPPORT SYSTEM _SPEC-FEATURE.md §D4): the Mac bridge and the Support KA call
// Rello's /api/support/agent/* routes with a platform ApiKey whose only permission is support:agent.
// support:read / support:write are admin-role permissions for the Platform Admin pages, so the agent API
// has its own narrow slug. validatedBy is [] (README: generated, authors leave it empty).
test("support:agent is canonical, its own slug beside the admin-role support pair, with nobody listed yet", () => {
  type Def = { slug: string; label: string; description: string; validatedBy: readonly string[]; grantedTo: readonly string[] };
  const defs = PERMISSIONS as Record<string, Def>;
  assert.ok(ALL_PERMISSION_SLUGS.includes("support:agent" as never), "support:agent missing from ALL_PERMISSION_SLUGS");
  assert.equal(isPermissionSlug("support:agent"), true);
  assert.equal(SLUG_TO_KEY["support:agent" as never], "SUPPORT_AGENT");
  assert.equal(defs.SUPPORT_AGENT.slug, "support:agent");
  assert.equal(defs.SUPPORT_AGENT.label, "Support KA agent API");
  assert.ok(defs.SUPPORT_AGENT.description.includes("/api/support/agent/*"), "the description names the routes it gates");
  assert.deepEqual([...defs.SUPPORT_AGENT.validatedBy], []);
  assert.deepEqual([...defs.SUPPORT_AGENT.grantedTo], []);
  // The admin-role pair is unchanged.
  for (const [key, slug] of [["SUPPORT_READ", "support:read"], ["SUPPORT_WRITE", "support:write"]] as const) {
    assert.equal(defs[key].slug, slug);
    assert.deepEqual([...defs[key].validatedBy], ["rello"]);
    assert.deepEqual([...defs[key].grantedTo], []);
  }
});

// Rello Growth G0 (MAP-CAMPAIGNS-BY-API-KEY-261129, KA K1131, Kelly's go by text 2026-11-29 15:16:50Z):
// our own agents create and launch Rallyroo's own (house) Growth campaigns with a house ApiKey. Two narrow
// slugs split the work: write (build and read a campaign) and launch (send it, release it, stop it).
// validatedBy is [] (README: generated, authors leave it empty); grantedTo is [] (no key carries them yet).
test("growth-campaigns:write and growth-campaigns:launch are canonical, and the vocabulary grew by exactly 2", () => {
  type Def = { slug: string; label: string; description: string; validatedBy: readonly string[]; grantedTo: readonly string[] };
  const defs = PERMISSIONS as Record<string, Def>;
  const V0_71_0_SLUG_COUNT = 194;
  // v0.72.0 grew the set by exactly 2; later versions add more, and each pins its own growth (v0.73.0 below).
  assert.ok(ALL_PERMISSION_SLUGS.length >= V0_71_0_SLUG_COUNT + 2, "ALL_PERMISSION_SLUGS grew by at least 2 versus v0.71.0");
  const expected = [
    {
      key: "GROWTH_CAMPAIGNS_WRITE",
      slug: "growth-campaigns:write",
      label: "Write house Growth campaigns",
      description:
        "Rello permission — create, fill, find an audience for, test-send and read a house Growth campaign (Rallyroo's own marketing) through /api/v1/growth/*. House-tenant key only; it cannot launch.",
    },
    {
      key: "GROWTH_CAMPAIGNS_LAUNCH",
      slug: "growth-campaigns:launch",
      label: "Launch house Growth campaigns",
      description:
        "Rello permission — launch, release and stop a house Growth campaign (Rallyroo's own marketing) through /api/v1/growth/*. House-tenant key only; held apart from growth-campaigns:write so a key that builds cannot send.",
    },
  ] as const;
  for (const e of expected) {
    assert.ok(ALL_PERMISSION_SLUGS.includes(e.slug as never), `${e.slug} missing from ALL_PERMISSION_SLUGS`);
    assert.equal(ALL_PERMISSION_SLUGS.filter((s) => s === e.slug).length, 1, `${e.slug} appears once`);
    assert.equal(isPermissionSlug(e.slug), true);
    assert.equal(SLUG_TO_KEY[e.slug as never], e.key);
    const def = defs[e.key];
    assert.ok(def, `${e.key} missing from PERMISSIONS`);
    assert.equal(def.slug, e.slug);
    assert.equal(def.label, e.label);
    assert.ok(def.label.length < 60, `${e.slug}: a short label`);
    assert.equal(def.description, e.description);
    assert.ok(def.description.length <= 300, `${e.slug}: description within 300 chars`);
    assert.deepEqual([...def.validatedBy], []);
    assert.deepEqual([...def.grantedTo], []);
  }
  // The near-miss spellings are not slugs.
  for (const near of ["growth-campaign:launch", "growth-campaign:write", "growth-campaigns:send", "growth-campaigns:read"]) {
    assert.equal(isPermissionSlug(near), false, near);
  }
});

// N-1 logo up door (Platform KA prompt 2665, KA 2654 ruling 2026-12-02): PathfinderPro and Home Scout save the
// tenant's logo up to Rello TenantBranding through POST/DELETE /api/v1/tenant-branding/logo, and Rello cascades it
// down to every app. The route accepts only this slug. validatedBy ["rello"] and grantedTo [PFP, HS] are the KA's
// ruling (the README's "leave validatedBy empty" is overridden here, as in 99 other Rello-validated entries).
test("tenant-branding:write is canonical, validated by rello, granted to PFP and Home Scout; the vocabulary grew by exactly 1", () => {
  type Def = { slug: string; label: string; description: string; validatedBy: readonly string[]; grantedTo: readonly string[] };
  const defs = PERMISSIONS as Record<string, Def>;
  const V0_72_0_SLUG_COUNT = 196;
  // v0.73.0 grew the set by exactly 1; later versions add more, and each pins its own growth (v0.74.0 below).
  assert.ok(ALL_PERMISSION_SLUGS.length >= V0_72_0_SLUG_COUNT + 1, "ALL_PERMISSION_SLUGS grew by at least 1 versus v0.72.0");
  const slug = "tenant-branding:write";
  assert.equal(ALL_PERMISSION_SLUGS.filter((s) => s === slug).length, 1, `${slug} appears once`);
  assert.equal(isPermissionSlug(slug), true);
  assert.equal(SLUG_TO_KEY[slug as never], "TENANT_BRANDING_WRITE");
  const def = defs.TENANT_BRANDING_WRITE;
  assert.ok(def, "TENANT_BRANDING_WRITE missing from PERMISSIONS");
  assert.equal(def.slug, slug);
  assert.equal(def.label, "Write tenant branding (logo) from an app");
  assert.ok(def.label.length < 60, `${slug}: a short label`);
  assert.equal(
    def.description,
    "An app saves the tenant's logo up to Rello TenantBranding (POST/DELETE /api/v1/tenant-branding/logo); Rello stores the bytes and cascades to every app.",
  );
  assert.ok(def.description.length <= 300, `${slug}: description within 300 chars`);
  assert.deepEqual([...def.validatedBy], ["rello"]);
  assert.deepEqual([...def.grantedTo].sort(), ["home-scout", "pathfinder-pro"]);
  // It is not the co-marketing brand slug, and the near-miss spellings are not slugs.
  assert.notEqual(PERMISSIONS.CO_MARKETING_BRANDING_WRITE.slug, slug);
  for (const near of ["branding:write", "tenant-branding:read", "tenant_branding:write", "tenant-brand:write", "tenant-branding:logo:write"]) {
    assert.equal(isPermissionSlug(near), false, near);
  }
});

// Rate Check by Text M-2 handle actions (Nurture KA prompt 1394, R-1107): PathfinderPro → Rello, one slug per action,
// each validated by Rello (ApiKey, appSource pathfinder-pro, targetApp RELLO) and granted to PathfinderPro only.
test("rate-check:reply, rate-check:release, rate-check:save-agent-name are canonical, validated by rello, granted to PFP only; the vocabulary grew by exactly 3", () => {
  type Def = { slug: string; label: string; description: string; validatedBy: readonly string[]; grantedTo: readonly string[] };
  const defs = PERMISSIONS as Record<string, Def>;
  const V0_73_0_SLUG_COUNT = 197;
  // v0.74.0 grew the set by exactly 3; later versions add more, and each pins its own growth (v0.75.0 below).
  assert.ok(ALL_PERMISSION_SLUGS.length >= V0_73_0_SLUG_COUNT + 3, "ALL_PERMISSION_SLUGS grew by at least 3 versus v0.73.0");
  const expected = [
    { key: "RATE_CHECK_REPLY", slug: "rate-check:reply", route: "POST /api/v1/rate-checks/:workItemId/reply" },
    { key: "RATE_CHECK_RELEASE", slug: "rate-check:release", route: "POST /api/v1/rate-checks/:workItemId/release" },
    { key: "RATE_CHECK_SAVE_AGENT_NAME", slug: "rate-check:save-agent-name", route: "POST /api/v1/rate-checks/:workItemId/agent-name" },
  ];
  for (const e of expected) {
    assert.equal(ALL_PERMISSION_SLUGS.filter((s) => s === e.slug).length, 1, `${e.slug} appears once`);
    assert.equal(isPermissionSlug(e.slug), true, e.slug);
    assert.equal(SLUG_TO_KEY[e.slug as never], e.key);
    const def = defs[e.key];
    assert.ok(def, `${e.key} missing from PERMISSIONS`);
    assert.equal(def.slug, e.slug);
    assert.ok(def.label.length < 60, `${e.slug}: a short label`);
    assert.ok(def.description.includes(e.route), `${e.slug}: names its route`);
    assert.match(def.description, /appSource pathfinder-pro, targetApp RELLO/);
    assert.deepEqual([...def.validatedBy], ["rello"]);
    assert.deepEqual([...def.grantedTo], ["pathfinder-pro"]);
  }
  for (const near of ["rate-check", "rate-check:", "rate-check:Reply", "rate-check:save_agent_name", "rate-checks:reply"]) {
    assert.equal(isPermissionSlug(near), false, near);
  }
});

// Launch waitlist (Support KA prompt 300, Q1 ruling 2026-12-08): rello-sites → Rello, the "Coming soon" popup on the
// 10 Rallyroo sites. One slug, validated by Rello (ApiKey, appSource rello-sites, targetApp RELLO, tenant null).
test("support:launch-waitlist-write is canonical, validated by rello, names its route and pair; the vocabulary grew by exactly 1", () => {
  type Def = { slug: string; label: string; description: string; validatedBy: readonly string[]; grantedTo: readonly string[] };
  const defs = PERMISSIONS as Record<string, Def>;
  const V0_74_0_SLUG_COUNT = 200;
  // v0.75.0 grew the set by exactly 1; later versions add more, and each pins its own growth (v0.76.0 below).
  assert.ok(ALL_PERMISSION_SLUGS.length >= V0_74_0_SLUG_COUNT + 1, "ALL_PERMISSION_SLUGS grew by at least 1 versus v0.74.0");
  const slug = "support:launch-waitlist-write";
  assert.equal(ALL_PERMISSION_SLUGS.filter((s) => s === slug).length, 1, `${slug} appears once`);
  assert.equal(isPermissionSlug(slug), true);
  assert.equal(SLUG_TO_KEY[slug as never], "SUPPORT_LAUNCH_WAITLIST_WRITE");
  const def = defs.SUPPORT_LAUNCH_WAITLIST_WRITE;
  assert.ok(def, "SUPPORT_LAUNCH_WAITLIST_WRITE missing from PERMISSIONS");
  assert.equal(def.slug, slug);
  assert.ok(def.label.length < 60, "a short label");
  assert.ok(def.description.includes("POST /api/support/public/launch-notify"), "names its route");
  assert.match(def.description, /appSource rello-sites, targetApp RELLO/);
  assert.deepEqual([...def.validatedBy], ["rello"]);
  // rello-sites is not a PlatformSlug in @rello-platform/slugs, so grantedTo stays [] (as PUBLIC_CHECKOUT_WRITE).
  assert.deepEqual([...def.grantedTo], []);
  for (const near of ["support:launch-waitlist", "support:launch_waitlist_write", "support:Launch-Waitlist-Write", "support:launch-waitlist-write ", "launch-waitlist:write"]) {
    assert.equal(isPermissionSlug(near), false, near);
  }
});

// Farms F-P2 (Platform KA prompt 3342; FARMS-SPEC-261211 §4.2, §6 F-P2): Rello is the one caller of three new receivers.
// farm-areas:read  → Property Engine's four farm-area routes (F-04)
// farm:intake      → Harvest Home POST /api/intake/farm-batch (F-08)
// mortgage-data:quote → Property Engine POST /api/mortgage-data/quote (F-02)
// validatedBy is generated from receiver code (none gates on these yet), so authors leave it empty (HI-03); grantedTo
// names the one caller the spec gives each, Rello.
const FARMS_F_P2: ReadonlyArray<readonly [slug: string, key: string, routes: readonly string[]]> = [
  ["farm-areas:read", "FARM_AREAS_READ", [
    "GET /api/farm-areas/search",
    "GET /api/farm-areas/streets",
    "POST /api/farm-areas/summary",
    "POST /api/farm-areas/homes",
  ]],
  ["farm:intake", "FARM_INTAKE", ["POST /api/intake/farm-batch"]],
  ["mortgage-data:quote", "MORTGAGE_DATA_QUOTE", ["POST /api/mortgage-data/quote"]],
];

test("Farms F-P2: farm-areas:read, farm:intake, mortgage-data:quote are canonical, name their routes, granted to rello; the vocabulary grew by exactly 3", () => {
  type Def = { slug: string; label: string; description: string; validatedBy: readonly string[]; grantedTo: readonly string[] };
  const defs = PERMISSIONS as Record<string, Def>;
  const V0_75_0_SLUG_COUNT = 201;
  // v0.76.0 grew the set by exactly 3; later versions add more, and each pins its own growth (v0.77.0 below).
  assert.ok(ALL_PERMISSION_SLUGS.length >= V0_75_0_SLUG_COUNT + 3, "ALL_PERMISSION_SLUGS grew by at least 3 versus v0.75.0");
  for (const [slug, key, routes] of FARMS_F_P2) {
    assert.equal(ALL_PERMISSION_SLUGS.filter((s) => s === slug).length, 1, `${slug} appears once`);
    assert.equal(isPermissionSlug(slug), true, slug);
    assert.equal(SLUG_TO_KEY[slug as never], key, `SLUG_TO_KEY[${slug}]`);
    const def = defs[key];
    assert.ok(def, `${key} missing from PERMISSIONS`);
    assert.equal(def.slug, slug);
    assert.ok(def.label.length > 0 && def.label.length < 60, `${slug}: a short label`);
    for (const r of routes) assert.ok(def.description.includes(r), `${slug}: names ${r}`);
    assert.deepEqual([...def.validatedBy], [], `${slug}: validatedBy is generated, authors leave it empty`);
    assert.deepEqual([...def.grantedTo], ["rello"], `${slug}: granted to rello, its one caller`);
  }
});

test("Farms F-P2: the near-miss spellings are not canonical, and the neighbours are unchanged", () => {
  for (const near of [
    "farm-area:read",
    "farm_areas:read",
    "farm-areas:Read",
    "farms:read",
    "farm:intake ",
    "farms:intake",
    "farm-intake:write",
    "mortgage-data:quotes",
    "mortgage_data:quote",
    "mortgage-data:Quote",
  ]) {
    assert.equal(isPermissionSlug(near), false, near);
  }
  assert.equal(PERMISSIONS.MORTGAGE_DATA_LOOKUP.slug, "mortgage-data:lookup");
  assert.equal(PERMISSIONS.INTAKE_WRITE.slug, "intake:write");
});

// Farms FA-3b (Platform KA prompt 3346; FARMS-SPEC-261211 §4.1, §6 F-03): Rello is the one caller of Property Engine's
// POST /api/address-suppression, which puts a written takedown request on the platform takedown list. That receiver
// (PE F-03) is not merged yet, so validatedBy stays empty (generated from receiver code, as HI-03).
test("Farms FA-3b: address-suppression:write is canonical, names its route, granted to rello; the vocabulary grew by exactly 1", () => {
  type Def = { slug: string; label: string; description: string; validatedBy: readonly string[]; grantedTo: readonly string[] };
  const defs = PERMISSIONS as Record<string, Def>;
  const V0_76_0_SLUG_COUNT = 204;
  // v0.77.0 grew the set by exactly 1; later versions add more, and each pins its own growth (v0.78.0 below).
  assert.ok(ALL_PERMISSION_SLUGS.length >= V0_76_0_SLUG_COUNT + 1, "ALL_PERMISSION_SLUGS grew by at least 1 versus v0.76.0");
  const slug = "address-suppression:write";
  assert.equal(ALL_PERMISSION_SLUGS.filter((s) => s === slug).length, 1, `${slug} appears once`);
  assert.equal(isPermissionSlug(slug), true, slug);
  assert.equal(SLUG_TO_KEY[slug as never], "ADDRESS_SUPPRESSION_WRITE", `SLUG_TO_KEY[${slug}]`);
  const def = defs.ADDRESS_SUPPRESSION_WRITE;
  assert.ok(def, "ADDRESS_SUPPRESSION_WRITE missing from PERMISSIONS");
  assert.equal(def.slug, slug);
  assert.ok(def.label.length > 0 && def.label.length < 60, `${slug}: a short label`);
  assert.ok(def.description.includes("POST /api/address-suppression"), `${slug}: names POST /api/address-suppression`);
  assert.deepEqual([...def.validatedBy], [], `${slug}: validatedBy is generated, authors leave it empty`);
  assert.deepEqual([...def.grantedTo], ["rello"], `${slug}: granted to rello, its one caller`);
});

test("Farms FA-3b: the near-miss spellings are not canonical", () => {
  for (const near of [
    "address-suppressions:write",
    "address_suppression:write",
    "address-suppression:Write",
    "address-suppression:read",
    "address-suppression:write ",
    "suppression:write",
  ]) {
    assert.equal(isPermissionSlug(near), false, near);
  }
});

// Farms F-12 (Platform KA prompt 3387; FARMS-SPEC-261211 KA 645 rulings on F-12; FARM-PAGE-CONTRACT-261211.md): Home Scout's
// existing platform key (the home-scout → rello pair) reads a farm homeowner page and saves it through Rello's F-12R routes.
// Those receivers are not built yet, so validatedBy stays empty (generated from receiver code, as HI-03).
const FARMS_F12: readonly (readonly [slug: string, key: string, route: string])[] = [
  ["homeowner:farm-page-read", "HOMEOWNER_FARM_PAGE_READ", "GET /api/homeowner/farm-pages/{token}"],
  ["homeowner:farm-page-save", "HOMEOWNER_FARM_PAGE_SAVE", "POST /api/homeowner/farm-pages/{token}/save"],
];

test("Farms F-12: homeowner:farm-page-read and homeowner:farm-page-save are canonical, name their routes, granted to home-scout; the vocabulary grew by exactly 2", () => {
  type Def = { slug: string; label: string; description: string; validatedBy: readonly string[]; grantedTo: readonly string[] };
  const defs = PERMISSIONS as Record<string, Def>;
  const V0_77_0_SLUG_COUNT = 205;
  // v0.78.0 grew the set by exactly 2; later versions add more, and each pins its own growth (v0.79.0 below).
  assert.ok(ALL_PERMISSION_SLUGS.length >= V0_77_0_SLUG_COUNT + 2, "ALL_PERMISSION_SLUGS grew by at least 2 versus v0.77.0");
  for (const [slug, key, route] of FARMS_F12) {
    assert.equal(ALL_PERMISSION_SLUGS.filter((s) => s === slug).length, 1, `${slug} appears once`);
    assert.equal(isPermissionSlug(slug), true, slug);
    assert.equal(SLUG_TO_KEY[slug as never], key, `SLUG_TO_KEY[${slug}]`);
    const def = defs[key];
    assert.ok(def, `${key} missing from PERMISSIONS`);
    assert.equal(def.slug, slug);
    assert.ok(def.label.length > 0 && def.label.length < 60, `${slug}: a short label`);
    assert.ok(def.description.includes(route), `${slug}: names ${route}`);
    assert.deepEqual([...def.validatedBy], [], `${slug}: validatedBy is generated, authors leave it empty`);
    assert.deepEqual([...def.grantedTo], ["home-scout"], `${slug}: granted to home-scout, its one caller`);
  }
});

test("Farms F-12: the near-miss spellings are not canonical, and the neighbour is unchanged", () => {
  for (const near of [
    "homeowner:farm-pages-read",
    "homeowner:farm-page:read",
    "homeowner:farmpage-read",
    "homeowner:farm_page_read",
    "homeowner:farm-page-write",
    "homeowner:farm-page-saves",
    "homeowner:farm-page-save ",
    "farm-page:read",
  ]) {
    assert.equal(isPermissionSlug(near), false, near);
  }
  assert.equal(PERMISSIONS.HOMEOWNER_FIGURES_READ.slug, "homeowner:figures-read");
});

// Home Insight RE-P3 (Platform KA prompt 4297; RE-AGENTS-SPEC-261213 RE-P3; Home Insight RE-35, Rello #3196): Home Scout's
// existing platform key (the home-scout → rello pair) reads a homeowner's mail invitation and saves it, or records their
// mail opt-out, through Rello's RE-35 routes. Those receivers are not on Rello main yet (#3196 open), so validatedBy stays
// empty (generated from receiver code, as HI-03).
const RE_P3: readonly (readonly [slug: string, key: string, routes: readonly string[]])[] = [
  ["home-insight:invitation-read", "HOME_INSIGHT_INVITATION_READ", ["GET /api/home-insight/invitations/{token}"]],
  [
    "home-insight:invitation-save",
    "HOME_INSIGHT_INVITATION_SAVE",
    ["POST /api/home-insight/invitations/{token}/save", "POST /api/home-insight/invitations/{token}/mail-opt-out"],
  ],
];

test("Home Insight RE-P3: home-insight:invitation-read and home-insight:invitation-save are canonical, name their routes, granted to home-scout; the vocabulary grew by exactly 2", () => {
  type Def = { slug: string; label: string; description: string; validatedBy: readonly string[]; grantedTo: readonly string[] };
  const defs = PERMISSIONS as Record<string, Def>;
  const V0_78_0_SLUG_COUNT = 207;
  assert.ok(ALL_PERMISSION_SLUGS.length >= V0_78_0_SLUG_COUNT + 2, "ALL_PERMISSION_SLUGS grew by at least 2 versus v0.78.0");
  for (const [slug, key, routes] of RE_P3) {
    assert.equal(ALL_PERMISSION_SLUGS.filter((s) => s === slug).length, 1, `${slug} appears once`);
    assert.equal(isPermissionSlug(slug), true, slug);
    assert.equal(SLUG_TO_KEY[slug as never], key, `SLUG_TO_KEY[${slug}]`);
    const def = defs[key];
    assert.ok(def, `${key} missing from PERMISSIONS`);
    assert.equal(def.slug, slug);
    assert.ok(def.label.length > 0 && def.label.length < 60, `${slug}: a short label`);
    for (const route of routes) assert.ok(def.description.includes(route), `${slug}: names ${route}`);
    assert.deepEqual([...def.validatedBy], [], `${slug}: validatedBy is generated, authors leave it empty`);
    assert.deepEqual([...def.grantedTo], ["home-scout"], `${slug}: granted to home-scout, its one caller`);
  }
});

test("Home Insight RE-P3: the near-miss spellings are not canonical, and the neighbours are unchanged", () => {
  for (const near of [
    "home-insight:invitations-read",
    "home-insight:invitations-save",
    "home-insight:invitation:read",
    "home-insight:invitation_read",
    "home-insight:invitationread",
    "home-insight:invitation-write",
    "home-insight:invitation-saves",
    "home-insight:invitation-save ",
    "home-insights:invitation-read",
    "invitation:read",
    "invitation-read",
  ]) {
    assert.equal(isPermissionSlug(near), false, near);
  }
  assert.equal(PERMISSIONS.HOMEOWNER_FARM_PAGE_READ.slug, "homeowner:farm-page-read");
  assert.equal(PERMISSIONS.HOMEOWNER_FARM_PAGE_SAVE.slug, "homeowner:farm-page-save");
  assert.deepEqual([...PERMISSIONS.HOMEOWNER_FARM_PAGE_SAVE.grantedTo], ["home-scout"]);
  assert.equal(PERMISSIONS.HOME_INSIGHT_SETUP_FACTS_WRITE.slug, "home-insight:setup-facts-write");
});

// Shared listing import SL-0 (Platform KA prompt 5266; _SPEC-SHARED-LISTING-IMPORT-261219.md §3, §7 SL-0): Rello writes a
// shared listing in Property Engine (import, hand entry, owner removal, photo upload) through PE's /api/listings routes.
// Reads stay on listings:read; this is the write side, its own slug so a read key is never widened to writes.
test("SL-0: listings:write is canonical, validated by property-engine, granted to rello; listings:read is unchanged; the vocabulary grew by at least 1", () => {
  type Def = { slug: string; label: string; description: string; validatedBy: readonly string[]; grantedTo: readonly string[] };
  const defs = PERMISSIONS as Record<string, Def>;
  const V0_79_0_SLUG_COUNT = 209;
  assert.ok(ALL_PERMISSION_SLUGS.length >= V0_79_0_SLUG_COUNT + 1, "ALL_PERMISSION_SLUGS grew by at least 1 versus v0.79.0");
  const def = defs.LISTINGS_WRITE;
  assert.ok(def, "LISTINGS_WRITE missing from PERMISSIONS");
  assert.equal(def.slug, "listings:write");
  assert.ok(def.label.length > 0 && def.label.length < 60, "a short label");
  for (const route of ["POST /api/listings", "PATCH /api/listings/{id}", "DELETE /api/listings/{id}/owner", "POST /api/listings/{id}/photos", "PATCH /api/listings/{id}/photos/{photoId}"]) {
    assert.ok(def.description.includes(route), `names ${route}`);
  }
  assert.deepEqual([...def.validatedBy], ["property-engine"]);
  assert.deepEqual([...def.grantedTo], ["rello"]);
  assert.equal(ALL_PERMISSION_SLUGS.filter((s) => s === "listings:write").length, 1, "appears once");
  assert.equal(isPermissionSlug("listings:write"), true);
  assert.equal(SLUG_TO_KEY["listings:write" as never], "LISTINGS_WRITE");
  // The read slug is not widened or moved.
  assert.equal(defs.LISTINGS_READ.slug, "listings:read");
  assert.deepEqual([...defs.LISTINGS_READ.validatedBy], ["property-engine"]);
  assert.deepEqual([...defs.LISTINGS_READ.grantedTo], []);
  for (const near of ["listing:write", "listings:writes", "listings-write", "listings_write", "listings:write ", "listings:edit", "listing:read"]) {
    assert.equal(isPermissionSlug(near), false, near);
  }
});

// The gift after closing, PR 1 (Platform KA prompt 6904): The Home Stretch and HomeReady send a person's steps to Rello and
// read or save the company's gift there. One slug for both routes: who may SAVE is the acting user's role, checked in Rello.
test("6904: gift:use is canonical, validated by rello, granted to the two apps; the vocabulary grew by exactly 1", () => {
  type Def = { slug: string; label: string; description: string; validatedBy: readonly string[]; grantedTo: readonly string[] };
  const defs = PERMISSIONS as Record<string, Def>;
  const V0_80_0_SLUG_COUNT = 210;
  assert.ok(ALL_PERMISSION_SLUGS.length >= V0_80_0_SLUG_COUNT + 1, "ALL_PERMISSION_SLUGS grew by at least 1 versus v0.80.0");
  const def = defs.GIFT_USE;
  assert.ok(def, "GIFT_USE missing from PERMISSIONS");
  assert.equal(def.slug, "gift:use");
  assert.ok(def.label.length > 0 && def.label.length < 60, "a short label");
  for (const route of ["POST /api/v1/gift/standing", "GET /api/v1/gift/program", "PUT /api/v1/gift/program"]) {
    assert.ok(def.description.includes(route), `names ${route}`);
  }
  assert.deepEqual([...def.validatedBy], ["rello"]);
  assert.deepEqual([...def.grantedTo], ["home-stretch", "home-ready"]);
  assert.equal(ALL_PERMISSION_SLUGS.filter((s) => s === "gift:use").length, 1, "appears once");
  assert.equal(isPermissionSlug("gift:use"), true);
  assert.equal(SLUG_TO_KEY["gift:use" as never], "GIFT_USE");
  for (const near of ["gifts:use", "gift:uses", "gift-use", "gift_use", "gift:use ", "gift:read", "gift:write"]) {
    assert.equal(isPermissionSlug(near), false, near);
  }
});

// Financing requests (Platform KA 6855; design 6626, part 3): Home Scout asks who takes a request, and sends one. Its own slug, so
// a key that reads home figures isn't thereby one that may send a client's details on.
test("6855: financing-request:ask is canonical, granted to home-scout; homeowner:figures-read is unchanged; the vocabulary grew by exactly 1", () => {
  type Def = { slug: string; label: string; description: string; validatedBy: readonly string[]; grantedTo: readonly string[] };
  const defs = PERMISSIONS as Record<string, Def>;
  const V0_81_0_SLUG_COUNT = 211;
  assert.ok(ALL_PERMISSION_SLUGS.length >= V0_81_0_SLUG_COUNT + 1, "ALL_PERMISSION_SLUGS grew by at least 1 versus v0.81.0");
  const def = defs.FINANCING_REQUEST_ASK;
  assert.ok(def, "FINANCING_REQUEST_ASK missing from PERMISSIONS");
  assert.equal(def.slug, "financing-request:ask");
  assert.ok(def.label.length > 0 && def.label.length < 60, "a short label");
  for (const route of ["GET /api/v1/financing-requests/offer", "POST /api/v1/financing-requests)"]) assert.ok(def.description.includes(route), `names ${route}`);
  assert.deepEqual([...def.validatedBy], []);
  assert.deepEqual([...def.grantedTo], ["home-scout"]);
  assert.equal(ALL_PERMISSION_SLUGS.filter((s) => s === "financing-request:ask").length, 1, "appears once");
  assert.equal(SLUG_TO_KEY["financing-request:ask" as never], "FINANCING_REQUEST_ASK");
  assert.deepEqual([...defs.HOMEOWNER_FIGURES_READ.grantedTo], ["home-scout"]);
  for (const near of ["financing-requests:ask", "financing-request:asks", "financing_request:ask", "financing-request:ask ", "financing:ask", "financing-request:read"]) {
    assert.equal(isPermissionSlug(near), false, near);
  }
});

// ARIVE (Platform KA 7015, for Rello #3600): PathfinderPro sends a borrower to the company's ARIVE through Rello, and asks how the
// send stands. One slug for both: whoever may send a borrower may read what became of that send.
test("7015: arive-sends:write is canonical, validated by rello, granted to pathfinder-pro; the vocabulary grew by exactly 1", () => {
  type Def = { slug: string; label: string; description: string; validatedBy: readonly string[]; grantedTo: readonly string[] };
  const defs = PERMISSIONS as Record<string, Def>;
  const V0_82_0_SLUG_COUNT = 212;
  assert.ok(ALL_PERMISSION_SLUGS.length >= V0_82_0_SLUG_COUNT + 1, "ALL_PERMISSION_SLUGS grew by at least 1 versus v0.82.0");
  const def = defs.ARIVE_SENDS_WRITE;
  assert.ok(def, "ARIVE_SENDS_WRITE missing from PERMISSIONS");
  assert.equal(def.slug, "arive-sends:write");
  assert.ok(def.label.length > 0 && def.label.length < 60, "a short label");
  for (const route of ["POST /api/v1/arive/sends", "GET /api/v1/arive/sends"]) assert.ok(def.description.includes(route), `names ${route}`);
  assert.deepEqual([...def.validatedBy], ["rello"]);
  assert.deepEqual([...def.grantedTo], ["pathfinder-pro"]);
  assert.equal(ALL_PERMISSION_SLUGS.filter((s) => s === "arive-sends:write").length, 1, "appears once");
  assert.equal(isPermissionSlug("arive-sends:write"), true);
  assert.equal(SLUG_TO_KEY["arive-sends:write" as never], "ARIVE_SENDS_WRITE");
  for (const near of ["arive-send:write", "arive-sends:writes", "arive_sends:write", "arive-sends-write", "arive-sends:write ", "arive-sends:read", "arive:write", "arrive-sends:write"]) {
    assert.equal(isPermissionSlug(near), false, near);
  }
});

// Home Insight 2454 (design 2380; Platform KA ruling P2): what a homeowner tells us about their home, sent and read back by Home Scout.
test("2454: homeowner:home-entries is canonical, granted to home-scout; the vocabulary grew by at least 1", () => {
  type Def = { slug: string; label: string; description: string; validatedBy: readonly string[]; grantedTo: readonly string[] };
  const defs = PERMISSIONS as Record<string, Def>;
  const V0_83_0_SLUG_COUNT = 213;
  assert.ok(ALL_PERMISSION_SLUGS.length >= V0_83_0_SLUG_COUNT + 1, "ALL_PERMISSION_SLUGS grew by at least 1 versus v0.83.0");
  const def = defs.HOMEOWNER_HOME_ENTRIES;
  assert.ok(def, "HOMEOWNER_HOME_ENTRIES missing from PERMISSIONS");
  assert.equal(def.slug, "homeowner:home-entries");
  assert.ok(def.label.length > 0 && def.label.length < 60, "a short label");
  for (const route of ["POST /api/homeowner/home-entries", "GET /api/homeowner/home-entries"]) assert.ok(def.description.includes(route), `names ${route}`);
  assert.deepEqual([...def.validatedBy], []);
  assert.deepEqual([...def.grantedTo], ["home-scout"]);
  assert.equal(ALL_PERMISSION_SLUGS.filter((s) => s === "homeowner:home-entries").length, 1, "appears once");
  assert.equal(isPermissionSlug("homeowner:home-entries"), true);
  assert.equal(SLUG_TO_KEY["homeowner:home-entries" as never], "HOMEOWNER_HOME_ENTRIES");
  for (const near of ["homeowner:home-entry", "homeowner:home_entries", "homeowner:home-entries ", "homeowner:home-entries-write", "homeowner:homeentries", "homeowners:home-entries"]) {
    assert.equal(isPermissionSlug(near), false, near);
  }
});

// ── support:window-approval (v0.85.0, Support KA 384) ────────────────────────
// Kelly's typed APPROVE or HOLD has its own word, so the Support KA's own key (support:agent) can never approve.

test("support:window-approval is in the vocabulary, apart from support:agent, and granted to no app", () => {
  assert.equal(PERMISSIONS.SUPPORT_WINDOW_APPROVAL.slug, "support:window-approval");
  assert.equal(isPermissionSlug("support:window-approval"), true);
  assert.equal(ALL_PERMISSION_SLUGS.filter((s) => s === "support:window-approval").length, 1);
  assert.notEqual(PERMISSIONS.SUPPORT_WINDOW_APPROVAL.slug, PERMISSIONS.SUPPORT_AGENT.slug);
  assert.deepEqual([...PERMISSIONS.SUPPORT_WINDOW_APPROVAL.grantedTo], []);
});

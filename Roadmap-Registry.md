# Roadmap Registry

> Machine-parseable Single Source of Truth (SSOT) managed by **Northstar**.
> Visual diagrams and step cards in [Roadmap](Roadmap) are generated deterministically from this registry.
> Steps with `human_pin: true` are never downgraded or overwritten by autonomous swarm runs.

```yaml
schema_version: 1
repo: Helms-AI/ferro-theme
last_run_at: "2027-01-01T21:08:49.405Z"
last_analyzed_sha: abea517456fcd05421138eb3601b5982b5dd377d
autonomy_mode: full-auto
north_stars:
  - id: NS-1
    title: Portable themes
    outcome: A design system can export a data-only package that every host can validate offline.
  - id: NS-2
    title: Accessible appearance
    outcome: The same preferences resolve consistently across renderers while respecting system accessibility settings.
steps:
  - id: rm-001
    title: Verify portable themes from editor to installation
    summary: "Engine packages and the example are available with v0.4.0 (#8, #9). Verify that authors and installers can exchange all 67 fields."
    rationale: A single format lets authoring and distribution tools exchange approved tokens without transferring a whole project.
    north_stars: [NS-1]
    tier: very-important
    status: in-progress
    horizon: now
    effort: M
    impact: Medium
    confidence: Medium
    risk: Low
    tags: []
    depends_on: []
    synergizes_with: []
    superseded_by: null
    exit_criteria:
      - Release the schema and sample package alongside a tested engine.
      - Reject invalid tokens and variants before use.
      - "Verify the editor export in the catalog, installer and offline resolver."
    revisit_trigger: null
    human_pin: false
    shipped_evidence: []
    github:
      issue: null
      pr: null
      milestone: null
      discussion: null
      project_item_id: null
    consensus:
      verdict: unreviewed
      claude: ""
      codex: ""
      antigravity: ""
    updated_at: 2027-01-01
  - id: rm-002
    title: Verify accessible snapshots in application hosts
    summary: "The host resolver and expanded contrast gates merged in #10 and #11. Verify their consumption by host applications."
    rationale: Hosts need the resolved palette and accessibility settings without duplicating theme logic.
    north_stars: [NS-1, NS-2]
    tier: very-important
    status: in-progress
    horizon: now
    effort: M
    impact: Medium
    confidence: Medium
    risk: Low
    tags: []
    depends_on: [rm-001]
    synergizes_with: []
    superseded_by: null
    exit_criteria:
      - Return all 67 resolved fields in a single host call.
      - "Test variant fallback, identity mismatches, contrast and reduced motion."
      - Confirm that installed theme replacement reaches native and terminal hosts without a restart.
    revisit_trigger: null
    human_pin: false
    shipped_evidence: []
    github:
      issue: null
      pr: null
      milestone: null
      discussion: null
      project_item_id: null
    consensus:
      verdict: unreviewed
      claude: ""
      codex: ""
      antigravity: ""
    updated_at: 2027-01-01
```

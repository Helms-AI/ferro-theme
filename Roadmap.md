# Living Roadmap — `Helms-AI/ferro-theme`

> Generated deterministically by **Northstar v0.6.0** from [Trajectory](Trajectory) and [Roadmap-Registry](Roadmap-Registry).
> **Last run:** `2027-01-01T21:08:49.405Z` · **Analyzed SHA:** `abea517456fcd05421138eb3601b5982b5dd377d` · **Autonomy:** `full-auto`

## North Star Scorecard

| North Star | Objective | Progress | Shipped / Total | Active | Blocked | Health |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: |
| **NS-1** | Portable themes | **0%** | 0/2 | 2 | 0 | `On Track` |
| **NS-2** | Accessible appearance | **0%** | 0/1 | 1 | 0 | `On Track` |

## Summary & Delta Since Last Run

- **Totals:** 2 steps — 0 shipped, 2 in-progress, 0 ready, 0 blocked, 0 proposed, 0 incubator/deferred, 0 human-pinned.
- **Critical Path:** `rm-001` → `rm-002`

## Master Dependency Graph

Thick arrows (`==>`) trace the active **Critical Path**; solid arrows (`-->`) are hard prerequisites; dashed arrows (`-.->`) mark synergies. Click linked nodes to open their GitHub Issue.

```mermaid
flowchart LR
    classDef northStar fill:#FEF3C7,stroke:#D97706,stroke-width:3px,color:#78350F
    classDef shipped fill:#DCFCE7,stroke:#16A34A,stroke-width:2px,color:#14532D
    classDef inProgress fill:#DBEAFE,stroke:#2563EB,stroke-width:2px,color:#1E3A8A
    classDef ready fill:#E0F2FE,stroke:#0284C7,stroke-width:2px,color:#0C4A6E
    classDef blocked fill:#FEE2E2,stroke:#DC2626,stroke-width:2px,color:#7F1D1D
    classDef proposed fill:#F1F5F9,stroke:#64748B,stroke-width:1.5px,color:#1E293B
    classDef maybeLater fill:#F3E8FF,stroke:#9333EA,stroke-dasharray: 5 5,color:#581C87
    classDef moonshot fill:#FFEDD5,stroke:#EA580C,stroke-dasharray: 4 4,color:#7C2D12

    subgraph H_NOW["Horizon: Now"]
        rm_001["rm-001: Verify portable themes from editor to install… (in-progress)"]:::inProgress
        rm_002["rm-002: Verify accessible snapshots in application ho… (in-progress)"]:::inProgress
    end

    subgraph NORTH_STARS["North Star Objectives"]
        NS_1(["NS-1: Portable themes (0%)"]):::northStar
        NS_2(["NS-2: Accessible appearance (0%)"]):::northStar
    end

    rm_001 ==> rm_002
    rm_002 ==> NS_1
    rm_002 ==> NS_2
    click rm_001 "https://github.com/Helms-AI/ferro-theme/issues/12" "Open Issue #12"
    click rm_002 "https://github.com/Helms-AI/ferro-theme/issues/13" "Open Issue #13"
```

## Impact vs. Effort Matrix

```mermaid
quadrantChart
    title Impact vs Effort Matrix (Active & Deferred Steps)
    x-axis Low Effort --> High Effort
    y-axis Low Impact --> High Impact
    quadrant-1 North Star Bets
    quadrant-2 Quick Wins
    quadrant-3 Fill-Ins / Maybe Later
    quadrant-4 Reconsider / Break Down
    "rm-001 Verify portable them…": [0.5, 0.38]
    "rm-002 Verify accessible sn…": [0.5, 0.38]
```

## Roadmap Catalog by Horizon

### Horizon: Now (Active Focus)

| ID | Step | Tier | Status | Effort / Impact | Risk | Depends On | GitHub | Pin |
| :--- | :--- | :--- | :--- | :---: | :---: | :--- | :--- | :---: |
| `rm-001` | **Verify portable themes from editor to installation** | `▲ very-important` | `▶ in-progress` | `M` / `Medium` | `Low` | — | [#12](https://github.com/Helms-AI/ferro-theme/issues/12) | — |
| `rm-002` | **Verify accessible snapshots in application hosts** | `▲ very-important` | `▶ in-progress` | `M` / `Medium` | `Low` | `rm-001` | [#13](https://github.com/Helms-AI/ferro-theme/issues/13) | — |

<details>
<summary><strong><code>rm-001</code> — Verify portable themes from editor to installation</strong> (very-important · in-progress · consensus: <code>unreviewed</code>)</summary>

Engine packages and the example are available with v0.4.0 (#8, #9). Verify that authors and installers can exchange all 67 fields.

- **North Star Alignment (NS-1):** A single format lets authoring and distribution tools exchange approved tokens without transferring a whole project.
- **Confidence:** `Medium` · **Risk:** `Low`
- **Exit Criteria:**
  - [ ] Release the schema and sample package alongside a tested engine.
  - [ ] Reject invalid tokens and variants before use.
  - [ ] Verify the editor export in the catalog, installer and offline resolver.
- **Tri-Agent Consensus:**
  - **Claude (Strategist):** _No comment_
  - **Codex (Auditor):** _No comment_
  - **Antigravity (Explorer):** _No comment_

</details>

<details>
<summary><strong><code>rm-002</code> — Verify accessible snapshots in application hosts</strong> (very-important · in-progress · consensus: <code>unreviewed</code>)</summary>

The host resolver and expanded contrast gates merged in #10 and #11. Verify their consumption by host applications.

- **North Star Alignment (NS-1, NS-2):** Hosts need the resolved palette and accessibility settings without duplicating theme logic.
- **Confidence:** `Medium` · **Risk:** `Low`
- **Exit Criteria:**
  - [ ] Return all 67 resolved fields in a single host call.
  - [ ] Test variant fallback, identity mismatches, contrast and reduced motion.
  - [ ] Confirm that installed theme replacement reaches native and terminal hosts without a restart.
- **Tri-Agent Consensus:**
  - **Claude (Strategist):** _No comment_
  - **Codex (Auditor):** _No comment_
  - **Antigravity (Explorer):** _No comment_

</details>

## Risk & Blocker Radar

### Blocked Steps

- `rm-002` **Verify accessible snapshots in application hosts** — waiting on `rm-001`

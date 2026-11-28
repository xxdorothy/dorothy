---
ctime: 2026-10-09
mtime: 2026-11-29
spdx: GPL-3.0-only
title: Roadmap
description: >-
  Dorothy's work in phases, at the level of intent: what is done, what is
  ahead and in what order, and what has been found but not scheduled.
  Revised between phases.
tags:
  - dorothy
  - roadmap
---

<!--
   -
   - ~xxdorothy/dorothy.git
   - ::: :/docs/roadmap.md
   -
   -->

# Roadmap

Dorothy's work in phases, at the level of intent. Each phase gets its own
spec, plan and report under `docs/`; this file only orders them and says
why. It is revised between phases, so work found along the way can go
ahead of what was planned. The
[wiki's priorities](./wiki/priorities.md) index this file;
[the wiki](./README.md) explains each subject.

## Revising

After a phase merges:

1. Move it to Done, with links to its spec, plan, reports and deferred
   findings.
2. Gather candidates: its report's limitations, its file in
   `docs/deferred/`, and anything the work showed would help.
3. Ask of each candidate whether the next phase would be easier, safer or
   smaller with it done first. If so, give it a place in Ahead; if not,
   leave it in Candidates.
4. Reorder Ahead if a phase's reasons have changed, and add a line to
   Revisions saying what moved and why.
5. Check the root and each package's `AGENTS.md` against what merged,
   and correct any that no longer describe the code.
6. Update [the wiki](./README.md): its priorities index, and the pages
   the phase changed.

Each phase in Ahead gives its **Status**, the phases it has as
**Required**, and its **Rationale** for where it sits. It carries no dates
or estimates.

## Ahead

In order; the first is next. The user retained the monorepository on
2026-11-29: the proposed split is no longer a gate. See the
[settlement and handoff](./reports/2026-11-29_monorepository-settlement.md).

### Dorothy's Gateway

An endpoint speaking the Anthropic and OpenAI protocols that adds
Dorothy's persona and memory to each request and routes it through Model
Providers, so she can be the model behind Claude Code, Codex, OpenCode and
the like, with recall offered to them over MCP, and Claude Code keeps
working when Anthropic's usage runs out. It enforces the budgets that
shape her context in one module. It grows from the `gateway` package
Dorothy's Identity built, which already serves her identity to Claude
Code; Dorothy's Memory, now done, already serves her memory over hooks
and MCP to every harness she is carried into. Notes:
[budgets and a gateway](./notes/2026-10-07_budgets-gateway.md).

- **Status**: Idea
- **Required**: Requisites Fulfilled
- **Rationale**: Clients already supply the tools and the loop; Dorothy
  supplies the persona, the memory and the choice of model. It is the
  most direct form of her objective, the coherence the diverse models
  inferring her maintain
  ([decision](./wiki/decisions.md#dorothy-is-the-coherence-her-models-maintain)):
  any model behind any client is her, with her memory, and no one vendor
  is depended on. It carries Model Providers' fallback to Claude Code, so
  it goes ahead of maintenance, resilience coming before learning.

### Cyclical Maintenance (4a)

Dorothy revises, merges and prunes the tag vocabulary and deep-tags
conversations from their notes, in background passes that can be undone.
Its undo and log are to be revisited against memory history, and what it
maintains against her memory's engine, which is to consolidate
knowledge. The design agreed so far is in
[agent memory](./memory/maintenance-design-agreed.md).

- **Status**: Design Agreed, Pending Specification
- **Required**: Requisites Fulfilled
- **Rationale**: A vocabulary without upkeep drifts. Memory history, now
  done, recovers from a wrong pass, and it is to be built inside the
  `memory` package.

### Topic Overviews (4b)

Background agents write an overview of each well-populated concept from
the conversations that carry it. Split from 4a.

- **Status**: Pending Design
- **Required**: Cyclical Maintenance
- **Rationale**: Maintenance keeps the concepts worth an overview. An
  overview is a layer of progressive disclosure, which her memory's
  delivery may carry.

### Learning

Dorothy turns experience into lasting instruction: a background pass,
undoable through memory history, that distils what worked into her memory
or into skills declared in this repository, in the spirit of Hermes
Agent's loop.

- **Status**: Idea
- **Required**: Cyclical Maintenance
- **Rationale**: Maintenance is where background passes run and are
  undone, and learning is one more.

### Extensions

A catalogue of skills and tools Dorothy grows by: `SKILL.md` skills and
MCP servers from ClawHub, Anthropic's marketplace and elsewhere, vetted
and declared in this repository.

- **Status**: Idea
- **Required**: Requisites Fulfilled
- **Rationale**: Claude Code already loads both, so the work is choosing
  and vetting them; ClawHub has carried hundreds of malicious skills. It
  follows learning in the objectives' order.

### Reach

Dorothy reached away from the terminal, through chat apps and scheduled
runs, with the same memory.

- **Status**: Idea
- **Required**: Requisites Fulfilled
- **Rationale**: Second to the catalogue in the user's wishes, and
  wherever she is reached, her memory must follow.

### Relations and Embeddings (5)

Links between conversations and semantic search beside FTS5.

- **Status**: Conditional
- **Required**: Requisites Fulfilled
- **Rationale**: Only worth building once recall shows FTS5 falling short;
  the evaluation's first run and the engine's paid runs have happened. The
  questions only lexical search passes, and the ten of its passes she
  misses, are where a hybrid would be judged
  ([report](./reports/2026-10-31-memory-engine.md#left)). A chunk index,
  which the Memory phase left waiting on those questions, would be its
  first piece.

## Candidates

Found but not scheduled, each with its source.

- **High priority: an additional independent backup destination for
  development evidence.** The user assigned this priority on 2026-11-06.
  The Pi archive currently has local and private Cloudflare R2 copies;
  another directory on the same disk or another bucket in the same
  account is not the additional independent destination sought. Choose
  a destination with a separate failure and access boundary, retain the
  catalogue and key recovery instructions, and verify a fresh restore.
  Destination selection and setup remain outstanding. Source:
  [Pi evidence preservation](./reports/2026-11-06_pi-evidence-preservation.md#spending-and-backup-status).

- Pi delivery's deferred findings
  ([record](./deferred/2026-11-03_pi-delivery-deferred.md)) and limits,
  none of which blocks the existing Memory phase: a launch directory
  a killed launcher leaves in the runtime directory is never swept; the
  prompt hook decodes a session and its ancestors before it answers
  (84 ms at 20 MiB, 176 ms at 58 MiB), which the file's sidecar could
  answer as the leaf lookup; `sweep.ts` (786 lines), `launch.ts`, and
  the probe with its proxy want splitting; Pi's packaged skills, of
  which stewardship's own skill is the first and decides for itself, the
  rest waiting; recording minors (an unpaired result dropped silently,
  forks orphaned by a moved parent, sidecars never removed); the
  user's tool flags able to drop her memory tools; and live limits
  (reasoning replay seen once, compaction, resume and fork against the
  scripted provider alone, `dorothy.tool-final` with no real case, and
  a fixture that reads Pi's screen text).
- Pi stewardship's deferred findings and limits
  ([record](./deferred/2026-11-03_pi-stewardship-deferred.md)): the
  accepted run's synthetic API profiles, declared fault injection and
  same-user owner receipts without OS confinement; catalogue outages
  refusing before spend; worker history reads that sometimes fail closed,
  so broad dialog coverage is unproven; live-only interruption and
  compaction limits; a shared memory-launch helper; the normal user
  config's missing Featherless chat route as a prerequisite for a plain
  local route; and broader provider, model, dialog and reliability
  coverage. None of these Pi-specific limits blocks the existing Memory
  phase.
- Model Providers' deferred findings
  ([record](./deferred/2026-11-01_model-providers-deferred.md)): stream
  errors coded by word, an output limit of her own, thinking on the other
  kinds, the `local` kind against a real server, and tests that pin each
  caller's route and the TUI's key names.

- The sweep's remaining deferred minors and limits
  ([record](./reports/2026-10-19-roadmap-sweep.md#deferred)), including
  bridge timer cleanup, failure diagnostics, transcript-cache
  assumptions, catalogue snapshot visibility and recovery edge cases.
- Recording's deferred minors and limits
  ([record](./reports/2026-10-20-recording.md#deferred)): mixed swept and
  unswept Hermes merges, parent holdings, wrapper markers, fingerprint
  UPDATE blindness and legacy UID ambiguity; a capped review of
  backfilled sessions remains later work.
- The evaluation's later systems and checks: adapters for Hindsight,
  OpenViking, EverOS, Honcho and an improved Dorothy; an agentic mode
  driving the MCP tools; LongMemEval-S as a public anchor; a corrected
  memory surviving a re-ingest, and two clients writing while a second
  machine reads; and a second ingest model (memory evaluation spec,
  Later).
- The contract's later work: her commands writing through the service;
  OKF's `index.md` and `log.md` for `knowledge/`; encryption at rest;
  `superseded_by`; a project without an `origin` being one across machines;
  and a user beyond one (memory contract spec, Later and Known risks).
- Subagents' transcripts as conversations of their own, and a forked
  session linked to the conversation it forked from (memory bodies
  spec, Later; report).
- Measures of her coherence. The user's objective names two risks: a
  pidgin forming between the models that infer her, and her context
  impoverished by agentic overdose
  ([decision](./wiki/decisions.md#dorothy-is-the-coherence-her-models-maintain)).
  Neither has a measure. The nearest candidate to Ahead: the Gateway
  lets any model be her, so its spec is to say how her coherence across
  models is judged, or to place this ahead of it. Source: the user,
  2026-11-29.
- Dorothy's persona's follow-ups
  ([spec](./specs/2026-11-14_persona-design.md),
  [check](./reports/2026-11-14_persona-check.md)): the pre-prompt
  distress classifier the user chose; the machinery that records,
  appraises, decays and routes by her experience; her chat's prompt,
  which still tells her she has no tools and cannot read files; a
  process holding several memories on one store, which met "database is
  locked" in the check's first harness; and the launch guards' unprobed
  cases, Pi's extra extensions and `--steward` workers
  ([hosts guide](../packages/cli/src/hosts/AGENTS.md#subagents)).
  Source: the persona check, 2026-11-14.
- The Codex live probe's limits
  ([record](./reports/2026-11-29_codex-probe.md#limits)): her MCP tools
  offered but not called live, and no backfill of a session older than
  the first sweep. Source: the Codex probe, 2026-11-29.
- Hermes Agent and OpenClaw, backlogged by the user on 2026-11-29:
  Hermes's live probe
  ([step 3](./reports/2026-11-01-delivery.md#waiting-for-the-user)),
  and OpenClaw's reader and delivery, below. Source: the user,
  2026-11-29.
- OpenClaw's reader, once it is installed and probed (recording spec,
  Later; report). Hermes's reader has met no real session yet, only its
  source's schema.
- The recording's remaining rough edges: a branch the user rewinds from
  stays, and a session's plain `claude` turns are recorded as hers once
  it is resumed in her launch (memory bodies report).
- The store's remaining gaps: a `--fact` editor like `--memory`, retired
  facts and sync records kept indefinitely, repository-wins conflicts,
  stale checkouts and the scrubber's shape-based limits (the store's
  report and the sweep's retained-behaviour record).
- Forgetting a conversation, which must reach history and the mirror
  (memory history spec, Later).
- Consolidating sealed bundles, and more than one mirror (memory history
  spec, Later).
- History grows without bound; pruning needs its own design (memory
  history spec, Known limitations).
- Compaction's remaining limits: the seed's size estimated rather than
  measured, a launch waiting behind another TUI's claim, a `/compact`
  command, edited abstracts and regrouped clusters (compaction report
  and spec).
- The catalogue's and recall's remaining limits: a review can cost more
  than the turn it follows, a hidden conversation may still be named in
  others' notes, and corrupt-index recovery cannot proceed without
  sole-holder proof, including a TUI with its recall server open
  (catalogue spec and sweep report).
- The vocabulary's limits, for maintenance to weigh: labels compare
  without case, deleted concepts' tombstones accumulate, a recap chat is
  tagged with the topics it recalls, and a renamed concept's old label
  may be coined again (tags spec and report).
- A proposer and supervisor in maintenance: a cheaper model proposes and
  Dorothy approves (the maintenance design's approach C).
- A provisional title from a cheap model, editing memory from inside the
  TUI, and memory in one-shot mode (catalogue spec, Out of scope).
- Memory's commands keeping no process defaults of their own: the CLI
  now passes the history commands' environment, streams and entry
  script, but memory still falls back to the process's (workspace
  modularity; the sweep's record, Deferred).
- A single binary with `bun build --compile` from `cli` (workspace
  modularity spec, Later).
- Splitting `memory` along its subdirectories, should it outgrow one
  package (workspace modularity spec, Later).
- The TUI's deferred features: undo, rendering while streaming, OSC 8
  links, a theme, and configuration reloaded live (TUI chat, input
  editor, Markdown replies and status line specs, Out of scope).
- Dorothy's own tool loop, should serving behind clients fall short
  (agentic asset refactor).
- `repo-memory` following the memory directory layout upstream
  (`docs/memory`, `.agents/memory` or `.claude/memory`), so other
  repositories can move their memory too; Dorothy's own sync already
  follows it (repository configuration spec, Memory).
- An OpenAI-protocol adapter for the gateway, and a `--codex` launcher
  beside `--claude`, which delivery to Codex may call for; `--opencode`
  waits, as OpenCode is not a target (identity spec, Later).
- Probing how open models from featherless.ai or OpenRouter do behind
  Claude Code's prompt and tool schemas, before fallback leans on them
  (objectives).
- Testing whether the identity's place in Claude Code's prompt costs her
  any of its agentic ability, against plain `claude` (Dorothy's
  identity).
- The engine's deferred minors
  ([record](./reports/2026-10-31-memory-engine.md#deferred)): early
  variant errors untested, an undefined policy field, untraced source
  errors, and the first evaluation's Summary beside its corrections.
- Delivery's deferred minors and open checks
  ([record](./reports/2026-11-01-delivery.md#deferred)): Codex's hook
  payloads and trust, live Hermes loading and its working directory,
  test gaps and install edge cases; and a running service that sees a
  knowledge file added only once restarted.
- OpenClaw's delivery, a memory-slot plugin and its persona files, once
  it is installed (delivery spec, OpenClaw).
- The evaluation's answering prompt asks for one or two sentences,
  which may cost answers a fact the reference holds, such as AEST's
  `+10:00` beside AEDT's `+11:00` on preference questions
  ([record](./reports/2026-10-31-memory-engine.md#the-decision)).
- The consolidation's deferred minors
  ([record](./reports/2026-10-31-agentic-asset-consolidation.md#deferred)):
  brittle test fakes and waits, stale rendered drafts, unvalidated
  script inputs, and references restating their skill's rules.
- Message provenance between agents: text one agent sends another
  through herdr arrives as if typed by the user, so a recipient cannot
  tell a peer's request, or the user's own scheduled message, from the
  user. To be settled later, by A2A, Agent Delegation Receipts or both
  (the user, 2026-10-31).
- The repository wiki's remaining parser gaps, editorial work and source
  conflicts ([original
  findings](./reports/2026-11-03_repository-wiki.md#known-limits),
  [triage](./reports/2026-11-03_wiki-follow-up.md#deferred-work)). Guidance
  fragments, duplicate catalogue records and the selected parser and
  filesystem fixtures are now checked. Multiline and nested Markdown,
  query-bearing paths, catalogue wording and ordering, reference-page
  scope and unresolved source evidence remain unscheduled; none needs
  to precede the next phase.
- Dorothy's secrets out of the checkout. `secrets.json` holds her runtime
  credentials, yet sits at the repository root among the build assets,
  which the build configuration restructuring (the user, 2026-11-10)
  divorces from every other scope. Move it to `$XDG_CONFIG_HOME/dorothy/`
  with its `.sops.yaml` beside it, as `saveSecret` requires, under a root
  passed in as tests require, and encrypted to a key of its own. Settle in
  its design how the encrypted file reaches another machine once git no
  longer carries it. Any secret the build or development tooling later
  needs, such as the evidence tooling's R2 credentials, gets its own file
  under `.config/` and a new key, so revoking either key leaves the other
  untouched. Source: the user, 2026-11-10.
- A wiki skill: the conventions of `docs/wiki/` as an agent skill. It may
  fold into the skill for keeping data by function, which takes in
  `documenting-configuration` and waited on Dorothy's trial
  ([deferred](./deferred/2026-11-11_data-by-function-deferred.md)). The
  trial is [reported](./reports/2026-11-11_build-configuration.md#comment-audit)
  and the skill is written from that record, in the user's agent library.
  Source: the user, 2026-11-10 and 2026-11-11.
- The shared hk steps not yet adopted: cspell, knip and secretlint, each
  a change of its own across the existing tree
  ([report](./reports/2026-11-29_hk-validation.md#limits)). Source: the
  hk validation report, 2026-11-29.
- A flaky test, once in the commit hook: `scripts/probe-pi-stewardship.test.ts`
  "the live control boundary" failed once under the hook's load (exit 10
  for 7, after 13.5 seconds) and passed twice alone. The tests have since
  left the hook for CI. Undiagnosed; take it up on a second sighting, as
  a flake in CI blocks a merge. Source: the build configuration report,
  2026-11-11.
- Tests that fail in the agent's shell. On a pristine checkout, `bun test`
  run in a coding agent's session fails 48 tests (45 in
  `scripts/agent-stewardship.test.ts`, since removed, two in
  `scripts/statusline.test.ts`
  and one in `scripts/probe-pi-stewardship.test.ts`) that pass in the
  pre-commit hook and under `mise run check`. The cause is undiagnosed,
  except that the status line's test depends on the basename of
  `CLAUDE_CONFIG_DIR`. The repository's rule is that every root, key and
  environment is passed in. Source: the build configuration report,
  2026-11-11.
- The build configuration's remaining limits: the root stays no probe
  settled (commitizen's configuration, Markdown Oxide's `.moxide.toml`),
  `act` untried for want of Docker, a yamllint run in an editor outside
  mise finding no house style, and `--staged` runs reading the working
  tree, not the index.
  Source: the build configuration report, 2026-11-11.

## Done

In order of completion.

- **TUI chat**: [spec](./specs/2026-10-03-tui-chat-design.md),
  [plan](./plans/2026-10-03-tui-chat.md).
- **Input editor**: [spec](./specs/2026-10-03-input-editor-design.md),
  [plan](./plans/2026-10-03-input-editor.md).
- **Markdown replies**: [spec](./specs/2026-10-03-markdown-replies-design.md),
  [plan](./plans/2026-10-03-markdown-replies.md).
- **Status line and minimum size**:
  [spec](./specs/2026-10-05-statusline-and-minimum-size-design.md),
  [plan](./plans/2026-10-05-statusline-and-minimum-size.md).
- **Conversation catalogue (1)**:
  [spec](./specs/2026-10-05-conversation-catalogue-design.md),
  [plan](./plans/2026-10-05-conversation-catalogue.md).
- **Recall (2)**: [spec](./specs/2026-10-06-recall-design.md),
  [plan](./plans/2026-10-06-recall.md),
  [report](./reports/2026-10-06-recall.md).
- **Compaction**: [spec](./specs/2026-10-07-compaction-design.md),
  [plan](./plans/2026-10-07-compaction.md),
  [probes](./reports/2026-10-07-compaction.md),
  [report](./reports/2026-10-07-compaction-implementation.md).
- **Tags (3)**: [spec](./specs/2026-10-07-tags-design.md),
  [plan](./plans/2026-10-08-tags.md),
  [probes](./reports/2026-10-08-tags.md),
  [report](./reports/2026-10-08-tags-implementation.md).
- **Memory history**: [spec](./specs/2026-10-08-memory-history-design.md),
  [plan](./plans/2026-10-08-memory-history.md),
  [probes](./reports/2026-10-08-memory-history.md),
  [report](./reports/2026-10-08-memory-history-implementation.md); merged in
  #8 and #9.
- **Workspace modularity**:
  [spec](./specs/2026-10-09-workspace-modularity-design.md),
  [diagram](./specs/2026-10-09-workspace-modularity-packages.html),
  [plan](./plans/2026-10-09-workspace-modularity.md),
  [report](./reports/2026-10-09-workspace-modularity.md).
- **Agentic asset refactor**:
  [spec](./specs/2026-10-11-agentic-asset-refactor-design.md),
  [plan](./plans/2026-10-12-agentic-asset-refactor.md),
  [probes](./reports/2026-10-12-agentic-asset-refactor.md),
  [report](./reports/2026-10-13-agentic-asset-refactor-implementation.md).
- **Dorothy's identity**:
  [spec](./specs/2026-10-15-identity-gateway-design.md),
  [plan](./plans/2026-10-15-identity-gateway.md),
  [probes](./reports/2026-10-15-identity-gateway.md),
  [report](./reports/2026-10-15-identity-gateway-implementation.md).
- **Agentic asset consolidation**:
  [spec](./specs/2026-10-31-agentic-asset-consolidation-design.md),
  [plan](./plans/2026-10-31-agentic-asset-consolidation.md),
  [report](./reports/2026-10-31-agentic-asset-consolidation.md).
- **Model Providers**:
  [spec](./specs/2026-11-01-model-providers-design.md), plans for the
  [runtime](./plans/2026-11-01-model-providers-runtime.md) and
  [routing](./plans/2026-11-01-model-providers-routing.md),
  [report](./reports/2026-11-01-model-providers.md),
  [deferred](./deferred/2026-11-01_model-providers-deferred.md); merged
  in #111 and #113.
- **Repository wiki**:
  [spec](./specs/2026-11-03_repository-wiki-design.md),
  [plan](./plans/2026-11-03_repository-wiki.md),
  [report](./reports/2026-11-03_repository-wiki.md); merged in
  [#128](https://github.com/xxdorothy/dorothy/pull/128).
  Integrity checks and roadmap close-out follow in the
  [follow-up spec](./specs/2026-11-03_wiki-follow-up-design.md),
  [plan](./plans/2026-11-03_wiki-follow-up.md) and
  [report](./reports/2026-11-03_wiki-follow-up.md).
- **Dorothy in Pi**:
  [delivery spec](./specs/2026-11-03_pi-delivery.md),
  [delivery plan](./plans/2026-11-03_pi-delivery.md),
  [delivery report](./reports/2026-11-03_pi-delivery.md),
  [delivery deferred](./deferred/2026-11-03_pi-delivery-deferred.md);
  [stewardship research](./notes/2026-11-03_pi-stewardship.md),
  [stewardship plan](./plans/2026-11-03_pi-stewardship.md),
  [stewardship report](./reports/2026-11-03_pi-stewardship.md),
  [stewardship deferred](./deferred/2026-11-03_pi-stewardship-deferred.md);
  merged in #129 and #131. The user made Pi the highest priority on
  2026-11-03. Delivery gave Pi its own terminal interface with her
  identity, memory and recording. Stewardship's bounded native run then
  passed all eleven checks at product `b38393c` in one configured Linux
  API-backed cycle, with synthetic profiles, declared fault injection,
  explicit human operator assistance and same-user limits. It is not
  subscription evidence or a general reliability estimate.
- **Development evidence**:
  [spec](./specs/2026-11-06_development-evidence.md),
  [plan](./plans/2026-11-06_development-evidence.md),
  [report](./reports/2026-11-06_development-evidence.md), with
  [Pi evidence preservation](./plans/2026-11-06_pi-evidence-preservation.md)
  and its [report](./reports/2026-11-06_pi-evidence-preservation.md);
  merged in #134, #136 and #137. Private development captures are
  catalogued, packaged encrypted and transferred to R2 by scoped helpers,
  and the Pi integration's archive is kept that way. An independent
  backup destination remains a high-priority candidate.
- **Build configuration restructuring**:
  [spec](./specs/2026-11-10_build-configuration.md),
  [plan](./plans/2026-11-11_build-configuration.md),
  [report](./reports/2026-11-11_build-configuration.md),
  [wiki](./wiki/topics/build-configuration.md),
  [deferred](./deferred/2026-11-11_data-by-function-deferred.md). mise
  tasks became the development interface beside Bun's runtime layer,
  configuration moved into `.config/` where its tool can reach it, and
  comments were cut to directives, labels and one-line whys.
- **Repository configuration of agent assets**:
  [spec](./specs/2026-11-14_repo-config.md),
  [plan](./plans/2026-11-14_repo-config.md),
  [wiki](./wiki/topics/repository-workflow.md#agent-assets). Skills
  became a `package.json` array and the `@dorothy/skills` package, agent
  memory moved to `docs/memory`, and `.agents/` and `.claude/` are
  ignored whole.

- **Dorothy's persona**:
  [spec](./specs/2026-11-14_persona-design.md),
  [plan](./plans/2026-11-14_persona.md),
  [check](./reports/2026-11-14_persona-check.md); merged in #147. Her
  one-sentence identity became a constant core, `soul.md`, with `lore`,
  `voice` and `judgement` layers opened through a `persona` tool, and
  every harness's native subagents were turned off. The check across
  three models passed 24 of 24 final probes; its evidence, in
  `xxdorothy/eval`, waits on that repository's pull request #3.
- **Validation through hk**:
  [report](./reports/2026-11-29_hk-validation.md),
  [wiki](./wiki/topics/build-configuration.md#hk); merged in #153.
  Lint, format and the git hooks moved to the shared hk steps and mise
  templates of `shared-config`, and the pre-commit hook to the staged
  files alone, taking a commit from about three minutes to a second.
- **Dorothy's Memory**: findings in the
  [objectives](./reports/2026-10-15-objectives.md),
  [protocol diversity minutes](./reports/2026-10-18-protocol-diversity.md)
  and [open-source replacements](./notes/2026-10-18_open-source-replacements.md).
  The store: [spec](./specs/2026-10-15-memory-store-design.md),
  [plan](./plans/2026-10-15-memory-store.md),
  [report](./reports/2026-10-15-memory-store-implementation.md). Bodies:
  [spec](./specs/2026-10-15-memory-bodies-design.md),
  [delivery plan](./plans/2026-10-15-memory-bodies-delivery.md),
  [recording plan](./plans/2026-10-15-memory-bodies-recording.md),
  [report](./reports/2026-10-15-memory-bodies.md),
  [deferred](./deferred/2026-10-16_memory-bodies-deferred.md). The
  contract: [spec](./specs/2026-10-18-memory-contract-design.md),
  [plan](./plans/2026-10-18-memory-contract.md),
  [report](./reports/2026-10-18-memory-contract.md). The evaluation:
  [spec](./specs/2026-10-18-memory-evaluation-design.md),
  [plan](./plans/2026-10-18-memory-evaluation.md),
  [report](./reports/2026-10-18-memory-evaluation.md),
  [first run](./reports/2026-10-31-first-evaluation.md). The roadmap
  sweep: [spec](./specs/2026-10-19-roadmap-sweep-design.md),
  [plan](./plans/2026-10-19-roadmap-sweep.md),
  [report](./reports/2026-10-19-roadmap-sweep.md),
  [code review](./reports/2026-10-19-code-review.md). Recording:
  [spec](./specs/2026-10-20-recording-design.md),
  [plan](./plans/2026-10-20-recording.md),
  [report](./reports/2026-10-20-recording.md). The engine:
  [spec](./specs/2026-10-31-memory-engine-design.md),
  [plan](./plans/2026-10-31-memory-engine.md),
  [report](./reports/2026-10-31-memory-engine.md). Delivery:
  [spec](./specs/2026-11-01-delivery-design.md),
  [plan](./plans/2026-11-01-delivery.md),
  [report](./reports/2026-11-01-delivery.md),
  [Codex live probe](./reports/2026-11-29_codex-probe.md). Merged in #22,
  #24, #69, #72, #79, #98, #106 and #156, among others. One memory, her
  own service, follows her into her chat, Claude Code, Codex and Pi, and
  records their sessions. On the user's own sessions her engine took
  strict accuracy from 7 to 43 of 125 questions, past lexical search's
  27. Delivery to Hermes is built but unprobed, and Hermes and OpenClaw
  were backlogged on 2026-11-29.

## Revisions

- 2026-10-09: Started, with memory history done. Workspace modularity
  goes ahead of cyclical maintenance, so maintenance is built as a package
  and the Messages API move stays within one.
- 2026-10-09: Agentic Asset Refactor goes after Workspace Modularity and
  ahead of Cyclical Maintenance, as the agent's context and token use have
  outgrown the repository's size and the work ahead. Ahead's phases take
  the Status, Required and Rationale fields.
- 2026-10-09: Workspace Modularity is done, so the Agentic Asset Refactor
  is next and no phase in Ahead still waits on it. Cyclical
  Maintenance is built inside `memory`, and the Messages API move replaces
  `agent`. Candidates gain injected history commands, a compiled binary
  and a split of `memory`.
- 2026-10-11: The Agentic Asset Refactor is specified, widened to serve
  any client and any model. Model Providers replaces the Messages API and
  goes ahead of Cyclical Maintenance, so maintenance runs on a cheaper
  model; Dorothy's Gateway absorbs Token Budgets and a Gateway, serving
  her as the model behind existing clients.
- 2026-10-12: The Agentic Asset Refactor is done, so Model Providers is
  next. Revising gains a step that checks the `AGENTS.md` files against
  what merged.
- 2026-10-15: Dorothy's Identity went ahead of Model Providers and is
  done: an identity package, a gateway that applies it, and
  `dorothy --claude` make Dorothy the agent in Claude Code without a
  provider contract. Model Providers is next again, and Dorothy's Gateway
  grows from that gateway. Candidates gain an OpenAI adapter with more
  launchers, and a check on forks.
- 2026-10-15: The [objectives](./reports/2026-10-15-objectives.md) rule
  that neither OpenClaw nor Hermes Agent hosts Dorothy and put her memory
  first, so Dorothy's Memory goes ahead of Model Providers, which gains
  fallback. Dorothy's Gateway moves ahead of maintenance to carry that
  fallback to Claude Code, and Learning, Extensions and Reach follow
  Topic Overviews. Candidates gain a probe of open models behind Claude
  Code, and a test of what the identity costs her agentic ability.
- 2026-10-16: Dorothy's Memory has built its bodies: Claude Code gets
  her memory block, recall and `remember`, and its sessions are
  recorded and reviewed as her conversations. Layers and learning, the
  memory's third part, is next, so the phase stays first. Candidates
  gain launch notes that outlive a reboot, reviews through a user's
  proxy, subagents' and forks' conversations, local dates for turn
  times, the store's open gaps, and a sweep of the bodies' deferred
  findings.
- 2026-10-18: Dorothy is ruled protocol diverse, with no one harness
  hosting her and pi not used, and her memory is designed before the
  harnesses to target are chosen. Dorothy's Memory has built its
  contract, which takes the place of layers and learning: one service,
  four MCP tools, a hook API and knowledge as OKF files. The evaluation
  is next within the phase, ahead of recording, the engine and delivery.
  Candidates gain the contract's deferred findings and the service's
  loose ends.
- 2026-10-19: Dorothy's Memory has built its evaluation, `@dorothy/eval`,
  with every finding it deferred addressed. Its first run, by the owner,
  is next within the phase, and the engine follows on its numbers.
  Candidates gain the evaluation's later systems and checks, and the
  unlogged tool failure the contract's final review left.
- 2026-10-19: The choice of harnesses, which the protocol diversity
  minutes deferred until memory was designed, joins the first run as
  next, with its open questions; recording and delivery both follow it,
  as recording is of the harnesses chosen.
- 2026-10-19: A sweep of every spec's and report's later work, known
  limits and open questions against Candidates. Model Providers gains
  the question of her own runtime, maintenance a link to its agreed
  design, and Relations and Embeddings the evaluation as its evidence.
  Candidates gain knowledge told apart by its source before it reaches
  the block, the contract's later work, and the limits of recording,
  the store, history, compaction, recall, the vocabulary, the TUI, the
  asset refactor and the identity.
- 2026-10-19: The user chose the harnesses: Claude Code, Codex, OpenClaw
  and Hermes Agent. Recording for them goes beside the first run, and
  delivery follows the engine. Each candidate was asked whether it
  makes the next pieces safer done first: knowledge told apart by its
  source and the service's loose ends move out of Candidates to go
  before delivery. Turn times in UTC stay, as the evaluation reads every
  date in UTC alike, and `--opencode` waits.
- 2026-10-20: The roadmap sweep closed the knowledge fence and service
  safety work before delivery, the actionable deferred findings and all
  22 code-review findings, and completed the six live probes. Candidates
  lose the closed work and keep the sweep's deferred minors and design
  limits. The owner's evaluation run and recording for Codex, OpenClaw
  and Hermes remain next; the engine and delivery still follow them.
- 2026-10-20: A first retrieval run found her archive too small to
  measure: 10 conversations, against some 970 Claude Code sessions she
  never recorded. Recording, with a backfill of existing sessions, moves
  ahead of the first run.
- 2026-10-20: Recording is built: readers for Codex and Hermes, a sweep
  of their stores and Claude Code's, `dorothy --sweep --backfill`, and a
  probe on 27 copied sessions. Dorothy's Memory goes on with the user's
  backfill of the real sessions, then the first run on questions
  generated and reviewed, as mining finds none in backfilled sessions;
  the engine and delivery follow. Candidates gain OpenClaw's reader.
- 2026-10-21: A dry run of the user's backfill and first run's steps on
  copies of all their sessions passed: 302 Claude Code sessions, not
  some 970, as the rest are subagents' transcripts, and 7 Codex. A plain
  sweep after a backfill no longer counts its sessions as waiting.
- 2026-10-21: Dorothy's secrets move from dotenvx, whose key the paid
  Dotenvx Armor held, to `secrets.json`, encrypted by sops to an age
  key outside the checkout; dotenvx is removed.
- 2026-10-29: The evaluation's roles may call models through the user's
  Claude and ChatGPT plans, before any API, and record their tokens. A
  bake-off of six generators found most knowledge-update drafts carried
  no earlier claim; the checks are to drop such drafts.
- 2026-10-29: `dorothy --review-backfill` reviews backfilled
  conversations in batches on the reviewer's model; the first batch of
  three on the real store gave each a title, abstract and tags.
- 2026-10-30: A plan's usage limit stops an evaluation run for
  `--resume` rather than scoring misses; review shows fuller evidence
  and applies agents' decisions; the status line keeps Claude's budget
  where an agent can read it.
- 2026-10-31: The evaluation's first run is done, before and after the
  backfill's review: reviews raise Dorothy's retrieval fivefold, but she
  answers from notes, not passages. The engine's spec is next.
- 2026-10-31: Agentic Asset Consolidation goes ahead of the engine's
  spec, taking three candidates: context stewardship, procedures as
  skills and the evaluation's scripts, as the engine's work leans on
  the same dispatch and budgets. Message provenance stays a candidate.
- 2026-10-31: Agentic Asset Consolidation is done: two skills of the
  repository's own hold the agents' procedures, with scripts for
  messages, wake-ups, long jobs, accounts and retries, and `eval` and
  `dorothy` gained the options the first run's scratch scripts stood in
  for. The engine's spec is next again. Candidates gain its deferred
  minors.
- 2026-10-31: The engine's first step is built: one delivery step,
  shared by recall and the evaluation, gives passages; hits carry their
  turns and alternate with knowledge. Retrieval alone delivers evidence
  for 98 of 125 questions, from 9, past lexical search's 69. Its paid
  runs, which decide between her engine and a chunk index, are next,
  then Delivery. Candidates gain its deferred minors.
- 2026-10-31: The engine's paid runs are done: at her defaults Dorothy
  passes 40 of 124 questions strictly, past lexical search's 31, so her
  engine stays and Delivery is next. Candidates gain knowledge placement
  for preferences.
- 2026-11-01: The user found the paid runs' 2 of 9 preference answers
  inadequate, which overturned the ruling above. Probes put most of the
  failures on the strict judge, which never sees her memory; told her
  answers are remembered, the judges' rerun has her at 43 of 125 against
  lexical search's 27, and 5 of 10 preferences. Her engine stays and
  Delivery is next. Knowledge placement, which the probes ruled out,
  leaves Candidates; the answering prompt's length joins them.
- 2026-11-01: Delivery is built for Codex and Hermes: `dorothy --codex`
  passes her persona, tools and hooks as Codex's session flags, and
  `dorothy --install hermes` makes a profile of hers with her provider;
  one hook command serves both, and the sweep reads every Hermes
  profile. Its live probes wait for the user. Candidates gain its
  deferred minors and OpenClaw's delivery.
- 2026-11-01: Model Providers is done: Dorothy runs on her own runtime,
  the Vercel AI SDK, with no package on the Agent SDK, and
  `config.toml` routes each role over Anthropic, OpenRouter,
  featherless, Hugging Face's router and local servers, falling back
  from one model to the next. Dorothy's Gateway and Cyclical
  Maintenance no longer wait on it. Candidates gain its deferred
  findings.
- 2026-11-02: Candidates gain a registry of herdr agents, unscheduled
  but high priority, as herdr's agent names changed and the names
  written into the stewardship skill, memory and handover notes went
  stale.
- 2026-11-03: The repository wiki merged in #128 and joins Done. Its
  follow-up checks guidance fragments and duplicate catalogue records,
  with fixtures for the selected parser and path cases. The remaining
  parser, editorial and source-evidence findings join Candidates: they
  do not make the next memory work safer or smaller enough to precede
  it. Ahead keeps every existing phase in order, and the priorities
  index gains the matching candidate.
- 2026-11-03: The user makes Pi the highest priority, superseding its
  earlier exclusion. Dorothy in Pi goes first, for integration design
  and stewardship testing. The previous delivery targets remain;
  choosing a runtime replacement or a particular implementation path
  is left to the design.
- 2026-11-03: The user chooses Pi's own interface. Its delivery design
  proposes the native launcher, extension, shared memory and a bounded
  herdr stewardship trial; review precedes implementation planning.
- 2026-11-03: The user approves Pi's design and authorises execution
  without another plan approval round. Delivery precedes stewardship;
  the plans separate offline verification from bounded live probes.
- 2026-11-04: Pi's delivery is built and verified: offline fixtures of
  the native interface and recovery, and two bounded live Featherless
  runs at about US$0.0028 in all. Stewardship stays next in the phase, after
  delivery merges; its report's limits wait for that revision.
- 2026-11-04: Pi's delivery is merged (#129); the phase stays first in
  Ahead, with stewardship next. Its status gains the user's production
  wiring check (`dorothy --pi --dump` and one real launch), the one
  finding that makes stewardship safer done first. Candidates gain its
  deferred findings and limits (stale launch directories, a sidecar leaf
  lookup, splitting `sweep.ts`, the launcher and the probe, Pi's
  packaged skills): stewardship is no easier, safer or smaller with any
  of them, and its own skill settles the first of the skills.
- 2026-11-05: Pi's stewardship runner and offline tests are built, and
  the live gate stays pending on two user-signed worker homes and a
  budget. Its proxy now settles a validated `[DONE]` rather than only
  HTTP EOF, after a live supplemental turn lost usage and stopped. The
  phase stays first; Candidates gain its deferred findings and limits
  (the pending live gate, same-user owner receipts without OS
  confinement, the metadata gate and live-only evidence).
- 2026-11-06: Pi's stewardship acceptance passed all eleven checks at
  product `b38393c`, one bounded Linux API-backed cycle. Its status is
  acceptance complete, ready to merge, not merged; the phase stays in
  Ahead, and the post-merge Revising step stays with the controller.
  Candidates gain the run's limits (synthetic API profiles, declared
  fault injection, same-user access without OS confinement, and unproven
  hostile-code or broad reliability claims).
- 2026-11-06: Dorothy in Pi is done and merged (#129/#131), so it moves
  from Ahead to Done with its delivery and stewardship records. Pi remains
  the user's 2026-11-03 priority as history, not a new priority.
  Dorothy's Memory stays first in Ahead: the merged Pi cycle was one
  configured Linux API-backed run, and its remaining limits (same-user
  access without OS confinement, worker history reads, catalogue outages,
  a shared memory-launch helper, the normal Featherless route
  prerequisite, and broader provider, model, dialog and reliability
  coverage) are Pi-specific and do not make an existing candidate
  load-bearing for Memory. Candidates keep every such limit with its
  source.
- 2026-11-06: The user marks an additional independent backup
  destination for development evidence high priority. It joins Candidates
  with the existing archive as its source; no destination or third copy
  is claimed, and the existing Ahead order is preserved.
- 2026-11-11: The build configuration restructuring is done, so it moves
  to Done with its spec, plan, report and the data by function deferred
  findings. It was a repository change outside Ahead's order, so Ahead is
  unchanged and Dorothy's Memory stays first. Candidates gain mise
  2026.11.6's pruning, a flake in the commit hook, tests that fail in the
  agent's shell, and the configuration's remaining limits; the wiki skill
  candidate now has its trial's record to write from, and the
  secrets relocation candidate is unchanged. Each new candidate was asked
  whether Dorothy's Memory would be easier, safer or smaller with it done
  first. None is: the first only speeds a no-op `lint`, the second has
  failed once in a hook that passes on retry, the third fails in the
  agent's shell and passes in the hook and under `mise run check`, and the
  last holds limits no phase depends on. The flake and the failing tests
  are the nearest to Ahead, and rise if the flake recurs or an agent's
  `bun test` hides a regression.
- 2026-11-29: The user retained the modular monorepository and removed the
  proposed split as an external gate. Memory remains first in Ahead;
  unresolved live checks and earlier revision obligations remain. Nx and
  ADR tooling are optional trials, not phase requirements. See the
  [settlement](./reports/2026-11-29_monorepository-settlement.md).
- 2026-11-29: Validation moved to the shared hk steps and mise templates
  of `shared-config`, and the pre-commit hook to the staged files alone,
  without the tests; a commit lints in about a second, not three minutes.
  Mise's `node_modules` pruning left Candidates, as hk's cache replaced
  mise's sources, and the shared steps not yet adopted joined them. Ahead
  is unchanged. See the [report](./reports/2026-11-29_hk-validation.md).
- 2026-11-29: The user ruled Dorothy's objective: neither a conversational
  chatbot nor an orchestration agent, but the layer of coherence the
  diverse models inferring her maintain
  ([decision](./wiki/decisions.md#dorothy-is-the-coherence-her-models-maintain)).
  Ahead keeps its order, Memory then the Gateway through which any model
  may infer her; orchestration stays unscheduled. Hermes and OpenClaw
  were backlogged, so the Memory phase closes on Codex's live probe
  alone. The registry of herdr agents was disqualified, as herdr's
  terminal interface has stagnated upstream, and left Candidates.
- 2026-11-29: Dorothy's Memory moved to Done, its Codex live probe
  passed, so Dorothy's Gateway is next; its rationale now names her
  objective, and Cyclical Maintenance and Reach have their requisites.
  Candidates gain measures of her coherence, nearest to Ahead, as the
  Gateway would let any model be her; the persona's follow-ups; and the
  probe's limits. None is ahead of the Gateway yet: its spec decides
  whether the measures come first. Owed revisions were paid: Done gains
  development evidence (#134, #136, #137), the persona (#147) and
  validation through hk (#153). The repository configuration of agent
  assets (#145, #146), already in Done, recorded no check of its first
  pull request's Step 10 gate. The move to `xxdorothy` (#143) and the
  smaller merges of 2026-11-13 changed no phase.

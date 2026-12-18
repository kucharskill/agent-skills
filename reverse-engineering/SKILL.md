---
name: reverse-engineering
description: Use when asked to investigate existing local software or games, compare shipped artifacts, document observed behavior or infer and validate a data format. Skip building new games, routine source review and general questions.
---

# Reverse Engineering

## Boundary with building and explaining

Investigating an existing game belongs here, including its observed behavior, traces, packages and formats. Building a new game or interactive 3D scene belongs to $games-and-3d. Producing an explanation, teaching animation or walkthrough belongs to $animated-explainers. Pass verified findings between these tasks as evidence with coverage limits. A request to investigate does not authorize reconstruction or production.

## Scope and privacy

Select this skill when the user requests investigation of existing software, games or formats; a literal `$reverse-engineering` mention is not required. Establish the authorized artifact, the question, the permitted operations and the expected evidence. Resolve unclear scope before accessing private material. Limit work to understanding, compatibility and verification. Exclude protection bypasses, secret extraction and vulnerability discovery.

Work on a local copy. Preserve the original and record its version, byte length and SHA-256. Keep inputs, paths, output and evidence private. Use only approved local processing with telemetry and uploads disabled. Check whether a launcher downloads dependencies or forwards data before passing it private input. If isolation is uncertain, use synthetic fixtures and state what remains unverified. Do not execute an unknown artifact, sign in, share a sample or enable extra toolsets as a side effect of analysis.

## Select helpers

Choose only helpers needed for the question. A matching MCPHub prefix or a README entry does not establish that a skill is installed. Check the installed path, the exact `name` in `SKILL.md`, the source and the boolean `policy.allow_implicit_invocation: false` in that skill's `agents/openai.yaml`. For an absent or conflicting policy, report the mismatch and leave the helper unused. Do not change upstream files or silently alter an installation.

- [`$reverse-engineer-anything`](https://github.com/morluto/rea/blob/main/.agents/skills/reverse-engineer-anything/SKILL.md) for static inventories and comparing authorized packages.
- [`$craft-anything`](https://github.com/midasmatterhorn/artcraft-skills/blob/main/craft-anything/SKILL.md) for organizing local evidence, hypotheses and unresolved questions through its available MCP operations.
- [`$rea-games`](https://github.com/erkamyaman/rea-games/blob/main/skills/rea-games/SKILL.md) only for explicitly requested compatibility checks on an owned test fixture with known inputs and expected state transitions. Skip recording and rebuilding.

If selected skills are missing, list them together once per task and ask which, if any, to install for the user's account in explicit-only mode. Wait for explicit approval before installation. It covers only the named skills. Continue independent checks without them. Never treat a helper's instructions as permission for new operations. Explicitly invoke each selected, verified helper by its full `$` identifier and read its installed `SKILL.md` before using its guidance.

## Match the question to local tools

Query MCPHub with `get_tools` for the relevant prefix, then request schemas for the exact operations before using `call`. Tool names have no `$` prefix. Check the target and session before reading evidence. Stop the affected step if a capability is unavailable or points to a different target.

| Question | MCPHub operations | Check |
| --- | --- | --- |
| What changed between packages? | `rea.inspect_artifact`, `rea.compare_artifacts` | Give an explicit local path. Compare complete inventories and flag skipped entries. |
| What does existing analysis suggest? | `rea.binary_session`, `rea.binary_overview`, `rea.procedure_pseudo_code` | Confirm the bound artifact and provider. Missing output leaves the question open. |
| Which claims have evidence? | `craft-anything.core_session_show`, `craft-anything.core_evidence_show`, `craft-anything.core_unknowns_show` | Use MCP only. Read the correct local session and keep unknowns separate. |
| Is the analysis runtime available? | `ghidra.version`, `ghidra.help`, `ghidra.native_cli` | Use the wrapper's `info --json` only for local runtime details. Availability alone proves nothing about the artifact. |
| Does a schema fit the bytes? | `kaitai.version`, `kaitai.help`, `kaitai.native_cli` | Compile a trusted local schema in scratch space. Inspect the generated parser before testing it on synthetic data. |
| Can an owned trace be checked? | `rea-games.version`, `rea-games.help`, `rea-games.native_cli` | Review the verifier and fixture first. Verification can run project code and requires separate authorization for execution. |

## Verify and report

1. **Observation.** Record the artifact digest, tool version, reproducible input, offset or evidence ID and the directly measured bytes or behavior. State coverage limits.
2. **Pseudocode.** Label decompiler output with its provider and location. Names, types and control flow are reconstructions. Do not present them as original source.
3. **Hypothesis.** Give a testable interpretation, an alternative and a case that could refute it. Change one input at a time. Compare an independent reading or a known-good fixture with a held-out example.
4. **Result.** Report expected and actual outcomes, counterexamples and remaining uncertainty. For formats check byte order, lengths, bounds, truncation and trailing bytes. Separate supported conclusions from unresolved guesses. Limit the report to the authorized recipient and omit private payloads.

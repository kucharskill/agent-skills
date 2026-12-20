---
name: artcraft-mcp-only
description: Choose an approved interface for ArtCraft application work. Use MCP by default and check local policy before using a headless CLI.
---

# ArtCraft execution policy

Use the application's installed MCP tools by default. Keep live-window work and operations that depend on state across calls in MCP.

Use a headless CLI only when the user's global instructions explicitly permit it. Follow the approved launcher and command list. For example, if the policy permits CLI Hub, run `chub` without arguments and use only a listed official ArtCraft command through `chub NAME [ARGS...]`. Keep the same file access limits, document metadata requirements and user approvals. If an operation cannot respect those constraints, use MCP or report the limitation.

Translate examples from application skills into approved operations. If no approved interface supports a task, report the limitation and stop that operation. Do not bypass it through a direct executable, HTTP, control channels, scripts or GUI automation. Preserve upstream application skills unchanged.

The authorized maintenance scanner may read launcher installation metadata, check binaries, run CLI `--version`, and synchronize skill files.

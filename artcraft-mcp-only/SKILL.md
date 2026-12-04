---
name: artcraft-mcp-only
description: Apply the local MCP-only execution rule whenever using an ArtCraft application skill or operating an ArtCraft application.
---

# ArtCraft through MCP

Use ArtCraft skills only for operations supported by the application's installed, available MCP tools. Translate CLI, HTTP, control-channel and scripting examples into equivalent MCP calls. If the required MCP or operation is unavailable, report the limitation and stop that operation; do not fall back to direct access or GUI automation. Preserve upstream skills unchanged.

This restriction governs application work. The authorized maintenance scanner may read launcher installation metadata, check binaries, run CLI `--version`, and synchronize skill files.

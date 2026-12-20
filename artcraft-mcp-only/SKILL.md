---
name: artcraft-mcp-only
description: Choose an available ArtCraft MCP or CLI version that supports the requested operation and working mode.
---

# ArtCraft execution policy

Check which MCP or CLI interfaces are available and allowed locally. Choose one whose installed version supports the operation in the required mode. For headless work, verify that it can run without opening a window. For live editing, verify that it connects to the intended window and document. If later steps depend on session state, verify that they can continue in the same session.

Respect file access limits, document metadata requirements and user approvals whichever interface you choose.

Translate examples from application skills into approved operations. If no approved interface supports a task, report the limitation and stop that operation. Do not bypass it through a direct executable, HTTP, control channels, scripts or GUI automation. Preserve upstream application skills unchanged.

The authorized maintenance scanner may read launcher installation metadata, check binaries, run CLI `--version`, and synchronize skill files.

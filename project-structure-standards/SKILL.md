---
name: project-structure-standards
description: Set up a local project in Codex, organize assets, prototypes, runs and releases, or preserve runnable prototype versions when requested or planning a major redesign. Includes an optional AYON-inspired layout.
---

# Project Structure Standards

Use the user's language. Distinguish a request to create a project from a question about its structure. A new technology, prototype or run can belong to the same project.

## Naming and organization

For guidance, use the [naming guide](references/naming.md). Give the recommended relative path, one example and the rule that determines it. For a review, map existing names to proposed names and flag references that would break. Leave files in place.

This skill sets conventions for assets, prototypes, experiments, versions and releases. Asking for a standard does not authorize generating content, moving files, selecting a winning run, publishing or deleting anything. If the user also requests an operation, keep that work within its own scope and follow the project's workflow.

## Optional prototype versions

For an authorized prototype change, honor the user's choice of version. An explicit request to keep the current prototype runnable and build another version is sufficient. Follow the [naming guide](references/naming.md#runnable-prototype-versions) without asking again.

Otherwise, make routine fixes in the active version. Before a major UI or architecture redesign, experimental change to core behavior, or change that risks breaking a working prototype, ask once in the user's language, using the actual versions. For example, “Update v01 in place or keep it runnable and develop v02 alongside it?” Wait for the choice before editing. A question about options alone calls for advice only.

## Create a local project

Use this route only when the user requests a new project. Read the [naming guide](references/naming.md) for the layouts and examples. Reuse explicit answers and applicable local instructions. Ask for the missing decisions in order, one short question at a time. Never interpret silence as a choice.

1. **Layout.** Ask whether to use the AYON-inspired layout. Offer shared assets, separate prototypes, runs and releases (`ayon`) or a minimal starting folder (`basic`). Both include root-level `.tmp/` and project instructions. If the user means a live AYON deployment, use its configured templates and clarify any required server work separately.
2. **Name.** Ask for the project name. Preserve the display name. Suggest a short, stable folder name independent of the current technology.
3. **Location.** Ask where to create it. Show the proposed absolute destination using the user's project base when known. Distinguish a parent directory from the exact project root. Append the folder name only to a parent.
4. **Git.** Ask whether to initialize a local Git repository. This choice is independent of the layout.
5. **Identity.** Ask which project identity to use, even without Git. Offer identities defined in the user's instructions. Use the selected identity's configured author details when Git is enabled. Ask for missing details only if needed. Keep personal contact data out of shared templates.

### Prepare and verify

- Check the target, applicable instructions and existing repository boundaries. Flag an unintended nested repository or an unexpected link target before writing. When the destination already contains work, report the collision and ask how to proceed. Preserve existing files, configuration and history.
- For a new root under an existing parent, run [create-root.mjs](scripts/create-root.mjs) with Node.js. Pass the selected layout and the absolute destination as separate arguments. The helper creates only the root and layout directories. It returns the root, folder names and a Codex link. This example runs from the skill directory.

  ```sh
  node scripts/create-root.mjs ayon "/path/to/projects/road-safety"
  ```

- If Node.js is unavailable, create the same directories with exclusive creation. For an explicitly chosen existing empty directory, recheck emptiness including hidden entries and create only the required children. After any error inspect what exists before continuing. Never clean up an unfamiliar directory.
- Write a short `AGENTS.md` in the project language. Record the name, purpose if supplied, identity label, Git choice, selected layout and applicable naming examples from the guide. Identify the shared sources, the location of retained trials and the disposable `.tmp/`. Include a brief reminder to consult `$project-structure-standards` before major prototype changes or when the user requests a separate runnable version. Keep a basic project minimal. Reuse existing conventions and avoid copying global rules.
- With Git enabled, initialize only the intended root, check the repository top level, and fill missing local `user.name` and `user.email` from the chosen identity. Preserve existing values and global settings. Exclude root `/.tmp/` from tracking. Follow the user's history policy. With Git disabled, skip Git commands. Project creation alone does not request remote setup or publication.
- Verify the absolute root, directories, project instructions and requested Git settings. Keep temporary checks inside the project's `.tmp/`.

### Open in Codex

For a new Codex project, complete these steps unless the user requested folder setup only.

1. If available, use `list_projects` to check the local host and normalized primary path. A matching label, parent directory or secondary root alone is insufficient. Prefer an available supported project creation action for a missing project. Avoid duplicates.
2. If the workspace is not open yet, use the supported [new chat link](https://learn.chatgpt.com/docs/reference/commands#chats) in the form `codex://new?path=<encoded-path>`. Encode the absolute path once as a query value. Use the link from the helper directly. For manual setup, generate the query value with `encodeURIComponent`. Open it through the registered OS handler when permitted, or give the user the clickable link. Do not send an initial prompt or create a second chat.
3. Recheck the local project list before claiming persistent registration. If the project is missing and adding it requires UI automation, obtain the required permission before using the app to add the exact folder. Verify the primary path again. If registration remains unconfirmed, give the remaining step to add the folder manually. Leave internal app state files untouched.
4. Summarize the path, layout, identity, Git status and verified Codex result. Distinguish a link provided, an open request sent and a project confirmed in the app.

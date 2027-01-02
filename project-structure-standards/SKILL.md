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

1. **Purpose and layout.** Follow the discussion below. If the user already specified an exact tree, respect it.
2. **Name.** Ask for the project name. Preserve the display name. Suggest a short, stable folder name independent of the current technology.
3. **Location.** Ask where to create it. Show the proposed absolute destination using the user's project base when known. Distinguish a parent directory from the exact project root. Append the folder name only to a parent.
4. **Tools.** Recommend a small toolset alongside the tree using the criteria below. Confirm whether to initialize local Git independently of the layout.
5. **Identity.** Ask which project identity to use, even without Git. Offer identities defined in the user's instructions. Use the selected identity's configured author details when Git is enabled. Ask for missing details only if needed. Keep personal contact data out of shared templates.

### Discuss the structure

- Check the parent and sibling guidance under Sidebar placement and project chat before drafting a subproject tree.
- Start with the outcome. Ask what the user wants to produce or learn if unclear. Ask about inputs, repeated work, comparisons or retained outputs only when the answer would change the tree. Never infer the purpose from a project name or file extension alone.
- Recommend one category by primary outcome. For software, start with the [software variant](templates/software/default.md). For research and analysis, consider the [research default](templates/research/default.md), [AI content evaluation](templates/research/ai-content-generation.md) or [experimental AYON-inspired layout](templates/research/experimental-ayon.md). Read the relevant variant and check for additional variants in that category. Scripts can support research. A framework can determine the software layout.
- Adapt, combine or omit folders to fit the discussion. If neither category fits, propose an individual tree without forcing a category. Honor an explicit minimal layout. Separate a live AYON deployment from local folder setup.
- Decide whether each item needs a file or a directory. For a self-contained topic, prefer a single Markdown file. Use a directory for multiple related files, attachments or an existing tool convention. Keep required directories such as .tmp/ and defer speculative ones. For example, start with findings.md and propose findings/README.md plus supporting files when evidence accumulates. Before moving an existing file, identify affected references and get approval.
- Show a concrete file and directory tree with the project name, AGENTS.md, .tmp/ and short descriptions in the user's language. Explain any adaptation. List future options separately. Redraw the full tree after meaningful revisions. Obtain approval for the current proposal before writing. Reuse an already approved tree.
- After verifying a customized project, assess whether the arrangement solves a recurring problem beyond this project. If so, propose a reusable variant with its category, distinguishing use case and anonymized tree. Prefer extending a close match over duplicating it. Wait for separate explicit approval before saving any template through the applicable skill maintenance workflow. Keep private details local.

### Recommend tools

Check existing project preferences, the local tool registry if present, and availability. Explain each recommendation in terms of actual work. Distinguish tools useful now from those worth adding later, with a specific trigger. Preserve existing choices. Obtain explicit approval before configuring any new tool, creating records or indexing content. Approval of a tree alone does not grant this permission.

- Git: recommend local history for evolving code, documentation or comparisons. Default to one working directory. Suggest additional worktrees only for a concrete need such as concurrent changes on separate branches.
- Beads (bd): suggest persistent tracking for multiple interdependent tasks, blockers or handoffs across sessions. A short checklist can cover a small independent task.
- Basic Memory: consider registering a knowledge base for a large or growing document collection when cross-document retrieval or recurring synthesis is useful. For a few easily navigable files, defer it. Agree on the document scope before indexing.

### Prepare and verify

- Check the target, applicable instructions and existing repository boundaries. Flag an unintended nested repository or an unexpected link target before writing. When the destination already contains work, report the collision and ask how to proceed. Preserve existing files, configuration and history.
- For a new root under an existing parent, run [create-root.mjs](scripts/create-root.mjs) with Node.js. Use basic for the minimal tree, ayon for the unchanged experimental layout, or custom followed by the absolute destination and each approved relative directory as a separate argument. Use forward slashes for nested paths. Parents and .tmp/ are automatic. Omit files and folders that a framework will generate. The helper creates only the root and layout directories. It returns the root, folder names and a Codex link. This example runs from the skill directory.

  ```sh
  node scripts/create-root.mjs custom "/path/to/projects/field-study" data/raw analysis results
  ```

- If Node.js is unavailable, create the same directories with exclusive creation. For an explicitly chosen existing empty directory, recheck emptiness including hidden entries and create only the required children. After any error inspect what exists before continuing. Never clean up an unfamiliar directory.
- Create approved files separately from the directory helper. Use known project information, avoid empty placeholders and verify the resulting files and directories against the approved tree.
- Write a short `AGENTS.md` in the project language. Record the name, purpose if supplied, identity label, Git choice, category if applicable, agreed layout and applicable naming examples from the guide. Where relevant, identify shared sources and retained trials. Explain the disposable `.tmp/`. Include a brief reminder to consult `$project-structure-standards` before major prototype changes or when the user requests a separate runnable version. Keep a basic project minimal. Reuse existing conventions and avoid copying global rules.
- With Git enabled, initialize only the intended root, check the repository top level, and fill missing local `user.name` and `user.email` from the chosen identity. Preserve existing values and global settings. Exclude root `/.tmp/` from tracking. Follow the user's history policy. With Git disabled, skip Git commands. Project creation alone does not request remote setup or publication.
- Verify the absolute root, directories, project instructions and requested Git settings. Keep temporary checks inside the project's `.tmp/`.

### Open in Codex

For a new Codex project, complete these steps unless the user requested folder setup only. Before registration, check whether a subproject should stay in an existing parent workspace. If so, verify the parent as the chat target, skip separate registration and reordering, and specify the subproject path in the handoff.

1. If available, use `list_projects` to check the local host and normalized primary path. A matching label, parent directory or secondary root alone is insufficient. Prefer an available supported project creation action for a missing project. Avoid duplicates.
2. If the workspace is not open yet, use the supported [new chat link](https://learn.chatgpt.com/docs/reference/commands#chats) in the form `codex://new?path=<encoded-path>`. Encode the absolute path once as a query value. Use the link from the helper directly. For manual setup, generate the query value with `encodeURIComponent`. Open it through the registered OS handler when permitted, or give the user the clickable link. Keep registration separate from the optional chat below. Avoid duplicate chats.
3. Recheck the local project list before claiming persistent registration. If the project is missing and adding it requires UI automation, obtain the required permission before using the app to add the exact folder. Verify the primary path again. If registration remains unconfirmed, give the remaining step to add the folder manually. Leave internal app state files untouched.
4. Apply the sidebar and chat procedure below once registration is confirmed.
5. Summarize the path, layout, identity, Git status and verified Codex result. Distinguish a link provided, an open request sent and a project confirmed in the app.

### Sidebar placement and project chat

- Determine whether the project stands alone or belongs to a parent from its purpose, project instructions and workspace organization. A nested path alone is inconclusive. Ask if unclear.
- Put a newly registered standalone project first by default, unless the user specifies otherwise. Read the current order immediately before changing it. If needed, use the supported sidebar reorder action with the new project ID first and the other affected IDs in their original relative order. Preserve pins, sections and unrelated projects. Verify the resulting order. If the order cannot be established or changed, report the limitation. Skip reordering when already first.
- For a subproject, preserve the parent's existing organization. Do not promote it to the top or create an extra sidebar entry solely for a nested folder. Check the parent and relevant sibling instructions and conventions before proposing its layout. Confirm placement if ambiguous.
- Ask whether to add a dedicated chat in the verified project. Offer a specific title, scope and reply destination. Recommend a manager ([M] Project) for coordination across the project or an owner ([O] Area) for a bounded responsibility, often within a parent. Allow an ordinary chat or none. Follow $chat-owner-manager when available, check existing assignments and avoid duplicates. Obtain approval for creation, role, exact title and handoff before sending. Never silently replace a manager.
- Create the approved chat in the intended workspace with the agreed title. In its opening message, identify the originating setup thread by a verified link or ID. Ask the recipient to read the relevant discussion, including later corrections and final decisions, and the project's instructions. State the agreed scope, outstanding questions and where to reply. For subprojects, identify relevant parent and sibling projects and ask the recipient to review their conventions for consistency before starting work. Limit review to applicable files and authorized context. If thread access is unavailable, disclose the gap and provide a focused handoff from the available discussion. Keep private history out of shared files.
- Verify the new chat's project, ID and title. Record approved assignments through the private owner workflow. Distinguish sending the handoff from confirmation that the recipient has read it.

---
name: chat-owner-manager
description: Look up a project's chat owner or project manager before contacting them and agree where their reply should go. Use when asked to message, find, appoint, replace, create or rename an owner chat, route replies between owner chats, handle an unavailable recorded chat, or migrate owner lists into the single global registry.
---

# Chat Owner / Project Manager

## Use one private registry

Read the canonical global owner registry before choosing a recipient or changing an assignment. Its location is configured in the user's global agent instructions; a local installation may expose the same file as [local/owners.md](local/owners.md). These are two routes to one file, not separate registries. If neither is configured, ask for a location instead of starting a per-project list.

The registry is global for the account and private to its local environment. Keep real project names, paths, chat IDs and assignments out of the public skill repository. Keep these reusable instructions independent of any particular account, profile, workspace or machine. Do not turn local registry entries into examples or special cases in this skill; use neutral placeholders when an example is necessary. Read the relevant project section; do not inventory every project on each use.

Identify a project by its canonical absolute root, not its display name alone. Normalize separators and case according to the host filesystem. Record additional roots and display aliases explicitly. Similar names and overlapping roots do not authorize merging projects; if the intended project is ambiguous, ask.

## Distinguish the roles

A project has one project manager. Requests for the whole project's coordinator, manager or owner refer to that role. Other owners are domain or area owners, with a stated scope. A domain owner does not become project manager merely because they receive a request. Never silently replace a manager or keep two active managers. If no manager is known, record that gap without inventing an assignment.

Organize the registry into project sections containing:

- Project name, canonical root, any aliases or additional roots, and app project ID when available. Keep a short project label and its approval status for consistent naming.
- One project manager assignment, or an explicit unresolved gap; record the exact approved title and the user decision approving it. Mark proposed names as awaiting approval.
- Domain owners: scope, chat ID/link, host, actual title, expected title and status.
- The source of each assignment or naming decision, unresolved identity or availability issues, and references to the project's applicable instructions.

## Keep project rules out of the registry

The registry records identities and ownership, not project instructions. Include only facts needed to identify the project or recipient, distinguish overlapping scopes, and verify an assignment or name. Record paths, repository or package identifiers, and concise distinctions between similarly named projects when needed to choose the correct project or owner.

Do not copy or summarize project permissions, access restrictions, consent or communication procedures, tool commands, setup, dependencies, testing or release workflows into the registry. Do not add migration commentary, operational checklists or historical references that do not establish an active identity or assignment. Record a missing assignment as unassigned, without attaching the project's work procedures to it.

Keep those rules in their existing project instruction files and reference the files from the registry. Before checking a chat's metadata, reading its messages, sending a message or delegating work, read the applicable project instructions, including any relevant scoped instructions already identified there. Removing a duplicate from the registry does not remove or relax the original rule. If the required instructions cannot be read, report that limitation and ask how to proceed rather than assume permission. Do not infer access rights from an owner entry, project path or chat title.

When cleaning an existing registry, retain identities, assignment evidence and distinctions between projects, remove copied project rules and migration notes, and verify that the original rules remain in their proper instruction files. Do not move them into this global skill as project-specific exceptions.

## Name owner chats

Use `[M] <short project-identifying name>` for project managers and `[O] <area>` for domain owners. A manager title must identify the project or its subject even outside the project sidebar, without reproducing a long project name verbatim. Domain titles can stay focused on the area without repeating the project name.

Before appointing a project manager, obtain the user's approval of both the assignment and the exact title. Do not bulk-rename managers merely to adopt this standard.

Before renaming any existing owner or manager chat, check its current title. If it already matches, skip the rename. Otherwise, show the user `current title → proposed title` and wait for explicit approval before attempting the change. An appointment alone does not authorize a rename. If the user already requested or approved that exact change, proceed without asking again.

When proposing names, first consult the approved project label and nearby approved names in the same project. Match their language, spelling, length and abbreviation style; abbreviate only when the intended project or area remains clear. Do not treat an unapproved proposal or an old inconsistent title as a precedent. Record accepted labels, titles and their approval source in the registry, and reuse them in later naming decisions. An explicit naming exception takes precedence. A title alone does not establish identity or authority.

## Contact the recorded owner

When the user explicitly requests contact with a particular owner or manager and specifies the scope of collaboration, carry out that contact within the stated scope without asking again for approval of the same contact or scope. Resolve any missing reply arrangement under the next section without reopening that authorization.

If the contact or the proposed scope of collaboration does not follow explicitly from the user's request, you may propose it, but ask the user and obtain explicit confirmation before sending a message. Present the intended recipient and scope together. A proposal, a chat link, registry membership or silence is not approval; do not extend an approved contact to additional recipients or a broader scope without confirmation.

1. Match the requested project and scope to the registry. Read the recorded identity, then the applicable project instructions before inspecting the selected chat or contacting it. Project rules come from those instructions, not from copied registry notes.
2. Verify the selected chat through the available app metadata operation, using the recorded host where applicable. Do not infer availability from an old link, title or cached summary. Check the live tool schema.
3. If the chat is available, agree on the reply arrangement below, then perform only the authorized communication. Include the intended scope and deliverable. Reading this skill is not permission to send a message or expand a task.
4. If the chat is missing, inaccessible, or cannot be checked because the service/tool is unavailable, **inform the user and ask what to do**. State the actual observation; do not call a transient access error a deletion. Offer the relevant choices together: search for and propose a candidate, let the user name one, or create a new chat in the selected project. For a transient failure, waiting or retrying later can also be offered. Do not silently substitute, create a chat, or send elsewhere. Keep the affected step pending while continuing unrelated authorized work. If the running task forbids interactive questions, record the issue, skip that step and report it for a later user decision.

Search and creation are distinct decisions. Permission to search allows presenting candidates, not appointing one. If the user authorizes creating an owner chat, first verify its target project and check for an existing suitable assignment. For a manager, confirm that both the assignment and exact title have been approved before creation. Set the role-appropriate title and provide its role, boundaries, relevant context and expected handoffs. Do not choose a different model or service unless requested.

## Agree where the reply goes

For an authorized asynchronous report, use this default without asking unless the user or a standing instruction specifies another arrangement. Tell the maintainer to reply in their own chat. Continue without waiting.

For other contacts, including clarification requests, bug reports and work assignments, ask the user to choose whether the recipient should send the reply back to the sending chat and the sender should wait for it, or answer the user in the recipient's own chat without waiting in the sending chat. If the request or an applicable standing instruction already specifies the reply destination and whether to wait, use that choice without asking again. Confirm only the missing choice, not an already authorized scope. Do not send until the reply arrangement is clear. For a task that forbids interactive questions, use an established arrangement; if none exists, record the missing choice and skip that contact.

Include the chosen reply destination in the message. To request a return, explicitly ask the recipient to send the answer to the sending chat and identify that chat. When receiving a request that explicitly asks for a return, send the answer there via `send_message_to_thread`; otherwise answer the user in your own chat. A successful send confirms delivery, not completion of the recipient's work. When the user chose to wait, keep the requested result pending until the answer arrives or report a concrete blocker; when the user chose the recipient's chat, confirm the handoff without waiting here.

## Update on the event

Update this single registry when the user appoints, creates, replaces or renames an owner, or when an attempted use reveals an outdated assignment. This is event-driven maintenance, not a background schedule. A normal task sent to an owner does not change their assignment.

After the authorized action, verify the resulting chat ID, host, project and title; update the entry before reporting completion. Keep the prior entry until a replacement is approved and verified.

If setting an initial title or renaming a chat fails, leaves the wrong title, or cannot be verified, tell the user promptly. Give the intended title, the observed title if available, the known reason and any manual step needed. Record the actual and expected titles separately and flag any uncertainty. Do not bypass the app's restriction or create a replacement solely to change the title. After a manual rename, verify the title and clear the resolved issue in the registry.

Preserve unrelated concurrent registry edits. Keep the registry's established local Git history, but do not append an archive of superseded assignments to the live list. If the registry cannot be saved, report that the change is not yet durably registered.

- Once the user finalizes a new appointment and you verify and record it, compare the appointed chat ID with the current chat ID before sending a notification. If they match, skip only the notification; still verify the assignment and update the registry. Otherwise, notify the appointed chat via `send_message_to_thread`. State the project and the scope of each new role in one message. Check the send result. Skip proposals and title-only changes.

## Migrate existing lists

When a relevant global or local `AGENTS.md`, `CLAUDE.md` or equivalent agent file already contains an owner roster, move the current assignments into the canonical registry and remove the replaced roster from that file. Retain a concise reference to this skill and the registry instead. This obligation also applies to a roster found while processing a request, without starting an unrelated filesystem-wide audit.

Retain ownership scopes in the registry. Preserve operational rules and historical evidence that is not a live roster in the original project files, outside the registry. When a source paragraph mixes an assignment with a project rule, move only the identity and ownership scope; leave the rule in place with a reference to the appropriate registry entry. Do not edit downloaded third-party instructions or integration source; report a duplicate there instead.

Before removing a source entry, verify that its project root, role, ownership scope, ID, host and assignment evidence were retained, and that project rules remain in the proper instruction files. If old lists disagree, preserve the competing assignment evidence in the unresolved field, inform the user and ask which assignment is current; do not resolve ownership by guessing from recency or title. Do not delete the source until the entry is safely represented. Commit the migration under the applicable repository rules and disclose any source that could not be updated.

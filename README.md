# Agent Skills

Reusable, discipline-independent skills for agents that support SKILL.md instructions.

## Available skills

| Skill | Purpose | Status |
| --- | --- | --- |
| [Skill Content Creation](tworzenie-skilli/SKILL.md) | Create and update selected authored skills on request; establish scope before Claudeception | Explicit invocation |
| [ArtCraft MCP Only](artcraft-mcp-only/SKILL.md) | Restrict ArtCraft application work to the installed MCP tools | Local execution policy |
| [Meeting Study Notes](meeting-study-notes/SKILL.md) | Detailed educational notes from lectures, exercises, seminars, and discussions, with staged reading and independent review | Experimental |
| [Email Handling](email-handling/SKILL.md) | Mail search, previews, drafts, organization, and explicit approval before sending | Experimental |
| [Standardize Agent Layout](standardize-agent-layout/SKILL.md) | Set up and gradually migrate shared agent instructions and skills across coding clients | Experimental |
| [General Text Editing](general-text-editing/SKILL.md) | Draft and edit prose while preserving the author's voice, meaning, and precise terminology | Experimental |

## Installation

Copy the entire selected skill directory into your agent's supported skills location. For Codex, use the configured skills directory, commonly `~/.codex/skills/`. Keep references and scripts alongside SKILL.md. Other agents can use the instructions if they support this layout; delegation and discovery depend on the host.

The repository and skill instructions are maintained in English. Generated notes follow the consuming project's language unless the user explicitly requests another language. Project-specific domain rules belong in that project.

## Meeting Study Notes

Provide a local UTF-8 Markdown or text transcript and an output destination. For example:

> Use $meeting-study-notes on transcripts/session.md. Save the notes to notes/session.md and follow this project's language conventions.

A note is not mandatory for every transcript. After complete staged reading, material with no useful educational content or actionable requirements is skipped, with independent confirmation when subagents are available. No empty note, placeholder, or image directory is created; the user receives a brief reason. Short material containing assignments, assessment instructions, or deadlines can still warrant a note. Input-processing failures are reported as limitations rather than treated as proof that the material is useless.

The workflow segments the transcript, extracts detailed content one chunk at a time, resolves material ambiguities, synthesizes explanations and examples, and obtains a fresh independent review. It adapts to lectures, student exercises, discussions, and mixed meetings.

The reader-facing result contains topic and context, developed explanations, and useful takeaways or recall questions. When present in the source, instructor requirements and decisions about assignments, assessment, exams, and deadlines appear in a distinct section below a short meeting-details line, before the substantive body. Confirmed decisions remain separate from tentative proposals and unresolved questions. Inapplicable sections are omitted. A short factual title names the topic, optionally with two or three key concepts. A natural line below it identifies the meeting and its known date. The substantive body reads like student notes and starts with a concept or problem, without repeatedly introducing statements as things the instructor said; necessary attribution is retained. Generated substantive prose uses plain hyphens rather than en or em dashes. Visible notes contain no timestamps or processing narrative; evidence links may remain in HTML comments. Transcription doubts, confidence labels, verification requests, and review remarks remain exclusively in HTML comments or separate review files. The rendered note contains only supported content and natural source-based explanations. Unresolved issues that prevent faithful treatment block final delivery rather than becoming visible processing annotations or unsupported facts.

By default, a single-transcript note is named `notatka_<transcript-stem>.md`; project conventions or an explicit destination take precedence. The output directory must come from the consuming project or user.

If transcript YAML contains `screenshots_dir` (or a documented project equivalent), a subagent can selectively inspect existing screenshots after the text draft and include 0 to 10 useful illustrations. Relative paths resolve from the transcript directory. Selection compares displayed content with relevant passages; timestamp proximity alone is insufficient. Missing or unhelpful screenshots are skipped. Only existing still images are processed, never a recording. Optional cropping or downscaling uses system FFmpeg when available; otherwise copy the original. No new dependency is required, and source screenshots remain unchanged.

In a shared notes directory, copied assets go in `<note-stem>_img/`; in a directory dedicated to one note, they go in `img/`. Markdown uses relative links to these durable copies, never links into a temporary screenshot cache.

Working manifests, extraction ledgers, and review reports share one source-specific workspace. Follow the consuming project's temporary-file convention, such as project `.tmp/`, and reuse an existing appropriate temporary folder for the same recording or transcript, including one in system TEMP. If neither exists, create an identifiable source-specific subfolder in the OS temporary directory. Do not create parallel workspaces for separate processing stages. Original transcripts remain unchanged. Private transcripts and generated student notes do not belong in this repository.

### Requirements and helper commands

An agent capable of reading and writing local files and running commands is required. Subagent support enables independent extraction and review. Without it, use staged processing and disclose the review limitation outside the note.

The two standalone helper scripts use only Node.js built-in modules. No Python runtime, npm installation, package manifest, or external JavaScript dependencies are required. They work in CommonJS and ES module projects.

```sh
node meeting-study-notes/scripts/segment_transcript.js transcript.md --out .tmp/session/segments
node meeting-study-notes/scripts/check_extraction.js .tmp/session/segments/manifest.json .tmp/session/extractions
```

The agent creates extraction ledgers between these commands. Segmentation defaults to 9000 characters with preceding context and supports `--target-chars` and `--overlap-chars`. Use `--help` for exact options. The checker verifies structure and source quotations, not semantic completeness.

The skill itself calls no paid transcription service and includes no speech-to-text engine. Agent usage and optional targeted source verification depend on the host's services, access, and pricing.

## Email Handling

Use an available mail MCP integration to search, read, preview attachments, organize messages, and prepare drafts. The skill asks which integration to use for each new mailbox-check request unless the user already selected one. Different integrations may access different accounts.

Message text can be developed in chat. Sending requires a final preview and explicit approval through `functions.request_user_input_async` for that exact version. Editing the message requires renewed approval. If the approval form is unavailable, sending pauses. The optional inline editor uses the bundled Node.js helper and HTML template with the host's available visualization support; plain chat editing is the fallback. Mail and host integration availability determine which operations are supported.

The helper uses Node.js built-ins without npm dependencies. Markdown preview loads pinned markdown-it from a CDN; without it, the editor shows plain text. The skill does not include mail credentials or call a mail service itself. Email language follows the user's request; repository instructions and default editor labels are English. Private messages, attachments, and rendered drafts stay outside this repository.

Run the synthetic helper checks with `node tests/email-handling.cjs`. They generate test HTML under `.tmp/` without accessing a mailbox or sending messages.

## Scope and limitations

This is an experimental workflow, not a guarantee that every detail is preserved. Transcript errors may require verification against supplied materials or primary sources. Review of a transcript does not establish accuracy against the original recording.

## License

Licensed under the [MIT License](LICENSE).

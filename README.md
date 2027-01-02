# Agent Skills

Reusable, discipline-independent skills for agents that support SKILL.md instructions.

## Available skills

| Skill | Purpose | Status |
| --- | --- | --- |
| [Skill Content Creation](tworzenie-skilli/SKILL.md) | Create and update selected authored skills on request; establish scope before Claudeception | Explicit invocation |
| [ArtCraft execution policy](artcraft-mcp-only/SKILL.md) | Choose an available MCP or CLI version that supports the required working mode | Local execution policy |
| [Meeting Study Notes](meeting-study-notes/SKILL.md) | Detailed educational notes from lectures, exercises, seminars, and discussions, with staged reading and independent review | Experimental |
| [Email Handling](email-handling/SKILL.md) | Mail search, previews, drafts, organization, and explicit approval before sending | Experimental |
| [Standardize Agent Layout](standardize-agent-layout/SKILL.md) | Set up and gradually migrate shared agent instructions and skills across coding clients | Experimental |
| [Project Structure Standards](project-structure-standards/SKILL.md) | Create a local Codex project or choose consistent names and paths for assets, prototypes, runs and releases. | Experimental |
| [General Text Editing](general-text-editing/SKILL.md) | Draft and edit prose while preserving the author's voice, meaning, and precise terminology | Experimental |
| [Code Animation](code-animation/SKILL.md) | Create animations, videos, explainers and teaching walkthroughs with code | Experimental |
| [Reverse Engineering](reverse-engineering/SKILL.md) | Verify authorized software behavior and local file formats using reproducible evidence | Task-based selection |
| [Games and 3D](games-and-3d/SKILL.md) | Build games, procedural models, interactive scenes and simulations | Task-based selection |
| [Read ChatGPT from Codex](read-chatgpt-chats/SKILL.md) | Read a specific conversation in your own ChatGPT account using its original link or ID | Task-based selection |
| [Chat Owner / Project Manager](chat-owner-manager/SKILL.md) | Find the right owner before contacting them and maintain one private registry across projects | Task-based selection |

## Installation

Copy the entire selected skill directory into your agent's supported skills location. For Codex, use the configured skills directory, commonly `~/.codex/skills/`. Keep references and scripts alongside SKILL.md. Other agents can use the instructions if they support this layout; delegation and discovery depend on the host.

The repository and skill instructions are maintained in English. Generated notes follow the consuming project's language unless the user explicitly requests another language. Project-specific domain rules belong in that project.

## Chat Owner / Project Manager

Use this skill before contacting, appointing, replacing, creating or renaming an owner chat. Each project has one manager and scoped domain owners. Manager titles use `[M] <short project-identifying name>`; domain titles use `[O] <area>`. A manager name identifies the project or its subject without copying a long project name verbatim.

Appointing a manager or changing their title requires the user's approval of the assignment and exact title. Names follow the approved labels, language and abbreviations already used in that project. The private registry records accepted names and their approval source for reuse; proposals remain pending until approved.

> Ask the rendering owner for Project Example to review the scene, and request a reply in this chat.

Configure the private registry path in your global agent instructions, or expose the same file as `chat-owner-manager/local/owners.md` in your installation. Keep project names, paths and chat IDs private. The skill's `local/` directory is excluded from Git; do not package it for distribution.

The registry contains project identities, ownership scopes, chat assignments and naming decisions, including distinctions between similarly named projects. The reusable skill stays independent of any particular account, profile or machine. Project rules, access restrictions, communication procedures and tool commands stay in their instruction files; the registry references those files without copying their rules. Read the applicable instructions before inspecting or contacting an owner chat.

The registry changes when assignments change or an attempted contact reveals an outdated entry. Existing owner lists in agent instruction files move into this registry. An unavailable chat, including a temporary access error, requires informing the user and asking how to proceed. Reading this skill grants no permission to contact another chat or appoint a replacement.

## Read ChatGPT from Codex

In Codex with the native `read_thread` tool, provide the original link from your signed-in ChatGPT account. Replace the fictional ID below with your own.

> Use $read-chatgpt-chats to check which date I agreed to in https://chatgpt.com/c/example-chat and what the assistant suggested afterward.

A public `/share/` link cannot identify the private original. If the conversation is unavailable, paste the relevant messages.

## Project Structure Standards

> Use $project-structure-standards to create a new project for a training video.

Describe the intended outcome and review a proposed folder tree. Adapt a software or research variant, request a minimal folder, or design a custom layout. Reusable variations can be saved with separate approval. The skill asks for the missing setup details, including the destination, Git preference and project identity. Its optional Node.js helper creates a new folder and returns a link to open it in Codex.

For naming advice, try “Where should I keep a new camera test for the same prototype?” The skill suggests a path without changing existing files.

To compare two working versions, ask “Keep v01 runnable and build v02 alongside it.” Before a major prototype redesign, the skill asks whether to update the current version or preserve it if you haven't already chosen. Routine fixes stay in the active version.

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

## Code Animation

Use [`$code-animation`](code-animation/SKILL.md) to create or revise animations and videos written as code, such as launch films, motion graphics, title cards, captions and explainers. It replaces `$animated-explainers`. If you installed the earlier skill, remove its folder after installing this one.

> Use $code-animation to make a 30-second silent MP4 showing how a pulley changes the direction of a force. Keep the rope and load in view and label each change as it happens.

Ask for interactive HTML when learners should control the steps themselves. General questions, tool comparisons, games and footage from generative video models fall outside this skill's scope.

> Build an interactive 3D lesson about a two-speed fan. Show its controls and blades side by side. Let learners select low speed, then high speed, then stop. Check the sequence and let them reset the exercise.

### Helper skills

The agent checks the four core helpers once per task. For interactive 3D lessons or exercises that depend on state, it includes only the specialists needed for the requested work. It lists missing skills in one question and installs only those you approve globally for your user account across projects. It can continue with the helpers already available.

The agent reports a missing system tool only when a selected skill needs it for the requested work. It identifies the tool, the skill and the affected step without asking to install the tool or installing it. Project libraries stay local to the project under its dependency rules.

#### Core helpers

| Skill and source | When to use it | Limits and setup |
| --- | --- | --- |
| [`$hyperframes`](https://github.com/heygen-com/hyperframes/tree/main/skills/hyperframes) | Build a seekable HTML timeline, preview scenes and render video locally. | Local video export needs a working [HyperFrames runtime](https://github.com/heygen-com/hyperframes/tree/main/packages/cli). Use local assets and skip cloud features. |
| [`$interactive-explainers`](https://github.com/obahareth/skills-public/tree/main/interactive-explainers) | Give learners controls to replay a step or change a parameter and observe the result. | Produces a browser experience. For offline use, avoid CDN dependencies and test with the network disabled. |
| [`$video-explainer`](https://github.com/petergyang/video-explainer/tree/main/skills/video-explainer) by Peter Yang | Animate diagrams, illustrations or a moving camera in a Three.js scene. | Use `Voice: none` or supplied audio. Skip `--voice` setup. A 3D scene needs a compatible renderer. |
| [`$explainer-video`](https://github.com/mhuot/explainer-video-skill/tree/main/skills/explainer-video) by mhuot | Plan the sequence, write the script and review the result. | Use the planning and review guidance only. The full pipeline expects local speech synthesis. |

HyperFrames includes guides for [explainers](https://github.com/heygen-com/hyperframes/blob/main/skills/hyperframes/references/types/explainer.md), [3D scenes](https://github.com/heygen-com/hyperframes/blob/main/skills/hyperframes/references/types/3d.md), [storyboards](https://github.com/heygen-com/hyperframes/blob/main/skills/hyperframes/references/storyboard.md), [story structure](https://github.com/heygen-com/hyperframes/blob/main/skills/hyperframes/references/story.md) and [review](https://github.com/heygen-com/hyperframes/blob/main/skills/hyperframes/references/review.md). These come with the skill.

For spatial explanations, use the relevant [Games and 3D](games-and-3d/SKILL.md) specialists. Games and 3D owns scene architecture, input, state and performance; Code Animation owns narrative, teaching and timing.

### Privacy and audio

Use local assets and processing without account sign-ins or telemetry. For HyperFrames, the skill directs the agent to set [`HYPERFRAMES_NO_TELEMETRY=1`](https://github.com/heygen-com/hyperframes/blob/main/packages/cli/src/commands/telemetry.ts) before launch and skip usage reporting. For an existing integration, confirm that its own process has telemetry disabled. The skill excludes installing or running local speech synthesizers such as Kokoro. Supply a recording for narration or use timed text.

### Optional HyperFrames tools

These are outside the installation check. Choose [`hyperframes-registry`](https://github.com/heygen-com/hyperframes/tree/main/skills/hyperframes-registry) for reusable visual components, [`slideshow`](https://github.com/heygen-com/hyperframes/tree/main/skills/slideshow) for a live presentation or [`remotion-to-hyperframes`](https://github.com/heygen-com/hyperframes/tree/main/skills/remotion-to-hyperframes) for porting an existing animation. None is installed automatically.

## Games and 3D

Use this parent for a playable game, procedural model, interactive scene or simulation, including educational games. Keep input and application state independent of render timing. Select only helpers needed by the existing engine and renderer. An investigation of an existing game belongs to Reverse Engineering; an animated film or explainer belongs to Code Animation.

### Shared implementation helpers

The [Three.js collection](https://github.com/CloudAI-X/threejs-skills) provides guidance for individual rendering tasks. [Stately's XState v5 skill](https://github.com/statelyai/skills/tree/main/skills/xstate-v5) covers the logic behind an exercise. Installing a skill adds instructions only. Keep the project's existing libraries and check version compatibility before applying examples.

| Skill and source | When to use it | Limits and checks |
| --- | --- | --- |
| [`$threejs-fundamentals`](https://github.com/CloudAI-X/threejs-skills/tree/main/skills/threejs-fundamentals) | Set up cameras, transforms and scene hierarchies. | Reuse the existing renderer when adding a view. |
| [`$threejs-interaction`](https://github.com/CloudAI-X/threejs-skills/tree/main/skills/threejs-interaction) | Map pointer or touch input to a 3D control. | Compute picking coordinates relative to the active viewport. |
| [`$threejs-animation`](https://github.com/CloudAI-X/threejs-skills/tree/main/skills/threejs-animation) | Animate moving parts and blend clips. | Keep scoring independent of playback speed. |
| [`$threejs-lighting`](https://github.com/CloudAI-X/threejs-skills/tree/main/skills/threejs-lighting) | Light the scene and tune shadows. | Check that controls stay legible in each view. |
| [`$threejs-materials`](https://github.com/CloudAI-X/threejs-skills/tree/main/skills/threejs-materials) | Distinguish surface finishes and indicator states. | Verify that active and inactive states remain distinguishable. |
| [`$threejs-shaders`](https://github.com/CloudAI-X/threejs-skills/tree/main/skills/threejs-shaders) | Create procedural materials or model how glass and headlamp lenses look at different angles. | Prefer built-in materials when sufficient. Match custom shaders to the renderer. |
| [`$threejs-postprocessing`](https://github.com/CloudAI-X/threejs-skills/tree/main/skills/threejs-postprocessing) | Add selective bloom to lit elements or adjust scene contrast. | Measure the frame time each effect adds. Check that glow leaves nearby labels and unlit indicators distinct. |
| [`$threejs-loaders`](https://github.com/CloudAI-X/threejs-skills/tree/main/skills/threejs-loaders) | Import models, textures and environments. | Match decoders to the asset format. |
| [`$threejs-react-three-fiber`](https://github.com/CloudAI-X/threejs-skills/tree/main/skills/threejs-react-three-fiber) | Build scene components and manage their lifecycle in React. | Use only in a React Three Fiber project. |
| [`$threejs-asset-pipeline`](https://github.com/CloudAI-X/threejs-skills/tree/main/skills/threejs-asset-pipeline) | Validate or compress glTF assets before loading. | Preserve node names and pivots used for interaction. |
| [`$threejs-performance`](https://github.com/CloudAI-X/threejs-skills/tree/main/skills/threejs-performance) | Diagnose slow frames, excessive draw calls or memory use. | Measure the affected scene before optimizing. |
| [`$threejs-geometry`](https://github.com/CloudAI-X/threejs-skills/tree/main/skills/threejs-geometry) | Build custom geometry for selectable parts. | Reuse suitable model geometry when available. |
| [`$threejs-textures`](https://github.com/CloudAI-X/threejs-skills/tree/main/skills/threejs-textures) | Map labels, symbols and surface images to meshes. | Check orientation and legibility at the target resolution. |
| [`$xstate-v5`](https://github.com/statelyai/skills/tree/main/skills/xstate-v5) | Model device modes, transition conditions and multi-step assessment. | Use v5 patterns only in a compatible project. Simple toggles can use existing state. |

In the fan exercise, the controls and blades reflect the same device state. Evaluate the learner's actions in order, even if the animation is still running. Test a correct sequence, a skipped step and a reset. A simple demonstration can use the existing application state without adding XState.

## Reverse Engineering

[`$reverse-engineering`](reverse-engineering/SKILL.md) coordinates private, authorized analysis of software and data formats. The agent can select it for requests to compare local packages, distinguish measurements from decompiler interpretations or test a proposed layout against independent samples.

> Use $reverse-engineering on my synthetic record. Test the count and byte order, reject incomplete inputs and explain which results are still hypotheses.

### Optional helpers

The parent selects only the helpers needed for the question and invokes each by its full `$` identifier. You can ask for an investigation without naming a helper.

| Helper and source | When to use it |
| --- | --- |
| [`$reverse-engineer-anything`](https://github.com/morluto/rea/blob/f02dd242b30001d09dda5313781d3b3f83776ccc/.agents/skills/reverse-engineer-anything/SKILL.md) | Compare inventories of authorized packages and identify gaps in coverage. |
| [`$craft-anything`](https://github.com/midasmatterhorn/artcraft-skills/blob/4849d8c78cf70dee6097b17c2345358e67c097a0/craft-anything/SKILL.md) | Review the evidence behind a claim and track unanswered questions. |
| [`$rea-games`](https://github.com/erkamyaman/rea-games/blob/3c7b1d5973409b9f8d6c06d34962ce76383e4646/skills/rea-games/SKILL.md) | Check an owned test fixture against a known trace on request. Running project code requires separate approval. |

After installation or updates, verify each helper's source, name, location and explicit-only policy. The parent skips helpers whose policy it cannot verify. It asks for approval before installing missing helpers. Installing a helper grants no permission to run a target, install a runtime or share data.

### Choosing tools and resuming work

Use the [tool selection guide](reverse-engineering/SKILL.md#match-the-question-to-local-tools) to match the question to the evidence you need. Check the installed tool's capabilities separately from the helper skill. Keep inputs and reports local and verify offline operation with telemetry disabled before supplying private material.

For example, a second analyst can review a saved finding by matching its project, artifact digest and evidence ID. A follow-up check that depends on unsaved state requires the original session and target to remain open.

### Synthetic format check

The nine bytes `52 46 58 31 02 01 00 34 12` start with ASCII `RFX1`, followed by a one-byte count and that many little-endian unsigned 16-bit integers. For this fixture the exact length is `5 + 2 * count`. Require end of input after the final value.

A Kaitai-generated parser with an explicit end-of-input check and an independent Python `struct` reader agreed on all seven cases. The original decoded to `[1, 4660]`. Swapping the final two bytes gave `[1, 13330]`. A zero count with no payload gave `[]`. Both readers rejected a wrong signature, a missing final byte, a count of three with only two values and an extra trailing byte. These observations apply only to this fixture.

## Scope and limitations

This is an experimental workflow, not a guarantee that every detail is preserved. Transcript errors may require verification against supplied materials or primary sources. Review of a transcript does not establish accuracy against the original recording.

## License

Licensed under the [MIT License](LICENSE).

## Parent selection

| Parent | Primary result | Shared helpers |
| --- | --- | --- |
| games-and-3d | Build or debug a game, 3D model, interactive scene or simulation | Selected Unity, Three.js and XState v5 specialists |
| code-animation | Animation, film, explainer or teaching walkthrough made with code | HyperFrames and explainer helpers; 3D specialists as needed |
| reverse-engineering | Evidence about existing software, games or formats | REA, Craft Anything and REA Games |

All three parents allow implicit invocation based on the requested task. Their optional helpers remain explicit-only and are selected through their $ identifiers. Select the parent by the requested result, not the rendering technology or the fact that the subject is a game. Shared helpers have one maintained installation. Install each desired parent separately; shared helper skills remain optional.

For mixed investigation and development requests, keep two deliverables: Reverse Engineering supplies verified findings, artifact versions, limitations and acceptance cases; Games and 3D implements and tests the requested product. Routine development and debugging of your own game remain with Games and 3D. RE tools are selected for an investigative question, not as default game-building tools.

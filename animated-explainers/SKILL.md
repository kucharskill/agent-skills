---
name: animated-explainers
description: Use when creating or revising an explanatory animation, short explainer video or interactive teaching walkthrough. Select by the communication or teaching deliverable. For building a game or general interactive 3D application, use games-and-3d; for investigating existing software, use reverse-engineering.
---

# Animated Explainers

## Choose helpers

Check the four core helpers once per task. For interactive 3D lessons or exercises with state-dependent steps, also select only the relevant specialists below. Check installed skills, including those hidden from implicit discovery. Match each identifier to its source.

If any core or selected specialist skills are missing, list **all of those missing skills together** and ask once per task which to install globally for the current user across projects. Install only explicitly approved skills. Continue with available resources while awaiting a reply or after a refusal. Skip the question when none are missing.

Once the user or the installation check confirms availability, explicitly invoke each relevant helper by its `$`-prefixed identifier and read its installed `SKILL.md`. Check the installed path, exact SKILL.md name, source and boolean `policy.allow_implicit_invocation: false` for every selected helper. If the policy is missing, conflicting or unverifiable, report the maintenance issue, leave that helper unused and continue unaffected work. Use only guidance that fits the requested output and the constraints below. Installation approval alone does not authorize production or additional dependencies.

### Core helpers

- [`$hyperframes`](https://github.com/heygen-com/hyperframes/tree/main/skills/hyperframes) for local HTML timelines and video rendering. Under `references/`, consult `types/explainer.md` for teaching, `types/3d.md` for spatial scenes, `story.md` for narrative, `storyboard.md` for shot planning and `review.md` for playback checks.
- [`$interactive-explainers`](https://github.com/obahareth/skills-public/tree/main/interactive-explainers) for an interactive HTML version when requested.
- [`$video-explainer`](https://github.com/petergyang/video-explainer/tree/main/skills/video-explainer) for motion graphics, illustrated animation or Three.js scenes. Set `Voice: none` to omit narration or supply an existing audio file.
- [`$explainer-video`](https://github.com/mhuot/explainer-video-skill/tree/main/skills/explainer-video) for production planning, scripting and quality checks only. Skip its setup and narration pipeline.

### Shared 3D implementation

For a spatial explanation, use only the relevant installed Three.js specialists through $games-and-3d when that parent is available. If it is not installed, read the needed installed specialist directly after checking its source and explicit-only policy; do not install another parent as a side effect. A teaching goal does not require Three.js: keep a simple HTML interaction or timeline when it explains the mechanism clearly.

This skill owns narrative, storyboards, scene timing, readable labels and learner feedback. $games-and-3d owns scene architecture, procedural models, input, application state and performance. An educational game belongs primarily to $games-and-3d; invoke this skill only for its explanation or lesson layer. Studying an existing game's implementation belongs to $reverse-engineering.

## Local production

Keep assets and processing local, without sign-ins or telemetry. Avoid adding packages when the existing stack supports the requested behavior.

Check system tools only for the steps needed from a selected skill. If a required tool is unavailable, briefly name the missing tool, the skill and the affected step. Do not ask about installation or install the tool, even through a helper's setup script. Continue any unaffected work. Keep project libraries local to the project and follow its dependency rules.

Use local rendering with no HeyGen login or cloud upload. Before starting HyperFrames, set `HYPERFRAMES_NO_TELEMETRY=1` for the process and its children. For an existing integration, verify that telemetry is disabled before use. Never run `events --skill`, opt into reporting or send usage statistics. Skip any workflow that cannot honor these limits.

Do not install or run local speech synthesizers, including Kokoro. Skip voice setup and model downloads. Use supplied narration or time the visuals and on-screen text for silent viewing.

## Make the explanation visible

1. Define what the viewer should understand or be able to do. Follow one concrete example from its initial state through each action to the visible result.
2. Animate the change that explains each step. Keep landmarks stable, place labels near their subjects and hold the result long enough to read. Use 3D when depth or viewpoint explains the action.
3. Check the actual output at playback speed and inspect key transitions. Verify the step order, label readability and timing. For interactive HTML, test the controls and reset state. Deliver the requested format and state any checks you could not perform.

---
name: animated-explainers
description: Use when the user asks to create or revise a short animated explainer video or animated HTML walkthrough that teaches a concept or shows a procedure step by step. Skip ordinary questions, tool research, planning alone, and animations or 3D simulations without an explicit teaching goal.
---

# Animated Explainers

## Choose helpers

Check all four identifiers against the installed skills once per task, even if only one seems relevant. If any are missing, list **all missing helpers together** and ask once which, if any, to install globally for the current user across projects. Install only the explicitly approved skills at that scope. Continue with available resources while awaiting a reply or after a refusal. Skip the question if all four are present.

These four helpers are configured for explicit invocation only (`policy.allow_implicit_invocation: false`). When the user confirms that a helper is installed, or the installation check confirms it, explicitly invoke the relevant helper by its `---
name: animated-explainers
description: Use when the user asks to create or revise a short animated explainer video or animated HTML walkthrough that teaches a concept or shows a procedure step by step. Skip ordinary questions, tool research, planning alone, and animations or 3D simulations without an explicit teaching goal.
---

# Animated Explainers

## Choose helpers

Check all four identifiers against the installed skills once per task, even if only one seems relevant. If any are missing, list **all missing helpers together** and ask once which, if any, to install globally for the current user across projects. Install only the explicitly approved skills at that scope. Continue with available resources while awaiting a reply or after a refusal. Skip the question if all four are present.

 identifier below and read its installed `SKILL.md`. Do not wait for implicit discovery. Installation approval alone does not request video production.

Read the installed `SKILL.md` of each helper you need. Match its source when names are similar. Apply only the parts that fit the requested output and the constraints below.

- [`$hyperframes`](https://github.com/heygen-com/hyperframes/tree/main/skills/hyperframes) for local HTML timelines and video rendering. Under `references/`, consult `types/explainer.md` for teaching, `types/3d.md` for spatial scenes, `story.md` for narrative, `storyboard.md` for shot planning and `review.md` for playback checks.
- [`$interactive-explainers`](https://github.com/obahareth/skills-public/tree/main/interactive-explainers) for an interactive HTML version when requested.
- [`$video-explainer`](https://github.com/petergyang/video-explainer/tree/main/skills/video-explainer) for motion graphics, illustrated animation or Three.js scenes. Set `Voice: none` to omit narration or supply an existing audio file.
- [`$explainer-video`](https://github.com/mhuot/explainer-video-skill/tree/main/skills/explainer-video) for production planning, scripting and quality checks only. Skip its setup and narration pipeline.

## Local production

Check system tools only for the steps needed from a selected skill. If a required tool is unavailable, briefly name the missing tool, the skill and the affected step. Do not ask about installation or install the tool, even through a helper's setup script. Continue any unaffected work. Keep project libraries local to the project and follow its dependency rules.

Use local rendering with no HeyGen login or cloud upload. Before starting HyperFrames, set `HYPERFRAMES_NO_TELEMETRY=1` for the process and its children. For an existing integration, verify that telemetry is disabled before use. Never run `events --skill`, opt into reporting or send usage statistics. Skip any workflow that cannot honor these limits.

Do not install or run local speech synthesizers, including Kokoro. Skip voice setup and model downloads. Use supplied narration or time the visuals and on-screen text for silent viewing.

## Make the explanation visible

1. Define what the viewer should understand or be able to do. Follow one concrete example from its initial state through each action to the visible result.
2. Animate the change that explains each step. Keep landmarks stable, place labels near their subjects and hold the result long enough to read. Use 3D when depth or viewpoint explains the action.
3. Check the actual output at playback speed and inspect key transitions. Verify the step order, label readability and timing. For interactive HTML, test the controls and reset state. Deliver the requested format and state any checks you could not perform.

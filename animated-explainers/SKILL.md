---
name: animated-explainers
description: Use when creating or revising an explanatory animation, short explainer video or interactive teaching walkthrough. Select by the communication or teaching deliverable. For building a game or general interactive 3D application, use games-and-3d; for investigating existing software, use reverse-engineering.
---

# Animated Explainers

## Choose helpers

Choose helpers by the requested output. Read only the instructions needed for that task. For example, an interactive HTML lesson can use `interactive-explainers` alone. For a rendered video, combine the relevant planning or animation guide with the renderer's instructions.

Follow the related skill links and reading instructions supplied by the active provider. If you opened this file locally, check the provider's `animated-explainers` entry for related skills. If a link is unavailable, look up the helper in the native catalog by name without the leading `$`. Use the source links below to distinguish similar names.

Read each selected helper before using it. Apply the local production rules below even when a helper recommends a different setup. If a helper is unavailable, continue with the available instructions and report any affected step. Do not prompt for or perform global installations as part of helper discovery.

### Core helpers

- `$hyperframes` ([source](https://github.com/heygen-com/hyperframes/tree/main/skills/hyperframes)) for local HTML timelines and video rendering. Under `references/`, consult `types/explainer.md` for teaching, `types/3d.md` for spatial scenes, `story.md` for narrative, `storyboard.md` for shot planning and `review.md` for playback checks.
- `$interactive-explainers` ([source](https://github.com/obahareth/skills-public/tree/main/interactive-explainers)) for an interactive HTML version when requested.
- `$video-explainer` ([source](https://github.com/petergyang/video-explainer/tree/main/skills/video-explainer)) for motion graphics, illustrated animation or Three.js scenes. Set `Voice: none` to omit narration or supply an existing audio file.
- `$explainer-video` ([source](https://github.com/mhuot/explainer-video-skill/tree/main/skills/explainer-video)) for production planning, scripting and quality checks only. Skip its setup and narration pipeline.

### Shared 3D implementation

For a spatial explanation, consult `games-and-3d` or the provider's 3D category. Follow the relevant specialist links from `threejs-fundamentals` or look up a specialist directly. Prefer a simple HTML interaction or timeline when it clearly explains the mechanism.

Use this skill for narrative, storyboards, scene timing, readable labels and learner feedback. Use `games-and-3d` for scene architecture, procedural models, input, application state and performance. For educational games, apply this skill only to the explanation or lesson. Use `reverse-engineering` to study an existing game's implementation.

## Local production

Keep assets and processing local, without sign-ins or telemetry. Avoid adding packages when the existing stack supports the requested behavior.

Check system tools only for the steps needed from a selected skill. If a required tool is unavailable, briefly name the missing tool, the skill and the affected step. Do not ask about installation or install the tool, even through a helper's setup script. Continue any unaffected work. Keep project libraries local to the project and follow its dependency rules.

Use local rendering with no HeyGen login or cloud upload. Before starting HyperFrames, set `HYPERFRAMES_NO_TELEMETRY=1` for the process and its children. For an existing integration, verify that telemetry is disabled before use. Never run `events --skill`, opt into reporting or send usage statistics. Skip any workflow that cannot honor these limits.

Do not install or run local speech synthesizers, including Kokoro. Skip voice setup and model downloads. Use supplied narration or time the visuals and on-screen text for silent viewing.

## Make the explanation visible

1. Define what the viewer should understand or be able to do. Follow one concrete example from its initial state through each action to the visible result.
2. Animate the change that explains each step. Keep landmarks stable, place labels near their subjects and hold the result long enough to read. Use 3D when depth or viewpoint explains the action.
3. Check the actual output at playback speed and inspect key transitions. Verify the step order, label readability and timing. For interactive HTML, test the controls and reset state. Deliver the requested format and state any checks you could not perform.

---
name: animated-explainers
description: Use when asked to create or revise a short animated explainer video, an animated HTML walkthrough or an interactive 3D simulation that teaches a concept or lets learners practice or demonstrate a procedure. Skip ordinary questions, tool research, planning alone and animations, games or simulations without an explicit teaching or assessment goal.
---

# Animated Explainers

## Choose helpers

Check the four core helpers once per task. For interactive 3D lessons or exercises with state-dependent steps, also select only the relevant specialists below. Check installed skills, including those hidden from implicit discovery. Match each identifier to its source.

If any core or selected specialist skills are missing, list **all of those missing skills together** and ask once per task which to install globally for the current user across projects. Install only explicitly approved skills. Continue with available resources while awaiting a reply or after a refusal. Skip the question when none are missing.

Once the user or the installation check confirms availability, explicitly invoke each relevant helper by its `$`-prefixed identifier and read its installed `SKILL.md`. For helpers with `policy.allow_implicit_invocation: false`, check the installed path directly. Use only guidance that fits the requested output and the constraints below. Installation approval alone does not authorize production or additional dependencies.

### Core helpers

- [`$hyperframes`](https://github.com/heygen-com/hyperframes/tree/main/skills/hyperframes) for local HTML timelines and video rendering. Under `references/`, consult `types/explainer.md` for teaching, `types/3d.md` for spatial scenes, `story.md` for narrative, `storyboard.md` for shot planning and `review.md` for playback checks.
- [`$interactive-explainers`](https://github.com/obahareth/skills-public/tree/main/interactive-explainers) for an interactive HTML version when requested.
- [`$video-explainer`](https://github.com/petergyang/video-explainer/tree/main/skills/video-explainer) for motion graphics, illustrated animation or Three.js scenes. Set `Voice: none` to omit narration or supply an existing audio file.
- [`$explainer-video`](https://github.com/mhuot/explainer-video-skill/tree/main/skills/explainer-video) for production planning, scripting and quality checks only. Skip its setup and narration pipeline.

### Specialists for interactive lessons

For a Three.js scene, select from [CloudAI-X/threejs-skills](https://github.com/CloudAI-X/threejs-skills/tree/main/skills) by the work required. Respect the project's renderer and installed versions.

- Use `$threejs-fundamentals` for scene setup, cameras and transforms, `$threejs-geometry` for custom meshes and `$threejs-textures` for image maps and UVs.
- Use `$threejs-interaction` for picking and controls, `$threejs-animation` for motion, `$threejs-lighting` for illumination and shadows and `$threejs-materials` for surface properties and indicators.
- Use `$threejs-shaders` for procedural surfaces or custom glass and headlamp lens effects when built-in materials fall short.
- Use `$threejs-postprocessing` for selective bloom or contrast adjustments. Compare frame times with and without each effect and keep labels and indicator states legible.
- Use `$threejs-loaders` to import models, `$threejs-asset-pipeline` to validate or optimize glTF assets and `$threejs-performance` to investigate measured bottlenecks.
- Use `$threejs-react-three-fiber` only for a React Three Fiber implementation. Keep plain Three.js projects free of React dependencies.

Use [`$xstate-v5`](https://github.com/statelyai/skills/tree/main/skills/xstate-v5) for device modes, guarded transitions or sequence assessment when XState v5 fits the project. Check the installed major version first. Keep simple toggles in existing application state.

Drive all views of a device from one state model. Evaluate learner actions in memory against the exercise rules independently of animation timing. Check a valid attempt, an incomplete or out-of-order attempt and a reset. Verify that controls, indicators and feedback agree across views.

## Local production

Keep assets and processing local, without sign-ins or telemetry. Avoid adding packages when the existing stack supports the requested behavior.

Check system tools only for the steps needed from a selected skill. If a required tool is unavailable, briefly name the missing tool, the skill and the affected step. Do not ask about installation or install the tool, even through a helper's setup script. Continue any unaffected work. Keep project libraries local to the project and follow its dependency rules.

Use local rendering with no HeyGen login or cloud upload. Before starting HyperFrames, set `HYPERFRAMES_NO_TELEMETRY=1` for the process and its children. For an existing integration, verify that telemetry is disabled before use. Never run `events --skill`, opt into reporting or send usage statistics. Skip any workflow that cannot honor these limits.

Do not install or run local speech synthesizers, including Kokoro. Skip voice setup and model downloads. Use supplied narration or time the visuals and on-screen text for silent viewing.

## Make the explanation visible

1. Define what the viewer should understand or be able to do. Follow one concrete example from its initial state through each action to the visible result.
2. Animate the change that explains each step. Keep landmarks stable, place labels near their subjects and hold the result long enough to read. Use 3D when depth or viewpoint explains the action.
3. Check the actual output at playback speed and inspect key transitions. Verify the step order, label readability and timing. For interactive HTML, test the controls and reset state. Deliver the requested format and state any checks you could not perform.

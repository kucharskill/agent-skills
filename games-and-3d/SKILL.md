---
name: games-and-3d
description: Build, revise and debug games, 3D models, interactive scenes and simulations, including educational games. Covers gameplay, geometry, input, state and performance in the project's engine. Route investigation of existing software artifacts or undocumented formats to reverse-engineering, and explanation-led films to animated-explainers.
---

# Games and 3D

## Route by the requested result

Build the requested playable or interactive artifact using the project's existing engine and renderer. Establish the target platform, input methods, expected interactions and acceptance criteria from the request and current project. Do not select Three.js solely because this skill lists it.

Use $animated-explainers for a narrative, storyboard, explainer film or teaching layer. Use $reverse-engineering for evidence about an existing application, game or file format. A request to build does not authorize inspecting another product, and inspection does not authorize rebuilding it. Mixed tasks can use more than one parent with a clear deliverable for each.

The deliverable here is working game code, a model, scene or simulation and its checks. Development and debugging of the user's own project remain here. When implementation depends on an investigation, consume the RE report with its artifact versions, uncertainty and acceptance cases; do not treat an unverified hypothesis as a production requirement. Keep investigation and implementation as separate work items.

## Choose specialists

Read the relevant guides before acting. Follow the active provider's related skill links, including those in the engine or asset guide. If you opened this file locally, check the provider's `games-and-3d` entry. If a link is unavailable, look up the exact name without the leading `$` in the native catalog. If a guide is missing, report the affected step and continue independent work. Do not prompt for global installations or add dependencies during discovery.

Use the project's existing tools. Reserve REA, Craft Anything, REA Games and binary analysis for a separate investigation with a defined question.

### Three.js and application state

Start with $threejs-fundamentals for the scene, camera, transforms and lifecycle. Select specialists for the task from its related skills (CloudAI-X/threejs-skills). For example:

- For imported assets, use $threejs-loaders and validate the assets with $threejs-asset-pipeline.
- For picking and controls, use $threejs-interaction. Use $threejs-react-three-fiber only for an existing or explicitly requested React Three Fiber stack.
- Measure bottlenecks with $threejs-performance before adding effects or optimizing geometry.

Use $xstate-v5 from statelyai/skills for guarded transitions or complex sequences when XState v5 fits the project. Keep simple state in the existing model.

## Unity projects

Use $unity-cli for project operations, builds, tests and CLI discovery. Select $unity-pipeline for an authorized running Editor or development Player, $unity-package-management for UPM, and $fix-3d-physics-collisions for PhysX collisions, triggers or raycasts. Check the required Editor version before diagnosing physics.

Prefer the official Unity CLI where it supports the operation. Follow applicable CLI and MCP selection rules. Verify the target project and Editor before live operations. Reading a guide does not authorize installing com.unity.pipeline, an Editor, UPM packages or MCP integrations, or changing another project. Report missing prerequisites and continue independent work within existing authorization.

## Blender assets

Start with $blender-core from EL4CTEO/blender-skills to check the environment and select the next stage. Follow its specialist links for modeling, materials, animation and rendering. For game delivery, check budgets with $blender-game-optimization, inspect the mesh with $blender-asset-qa and verify the exported asset with $blender-export-pipelines. Keep helpers on the same source revision.

Use the existing Blender through `chub blender --background`, calling a specialist's Python script or importing its `run()` inside Blender's bpy environment. Before importing helpers in your own process, set `sys.dont_write_bytecode = True` to avoid writing __pycache__ into installed skill directories; preserve any existing cache and leave upstream files unchanged. The optional host runner expects one executable path, not the command string `chub blender`; do not let auto-discovery choose a different installation. Separate processes do not share unsaved state: save and pass the working .blend between stages. Run export reimport checks in a separate disposable process because they replace its scene.

Check the tool's JSON as well as the process exit code: `ok` means execution completed; `pass` is the check result. Budget presets and memory or draw-call estimates are guidance, not project limits or engine profiling. Static LOD checks do not validate rigs or morph targets. The audited sample covered procedural geometry, static LOD, asset QA and a static GLB round trip; it did not establish animation, rig, FBX/USD or GPU-render compatibility. Review-shot PNGs require a working rendering backend even without a window. Verify only the capabilities needed for the requested deliverable and state remaining gaps.

Preserve upstream files. This route does not require installing a Blender MCP, wrapper, another Blender or any of the other package skills.

## Build and verify

1. Separate the state model from rendering and animation timing. Drive all views from the same authoritative state.
2. Keep moving parts separate from static geometry and identify their pivots and interaction targets. Keep generated geometry reproducible.
3. Implement input, reset and state feedback before visual polish. For assessment, evaluate actions against explicit rules independently of frame timing.
4. Check a valid interaction, an invalid or out-of-order action, reset and repeated use. Check camera changes, picking, resize, keyboard access and resource disposal where applicable.
5. Measure performance on the intended device or disclose the tested substitute. Add shaders, postprocessing or dependencies only when required by the agreed result. Report measured behavior and remaining limitations.

Keep private assets and processing local, respect project dependency rules and use available MCP operations where required. Installing a skill is not permission to execute a game, download models, sign in, upload assets or enable telemetry.

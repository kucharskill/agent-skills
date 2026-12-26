---
name: games-and-3d
description: Build, revise and debug games, 3D models, interactive scenes and simulations, including educational games. Covers gameplay, geometry, input, state and performance in the project's engine. Route investigation of existing software artifacts or undocumented formats to reverse-engineering, and explanation-led films to animated-explainers.
---

# Games and 3D

## Route by the requested result

Build the requested playable or interactive artifact using the project's existing engine and renderer. Establish the target platform, input methods, expected interactions and acceptance criteria from the request and current project. Do not select Three.js solely because this skill lists it.

Use $animated-explainers for a narrative, storyboard, explainer film or teaching layer. Use $reverse-engineering for evidence about an existing application, game or file format. A request to build does not authorize inspecting another product, and inspection does not authorize rebuilding it. Mixed tasks can use more than one parent with a clear deliverable for each.

The deliverable here is working game code, a model, scene or simulation and its checks. Development and debugging of the user's own project remain here. When implementation depends on an investigation, consume the RE report with its artifact versions, uncertainty and acceptance cases; do not treat an unverified hypothesis as a production requirement. Keep investigation and implementation as separate work items.

## Select installed specialists

Select only helpers required for the current work. Check each selected helper's installed path, SKILL.md name, source and agents/openai.yaml boolean policy.allow_implicit_invocation: false. Explicitly invoke its full $ identifier and read its instructions. Missing or conflicting policy is a maintenance issue; leave that helper unused and continue unaffected work. List all selected missing skills together once and request installation only when not already authorized. Do not install other skills or project dependencies as a side effect.

Use the project's engine, renderer, model and asset tools for implementation. REA, Craft Anything, REA Games and binary-analysis helpers are not game-development defaults; route a concrete investigation to $reverse-engineering. Select tools by the requested result rather than the presence of the word "game" or "3D" in a tool name.

For plain Three.js, choose from CloudAI-X/threejs-skills, skills/<identifier>:

- $threejs-fundamentals: scene, camera, transforms and lifecycle.
- $threejs-geometry: procedural meshes, topology and reusable components.
- $threejs-materials and $threejs-textures: surface response, UVs and image maps.
- $threejs-lighting: lighting, shadow budgets and visible indicators.
- $threejs-interaction: picking, input and accessible controls.
- $threejs-animation: transitions and moving components.
- $threejs-shaders: effects that built-in materials cannot express.
- $threejs-postprocessing: measured effects with readable controls and labels.
- $threejs-loaders and $threejs-asset-pipeline: requested asset import and validation.
- $threejs-performance: measured CPU, GPU and memory bottlenecks.
- $threejs-react-three-fiber: only an existing or explicitly requested React Three Fiber stack.

Use $xstate-v5 from statelyai/skills, skills/xstate-v5, for guarded transitions or complex sequences when XState v5 fits the project. Keep simple state in the existing model; the skill does not require adding XState. Shared specialists remain shared installations, not copies owned by each parent.

## Unity projects

When Unity is the project's existing or requested engine, explicitly select only the installed specialists needed:

- $unity-cli for project operations, builds, tests and CLI discovery.
- $unity-pipeline for an authorized running Editor or development Player, scenes, C# evaluation and Play Mode.
- $unity-package-management for UPM package discovery and authorized changes.
- $fix-3d-physics-collisions for PhysX collisions, triggers and raycasts; check its required Editor version before use.

Prefer the official Unity CLI where it supports the needed operation. Follow the applicable global CLI/MCP selection rules for other routes. Verify the target project and Editor before operations that depend on a live session. Installing these skills does not authorize installing com.unity.pipeline, an Editor, UPM packages or MCP integrations, or changing another project. If a specialist requests a missing prerequisite, report the affected step and continue independent work within existing authorization. Keep upstream skill files unchanged and check their explicit-only policy as above.

## Blender assets

For Blender asset work, start with $blender-core from EL4CTEO/blender-skills to check the environment and choose the next stage. Explicitly invoke only the installed specialists needed:

- $blender-hardsurface-modeling for detailed mechanical forms and hard-surface meshes.
- $blender-pbr-materials for physically based material setup.
- $blender-retopology-uv for topology refinement and UV layouts.
- $blender-texture-baking for baking maps to delivery meshes.
- $blender-lighting-lookdev for lighting and material look development.
- $blender-camera-framing for camera placement and composition.
- $blender-rendering for render setup and output checks.
- $blender-animation for requested animation and motion checks.
- $blender-geometry-nodes for procedural graphs, socket checks and evaluated geometry.
- $blender-game-optimization for geometry budgets, optimization measurements and static LODs.
- $blender-export-pipelines for export and independent reimport checks.
- $blender-asset-qa for geometry, UV, material and delivery checks.

Use the existing Blender through `chub blender --background`, calling a specialist's Python script or importing its `run()` inside Blender's bpy environment. Before importing helpers in your own process, set `sys.dont_write_bytecode = True` to avoid writing __pycache__ into installed skill directories; preserve any existing cache and leave upstream files unchanged. The optional host runner expects one executable path, not the command string `chub blender`; do not let auto-discovery choose a different installation. Separate processes do not share unsaved state: save and pass the working .blend between stages. Run export reimport checks in a separate disposable process because they replace its scene.

Check the tool's JSON as well as the process exit code: `ok` means execution completed; `pass` is the check result. Budget presets and memory or draw-call estimates are guidance, not project limits or engine profiling. Static LOD checks do not validate rigs or morph targets. The audited sample covered procedural geometry, static LOD, asset QA and a static GLB round trip; it did not establish animation, rig, FBX/USD or GPU-render compatibility. Review-shot PNGs require a working rendering backend even without a window. Verify only the capabilities needed for the requested deliverable and state remaining gaps.

Keep the Blender helpers on the coordinated source version, use their explicit-only checks above and preserve upstream files. This route does not require installing a Blender MCP, wrapper, another Blender or any of the other package skills.

## Build and verify

1. Separate the state model from rendering and animation timing. Drive all views from the same authoritative state.
2. Keep moving parts separate from static geometry and identify their pivots and interaction targets. Keep generated geometry reproducible.
3. Implement input, reset and state feedback before visual polish. For assessment, evaluate actions against explicit rules independently of frame timing.
4. Check a valid interaction, an invalid or out-of-order action, reset and repeated use. Check camera changes, picking, resize, keyboard access and resource disposal where applicable.
5. Measure performance on the intended device or disclose the tested substitute. Add shaders, postprocessing or dependencies only when required by the agreed result. Report measured behavior and remaining limitations.

Keep private assets and processing local, respect project dependency rules and use available MCP operations where required. Installing a skill is not permission to execute a game, download models, sign in, upload assets or enable telemetry.

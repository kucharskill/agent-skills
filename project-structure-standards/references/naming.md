# Naming and placement

Follow existing project conventions and tool-required names first. Use these defaults for new work. A project keeps its name when the implementation changes.

## Choose a layout

**Basic** starts with `AGENTS.md` and `.tmp/`. Organize the actual work by subject, product or existing framework. A course can keep `materials/<course>/<lesson>/` and `analyses/`. A library can keep `src/` and `tests/`. Add a directory when there is a reason to use it.

**AYON-inspired** adds `assets/`, `prototypes/`, `runs/` and `releases/` to that base. It borrows the separation of task-specific work and versioned published products from [AYON Project Anatomy](https://help.ayon.app/help/articles/3815114-project-anatomy). The names, run numbering and technology folders below are local conventions. This layout requires no AYON installation. In a managed AYON project, its anatomy templates determine the actual paths.

## Choose a path by purpose

| What the user wants to keep | Relative pattern | Example |
| --- | --- | --- |
| A reusable source or asset | `assets/<category>/<name>.<ext>` | `assets/vehicles/city-bus.glb` |
| A distinct technical approach | `prototypes/<NNN>-<approach>/` | `prototypes/002-threejs/` |
| A file tied to one implementation | `prototypes/<id>/<tool-specific-path>` | `prototypes/002-threejs/src/renderer.js` |
| A retained trial of one approach | `runs/<id>/<YYYY-MM-DD>/<NNN>-<variant>/` | `runs/002-threejs/2026-03-08/001-night/` |
| A retained trial without a prototype | `runs/<YYYY-MM-DD>/<NNN>-<variant>/` | `runs/2026-03-08/001-slower-voice/` |
| A document or media revision for delivery | `releases/<product>/v<NN>/<file>` | `releases/intro/v02/intro.mp4` |
| Temporary work safe to discard | `.tmp/<task>/` | `.tmp/audio-check/` |

- Use short lowercase names with hyphens for new technical folders. Preserve original filenames, user-facing titles, required case and established tool paths. Avoid names that differ only by case.
- Use the next unused three-digit sequence within the parent. Keep the same prototype ID, including its slug, in both trees. Increase the run number for changed parameters or inputs. Reserve a new prototype ID for a distinct approach. Use the local date the trial began. Never renumber previous work.
- Keep a shared source in one place. Refer to it by a project-relative path. Put converted or tool-specific copies with their implementation. For saved comparisons, keep the relevant settings, prompt or seed and relative source references with the result. Single-use checks belong in `.tmp/`.
- Use the project's release convention first. For media and documents, separate numbered revisions from trials. For software with a declared public API, follow [Semantic Versioning](https://semver.org/) where adopted, for example `1.2.0-rc.1` then `1.2.0`. Keep existing tag or release hosting workflows. A new export alone does not establish a release. Preserve issued versions.

## Apply the distinction

- **Course materials.** Keep lecture sources grouped by course and lesson. Use a retained run only for a comparison worth revisiting. A routine note belongs with its lesson.
- **Driving simulation.** If the same engine supports Canvas and Three.js, keep both renderers inside the existing rendering module. An independent experiment with a different engine can use a separate prototype. Both can reference the same vehicle assets.
- **Video.** A switch from Blender to a generative workflow can justify `prototypes/003-generative-video/`. A different seed for the same shot gets another run under that ID. A reusable voice recording remains in `assets/audio/`. Only an approved export receives a release path.

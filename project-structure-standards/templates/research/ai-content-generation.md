# AI content evaluation

Use when comparing generated samples across models or settings. If the goal is a single finished work, consider grouping by production stage instead.

- scenarios/ for prompts, inputs and samples grouped by case
- docs/tests/ for settings, dates and links to evidence
- docs/comparisons/ for conclusions across cases

Add tools/ for reusable workflows and docs/samples/ for individual ratings only as needed. For a series, keep shared references at scenarios/<series>/references/ and each episode's prompts and decisions in 01-<episode>/episode.md under the series. Create generations/ inside the episode on the first retained attempt. Link each result to its inputs and settings.

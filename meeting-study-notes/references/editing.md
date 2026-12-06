---
title: "Integrated Prose Editing"
doc_type: instruction
status: experimental
---

# Use $general-text-editing

Locate `$general-text-editing` through the current environment's skill listing or configured skill directories, then actually read its installed `SKILL.md` and apply its rules in this task. The invocation marker alone does not complete this step. Do not assume an operating system, profile path, or development checkout.

If absent, installing this dependency is an explicitly authorized part of this workflow and needs no additional user approval. Install only the skill at https://github.com/kucharskill/agent-skills/tree/main/general-text-editing into the host's appropriate skills directory. Prefer an available skill installer with `--repo kucharskill/agent-skills --path general-text-editing` and the appropriate destination; let the installer select its supported retrieval method. Do not overwrite an existing installation, copy it into this skill, or clone the whole repository into the skills directory. Read the installed file immediately, rather than relying on future discovery. If installation actually fails, report the limitation outside the note and do not claim that this editing step was completed.

## Apply within the note workflow

Apply `$general-text-editing` as a light, integrated pass after synthesis and illustration integration, before fresh independent review. Recheck content changed by any later editing before final delivery. Do not turn the note into a sequence of drafts or insert editing reports into it.

The source-fidelity, completeness, and output rules of meeting-study-notes govern the resulting note:

- Preserve useful key takeaways and recall questions; generic removal of routine summaries must not remove educationally useful synthesis.
- Keep gap flags and editing reports outside visible prose, in valid HTML comments or files in the shared working directory selected under SKILL.md, following the existing uncertainty and final-delivery rules.
- Use only supplied source content. Helpers must not add facts, opinions, author reactions, examples, or details from model knowledge or the internet. Contextual recognition of an obvious speech-recognition error may use general or domain knowledge under section 2 of SKILL.md; this restores the utterance rather than supplementing its content.
- Preserve terminology, attribution, substantive negations, informative distinctions, conditions and assessment requirements, YAML metadata, links, and evidence comments. Across the entire visible note, the author must check whether negative sentences, qualifications, and scope comments add information beyond neighboring sentences. Remove redundant repetitions and rhetorical denials; retain negations expressing a substantive prohibition, exception, condition, or distinction. Do not shorten away explanations or examples for style alone.

The supplementary helpers named by general-text-editing remain optional and follow its own selection and installation contract. Authorization to install general-text-editing does not authorize installing those helpers automatically. Do not duplicate their instructions here.

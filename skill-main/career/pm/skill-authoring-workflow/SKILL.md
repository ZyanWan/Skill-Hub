---
name: skill-authoring-workflow
description: Turn raw PM content into a compliant, publish-ready skill by choosing build/add paths, running conformance checks, and updating docs before commit.
type: workflow
---

## Purpose

Create or update PM skills without chaos. This workflow turns rough notes, workshop content, or half-baked prompt dumps into compliant `skills/<skill-name>/SKILL.md` assets that actually pass validation and belong in this repo.

Use it when you want to ship a new skill without "looks good to me" roulette.

## Key Concepts

### Dogfood First

Use repo-native tools and standards before inventing a custom process:
- **find-a-skill** ??Search for existing skills by keyword
- **add-a-skill** ??Generate skill from source content
- **build-a-skill** ??Guided wizard for skill creation
- **test-a-skill** ??Validate skill structure and metadata
- **check-skill-metadata** ??Verify frontmatter compliance

### Pick the Right Creation Path

- **Guided wizard (`build-a-skill.sh`)**: Best when you have an idea but not final prose.
- **Content-first generator (`add-a-skill.sh`)**: Best when you already have source content.
- **Manual edit + validate**: Best for tightening an existing skill.

### Definition of Done (No Exceptions)

A skill is done only when:
1. Frontmatter is valid (`name`, `description`, `type`)
2. Section order is compliant
3. Metadata limits are respected (`name` <= 64 chars, `description` <= 200 chars)
4. Cross-references resolve
5. README catalog counts and tables are updated (if adding/removing skills)

### Facilitation Source of Truth

When running this workflow as a guided conversation, use [`workshop-facilitation`](./_protocols/facilitation.md) as the interaction protocol.

It defines:
- session heads-up + entry mode (Guided, Context dump, Best guess)
- one-question turns with plain-language prompts
- progress labels (for example, Context Qx/8 and Scoring Qx/5)
- interruption handling and pause/resume behavior
- numbered recommendations at decision points
- quick-select numbered response options for regular questions (include `Other (specify)` when useful)

This file defines the workflow sequence and domain-specific outputs. If there is a conflict, follow this file's workflow logic.

## Application

### Phase 1: Preflight (Avoid Duplicate Work)

1. Search for overlapping skills using the find-a-skill utility
2. Decide type:
- **Component**: one artifact/template
- **Interactive**: 3-5 adaptive questions + numbered options
- **Workflow**: multi-phase orchestration

### Phase 2: Generate Draft

If you have source material, use the add-a-skill utility.

If you want guided prompts, use the build-a-skill wizard.

### Phase 3: Tighten the Skill

Manually review for:
- Clear "when to use" guidance
- One concrete example
- One explicit anti-pattern
- No filler or vague consultant-speak

### Phase 4: Validate Hard

Run strict checks before thinking about commit:
- Use test-a-skill with smoke flag for structural validation
- Use check-skill-metadata for frontmatter compliance

### Phase 5: Integrate with Repo Docs

If this is a new skill:
1. Add it to the correct README category table
2. Update skill totals and category counts
3. Verify link paths resolve

### Phase 6: Optional Packaging

Use the zip-a-skill utility to package for distribution:
- Package a single skill by name
- Package all skills of a specific type
- Use curated starter presets for common use cases

## Examples

### Example: Turn Workshop Notes into a Skill

Input: Your research notes or workshop content
Goal: New interactive advisor

Steps:
1. Use add-a-skill utility with your source content
2. Run test-a-skill with smoke flag for validation
3. Run check-skill-metadata for frontmatter compliance

Expected result:
- New skill folder exists
- Skill passes structural and metadata checks
- README catalog entry added/updated

### Anti-Pattern Example

"We wrote a cool skill, skipped validation, forgot README counts, and shipped anyway."

Result:
- Broken references
- Inconsistent catalog numbers
- Confusion for contributors and users

## Common Pitfalls

- Shipping vibes, not standards.
- Choosing `workflow` when the task is really a component template.
- Bloated descriptions that exceed upload limits.
- Forgetting to update README counts after adding a skill.
- Treating generated output as final without review.

## References

### Related Skills
- [`workshop-facilitation`](./_protocols/facilitation.md) ??Facilitation protocol for guided workflows

### Repo Documentation
- Project README for skill catalog and counts
- AGENTS.md for repository guidelines
- Project guidelines file for AI assistant instructions
- Building PM Skills documentation
- Add-a-Skill Utility Guide

### Utilities
- find-a-skill ??Search for existing skills
- add-a-skill ??Generate skill from content
- build-a-skill ??Guided skill creation wizard
- test-a-skill ??Validate skill structure
- check-skill-metadata ??Verify frontmatter compliance
- zip-a-skill ??Package skills for distribution

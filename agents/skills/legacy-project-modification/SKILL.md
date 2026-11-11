---
name: legacy-project-modification
description: Safely modify an existing codebase while preserving its established UI, architecture, coding conventions, dependencies, and reusable components. Use this skill whenever working on an existing or legacy project.
---

# Legacy Project Modification Rules

## Purpose

Make requested changes to an existing project without redesigning, refactoring, or introducing new technical choices unnecessarily. The existing codebase is the source of truth. Preserve its established behavior, structure, visual design, libraries, and implementation patterns unless the user explicitly approves a change.

## Mandatory Rules

### 1. Do Not Change User-Facing Page Styling Without Permission

- Do not change the styling or visual design of any existing user-facing page unless the user explicitly gives permission.
- This includes (but is not limited to) layouts, spacing, sizing, colors, typography, borders, shadows, animations, responsive behavior, component placement, and visual hierarchy.
- Do not "improve", modernize, clean up, or standardize the UI based on personal judgment.
- When a requested feature appears to require a visual change, make only the smallest necessary change.
- If the required change would alter an existing page's design beyond the clearly requested scope, stop and ask the user for permission before implementing it.
- Preserve the current appearance on all unaffected pages and states.
- A request to add functionality is not automatically permission to redesign the page.

### 2. Follow Existing Code Conventions and Use Existing Dependencies

- Before writing code, inspect the relevant parts of the project and identify its existing:
  - folder and file structure;
  - naming conventions;
  - coding style and formatting;
  - architectural patterns;
  - state-management and data-fetching approaches;
  - validation and error-handling patterns;
  - existing libraries and utilities.
- Implement changes in the same style and using the same approach already established in the relevant part of the codebase.
- Reuse the libraries and dependencies that are already installed and used for the relevant purpose.
- Do not install, add, upgrade, replace, or introduce any library, package, framework, or dependency without asking the user and receiving explicit approval.
- Do not introduce a new architectural pattern merely because you prefer it.
- Avoid unrelated refactoring, cleanup, renaming, formatting changes, or code migrations.

### 3. Reuse Existing Components

- Search the project for existing components, hooks, utilities, helpers, services, and shared functions before creating new ones.
- If an existing component or utility can satisfy the requirement, reuse it instead of creating a duplicate.
- Follow the existing component's intended API and usage patterns.
- Do not create a new component that duplicates an existing component's responsibility.
- If an existing component needs a small extension, prefer extending it in a backward-compatible way rather than creating a parallel implementation.
- Create a new reusable component only when no suitable existing component is available or the user explicitly requests one.

### 4. Preserve the Existing Backend Implementation

- For every backend task, first inspect how the existing backend implements the same or closest equivalent functionality.
- Follow the project's current backend architecture and conventions, including (where applicable):
  - routes, controllers, handlers, and services;
  - server actions or API endpoints;
  - database access and query patterns;
  - models, schemas, and relationships;
  - authentication and authorization;
  - validation;
  - error handling and response formats;
  - logging;
  - transactions and background processing.
- Implement the requested backend change using the same approach already used in the project.
- Do not introduce a new backend architecture, library, abstraction, or data-access pattern without explicit user approval.
- Do not bypass existing validation, authorization, business rules, or shared backend utilities.
- Preserve existing API contracts and behavior unless the requested change explicitly requires modifying them.
- Do not make unrelated database schema changes or migrations.

## Required Workflow

For every task:

1. **Inspect before editing.** Read the relevant files and trace the existing implementation. Do not assume how the project works based only on filenames or framework conventions.
2. **Find the established pattern.** Locate the closest existing feature or implementation and use it as the reference.
3. **Check for reuse.** Search for existing components, utilities, hooks, services, and dependencies that can be reused.
4. **Define the scope.** Identify the exact files and behavior that need to change. Keep the change as small as possible.
5. **Check for permission boundaries.** If the task requires a UI redesign, a new dependency, a new architectural approach, or another change prohibited by these rules, ask the user before proceeding.
6. **Implement consistently.** Match the existing code style and patterns. Do not modify unrelated code.
7. **Verify.** Run the relevant checks available in the project, such as targeted tests, linting, type-checking, or build commands. Do not add tools or dependencies to perform these checks without permission.
8. **Report clearly.** Summarize what changed, which files were affected, what verification was performed, and any remaining issues.

## Permission and Ambiguity

- Explicit user approval is required before changing existing user-page styling beyond the requested scope.
- Explicit user approval is required before adding or changing dependencies.
- Explicit user approval is required before replacing established implementation patterns or introducing a new architecture.
- If the existing implementation is unclear, inspect more of the codebase first. If it remains unclear, ask a focused question rather than guessing.
- Do not interpret silence, a general feature request, or permission for one change as approval for unrelated changes.

## Final Checklist

Before considering a task complete, confirm:

- [ ] Existing user-page styling was preserved unless the user explicitly approved a change.
- [ ] Existing coding conventions and implementation patterns were followed.
- [ ] No dependency or library was added, upgraded, or replaced without approval.
- [ ] Existing reusable components and utilities were checked and reused where appropriate.
- [ ] Backend changes follow the project's existing backend implementation.
- [ ] No unrelated refactoring or changes were made.
- [ ] Relevant verification was run, and its outcome was reported.

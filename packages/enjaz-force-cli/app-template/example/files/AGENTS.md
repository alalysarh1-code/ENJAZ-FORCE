## Base documentation

- Getting started:
  - https://docs.enjaz-force.com/developers/extend/apps/getting-started/quick-start.md
  - https://docs.enjaz-force.com/developers/extend/apps/getting-started/concepts.md
  - https://docs.enjaz-force.com/developers/extend/apps/getting-started/project-structure.md
  - https://docs.enjaz-force.com/developers/extend/apps/getting-started/local-server.md
  - https://docs.enjaz-force.com/developers/extend/apps/getting-started/scaffolding.md
  - https://docs.enjaz-force.com/developers/extend/apps/getting-started/troubleshooting.md
- Config:
  - https://docs.enjaz-force.com/developers/extend/apps/config/overview.md
  - https://docs.enjaz-force.com/developers/extend/apps/config/application.md
  - https://docs.enjaz-force.com/developers/extend/apps/config/roles.md
  - https://docs.enjaz-force.com/developers/extend/apps/config/install-hooks.md
  - https://docs.enjaz-force.com/developers/extend/apps/config/public-assets.md
- Data:
  - https://docs.enjaz-force.com/developers/extend/apps/data/overview.md
  - https://docs.enjaz-force.com/developers/extend/apps/data/objects.md
  - https://docs.enjaz-force.com/developers/extend/apps/data/extending-objects.md
  - https://docs.enjaz-force.com/developers/extend/apps/data/relations.md
- Logic:
  - https://docs.enjaz-force.com/developers/extend/apps/logic/overview.md
  - https://docs.enjaz-force.com/developers/extend/apps/logic/logic-functions.md
  - https://docs.enjaz-force.com/developers/extend/apps/logic/skills-and-agents.md
  - https://docs.enjaz-force.com/developers/extend/apps/logic/connections.md
- Layout:
  - https://docs.enjaz-force.com/developers/extend/apps/layout/overview.md
  - https://docs.enjaz-force.com/developers/extend/apps/layout/views.md
  - https://docs.enjaz-force.com/developers/extend/apps/layout/navigation-menu-items.md
  - https://docs.enjaz-force.com/developers/extend/apps/layout/page-layouts.md
  - https://docs.enjaz-force.com/developers/extend/apps/layout/front-components.md
  - https://docs.enjaz-force.com/developers/extend/apps/layout/command-menu-items.md
- Operations:
  - https://docs.enjaz-force.com/developers/extend/apps/operations/overview.md
  - https://docs.enjaz-force.com/developers/extend/apps/operations/cli.md
  - https://docs.enjaz-force.com/developers/extend/apps/operations/testing.md
  - https://docs.enjaz-force.com/developers/extend/apps/operations/publishing.md
- Rich app example: https://github.com/enjaz-force/enjaz-force/tree/main/packages/enjaz-force-apps/examples/postcard

## Front components

For front component work, follow the official `develop-app` skill when installed. Install the official skills with `npx skills add https://github.com/enjaz-force/enjaz-force/tree/agent-skills --skill '*'`. Apply these essentials even when no skills are installed:

- For every visible front component, use `enjaz-force-ui` components by default. Reuse an equivalent ENJAZ FORCE UI control before writing a custom control or adding another UI library. Plain HTML is appropriate for layout containers and content without an ENJAZ FORCE UI equivalent.
- Import from public family subpaths: `enjaz-force-ui/components/input` for `MainButton` and `LightButton`, `enjaz-force-ui/primitives/input` for foundational controls, `enjaz-force-ui/primitives/typography` for text, and the matching family for other components. Import individual icons from `enjaz-force-ui/icon`, never from `enjaz-force-ui/icon/provider`. Keep `enjaz-force-ui`, `enjaz-force-sdk` and `enjaz-force-client-sdk` pinned to the same version in `devDependencies`.
- The renderer supplies styles and the workspace theme. Use `useTheme()` from `enjaz-force-ui/theme` inside the component for spacing, colors, typography and radii. Do not add a root `ThemeProvider`, force a color scheme, or copy standalone stylesheet setup into a front component. Never dereference theme tokens at module top level, since entity files also run during manifest extraction.
- Use component props before custom styles. Keep layouts compact and responsive to widget width, give inputs visible labels and icon-only actions accessible names, and handle loading, empty, error, disabled and saving states. Verify light and dark themes, narrow widths and long values.
- Use `openCommandConfirmationModal` or `CommandModal` from `enjaz-force-sdk/front-component` for confirmation dialogs and `enqueueSnackbar` for notifications. Do not render `Dialog`, `AlertDialog`, native `dialog` elements or native browser popovers directly. Use ENJAZ FORCE UI `Dropdown` for menus and pickers.
- Components run in a Web Worker with a sandboxed, partial `window` and `document`. Prefer CSS for layout and width-based queries. `canvas` and `scrollIntoView` are unsupported; consult the current runtime limitations before using other browser APIs.
- Keep the `.tsx` entity's direct `export default defineFrontComponent({ ... })` call. The SDK mounts the component, so do not call `react-dom/client` or use browser globals at module top level.
- Read workspace data with `CoreApiClient` from `enjaz-force-client-sdk/core` and selection with `useSelectedRecordIds()` from `enjaz-force-sdk/front-component`. Call third-party APIs from logic functions; secret application variables never reach a front component.

Read the [front component guide](https://docs.enjaz-force.com/developers/extend/apps/layout/front-components.md) before implementation for the renderer setup and runtime limitations. Use [ENJAZ FORCE UI getting started](https://docs.enjaz-force.com/ui/getting-started.md), [components](https://docs.enjaz-force.com/ui/components/overview.md), [primitives](https://docs.enjaz-force.com/ui/primitives/overview.md) and [theming](https://docs.enjaz-force.com/ui/theming.md) to find the relevant component page and check its current props and composition.

## UUID requirement

- All generated UUIDs must be valid UUID v4.

## Common Pitfalls

- Creating a view without a navigationMenuItem associated. This will make the view unavailable on the left sidebar.
- Creating a front component that overflows its widget. Fit the available width and let content determine height, unless the component is the tab's single `heightBehavior: 'TAB_VIEWPORT'` widget and owns internal scrolling.

## Best practice

It's highly recommended to create new app entities using `enjaz-force app add`. These are the options:

| Entity type     | Command                          | Generated file                    |
| --------------- | -------------------------------- | --------------------------------- |
| Object          | `enjaz-force app add object`          | `src/objects/<name>.ts`           |
| Field           | `enjaz-force app add field`           | `src/fields/<name>.ts`            |
| Logic function  | `enjaz-force app add logic-function`  | `src/logic-functions/<name>.ts`   |
| Front component | `enjaz-force app add front-component` | `src/front-components/<name>.tsx` |

These generators create the required UUID v4 identifiers. For roles, skills, agents, views, navigation items, layouts, commands, and connection providers, use the corresponding `enjaz-force-sdk/define` export and generate UUID v4 identifiers.

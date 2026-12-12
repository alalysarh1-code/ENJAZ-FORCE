# Agent Skills in this repository

This repository contains several families of Agent Skills. They have different audiences, so pick the one that matches what you are doing. Only the first family is meant to be installed by people building on ENJAZ FORCE.

## Building an ENJAZ FORCE app — install these

[`packages/enjaz-force-agent-skills`](./packages/enjaz-force-agent-skills) is the official, harness-agnostic collection for creating, developing, operating, and publishing ENJAZ FORCE apps. It works in Claude Code, Codex, Cursor, Pi, and any other harness supported by the `skills` CLI, against any ENJAZ FORCE instance including self-hosted and localhost.

```bash
npx skills add https://github.com/enjaz-force/enjaz-force/tree/agent-skills --list
npx skills add https://github.com/enjaz-force/enjaz-force/tree/agent-skills --skill create-app
```

Install from the `agent-skills` branch, which contains only the built app skills and Codex plugin. The source package on `main` keeps references shared and must be built before installation. The branch becomes available after the first successful publish from `main`; until then, use the [local build instructions](./packages/enjaz-force-agent-skills#local-development).

| Skill            | Use it for                                                                            |
| ---------------- | ------------------------------------------------------------------------------------- |
| `create-app`     | Scaffold a new ENJAZ FORCE app.                                                            |
| `develop-app`    | Add or modify objects, fields, logic functions, layouts, front components, workflows. |
| `manage-app`     | Remotes, sync, build, deploy, logs, troubleshooting, CI/CD.                           |
| `publish-app`    | README, marketplace metadata, logos, screenshots, public assets.                      |
| `use-enjaz-force-mcp` | Optional: connect an agent to a workspace over MCP and present records readably.      |

## Working inside an ENJAZ FORCE workspace

[`packages/enjaz-force-claude-skills`](./packages/enjaz-force-claude-skills) holds skills for using an ENJAZ FORCE workspace rather than building on it, such as presenting CRM records as readable summaries.

## Contributing to ENJAZ FORCE itself

[`.claude/skills`](./.claude/skills) holds the skills for agents and contributors working in this checkout: `qa-scout` for browser QA of a pull request, and `ui-design` for ENJAZ FORCE's product UI rules. They assume a checkout of this repository and are not useful for app development.

These are what a bare-repository listing (`npx skills add enjaz-force/enjaz-force --list`) returns. Use the `agent-skills` branch above for app development.

## Shipped inside apps

`packages/enjaz-force-apps/**/src/skills` holds skills that a specific ENJAZ FORCE app ships to its users. They are part of that app, not of this collection.

## Codex plugin

[`packages/enjaz-force-agent-skills`](./packages/enjaz-force-agent-skills) owns both the canonical skills and the Codex metadata. Its build produces one distribution, published at the root of the `agent-skills` branch, for the `skills` CLI and the Codex plugin named `enjaz-force`. Generated copies are not committed to `main`.

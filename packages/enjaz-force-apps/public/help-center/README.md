# Help Center

Lets ENJAZ FORCE's AI answer questions about ENJAZ FORCE itself by searching the [ENJAZ FORCE documentation](https://docs.enjaz-force.com).

## What it does

The app declares the public ENJAZ FORCE documentation MCP server (`https://docs.enjaz-force.com/mcp`). Once installed, the workspace's AI gets its tools:

- `mcp__help_center__search_enjaz_force_documentation` searches the documentation and returns matching sections with links.
- `mcp__help_center__query_docs_filesystem_enjaz_force_documentation` reads full documentation pages.
- `mcp__help_center__submit_feedback` reports a problem with a documentation page to the ENJAZ FORCE docs team.

The first two tools are read-only. `submit_feedback` sends the page path and the feedback the agent wrote, and runs without asking for approval. The tools send only what the agent passes them to docs.enjaz-force.com and never read or write workspace data.

## Setup

None. The server is public, so there is nothing to sign in to or configure. Workspaces that do not want their AI to reach docs.enjaz-force.com can deactivate the server under Settings > AI or uninstall the app.

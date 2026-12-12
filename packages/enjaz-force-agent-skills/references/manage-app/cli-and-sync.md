# CLI And Sync

Use this reference for ENJAZ FORCE app CLI command behavior, remotes, authentication, sync, validation commands, build, deploy, logs, function execution, and CI/CD troubleshooting.

Use `../develop-app/app-structure.md` only for app file layout and post-entity-edit validation checklists.

## App Checks

Before running operational commands, confirm the current directory is an ENJAZ FORCE app and inspect the active scripts and remotes:

```bash
test -f package.json
test -f src/application-config.ts
sed -n '1,220p' package.json
enjaz-force remote list
```

Treat deploys, uninstalls, production remote changes, and production syncs as externally visible actions. Ask for explicit confirmation before running them when the target is production or user data could be affected.

## Validation Commands

Use these commands to validate an app after changes:

```bash
enjaz-force app typecheck
yarn lint
```

If the app is already installed on the active remote, preview and then apply
the metadata changes:

```bash
enjaz-force app plan
enjaz-force app apply
```

`enjaz-force app typecheck` checks generated app types and TypeScript compatibility. `yarn lint` checks local lint rules. `enjaz-force app plan` previews metadata changes, and `enjaz-force app apply` performs a bounded build/sync against the active remote.

`enjaz-force app plan` is read-only and requires the app to already be installed
on the active remote. For a first sync, run `enjaz-force app apply --create`; it registers
and installs the app. `enjaz-force app init` only writes the source files, so
installation and authentication are explicit steps.

If a validation command fails because of entity definitions, switch to `develop-app` for the fix. If it fails because of remotes, authentication, build tooling, sync, logs, deploys, or CI/CD, stay in `manage-app`.

## Remotes

A remote is an ENJAZ FORCE server that the app can sync or deploy to. Credentials are managed by the standalone CLI. Use `enjaz-force auth login` and `enjaz-force remote list`.

Common commands:

```bash
# Add a remote interactively.
enjaz-force auth login

# Connect to a local ENJAZ FORCE server.
enjaz-force auth login --url http://localhost:2020

# Add a remote non-interactively.
printf '%s' "$ENJAZ_FORCE_API_KEY" | enjaz-force auth login --with-token --url https://your-enjaz-force-server.com --name production

# List configured remotes.
enjaz-force remote list

# Switch the active remote.
enjaz-force remote use <name>
```

If the server sits behind an authenticating proxy (Cloudflare Access, Google IAP, Pomerium, oauth2-proxy), commands fail with `PROXY_AUTH_REQUIRED`. Ask the user how the proxy authenticates. Never invent or echo credentials. Then save its headers on the remote:

```bash
# Short-lived per-user token: a command that prints "Name: value" lines, rerun when the proxy rejects it.
enjaz-force auth login --url <url> --proxy-header-command 'echo "cf-access-token: $(cloudflared access token -app=<url>)"'

# Fixed service-token headers, repeatable.
enjaz-force auth login --url <url> --proxy-header "CF-Access-Client-Id: <id>" --proxy-header "CF-Access-Client-Secret: <secret>"
```

In CI, set `ENJAZ_FORCE_PROXY_HEADERS` (one `Name: value` per line) or `ENJAZ_FORCE_PROXY_HEADER_COMMAND` instead. Proxy headers are only sent to the remote's API URL and cannot replace `Authorization`.

When the user says "prod", "production", or "workspace de prod", identify the target remote before syncing or deploying. If it is missing, add it with `--as production` or the user-provided name.

## Development Sync

Use the bounded apply command to synchronize app changes with the active remote:

```bash
enjaz-force app apply
```

Do not use bare `enjaz-force app dev` (watch mode). Run `enjaz-force app apply` each time changes need to be synced.

Apply requires an authenticated remote. If authentication fails, re-add or switch the remote before retrying.

Use JSON output to inspect structured errors from a bounded apply:

```bash
enjaz-force app apply --json
```

## Troubleshooting

Start by identifying which layer is failing:

- Remote/authentication.
- Dev sync or apply.
- Build/package generation.
- Deploy/upload/install.
- Runtime function execution.
- CI/CD environment or secrets.

Collect the minimum useful context before changing configuration:

```bash
sed -n '1,220p' package.json
sed -n '1,220p' src/application-config.ts
enjaz-force remote list
enjaz-force app apply --json
```

For remote or authentication issues:

- Check that the active remote is the intended workspace or server.
- Re-run `enjaz-force auth login --url http://localhost:2020` for local app-dev servers.
- Re-run `enjaz-force auth login --url <url> --name <name>` for remote servers.
- Avoid overwriting a production remote until the target URL is confirmed.
- `PROXY_AUTH_REQUIRED` means a proxy in front of the server sent the request to its sign-in page; configure proxy headers as described under remotes. `PROXY_HEADERS_FAILED` means the proxy header command failed; have the user run it to sign in to the proxy again.

For sync issues:

- Prefer `enjaz-force app apply --json` to get a bounded failure.
- Check generated type or schema errors before editing app entities.
- If the app depends on a changed data model, use `develop-app` to fix the entity definitions.
- `enjaz-force app apply` waits up to two minutes for the deferred operations its sync started (indexes, foreign keys, computed values). A `TIMEOUT` there means the app is applied and those operations are still running; `enjaz-force app dev` does not wait.
- `DEFERRED_WORKSPACE_MIGRATION_ACTIONS_IN_PROGRESS` means a background data model operation is still running in the workspace; wait for it, then run the command again.

## Build, Deploy, Logs, And Exec

Build before deploy when the user asks for release readiness or when debugging packaging issues:

```bash
enjaz-force app build
```

Publish an app to npm, or publish privately to a configured ENJAZ FORCE server registry:

```bash
enjaz-force app publish
enjaz-force app publish --private --remote production
enjaz-force app install --remote production
```

Before deploying an update, check that `package.json` has a strictly higher semver `version` than the currently deployed version. Re-deploying the same version is rejected. After a private publish, install the deployed version with `enjaz-force app install` when the target workspace should use it.

Use function logs when debugging runtime behavior on the connected server:

```bash
enjaz-force app logs
enjaz-force app logs --name <function-name>
```

Run a logic function manually when testing behavior without its trigger:

```bash
enjaz-force app exec --name <function-name>
enjaz-force app exec --name <function-name> --payload '{"key":"value"}'
```

Uninstall only after confirmation:

```bash
enjaz-force app uninstall
enjaz-force app uninstall --yes
```

While a background data model operation is still running in the workspace, uninstall is refused before anything runs or is deleted (`DEFERRED_WORKSPACE_MIGRATION_ACTIONS_IN_PROGRESS`); run it again once the operation finishes.

Integration tests install and uninstall the app on their target server, so run them against the isolated test instance (`enjaz-force local start --test`, port `2021`) rather than the dev instance — see `../develop-app/tests.md`.

## Local development environment

`enjaz-force local start` runs a complete local ENJAZ FORCE instance, including web UI,
API, worker and databases. Docker must be running with a local socket context.
No app directory or saved remote is required. Login remains separate:
`enjaz-force auth login --url http://localhost:2020 --name local`.

Use `local status`, `local logs` and `local stop` to inspect and stop it.
`start [version]` preserves existing instances. New instances use the explicit
version, the highest published match for `engines.enjazForce`, or `latest` when no
range exists. `local upgrade [version]` replaces the image while preserving
ports, data volumes and environment overrides. It rejects downgrades and images
without a valid `APP_VERSION` before replacing the existing instance.

Use `--test` consistently for the separate test instance on port `2021`.
`local reset` deletes that selected instance and its data, and requires explicit
approval; do not supply `--yes` without the user's authorization to delete it.
Stopping an instance preserves data. None of these commands changes remotes.

## CI/CD

Apps generated with `enjaz-force app init` can use GitHub Actions for CI and CD. For deployment automation, check the app's `.github/workflows/` files and configure:

- `ENJAZ_FORCE_DEPLOY_URL`
- `ENJAZ_FORCE_DEPLOY_API_KEY`

Do not put API keys in source files. Use the repository or CI secret store.

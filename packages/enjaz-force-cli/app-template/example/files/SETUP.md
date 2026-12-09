# Setup

Use Node.js from `.nvmrc` and Yarn 4. Install the standalone CLI globally:

```bash
npm install -g enjaz-force
yarn install
```

Connect to your existing ENJAZ FORCE workspace, or start a server using the [local-server guide](https://docs.enjaz-force.com/developers/extend/apps/getting-started/local-server):

```bash
enjaz-force auth login --url https://your-workspace.enjaz-force.com --name dev
enjaz-force app apply --create
enjaz-force app dev
```

The first apply registers and installs your app. Dev watches and syncs later source changes. `enjaz-force app init` does not authenticate, start containers, or install the app.

## Validation

- `yarn lint`, lint the project.
- `yarn typecheck`, check source and test types.
- `yarn test:unit`, run unit tests.
- `yarn test`, run integration tests against a disposable workspace configured with `ENJAZ_FORCE_API_URL` and `ENJAZ_FORCE_API_KEY`.

Integration tests install and uninstall the app. Install the CLI globally or set `ENJAZ_FORCE_CLI` to a local executable path.

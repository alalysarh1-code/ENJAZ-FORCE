This is a [ENJAZ FORCE](https://enjaz-force.com) application project developed with the [ENJAZ FORCE CLI](https://www.npmjs.com/package/enjaz-force).

## Getting Started

First, authenticate to your workspace:

```bash
enjaz-force auth login --url http://localhost:2020 --name local
```

Then, start development mode to sync your app and watch for changes:

```bash
enjaz-force app dev
```

Open your ENJAZ FORCE instance and go to `/settings/applications` section to see the result.

## Available Commands

Run `enjaz-force --help` to list all available commands. Common commands:

```bash
# Remotes & Authentication
enjaz-force auth login --url http://localhost:2020 --name local     # Authenticate with ENJAZ FORCE
enjaz-force auth status         # Check auth status
enjaz-force remote use            # Set default remote
enjaz-force remote list           # List all configured remotes
enjaz-force remote remove <name>  # Remove a remote

# Application
enjaz-force app dev            # Start dev mode (watch, build, sync, and auto-generate typed client)
enjaz-force app add        # Scaffold a new entity (object, field, function, front-component, role, view, navigation-menu-item)
enjaz-force app logs    # Stream function logs
enjaz-force app exec    # Execute a function with JSON payload
enjaz-force app uninstall  # Uninstall app from workspace
```

## Integration Tests

If your project includes the example integration test (`src/__tests__/app-install.integration-test.ts`), you can run it with:

```bash
# Make sure an ENJAZ FORCE server is running at http://localhost:3000
yarn test
```

The test builds and installs the app, then verifies it appears in the applications list. Test configuration (API URL and API key) is defined in `vitest.config.ts`.

## LLMs instructions

Main docs and pitfalls are available in LLMS.md file.

## Learn More

To learn more about ENJAZ FORCE applications, take a look at the following resources:

- [enjaz-force-sdk](https://www.npmjs.com/package/enjaz-force-sdk) - learn about `enjaz-force-sdk` tool.
- [ENJAZ FORCE doc](https://docs.enjaz-force.com/) - ENJAZ FORCE's documentation.
- Join our [Discord](https://discord.gg/cx5n4Jzs57)

You can check out [the ENJAZ FORCE GitHub repository](https://github.com/enjaz-force/enjaz-force) - your feedback and contributions are welcome!

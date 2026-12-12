<div align="center">
  <a href="https://enjaz-force.com">
    <picture>
      <img alt="ENJAZ FORCE logo" src="https://raw.githubusercontent.com/enjaz-force/enjaz-force/main/packages/enjaz-force-website/public/images/core/logo.svg" height="128">
    </picture>
  </a>
  <h1>ENJAZ FORCE SDK</h1>

<a href="https://www.npmjs.com/package/enjaz-force-sdk"><img alt="NPM version" src="https://img.shields.io/npm/v/enjaz-force-sdk.svg?style=for-the-badge&labelColor=000000"></a>
<a href="https://github.com/enjaz-force/enjaz-force/blob/main/LICENSE"><img alt="License" src="https://img.shields.io/npm/l/next.svg?style=for-the-badge&labelColor=000000"></a>
<a href="https://discord.gg/cx5n4Jzs57"><img alt="Join the community on Discord" src="https://img.shields.io/badge/Join%20the%20community-blueviolet.svg?style=for-the-badge&logo=ENJAZ FORCE&labelColor=000000&logoWidth=20"></a>

</div>

The application authoring and runtime SDK for [ENJAZ FORCE CRM](https://enjaz-force.com).

Use `enjaz-force-sdk/define` to declare app entities, `enjaz-force-sdk/front-component` for UI helpers, and `enjaz-force-sdk/logic-function` for server-side helpers. The SDK also provides `billing`, `utils`, and renderer integration exports.

## Quick start

Install the standalone CLI separately from your app's SDK:

```bash
npm install -g enjaz-force
enjaz-force app init my-enjaz-force-app
cd my-enjaz-force-app
yarn install
enjaz-force auth login --url https://your-workspace.enjaz-force.com
enjaz-force app dev --create
```

Keep `enjaz-force-sdk` installed in each app. The global `enjaz-force` package owns scaffolding, builds, authentication, sync, and publishing.

## Documentation

- [CLI reference](https://docs.enjaz-force.com/developers/extend/apps/operations/cli)
- [Testing apps](https://docs.enjaz-force.com/developers/extend/apps/operations/testing)
- [Logic function inputs](./docs/logic-function-inputs.md)

## Contributing

```bash
yarn install
npx nx build enjaz-force-sdk
npx nx run enjaz-force-sdk:test:unit
```

To work on CLI behavior, use `packages/enjaz-force-cli` and `npx nx build enjaz-force-cli`.

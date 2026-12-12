#!/usr/bin/env node

console.error(`create-enjaz-force-app has been retired. Use the standalone ENJAZ FORCE CLI:

  npm install -g enjaz-force
  enjaz-force app init my-app
  cd my-app
  yarn install
  enjaz-force auth login --url https://your-workspace.enjaz-force.com
  enjaz-force app apply --create

For an existing app, run enjaz-force app dev from its directory.
Keep enjaz-force-sdk installed for application definitions and runtime helpers.`);
process.exitCode = 1;

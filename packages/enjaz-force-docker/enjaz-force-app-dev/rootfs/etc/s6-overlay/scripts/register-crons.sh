#!/bin/sh
set -e

echo "==> START Registering cron jobs"

cd /app/packages/enjaz-force-server
yarn command:prod cron:register:all

echo "==> DONE"

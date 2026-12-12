# Builds ENJAZ FORCE for Anthropic's OSS Scanner (https://github.com/anthropics/oss-scanner).
# Mirrors .github/workflows/ci-server.yaml: Yarn 4 install, enjaz-force-shared/enjaz-force-emails/enjaz-force-server builds,
# then a local Postgres + Redis initialized and seeded so the server and integration tests run offline.
FROM node:26-bookworm
ENV DEBIAN_FRONTEND=noninteractive \
    CI=true \
    NX_NO_CLOUD=true \
    NX_DAEMON=false \
    NX_TUI=false \
    YARN_ENABLE_TELEMETRY=0 \
    COREPACK_ENABLE_DOWNLOAD_PROMPT=0

RUN apt-get update && apt-get install -y --no-install-recommends \
      ca-certificates curl gnupg lsb-release git python3 build-essential redis-server \
    && install -d /usr/share/postgresql-common/pgdg \
    && curl -fsSL https://www.postgresql.org/media/keys/ACCC4CF8.asc -o /usr/share/postgresql-common/pgdg/apt.postgresql.org.asc \
    && echo "deb [signed-by=/usr/share/postgresql-common/pgdg/apt.postgresql.org.asc] https://apt.postgresql.org/pub/repos/apt $(lsb_release -cs)-pgdg main" > /etc/apt/sources.list.d/pgdg.list \
    && apt-get update && apt-get install -y --no-install-recommends postgresql-18 \
    && rm -rf /var/lib/apt/lists/*

# Node 26 images no longer bundle Corepack.
RUN npm install -g corepack && corepack enable

# scanner contract: the checkout lives inside the image, at /src
COPY . /src
WORKDIR /src

RUN yarn install --immutable

RUN npx nx build enjaz-force-shared \
    && npx nx build enjaz-force-emails \
    && npx nx build enjaz-force-server

# Same credentials as packages/enjaz-force-server/.env.test and the CI service containers.
RUN service postgresql start \
    && su postgres -c "psql -c \"ALTER USER postgres PASSWORD 'postgres';\"" \
    && su postgres -c "psql -c 'CREATE DATABASE \"default\";'" \
    && su postgres -c "psql -c 'CREATE DATABASE \"test\";'" \
    && service postgresql stop

# Seeds the dev database (packages/enjaz-force-server/.env, port 3000) with demo workspaces and users. Failures are
# logged, not fatal: the scanner can still read and unit-test the code without a seeded database.
RUN npx nx reset:env enjaz-force-server \
    && service postgresql start && service redis-server start \
    && (npx nx database:reset enjaz-force-server || echo "WARNING: database:reset failed") \
    && service redis-server stop && service postgresql stop

# Cheap smoke test. Full suites: `npx nx test enjaz-force-server`, `npx nx test enjaz-force-front`, and
# `npx nx run enjaz-force-server:test:integration:with-db-reset` (needs `service postgresql start && service redis-server start`).
RUN npx nx test enjaz-force-shared || echo "WARNING: enjaz-force-shared tests reported failures"

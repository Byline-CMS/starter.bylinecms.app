# Local Postgres

A Postgres 18 container for local development, with its data in `./data`
(ignored).

    ./postgres.sh up -d          # start
    ./postgres.sh down           # stop

Create the starter's dedicated database once, then apply the Byline baseline
from `apps/webapp`:

    docker exec byline_starter_postgres createdb -U postgres byline_starter
    node --import tsx byline/scripts/db-init.ts
    node --import tsx byline/seeds/admin.ts

The connection string in `apps/webapp/.env.local.example` matches this container.

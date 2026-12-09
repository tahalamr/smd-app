# smd-app

   Personal finance ledger for the command line: balances, spending and monthly reports from a CSV file.

## Run it

    uv run ledger balance
    uv run ledger spending

## Run it with Docker

    cp .env.example .env
    docker compose up --build

Then open http://localhost:8080. The API is on http://localhost:8000.

The first time, load the transactions from the CSV file into the database:

    docker compose exec api ledger import

The data is kept in a Docker volume, so it stays after `docker compose down`. Use `docker compose down -v` to delete it.

Settings come from environment variables (see `.env.example`): `POSTGRES_USER`, `POSTGRES_PASSWORD`, `POSTGRES_DB` and `CORS_ORIGINS`. Without them the app uses a local SQLite file.

## Roadmap

- Monthly report of income and spending
- A database instead of a CSV file
- A web API and a dashboard

## Author

Taha Lamrani (tahalamr)
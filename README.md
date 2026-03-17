# Node + Express + Postgres CRUD

## Setup
1. Copy .env.example to .env and update credentials.
2. Set PGSSLMODE to disable for local Postgres that does not support SSL, or equire/prefer for managed hosts.
3. 
pm install
4. Start dev server: 
pm run dev (or 
pm start).

## API
- GET /api/items – list items
- GET /api/items/:id – single item
- POST /api/items – create { name, description }
- PUT /api/items/:id – update { name, description }
- DELETE /api/items/:id – remove

The app auto-creates an items table on startup if it does not exist.

## Seed
- Run 
pm run seed to truncate and load sample items.

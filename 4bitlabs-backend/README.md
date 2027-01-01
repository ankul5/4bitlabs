# 4Bit Labs backend

Express 5 API for the 4Bit Labs app, with a Supabase Postgres database.

## Setup

1. Install the packages: `npm install`
2. Copy `.env.example` to `.env` and fill it in.
3. Create the tables in the Supabase SQL editor with [`src/config/schema.sql`](src/config/schema.sql). **It deletes existing tables with the same names.**
4. Start the server: `npm run dev`

The server runs its SQL through a Postgres function called `exec_sql`, which isn't included in this repo. It can run any SQL, so allow only the `service_role` key to call it.

## Routes

All routes start with `/api/v1`. Everything except sign-in, sign-up and the list of schools needs a token.

| Route | Methods |
|---|---|
| `/auth/login`, `/auth/register` | POST |
| `/schools` | GET, POST, PUT, DELETE |
| `/students` | GET, POST, PUT, DELETE, and PATCH `/:id/verify` |
| `/content` | GET, POST, PUT, DELETE |
| `/announcements` | GET, POST, PUT, DELETE |

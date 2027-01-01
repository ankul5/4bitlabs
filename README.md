<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/images/banner-dark.svg">
    <img alt="4Bit Labs: robotics lessons, code files and wiring plans for every school" src="docs/images/banner-light.svg" width="100%">
  </picture>
</p>

<p align="center">
  A mobile app for robotics labs in schools. Admins share <b>videos, code files and connection plans</b>, and students see what belongs to their school.
</p>

<p align="center">
  <a href="4bit-labs-app"><img alt="app: Expo 54" src="https://img.shields.io/badge/app-Expo%2054-f59e0b?style=flat-square&labelColor=15171a&logo=expo&logoColor=white"></a>
  <a href="4bitlabs-backend"><img alt="backend: Express 5" src="https://img.shields.io/badge/backend-Express%205-f59e0b?style=flat-square&labelColor=15171a&logo=express&logoColor=white"></a>
  <img alt="database: Supabase" src="https://img.shields.io/badge/database-Supabase-f59e0b?style=flat-square&labelColor=15171a&logo=supabase&logoColor=white">
  <a href="LICENSE"><img alt="license: MIT" src="https://img.shields.io/badge/license-MIT-f59e0b?style=flat-square&labelColor=15171a"></a>
</p>

<p align="center">
  <a href="#features"><b>Features</b></a> &nbsp;·&nbsp;
  <a href="#how-it-works"><b>How it works</b></a> &nbsp;·&nbsp;
  <a href="#quick-start"><b>Setup</b></a>
</p>

## Features

| Students | Admins |
|---|---|
| Sign up under their school | Add and edit schools |
| Watch lesson videos | Approve and manage students |
| Open code files for each project | Publish videos, code files and connection plans |
| Follow connection plans for the wiring | Post announcements |
| Read announcements | See totals on an overview screen |

Passwords are hashed with bcrypt, sessions use JWT, and the API limits how often each user can call it.

## How it works

```mermaid
flowchart LR
  S["Student screens"] --> A["React Native app"]
  T["Admin screens"] --> A
  A <-->|REST and JWT| B["Express API"]
  B <--> D[("Supabase<br/>Postgres")]
```

## Quick start

**Backend**

```bash
git clone https://github.com/ankul5/4bitlabs.git
cd 4bitlabs/4bitlabs-backend
npm install
cp .env.example .env   # then fill in your values
npm run dev
```

**App**

```bash
cd 4bit-labs-app
npm install
npx expo start
```

To use your own backend, change the address in `4bit-labs-app/src/services/api.js`. The [backend README](4bitlabs-backend/README.md) explains the database and lists the API routes.

## Project structure

| Folder | Contents |
|---|---|
| [`4bit-labs-app/`](4bit-labs-app) | React Native app for students and admins |
| [`4bitlabs-backend/`](4bitlabs-backend) | Express API and database schema |

## Status

**Finished.** This project isn't being developed any more.

Released under the [MIT License](LICENSE).

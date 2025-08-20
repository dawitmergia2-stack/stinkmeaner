# St. John Baptist's Fantasy Premier League

A full-stack custom fantasy football app for your school!

## Features

- 8-player squads (6 starters, 2 bench, no goalkeepers)
- Budget: 60 million
- Custom player pool (edit in backend/src/data/players.js)
- Admin panel for updating match stats and auto-calculated points (EPL rules)
- Secure sign up/login
- Team selection, live league table, fixtures display
- Colorful (no white) modern UI
- Monorepo: React frontend, Node.js/Express backend, PostgreSQL database

## Setup

### Prerequisites

- Node.js (18+)
- PostgreSQL (or SQLite for development, but PostgreSQL recommended)
- npm

### Backend

```bash
cd backend
cp .env.example .env  # edit for your DB credentials
npm install
npm run migrate       # sets up tables
npm start
```

### Frontend

```bash
cd frontend
npm install
npm start
```

Open [http://localhost:3000](http://localhost:3000).

## Admin Panel

- Log in as admin (see backend/README for creating admin users)
- Enter fixture stats; points update automatically

## Customize

- To change the player pool: edit `backend/src/data/players.js`

---

For help, contact dawitmergia2-stack!
require('dotenv').config();
const { Pool } = require('pg');
const player = require('./models/player');
const user = require('./models/user');
const team = require('./models/team');
const fixture = require('./models/fixture');
const score = require('./models/score');

const pool = new Pool({ connectionString: process.env.DATABASE_URL });

async function migrate() {
  await pool.query(player);
  await pool.query(user);
  await pool.query(team);
  await pool.query(fixture);
  await pool.query(score);
  console.log('Migration complete!');
  process.exit(0);
}

migrate();
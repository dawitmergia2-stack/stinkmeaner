const express = require('express');
const jwt = require('jsonwebtoken');
const router = express.Router();

/**
 * Middleware for JWT authentication
 */
function auth(req, res, next) {
  const header = req.headers.authorization;
  if (!header) return res.status(401).json({ error: 'No token' });
  try {
    req.user = jwt.verify(header.split(' ')[1], process.env.JWT_SECRET);
    next();
  } catch {
    res.status(401).json({ error: 'Invalid token' });
  }
}

// Get user's team
router.get('/team', auth, async (req, res) => {
  const pool = req.pool;
  const { rows } = await pool.query(
    `SELECT t.id as team_id, t.name as team_name, p.*
     FROM teams t
     JOIN team_players tp ON t.id = tp.team_id
     JOIN players p ON tp.player_id = p.id
     WHERE t.user_id = $1`,
    [req.user.userId]
  );
  res.json(rows);
});

// Create/update team
router.post('/team', auth, async (req, res) => {
  const pool = req.pool;
  const { name, players, bench } = req.body; // players: array of 6 IDs, bench: array of 2 IDs
  if (players.length !== 6 || bench.length !== 2)
    return res.status(400).json({ error: '6 starters, 2 bench required' });

  // Remove old team
  await pool.query('DELETE FROM team_players WHERE team_id IN (SELECT id FROM teams WHERE user_id = $1)', [req.user.userId]);
  await pool.query('DELETE FROM teams WHERE user_id = $1', [req.user.userId]);
  const { rows } = await pool.query(
    'INSERT INTO teams (user_id, name) VALUES ($1, $2) RETURNING id',
    [req.user.userId, name]
  );
  const teamId = rows[0].id;
  for (const pid of players) {
    await pool.query('INSERT INTO team_players (team_id, player_id, is_bench) VALUES ($1, $2, $3)', [teamId, pid, false]);
  }
  for (const pid of bench) {
    await pool.query('INSERT INTO team_players (team_id, player_id, is_bench) VALUES ($1, $2, $3)', [teamId, pid, true]);
  }
  res.json({ success: true });
});

module.exports = router;
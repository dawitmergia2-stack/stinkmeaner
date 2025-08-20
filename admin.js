const express = require('express');
const jwt = require('jsonwebtoken');
const { calculatePoints } = require('../models/points');
const router = express.Router();

function adminAuth(req, res, next) {
  const header = req.headers.authorization;
  if (!header) return res.status(401).json({ error: 'No token' });
  try {
    const user = jwt.verify(header.split(' ')[1], process.env.JWT_SECRET);
    if (!user.is_admin) throw Error();
    req.user = user;
    next();
  } catch {
    res.status(401).json({ error: 'Admin only' });
  }
}

// Add fixture
router.post('/fixture', adminAuth, async (req, res) => {
  const { date, description } = req.body;
  const pool = req.pool;
  const { rows } = await pool.query(
    'INSERT INTO fixtures (date, description) VALUES ($1, $2) RETURNING *',
    [date, description]
  );
  res.json(rows[0]);
});

// Enter player stats for a fixture (goals, assists, cards)
router.post('/fixture-stats', adminAuth, async (req, res) => {
  const { fixture_id, stats } = req.body; // stats: [{player_id, goals, assists, yellow_cards, red_cards}]
  const pool = req.pool;
  for (const s of stats) {
    // Get player position
    const { rows } = await pool.query('SELECT position FROM players WHERE id = $1', [s.player_id]);
    const position = rows[0].position;
    const points = calculatePoints({ ...s, position });
    await pool.query(
      `INSERT INTO player_scores (fixture_id, player_id, goals, assists, yellow_cards, red_cards, points)
       VALUES ($1, $2, $3, $4, $5, $6, $7)
       ON CONFLICT (fixture_id, player_id) DO UPDATE SET
         goals = EXCLUDED.goals, assists = EXCLUDED.assists,
         yellow_cards = EXCLUDED.yellow_cards, red_cards = EXCLUDED.red_cards, points = EXCLUDED.points
      `,
      [fixture_id, s.player_id, s.goals, s.assists, s.yellow_cards, s.red_cards, points]
    );
  }
  res.json({ success: true });
});

// Get all scores for a fixture
router.get('/fixture-scores/:id', adminAuth, async (req, res) => {
  const pool = req.pool;
  const { rows } = await pool.query(
    'SELECT * FROM player_scores WHERE fixture_id = $1',
    [req.params.id]
  );
  res.json(rows);
});

module.exports = router;
const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const bcrypt = require('bcrypt');
const sqlite3 = require('sqlite3').verbose();

const app = express();
const db = new sqlite3.Database('./heartwise.db');
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(bodyParser.json());

// Create tables if not exist
// Users: id, username, password_hash
// Assessments: id, user_id, summary, data, created_at

db.serialize(() => {
  db.run(`CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT UNIQUE,
    password_hash TEXT
  )`);
  db.run(`CREATE TABLE IF NOT EXISTS assessments (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER,
    summary TEXT,
    data TEXT,
    created_at TEXT,
    FOREIGN KEY(user_id) REFERENCES users(id)
  )`);
});

// Register endpoint
app.post('/api/register', async (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) return res.status(400).json({ error: 'Username and password required.' });
  const hash = await bcrypt.hash(password, 10);
  db.run('INSERT INTO users (username, password_hash) VALUES (?, ?)', [username, hash], function(err) {
    if (err) return res.status(400).json({ error: 'Username already exists.' });
    res.json({ success: true, userId: this.lastID });
  });
});

// Login endpoint
app.post('/api/login', (req, res) => {
  const { username, password } = req.body;
  db.get('SELECT * FROM users WHERE username = ?', [username], async (err, user) => {
    if (err || !user) return res.status(400).json({ error: 'Invalid username or password.' });
    const match = await bcrypt.compare(password, user.password_hash);
    if (!match) return res.status(400).json({ error: 'Invalid username or password.' });
    res.json({ success: true, userId: user.id });
  });
});

// Logout endpoint (client-side: just delete token/session)
app.post('/api/logout', (req, res) => {
  res.json({ success: true });
});

// Save assessment
app.post('/api/assessment', (req, res) => {
  const { userId, summary, data } = req.body;
  db.run('INSERT INTO assessments (user_id, summary, data, created_at) VALUES (?, ?, ?, ?)', [userId, summary, JSON.stringify(data), new Date().toISOString()], function(err) {
    if (err) return res.status(500).json({ error: 'Failed to save assessment.' });
    res.json({ success: true, assessmentId: this.lastID });
  });
});

// Get assessments for user
app.get('/api/assessments/:userId', (req, res) => {
  db.all('SELECT * FROM assessments WHERE user_id = ?', [req.params.userId], (err, rows) => {
    if (err) return res.status(500).json({ error: 'Failed to fetch assessments.' });
    res.json({ assessments: rows });
  });
});

app.listen(PORT, () => {
  console.log(`HeartWise backend running on port ${PORT}`);
});

const express = require('express');
const { Pool } = require('pg');

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

pool.query(`
  CREATE TABLE IF NOT EXISTS messages (
    id SERIAL PRIMARY KEY,
    pseudo VARCHAR(255) NOT NULL,
    content TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
  );
`).then(() => console.log("Table 'messages' prête."))
  .catch(err => console.error("Erreur de création de table:", err));

app.get('/messages', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM messages ORDER BY created_at DESC');
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/messages', async (req, res) => {
  const { pseudo, content } = req.body;
  
  if (!pseudo || !content) {
    return res.status(400).json({ error: 'Le pseudo et le contenu sont requis.' });
  }
  
  try {
    const result = await pool.query(
      'INSERT INTO messages (pseudo, content) VALUES ($1, $2) RETURNING *',
      [pseudo, content]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(port, () => {
  console.log(`API en écoute sur le port ${port}`);
});
const express = require('express');
const { Pool } = require('pg');
const app = express();
const port = 5000;

const pool = new Pool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    port: 5432,
});

// Initialize table on startup
pool.query('CREATE TABLE IF NOT EXISTS visits (id SERIAL PRIMARY KEY, visited_at TIMESTAMP DEFAULT NOW())')
    .catch(err => console.error('DB Init Error:', err));

app.get('/health', (req, res) => res.status(200).json({ status: 'UP' }));

app.get('/api/visits', async (req, res) => {
    try {
        await pool.query('INSERT INTO visits DEFAULT VALUES');
        const result = await pool.query('SELECT COUNT(*) FROM visits');
        res.json({ total_visits: result.rows[0].count });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.listen(port, () => console.log(`API running on port ${port}`));
const express = require('express');
require('dotenv').config();
const mysql = require('mysql2/promise');

const app = express();

app.get('/users', async (req, res) => {
  try {
    const connection = await mysql.createConnection({
      host: process.env.DB_HOST,
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME
    });

    // Read query params
    const limit = parseInt(req.query.limit) || 30;
    const skip = parseInt(req.query.skip) || 0;

    // Fetch users with LIMIT & OFFSET
    const [users] = await connection.query(
      `SELECT * FROM users LIMIT ? OFFSET ?`,
      [limit, skip]
    );

    // Get total count for pagination info
    const [countRows] = await connection.query("SELECT COUNT(*) as total FROM users");
    const total = countRows[0].total;

    res.json({
      users,
      total,
      skip,
      limit
    });

    connection.end();
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

app.listen(process.env.PORT, () => console.log(`Server running on port ${process.env.PORT}`));

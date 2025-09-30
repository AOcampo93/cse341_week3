// server.js
require('dotenv').config();
const express = require('express');
const mongodb = require('./db/connect');

const port = process.env.PORT || 8080;
const app = express();

// Middlewares
app
  .use(express.json())
  .use((req, res, next) => {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader(
      'Access-Control-Allow-Headers',
      'Origin, X-Requested-With, Content-Type, Accept, Authorization'
    );
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, PATCH, DELETE, OPTIONS');
    if (req.method === 'OPTIONS') {
      return res.sendStatus(200);
    }
    next();
  })
  .use('/', require('./routes'));

mongodb.initDb((err, db) => {
  if (err) {
    console.error('❌ Error starting DB:', err.message || err);
    process.exit(1);
  } else {
    app.listen(port, () => {
      console.log(`✅ Connected to DB and listening on http://localhost:${port}`);
    });
  }
});

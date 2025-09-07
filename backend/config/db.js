const { Pool } = require('pg');

const pool = new Pool({
  host: 'localhost',           // use quotes
  user: 'postgres',            // use quotes
  password: 'Karan@15',        // use quotes
  database: 'resume_analyzer', // use quotes
  port: 5432,
});

module.exports = pool;

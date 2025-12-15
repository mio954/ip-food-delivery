const { pool } = require("../db");

class Log {
  static async create({ error_type, message, endpoint, user_id }) {
    await pool.query(
      `INSERT INTO logs (error_type, message, endpoint, user_id)
       VALUES ($1, $2, $3, $4)`,
      [error_type, message, endpoint, user_id || null]
    );
  }
}

module.exports = Log;

const { pool } = require("../db");

class Otp {
  async create({ user_id, otp, expires_at }) {
    await pool.query(
      `INSERT INTO otp_codes (user_id, otp, expires_at, is_used)
       VALUES ($1, $2, $3, false)`,
      [user_id, otp, expires_at]
    );
  }

  async findValid(user_id, otp) {
    const { rows } = await pool.query(
      `SELECT * FROM otp_codes
       WHERE user_id=$1
         AND otp=$2
         AND is_used=false
         AND expires_at > NOW()
       ORDER BY created_at DESC
       LIMIT 1`,
      [user_id, otp]
    );
    return rows[0];
  }

  async markUsed(id) {
    await pool.query(
      "UPDATE otp_codes SET is_used=true WHERE id=$1",
      [id]
    );
  }
    async verify({ user_id, otp }) {
  const { rows } = await pool.query(
    `
    SELECT *
    FROM otp_codes
    WHERE user_id = $1
      AND otp = $2
      AND is_used = false
      AND expires_at > NOW()
    ORDER BY created_at DESC
    LIMIT 1
    `,
    [user_id, otp]
  );

  return rows[0];
 }
  async markUsed(id) {
  await pool.query(
    `UPDATE otp_codes SET is_used = true WHERE id = $1`,
    [id]
  );
}


}

module.exports = Otp;

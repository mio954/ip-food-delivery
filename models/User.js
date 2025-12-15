const { pool } = require("../db");

class User {
  async getAll() {
    const { rows } = await pool.query("SELECT * FROM users");
    return rows;
  }

  async getById(id) {
    const { rows } = await pool.query(
      "SELECT * FROM users WHERE id=$1",
      [id]
    );
    return rows[0];
  }

  async create(data) {
    const { fullname, email, password, role_id } = data;
    const { rows } = await pool.query(
      `INSERT INTO users(fullname,email,password,role_id)
       VALUES($1,$2,$3,$4) RETURNING *`,
      [fullname, email, password, role_id]
    );
    return rows[0];
  }


  async delete(id) {
    await pool.query("DELETE FROM users WHERE id=$1", [id]);
    return true;
  }
   async findByEmail(email) {
    const { rows } = await pool.query(
      `SELECT u.*, r.name AS role
       FROM users u
       JOIN roles r ON u.role_id = r.id
       WHERE u.email = $1`,
      [email]
    );
    return rows[0];
  }
  async updateRole(user_id, role_id) {
  const { rows } = await pool.query(
    `UPDATE users SET role_id = $1 WHERE id = $2 RETURNING *`,
    [role_id, user_id]
  );
  return rows[0];
 }
}

module.exports = User;

const { pool } = require("../db");

class Role {
  async getAll() {
    const { rows } = await pool.query("SELECT * FROM roles");
    return rows;
  }

  async getById(id) {
    const { rows } = await pool.query(
      "SELECT * FROM roles WHERE id=$1",
      [id]
    );
    return rows[0];
  }

  async create(data) {
    const { name } = data;
    const { rows } = await pool.query(
      "INSERT INTO roles(name) VALUES($1) RETURNING *",
      [name]
    );
    return rows[0];
  }

  async update(id, data) {
    const { name } = data;
    const { rows } = await pool.query(
      "UPDATE roles SET name=$1 WHERE id=$2 RETURNING *",
      [name, id]
    );
    return rows[0];
  }

  async delete(id) {
    await pool.query("DELETE FROM roles WHERE id=$1", [id]);
    return true;
  }
}

module.exports = Role;

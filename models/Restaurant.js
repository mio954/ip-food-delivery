const { pool } = require("../db");

class Restaurant {
  async getAll() {
    const { rows } = await pool.query("SELECT * FROM restaurants");
    return rows;
  }

  async getById(id) {
    const { rows } = await pool.query(
      "SELECT * FROM restaurants WHERE id=$1",
      [id]
    );
    return rows[0];
  }

  async create(data) {
    const { name, description, address, phone } = data;
    const { rows } = await pool.query(
      `INSERT INTO restaurants(name,description,address,phone)
       VALUES($1,$2,$3,$4) RETURNING *`,
      [name, description, address, phone]
    );
    return rows[0];
  }

  async update(id, data) {
    const { name, description } = data;
    const { rows } = await pool.query(
      `UPDATE restaurants SET name=$1, description=$2
       WHERE id=$3 RETURNING *`,
      [name, description, id]
    );
    return rows[0];
  }

  async delete(id) {
    await pool.query("DELETE FROM restaurants WHERE id=$1", [id]);
    return true;
  }
}

module.exports = Restaurant;

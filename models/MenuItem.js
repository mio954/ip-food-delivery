const { pool } = require("../db");

class MenuItem {
  async getByRestaurant(restaurant_id) {
    const { rows } = await pool.query(
      "SELECT * FROM menu_items WHERE restaurant_id=$1",
      [restaurant_id]
    );
    return rows;
  }

  async create(data) {
    const { restaurant_id, name, price } = data;
    const { rows } = await pool.query(
      `INSERT INTO menu_items(restaurant_id,name,price)
       VALUES($1,$2,$3) RETURNING *`,
      [restaurant_id, name, price]
    );
    return rows[0];
  }

  async delete(id) {
    await pool.query("DELETE FROM menu_items WHERE id=$1", [id]);
    return true;
  }
  async update(id, data) {
    const { name, price } = data;
    const { rows } = await pool.query(
      `UPDATE menu_items SET name=$1, price=$2 WHERE id=$3 RETURNING *`,
      [name, price, id]
    );
    return rows[0];
  }
}

module.exports = MenuItem;

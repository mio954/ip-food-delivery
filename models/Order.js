const { pool } = require("../db");

class Order {
  async getAll() {
    const { rows } = await pool.query("SELECT * FROM orders");
    return rows;
  }

  async create(data) {
    const { user_id, restaurant_id, total_price } = data;
    const { rows } = await pool.query(
      `INSERT INTO orders(user_id,restaurant_id,total_price)
       VALUES($1,$2,$3) RETURNING *`,
      [user_id, restaurant_id, total_price]
    );
    return rows[0];
  }
  async delete(id) {
    await pool.query("DELETE FROM orders WHERE id = $1", [id]);
  }
  async update(id, data) {
  const { user_id, restaurant_id, total_price } = data;
  const { rows } = await pool.query(
    `UPDATE orders SET user_id = $1, restaurant_id = $2, total_price = $3
     WHERE id = $4 RETURNING *`,
    [user_id, restaurant_id, total_price, id]
  );
  return rows[0];
}
  async updateStatus(id, status) {
  const { rows } = await pool.query(
    `UPDATE orders
     SET status = $1
     WHERE id = $2
     RETURNING *`,
    [status, id]
  );
  return rows[0];
}

}

module.exports = Order;

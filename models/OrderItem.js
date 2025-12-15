const { pool } = require("../db");

class OrderItem {
  async getByOrder(order_id) {
    const { rows } = await pool.query(
      "SELECT * FROM order_items WHERE order_id = $1",
      [order_id]
    );
    return rows;
  }

  async create(data) {
    const { order_id, menu_item_id, quantity, price } = data;

    const { rows } = await pool.query(
      `INSERT INTO order_items (order_id, menu_item_id, quantity, price)
       VALUES ($1, $2, $3, $4)
       RETURNING *`,
      [order_id, menu_item_id, quantity, price]
    );

    return rows[0];
  }
}

module.exports = OrderItem;

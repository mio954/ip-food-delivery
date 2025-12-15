const { pool } = require("../db");

class DeliveryStatus {
  async updateStatus(order_id, courier_id, status) {
    const { rows } = await pool.query(
      `INSERT INTO delivery_status(order_id,courier_id,status)
       VALUES($1,$2,$3) RETURNING *`,
      [order_id, courier_id, status]
    );
    return rows[0];
  }
}

module.exports = DeliveryStatus;

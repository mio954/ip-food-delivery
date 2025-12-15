const express = require("express");
const OrderItem = require("../models/OrderItem");
const OrderItemController = require("../controller/orderItem.controller");

const router = express.Router();
const model = new OrderItem(); 

router.get("/:order_id", async (req, res, next) => {
  try {
    const data = await model.getByOrder(req.params.order_id);
    res.json({ success: true, data });
  } catch (e) {
    next(e);
  }
});


router.post("/", async (req, res, next) => {
  try {
    const item = await model.create(req.body);
    res.json({ success: true, data: item });
  } catch (e) {
    next(e);
  }
});

module.exports = router;

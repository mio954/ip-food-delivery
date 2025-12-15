const express = require("express");
const Order = require("../models/Order");
const OrderController = require("../controller/order.controller");

const router = express.Router();
const controller = new OrderController(new Order());
const auth = require("../middleware/authGuard");
const roleGuard = require("../middleware/roleGuard");

router.get("/", controller.getAll.bind(controller));
router.post("/", controller.create.bind(controller)); 
router.delete("/:id", controller.delete.bind(controller));
router.put("/:id", controller.update.bind(controller));



router.put(
  "/:id/status",
  auth,
  roleGuard(["courier", "admin"]),
  controller.updateStatus.bind(controller)
);

module.exports = router;

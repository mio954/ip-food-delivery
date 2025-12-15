const express = require("express");
const Restaurant = require("../models/Restaurant");
const RestaurantController = require("../controller/restaurant.controller");

const router = express.Router();
const controller = new RestaurantController(new Restaurant());

router.route("/")
  .get(controller.getAll.bind(controller))
  .post(controller.create.bind(controller));

router.route("/:id")
  .get(controller.getById.bind(controller))
  .put(controller.update.bind(controller))
  .delete(controller.delete.bind(controller));

module.exports = router;

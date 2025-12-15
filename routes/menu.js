const express = require("express");
const MenuItem = require("../models/MenuItem");
const MenuController = require("../controller/menu.controller");
const upload = require("../middleware/upload");

const router = express.Router();
const controller = new MenuController(new MenuItem());

router.get("/:restaurant_id", controller.getByRestaurant.bind(controller));
router.post("/", controller.create.bind(controller));
router.delete("/:id", controller.delete.bind(controller));
router.put("/:id", controller.update.bind(controller));
router.post("/upload",upload.single("image"),controller.uploadImage.bind(controller));

module.exports = router;

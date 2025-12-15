const express = require("express");
const Role = require("../models/Role");
const RoleController = require("../controller/RoleController");

const auth = require("../middleware/authGuard");
const roleGuard = require("../middleware/roleGuard");

const router = express.Router();
const controller = new RoleController(new Role());

router.get("/", auth, roleGuard(["admin"]), controller.getAll.bind(controller));
router.post("/", auth, roleGuard(["admin"]), controller.create.bind(controller));
router.put( "/:id",auth, roleGuard(["admin"]), controller.update.bind(controller));
router.delete("/:id", auth, roleGuard(["admin"]), controller.delete.bind(controller));

module.exports = router;

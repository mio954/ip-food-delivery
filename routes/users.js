const express = require("express");
const User = require("../models/User");
const UserController = require("../controller/user.controller");

const auth = require("../middleware/authGuard");
const roleGuard = require("../middleware/roleGuard");

const router = express.Router();
const controller = new UserController(new User());

router.get("/", auth, roleGuard(["admin"]), controller.getAll.bind(controller));
router.put(
  "/:id/role",
  auth,
  roleGuard(["admin"]),
  controller.updateRole.bind(controller)
);
router.delete("/:id", auth, roleGuard(["admin"]), controller.delete.bind(controller));
router.post(
  "/",
  auth,
  roleGuard(["admin"]),
  controller.create.bind(controller)
);

module.exports = router;

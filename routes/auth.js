const express = require("express");
const User = require("../models/User");
const AuthController = require("../controller/auth.controller");

const router = express.Router();
const controller = new AuthController(new User());

router.post("/signup", controller.signup.bind(controller));
router.post("/login", controller.login.bind(controller));

module.exports = router;

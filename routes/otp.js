const express = require("express");
const Otp = require("../models/Otp");
const OtpController = require("../controller/otp.controller");

const router = express.Router();
const controller = new OtpController(new Otp());

router.post("/send",controller.sendOtp.bind(controller)   
);

router.post("/verify",controller.verifyOtp.bind(controller) 
);

module.exports = router;

const Otp = require("../models/Otp");
const { sendOtpEmail } = require("../utils/mailer");
const { pool } = require("../db");

class OtpController {
  constructor() {
    this.model = new Otp();
  }

  generateOtp() {
    return Math.floor(100000 + Math.random() * 900000).toString();
  }

  async sendOtp(req, res, next) {
    try {
      const { email } = req.body;

     
      const { rows } = await pool.query(
        "SELECT id FROM users WHERE email=$1",
        [email]
      );

      if (!rows.length) {
        return res.status(404).json({ message: "User not found" });
      }

      const user_id = rows[0].id;
      const otp = this.generateOtp();
      const expires_at = new Date(Date.now() + 5 * 60 * 1000);

      await this.model.create({ user_id, otp, expires_at });
      await sendOtpEmail(email, otp);

      res.json({
        success: true,
        message: "OTP sent",
      });
    } catch (e) {
      next(e);
    }
  }

  async verifyOtp(req, res, next) {
    try {
      const { user_id, otp } = req.body;

      const record = await this.model.findValid(user_id, otp);
      if (!record) {
        return res.status(400).json({
          success: false,
          message: "Invalid or expired OTP",
        });
      }

      await this.model.markUsed(record.id);

      res.json({
        success: true,
        message: "OTP verified",
      });
    } catch (e) {
      next(e);
    }
  }
}

module.exports = OtpController;

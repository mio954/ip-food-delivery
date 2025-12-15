const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");

class AuthController {
  constructor(userModel) {
    this.userModel = userModel;
  }

  async signup(req, res, next) {
    try {
      const { fullname, email, password } = req.body;

      if (!fullname || !email || !password) {
        return res.status(400).json({ message: "All fields required" });
      }

      const exists = await this.userModel.findByEmail(email);
      if (exists) {
        return res.status(409).json({ message: "Email already registered" });
      }

      const hashedPassword = await bcrypt.hash(password, 10);

      const user = await this.userModel.create({
        fullname,
        email,
        password: hashedPassword,
        role_id: 2,
      });

      return res.status(201).json({
        success: true,
        data: user,
      });
    } catch (e) {
      next(e);
    }
  }

  async login(req, res, next) {
  try {
    const { email, password } = req.body;

    const user = await this.userModel.findByEmail(email);
    if (!user) {
      return res.status(401).json({ message: "Invalid email or password" });
    }


    if (password !== user.password) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    const token = jwt.sign(
      {
        id: user.id,
        role: user.role,
      },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.json({ success: true, token });
  } catch (e) {
    next(e);
  }
 }
}
module.exports = AuthController;

require("dotenv").config();
const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
const { connectDB } = require("./db");
const path = require("path");


const roleRoutes = require("./routes/roles");
const userRoutes = require("./routes/users");
const restaurantRoutes = require("./routes/restaurants");
const menuRoutes = require("./routes/menu");
const orderRoutes = require("./routes/orders");
const otpRoutes = require("./routes/otp");

const errorHandler = require("./middleware/error");
const logger = require("./middleware/logger");

const app = express();
const PORT = process.env.PORT || 5000;
const authRoutes = require("./routes/auth");



app.use(cors());
app.use(express.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(logger);
app.use("/api/auth", authRoutes);
app.use("/api/roles", roleRoutes);
app.use("/api/users", userRoutes);
app.use("/api/restaurants", restaurantRoutes);
app.use("/api/menu", menuRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/otp", otpRoutes);
app.use("/uploads", express.static(path.join(process.cwd(), "uploads")));
app.use("/api/order-items", require("./routes/orderItems"));


app.get("/", (req, res) => {res.json({ message: "Food Delivery API is running" });});
app.use(errorHandler);


(async () => {
  await connectDB();
  app.listen(PORT, "0.0.0.0", () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
  });
})();

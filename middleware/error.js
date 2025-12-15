const Log = require("../models/Log");

module.exports = async (err, req, res, next) => {
  try {
    await Log.create({
      error_type: err.name || "Error",
      message: err.message,
      endpoint: `${req.method} ${req.originalUrl}`,
      user_id: req.user?.id 
    });
  } catch (logErr) {
    console.error("LOG SAVE FAILED:", logErr.message);
  }

  res.status(err.status || 500).json({
    success: false,
    message: err.message || "Internal Server Error"
  });
};

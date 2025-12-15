const express = require ("express");

const { uploadSingle, getFileByName } = require("../controller/app.controller");
const authGuard = require("../middleware/authGuard");


const router = express.Router();

router.post("/upload" ,authGuard,uploadSingle);
router.route("/files/:filename").get(getFileByName);



module.exports = router;

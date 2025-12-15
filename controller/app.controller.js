const path = require("path");
const fs = require ("fs");
const multer = require("multer");

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        const uploadDir = path.join(process.cwd(), "uploads");
        if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir), {recursive: true};
        cb(null, uploadDir);
    },
    filename: function (req, file, cb) {
        const name = `${Date.now()}-${file.originalname.replace(/\s+/g, '-')}`;
        cb(null, name);
    },
});

function fileFilter (req, file, cb) {
    const allowed = ["image/jpeg", "image/png", "image/jpg","application/pdf"];
    console.log(file.mimetype)
    if (allowed.includes(file.mimetype)) cb(null,true);
    else cb(new Error ("invalid file type"), false);
}

const upload = multer ({
    storage,
    fileFilter,
    limits: {fileSize: 20 * 1024 * 1024},
});

function uploadSingle(req,res, next){
    const uploader = upload.single("file");
    uploader (req, res, function(err){
        if (err instanceof multer.MulterError){
            return res.status(400).json({message: err.message});
        } else if (err){
            return res.status(400).json({message: err.message});
        }
        if (!req.file) return res.status(400).json({message: "file alga"});
        res.json({
            message: "file amjilttai hadgalagdlaa",
            file: {
                originalname: req.file.originalname,
                filename: req.file.filename,
                size: req.file.size,
                mimetype: req.file.mimetype,
                url: `/uploads/${req.file.filename}`,
            },
        });

    });
}

function getFileByName(req, res, next){
    const {filename} = req.params;
    const filepath = path.join(process.cwd(), "uploads", filename);
    if (!fs.existsSync(filepath)){
        return res.status(404).json({message: "file oldsongui"});
    }
    res.sendFile(filepath);}

module.exports = {uploadSingle, getFileByName};

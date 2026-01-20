/*
const express = require("express");
const router = express.Router();
const { createOne, getAll } = require("../controllers/postController");
const { verifyToken } = require("../middleware/verifyToken");


router.get("/", verifyToken, getAll); 
router.post("/", verifyToken, createOne);

module.exports = router;*/
const express = require("express");
const router = express.Router();
const { verifyToken } = require("../middleware/verifyToken");
const upload=require("../middleware/multer")

const { getAll, incrementComment, incrementShare,createOne } = require("../controllers/postController");

router.get("/",verifyToken, getAll);
router.post("/", verifyToken,upload.single("image"), createOne);
router.post("/:id/comment-increment", incrementComment);
router.post("/:id/share", incrementShare);

module.exports = router;

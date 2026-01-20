const express = require("express");
const router = express.Router();
const { toggleLike, getLikes } = require("../controllers/likeController");
const {verifyToken} = require("../middleware/verifyToken");


router.post("/:postId/like", verifyToken, toggleLike);


module.exports = router;

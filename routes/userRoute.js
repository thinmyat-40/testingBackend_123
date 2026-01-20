const express = require("express");
const router = express.Router();

const {
  //registerUser,
  loginUser,
  //createUser,
 // protect,
} = require("../controllers/userController");
const { updateProfile } = require("../controllers/profileController");
const { verifyToken } = require("../middleware/verifyToken");

//router.post("/register", registerUser);
router.post("/login", loginUser);
router.post("/profile/update",verifyToken, updateProfile);

//router.post("/create", protect, createUser);

module.exports = router;
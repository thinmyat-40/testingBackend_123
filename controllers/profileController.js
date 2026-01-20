const User = require("../models/userModel");

const updateProfile = async (req, res, next) => {
  const userId = req.user._id;
  const { image } = req.body; // base64 string
  try {
    await User.findByIdAndUpdate(userId, { avatarUrl: image });

    res.status(200).json({ message: "Profile updated" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};
module.exports = { updateProfile };
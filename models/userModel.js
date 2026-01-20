const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  username: {
    type: String,
    
  },
  email: {
    type: String,
    
  },
  password: {
    type: String,
    
  },
  avatarUrl: {
    type: String,
    default: "" // ပုံမရှိရင် string အလွတ်ထားမယ်
  },
},
{timestamps:true}
);

module.exports = mongoose.model("User", userSchema);
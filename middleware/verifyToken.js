/*const User = require("../models/userModel");
const jwt = require("jsonwebtoken");

const verifyToken = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith("Bearer "))
      return res.status(401).json({ message: "No token provided" });

    const token = authHeader.split(" ")[1];

    let decoded;
    try {
      decoded = jwt.verify(token, process.env.JWT_SECRET);
    } catch (err) {
      return res.status(401).json({ message: "Invalid token" });
    }

    if (!decoded || !decoded.userId)
      return res.status(401).json({ message: "Invalid token payload" });

    const user = await User.findById(decoded.userId).select("-password");
    if (!user)
      return res.status(401).json({ message: "User not found" });

    req.user = user;
    next();
  } catch (error) {
    console.error("verifyToken error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

module.exports = { verifyToken };
const User = require("../models/userModel");
const jwt = require("jsonwebtoken");

const verifyToken = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith("Bearer "))
      return res.status(401).json({ message: "No token provided" });

    const token = authHeader.split(" ")[1];

    let decoded;
    try {
      decoded = jwt.verify(token,"123");
    } catch (err) {
      return res.status(401).json({ message: "Invalid token" });
    }

    if (!decoded || !decoded.userId)
      return res.status(401).json({ message: "Invalid token payload" });

    const user = await User.findById(decoded.userId).select("-password");
    if (!user)
      return res.status(401).json({ message: "User not found" });

    req.user = user;
    next();
  } catch (error) {
    console.error("verifyToken error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

module.exports = { verifyToken };*/
const User=require("../models/userModel");
const jwt=require("jsonwebtoken");
const verifyToken =async (req,res,next)=>{
try{
    const token=req.headers.authorization.split(" ")[1];
    if(!token){
        return res.status(401).json({message:"Unauthorized"});
    }
    const decoded=jwt.verify(token,"123456");
    console.log(decoded);
    const user=await User.findById(decoded?.userId);
    if(!user){
        return res.status(404).json({message:"User not found"});
    }

    req.user=user;
    next();
    
    }catch(error){
        if(error.name==="JsonWebTokenError"){
            return res.status(401).json({message:"Invalid token"});
        }
        return res.status(500).json({message:"Internal server error"});
    }
    };
    module.exports={verifyToken};


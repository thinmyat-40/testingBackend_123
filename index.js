/*const express = require("express");
const multer=require("multer");
const fs=require("fs");

const mongoose = require("mongoose");
const cors = require("cors");
const userRoute = require("./routes/userRoute");
const postRoute=require("./routes/postRoute");
const likeRoutes = require("./routes/likeRoute");
const { verifyToken } = require("./middleware/verifyToken");

const app = express();
require("dotenv").config();

const storage= multer.diskStorage({
  destination:function(req,file,cb){
    const name=req.user.username;
    //const isExist=fs.existsSync("public/");
    const picName=`public/$(name)`;
   // if(!isExist){
   if(!fs.existsSync(picName)){
    fs.mkdirSync(picName);
    }
    cb(null, picName);
  },
  filename:function(req,file,cb){
    cb(null,Date.now()+"-"+file.originalname);
  },

});
const upload=multer({storage});


app.use(cors());
app.use(express.json());
app.use(express.static("public"))


app.use("/api/users", userRoute);
app.use("/api/posts",postRoute);
app.use("/api/posts", likeRoutes);
app.post("/profile",verifyToken,upload.single("profile-pic"),async(req,res)=>{
  req.user.profilepath=`${req.user.username}/${req.file.filename}`;
  await req.user.save();
  res.json({
    message:"profile uploaded successfully",
  image:req.user.profilepath,});
  console.log(req.file);
});
app.get("/profile",verifyToken,async(req,res)=>{
  if(!req.user)
  return res.status(404).json({message:"User not found"});
  res.json({
    name:req.user.username,
    email:req.user.email,
    profilepath:req.user.profilepath || null,
  })
});
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));

app.listen(process.env.PORT, () =>
  console.log(`Server running on port ${process.env.PORT}`)
);*/
const express = require("express");
const multer = require("multer");
const fs = require("fs");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const userRoute = require("./routes/userRoute");
const postRoute = require("./routes/postRoute");
const likeRoutes = require("./routes/likeRoute");
const { verifyToken } = require("./middleware/verifyToken");
//const path=require("path");

const app = express();

/* ================= Multer Storage ================= 
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    // verifyToken က req.user ထည့်ပေးထားရမယ်
    const name = req.user.username;
   const dir = `public/${name}`;
   

    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }

    cb(null, dir);
  },

  filename: function (req, file, cb) {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

const upload = multer({ storage });
*/

app.use(cors());
app.use(express.json({limit:"50mb"}));
app.use(express.urlencoded({limit:"50mb",extended:true}));
app.use(express.static("uploads"));


app.use("/api/users", userRoute);
app.use("/api/posts", postRoute);
app.use("/api/posts", likeRoutes);


/*
app.post(
  "/profile",
  verifyToken,
  upload.single("profile-pic"),
  async (req, res) => {
    const folderName=req.user.username;
    req.user.profilepath = `${folderName}/${req.file.filename}`;
    await req.user.save();

    res.json({
      message: "Profile uploaded successfully",
      image: req.user.profilepath,
    });
  }
);

*/
app.get("/profile", verifyToken, async (req, res) => {
  if (!req.user) {
    return res.status(404).json({ message: "User not found" });
  }

  res.json({
    name: req.user.username,
    email: req.user.email,
    avatarUrl: req.user.avatarUrl || null,
    
  });
  
});


mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));


app.listen(process.env.PORT, () => {
  console.log(`Server running on port ${process.env.PORT}`);
});

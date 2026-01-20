/*
const Post = require("../models/postModel");
const Like = require("../models/likeModel");
const createOne = async (req, res) => {
  try {
    const { title, content } = req.body;
    const user = req.user;

    const post = await Post.create({
      title,
      content,
      author: user._id,
    });

    res.status(201).json({ message: "Post Created successfully", data: post });
  } catch (error) {
    console.error("Create post error:", error);
    res.status(500).json({ message: "Error creating post" });
  }
};


const getAll = async (req, res) => {
  try {
    // 1. Post အားလုံးကို အရင်ယူမယ်
    const posts = await Post.find().populate("author", "username email profilepath");

    // 2. Token ကနေပါလာတဲ့ User ID ကို ယူမယ် (Login မဝင်ထားရင် null ဖြစ်နေမယ်)
    const userId = req.user ? req.user._id : null;

    // 3. Post တစ်ခုချင်းစီမှာ User Like ထားလား စစ်မယ်
    const postsWithLikeStatus = await Promise.all(
      posts.map(async (post) => {
        let likedByUser = false;
        
        if (userId) {
          const existingLike = await Like.findOne({
            user: userId,
            post: post._id,
          });
          likedByUser = !!existingLike; // ရှိရင် true, မရှိရင် false
        }

        // Mongoose document ကို JSON object ပြောင်းပြီး field အသစ်ထည့်
        return { ...post.toObject(), likedByUser };
      })
    );

    res.status(200).json({
      message: "Posts fetched successfully",
      data: postsWithLikeStatus,
    });
  } catch (error) {
    console.error("Error fetching posts:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

module.exports = { createOne, getAll };*/


// Post အားလုံးယူခြင်း
/*const getAll = async (req, res) => {
  try {
    const posts = await Post.find().populate("author", "username email profilepath");
    const userId = req.user ? req.user._id : null;

    const postsWithData = await Promise.all(
      posts.map(async (post) => {
        let likedByUser = false;
        if (userId) {
          const existingLike = await Like.findOne({ user: userId, post: post._id });
          likedByUser = !!existingLike;
        }
        return { ...post.toObject(), likedByUser };
      })
    );
    res.status(200).json({ data: postsWithData });
  } catch (error) {
    res.status(500).json({ message: "Internal server error" });
  }
};*/
const Post = require("../models/postModel");
const Like = require("../models/likeModel");
/*const createOne = async (req, res) => {
  try {
    const { title, content } = req.body;
    const user = req.user;

    const post = await Post.create({
      title,
      content,
      author: user._id,
    });

    res.status(201).json({ message: "Post Created successfully", data: post });
  } catch (error) {
    console.error("Create post error:", error);
    res.status(500).json({ message: "Error creating post" });
  }
};*/
const createOne = async (req, res) => {
  try {
    const { title, content } = req.body;
    const user = req.user;

    
    const imagePath = req.file ? req.file.filename :null;
    

    const post = await Post.create({
      title,
      content,
      image: imagePath,
      author:user._id,
       
    });

    res.status(201).json({ message: "Post Created successfully", data: post });
    console.log("Body Data:",req.body);
    console.log("File Data:",req.file);
  } catch (error) {
    console.error("Create post error:", error);
    res.status(500).json({ message: "Error creating post" });
  }
};
/*
const getAll = async (req, res) => {
  try {
    
    const posts = await Post.find()
      .populate("author", "username email profilepath")
      .sort({ createdAt: -1 }); 

    const userId = req.user ? req.user._id : null;

    
    const postsWithData = await Promise.all(
      posts.map(async (post) => {
        let likedByUser = false;
        
        if (userId) {
          const existingLike = await Like.findOne({
            user: userId,
            post: post._id,
          });
          likedByUser = !!existingLike;
        }

  
        const postObj = post.toObject();
        
        return { 
          ...postObj, 
          likedByUser,
          
          likesCount: postObj.likesCount || 0,
          commentsCount: postObj.commentsCount || 0,
          sharesCount: postObj.sharesCount || 0
        };
      })
    );

    res.status(200).json({
      message: "Posts fetched successfully",
      data: postsWithData, 
    });
  } catch (error) {
    console.error("Error fetching posts:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};*/
const getAll = async (req, res) => {
  try {
    const posts = await Post.find()
      .populate("author", "username email avatarUrl")
      .sort({ createdAt: -1 });

    const userId = req.user ? req.user._id : null;

    const postsWithData = await Promise.all(
      posts.map(async (post) => {
        let likedByUser = false;
        
        if (userId) {
          const existingLike = await Like.findOne({
            user: userId,
            post: post._id,
          });
          likedByUser = !!existingLike;
        }

        const postObj = post.toObject();
        
        return { 
          ...postObj, 
          likedByUser,
          
          image: postObj.image ||null, 
          
          likesCount: postObj.likesCount || 0,
          commentsCount: postObj.commentsCount || 0,
          sharesCount: postObj.sharesCount || 0
        };
      })
    );

    res.status(200).json({
      message: "Posts fetched successfully",
      data: postsWithData, 
    });
  } catch (error) {
    console.error("Error fetching posts:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

const incrementComment = async (req, res) => {
  try {
    const post = await Post.findByIdAndUpdate(
      req.params.id,
      { $inc: { commentsCount: 1 } },
      { new: true }
    );
    res.json({ commentsCount: post.commentsCount });
  } catch (error) {
    res.status(500).json({ message: "Error incrementing comment" });
  }
};


const incrementShare = async (req, res) => {
  try {
    const post = await Post.findByIdAndUpdate(
      req.params.id,
      { $inc: { sharesCount: 1 } },
      { new: true }
    );
    res.json({ sharesCount: post.sharesCount });
  } catch (error) {
    res.status(500).json({ message: "Error incrementing share" });
  }
};

module.exports = {createOne,getAll, incrementComment, incrementShare };


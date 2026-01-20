const Like = require("../models/likeModel");
const Post = require("../models/postModel");


const toggleLike=async (req, res)=> {
    

try {
    const userId = req.user.id;
    const postId = req.params.postId;

    const existing = await Like.findOne({ user: userId, post: postId });

    if (existing) {
      
      await existing.deleteOne();
      await Post.findByIdAndUpdate(postId, { $inc: { likesCount: -1 } });
      return res.status(200).json({ status: "unliked", message: "You unliked this post" });
    }

    
    await Like.create({ user: userId, post: postId });
    await Post.findByIdAndUpdate(postId, { $inc: { likesCount: 1 } });
    return res.status(200).json({ status: "liked", message: "You liked this post" });
    
  } catch (err) {
    
    if (err.code === 11000) {
      return res.status(400).json({ status: "already_liked", message: "You already liked this post" });
    }
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
};




module.exports = {
  toggleLike,
  
};

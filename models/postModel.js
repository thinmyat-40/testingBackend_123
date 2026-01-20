const mongoose=require("mongoose");
const {Schema}=mongoose;
const postSchema=new Schema({
    title:{
        type:String,
    },
    content:{
        type:String,
    },
    image:{
        type:String,
        default:null,
    },
    
    author:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
    },
    likesCount:{
        type: Number,
        default: 0,
    },
    commentsCount:{
        type: Number,
        default: 0,

    },
    sharesCount:{
        type: Number,
        default: 0,

    }
    
},
{timestamps:true});
const Post=mongoose.model("Post",postSchema);
module.exports=Post;
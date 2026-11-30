const jwt = require("jsonwebtoken");
const mongoose = require("mongoose");
const Conversations = require('../models/conversation');
const Message = require('../models/message')

exports.getReqConversation = async(req,res,next) =>{
  try{
    const conv_id = req.params.conv_id;
    const Messages = await Message.find({conversationId:conv_id}).sort({ updatedAt: 1 })
     res.status(200).json({
      success: true,
      Message:Messages
    });
  }
  catch(error){
    console.log("Error aa gaya particular conversation fetch me.")
    res.status(500).json({
      success: false,
      message: error})
  }
}
exports.getConversations = async(req,res,next)=>{
  try{
    const token = req.cookies.token;
    const {userId} = jwt.verify(token,process.env.JWT_SECRET)
    const conversations =  await Conversations.find({ userId }).sort({ updatedAt: -1 });
     res.status(200).json({
      success: true,
      conversations
    });
  }
  catch(error){
    console.log("Error aa gaya conversation fetch me.")
    res.status(500).json({
      success: false,
      message: error.message})
  }
}

exports.deleteConversation = async(req,res,next)=>{
  try{
    const token = req.cookies.token;
    if (!token) {
      return res.status(401).json({
        success: false,
        message: "Authentication required"
      });
    }

    let userId;
    try {
      ({ userId } = jwt.verify(token,process.env.JWT_SECRET));
    } catch (error) {
      return res.status(401).json({
        success: false,
        message: "Invalid or expired token"
      });
    }

    const { conv_id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(conv_id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid conversation id"
      });
    }

    const conversation = await Conversations.findOne({ _id: conv_id, userId });
    if (!conversation) {
      return res.status(404).json({
        success: false,
        message: "Conversation not found"
      });
    }

    await Message.deleteMany({ conversationId: conversation._id });
    await Conversations.deleteOne({ _id: conversation._id, userId });

    return res.status(200).json({
      success: true,
      conversationId: conv_id
    });
  }
  catch(error){
    console.log("Error while deleting conversation:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to delete conversation"
    });
  }
}
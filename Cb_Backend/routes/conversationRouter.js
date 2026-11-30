const express = require('express')
const {getConversations,getReqConversation,deleteConversation} = require('../controllers/conversationsController')
const ConversationsRouter = express.Router()

ConversationsRouter.get('/',getConversations )
ConversationsRouter.delete('/:conv_id',deleteConversation)
ConversationsRouter.get('/:conv_id',getReqConversation )



module.exports = ConversationsRouter;
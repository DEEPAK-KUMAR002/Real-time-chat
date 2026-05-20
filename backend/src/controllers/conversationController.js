import Conversation from "../models/Conversation.js";
import Message from "../models/Message.js";
import User from "../models/User.js";
import asyncHandler from "../utils/asyncHandler.js";

const withUnreadCount = async (conversation, userId) => {
  const unreadCount = await Message.countDocuments({
    conversation: conversation._id,
    recipient: userId,
    status: { $ne: "seen" }
  });

  return {
    ...conversation.toObject(),
    unreadCount
  };
};

export const getConversations = asyncHandler(async (req, res) => {
  const conversations = await Conversation.find({ participants: req.user._id })
    .populate("participants", "-password")
    .populate({
      path: "lastMessage",
      populate: [
        { path: "sender", select: "name avatar" },
        { path: "recipient", select: "name avatar" }
      ]
    })
    .sort({ updatedAt: -1 });

  const payload = await Promise.all(
    conversations.map((conversation) => withUnreadCount(conversation, req.user._id))
  );

  res.json({ conversations: payload });
});

export const createOrGetConversation = asyncHandler(async (req, res) => {
  const { participantId } = req.body;

  if (!participantId || participantId === req.user._id.toString()) {
    res.status(400);
    throw new Error("A valid participantId is required");
  }

  const participant = await User.findById(participantId);
  if (!participant) {
    res.status(404);
    throw new Error("Participant not found");
  }

  let conversation = await Conversation.findOne({
    participants: { $all: [req.user._id, participantId], $size: 2 }
  })
    .populate("participants", "-password")
    .populate("lastMessage");

  if (!conversation) {
    conversation = await Conversation.create({
      participants: [req.user._id, participantId]
    });
    conversation = await conversation.populate("participants", "-password");
  }

  const payload = await withUnreadCount(conversation, req.user._id);
  res.status(200).json({ conversation: payload });
});

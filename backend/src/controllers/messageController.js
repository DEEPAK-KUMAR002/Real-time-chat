import Conversation from "../models/Conversation.js";
import Message from "../models/Message.js";
import asyncHandler from "../utils/asyncHandler.js";
import { emitToUser, isUserOnline } from "../socket/index.js";

const populateMessage = (query) =>
  query
    .populate("sender", "name avatar isOnline lastSeen")
    .populate("recipient", "name avatar isOnline lastSeen");

export const getMessages = asyncHandler(async (req, res) => {
  const { conversationId } = req.params;

  const conversation = await Conversation.findOne({
    _id: conversationId,
    participants: req.user._id
  });

  if (!conversation) {
    res.status(404);
    throw new Error("Conversation not found");
  }

  const messages = await populateMessage(
    Message.find({ conversation: conversationId }).sort({ createdAt: 1 })
  );

  res.json({ messages });
});

export const sendMessage = asyncHandler(async (req, res) => {
  const { conversationId, text } = req.body;

  if (!conversationId || !text?.trim()) {
    res.status(400);
    throw new Error("conversationId and text are required");
  }

  const conversation = await Conversation.findOne({
    _id: conversationId,
    participants: req.user._id
  });

  if (!conversation) {
    res.status(404);
    throw new Error("Conversation not found");
  }

  const recipientId = conversation.participants.find(
    (participantId) => participantId.toString() !== req.user._id.toString()
  );

  const online = isUserOnline(recipientId);
  const message = await Message.create({
    conversation: conversationId,
    sender: req.user._id,
    recipient: recipientId,
    text: text.trim(),
    status: online ? "delivered" : "sent",
    deliveredAt: online ? new Date() : null
  });

  conversation.lastMessage = message._id;
  await conversation.save();

  const populatedMessage = await populateMessage(Message.findById(message._id));

  emitToUser(recipientId, "message:new", { message: populatedMessage });
  emitToUser(req.user._id, "message:sent", { message: populatedMessage });

  res.status(201).json({ message: populatedMessage });
});

export const markConversationSeen = asyncHandler(async (req, res) => {
  const { conversationId } = req.params;

  const conversation = await Conversation.findOne({
    _id: conversationId,
    participants: req.user._id
  });

  if (!conversation) {
    res.status(404);
    throw new Error("Conversation not found");
  }

  const seenAt = new Date();
  const result = await Message.updateMany(
    {
      conversation: conversationId,
      recipient: req.user._id,
      status: { $ne: "seen" }
    },
    { status: "seen", seenAt }
  );

  const otherParticipant = conversation.participants.find(
    (participantId) => participantId.toString() !== req.user._id.toString()
  );

  emitToUser(otherParticipant, "message:seen", {
    conversationId,
    seenBy: req.user._id,
    seenAt
  });

  res.json({ modifiedCount: result.modifiedCount, seenAt });
});

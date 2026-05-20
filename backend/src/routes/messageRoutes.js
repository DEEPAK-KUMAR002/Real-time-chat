import express from "express";
import {
  getMessages,
  markConversationSeen,
  sendMessage
} from "../controllers/messageController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/:conversationId", protect, getMessages);
router.post("/", protect, sendMessage);
router.patch("/:conversationId/seen", protect, markConversationSeen);

export default router;

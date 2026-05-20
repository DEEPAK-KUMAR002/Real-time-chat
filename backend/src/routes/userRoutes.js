import express from "express";
import { getUserById, getUsers, updateProfile } from "../controllers/userController.js";
import { protect } from "../middleware/authMiddleware.js";
import { uploadAvatar } from "../middleware/uploadMiddleware.js";

const router = express.Router();

router.get("/", protect, getUsers);
router.get("/:id", protect, getUserById);
router.put("/profile", protect, uploadAvatar, updateProfile);

export default router;

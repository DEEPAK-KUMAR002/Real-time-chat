import User from "../models/User.js";
import asyncHandler from "../utils/asyncHandler.js";
import { avatarToDataUri } from "../utils/avatar.js";

export const getUsers = asyncHandler(async (req, res) => {
  const keyword = req.query.search
    ? {
        $or: [
          { name: { $regex: req.query.search, $options: "i" } },
          { email: { $regex: req.query.search, $options: "i" } }
        ]
      }
    : {};

  const users = await User.find({
    _id: { $ne: req.user._id },
    ...keyword
  })
    .select("-password")
    .sort({ isOnline: -1, name: 1 });

  res.json({ users });
});

export const updateProfile = asyncHandler(async (req, res) => {
  const { name, bio } = req.body;
  const updates = {};

  if (name) updates.name = name.trim();
  if (bio !== undefined) updates.bio = bio.trim();
  if (req.file) updates.avatar = { url: avatarToDataUri(req.file) };

  const user = await User.findByIdAndUpdate(req.user._id, updates, {
    new: true,
    runValidators: true
  }).select("-password");

  res.json({ user });
});

export const getUserById = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id).select("-password");
  if (!user) {
    res.status(404);
    throw new Error("User not found");
  }

  res.json({ user });
});

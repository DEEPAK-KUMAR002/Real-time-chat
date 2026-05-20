import { Server } from "socket.io";
import jwt from "jsonwebtoken";
import User from "../models/User.js";

let io;
const onlineUsers = new Map();

export const initializeSocket = (httpServer) => {
  io = new Server(httpServer, {
    cors: {
      origin: (process.env.CLIENT_URL || "http://localhost:5173")
        .split(",")
        .map((origin) => origin.trim()),
      credentials: true
    }
  });

  io.use(async (socket, next) => {
    try {
      const token = socket.handshake.auth?.token;
      if (!token) return next(new Error("Authentication token missing"));

      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      const user = await User.findById(decoded.id).select("-password");
      if (!user) return next(new Error("User not found"));

      socket.user = user;
      next();
    } catch (_error) {
      next(new Error("Socket authentication failed"));
    }
  });

  io.on("connection", async (socket) => {
    const userId = socket.user._id.toString();
    onlineUsers.set(userId, socket.id);

    await User.findByIdAndUpdate(userId, {
      isOnline: true,
      lastSeen: new Date()
    });

    io.emit("presence:update", { userId, isOnline: true });

    socket.on("typing:start", ({ conversationId, recipientId }) => {
      emitToUser(recipientId, "typing:start", { conversationId, userId });
    });

    socket.on("typing:stop", ({ conversationId, recipientId }) => {
      emitToUser(recipientId, "typing:stop", { conversationId, userId });
    });

    socket.on("disconnect", async () => {
      onlineUsers.delete(userId);
      const lastSeen = new Date();

      await User.findByIdAndUpdate(userId, {
        isOnline: false,
        lastSeen
      });

      io.emit("presence:update", { userId, isOnline: false, lastSeen });
    });
  });

  return io;
};

export const getIO = () => {
  if (!io) throw new Error("Socket.io is not initialized");
  return io;
};

export const isUserOnline = (userId) => onlineUsers.has(userId.toString());

export const emitToUser = (userId, event, payload) => {
  const socketId = onlineUsers.get(userId?.toString());
  if (socketId && io) {
    io.to(socketId).emit(event, payload);
  }
};

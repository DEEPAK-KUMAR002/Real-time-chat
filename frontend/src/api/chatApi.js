import api from "./http.js";

export const fetchConversations = async () => {
  const { data } = await api.get("/conversations");
  return data;
};

export const createConversation = async (participantId) => {
  const { data } = await api.post("/conversations", { participantId });
  return data;
};

export const fetchMessages = async (conversationId) => {
  const { data } = await api.get(`/messages/${conversationId}`);
  return data;
};

export const sendMessage = async ({ conversationId, text }) => {
  const { data } = await api.post("/messages", { conversationId, text });
  return data;
};

export const markSeen = async (conversationId) => {
  const { data } = await api.patch(`/messages/${conversationId}/seen`);
  return data;
};

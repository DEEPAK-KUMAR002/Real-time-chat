import { useCallback, useEffect, useMemo, useState } from "react";
import {
  createConversation,
  fetchConversations,
  fetchMessages,
  markSeen,
  sendMessage
} from "../api/chatApi.js";
import { fetchUsers } from "../api/userApi.js";
import ChatWindow from "../components/chat/ChatWindow.jsx";
import ConversationList from "../components/chat/ConversationList.jsx";
import UserSearch from "../components/chat/UserSearch.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import { useSocket } from "../context/SocketContext.jsx";
import useDebounce from "../hooks/useDebounce.js";

const normalizeConversation = (conversation, currentUserId) => ({
  ...conversation,
  otherUser: conversation.participants?.find((participant) => participant._id !== currentUserId)
});

const ChatPage = () => {
  const { user } = useAuth();
  const { socket } = useSocket();
  const [conversations, setConversations] = useState([]);
  const [users, setUsers] = useState([]);
  const [activeConversation, setActiveConversation] = useState(null);
  const [messages, setMessages] = useState([]);
  const [chatSearch, setChatSearch] = useState("");
  const [userSearch, setUserSearch] = useState("");
  const [loadingConversations, setLoadingConversations] = useState(true);
  const [loadingUsers, setLoadingUsers] = useState(false);
  const [loadingMessages, setLoadingMessages] = useState(false);
  const [typingConversationId, setTypingConversationId] = useState(null);
  const debouncedUserSearch = useDebounce(userSearch);

  const loadConversations = useCallback(async () => {
    setLoadingConversations(true);
    try {
      const data = await fetchConversations();
      setConversations(
        data.conversations.map((conversation) => normalizeConversation(conversation, user._id))
      );
    } finally {
      setLoadingConversations(false);
    }
  }, [user._id]);

  useEffect(() => {
    loadConversations();
  }, [loadConversations]);

  useEffect(() => {
    const loadUsers = async () => {
      setLoadingUsers(true);
      try {
        const data = await fetchUsers(debouncedUserSearch);
        setUsers(data.users);
      } finally {
        setLoadingUsers(false);
      }
    };

    loadUsers();
  }, [debouncedUserSearch]);

  const selectConversation = async (conversation) => {
    setActiveConversation(conversation);
    setLoadingMessages(true);
    try {
      const data = await fetchMessages(conversation._id);
      setMessages(data.messages);
      await markSeen(conversation._id);
      setConversations((previous) =>
        previous.map((item) =>
          item._id === conversation._id ? { ...item, unreadCount: 0 } : item
        )
      );
    } finally {
      setLoadingMessages(false);
    }
  };

  const startConversation = async (participantId) => {
    const data = await createConversation(participantId);
    const conversation = normalizeConversation(data.conversation, user._id);
    setConversations((previous) => {
      const exists = previous.some((item) => item._id === conversation._id);
      return exists ? previous : [conversation, ...previous];
    });
    await selectConversation(conversation);
  };

  const handleSend = async (text) => {
    const data = await sendMessage({ conversationId: activeConversation._id, text });
    setMessages((previous) => {
      if (previous.some((item) => item._id === data.message._id)) return previous;
      return [...previous, data.message];
    });
    setConversations((previous) =>
      previous.map((conversation) =>
        conversation._id === activeConversation._id
          ? { ...conversation, lastMessage: data.message }
          : conversation
      )
    );
  };

  useEffect(() => {
    if (!socket) return undefined;

    const handleNewMessage = async ({ message }) => {
      let conversationExists = false;

      setConversations((previous) =>
        previous.map((conversation) => {
          if (conversation._id !== message.conversation) return conversation;
          conversationExists = true;

          return {
            ...conversation,
            lastMessage: message,
            unreadCount:
              activeConversation?._id === message.conversation
                ? 0
                : (conversation.unreadCount || 0) + 1
          };
        })
      );

      if (!conversationExists) {
        await loadConversations();
      }

      if (activeConversation?._id === message.conversation) {
        setMessages((previous) => [...previous, message]);
        await markSeen(message.conversation);
      }
    };

    const handleSeen = ({ conversationId, seenAt }) => {
      setMessages((previous) =>
        previous.map((message) =>
          message.conversation === conversationId && message.sender._id === user._id
            ? { ...message, status: "seen", seenAt }
            : message
        )
      );
    };

    const handleTypingStart = ({ conversationId }) => setTypingConversationId(conversationId);
    const handleTypingStop = () => setTypingConversationId(null);
    const handlePresenceUpdate = ({ userId, isOnline, lastSeen }) => {
      const applyPresence = (participant) =>
        participant?._id === userId ? { ...participant, isOnline, lastSeen } : participant;

      setUsers((previous) =>
        previous.map((item) => (item._id === userId ? { ...item, isOnline, lastSeen } : item))
      );
      setConversations((previous) =>
        previous.map((conversation) => ({
          ...conversation,
          participants: conversation.participants.map(applyPresence),
          otherUser: applyPresence(conversation.otherUser)
        }))
      );
      setActiveConversation((previous) =>
        previous
          ? {
              ...previous,
              participants: previous.participants.map(applyPresence),
              otherUser: applyPresence(previous.otherUser)
            }
          : previous
      );
    };

    socket.on("message:new", handleNewMessage);
    socket.on("message:sent", ({ message }) => {
      setMessages((previous) =>
        previous.map((item) => (item._id === message._id ? message : item))
      );
    });
    socket.on("message:seen", handleSeen);
    socket.on("typing:start", handleTypingStart);
    socket.on("typing:stop", handleTypingStop);
    socket.on("presence:update", handlePresenceUpdate);

    return () => {
      socket.off("message:new", handleNewMessage);
      socket.off("message:sent");
      socket.off("message:seen", handleSeen);
      socket.off("typing:start", handleTypingStart);
      socket.off("typing:stop", handleTypingStop);
      socket.off("presence:update", handlePresenceUpdate);
    };
  }, [socket, activeConversation, user._id, loadConversations]);

  const filteredConversations = useMemo(() => {
    const keyword = chatSearch.toLowerCase();
    return conversations.filter((conversation) =>
      conversation.otherUser?.name?.toLowerCase().includes(keyword)
    );
  }, [conversations, chatSearch]);

  const emitTyping = (event) => {
    if (!socket || !activeConversation) return;
    socket.emit(event, {
      conversationId: activeConversation._id,
      recipientId: activeConversation.otherUser._id
    });
  };

  return (
    <div className="grid min-h-0 grid-cols-1 lg:grid-cols-[320px_280px_1fr]">
      <ConversationList
        conversations={filteredConversations}
        activeConversationId={activeConversation?._id}
        onSelect={selectConversation}
        loading={loadingConversations}
        search={chatSearch}
        onSearchChange={setChatSearch}
      />
      <UserSearch
        search={userSearch}
        onSearchChange={setUserSearch}
        users={users}
        loading={loadingUsers}
        onStartConversation={startConversation}
      />
      <ChatWindow
        conversation={activeConversation}
        messages={messages}
        loading={loadingMessages}
        onSend={handleSend}
        onTypingStart={() => emitTyping("typing:start")}
        onTypingStop={() => emitTyping("typing:stop")}
        typing={typingConversationId === activeConversation?._id}
      />
    </div>
  );
};

export default ChatPage;

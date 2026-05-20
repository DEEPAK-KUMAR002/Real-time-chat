import { useEffect, useRef } from "react";
import { MessageSquare } from "lucide-react";
import ChatHeader from "./ChatHeader.jsx";
import MessageBubble from "./MessageBubble.jsx";
import MessageComposer from "./MessageComposer.jsx";
import Spinner from "../ui/Spinner.jsx";
import { useAuth } from "../../context/AuthContext.jsx";

const ChatWindow = ({
  conversation,
  messages,
  loading,
  onSend,
  onTypingStart,
  onTypingStop,
  typing
}) => {
  const { user } = useAuth();
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, conversation?._id]);

  if (!conversation) {
    return (
      <main className="grid min-h-0 place-items-center bg-slate-50 p-6 dark:bg-slate-950">
        <div className="text-center">
          <div className="mx-auto mb-4 grid h-14 w-14 place-items-center rounded-lg bg-sky-100 text-sky-700 dark:bg-sky-950 dark:text-sky-300">
            <MessageSquare size={28} />
          </div>
          <h2 className="text-lg font-bold">Choose a conversation</h2>
          <p className="mt-1 text-sm text-slate-500">Search contacts or select an existing chat.</p>
        </div>
      </main>
    );
  }

  return (
    <main className="grid min-h-0 grid-rows-[auto_1fr_auto] bg-slate-50 dark:bg-slate-950">
      <ChatHeader conversation={conversation} typing={typing} />
      <div className="min-h-0 overflow-y-auto p-4">
        {loading ? (
          <div className="grid h-full place-items-center">
            <Spinner label="Loading messages" />
          </div>
        ) : (
          <div className="space-y-3">
            {messages.map((message) => (
              <MessageBubble
                key={message._id}
                message={message}
                isOwn={message.sender._id === user._id}
              />
            ))}
            <div ref={bottomRef} />
          </div>
        )}
      </div>
      <MessageComposer
        disabled={!conversation}
        onSend={onSend}
        onTypingStart={onTypingStart}
        onTypingStop={onTypingStop}
      />
    </main>
  );
};

export default ChatWindow;

import { Search } from "lucide-react";
import Avatar from "../ui/Avatar.jsx";
import Input from "../ui/Input.jsx";
import Spinner from "../ui/Spinner.jsx";
import { formatMessageTime } from "../../utils/formatters.js";

const ConversationList = ({
  conversations,
  activeConversationId,
  onSelect,
  loading,
  search,
  onSearchChange
}) => {
  return (
    <aside className="flex min-h-0 flex-col border-r border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
      <div className="border-b border-slate-200 p-4 dark:border-slate-800">
        <div className="mb-3 flex items-center justify-between">
          <h1 className="text-lg font-bold">Chats</h1>
        </div>
        <div className="relative">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            size={16}
          />
          <Input
            value={search}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Search conversations"
            className="pl-9"
          />
        </div>
      </div>
      <div className="min-h-0 flex-1 overflow-y-auto">
        {loading ? (
          <div className="p-6">
            <Spinner label="Loading chats" />
          </div>
        ) : conversations.length ? (
          conversations.map((conversation) => {
            const otherUser = conversation.otherUser;
            const isActive = activeConversationId === conversation._id;
            return (
              <button
                key={conversation._id}
                onClick={() => onSelect(conversation)}
                className={`flex w-full items-center gap-3 border-b border-slate-100 px-4 py-3 text-left transition dark:border-slate-800 ${
                  isActive
                    ? "bg-sky-50 dark:bg-sky-950/50"
                    : "hover:bg-slate-50 dark:hover:bg-slate-800/70"
                }`}
              >
                <Avatar user={otherUser} showStatus />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <p className="truncate text-sm font-semibold">{otherUser?.name}</p>
                    {conversation.lastMessage ? (
                      <span className="shrink-0 text-[11px] text-slate-500">
                        {formatMessageTime(conversation.lastMessage.createdAt)}
                      </span>
                    ) : null}
                  </div>
                  <p className="truncate text-xs text-slate-500 dark:text-slate-400">
                    {conversation.lastMessage?.text || "No messages yet"}
                  </p>
                </div>
                {conversation.unreadCount > 0 ? (
                  <span className="grid h-5 min-w-5 place-items-center rounded-full bg-sky-600 px-1.5 text-xs font-bold text-white">
                    {conversation.unreadCount}
                  </span>
                ) : null}
              </button>
            );
          })
        ) : (
          <p className="p-6 text-center text-sm text-slate-500">No conversations found</p>
        )}
      </div>
    </aside>
  );
};

export default ConversationList;

import Avatar from "../ui/Avatar.jsx";
import { formatRelativeTime } from "../../utils/formatters.js";

const ChatHeader = ({ conversation, typing }) => {
  const user = conversation?.otherUser;

  return (
    <div className="flex items-center gap-3 border-b border-slate-200 bg-white px-4 py-3 dark:border-slate-800 dark:bg-slate-900">
      <Avatar user={user} showStatus />
      <div className="min-w-0">
        <p className="truncate font-semibold">{user?.name || "Select a chat"}</p>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          {typing ? "Typing..." : user?.isOnline ? "Online" : formatRelativeTime(user?.lastSeen)}
        </p>
      </div>
    </div>
  );
};

export default ChatHeader;

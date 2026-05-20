import { Check, CheckCheck } from "lucide-react";
import { formatMessageTime } from "../../utils/formatters.js";

const MessageBubble = ({ message, isOwn }) => {
  return (
    <div className={`flex ${isOwn ? "justify-end" : "justify-start"}`}>
      <div
        className={`max-w-[78%] rounded-2xl px-4 py-2 shadow-sm ${
          isOwn
            ? "rounded-br-md bg-sky-600 text-white"
            : "rounded-bl-md bg-white text-slate-900 dark:bg-slate-800 dark:text-slate-100"
        }`}
      >
        <p className="whitespace-pre-wrap break-words text-sm leading-relaxed">{message.text}</p>
        <div
          className={`mt-1 flex items-center justify-end gap-1 text-[11px] ${
            isOwn ? "text-sky-100" : "text-slate-500 dark:text-slate-400"
          }`}
        >
          <span>{formatMessageTime(message.createdAt)}</span>
          {isOwn ? (
            message.status === "seen" ? (
              <CheckCheck size={14} className="text-emerald-200" />
            ) : message.status === "delivered" ? (
              <CheckCheck size={14} />
            ) : (
              <Check size={14} />
            )
          ) : null}
        </div>
      </div>
    </div>
  );
};

export default MessageBubble;

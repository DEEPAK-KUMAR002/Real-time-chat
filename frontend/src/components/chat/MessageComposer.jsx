import { SendHorizonal } from "lucide-react";
import { useState } from "react";
import Button from "../ui/Button.jsx";

const MessageComposer = ({ disabled, onSend, onTypingStart, onTypingStop }) => {
  const [text, setText] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    const trimmed = text.trim();
    if (!trimmed) return;
    onSend(trimmed);
    setText("");
    onTypingStop?.();
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex items-end gap-2 border-t border-slate-200 bg-white p-3 dark:border-slate-800 dark:bg-slate-900"
    >
      <textarea
        value={text}
        onChange={(event) => {
          setText(event.target.value);
          onTypingStart?.();
        }}
        onBlur={onTypingStop}
        placeholder="Write a message"
        rows={1}
        disabled={disabled}
        className="max-h-32 min-h-11 flex-1 resize-none rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-900 outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-200 disabled:opacity-60 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:focus:ring-sky-900"
      />
      <Button type="submit" disabled={disabled || !text.trim()} className="h-11 px-3">
        <SendHorizonal size={18} />
      </Button>
    </form>
  );
};

export default MessageComposer;

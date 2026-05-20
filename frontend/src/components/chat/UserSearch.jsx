import { Search } from "lucide-react";
import Avatar from "../ui/Avatar.jsx";
import Input from "../ui/Input.jsx";
import Spinner from "../ui/Spinner.jsx";

const UserSearch = ({ search, onSearchChange, users, loading, onStartConversation }) => {
  return (
    <section className="border-r border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
      <div className="border-b border-slate-200 p-4 dark:border-slate-800">
        <h2 className="mb-3 text-sm font-bold uppercase tracking-wide text-slate-500">
          Contacts
        </h2>
        <div className="relative">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            size={16}
          />
          <Input
            value={search}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Find people"
            className="pl-9"
          />
        </div>
      </div>
      <div className="max-h-72 overflow-y-auto p-2 lg:max-h-none">
        {loading ? (
          <div className="p-4">
            <Spinner label="Finding users" />
          </div>
        ) : users.length ? (
          users.map((user) => (
            <button
              key={user._id}
              onClick={() => onStartConversation(user._id)}
              className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              <Avatar user={user} showStatus />
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold">{user.name}</p>
                <p className="truncate text-xs text-slate-500 dark:text-slate-400">
                  {user.email}
                </p>
              </div>
            </button>
          ))
        ) : (
          <p className="p-4 text-sm text-slate-500">No users found</p>
        )}
      </div>
    </section>
  );
};

export default UserSearch;

import { getInitials } from "../../utils/formatters.js";

const Avatar = ({ user, size = "md", showStatus = false }) => {
  const sizes = {
    sm: "h-9 w-9 text-xs",
    md: "h-11 w-11 text-sm",
    lg: "h-20 w-20 text-xl"
  };

  return (
    <div className="relative shrink-0">
      {user?.avatar?.url ? (
        <img
          src={user.avatar.url}
          alt={user.name}
          className={`${sizes[size]} rounded-full object-cover ring-2 ring-white dark:ring-slate-900`}
        />
      ) : (
        <div
          className={`${sizes[size]} grid place-items-center rounded-full bg-sky-600 font-semibold text-white ring-2 ring-white dark:ring-slate-900`}
        >
          {getInitials(user?.name)}
        </div>
      )}
      {showStatus ? (
        <span
          className={`absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-white dark:border-slate-900 ${
            user?.isOnline ? "bg-emerald-500" : "bg-slate-400"
          }`}
        />
      ) : null}
    </div>
  );
};

export default Avatar;

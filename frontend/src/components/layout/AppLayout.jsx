import { LogOut, MessageSquare, Moon, Sun, UserRound } from "lucide-react";
import { NavLink, Outlet } from "react-router-dom";
import { useAuth } from "../../context/AuthContext.jsx";
import { useTheme } from "../../context/ThemeContext.jsx";
import Avatar from "../ui/Avatar.jsx";
import Button from "../ui/Button.jsx";

const AppLayout = () => {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="min-h-screen bg-slate-100 text-slate-950 dark:bg-slate-950 dark:text-slate-50">
      <div className="mx-auto grid min-h-screen max-w-7xl grid-rows-[auto_1fr]">
        <header className="flex items-center justify-between border-b border-slate-200 bg-white px-4 py-3 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center gap-3">
            <div className="grid h-10 w-10 place-items-center rounded-lg bg-sky-600 text-white">
              <MessageSquare size={20} />
            </div>
            <div>
              <p className="text-base font-bold">Realtime Chat</p>
              <p className="text-xs text-slate-500 dark:text-slate-400">MERN + Socket.io</p>
            </div>
          </div>
          <nav className="flex items-center gap-2">
            <NavLink
              to="/chat"
              className={({ isActive }) =>
                `rounded-lg p-2 ${isActive ? "bg-sky-100 text-sky-700 dark:bg-sky-950 dark:text-sky-300" : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"}`
              }
              title="Chat"
            >
              <MessageSquare size={20} />
            </NavLink>
            <NavLink
              to="/profile"
              className={({ isActive }) =>
                `rounded-lg p-2 ${isActive ? "bg-sky-100 text-sky-700 dark:bg-sky-950 dark:text-sky-300" : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"}`
              }
              title="Profile"
            >
              <UserRound size={20} />
            </NavLink>
            <button
              onClick={toggleTheme}
              className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
              title="Toggle theme"
            >
              {theme === "dark" ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            <Avatar user={user} size="sm" />
            <Button onClick={logout} variant="secondary" className="hidden sm:inline-flex">
              <LogOut size={16} />
              Logout
            </Button>
          </nav>
        </header>
        <Outlet />
      </div>
    </div>
  );
};

export default AppLayout;

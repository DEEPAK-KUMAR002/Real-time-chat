import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { fetchMe, loginUser, registerUser } from "../api/authApi.js";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(() => localStorage.getItem("chat_token"));
  const [loading, setLoading] = useState(Boolean(token));

  useEffect(() => {
    const loadUser = async () => {
      if (!token) {
        setLoading(false);
        return;
      }

      try {
        const data = await fetchMe();
        setUser(data.user);
      } catch {
        localStorage.removeItem("chat_token");
        setToken(null);
      } finally {
        setLoading(false);
      }
    };

    loadUser();
  }, [token]);

  const persistAuth = (data) => {
    localStorage.setItem("chat_token", data.token);
    setToken(data.token);
    setUser(data.user);
  };

  const login = useCallback(async (payload) => {
    const data = await loginUser(payload);
    persistAuth(data);
  }, []);

  const register = useCallback(async (payload) => {
    const data = await registerUser(payload);
    persistAuth(data);
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem("chat_token");
    setToken(null);
    setUser(null);
  }, []);

  const updateCurrentUser = useCallback((nextUser) => {
    setUser(nextUser);
  }, []);

  const value = useMemo(
    () => ({
      user,
      token,
      loading,
      isAuthenticated: Boolean(user && token),
      login,
      register,
      logout,
      updateCurrentUser
    }),
    [user, token, loading, login, register, logout, updateCurrentUser]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => useContext(AuthContext);

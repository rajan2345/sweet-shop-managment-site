import React, { createContext, useContext, useState, useEffect } from "react";
import api from "./api";

const AuthContext = createContext();

function parseToken(token) {
  if (!token) return null;
  try {
    const payload = JSON.parse(atob(token.split(".")[1]));
    return { id: payload.id, role: payload.role };
  } catch (e) {
    return null;
  }
}

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem("token"));
  const [user, setUser] = useState(() => parseToken(localStorage.getItem("token")));

  useEffect(() => {
    localStorage.setItem("token", token || "");
    setUser(parseToken(token));
  }, [token]);

  const login = async ({ email, password }) => {
    const res = await api.post("/auth/login", { email, password });
    setToken(res.data.token);
  };

  const register = async ({ email, password }) => {
    await api.post("/auth/register", { email, password });
  };

  const logout = () => {
    setToken(null);
    localStorage.removeItem("token");
  };

  return (
    <AuthContext.Provider value={{ token, user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);

import { createContext, useContext, useEffect, useState } from "react";
import api from "../lib/api";
 
const AuthContext = createContext(null);
 
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
 
  useEffect(() => {
    const token = localStorage.getItem("solvestack_token");
    if (!token) { setLoading(false); return; }
    api.get("/auth/me")
      .then((r) => setUser(r.data.user))
      .catch(() => localStorage.removeItem("solvestack_token"))
      .finally(() => setLoading(false));
  }, []);
 
  const login = async (email, password) => {
    const { data } = await api.post("/auth/login", { email, password });
    localStorage.setItem("solvestack_token", data.token);
    setUser(data.user);
  };
 
  const register = async (payload) => {
    const { data } = await api.post("/auth/register", payload);
    localStorage.setItem("solvestack_token", data.token);
    setUser(data.user);
  };
 
  const logout = () => {
    localStorage.removeItem("solvestack_token");
    setUser(null);
  };
 
  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
 
export const useAuth = () => useContext(AuthContext);

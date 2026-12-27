import { createContext, useState, useContext, useEffect } from "react";
import * as auth from "../services/authService";
const Context = createContext(null);
export const useAuth = () => useContext(Context);
export function AuthProvider({ children }) {
  const [user, setUser] = useState(auth.session);
  useEffect(() => {
    const refresh = () => setUser(auth.session());
    window.addEventListener("storage", refresh);
    return () => window.removeEventListener("storage", refresh);
  }, []);
  const login = async (...credentials) =>
    setUser(await auth.signIn(...credentials));
  const logout = () => {
    auth.signOut();
    setUser(null);
  };
  return (
    <Context.Provider value={{ user, login, logout }}>
      {children}
    </Context.Provider>
  );
}

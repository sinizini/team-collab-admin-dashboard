import { createContext, useContext, useState } from "react";
import { ADMIN_ACCOUNT } from "../data/mockData";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [isAuthenticated, setIsAuthenticated] = useState(
    () => localStorage.getItem("ohap_admin_auth") === "true"
  );

  function login(username, password) {
    if (username === ADMIN_ACCOUNT.username && password === ADMIN_ACCOUNT.password) {
      localStorage.setItem("ohap_admin_auth", "true");
      setIsAuthenticated(true);
      return true;
    }
    return false;
  }

  function logout() {
    localStorage.removeItem("ohap_admin_auth");
    setIsAuthenticated(false);
  }

  // 삭제 등 민감한 동작 전에 관리자 비밀번호를 재확인할 때 사용
  function verifyPassword(password) {
    return password === ADMIN_ACCOUNT.password;
  }

  return (
    <AuthContext.Provider value={{ isAuthenticated, login, logout, verifyPassword }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}

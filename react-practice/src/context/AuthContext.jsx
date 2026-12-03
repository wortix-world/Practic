import { createContext, useContext, useEffect, useState } from "react";
import { getIdTokenResult, onIdTokenChanged, signOut } from "firebase/auth";
import { auth } from "../firebase";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [authError, setAuthError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(
    () =>
      onIdTokenChanged(auth, async (nextUser) => {
        setUser(nextUser);
        setAuthError("");

        if (!nextUser) {
          setIsAdmin(false);
          setLoading(false);
          return;
        }

        setLoading(true);
        try {
          const token = await getIdTokenResult(nextUser);
          setIsAdmin(token.claims.admin === true);
        } catch (error) {
          console.error("Failed to load Firebase access claims", error);
          setIsAdmin(false);
          setAuthError("Не удалось проверить права доступа. Попробуйте войти снова.");
        } finally {
          setLoading(false);
        }
      }),
    [],
  );

  const logout = () => signOut(auth);

  return (
    <AuthContext.Provider value={{ user, isAdmin, authError, loading, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
}

import React, { createContext, useContext, useMemo, useState } from "react";
import { ROLES } from "./roles";

const AuthContext = createContext(null);

const STORAGE_KEY = "keyturn_auth_session";

function readSession() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function writeSession(session) {
  try {
    if (!session) localStorage.removeItem(STORAGE_KEY);
    else localStorage.setItem(STORAGE_KEY, JSON.stringify(session));
  } catch {
    // ignore storage errors
  }
}

export function AuthProvider({ children }) {
  const existing = readSession();

  // Demo session fallback (so UI works immediately)
  const [session, setSession] = useState(
    existing || {
      token: "demo-token",
      user: { id: "u1", name: "John Admin", email: "admin@keyturn.dev", role: ROLES.ADMIN },
    }
  );

  const value = useMemo(() => {
    const user = session?.user || null;
    const token = session?.token || null;

    return {
      user,
      token,
      isAuthed: Boolean(user && token),

      login: async ({ email, password }) => {
        // TODO: Replace with API call
        // demo behavior:
        const next = {
          token: "demo-token",
          user: { id: "u1", name: "John Admin", email, role: ROLES.ADMIN },
        };
        setSession(next);
        writeSession(next);
        return next;
      },

      register: async ({ name, email, password, role }) => {
        // TODO: Replace with API call
        const next = {
          token: "demo-token",
          user: { id: "u2", name, email, role: role || ROLES.CUSTOMER },
        };
        setSession(next);
        writeSession(next);
        return next;
      },

      logout: () => {
        setSession(null);
        writeSession(null);
      },
    };
  }, [session]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside <AuthProvider />");
  return ctx;
}

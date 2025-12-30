import React, { createContext, useContext, useMemo, useState, useEffect } from "react";
import { ROLES } from "./roles";
import { db } from "../api/db";
import { seedIfEmpty } from "../api/seed";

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

// Simple token generator (in production, use JWT or similar)
function generateToken() {
  return `token_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}

export function AuthProvider({ children }) {
  const existing = readSession();
  const [session, setSession] = useState(existing);

  // Seed database on first load if empty
  useEffect(() => {
    seedIfEmpty();
  }, []);

  const value = useMemo(() => {
    const user = session?.user || null;
    const token = session?.token || null;

    return {
      user,
      token,
      isAuthed: Boolean(user && token),

      login: async ({ email, password }) => {
        // Find user by email
        const user = db.users.findByEmail(email);
        
        if (!user) {
          throw new Error("Invalid email or password");
        }

        // Check password (in production, use hashed passwords)
        if (user.password !== password) {
          throw new Error("Invalid email or password");
        }

        // Create session
        const next = {
          token: generateToken(),
          user: {
            id: user.id,
            name: user.name,
            email: user.email,
            role: user.role,
          },
        };
        
        setSession(next);
        writeSession(next);
        return next;
      },

      register: async ({ name, email, password, role }) => {
        // Check if user already exists
        const existing = db.users.findByEmail(email);
        if (existing) {
          throw new Error("Email already registered");
        }

        // Validate role - only allow Customer or Agent during registration
        // Admin role should only be assigned by existing admins
        const validRole = role === ROLES.AGENT ? ROLES.AGENT : ROLES.CUSTOMER;

        // Create user
        const created = db.users.create({
          name,
          email,
          password, // In production, hash this password
          role: validRole,
        });

        // Auto-login after registration
        const next = {
          token: generateToken(),
          user: {
            id: created.id,
            name: created.name,
            email: created.email,
            role: created.role,
          },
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

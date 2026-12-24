"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { api, ApiError } from "@/lib/api";
import {
  ROLE_ADMIN,
  type AuthUser,
  type LoginPayload,
  type RegisterPayload,
  type TokenResponse,
} from "@/types";

// Shared storage key used across modules to read the Bearer token.
const TOKEN_STORAGE_KEY = "access_token";

interface AuthContextValue {
  user: AuthUser | null;
  token: string | null;
  loading: boolean;
  isAdmin: boolean;
  login: (payload: LoginPayload) => Promise<AuthUser>;
  register: (payload: RegisterPayload) => Promise<AuthUser>;
  logout: () => void;
  refreshUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

function readStoredToken(): string | null {
  if (typeof window === "undefined") return null;
  return (
    window.localStorage.getItem(TOKEN_STORAGE_KEY) ||
    window.sessionStorage.getItem(TOKEN_STORAGE_KEY)
  );
}

function saveStoredToken(token: string): void {
  window.localStorage.setItem(TOKEN_STORAGE_KEY, token);
}

function clearStoredToken(): void {
  window.localStorage.removeItem(TOKEN_STORAGE_KEY);
  window.sessionStorage.removeItem(TOKEN_STORAGE_KEY);
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  // Load the current user profile from /api/v1/auth/me using a Bearer token.
  const fetchCurrentUser = useCallback(async (accessToken: string): Promise<AuthUser> => {
    const profile = await api<AuthUser>(
      "/auth/me",
      { cache: "no-store" },
      accessToken
    );
    setUser(profile);
    setToken(accessToken);
    return profile;
  }, []);

  // On initial page load, restore any saved session token.
  useEffect(() => {
    const existingToken = readStoredToken();
    if (!existingToken) {
      setLoading(false);
      return;
    }

    let active = true;
    fetchCurrentUser(existingToken)
      .catch((error) => {
        // Clear expired or invalid tokens so the user can sign in cleanly.
        if (error instanceof ApiError && (error.status === 401 || error.status === 403)) {
          clearStoredToken();
        }
        if (active) {
          setUser(null);
          setToken(null);
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [fetchCurrentUser]);

  const login = useCallback(
    async (payload: LoginPayload): Promise<AuthUser> => {
      const response = await api<TokenResponse>("/auth/login", {
        method: "POST",
        body: JSON.stringify(payload),
      });
      saveStoredToken(response.access_token);
      return fetchCurrentUser(response.access_token);
    },
    [fetchCurrentUser]
  );

  const register = useCallback(async (payload: RegisterPayload): Promise<AuthUser> => {
    return api<AuthUser>("/auth/register", {
      method: "POST",
      body: JSON.stringify(payload),
    });
  }, []);

  const logout = useCallback(() => {
    clearStoredToken();
    setUser(null);
    setToken(null);
  }, []);

  const refreshUser = useCallback(async () => {
    const currentToken = token ?? readStoredToken();
    if (!currentToken) {
      setUser(null);
      return;
    }
    await fetchCurrentUser(currentToken);
  }, [token, fetchCurrentUser]);

  const isAdmin = Boolean(
    user?.roles.some((role) => role.toUpperCase() === ROLE_ADMIN)
  );

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        loading,
        isAdmin,
        login,
        register,
        logout,
        refreshUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used inside an AuthProvider");
  }
  return context;
}

"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { authApi, ApiError, ApiUnavailableError, type ApiUser } from "@/lib/api";

interface AuthContextValue {
  user: ApiUser | null;
  loading: boolean;
  /** false when the Express API cannot be reached */
  apiAvailable: boolean;
  login: (email: string, password: string) => Promise<void>;
  signup: (
    name: string,
    email: string,
    password: string
  ) => Promise<{ needsConfirmation: boolean }>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue>({
  user: null,
  loading: false,
  apiAvailable: true,
  login: async () => {},
  signup: async () => ({ needsConfirmation: false }),
  signOut: async () => {},
});

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<ApiUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [apiAvailable, setApiAvailable] = useState(true);

  // Restore the session from the httpOnly cookie on first load;
  // if the access token expired, try one silent refresh.
  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const { user } = await authApi.me();
        if (!cancelled) setUser(user);
      } catch (err) {
        if (err instanceof ApiUnavailableError) {
          if (!cancelled) setApiAvailable(false);
        } else if (err instanceof ApiError && err.status === 401) {
          try {
            const { user } = await authApi.refresh();
            if (!cancelled) setUser(user);
          } catch {
            // no valid session — stay logged out
          }
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const login = useCallback(async (email: string, password: string) => {
    const { user } = await authApi.login(email, password);
    setUser(user);
  }, []);

  const signup = useCallback(
    async (name: string, email: string, password: string) => {
      const result = await authApi.signup(name, email, password);
      if (result.user) {
        setUser(result.user);
        return { needsConfirmation: false };
      }
      return { needsConfirmation: true };
    },
    []
  );

  const signOut = useCallback(async () => {
    try {
      await authApi.logout();
    } catch {
      // even if the API is down, drop the local state
    }
    setUser(null);
  }, []);

  return (
    <AuthContext.Provider
      value={{ user, loading, apiAvailable, login, signup, signOut }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);

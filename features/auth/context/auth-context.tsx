"use client";

import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";

import {
  fetchCurrentUser,
  login as loginRequest,
  logout as logoutRequest,
  register as registerRequest,
  type RegisterInput,
} from "@/features/auth/data.client";
import type { SessionUser } from "@/features/auth/types/user";

interface AuthContextType {
  user: SessionUser | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (input: RegisterInput) => Promise<void>;
  logout: () => Promise<void>;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<SessionUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  // Bumped whenever an explicit auth action starts. The mount-time session
  // probe can resolve late (for example after logout); ignore responses from
  // an older generation so they cannot overwrite the newer auth state.
  const authGenerationRef = useRef(0);

  useEffect(() => {
    let active = true;
    const generation = authGenerationRef.current;

    fetchCurrentUser()
      .then((currentUser) => {
        if (active && authGenerationRef.current === generation) {
          setUser(currentUser);
        }
      })
      .catch(() => {
        if (active && authGenerationRef.current === generation) {
          setUser(null);
        }
      })
      .finally(() => {
        if (active) setIsLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const login = async (email: string, password: string) => {
    const generation = ++authGenerationRef.current;
    const currentUser = await loginRequest(email, password);
    if (authGenerationRef.current === generation) {
      setUser(currentUser);
      setIsLoading(false);
    }
  };

  const register = async (input: RegisterInput) => {
    const generation = ++authGenerationRef.current;
    const currentUser = await registerRequest(input);
    if (authGenerationRef.current === generation) {
      setUser(currentUser);
      setIsLoading(false);
    }
  };

  const logout = async () => {
    const generation = ++authGenerationRef.current;
    await logoutRequest();
    if (authGenerationRef.current === generation) {
      setUser(null);
      setIsLoading(false);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: user !== null,
        isLoading,
        login,
        register,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}

import React, { createContext, useContext, useEffect, useState } from "react";
import { useGetMeQuery } from "@/hooks/queries/useAuthQueries";
import { useQueryClient } from "@tanstack/react-query";
import type { User } from "@/types/user.type";

// Sesuaikan dengan struktur data user dari Backend

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (token: string, userData: User) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const queryClient = useQueryClient();
  const [user, setUser] = useState<User | null>(null);

  const { data: responseData, isLoading, isError } = useGetMeQuery();

  useEffect(() => {
    if (responseData?.status && responseData.data) {
      setUser(responseData.data);
    }
  }, [responseData]);

  useEffect(() => {
    if (isError) {
      localStorage.removeItem("token");
      setUser(null);
    }
  }, [isError]);

  const login = (token: string, userData: User) => {
    localStorage.setItem("token", token);
    setUser(userData);
    queryClient.invalidateQueries({ queryKey: ["auth", "me"] });
  };

  const logout = () => {
    localStorage.removeItem("token");
    setUser(null);
    queryClient.removeQueries({ queryKey: ["auth", "me"] });
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        isLoading,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth harus digunakan di dalam AuthProvider");
  }
  return context;
};
"use client"

import type React from "react"

import { createContext, useContext, useEffect, useState } from "react"
import { getAuthState, type AuthState } from "@/lib/auth"

interface AuthContextType extends AuthState {
  login: () => void
  logout: () => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [authState, setAuthState] = useState<AuthState>({
    isAuthenticated: false,
    user: null,
  })

  useEffect(() => {
    // Load auth state from localStorage on mount
    const savedAuthState = getAuthState()
    setAuthState(savedAuthState)
  }, [])

  const login = () => {
    const newAuthState = getAuthState()
    setAuthState(newAuthState)
  }

  const logout = () => {
    setAuthState({
      isAuthenticated: false,
      user: null,
    })
  }

  return (
    <AuthContext.Provider
      value={{
        ...authState,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}

/* eslint-disable react-refresh/only-export-components */

import {
  createContext,
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";
import { toast } from "react-toastify";

import { TOKEN_KEY } from "../constants/storageKeys";
import { loginRequest } from "../services/authService";
import {
  getTokenExpiryMs,
  getUserFromToken,
  isTokenExpired,
} from "../utils/jwt";

export const AuthContext = createContext(null);

const getStoredToken = () => localStorage.getItem(TOKEN_KEY);

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(getStoredToken);
  const [authLoading, setAuthLoading] = useState(false);

  const user = useMemo(() => getUserFromToken(token), [token]);
  const isAuthenticated = Boolean(token) && !isTokenExpired(token);

  const logout = useCallback((message) => {
    localStorage.removeItem(TOKEN_KEY);
    setToken(null);
    if (message) toast.info(message);
  }, []);

  const login = useCallback(async (credentials) => {
    setAuthLoading(true);
    try {
      const response = await loginRequest(credentials);
      const nextToken = response.token ?? response.Token;
      if (!nextToken) {
        throw new Error("No token received");
      }
      if (isTokenExpired(nextToken)) {
        throw new Error("Token already expired");
      }
      localStorage.setItem(TOKEN_KEY, nextToken);
      setToken(nextToken);
      return { success: true };
    } finally {
      setAuthLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!token) return;
    if (isTokenExpired(token)) {
      logout("Session expired. Please sign in again.");
      return;
    }

    const expiryMs = getTokenExpiryMs(token);
    if (!expiryMs) return;

    const timeout = expiryMs - Date.now();
    const timer = window.setTimeout(
      () => logout("Session expired. Please sign in again."),
      Math.max(timeout, 0),
    );

    const onFocus = () => {
      if (isTokenExpired(token)) {
        logout("Session expired. Please sign in again.");
      }
    };
    window.addEventListener("focus", onFocus);

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("focus", onFocus);
    };
  }, [token, logout]);

  const hasRole = useCallback(
    (...roles) => {
      if (!user?.role) return false;
      return roles.some(
        (r) => r.toLowerCase() === user.role.toLowerCase(),
      );
    },
    [user],
  );

  const value = useMemo(
    () => ({
      token,
      user,
      isAuthenticated,
      authLoading,
      login,
      logout,
      hasRole,
    }),
    [token, user, isAuthenticated, authLoading, login, logout, hasRole],
  );

  return (
    <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
  );
};

import { createContext, useContext, useState, useCallback } from "react";
 
// ─── Types (JSDoc for IDE autocomplete) ───────────────────────
/**
 * @typedef {Object} User
 * @property {string} id
 * @property {string} username
 * @property {string} email
 * @property {'admin'|'member'} role
 * @property {string} avatar  — first letter of username
 */
 
// ─── Context ──────────────────────────────────────────────────
const AuthContext = createContext(null);
 
// ─── Provider ─────────────────────────────────────────────────
export function AuthProvider({ children }) {
  const [user, setUser]       = useState(null);   // null = logged out
  const [loading, setLoading] = useState(false);
  const [error, setError]     = useState(null);
 
  // Simulate async sign-in (replace with real API call)
  const signIn = useCallback(async ({ email, password }) => {
    setLoading(true);
    setError(null);
    try {
      await new Promise(r => setTimeout(r, 900)); // fake network delay
 
      // ---- replace with: const res = await api.post('/auth/signin', { email, password }) ----
      if (password.length < 6) throw new Error("Invalid credentials");
 
      const mockUser = {
        id:       "usr_" + Math.random().toString(36).slice(2, 9),
        username: email.split("@")[0],
        email,
        role:     "member",
        avatar:   email[0].toUpperCase(),
      };
      setUser(mockUser);
      return { success: true, user: mockUser };
    } catch (err) {
      setError(err.message);
      return { success: false, error: err.message };
    } finally {
      setLoading(false);
    }
  }, []);
 
  // Simulate async sign-up
  const signUp = useCallback(async ({ username, email, password }) => {
    setLoading(true);
    setError(null);
    try {
      await new Promise(r => setTimeout(r, 1100));
 
      if (password.length < 6) throw new Error("Password must be at least 6 characters");
 
      const newUser = {
        id:       "usr_" + Math.random().toString(36).slice(2, 9),
        username,
        email,
        role:     "member",
        avatar:   username[0].toUpperCase(),
      };
      setUser(newUser);
      return { success: true, user: newUser };
    } catch (err) {
      setError(err.message);
      return { success: false, error: err.message };
    } finally {
      setLoading(false);
    }
  }, []);
 
  const signOut = useCallback(() => {
    setUser(null);
    setError(null);
  }, []);
 
  const clearError = useCallback(() => setError(null), []);
 
  return (
    <AuthContext.Provider value={{ user, loading, error, signIn, signUp, signOut, clearError }}>
      {children}
    </AuthContext.Provider>
  );
}
 
// ─── Hook ─────────────────────────────────────────────────────
export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside <AuthProvider>");
  return ctx;
}
 
export default AuthContext;
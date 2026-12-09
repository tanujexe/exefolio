import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  onIdTokenChanged,
  signInWithEmailAndPassword,
  signOut as firebaseSignOut,
} from 'firebase/auth';
import { auth, isFirebaseConfigured } from '../lib/firebase';

const AuthContext = createContext({
  user: null,
  isAdmin: false,
  loading: true,
  signIn: async () => {},
  signOut: async () => {},
  refreshClaims: async () => false,
});

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isFirebaseConfigured || !auth) {
      setLoading(false);
      return;
    }

    const unsubscribe = onIdTokenChanged(auth, async (firebaseUser) => {
      if (!firebaseUser) {
        setUser(null);
        setIsAdmin(false);
        setLoading(false);
        return;
      }

      try {
        const tokenResult = await firebaseUser.getIdTokenResult();
        setUser(firebaseUser);
        setIsAdmin(tokenResult.claims?.admin === true);
      } catch {
        setUser(firebaseUser);
        setIsAdmin(false);
      } finally {
        setLoading(false);
      }
    });

    return () => unsubscribe();
  }, []);

  async function signIn(email, password) {
    if (!auth) throw new Error('Firebase Authentication is not configured.');
    const cred = await signInWithEmailAndPassword(auth, email, password);
    const tokenResult = await cred.user.getIdTokenResult(true);
    const adminClaim = tokenResult.claims?.admin === true;
    setUser(cred.user);
    setIsAdmin(adminClaim);
    return { user: cred.user, isAdmin: adminClaim };
  }

  async function signOut() {
    if (!auth) return;
    await firebaseSignOut(auth);
    setUser(null);
    setIsAdmin(false);
  }

  async function refreshClaims() {
    if (!auth?.currentUser) return false;
    const tokenResult = await auth.currentUser.getIdTokenResult(true);
    const adminClaim = tokenResult.claims?.admin === true;
    setIsAdmin(adminClaim);
    return adminClaim;
  }

  return (
    <AuthContext.Provider value={{ user, isAdmin, loading, signIn, signOut, refreshClaims }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}

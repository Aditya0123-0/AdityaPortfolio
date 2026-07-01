import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { onAuthStateChanged, signInWithEmailAndPassword, signOut } from "firebase/auth";
import { auth, isFirebaseConfigured } from "../lib/firebase";

type AppUser = {
  uid: string;
  email: string | null;
  displayName: string | null;
  preview?: boolean;
};

interface AuthContextValue {
  user: AppUser | null;
  loading: boolean;
  mode: "firebase" | "preview" | "disabled";
  signIn: (email: string, password: string) => Promise<void>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AppUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isFirebaseConfigured || !auth) {
      if (import.meta.env.DEV) {
        setUser({
          uid: "preview-admin",
          email: "preview@aditya.dev",
          displayName: "Preview Admin",
          preview: true
        });
      }
      setLoading(false);
      return;
    }

    const unsubscribe = onAuthStateChanged(auth, (nextUser: any) => {
      setUser(
        nextUser
          ? {
              uid: nextUser.uid,
              email: nextUser.email,
              displayName: nextUser.displayName
            }
          : null
      );
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  async function handleSignIn(email: string, password: string) {
    if (!isFirebaseConfigured || !auth) {
      if (!import.meta.env.DEV) {
        throw new Error("Firebase auth is not configured.");
      }
      setUser({
        uid: "preview-admin",
        email,
        displayName: "Preview Admin",
        preview: true
      });
      return;
    }

    await signInWithEmailAndPassword(auth, email, password);
  }

  async function handleSignOut() {
    if (!isFirebaseConfigured || !auth) {
      if (import.meta.env.DEV) {
        setUser(null);
      }
      return;
    }

    await signOut(auth);
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        mode: isFirebaseConfigured ? "firebase" : import.meta.env.DEV ? "preview" : "disabled",
        signIn: handleSignIn,
        signOut: handleSignOut
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
}

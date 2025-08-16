import { useState, useEffect } from "react";
import {
   onAuthStateChanged,
   signInWithEmailAndPassword,
   createUserWithEmailAndPassword,
   signOut,
   updateProfile,
} from "firebase/auth";
import type { User } from "firebase/auth";
import { auth } from "../config/firebase";

interface AuthUser {
   uid: string;
   name: string;
   email: string;
}

export const useAuth = () => {
   const [currentUser, setCurrentUser] = useState<AuthUser | null>(null);
   const [loading, setLoading] = useState(true);

   useEffect(() => {
      const unsubscribe = onAuthStateChanged(auth, (user: User | null) => {
         if (user) {
            setCurrentUser({
               uid: user.uid,
               name: user.displayName || user.email?.split("@")[0] || "",
               email: user.email || "",
            });
         } else {
            setCurrentUser(null);
         }
         setLoading(false);
      });

      return unsubscribe;
   }, []);

   const login = async (email: string, password: string) => {
      try {
         const result = await signInWithEmailAndPassword(auth, email, password);
         return { success: true, user: result.user };
      } catch (error: unknown) {
         const errorMessage =
            error instanceof Error ? error.message : "Login failed";
         return { success: false, error: errorMessage };
      }
   };

   const signup = async (name: string, email: string, password: string) => {
      try {
         const result = await createUserWithEmailAndPassword(
            auth,
            email,
            password
         );

         // Update the user's display name
         await updateProfile(result.user, {
            displayName: name,
         });

         return { success: true, user: result.user };
      } catch (error: unknown) {
         const errorMessage =
            error instanceof Error ? error.message : "Signup failed";
         return { success: false, error: errorMessage };
      }
   };

   const logout = async () => {
      try {
         await signOut(auth);
         return { success: true };
      } catch (error: unknown) {
         const errorMessage =
            error instanceof Error ? error.message : "Logout failed";
         return { success: false, error: errorMessage };
      }
   };

   return {
      currentUser,
      loading,
      login,
      signup,
      logout,
   };
};

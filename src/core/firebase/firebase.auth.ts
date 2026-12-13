import AsyncStorage from "@react-native-async-storage/async-storage";
import { Platform } from "react-native";
import * as FirebaseAuth from "firebase/auth";
import type { Persistence } from "firebase/auth";

import { firebaseApp } from "./firebase.config";

// Metro selects Firebase's React Native entrypoint, whose persistence export is
// not present in the browser declaration selected by TypeScript.
const { initializeAuth, signInWithEmailAndPassword, signOut } = FirebaseAuth;
const getReactNativePersistence = (
  FirebaseAuth as typeof FirebaseAuth & {
    getReactNativePersistence(storage: typeof AsyncStorage): Persistence;
  }
).getReactNativePersistence;

export const auth = Platform.OS === "web"
  ? FirebaseAuth.getAuth(firebaseApp)
  : initializeAuth(firebaseApp, {
      persistence: getReactNativePersistence(AsyncStorage),
    });

export const loginWithEmailAndPassword = (email: string, password: string) =>
  signInWithEmailAndPassword(auth, email.trim(), password);

export const logout = () => signOut(auth);

export async function getIdToken(): Promise<string> {
  const user = auth.currentUser;

  if (!user) {
    throw new Error("Usuário não autenticado.");
  }

  return user.getIdToken();
}

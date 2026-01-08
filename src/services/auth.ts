import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  User,
} from "firebase/auth";
import { auth } from "../lib/firebase";
import { supabase } from "../lib/supabase";

export interface AuthUser {
  uid: string;
  email: string;
  tier: string;
}

export async function signUp(email: string, password: string): Promise<AuthUser> {
  const userCredential = await createUserWithEmailAndPassword(auth, email, password);
  const firebaseUser = userCredential.user;

  const { data: existingUser } = await supabase
    .from("users")
    .select("*")
    .eq("firebase_uid", firebaseUser.uid)
    .maybeSingle();

  if (!existingUser) {
    await supabase.from("users").insert([
      {
        firebase_uid: firebaseUser.uid,
        email: firebaseUser.email,
        subscription_tier: "starter",
      },
    ]);
  }

  return {
    uid: firebaseUser.uid,
    email: firebaseUser.email || "",
    tier: "starter",
  };
}

export async function signIn(email: string, password: string): Promise<AuthUser> {
  const userCredential = await signInWithEmailAndPassword(auth, email, password);
  const firebaseUser = userCredential.user;

  const { data: user } = await supabase
    .from("users")
    .select("subscription_tier")
    .eq("firebase_uid", firebaseUser.uid)
    .maybeSingle();

  return {
    uid: firebaseUser.uid,
    email: firebaseUser.email || "",
    tier: user?.subscription_tier || "starter",
  };
}

export async function logout(): Promise<void> {
  await signOut(auth);
}

export function onAuthStateChange(
  callback: (user: AuthUser | null) => void
): (() => void) {
  const unsubscribe = auth.onAuthStateChanged(async (firebaseUser: User | null) => {
    if (firebaseUser) {
      const { data: user } = await supabase
        .from("users")
        .select("subscription_tier")
        .eq("firebase_uid", firebaseUser.uid)
        .maybeSingle();

      callback({
        uid: firebaseUser.uid,
        email: firebaseUser.email || "",
        tier: user?.subscription_tier || "starter",
      });
    } else {
      callback(null);
    }
  });

  return unsubscribe;
}

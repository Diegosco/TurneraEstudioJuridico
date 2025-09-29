import { supabase } from "../auth/supabase.auth";
import { useUserStorage } from "../stores/useUserStorage";

// Registro
export async function signUp(email, password) {
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
  });
  if (error) throw error;

  useUserStorage.getState().setUser(data.user);
  return data.user;
}

// Login
export async function signIn(email, password) {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });
  if (error) throw error;

  useUserStorage.getState().setUser(data.user);
  return data.user;
}

// Logout
export async function signOut() {
  const { error } = await supabase.auth.signOut();
  if (error) throw error;

  useUserStorage.getState().removeUser();
}

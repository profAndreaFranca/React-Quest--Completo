import { supabase } from "./supabaseClient";
export async function registerUser(
  email,
  password
) {
  const { data, error } =
    await supabase.auth.signUp({
      email: email.trim(),
      password,
      options: {
        emailRedirectTo: window.location.origin,
      },
    });
  if (error) throw error;
  return data;
}
export async function loginUser(
  email,
  password
) {
  const { data, error } =
    await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });
  if (error) throw error;
  return data;
}
export async function logoutUser() {
  const { error } =
    await supabase.auth.signOut({
      scope: "local",
    });
  if (error) throw error;
}

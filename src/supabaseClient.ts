import { createClient } from "@supabase/supabase-js";

const storage = {
  getItem: (key: string) => sessionStorage.getItem(key) ?? localStorage.getItem(key),
  setItem: (key: string, value: string) => {
    const temporary = localStorage.getItem("remember") === "no";
    (temporary ? localStorage : sessionStorage).removeItem(key);
    (temporary ? sessionStorage : localStorage).setItem(key, value);
  },
  removeItem: (key: string) => {
    localStorage.removeItem(key);
    sessionStorage.removeItem(key);
  },
};

export const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY,
  { auth: { storage } }
);

supabase.auth.onAuthStateChange((event) => {
  if (event === "PASSWORD_RECOVERY") window.location.hash = "reset";
  if (event === "SIGNED_IN" && new URLSearchParams(window.location.search).has("social")) {
    window.history.replaceState(null, "", "/");
    window.location.hash = "dashboard";
  }
});
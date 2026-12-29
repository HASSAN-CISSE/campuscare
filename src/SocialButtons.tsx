import { FcGoogle } from "react-icons/fc";
import { supabase } from "./supabaseClient";

export default function SocialButtons() {
  async function google() {
    const { error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo: `${window.location.origin}/?social=1` },
    });
    if (error) alert(error.message);
  }

  return (
    <div className="social">
      <button type="button" onClick={google}><FcGoogle size={20} /> Google</button>
    </div>
  );
}
import { useState } from "react";
import { supabase } from "./supabaseClient";

export default function Reset() {
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  async function save() {
    if (password.length < 8) return setMessage("Use at least 8 characters.");
    const { error } = await supabase.auth.updateUser({ password });
    setMessage(error ? error.message : "Password changed.");
  }

  return (
    <main style={{ maxWidth: 360, margin: "60px auto", padding: 20, display: "grid", gap: 12 }}>
      <h1>New password</h1>
      <input type="password" placeholder="New password" value={password} onChange={(e) => setPassword(e.target.value)} style={{ padding: 12 }} />
      <button onClick={save} style={{ padding: 12, background: "#087a12", color: "#fff", border: 0 }}>Save password</button>
      <p>{message}</p>
      <a href="#dashboard">Go to dashboard</a>
    </main>
  );
}
import { useState, type FormEvent } from "react";
import { HeartPulse, Dumbbell, Users, Trophy, Mail, Lock, Eye, EyeOff, GraduationCap, Handshake, Megaphone } from "lucide-react";
import loginStudents from "./assets/login-students.png";
import { supabase } from "./supabaseClient";
import SocialButtons from "./SocialButtons";
import "./Login.css";

function Login() {
  const [show, setShow] = useState(false);
  const [remember, setRemember] = useState(true);
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  async function handleLogin(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const password = String(new FormData(e.currentTarget).get("password"));
    localStorage.setItem("remember", remember ? "yes" : "no");
    setMessage("Logging in...");
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) setMessage(error.message);
    else window.location.hash = "dashboard";
  }

  async function forgot() {
    if (!email) return setMessage("Type your email first.");
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: window.location.origin,
    });
    setMessage(error ? error.message : "Check your email for the reset link.");
  }

  return (
    <main className="login">
      <section className="login-left">
        <a href="#home" className="logo">Campus<span>Care</span></a>
        <img src={loginStudents} alt="CampusCare students" />
        <h2>Your health.<br />Your campus.<br /><span>Our community.</span></h2>
        <p>Join a vibrant student community for health education, fitness, wellness and meaningful campus engagement.</p>
        <div className="row">
          <div><HeartPulse />Health Education</div>
          <div><Dumbbell />Fitness & Wellness</div>
          <div><Users />Campus Events</div>
          <div><Trophy />Recognition & Awards</div>
        </div>
      </section>

      <section className="login-right">
        <form className="card" onSubmit={handleLogin}>
          <div className="logo dark">Campus<span>Care</span></div>
          <small>Student Health Community</small>
          <h1>Welcome back!</h1>
          <p>Log in to your CampusCare account</p>

          <label className="field">
            <Mail size={18} />
            <input type="email" placeholder="Email address" value={email} onChange={(e) => setEmail(e.target.value)} required />
          </label>
          <label className="field">
            <Lock size={18} />
            <input name="password" type={show ? "text" : "password"} placeholder="Password" required />
            <button type="button" onClick={() => setShow(!show)} aria-label="Show password">
              {show ? <Eye size={18} /> : <EyeOff size={18} />}
            </button>
          </label>

          <div className="between">
            <label><input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} /> Remember me</label>
            <button type="button" onClick={forgot} style={{ background: "none", border: 0, color: "#087a12", cursor: "pointer" }}>Forgot password?</button>
          </div>

          <button className="submit" type="submit">Log in →</button>
          <p role="status">{message}</p>
          <p>or continue with</p>
          <SocialButtons />
          <p>New to CampusCare? <a href="#signup">Create an account</a></p>

          <div className="row roles">
            <div><GraduationCap />Student / Member</div>
            <div><Handshake />Volunteer</div>
            <div><Megaphone />Ambassador</div>
          </div>
        </form>
      </section>
    </main>
  );
}

export default Login;
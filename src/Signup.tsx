import { useState, type FormEvent } from "react";
import { HeartPulse, Dumbbell, Users, Trophy } from "lucide-react";
import { supabase } from "./supabaseClient";
import SocialButtons from "./SocialButtons";
import loginStudents from "./assets/login-students.png";
import "./Signup.css";

export default function Signup() {
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const form = new FormData(e.currentTarget);

    setLoading(true);
    setMessage("Creating your account...");

    try {
      const { error } = await supabase.auth.signUp({
        email: String(form.get("email")),
        password: String(form.get("password")),
        options: {
          data: {
            name: form.get("name"),
            university: form.get("university"),
          },
          emailRedirectTo: window.location.origin,
        },
      });

      if (error) {
        setMessage(error.message);
      } else {
        setMessage("Account created! Check your email to confirm your account.");
        e.currentTarget.reset();
      }
    } catch {
      setMessage("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="signup-page">

      <section className="signup-left">

        <a href="#home" className="signup-logo">
          Campus<span>Care</span>
        </a>

        <img
          src={loginStudents}
          alt="CampusCare students"
          className="signup-image"
        />

        <h2>
          Your health.<br />
          Your campus.<br />
          <span>Our community.</span>
        </h2>

        <p>
          Join a vibrant student community for health education,
          fitness, wellness and meaningful campus engagement.
        </p>

        <div className="signup-features">
          <div><HeartPulse />Health Education</div>
          <div><Dumbbell />Fitness & Wellness</div>
          <div><Users />Campus Events</div>
          <div><Trophy />Recognition & Awards</div>
        </div>

      </section>

      <section className="signup-right">

        <form className="signup-card" onSubmit={handleSubmit}>

          <div className="signup-logo dark">
            Campus<span>Care</span>
          </div>

          <small>Student Health Community</small>

          <h1>Create account</h1>

          <p>Join your campus health community</p>

          <label className="signup-field">
            <input
              name="name"
              type="text"
              placeholder="Full name"
              required
            />
          </label>

          <label className="signup-field">
            <input
              name="email"
              type="email"
              placeholder="Email address"
              required
            />
          </label>

          <label className="signup-field">
            <input
              name="password"
              type="password"
              placeholder="Password (8+ characters)"
              minLength={8}
              required
            />
          </label>

          <label className="signup-field">

            <select name="university" required>
              <option value="">Choose university</option>
              <option value="UNILORIN">UNILORIN</option>
              <option value="KWASU">KWASU</option>
              <option value="OAU">OAU</option>
            </select>

          </label>

          <button
            className="signup-submit"
            type="submit"
            disabled={loading}
          >
            {loading ? "Creating account..." : "Sign up →"}
          </button>

          <p className="signup-message" role="status">
            {message}
          </p>

          <p>or continue with</p>

          <SocialButtons />

          <p className="signup-login-link">
            Already have an account?{" "}
            <a href="#login">Log in</a>
          </p>

        </form>

      </section>

    </main>
  );
}
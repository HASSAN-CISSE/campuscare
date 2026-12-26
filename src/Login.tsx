import { useState } from "react";
import { HeartPulse, Dumbbell, Users, Trophy, Mail, Lock, Eye, EyeOff, GraduationCap, Handshake, Megaphone } from "lucide-react";
import { FcGoogle } from "react-icons/fc";
import { FaApple } from "react-icons/fa";
import loginStudents from "./assets/login-students.png";
import "./Login.css";

function Login() {
  const [show, setShow] = useState(false);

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
        <form className="card" onSubmit={(e) => { e.preventDefault(); alert("Login isn’t connected yet."); }}>
          <div className="logo dark">Campus<span>Care</span></div>
          <small>Student Health Community</small>
          <h1>Welcome back!</h1>
          <p>Log in to your CampusCare account</p>

          <label className="field">
            <Mail size={18} />
            <input placeholder="Email address or phone number" required />
          </label>
          <label className="field">
            <Lock size={18} />
            <input type={show ? "text" : "password"} placeholder="Password" required />
            <button type="button" onClick={() => setShow(!show)} aria-label="Show password">
              {show ? <Eye size={18} /> : <EyeOff size={18} />}
            </button>
          </label>

          <div className="between">
            <label><input type="checkbox" defaultChecked /> Remember me</label>
            <a href="#login">Forgot password?</a>
          </div>

          <button className="submit" type="submit">Log in →</button>
          <p>or continue with</p>
          <div className="social">
            <button type="button"><FcGoogle size={20} /> Google</button>
            <button type="button"><FaApple size={20} color="black" /> Apple</button>
          </div>
          <p>New to CampusCare? <a href="#login">Create an account</a></p>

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
import { Users, Target, CalendarDays } from "lucide-react";
import students from "./assets/students.png";
import faces from "./assets/faces.png";
import "./Hero.css";

const whatsapp = "https://whatsapp.com/channel/0029Vb9zyXXLo4hXc5r77Z3B";

function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <span className="hero-tag">Student Health Community</span>
        <h1>
          A healthier<br />campus life<br />for <span>every student.</span>
        </h1>
        <p>
          CampusCare connects students across Nigerian universities for health
          education, fitness, wellbeing and meaningful community engagement.
        </p>
        <div className="hero-buttons">
          <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="btn-main">Join the Community →</a>
          <a href="#health-club" className="btn-light">▷ Explore the Health Club</a>
        </div>
        <div className="hero-community">
          <img src={faces} alt="CampusCare students" />
          <p>A growing community of health-minded students across UNILORIN, KWASU and OAU.</p>
        </div>
      </div>

      <div className="hero-picture">
        <img src={students} alt="CampusCare students talking outdoors" />
        <div className="hero-stats">
          <div><Users /><strong>3</strong>Target Universities</div>
          <div><Target /><strong>5,000</strong>Community Target</div>
          <div><CalendarDays /><strong>2× / Month</strong>Fitness Activities</div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
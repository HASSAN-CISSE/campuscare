import { BadgeCheck, ArrowRight, GraduationCap, Layers } from "lucide-react";
import team1 from "./assets/team1.png";
import team2 from "./assets/team2.png";
import team3 from "./assets/team3.png";
import team4 from "./assets/team4.png";
import team5 from "./assets/team5.png";
import "./Team.css";

const team = [
  [team1, "Adebayo Opeyemi Adebisi", "Medical Physicist", "Graduate"],
  [team2, "Adebayo Opeyemi Afusat", "Nursing", "500 Level"],
  [team3, "Habeeb O. Issa", "Medicine", "500 Level"],
  [team4, "Fatimah Muhammad", "Nursing", "500 Level"],
  [team5, "Zainab Atoyebi", "Optometry", "500 Level"],
];

function Team() {
  return (
    <section className="team">
      <div className="team-head">
        <div>
          <span className="team-tag">OUR FOUNDING TEAM</span>
          <h2>The People Behind<br />CampusCare</h2>
          <p>A diverse team of health and university professionals committed to improving student health and wellbeing across Nigerian campuses.</p>
        </div>
        <a href="#team">View Team <ArrowRight size={16} /></a>
      </div>

      <div className="team-grid">
        {team.map(([photo, name, course, level]) => (
          <article key={name}>
            <img src={photo} alt={name} />
            <div>
              <h3>{name} <BadgeCheck size={18} fill="#0b8a1c" color="white" /></h3>
              <p>{course}</p>
              <span className="team-tag">
                {level === "Graduate" ? <GraduationCap size={16} /> : <Layers size={16} />} {level}
              </span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Team;
import { GraduationCap, Dumbbell, Users, Trophy } from "lucide-react";
import "./Features.css";

const items = [
  { Icon: GraduationCap, title: "Health Education", text: "Practical, student-focused health knowledge." },
  { Icon: Dumbbell, title: "Fitness & Wellness", text: "Regular activities to keep you active and energized." },
  { Icon: Users, title: "Campus Communities", text: "UNILORIN, KWASU and OAU student chapters." },
  { Icon: Trophy, title: "Recognition", text: "Celebrate contribution, leadership and impact." },
];

function Features() {
  return (
    <section className="features">
      {items.map(({ Icon, title, text }) => (
        <div className="feature" key={title}>
          <span className="feature-icon"><Icon size={32} /></span>
          <div>
            <h3>{title}</h3>
            <p>{text}</p>
          </div>
        </div>
      ))}
    </section>
  );
}

export default Features;
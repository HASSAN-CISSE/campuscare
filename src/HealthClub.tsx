import { CircleCheck } from "lucide-react";
import healthClub from "./assets/health-club.png";
import "./HealthClub.css";

const list = [
  "Health awareness and learning sessions",
  "Twice-monthly fitness activities",
  "Campus-led events and campaigns",
  "Volunteer and ambassador opportunities",
  "Digital recognition and annual awards",
];

function HealthClub() {
  return (
    <section className="club">
      <img src={healthClub} alt="Students on campus" />
      <div>
        <span className="club-tag">CAMPUSCARE HEALTH CLUB</span>
        <h2>More than a club.<br />A community for <span>healthier and happier students.</span></h2>
      </div>
      <ul>
        {list.map((item) => (
          <li key={item}><CircleCheck size={20} />{item}</li>
        ))}
      </ul>
    </section>
  );
}

export default HealthClub;
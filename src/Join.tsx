import { Users, Heart, Award, ArrowRight } from "lucide-react";
import photo from "./assets/join.png";
import "./Join.css";

function Join() {
  return (
    <section className="join-banner">
      <img src={photo} alt="CampusCare students" />
      <div>
        <span className="join-tag">JOIN CAMPUSCARE</span>
        <h2>Your health matters.<br />Your campus matters.<br />Be part of <em>CampusCare.</em></h2>
        <ul>
          <li><Users /> Join a vibrant student community</li>
          <li><Heart /> Learn, stay active and live healthier</li>
          <li><Award /> Gain recognition and make an impact</li>
        </ul>
        <a href="#signup">Join CampusCare Now <ArrowRight size={18} /></a>
      </div>
    </section>
  );
}

export default Join;
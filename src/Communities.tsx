import { Users, ArrowRight } from "lucide-react";
import campus1 from "./assets/campus1.png";
import campus2 from "./assets/campus2.png";
import campus3 from "./assets/campus3.png";
import "./Communities.css";

const campuses = [
  [campus1, "UNILORIN", "University of Ilorin", "3,000"],
  [campus2, "KWASU", "Kwara State University", "1,000"],
  [campus3, "OAU", "Obafemi Awolowo University", "1,000"],
];

function Communities() {
  return (
    <section className="communities">
      <div>
        <span className="communities-tag">OUR CAMPUS COMMUNITIES</span>
        <h2>Our Campus Communities</h2>
        <p>Student-led chapters driving health and wellbeing across key Nigerian universities.</p>
      </div>

      <div className="communities-grid">
        {campuses.map(([photo, short, full, target]) => (
          <article key={short}>
            <img src={photo} alt={full} />
            <div>
              <h3>{short}</h3>
              <p>{full}</p>
              <div className="communities-bottom">
                <span><Users size={16} /> Target: {target} members</span>
                <a href="#communities" aria-label={`Visit ${short}`}><ArrowRight size={16} /></a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Communities;
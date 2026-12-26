import { Calendar, MapPin, ArrowRight } from "lucide-react";
import event1 from "./assets/event1.png";
import event2 from "./assets/event2.png";
import event3 from "./assets/event3.png";
import "./Events.css";

const events = [
  [event1, "Sat, Jan 16, 2027", "Campus Fitness Meet", "UNILORIN", "Fitness"],
  [event2, "Wed, Jan 27, 2027", "Health Awareness Session", "KWASU", "Education"],
  [event3, "Sat, Feb 6, 2027", "Campus Health Check", "OAU", "Wellness"],
];

function Events() {
  return (
    <section className="events">
      <div>
        <span className="events-tag">EVENTS & ACTIVITIES</span>
        <h2>Upcoming Activities on Campus</h2>
        <p>Be part of health education, fitness and wellness programmes in your campus.</p>
        <a href="#events">View All Events <ArrowRight size={16} /></a>
      </div>

      <div className="events-grid">
        {events.map(([photo, date, title, place, tag]) => (
          <article key={title}>
            <img src={photo} alt={title} />
            <div>
              <p><Calendar size={15} /> {date}</p>
              <h3>{title}</h3>
              <p><MapPin size={15} /> {place}</p>
              <span className="events-tag">{tag}</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Events;
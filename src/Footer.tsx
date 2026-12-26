
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        {/* Brand */}
        <div className="footer-brand">
          <h2>CampusCare</h2>

          <p>
            Building healthier student communities
            through health education, wellness
            activities and meaningful engagement.
          </p>
<div className="footer-socials">
  <a href="https://www.instagram.com/campuscare_healthclub" target="_blank" rel="noopener noreferrer" aria-label="Instagram">◎</a>
  <a href="https://www.facebook.com/share/1ATvz6iM3o/?mibextid=wwXIfr" target="_blank" rel="noopener noreferrer" aria-label="Facebook">f</a>
  <a href="https://x.com/campuscare_hc?s=11" target="_blank" rel="noopener noreferrer" aria-label="X">𝕏</a>
  <a href="https://www.linkedin.com/company/campuscare-health-club/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">in</a>
  <a href="https://www.tiktok.com/@campuscarehealthclub" target="_blank" rel="noopener noreferrer" aria-label="TikTok">♪</a>
  <a href="https://www.youtube.com/@campuscarehealthclub" target="_blank" rel="noopener noreferrer" aria-label="YouTube">▶</a>
</div>
        </div>

        {/* Explore */}
        <div className="footer-column">
          <h3>Explore</h3>
          <a href="#home">Home</a>
          <a href="#about">About Us</a>
          <a href="#health-club">Health Club</a>
          <a href="#health-education">Health Education</a>
          <a href="#events">Events</a>
        </div>

        {/* Communities */}
        <div className="footer-column">
          <h3>Communities</h3>
          <a href="#unilorin">UNILORIN</a>
          <a href="#kwasu">KWASU</a>
          <a href="#oau">OAU</a>
        </div>

        {/* Get involved */}
        <div className="footer-column">
          <h3>Get Involved</h3>
          <a href="#join">Become a Member</a>
          <a href="#volunteer">Volunteer / Ambassador</a>
          <a href="#contact">Contact Us</a>
        </div>

        {/* Newsletter */}
        <div className="footer-newsletter">
          <h3>Stay Updated</h3>

          <p>
            Get CampusCare news, events
            and opportunities.
          </p>

          <form>
            <input
              type="email"
              placeholder="Enter your email"
              required
            />
            <button type="submit">➜</button>
          </form>
        </div>

      </div>

      {/* Bottom footer */}
      <div className="footer-bottom">
        <p>© 2026 CampusCare. All rights reserved.</p>

        <div>
          <a href="#privacy">Privacy Policy</a>
          <span>|</span>
          <a href="#terms">Terms of Service</a>
        </div>
      </div>

    </footer>
  );
}

export default Footer;

import "./Dashboard.css";

export default function Dashboard() {
  return (
    <main className="dash">
      <a href="#home">← Back to home</a>
      <h1>Welcome to your dashboard</h1>
      <div className="dash-grid">
        <section><h2>📰 News</h2><p>CampusCare updates will appear here.</p></section>
        <section><h2>📅 Upcoming events</h2><p>Campus fitness day (sample)</p></section>
        <section><h2>⭐ Opportunities</h2><p>Volunteer and ambassador roles.</p></section>
        <section>
          <h2>💬 Community</h2>
          <a href="https://whatsapp.com/channel/0029Vb9zyXXLo4hXc5r77Z3B" target="_blank" rel="noopener noreferrer">Join our WhatsApp channel</a>
        </section>
      </div>
    </main>
  );
}
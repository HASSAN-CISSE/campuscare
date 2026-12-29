import { useEffect, useState } from "react";
import Navbar from "./Navbar";
import Hero from "./Hero";
import Features from "./Features";
import HealthClub from "./HealthClub";
import Team from "./Team";
import Events from "./Events";
import Communities from "./Communities";
import Join from "./Join";
import Footer from "./Footer";
import Login from "./Login";
import Signup from "./Signup";
import Reset from "./Reset";
import Dashboard from "./Dashbboard";
import "./App.css";

export default function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [page, setPage] = useState(window.location.hash);

  useEffect(() => {
    const change = () => setPage(window.location.hash);
    window.addEventListener("hashchange", change);
    return () => window.removeEventListener("hashchange", change);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = darkMode ? "dark" : "light";
  }, [darkMode]);

  useEffect(() => {
    if (["#join", "#login", "#signup", "#reset", "#dashboard"].includes(page)) window.scrollTo(0, 0);
    else document.getElementById(page.slice(1))?.scrollIntoView({ behavior: "smooth" });
  }, [page]);

  if (page === "#join") return <Join />;
  if (page === "#login") return <Login />;
  if (page === "#signup") return <Signup />;
  if (page === "#reset") return <Reset />;
  if (page === "#dashboard") return <Dashboard />;

  return (
    <>
      <Navbar darkMode={darkMode} onToggle={() => setDarkMode(!darkMode)} />
      <div id="home"><Hero /></div>
      <div id="about"><Features /></div>
      <div id="health-club"><HealthClub /></div>
      <div id="team"><Team /></div>
      <div id="events"><Events /></div>
      <div id="communities"><Communities /></div>
      <div id="join"><Join /></div>
      <Footer />
    </>
  );
}
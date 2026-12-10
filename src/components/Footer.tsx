import { Link } from "react-router-dom";
import { LogoMark } from "./Logo";

const LINKS = [
  { to: "/boot", label: "Boot Camp" },
  { to: "/map", label: "Course Map" },
  { to: "/decode", label: "Decoder" },
  { to: "/toolkit", label: "Toolkit" },
  { to: "/awards", label: "Awards" },
  { to: "/course", label: "Course Intel" },
];

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="ticker" aria-hidden="true">
        <div className="ticker-track">
          <span>TECH101 · TECHNOLOGY FUNDAMENTALS</span>
          <span>8 MODULES</span>
          <span>1,000 POINTS</span>
          <span>5 QUESTS</span>
          <span>DR. VICKI BEALMAN</span>
          <span>COMPTIA TECH+ ALIGNED</span>
          <span>TECH101 · TECHNOLOGY FUNDAMENTALS</span>
          <span>8 MODULES</span>
          <span>1,000 POINTS</span>
          <span>5 QUESTS</span>
          <span>DR. VICKI BEALMAN</span>
          <span>COMPTIA TECH+ ALIGNED</span>
        </div>
      </div>
      <div className="footer-main">
        <div className="footer-brand">
          <LogoMark size={28} />
          <div>
            <strong>TECH101 LEVEL UP</strong>
            <span>A start-here arcade built from the TECH101 syllabus.</span>
          </div>
        </div>
        <nav className="footer-links" aria-label="Footer navigation">
          {LINKS.map((link) => (
            <Link key={link.to} to={link.to}>
              {link.label}
            </Link>
          ))}
        </nav>
        <p className="footer-note">
          Progress is saved in this browser only. No account, no upload. Built for Dr. Vicki Bealman’s TECH101 ·
          Technology Fundamentals.
        </p>
      </div>
    </footer>
  );
}

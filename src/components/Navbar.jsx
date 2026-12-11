import { useEffect, useState } from "react";
import { profile } from "../data/portfolio.js";

const links = [
  ["About", "about"],
  ["Work", "work"],
  ["Skills", "skills"],
  ["Contact", "contact"],
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("about");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const current = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (current) setActiveSection(current.target.id);
      },
      { rootMargin: "-25% 0px -60% 0px", threshold: [0, 0.25, 0.6] },
    );

    links.forEach(([, id]) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const closeOnEscape = (event) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, []);

  return (
    <nav className="nav" aria-label="Main navigation">
      <a className="brand" href="#top" onClick={() => setMenuOpen(false)}>
        <span className="brand-mark" aria-hidden="true">AM</span>
        <span>Awdhesh Mishra</span>
      </a>
      <div
        className={`nav-links${menuOpen ? " open" : ""}`}
        id="mobile-navigation"
      >
        {links.map(([label, id]) => (
          <a
            className={activeSection === id ? "active" : ""}
            href={`#${id}`}
            key={id}
            onClick={() => setMenuOpen(false)}
          >
            {label}
          </a>
        ))}
      </div>
      <a className="nav-cta" href={`mailto:${profile.email}`}>
        Let&apos;s talk <span aria-hidden="true">↗</span>
      </a>
      <button
        className="menu-button"
        type="button"
        aria-label={menuOpen ? "Close navigation" : "Open navigation"}
        aria-expanded={menuOpen}
        aria-controls="mobile-navigation"
        onClick={() => setMenuOpen((open) => !open)}
      >
        {menuOpen ? "×" : "☰"}
      </button>
    </nav>
  );
}

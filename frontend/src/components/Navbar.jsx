import { useState } from "react";
import { Link, NavLink } from "react-router-dom";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="navbar">
      <Link className="brand" to="/" aria-label="EdVyro internship board home">
        <span className="brand-mark">E</span>
        <span>EdVyro <small>Internships</small></span>
      </Link>
      <button className="menu-button" type="button" aria-expanded={open} aria-controls="main-nav" onClick={() => setOpen(!open)}>
        <span className="sr-only">Toggle navigation</span>
        <span aria-hidden="true">☰</span>
      </button>
      <nav id="main-nav" className={open ? "nav-links open" : "nav-links"} aria-label="Main navigation">
        <NavLink to="/" end onClick={() => setOpen(false)}>Home</NavLink>
        <a href="/#internships" onClick={() => setOpen(false)}>Internships</a>
        <a href="/#about" onClick={() => setOpen(false)}>About</a>
      </nav>
    </header>
  );
}

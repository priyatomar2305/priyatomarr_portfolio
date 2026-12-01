import { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import { Menu, X, Code2, Download } from "lucide-react";

const links = [
  ["/", "Home"],
  ["/about", "About"],
  ["/projects", "Projects"],
  ["/skills", "Skills"],
  ["/contact", "Contact"],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header">
      <nav className="nav-shell" aria-label="Main navigation">
        <Link to="/" className="brand" onClick={() => setOpen(false)}>
          <Code2 size={27} strokeWidth={2.3} />
          <span>Priya Tomar</span>
        </Link>
        <div className="desktop-nav">
          {links.map(([to, label]) => (
            <NavLink key={to} to={to} end={to === "/"} className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
              {label}
            </NavLink>
          ))}
        </div>
        <a className="resume-nav" href="/resume.pdf" download="Priya_Tomar_Resume.pdf">
          <Download size={15} /> Resume
        </a>
        <button className="menu-toggle" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
      </nav>
      {open && (
        <div className="mobile-nav">
          {links.map(([to, label]) => (
            <NavLink key={to} to={to} end={to === "/"} onClick={() => setOpen(false)} className={({ isActive }) => isActive ? "mobile-nav-link active" : "mobile-nav-link"}>
              {label}
            </NavLink>
          ))}
          <a className="mobile-nav-link" href="/resume.pdf" download="Priya_Tomar_Resume.pdf" onClick={() => setOpen(false)}>Download resume</a>
        </div>
      )}
    </header>
  );
}

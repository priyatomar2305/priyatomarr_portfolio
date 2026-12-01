import { Github, Linkedin, Mail } from "lucide-react";
export default function Footer() {
  return (
    <footer className="footer">
      <p>© {new Date().getFullYear()} Priya Tomar. All rights reserved.</p>
      <div className="footer-socials">
        <a href="https://www.linkedin.com/in/priya-tomar-51450622b/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={17} /></a>
        <a href="https://github.com/priyatomar2305" target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={17} /></a>
        <a href="mailto:tomarpriya2305@gmail.com" aria-label="Email"><Mail size={17} /></a>
      </div>
      <span>Build · Learn · Grow</span>
    </footer>
  );
}

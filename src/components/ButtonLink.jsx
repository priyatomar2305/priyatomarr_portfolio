import { ArrowUpRight, Download } from "lucide-react";
import { Link } from "react-router-dom";

export function ButtonLink({ to, children, variant = "primary", download = false }) {
  const className = `button ${variant === "outline" ? "button-outline" : "button-primary"}`;
  const content = (
    <>
      {download && <Download size={16} />}
      <span>{children}</span>
      {!download && <ArrowUpRight size={16} />}
    </>
  );
  return download ? (
    <a href={to} className={className} download="Priya_Tomar_Resume.pdf">{content}</a>
  ) : (
    <Link to={to} className={className}>{content}</Link>
  );
}

export function ExternalLink({ href, children, className = "" }) {
  return (
    <a className={`text-link ${className}`} href={href} target="_blank" rel="noreferrer">
      {children}
      <ArrowUpRight size={14} />
    </a>
  );
}

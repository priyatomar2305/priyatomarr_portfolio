import { Link } from "react-router-dom";
export default function NotFound() {
  return <div className="not-found container"><p className="eyebrow">404 · Page not found</p><h1>This page isn't here.</h1><p>The link may be incorrect or the page may have moved.</p><Link className="button button-primary" to="/">Return home</Link></div>;
}

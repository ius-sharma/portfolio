import { profile } from "@/lib/content/profile";

export default function SiteFooter({ home = false }: { home?: boolean }) {
  const p = home ? "" : "/";
  return (
    <footer className="footer container">
      <a className="wordmark" href={home ? "#top" : "/"}>Ayush Sharma</a>
      <nav className="footer__links" aria-label="Footer">
        <a className="nav__link" href={`${p}#work`}>Work</a>
        <a className="nav__link" href={`${p}#services`}>Services</a>
        <a className="nav__link" href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
        <a className="nav__link" href="https://boringtoolsai.com" target="_blank" rel="noreferrer">BoringTools</a>
      </nav>
      <p className="footer__copy muted">© {new Date().getFullYear()} Ayush Sharma</p>
    </footer>
  );
}

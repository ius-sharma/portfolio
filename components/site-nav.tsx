import Link from "next/link";

export default function SiteNav({ home = false }: { home?: boolean }) {
  const p = home ? "" : "/";
  return (
    <header className="nav">
      <nav className="container nav__in" aria-label="Main">
        <Link href="/" className="wordmark">Ayush Sharma</Link>
        <div className="nav__links">
          <a className="nav__link" href={`${p}#work`}>Work</a>
          <a className="nav__link" href={`${p}#services`}>Services</a>
          <a className="nav__link" href={`${p}#contact`}>Contact</a>
          <a className="btn btn--sm" href={`${p}#contact`}>Start a project</a>
        </div>
      </nav>
    </header>
  );
}

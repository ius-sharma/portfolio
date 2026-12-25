"use client";

import Link from "next/link";
import { useRef } from "react";

const links = [
  { label: "About", href: "/#about" },
  { label: "Work", href: "/#work" },
  { label: "Open source", href: "/#open-source" },
  { label: "Contact", href: "/#contact" },
];

export default function SiteNav() {
  const menu = useRef<HTMLDivElement>(null);

  return (
    <header className="nav">
      <Link href="/" className="nav-name">Ayush Sharma</Link>
      <nav className="nav-links" aria-label="Main">
        {links.map((link) => (
          <Link key={link.href} href={link.href}>{link.label}</Link>
        ))}
      </nav>
      <button type="button" className="nav-toggle" popoverTarget="site-menu">Menu</button>
      <div id="site-menu" className="menu" popover="auto" ref={menu}>
        <nav aria-label="Menu">
          {links.map((link) => (
            <Link key={link.href} href={link.href} onClick={() => menu.current?.hidePopover()}>{link.label}</Link>
          ))}
        </nav>
        <button type="button" className="btn btn-line" popoverTarget="site-menu" popoverTargetAction="hide">Close</button>
      </div>
    </header>
  );
}

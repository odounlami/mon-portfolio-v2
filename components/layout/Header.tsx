"use client";

import { useEffect, useState } from "react";
import { Download, Menu, X } from "lucide-react";
import Link from "next/link";

const links = [
  { href: "/#projets", label: "Projets" },
  { href: "/#parcours", label: "Parcours" },
  { href: "/#competences", label: "Compétences" },
  { href: "/#contact", label: "Contact" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);
  return (
    <header className="site-header">
      <nav className="site-container nav-inner" aria-label="Navigation principale">
        <Link href="/#intro" className="brand" onClick={() => setOpen(false)}>Oscar<span>.</span></Link>
        <button className="menu-toggle" type="button" aria-label={open ? "Fermer le menu" : "Ouvrir le menu"} aria-expanded={open} aria-controls="primary-nav" onClick={() => setOpen(value => !value)}>{open ? <X/> : <Menu/>}</button>
        <div id="primary-nav" className="nav-links" data-open={open}>
          {links.map(link => <Link key={link.href} href={link.href} onClick={() => setOpen(false)}>{link.label}</Link>)}
          <a href="/cv-oscar-odounlami.pdf" download className="button button-secondary nav-cv" onClick={() => setOpen(false)}>CV <Download size={17} aria-hidden="true"/></a>
        </div>
      </nav>
    </header>
  );
}

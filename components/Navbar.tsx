"use client";
import { useState } from "react";
import { site } from "@/lib/content";

// "#about" -> "/#about" supaya menu juga jalan dari halaman lain (mis. /portfolio)
const to = (h: string) => (h.startsWith("#") ? "/" + h : h);

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className={"nav" + (open ? " open" : "")}>
      <div className="nav-bar">
        <a className="nav-brand" href="/#home" onClick={() => setOpen(false)}>{site.name}</a>
        <nav className="nav-links" aria-label="Main">
          {site.nav.map((n) => (
            <a key={n.href} href={to(n.href)}>{n.label}</a>
          ))}
        </nav>
        <button className="nav-toggle" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? (
            <svg width="24" height="24" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="m5 5 14 14M19 5 5 19" /></svg>
          ) : (
            <svg width="24" height="24" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M3 6h18M3 12h18M3 18h18" /></svg>
          )}
        </button>
      </div>
      <nav className="nav-menu" aria-label="Mobile">
        {site.nav.map((n) => (
          <a key={n.href} href={to(n.href)} onClick={() => setOpen(false)}>{n.label}</a>
        ))}
      </nav>
    </header>
  );
}

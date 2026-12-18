"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ALL_PAGES, NAV, SITE } from "@/lib/site";

const isActive = (path: string, href: string) => (href === "/" ? path === "/" : path.startsWith(href));

export default function Nav() {
  const path = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [bar, setBar] = useState(!!SITE.announcement);

  useEffect(() => {
    try { if (localStorage.getItem("excelia-bar") === SITE.announcement?.text) setBar(false); } catch {}
  }, []);
  useEffect(() => {
    document.body.classList.toggle("has-bar", bar);
  }, [bar]);
  const closeBar = () => {
    setBar(false);
    try { localStorage.setItem("excelia-bar", SITE.announcement?.text ?? ""); } catch {}
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    document.body.classList.toggle("menu-open", open);
  }, [open]);

  return (
    <>
      <header className={`nav${scrolled ? " scrolled" : ""}`}>
        {bar && SITE.announcement && (
          <div className="topbar">
            <Link href={SITE.announcement.href}>
              <span className="dot" aria-hidden="true" />
              {SITE.announcement.text} <span className="arr">→</span>
            </Link>
            <button aria-label="Dismiss announcement" onClick={closeBar}>×</button>
          </div>
        )}
        <div className="wrap">
          <Link href="/" className="logo" aria-label="Excelia Studio home">
            <picture>
              <source media="(prefers-color-scheme: dark)" srcSet="/images/excelia-logo-dark.svg" />
              <Image src="/images/excelia-logo-light.svg" alt="Excelia Studio" width={239} height={64} loading="eager" />
            </picture>
          </Link>
          <nav className="nav-links" aria-label="Primary">
            {NAV.map((n) => (
              <Link key={n.href} href={n.href} className={isActive(path, n.href) ? "active" : undefined}>
                {n.label}
              </Link>
            ))}
          </nav>
          <div className="nav-right">
            <Link className="btn btn-dark magnetic" href="/contact">
              Let&apos;s talk <span className="arr">→</span>
            </Link>
            <button className="menu-btn" aria-label="Menu" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
              <span />
            </button>
          </div>
        </div>
      </header>
      <div className="mobile-menu" aria-hidden={!open}>
        {ALL_PAGES.map((n) => (
          <Link key={n.href} href={n.href} className={isActive(path, n.href) ? "active" : undefined} tabIndex={open ? 0 : -1}>
            {n.label}
          </Link>
        ))}
      </div>
    </>
  );
}

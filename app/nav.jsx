"use client";
import { useEffect, useState, useRef } from "react";
import { usePathname } from "next/navigation";
import { Analytics, track } from "@vercel/analytics/react";
const enabled = process.env.NEXT_PUBLIC_WLS_METRICS === "on";
export function event(name) {
  if (enabled) track(name);
}
export function Metrics() {
  useEffect(() => {
    const source = new URLSearchParams(location.search).get("utm_source");
    try {
      if (
        [
          "giant-legacy",
          "referral",
          "facebook",
          "instagram",
          "youtube",
        ].includes(source)
      )
        sessionStorage.setItem("wls", source);
    } catch {}
    function click(e) {
      if (e.target.closest('a[href="/contact"]')) event("Inquiry CTA");
    }
    document.addEventListener("click", click);
    return () => document.removeEventListener("click", click);
  }, []);
  return enabled ? (
    <Analytics beforeSend={(e) => ({ ...e, url: e.url.split(/[?#]/)[0] })} />
  ) : null;
}
export function Nav() {
  const [open, toggle] = useState(false),
    path = usePathname(),
    button = useRef();
  return (
    <header
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          toggle(false);
          button.current.focus();
        }
      }}
    >
      <div className="wrap">
        <a href="/" aria-label="Whitetail Land Solutions home">
          <img
            width="94"
            height="94"
            src="/logo-400.png"
            alt="Whitetail Land Solutions"
          />
        </a>
        <button
          className="menu"
          ref={button}
          aria-expanded={open}
          aria-controls="links"
          onClick={() => toggle(!open)}
        >
          {open ? "Close ×" : "Menu ☰"}
        </button>
        <nav id="links" aria-label="Main" className={open ? "open" : ""}>
          {Object.entries({
            "/": "Home",
            "/property-strategy": "Property Strategy",
            "/about": "About",
            "/contact": "Discuss My Property",
          }).map(([url, name]) => (
            <a
              key={url}
              aria-current={path === url ? "page" : undefined}
              className={url === "/contact" ? "btn" : ""}
              href={url}
            >
              {name}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}

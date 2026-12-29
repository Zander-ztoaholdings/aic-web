"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ChevronDown, Menu, X } from "lucide-react";
import { CTA, navGroups, type NavGroup } from "../Navbar";
import "./home.css";

/**
 * The home page's menu. It holds the same pages as the menu on the rest of the
 * site (navGroups), and behaves as the visitor scrolls: there on the opening
 * screen, out of the way going down, back as soon as they scroll up. It is
 * black over the stack and white elsewhere.
 */
export default function HomeNav() {
  const ref = useRef<HTMLElement>(null);
  const [hidden, setHidden] = useState(false);
  const [dark, setDark] = useState(false);
  const [open, setOpen] = useState<string | null>(null);
  const [mobile, setMobile] = useState(false);
  const closing = useRef<ReturnType<typeof setTimeout> | null>(null);
  const active = navGroups.find((g) => g.label === open);

  useEffect(() => {
    let last = window.scrollY;
    const update = () => {
      const y = window.scrollY;
      const stackEnd = document.getElementById("below-stack")?.getBoundingClientRect().top ?? 0;
      setDark(y > window.innerHeight * 0.35 && stackEnd > 44);
      // Coming back up into the stack, it holds its last screen and settles there.
      const settling = document.querySelector(".aic-stack[data-hold]");
      if (y < 10 || settling) setHidden(false);
      else if (Math.abs(y - last) > 4) {
        setHidden(y > last);
        if (y > last) setOpen(null);
      } else return;
      last = y;
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  useEffect(() => {
    const away = (e: Event) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(null);
    };
    const esc = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(null);
      setMobile(false);
    };
    document.addEventListener("mousedown", away);
    document.addEventListener("keydown", esc);
    return () => {
      document.removeEventListener("mousedown", away);
      document.removeEventListener("keydown", esc);
      if (closing.current) clearTimeout(closing.current);
    };
  }, []);

  // While a menu is open the wheel does not move the page behind it.
  useEffect(() => {
    const el = ref.current!;
    const stop = (e: WheelEvent) => {
      if (open) e.preventDefault();
    };
    el.addEventListener("wheel", stop, { passive: false });
    return () => el.removeEventListener("wheel", stop);
  }, [open]);

  // The phone menu fills the window, so the page behind it must not scroll.
  useEffect(() => {
    if (!mobile) return;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobile]);

  const hover = () => window.matchMedia("(hover: hover)").matches;
  const cancel = () => {
    if (closing.current) clearTimeout(closing.current);
  };
  const enter = (label: string) => {
    cancel();
    if (hover()) setOpen(label);
  };
  const leave = () => {
    cancel();
    if (hover()) closing.current = setTimeout(() => setOpen(null), 180);
  };

  return (
    <header
      ref={ref}
      data-home-nav
      className={`aic-home home-nav${dark ? " dark-bar" : ""}${hidden && !mobile && !open ? " away" : ""}`}
      onMouseEnter={cancel}
      onMouseLeave={leave}
      onFocus={() => setHidden(false)}
    >
      <a href="#below-stack" className="skip">
        Skip past the animation
      </a>
      <div className="bar">
        <Link href="/" aria-label="AI Integrity Certification, home" className="logo">
          AIC
        </Link>
        <nav aria-label="Main" className="links">
          {navGroups.map((g) => (
            <button
              key={g.label}
              type="button"
              aria-expanded={open === g.label}
              aria-controls="home-panel"
              onMouseEnter={() => enter(g.label)}
              onClick={() => setOpen(open === g.label && !hover() ? null : g.label)}
            >
              {g.label}
            </button>
          ))}
        </nav>
        <div className="actions">
          <Link href="/login" className="login">
            Log in
          </Link>
          <Link href={CTA.href} className="cta">
            {CTA.label}
          </Link>
        </div>
        <button
          type="button"
          className="burger"
          aria-label={mobile ? "Close menu" : "Open menu"}
          aria-expanded={mobile}
          onClick={() => setMobile(!mobile)}
        >
          {mobile ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {active && (
        <div id="home-panel" className="panel">
          <Columns group={active} onNavigate={() => setOpen(null)} />
        </div>
      )}

      {mobile && (
        <div className="sheet">
          {navGroups.map((g) => (
            <details key={g.label} name="home-menu">
              <summary>
                {g.label}
                <ChevronDown size={18} aria-hidden />
              </summary>
              <Columns group={g} onNavigate={() => setMobile(false)} />
            </details>
          ))}
          <div className="sheet-actions">
            <Link href={CTA.href} className="cta">
              {CTA.label}
            </Link>
            <Link href="/login" className="login">
              Log in
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

function Columns({ group, onNavigate }: { group: NavGroup; onNavigate: () => void }) {
  const { feature, sections } = group;
  return (
    <div className="columns">
      {feature && (
        <div>
          <p className="eyebrow">Start here</p>
          <Link href={feature.href} onClick={onNavigate}>
            {feature.title}
            <span>{feature.text}</span>
          </Link>
        </div>
      )}
      {sections.map((s) => (
        <div key={s.label}>
          <p className="eyebrow">{s.label}</p>
          {s.items.map((i) => (
            <Link key={i.href} href={i.href} onClick={onNavigate}>
              {i.label}
              <span>{i.description}</span>
            </Link>
          ))}
        </div>
      ))}
    </div>
  );
}

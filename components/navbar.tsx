"use client";

import { CalendarDays, Phone, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { bookingHref, bookingLabel, onlineReservationsEnabled, sectionLinks } from "@/lib/site-data";
import { Brand } from "./brand";
import { LanguageToggle, useLanguage } from "./language";

const BookingIcon = onlineReservationsEnabled ? CalendarDays : Phone;

export function Navbar({ variant = "home" }: { variant?: "home" | "reservation" }) {
  const [visible, setVisible] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const { t } = useLanguage();
  const isReservation = variant === "reservation";
  const showHeader = isReservation || visible;
  const sectionPath = isReservation ? "/" : "";

  useEffect(() => {
    if (isReservation) return;

    function update() {
      const show = window.scrollY >= 110;
      setVisible(show);
      setScrolled(window.scrollY > 0);
      if (!show) setOpen(false);
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [isReservation]);

  function closeMenu() {
    setOpen(false);
  }

  return (
    <>
      <header
        className="fixed-header"
        data-visible={showHeader}
        inert={!showHeader}
        onKeyDown={(event) => {
          if (event.key === "Escape" && open) {
            closeMenu();
            menuButton.current?.focus();
          }
        }}
      >
        <div className="nav-inner shell">
          <Brand href={isReservation ? "/" : undefined} onClick={closeMenu} />
          <nav className="desktop-nav" aria-label={t.nav}>
            {sectionLinks.map(({ href, label }) => <a key={label} href={`${sectionPath}${href}`}>{t[label]}</a>)}
          </nav>
          <div className="nav-actions">
            <LanguageToggle />
            <a className="button button-primary booking-button nav-book" href={bookingHref} aria-current={isReservation && onlineReservationsEnabled ? "page" : undefined}>
              <BookingIcon aria-hidden="true" size={16} />
              {t[bookingLabel]}
            </a>
            <button
              className="mobile-menu-button icon-button"
              type="button"
              ref={menuButton}
              aria-label={open ? t.closeMenu : t.openMenu}
              aria-expanded={open}
              aria-controls="mobile-navigation"
              onClick={() => setOpen(!open)}
            >
              {open ? <X size={21} aria-hidden="true" /> : <Menu size={21} aria-hidden="true" />}
            </button>
          </div>
        </div>
        <nav id="mobile-navigation" className="mobile-nav shell" hidden={!open} aria-label={t.nav}>
          {sectionLinks.map(({ href, label }) => <a key={label} href={`${sectionPath}${href}`} onClick={closeMenu}>{t[label]}</a>)}
          <a className="button button-primary booking-button" href={bookingHref} aria-current={isReservation && onlineReservationsEnabled ? "page" : undefined} onClick={closeMenu}>
            <BookingIcon aria-hidden="true" size={17} />
            {t[bookingLabel]}
          </a>
        </nav>
      </header>
      {scrolled && (
        <a className="button button-primary booking-button floating-booking" href={bookingHref}>
          <BookingIcon aria-hidden="true" size={17} />
          {t[bookingLabel]}
        </a>
      )}
    </>
  );
}
